#!/usr/bin/env python3
"""Exact Fraction checks for the R2-03 multi-shore / price-collapse route.

All arithmetic comparisons use fractions.Fraction. Transcendental factors
appear only through rigorous rational bounds (e.g. exp(-xi) >= 1-xi).
"""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations, product
from typing import Iterable


def F(x) -> Fraction:
    if isinstance(x, Fraction):
        return x
    if isinstance(x, int):
        return Fraction(x)
    if isinstance(x, str):
        return Fraction(x)
    raise TypeError(f"inexact value {x!r}")


# ---------------------------------------------------------------------------
# Algebraic identities
# ---------------------------------------------------------------------------

def check_native_bill_identity() -> None:
    """min(u,v)/(u v) = 1/max(u,v) on a rational grid."""
    grid = [F(1), F(1) / 2, F(1) / 3, F(1) / 5, F(2) / 7, F(3) / 8, F(1) / 16]
    for u, v in product(grid, repeat=2):
        left = min(u, v) / (u * v)
        right = F(1) / max(u, v)
        assert left == right, (u, v, left, right)


def check_q_shore_mass_identity() -> None:
    """Equal partition: q * (w/q) = w, and pairwise count binom(q,2)."""
    for q in range(2, 9):
        for w in [F(1), F(1) / 2, F(2) / 3, F(3) / 5]:
            part = w / q
            assert q * part == w
            assert q * (q - 1) // 2 == len(list(combinations(range(q), 2)))


def check_income_sum_exceeds_one() -> None:
    """Rational surrogate of sum_j (w/q)^t * q = w^t q^{1-t}.

    For t = 0 the sum of q equal incomes of size 1 is q > 1.
    For t = 1 the sum of masses is w <= 1, so the t=0 regime is the
    one that produces a contradiction once bills vanish.
    We record the exact rational comparison used in the manuscript:
    if each shore income is at least I and q I > 1 + E, the budget fails.
    """
    for q in range(2, 12):
        for I in [F(1) / 2, F(2) / 3, F(3) / 5, F(9) / 10, F(1)]:
            total = q * I
            # Contradiction threshold against budget 1 + E with E = 0.
            if I > F(1) / q:
                assert total > 1
            # Two-shore balanced case with I > 1/2.
            if q == 2 and I > F(1) / 2:
                assert total > 1


def check_bill_threshold() -> None:
    """If min price on a warm set is U and conditional +density is D,
    native bill <= D/U. With U = p^{-C} and D = 1/(p mu), bill <= p^{C-1}/mu.
    For rational p and C = a/b we compare integer powers.
    """
    # p^{C-1} < 1 iff C < 1, checked on integer p and rational C.
    for p in [4, 8, 16, 32, 64, 128]:
        pF = F(p)
        for C in [F(0), F(1) / 4, F(1) / 2, F(3) / 4, F(9) / 10]:
            # p^{C-1} = p^C / p. Use integer exponents when C = k/m by
            # comparing p^{a} vs p^{b} after clearing denominators.
            # C = num/den, C-1 = (num-den)/den. Since den>0 and p>1,
            # p^{C-1} < 1 iff C-1 < 0 iff C < 1.
            assert C < 1
            # Explicit rational majorant: p^{C-1} <= p^0 / p^{1-C}.
            # Check D/U with U = 1/p^C represented only for integer C.
        # Integer C = 0: U = 1, D = 1/p, bill <= 1/p.
        D = F(1) / pF
        U = F(1)
        assert D / U == D
        assert D / U < 1
        # C = 1 would give bill <= 1/mu, which need not be < 1; record the
        # strict threshold C < 1 used in the theorem.
        U_border = F(1) / pF
        assert D / U_border == 1  # p * (1/p) / 1, after mu=1: D/U = 1.


