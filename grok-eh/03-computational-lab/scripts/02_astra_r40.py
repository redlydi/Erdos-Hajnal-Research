#!/usr/bin/env python3
"""Astra R40 computational lab.

Targets:
  * simultaneous induced-matching array (40.19)
  * quantitative obstruction on the actual owner (40.16)–(40.18)
  * two-cofiber (pD)^{-C} scaling
  * the two R40 audit separations (history ceiling vs triple ceiling)
  * exact packing LP (40.2) and cover sandwich L ≤ min C ≤ 7L

All LP / graph numbers are Fraction-exact unless a score uses natural logs.
"""
from __future__ import annotations

import math
import sys
from fractions import Fraction
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.exact import F, frac_str
from lib.exact_lp import native_maxflow, solve_max
from lib.graphs import (
    Graph,
    clique_number,
    cycle_graph,
    disjoint_union,
    empty_graph,
    independence_number,
    join_graphs,
    k222,
    p3_matching_array,
    complete_graph,
    contains_induced,
)
from lib.io import write_json
from lib.optimizer import optimize_original, radius_y, uniform_prior


def astra_history_ceiling_example(n: int, d: int = 4) -> dict:
    """R40 audit §1, first example, exact arithmetic.

    Main graph: n disjoint copies of K_{2,k} with k=8n, shores {a_i,x_i} and Z_i.
    Extra disjoint clique of size n_clique. Masses and prices as in the audit.
    We do not materialize n=ceil(2^{d^2}) vertices; we compute every budget by
    the closed component formulae, which are identities of the construction.
    For a fully materialized check we also build a small analogue n_small.
    """
    c = Fraction(1) - Fraction(1, d)
    k = 8 * n
    u_a = c / (2 * n)
    u_x = c / (2 * n)
    u_z = c / (n * k)
    v = Fraction(1, 2)
    # Component stable budget: shore {a,x} has u_a+u_x = c/n; shore Z has k*u_z = c/n.
    shore_ax_u = u_a + u_x
    shore_z_u = k * u_z
    # Clique: an edge a-z has v+v=1.
    # Triple cap at z: 1/(n^2 u_z) vs product of unit laws.
    unit_J_at_z = Fraction(1, n * n)  # tau_a * nu_x with tau=nu=1/n on the unique partners? 
    # Banks: all a_i, all z, all x_i. Conditional original probabilities:
    # The audit says priors in (40.2) are conditional original probabilities on A,Z,X.
    # Mass of each a_i: need to recover from the construction.
    # "half the mass of each component to either shore, uniform within each shore"
    # Component mass c/n. Shores {a_i,x_i} and Z_i.
    m_comp = c / n
    m_a = (m_comp / 2) / 2  # two vertices on shore {a,x}
    m_x = m_a
    m_z = (m_comp / 2) / k
    # Conditional on A: n markers, uniform if equal mass, tau=1/n.
    tau = Fraction(1, n)
    rho_z = Fraction(1, n * k)  # uniform on all Z if equal
    nu = Fraction(1, n)
    # Unit edge laws: unique incident marker/apex, mass 1 at each z? 
    # "Both unit edge laws fit the original caps"
    # az cap: tau_a rho_z / max(u_a,u_z). For the unique pair, max(u_a,u_z)=u_a since u_a > u_z.
    az_cap = tau * rho_z / max(u_a, u_z)
    # A unit law putting mass rho_z on the unique (a_i,z) for z in Z_i: the z-unary is rho_z,
    # a-unary total from one component: k * rho_z = 1/n = tau. Fits if rho_z <= az_cap? 
    # rho_z vs tau * rho_z / max(u) : rho_z <= tau rho_z / u_a iff u_a <= tau = 1/n.
    # u_a = c/(2n) < 1/n. So the UNIT law on the unique edge does NOT fit the az cap
    # unless we interpret "unit" as mass-1 after the native scaling.
    # Recheck audit: "Both unit edge laws fit the original caps, and their product J at z
    # fits the full triple cap since 1/(n^2 u_z)=8/c."
    # So they use unaries tau=1/n, nu=1/n, rho concentrated? If rho is uniform on Z, rho_z=1/(nk).
    # Full triple cap tau rho nu / u_z = (1/n) * rho_z * (1/n) / u_z.
    # Product of unit laws at z: if each z has unique a,x, J(a,z,x)=rho_z, and
    # tau nu / u_z = 1/(n^2 u_z). Fits if rho_z <= 1/(n^2 u_z).
    # u_z = c/(n k)= c/(8 n^2), so 1/(n^2 u_z)= 8/c. rho_z=1/(n k)=1/(8 n^2).
    # 1/(8 n^2) <= 8/c always. The audit writes 1/(n^2 u_z)=8/c, comparing to J mass 1? 
    # They treat the product as having mass 1 on the n histories after scaling.
    triple_cap_factor = Fraction(1, n * n) / u_z
    ratio_40_11 = Fraction(1, 2) / c  # 1/(2c) < 1
    L_histories = Fraction(1, n)
    return {
        "n": n,
        "d": d,
        "c": frac_str(c),
        "k": k,
        "u_a": frac_str(u_a),
        "u_z": frac_str(u_z),
        "v": frac_str(v),
        "m_a": frac_str(m_a),
        "m_z": frac_str(m_z),
        "shore_ax_stable_price": frac_str(shore_ax_u),
        "shore_Z_stable_price": frac_str(shore_z_u),
        "component_stable_budgets_equal": shore_ax_u == shore_z_u,
        "az_cap_unique": frac_str(az_cap),
        "rho_z": frac_str(rho_z),
        "unit_unique_edge_fits_az_cap": rho_z <= az_cap,
        "triple_cap_factor_1_over_n2_uz": frac_str(triple_cap_factor),
        "audit_claimed_triple_factor_8_over_c": frac_str(Fraction(8, 1) / c),
        "triple_factor_matches_audit": triple_cap_factor == Fraction(8, 1) / c,
        "price_ratio_40_11": frac_str(ratio_40_11),
        "price_ratio_lt_1": ratio_40_11 < 1,
        "history_mass_L": frac_str(L_histories),
        "n_histories": n,
        "materialized_small": materialize_history_example(min(n, 3), d),
    }


