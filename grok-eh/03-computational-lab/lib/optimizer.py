"""Original R35 / Astra entropy optimizer, computed on finite graphs.

Objective on a support T with prior ρ and feasible prices a', b':
    L(T, ρ; a', b') = s H(ρ) + E_ρ log(a' b') − ξ log y_T(ρ)
Natural logarithms. y_T is the maximum of the largest atom and the smaller
of the two maximum open row masses in the two signs.

Prices: u feasible iff u(I) ≤ 1 for every stable I; v feasible iff v(C) ≤ 1
for every clique C. At a fixed prior the log-optimal prices are unique on
the support of ρ and satisfy the saturated-packet KKT conditions.
"""
from __future__ import annotations

import math
from fractions import Fraction
from typing import Sequence

from .exact import F
from .graphs import Graph, all_clique_masks, all_stable_masks


def entropy_nat(masses: Sequence[float]) -> float:
    h = 0.0
    for m in masses:
        if m > 0:
            h -= m * math.log(m)
    return h


def radius_y(g: Graph, mu: Sequence[Fraction], mask: int | None = None) -> Fraction:
    """y_T(ρ): max(largest atom, min of the two max open signed row masses)."""
    if mask is None:
        mask = (1 << g.n) - 1
    verts = g.vertices_of(mask)
    if not verts:
        raise ValueError("empty support")
    total = sum((F(mu[i]) for i in verts), Fraction(0))
    if total <= 0:
        raise ValueError("zero mass support")
    atoms = [F(mu[i]) / total for i in verts]
    max_atom = max(atoms)
    max_pos = Fraction(0)
    max_neg = Fraction(0)
    for i in verts:
        pos = Fraction(0)
        neg = Fraction(0)
        for j in verts:
            if i == j:
                continue
            w = F(mu[j]) / total
            if g.has_edge(i, j):
                pos += w
            else:
                neg += w
        if pos > max_pos:
            max_pos = pos
        if neg > max_neg:
            max_neg = neg
    return max(max_atom, min(max_pos, max_neg))


def _normalize_on_mask(mu: Sequence[Fraction], mask: int, n: int) -> list[Fraction]:
    verts = [i for i in range(n) if (mask >> i) & 1]
    total = sum((F(mu[i]) for i in verts), Fraction(0))
    out = [Fraction(0)] * n
    for i in verts:
        out[i] = F(mu[i]) / total
    return out


def log_optimal_prices(
    g: Graph,
    mu: Sequence[Fraction],
    mask: int | None = None,
    *,
    clique: bool = False,
    iters: int = 4000,
    tol: float = 1e-14,
) -> list[float]:
    """Log-optimal feasible prices for max E_μ log w.

    Multiplicative / Blahut–Arimoto style iteration on the covering polytope.
    Returns floating prices; feasibility is repaired by a final exact-budget
    scaling against the enumerated witnesses.
    """
    if mask is None:
        mask = (1 << g.n) - 1
    n = g.n
    verts = g.vertices_of(mask)
    rho = _normalize_on_mask(mu, mask, n)
    witnesses = all_clique_masks(g, mask) if clique else all_stable_masks(g, mask)
    # drop empty
    witnesses = [w for w in witnesses if w]
    prices = [0.0] * n
    for i in verts:
        prices[i] = 1.0
    # Start from inverse multiplicity heuristic
    for i in verts:
        prices[i] = float(rho[i]) if rho[i] > 0 else 0.0
    # Iterative: w_i <- rho_i / lambda_i where lambda_i is a dual load.
    # Equivalent Sinkhorn-like: repeatedly scale so the heaviest witness has weight 1,
    # then raise coordinates with slack. Use exponentiated gradient on log prices.
    # Practical convergent scheme: for each witness, if overweight, scale it down;
    # then increase each coordinate toward rho_i / (sum of dual). Use:
    #   π_I proportional to current slack; u_i = rho_i / sum_{I ni i} π_I
    dual = {w: 1.0 / len(witnesses) for w in witnesses}
    for _ in range(iters):
        load = [0.0] * n
        for wmask, mass in dual.items():
            m = wmask
            while m:
                lsb = m & -m
                v = lsb.bit_length() - 1
                load[v] += mass
                m ^= lsb
        new_prices = [0.0] * n
        for i in verts:
            if rho[i] == 0:
                new_prices[i] = 0.0
            elif load[i] <= 0:
                new_prices[i] = 1.0
            else:
                new_prices[i] = float(rho[i]) / load[i]
        # Dual update: mass on overweight witnesses
        weights = []
        for wmask in witnesses:
            s = 0.0
            m = wmask
            while m:
                lsb = m & -m
                v = lsb.bit_length() - 1
                s += new_prices[v]
                m ^= lsb
            weights.append(max(s, 1e-300))
        z = sum(weights)
        dual = {wmask: weights[k] / z for k, wmask in enumerate(witnesses)}
        delta = max(abs(new_prices[i] - prices[i]) for i in verts)
        prices = new_prices
        if delta < tol:
            break
    # Feasibility repair: scale down if any witness exceeds 1.
    max_w = 0.0
    for wmask in witnesses:
        s = 0.0
        m = wmask
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            s += prices[v]
            m ^= lsb
        if s > max_w:
            max_w = s
    if max_w > 1.0:
        for i in verts:
            prices[i] /= max_w
    return prices