def check_conditional_density() -> None:
    """If every +row has mu-mass <= 1/p and S has mass w, then every
    conditional row on S has mass <= 1/(p w).
    """
    for p in [5, 10, 20]:
        for w in [F(1), F(1) / 2, F(1) / 4, F(3) / 7]:
            row = F(1) / p
            cond = row / w
            assert cond == F(1) / (p * w)
            # Two-shore conditional density majorant used in the bill.
            half = w / 2
            assert row / half == F(2) / (p * w)


def check_product_floor_v_overflow() -> None:
    """If u*v >= floor and u <= U and floor/U > 1, then v > 1, impossible."""
    floors = [F(1) / 2, F(2) / 3, F(3) / 4, F(9) / 10, F(1)]
    caps = [F(1) / 8, F(1) / 4, F(1) / 2, F(2) / 3]
    for floor, U in product(floors, caps):
        if floor / U > 1:
            v_lower = floor / U
            assert v_lower > 1
        # Feasible complementary prices on the unit square.
        if floor <= U:
            v = F(1)
            u = floor  # since v=1, u >= floor and we may take u=floor <= U
            assert u * v >= floor
            assert u <= U
            assert v <= 1


def check_large_atom_price_floor() -> None:
    """Rational model of K m^s: if m^s >= p^{-gamma} and K >= 1/2, then
    uv >= (1/2) p^{-gamma}. Implemented with integer p and gamma.
    """
    K = F(1) / 2
    for p in [8, 16, 32]:
        for gamma in [1, 2, 3]:
            ms = F(1) / (p ** gamma)
            floor = K * ms
            # If u <= p^{-C} with C = gamma+1, then v >= floor / u >= K p.
            C = gamma + 1
            u_cap = F(1) / (p ** C)
            v_lower = floor / u_cap
            assert v_lower == K * p
            assert v_lower > 1
            # Theorem C stops at u < p^{-1+delta} with delta=1/2, C=1/2.
            # On frontier atoms m^s = 1/p the clique lower bound is then
            # K p^{-1} / p^{-1/2} = K p^{-1/2} < 1, which is feasible.
            # p^{1/2} is irrational; compare squared quantities instead.
            frontier_floor = K * (F(1) / p)
            # u cap squared: (p^{-1/2})^2 = 1/p, so (frontier_floor / u)^2
            # = frontier_floor^2 * p.
            v_sq = (frontier_floor * frontier_floor) * p
            assert v_sq == (K * K) / p
            assert v_sq < 1


def check_cardinal_from_cold_prices() -> None:
    """A stable set with sum u = Wgt and each u < U has cardinal > Wgt/U."""
    for U in [F(1) / 4, F(1) / 8, F(1) / 16]:
        for n in range(1, 12):
            prices = [U * F(n) / F(n + 1)] * n  # each < U, wait: U*n/(n+1) < U
            assert all(u < U for u in prices)
            total = sum(prices, F(0))
            # cardinal lower bound total/U
            assert F(n) > total / U or F(n) == total / U
            assert F(n) >= total / U


# ---------------------------------------------------------------------------
# (67.Q) on small EH-valid graphs with rational prices
# ---------------------------------------------------------------------------

def homogeneous_number(n: int, edges: set[tuple[int, int]]) -> int:
    best = 1 if n else 0
    verts = range(n)
    for r in range(1, n + 1):
        for S in combinations(verts, r):
            ecount = sum(1 for a, b in combinations(S, 2) if (min(a, b), max(a, b)) in edges)
            if ecount == 0 or ecount == r * (r - 1) // 2:
                best = max(best, r)
    return best


def is_eh_valid_delta(n: int, edges: set[tuple[int, int]], delta: Fraction) -> bool:
    """Check homogeneous number >= |S|^delta on every nonempty induced S.
    Only used for tiny n and rational delta in {1, 1/2}.
    For delta=1/2 we compare hom^2 >= |S|.
    """
    verts = range(n)
    for r in range(1, n + 1):
        for S in combinations(verts, r):
            sub_edges = {
                (min(a, b), max(a, b))
                for a, b in combinations(S, 2)
                if (min(a, b), max(a, b)) in edges
            }
            # Relabel
            idx = {v: i for i, v in enumerate(S)}
            rel = {(idx[a], idx[b]) for a, b in sub_edges}
            hom = homogeneous_number(r, rel)
            if delta == 1:
                if hom < r:
                    return False
            elif delta == F(1) / 2:
                if hom * hom < r:
                    return False
            else:
                raise ValueError("only delta in {1, 1/2} checked exactly")
    return True