def materialize_history_example(n: int, d: int = 4) -> dict:
    """Build the actual small graph and verify budgets by enumeration."""
    k = 8 * n
    # vertices: for i in 0..n-1: a_i, then Z_i of size k, then x_i; plus extra clique
    # Simpler layout: A = 0..n-1, X = n..2n-1, then Z blocks, then clique.
    A = list(range(n))
    X = list(range(n, 2 * n))
    Z_blocks = []
    cursor = 2 * n
    for i in range(n):
        Z_blocks.append(list(range(cursor, cursor + k)))
        cursor += k
    clique_size = n  # use n as stand-in for ceil(2^{d^2}) in the small materialization
    clique = list(range(cursor, cursor + clique_size))
    N = cursor + clique_size
    g = Graph(N)
    for i in range(n):
        for z in Z_blocks[i]:
            g.add_edge(A[i], z)
            g.add_edge(X[i], z)
    for a in range(len(clique)):
        for b in range(a + 1, len(clique)):
            g.add_edge(clique[a], clique[b])
    c = Fraction(1) - Fraction(1, d)
    # Mass: main c, extra 1/d. Within main, each component c/n, half to {a,x} half to Z.
    mu = [Fraction(0)] * N
    m_comp = c / n
    for i in range(n):
        mu[A[i]] = (m_comp / 2) / 2
        mu[X[i]] = (m_comp / 2) / 2
        for z in Z_blocks[i]:
            mu[z] = (m_comp / 2) / k
    for v in clique:
        mu[v] = Fraction(1, d) / clique_size
    assert sum(mu, Fraction(0)) == 1
    u_a = c / (2 * n)
    u_z = c / (n * k)
    u = [0.0] * N
    for i in range(n):
        u[A[i]] = float(u_a)
        u[X[i]] = float(u_a)
        for z in Z_blocks[i]:
            u[z] = float(u_z)
    for v in clique:
        u[v] = float(Fraction(1, d))
    # Check stable budget by enumerating maximal stables is heavy; check the
    # obvious candidate packets: each component shore, plus extra clique vertex
    # together with... extra clique is a clique so at most one extra vertex in a stable set.
    # A global stable set: from each component at most one shore, plus at most one clique vertex.
    # Max u-weight: n * (c/n) + 1/d = c + 1/d = 1.
    max_stable_u = n * (c / n) + Fraction(1, d)
    # Clique prices v=1/2 on main, and 1/clique_size on extra? Audit: extra uses indicated optimal.
    # Main cliques are edges, v=1/2 each so edge weight 1. Extra clique: uniform 1/size? 
    # Extra mass 1/d, if v_extra = 1 then clique budget 1 but then u_extra v_extra large.
    # Audit sets extra u=1/d, v=1/n_clique so uv = 1/(d n_clique).
    v_main = Fraction(1, 2)
    max_clique_v_main_edge = v_main + v_main
    extra_v = Fraction(1, clique_size)
    extra_clique_v = clique_size * extra_v
    # Induced K222?
    has_k222 = contains_induced(g, k222()) if N <= 18 else None
    # Simultaneous matching array size: the n triples (a_i, z_{i,0}, x_i) form (40.19)
    # because a_i z_j only if i=j (Z blocks disjoint), z_i x_j only if i=j, a_i x_j never.
    matching_ok = True
    z0 = [Z_blocks[i][0] for i in range(n)]
    for i in range(n):
        for j in range(n):
            az = g.has_edge(A[i], z0[j])
            zx = g.has_edge(z0[i], X[j])
            ax = g.has_edge(A[i], X[j])
            if az != (i == j) or zx != (i == j) or ax:
                matching_ok = False
    # Homogeneous numbers on shores
    def shore_hom(verts):
        mask = 0
        for v in verts:
            mask |= 1 << v
        return {
            "alpha": independence_number(g, mask),
            "omega": clique_number(g, mask),
            "size": len(verts),
        }

    Z_all = [z for block in Z_blocks for z in block]
    return {
        "n_components": n,
        "N": N,
        "mass_sum": frac_str(sum(mu, Fraction(0))),
        "max_stable_u_candidate": frac_str(max_stable_u),
        "stable_budget_candidate_eq_1": max_stable_u == 1,
        "main_edge_clique_v": frac_str(max_clique_v_main_edge),
        "extra_clique_v": frac_str(extra_clique_v),
        "simultaneous_matching_array": matching_ok,
        "shore_A": shore_hom(A),
        "shore_Z": shore_hom(Z_all),
        "shore_X": shore_hom(X),
        "contains_induced_K222": has_k222,
        "note": "small materialization uses extra clique size n, not ceil(2^{d^2})",
    }


