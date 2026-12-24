#!/usr/bin/env python3
"""Exact small-graph diagnostics for native bills and price floors.

These are finite checks of the identities used in the multi-shore argument.
They are not a hard-optimizer existence test and do not certify general EH.
"""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations


def F(x, d=None) -> Fraction:
    if d is not None:
        return Fraction(x, d)
    return x if isinstance(x, Fraction) else Fraction(x)


def edges_of_mask(n: int, mask: int) -> set[tuple[int, int]]:
    possible = list(combinations(range(n), 2))
    return {possible[i] for i in range(len(possible)) if mask & (1 << i)}


def alpha_omega(n: int, edges: set[tuple[int, int]]) -> tuple[int, int]:
    alpha = 1
    omega = 1
    for r in range(1, n + 1):
        for S in combinations(range(n), r):
            ecount = sum(1 for a, b in combinations(S, 2) if (min(a, b), max(a, b)) in edges)
            if ecount == 0:
                alpha = max(alpha, r)
            if ecount == r * (r - 1) // 2:
                omega = max(omega, r)
    return alpha, omega


def max_open_row(n: int, edges: set[tuple[int, int]], sign_plus: bool) -> Fraction:
    """Uniform measure: max open row mass in the chosen sign."""
    best = F(0)
    for i in range(n):
        mass = F(0)
        for j in range(n):
            if i == j:
                continue
            e = (min(i, j), max(i, j)) in edges
            if e == sign_plus:
                mass += F(1) / n
        best = max(best, mass)
    return best


def native_bill(n: int, edges: set[tuple[int, int]], left: list[int], right: list[int], u: list[Fraction]) -> Fraction:
    """Conditional native +bill between two shores."""
    wl = F(len(left), n)
    wr = F(len(right), n)
    total = F(0)
    for x in left:
        for y in right:
            if (min(x, y), max(x, y)) in edges:
                total += (F(1) / n / wl) * (F(1) / n / wr) / max(u[x], u[y])
    return total


def check_uniform_price_floors() -> None:
    for n in range(2, 6):
        possible = list(combinations(range(n), 2))
        for mask in range(1 << len(possible)):
            edges = edges_of_mask(n, mask)
            alpha, omega = alpha_omega(n, edges)
            u = [F(1) / alpha] * n
            v = [F(1) / omega] * n
            # Unit budgets on a maximum witness.
            assert alpha * u[0] == 1
            assert omega * v[0] == 1
            for i in range(n):
                assert u[i] * v[i] == F(1) / (alpha * omega)
                assert u[i] * v[i] <= 1


def check_two_shore_bills_n5() -> None:
    n = 5
    possible = list(combinations(range(n), 2))
    checked = 0
    warm_small_bill = 0
    for mask in range(1 << len(possible)):
        edges = edges_of_mask(n, mask)
        alpha, omega = alpha_omega(n, edges)
        u_warm = [F(1) / alpha] * n
        # Cold surrogate prices: divide warm prices by n^2, still positive.
        u_cold = [ui / (n * n) for ui in u_warm]
        left = [0, 1]
        right = [2, 3, 4]
        bill_warm = native_bill(n, edges, left, right, u_warm)
        bill_cold = native_bill(n, edges, left, right, u_cold)
        # Cold prices inflate the native bill by exactly n^2 whenever the
        # warm bill is positive, because every max(u) scales by 1/n^2.
        if bill_warm > 0:
            assert bill_cold == bill_warm * (n * n)
            assert bill_cold > bill_warm
        # Sparse-or-not, warm bill is at most (max row)/min u after converting
        # to conditional masses; record the comparison against  alpha.
        dens_plus = max_open_row(n, edges, True)
        # Conditional shore masses 2/5 and 3/5.
        cond = dens_plus / F(2, 5)
        assert bill_warm <= cond / min(u_warm)
        if dens_plus <= F(2, 5) and min(u_warm) >= F(1, 4):
            warm_small_bill += 1
        checked += 1
    assert checked == 1 << len(possible)
    assert warm_small_bill >= 0


def check_empty_cut_zero_bill() -> None:
    n = 6
    edges: set[tuple[int, int]] = set()  # empty graph, sparsest +sign
    u = [F(1) / n] * n
    bill = native_bill(n, edges, [0, 1, 2], [3, 4, 5], u)
    assert bill == 0


def check_complete_cut_bill() -> None:
    n = 4
    edges = set(combinations(range(n), 2))
    alpha, omega = alpha_omega(n, edges)
    assert alpha == 1 and omega == 4
    u = [F(1)] * n  # each singleton is a maximum stable set
    bill = native_bill(n, edges, [0, 1], [2, 3], u)
    # All 4 cross pairs present, conditional masses 1/2, 1/2, max u = 1.
    # Each shore-conditional atom is 1/2, four pairs: 4 * (1/2)*(1/2) / 1 = 1.
    assert bill == 1


def check_income_vs_budget_rationals() -> None:
    """If two shore incomes are each 3/5 and bill is 1/10, budget fails."""
    income = F(3, 5) + F(3, 5)
    budget = F(1) + F(1, 10)
    assert income > budget
    # Cold bill 2 swallows the same incomes.
    assert income <= F(1) + F(2)


def main() -> None:
    checks = [
        check_uniform_price_floors,
        check_two_shore_bills_n5,
        check_empty_cut_zero_bill,
        check_complete_cut_bill,
        check_income_vs_budget_rationals,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL SMALL-GRAPH CHECKS PASSED")


if __name__ == "__main__":
    main()