def witness_budget(prices: Sequence[float], masks: Sequence[int]) -> float:
    best = 0.0
    for wmask in masks:
        s = 0.0
        m = wmask
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            s += prices[v]
            m ^= lsb
        if s > best:
            best = s
    return best


def original_score(
    g: Graph,
    mu: Sequence[Fraction],
    u: Sequence[float],
    v: Sequence[float],
    s: float,
    xi: float,
    mask: int | None = None,
) -> dict:
    if mask is None:
        mask = (1 << g.n) - 1
    verts = g.vertices_of(mask)
    rho = _normalize_on_mask(mu, mask, g.n)
    masses = [float(rho[i]) for i in verts]
    H = entropy_nat(masses)
    elog = 0.0
    for i in verts:
        if rho[i] > 0:
            if u[i] <= 0 or v[i] <= 0:
                elog = float("-inf")
                break
            elog += float(rho[i]) * math.log(u[i] * v[i])
    y = radius_y(g, mu, mask)
    yf = float(y)
    score = s * H + elog - xi * math.log(yf)
    return {
        "score": score,
        "H": H,
        "Elog_uv": elog,
        "y": str(y),
        "y_float": yf,
        "support_size": len(verts),
    }


def optimize_original(
    g: Graph,
    mu: Sequence[Fraction],
    s: float,
    xi: float,
    mask: int | None = None,
) -> dict:
    if mask is None:
        mask = (1 << g.n) - 1
    u = log_optimal_prices(g, mu, mask, clique=False)
    v = log_optimal_prices(g, mu, mask, clique=True)
    st_masks = all_stable_masks(g, mask)
    cl_masks = all_clique_masks(g, mask)
    u_budget = witness_budget(u, st_masks)
    v_budget = witness_budget(v, cl_masks)
    sc = original_score(g, mu, u, v, s, xi, mask)
    sc.update(
        {
            "u_budget": u_budget,
            "v_budget": v_budget,
            "u": u,
            "v": v,
            "feasible": u_budget <= 1.0 + 1e-9 and v_budget <= 1.0 + 1e-9,
        }
    )
    return sc


def uniform_prior(n: int) -> list[Fraction]:
    return [Fraction(1, n)] * n


def max_proper_support_score(
    g: Graph,
    mu: Sequence[Fraction],
    s: float,
    xi: float,
    *,
    max_n_enum: int = 8,
) -> dict:
    """Lower-bound search: conditional μ_T with log-optimal prices on every proper T.

    If this already exceeds 0, the graph/prior cannot satisfy the hard proper
    comparison. This is a necessary test, not a full prior-optimization on T.
    """
    n = g.n
    if n > max_n_enum:
        raise ValueError("proper-support census limited to small n")
    full = (1 << n) - 1
    worst = None
    worst_mask = None
    checked = 0
    for mask in range(1, full):
        checked += 1
        # skip empty already
        try:
            rec = optimize_original(g, mu, s, xi, mask)
        except ValueError:
            continue
        if worst is None or rec["score"] > worst:
            worst = rec["score"]
            worst_mask = mask
    return {
        "checked_proper_supports": checked,
        "max_conditional_score": worst,
        "argmax_mask": worst_mask,
        "argmax_vertices": g.vertices_of(worst_mask) if worst_mask is not None else None,
    }


def rank_product_floor_holds(
    g: Graph,
    mu: Sequence[Fraction],
    u: Sequence[float],
    v: Sequence[float],
    s: float,
    xi: float,
    p: float,
) -> dict:
    """Check α_u(S) ω_v(S) ≥ e^{-ξ} μ(S)^s max(1/p, μ(S))^ξ on all nonempty S.

    Uses floating prices; reports the worst ratio.
    """
    n = g.n
    if n > 12:
        raise ValueError("rank floor census limited to n<=12")
    Kpref = math.exp(-xi)
    worst_ratio = None
    worst_mask = None
    failures = 0
    checked = 0
    full = (1 << n) - 1
    for mask in range(1, full + 1):
        checked += 1
        verts = g.vertices_of(mask)
        mass = sum(float(mu[i]) for i in verts)
        # alpha_u, omega_v by enumeration of submasks
        alpha = 0.0
        omega = 0.0
        sub = mask
        # enumerate submasks of mask
        sm = mask
        while True:
            if g.is_stable_mask(sm):
                w = 0.0
                m = sm
                while m:
                    lsb = m & -m
                    vrt = lsb.bit_length() - 1
                    w += u[vrt]
                    m ^= lsb
                if w > alpha:
                    alpha = w
            if g.is_clique_mask(sm):
                w = 0.0
                m = sm
                while m:
                    lsb = m & -m
                    vrt = lsb.bit_length() - 1
                    w += v[vrt]
                    m ^= lsb
                if w > omega:
                    omega = w
            if sm == 0:
                break
            sm = (sm - 1) & mask
        rhs = Kpref * (mass ** s) * (max(1.0 / p, mass) ** xi)
        prod = alpha * omega
        ratio = prod / rhs if rhs > 0 else float("inf")
        if worst_ratio is None or ratio < worst_ratio:
            worst_ratio = ratio
            worst_mask = mask
        if prod + 1e-9 < rhs:
            failures += 1
    return {
        "checked": checked,
        "failures": failures,
        "worst_ratio": worst_ratio,
        "worst_mask": worst_mask,
        "holds": failures == 0,
    }