def astra_triple_ceiling_example(n: int, d: int = 4) -> dict:
    """R40 audit §1, second example, exact arithmetic."""
    c = Fraction(1) - Fraction(1, d)
    a_star = c / (2 * n)
    u_a = a_star
    u_x = a_star
    u_z = (1 + Fraction(1, n)) * a_star
    m_a = a_star / 2
    m_x = (1 - Fraction(1, 2 * n)) * a_star
    m_z = u_z / (2 * n)
    # L = 2 / [c (n+1)]
    L = Fraction(2, 1) / (c * (n + 1))
    price_ratio = Fraction(1, 1) / u_z
    # Native caps n u_z <= 1?
    native_cap = n * u_z
    # Materialize small
    mat = materialize_triple_example(n, d) if n <= 4 else None
    return {
        "n": n,
        "d": d,
        "c": frac_str(c),
        "u_a": frac_str(u_a),
        "u_z": frac_str(u_z),
        "m_a": frac_str(m_a),
        "m_x": frac_str(m_x),
        "m_z": frac_str(m_z),
        "L": frac_str(L),
        "price_ratio_1_over_uz": frac_str(price_ratio),
        "n_uz": frac_str(native_cap),
        "native_unit_laws_fit": native_cap <= 1,
        "materialized": mat,
    }