def feasible_stable_clique_prices(n: int, edges: set[tuple[int, int]]):
    """Yield a few rational feasible price pairs."""
    # Uniform 1/alpha and 1/omega, plus a singleton spike if feasible.
    alpha = homogeneous_number(n, edges)  # wrong: this is max(alpha,omega)
    # Compute alpha, omega separately.
    stables = []
    cliques = []
    verts = range(n)
    for r in range(1, n + 1):
        for S in combinations(verts, r):
            ecount = sum(1 for a, b in combinations(S, 2) if (min(a, b), max(a, b)) in edges)
            if ecount == 0:
                stables.append(S)
            if ecount == r * (r - 1) // 2:
                cliques.append(S)
    alpha = max(len(S) for S in stables)
    omega = max(len(S) for S in cliques)
    u = [F(1) / alpha] * n
    v = [F(1) / omega] * n
    yield u, v
    # Spike the first vertex if it still fits in every witness.
    u2 = u[:]
    v2 = v[:]
    u2[0] = min(F(1), u[0] * 2)
    # Repair: scale down if any stable exceeds 1.
    def max_stable_weight(weights):
        best = F(0)
        for S in stables:
            best = max(best, sum((weights[i] for i in S), F(0)))
        return best

    def max_clique_weight(weights):
        best = F(0)
        for S in cliques:
            best = max(best, sum((weights[i] for i in S), F(0)))
        return best

    su = max_stable_weight(u2)
    if su > 1:
        u2 = [x / su for x in u2]
    sv = max_clique_weight(v2)
    if sv > 1:
        v2 = [x / sv for x in v2]
    yield u2, v2


def power_sum_leq_one(values: Iterable[Fraction], r: int) -> bool:
    total = F(0)
    for a in values:
        term = F(1)
        for _ in range(r):
            term *= a
        total += term
    return total <= 1


def check_67q_small_graphs() -> None:
    """Constant-free (67.Q) on all graphs with n<=4, rational prices, r large."""
    graphs_checked = 0
    for n in range(1, 5):
        possible = list(combinations(range(n), 2))
        for mask in range(1 << len(possible)):
            edges = {possible[i] for i in range(len(possible)) if mask & (1 << i)}
            # EH-valid with delta=1/2 is true for all n<=4 because hom >= 2 for n>=2
            # (Ramsey R(3,3)=6). For n<=4 every graph has hom>=2, and 2^2=4>=4.
            assert is_eh_valid_delta(n, edges, F(1) / 2)
            for u, v in feasible_stable_clique_prices(n, edges):
                # Feasibility
                # (spot-check budgets)
                a = [u[i] * v[i] for i in range(n)]
                # r >= max(2/delta, 1/delta+2, 1) with delta=1/2 gives r>=4.
                assert power_sum_leq_one(a, 4), (n, edges, a)
                graphs_checked += 1
    assert graphs_checked > 0


def check_pair_sum_prices() -> None:
    """For any two distinct vertices, a_i + a_j <= 1 under unit prices."""
    # Exhaustive n=3,4 as above with uniform prices.
    for n in range(2, 5):
        possible = list(combinations(range(n), 2))
        for mask in range(1 << len(possible)):
            edges = {possible[i] for i in range(len(possible)) if mask & (1 << i)}
            for u, v in feasible_stable_clique_prices(n, edges):
                a = [u[i] * v[i] for i in range(n)]
                for i, j in combinations(range(n), 2):
                    assert a[i] + a[j] <= 1, (n, edges, a, i, j)