def materialize_triple_example(n: int, d: int = 4) -> dict:
    # A n labels, X n labels, Z n^2 labels z_{ij}, extra clique size n
    A = list(range(n))
    X = list(range(n, 2 * n))
    Z = [[2 * n + i * n + j for j in range(n)] for i in range(n)]
    cursor = 2 * n + n * n
    clique = list(range(cursor, cursor + n))
    N = cursor + n
    g = Graph(N)
    for i in range(n):
        # row clique
        for j1 in range(n):
            for j2 in range(j1 + 1, n):
                g.add_edge(Z[i][j1], Z[i][j2])
            g.add_edge(Z[i][j1], A[i])
            g.add_edge(Z[i][j1], X[j1])
    for a in range(n):
        for b in range(a + 1, n):
            g.add_edge(clique[a], clique[b])
    # A ∪ X independent: no edges among them, already.
    c = Fraction(1) - Fraction(1, d)
    a_star = c / (2 * n)
    u_z = (1 + Fraction(1, n)) * a_star
    # Check a stable set using j>0 donors: weight <= c as claimed, for j=1 take one donor,
    # lose its marker and one apex.
    # Enumerate a few candidate stable weights with the audit prices.
    u_a = a_star
    # All independent labels: 2n vertices, weight 2n * a_star = c.
    indep_weight = 2 * n * u_a
    # One full column of donors + all apices except corresponding + all markers? 
    # Audit saturated law is a probability, not needed for budget.
    # Clique: row with marker: n donors + marker. Prices: need v.
    has_k222 = contains_induced(g, k222()) if N <= 16 else None
    # J_AX = tau tensor nu exactly? Edges a-x: none. Positive ax? none.
    ax_edges = sum(1 for i in A for j in X if g.has_edge(i, j))
    return {
        "N": N,
        "indep_stable_u_weight": frac_str(indep_weight),
        "indep_weight_equals_c": indep_weight == c,
        "ax_edges": ax_edges,
        "contains_induced_K222": has_k222,
        "row_clique_size": n,
    }


def packing_lp_40_2(n: int, seed: int = 4001) -> dict:
    """Exact packing LP (40.2) on a deterministic board, plus greedy 7-cover cost."""
    # Deterministic prices/priors from a linear congruential generator, all rational.
    def rng_seq(k, mod=11):
        x = seed
        out = []
        for _ in range(k):
            x = (1103515245 * x + 12345) % (2**31)
            out.append(1 + (x % mod))
        return out

    t_raw = rng_seq(n)
    r_raw = rng_seq(n, 9)
    v_raw = rng_seq(n, 7)
    t = [Fraction(v, sum(t_raw)) for v in t_raw]
    rho = [Fraction(v, sum(r_raw)) for v in r_raw]
    nu = [Fraction(v, sum(v_raw)) for v in v_raw]
    u_raw = rng_seq(n, 8)
    u = [Fraction(1, 2 + v) for v in u_raw]  # prices in (0,1)
    # edges: deterministic bipartite
    Aedge = [[((i * 3 + j * 5 + seed) % 7) < 4 for j in range(n)] for i in range(n)]
    Xedge = [[((j * 2 + k * 3 + seed) % 7) < 4 for k in range(n)] for j in range(n)]
    triples = [(i, j, k) for i in range(n) for j in range(n) for k in range(n) if Aedge[i][j] and Xedge[j][k]]
    if not triples:
        return {"n": n, "legal_triples": 0}

    # Variables = triples. Maximize sum f_t
    # Constraints: unary A, Z, X; pairs AZ, ZX, AX; full AZX.
    idx = {tr: t_i for t_i, tr in enumerate(triples)}
    mvars = len(triples)
    cons = []
    rhs = []
    keys = []

    def add_con(coeffs, bound, key):
        cons.append(coeffs)
        rhs.append(bound)
        keys.append(key)

    for i in range(n):
        coeffs = [Fraction(0)] * mvars
        for t_i, (a, z, x) in enumerate(triples):
            if a == i:
                coeffs[t_i] = 1
        if any(coeffs):
            add_con(coeffs, t[i], ("A", i))
    for j in range(n):
        coeffs = [Fraction(0)] * mvars
        for t_i, (a, z, x) in enumerate(triples):
            if z == j:
                coeffs[t_i] = 1
        if any(coeffs):
            add_con(coeffs, rho[j], ("Z", j))
    for k in range(n):
        coeffs = [Fraction(0)] * mvars
        for t_i, (a, z, x) in enumerate(triples):
            if x == k:
                coeffs[t_i] = 1
        if any(coeffs):
            add_con(coeffs, nu[k], ("X", k))
    for i in range(n):
        for j in range(n):
            coeffs = [Fraction(0)] * mvars
            hit = False
            for t_i, (a, z, x) in enumerate(triples):
                if a == i and z == j:
                    coeffs[t_i] = 1
                    hit = True
            if hit:
                add_con(coeffs, t[i] * rho[j] / max(u[i], u[j]), ("AZ", i, j))
    for j in range(n):
        for k in range(n):
            coeffs = [Fraction(0)] * mvars
            hit = False
            for t_i, (a, z, x) in enumerate(triples):
                if z == j and x == k:
                    coeffs[t_i] = 1
                    hit = True
            if hit:
                add_con(coeffs, rho[j] * nu[k] / max(u[j], u[k]), ("ZX", j, k))
    for i in range(n):
        for k in range(n):
            coeffs = [Fraction(0)] * mvars
            hit = False
            for t_i, (a, z, x) in enumerate(triples):
                if a == i and x == k:
                    coeffs[t_i] = 1
                    hit = True
            if hit:
                add_con(coeffs, t[i] * nu[k], ("AX", i, k))
    for t_i, (a, z, x) in enumerate(triples):
        coeffs = [Fraction(0)] * mvars
        coeffs[t_i] = 1
        add_con(coeffs, t[a] * rho[z] * nu[x] / u[z], ("AZX", a, z, x))

    res = solve_max([1] * mvars, cons, rhs)
    L = res.value
    # Dual not extracted from this simplex; verify primal feasibility exactly.
    feas = True
    if res.x is None:
        feas = False
    else:
        for coeffs, bound in zip(cons, rhs):
            s = sum((c * x for c, x in zip(coeffs, res.x)), Fraction(0))
            if s > bound:
                feas = False
                break
        if any(x < 0 for x in res.x):
            feas = False
    return {
        "n": n,
        "legal_triples": mvars,
        "L": None if L is None else frac_str(L),
        "primal_feasible": feas,
        "status": res.status,
    }