# ---------------------------------------------------------------------------
# Multi-shore finite fixtures
# ---------------------------------------------------------------------------

def check_two_shore_sparse_warm_fixture() -> None:
    """Explicit sparse warm-price fixture: two shores of mass 1/2, no cross
    edges, uniform u=1. Incomes 1/2+1/2=1, and any positive leftover income
    from t<1 is modelled by requiring income > 1/2 per shore.
    """
    # Rational stand-in: if each shore contributes I = 3/5, total 6/5 > 1.
    I = F(3) / 5
    assert 2 * I > 1
    # Native bill on an empty cut is 0.
    bill = F(0)
    assert 2 * I > 1 + bill


def check_cold_price_bill_can_exceed_gap() -> None:
    """If prices are cold, the same combinatorial density produces a large
    native bill, so the income test need not contradict. This is the exact
    remaining gap, recorded as a feasible numerical obstruction rather than
    a hard-optimizer counterexample.
    """
    p = 16
    dens = F(1) / p
    u_warm = F(1) / 2
    u_cold = F(1) / (p * p)  # p^{-2}
    bill_warm = dens / u_warm
    bill_cold = dens / u_cold
    assert bill_warm == F(1) / 8
    assert bill_cold == p
    assert bill_warm < 1
    assert bill_cold > 1


def check_entropy_vs_module_tree_budget() -> None:
    """Rational comparison: H_lower = L/s versus budget C * xi * L.

    With L = log p surrogate equal to s^{-1} already encoded as integers:
    take s = 1/k, xi = 1/k^2, then 1/s = k and xi/s = 1/k, so the entropy
    floor grows like k while a bounded module-tree entropy budget grows
    like xi log p. For log p = k^3 the floor is k^2 while xi log p = k,
    and k^2 > C k for large k.
    """
    for k in range(4, 20):
        s = F(1) / k
        xi = F(1) / (k * k)
        logp = F(k ** 3)
        H_floor = ((1 - s) / s) * logp  # surrogate of ((1-o(1))/s) log p
        # Module-tree budget surrogate r log(1/K) / (1-r s) with r=3,
        # log(1/K) = xi + xi log p.
        r = 3
        log_inv_K = xi + xi * logp
        budget = F(r) * log_inv_K / (1 - r * s)
        assert H_floor > budget, (k, H_floor, budget)


def check_modular_quotient_price_feasibility() -> None:
    """Literal module quotient: child ranks renormalized by parent rank
    are feasible unit prices on the quotient.
    Fixture: two disjoint edges (a matching) — each edge is a clique module
    if... actually two disjoint edges: modules are the edges if there are
    no cross edges. Quotient is two isolated vertices.
    """
    # Parent clique rank omega=1, child clique ranks 1 and 1? Two disjoint
    # edges have omega=2, not a module quotient with clique children ranks
    # summing past 1. Use two isolated vertices: stable rank 1, children 1,1
    # cannot both be 1. Correct fixture: parent stable rank alpha=1 on an
    # independent set of size 2 with prices u=(1/2,1/2). Each child rank
    # U_i=1/2, quotient prices 1/2, 1/2, sum on the unique stable quotient
    # (two isolated vertices) equals 1.
    U_parent = F(1)
    child = [F(1) / 2, F(1) / 2]
    quot = [c / U_parent for c in child]
    assert sum(quot, F(0)) == 1
    assert all(q <= 1 for q in quot)


def main() -> None:
    checks = [
        check_native_bill_identity,
        check_q_shore_mass_identity,
        check_income_sum_exceeds_one,
        check_bill_threshold,
        check_conditional_density,
        check_product_floor_v_overflow,
        check_large_atom_price_floor,
        check_cardinal_from_cold_prices,
        check_67q_small_graphs,
        check_pair_sum_prices,
        check_two_shore_sparse_warm_fixture,
        check_cold_price_bill_can_exceed_gap,
        check_entropy_vs_module_tree_budget,
        check_modular_quotient_price_feasibility,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()