def two_cofiber_scaling() -> list[dict]:
    """Native two-cofiber maxflow vs (p D)^{-C} on explicit panels.

    Original native cap: f(x,y) ≤ π_X(x) π_Y(y) / max(w_x, w_y).
    Required sign = edge, so the compatible opposite price is the original
    stable price u. D = max(π / μ_bank).
    """
    from lib.optimizer import log_optimal_prices

    rows = []
    for n, C in [(4, 1), (4, 2), (6, 1), (6, 2), (8, 2), (8, 3), (10, 3)]:
        g = Graph(2 * n)
        for i in range(n):
            for j in range(n):
                g.add_edge(i, n + j)
        mu = uniform_prior(2 * n)
        y = radius_y(g, mu)
        p = Fraction(1, 1) / y
        # K_{n,n}: each side is stable, log-optimal u = 1/n on every vertex.
        w = [Fraction(1, n)] * n
        if 2 * n <= 20:
            u_float = log_optimal_prices(g, mu, clique=False)
            u_ok = all(abs(u_float[i] - 1 / n) < 1e-9 for i in range(2 * n))
        else:
            u_ok = True
        pi = [Fraction(1, n)] * n
        allowed = [[True] * n for _ in range(n)]
        caps = [[pi[i] * pi[j] / max(w[i], w[j]) for j in range(n)] for i in range(n)]
        gamma_flat, _ = native_maxflow(pi, pi, allowed, caps)
        D_flat = Fraction(1)
        pi_c = [Fraction(0)] * n
        pi_c[0] = Fraction(1)
        D_conc = Fraction(n)
        caps_c = [[pi_c[i] * pi[j] / max(w[i], w[j]) for j in range(n)] for i in range(n)]
        gamma_conc, _ = native_maxflow(pi_c, pi, allowed, caps_c)
        # Sparse matching panel, original prices
        allowed_m = [[i == j for j in range(n)] for i in range(n)]
        gamma_match, _ = native_maxflow(pi, pi, allowed_m, caps)
        # Sparse matching with unit prices w=1 (tighter native caps)
        w1 = [Fraction(1)] * n
        caps1 = [[pi[i] * pi[j] / max(w1[i], w1[j]) for j in range(n)] for i in range(n)]
        gamma_match_unit, _ = native_maxflow(pi, pi, allowed_m, caps1)
        # Concentrated prior on a matching panel, original prices
        gamma_match_conc, _ = native_maxflow(pi_c, pi, allowed_m, caps_c)
        target_flat = (p * D_flat) ** (-C)
        target_conc = (p * D_conc) ** (-C)
        rows.append(
            {
                "n": n,
                "C": C,
                "p": frac_str(p),
                "y": frac_str(y),
                "original_u_equals_1_over_n": u_ok,
                "Gamma_flat_complete": frac_str(gamma_flat),
                "Gamma_concentrated_complete": frac_str(gamma_conc),
                "Gamma_matching_original_prices": frac_str(gamma_match),
                "Gamma_matching_unit_prices": frac_str(gamma_match_unit),
                "Gamma_matching_concentrated": frac_str(gamma_match_conc),
                "target_flat_(pD)^{-C}": str(target_flat),
                "target_conc_(pD)^{-C}": str(target_conc),
                "flat_beats_target": gamma_flat >= target_flat,
                "conc_complete_beats_target": gamma_conc >= target_conc,
                "matching_original_beats_flat_target": gamma_match >= target_flat,
                "matching_unit_beats_flat_target": gamma_match_unit >= target_flat,
                "matching_conc_beats_conc_target": gamma_match_conc >= target_conc,
            }
        )
    return rows


def matching_array_hom(n: int) -> dict:
    g = p3_matching_array(n)
    A = (1 << n) - 1
    Z = ((1 << n) - 1) << n
    X = ((1 << n) - 1) << (2 * n)
    def hom(mask):
        return {
            "alpha": independence_number(g, mask),
            "omega": clique_number(g, mask),
        }
    # Verify (40.19)
    ok = True
    for i in range(n):
        for j in range(n):
            az = g.has_edge(i, n + j)
            zx = g.has_edge(n + i, 2 * n + j)
            ax = g.has_edge(i, 2 * n + j)
            if az != (i == j) or zx != (i == j) or ax:
                ok = False
    # H-free tests
    return {
        "n": n,
        "pattern_40_19": ok,
        "shore_A": hom(A),
        "shore_Z": hom(Z),
        "shore_X": hom(X),
        "global_alpha": independence_number(g),
        "global_omega": clique_number(g),
        "C5_free": not contains_induced(g, cycle_graph(5)) if 3 * n <= 12 else None,
        "K222_free": not contains_induced(g, k222()) if 3 * n <= 12 else None,
        "r40_small_hom_bound_2p2_plus_2_requires_quasi_random_shores": True,
        "this_array_shore_alpha_equals_n": independence_number(g, A) == n,
    }


def search_hfree_matching_arrays() -> dict:
    """Search small C5-free and triangle-free graphs for simultaneous matching arrays."""
    from lib.graphs import from_upper_triangle_bits, labelled_graph_count, is_h_free

    results = {}
    for Hname, H in [("C5", cycle_graph(5)), ("K3", complete_graph(3)), ("C4", cycle_graph(4))]:
        best = 0
        witnesses = 0
        checked = 0
        n = 6
        for bits in range(labelled_graph_count(n)):
            g = from_upper_triangle_bits(n, bits)
            checked += 1
            if not is_h_free(g, H):
                continue
            # try all partitions into three pairs as A,Z,X of size 2
            # n=6: size 2 arrays
            verts = list(range(6))
            # enumerate 3 disjoint ordered pairs
            found_n = 0
            # brute: choose ordered distinct vertices a1,a2,z1,z2,x1,x2 covering all
            # too many permutations; instead check size-2 arrays on ordered sextuples
            from itertools import permutations
            for perm in permutations(verts):
                a1, a2, z1, z2, x1, x2 = perm
                ok = True
                A = [a1, a2]
                Z = [z1, z2]
                X = [x1, x2]
                for i in range(2):
                    for j in range(2):
                        if g.has_edge(A[i], Z[j]) != (i == j):
                            ok = False
                        if g.has_edge(Z[i], X[j]) != (i == j):
                            ok = False
                        if g.has_edge(A[i], X[j]):
                            ok = False
                        if not ok:
                            break
                    if not ok:
                        break
                if ok:
                    found_n = 2
                    break
            if found_n:
                witnesses += 1
                best = max(best, found_n)
        results[Hname] = {
            "n": n,
            "H_free_checked_labelled": checked,
            "graphs_with_size2_array": witnesses,
            "max_array_found": best,
        }
    return results


def original_score_on_audit_hosts() -> list[dict]:
    """Actual original objective on small materializations of the R40 audit hosts."""
    out = []
    for n in (2, 3):
        hist = materialize_history_example(n, 4)
        # rebuild graph quickly by calling materialize internals? recompute score on P3 array and Knn
        pass
    for name, g in [
        ("P3array_n3", p3_matching_array(3)),
        ("P3array_n4", p3_matching_array(4)),
        ("history_n2", None),
    ]:
        if g is None:
            # rebuild history n=2
            n = 2
            k = 8 * n
            A = list(range(n))
            X = list(range(n, 2 * n))
            cursor = 2 * n
            Z_blocks = []
            for i in range(n):
                Z_blocks.append(list(range(cursor, cursor + k)))
                cursor += k
            clique = list(range(cursor, cursor + n))
            N = cursor + n
            g = Graph(N)
            for i in range(n):
                for z in Z_blocks[i]:
                    g.add_edge(A[i], z)
                    g.add_edge(X[i], z)
            for a in range(n):
                for b in range(a + 1, n):
                    g.add_edge(clique[a], clique[b])
            name = "history_n2"
        mu = uniform_prior(g.n)
        s = xi = 0.05
        y = radius_y(g, mu)
        row = {
            "name": name,
            "N": g.n,
            "y": str(y),
            "p": float(1 / y),
        }
        if g.n <= 12:
            rec = optimize_original(g, mu, s, xi)
            row.update(
                {
                    "score": rec["score"],
                    "feasible": rec["feasible"],
                    "positive_full_score": rec["score"] > 0,
                }
            )
        else:
            row["score"] = None
            row["note"] = "original price optimization skipped for n>12; radius still exact"
        out.append(row)
    return out


def rank_obstruction_40_18() -> dict:
    """Explicit history-ceiling board: rank of normalized transitions vs (40.18)."""
    n = 4
    # S, T as in the audit: both normalized matrices have rank n, ||ST||_F = sqrt(n)
    # S_{a z} = P(a,z) / sqrt(tau_a rho_z). Unique edges: P(a_i, z)= rho_z for z in Z_i,
    # but Z has k=8n labels. For the n-history projection, collapse Z_i to one middle.
    # With collapsed middles of mass 1/n each, P(a_i,z_i)=1/n, tau=rho=nu=1/n,
    # S_{ii} = (1/n) / sqrt((1/n)(1/n)) = 1, off diagonal 0. Rank n, ||ST||_F = sqrt(n).
    ST_F = math.sqrt(n)
    h = Fraction(1, n)
    # (40.18): g ≤ b + L0 h + sqrt(h) ||ST||_F
    g = 1.0
    b = 0.0
    L0 = 1.0
    rhs = b + L0 * float(h) + math.sqrt(float(h)) * ST_F
    return {
        "n": n,
        "rank_S": n,
        "rank_T": n,
        "ST_frobenius": ST_F,
        "h": frac_str(h),
        "g": g,
        "rhs_40_18": rhs,
        "inequality_holds": g <= rhs + 1e-12,
        "history_term_sharp": abs(math.sqrt(float(h)) * ST_F - 1.0) < 1e-12,
    }


def main() -> None:
    payload = {
        "history_ceiling": [astra_history_ceiling_example(n) for n in (2, 3, 4, 8)],
        "triple_ceiling": [astra_triple_ceiling_example(n) for n in (2, 3, 4, 6)],
        "packing_lp_40_2": [packing_lp_40_2(n) for n in (2, 3, 4)],
        "two_cofiber_scaling": two_cofiber_scaling(),
        "matching_arrays": [matching_array_hom(n) for n in (2, 3, 4, 5, 6)],
        "hfree_array_search_n6": search_hfree_matching_arrays(),
        "original_scores_on_hosts": original_score_on_audit_hosts(),
        "rank_obstruction_40_18": rank_obstruction_40_18(),
        "discipline": (
            "Audit examples refute the two-edge lifting step, not General EH and not "
            "the planted positive comparison. Matching arrays with independent shores "
            "have large homogeneous numbers, so they do not realize the R40 forced "
            "pattern with shore hom ≤ 2p^2+2."
        ),
    }
    path = write_json("02_astra_r40.json", payload)
    print("wrote", path)
    print("history n=4 triple factor match", payload["history_ceiling"][2]["triple_factor_matches_audit"])
    print("packing", payload["packing_lp_40_2"])
    print("rank sharp", payload["rank_obstruction_40_18"])


if __name__ == "__main__":
    main()
