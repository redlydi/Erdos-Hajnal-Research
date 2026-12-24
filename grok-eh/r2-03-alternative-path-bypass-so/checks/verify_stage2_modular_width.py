#!/usr/bin/env python3
"""Exact modular-width / near-module checks for Stage 2."""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations


def F(x, d=None) -> Fraction:
    if d is not None:
        return Fraction(x, d)
    return x if isinstance(x, Fraction) else Fraction(x)


def homogeneous_number(n: int, edges: set[tuple[int, int]]) -> int:
    best = 1 if n else 0
    for r in range(1, n + 1):
        for S in combinations(range(n), r):
            ecount = sum(1 for a, b in combinations(S, 2) if (min(a, b), max(a, b)) in edges)
            if ecount == 0 or ecount == r * (r - 1) // 2:
                best = max(best, r)
    return best


def min_hom_and_delta(max_n: int) -> tuple[dict[int, int], Fraction]:
    """Return min homogeneous number for each order, and a rational delta
    with n^delta <= min_hom(n) for 2 <= n <= max_n, checked by integer powers
    only when delta = 1/d.
    """
    min_hom: dict[int, int] = {}
    for n in range(1, max_n + 1):
        possible = list(combinations(range(n), 2))
        best = n
        for mask in range(1 << len(possible)):
            edges = {possible[i] for i in range(len(possible)) if mask & (1 << i)}
            best = min(best, homogeneous_number(n, edges))
        min_hom[n] = best
    # Choose the smallest integer d such that min_hom(n)^d >= n for all n<=max_n.
    d = 1
    while True:
        if all(min_hom[n] ** d >= n for n in range(2, max_n + 1)):
            return min_hom, F(1, d)
        d += 1
        if d > 20:
            raise RuntimeError("delta search failed")


def check_small_order_homogeneous_floors() -> None:
    min_hom, delta = min_hom_and_delta(5)
    assert min_hom[1] == 1
    assert min_hom[2] == 2
    assert min_hom[3] == 2
    assert min_hom[4] == 2
    assert min_hom[5] == 2  # C5
    # delta = 1/d with d large enough that 2^d >= 5.
    d = delta.denominator
    assert 2 ** d >= 5
    for n, h in min_hom.items():
        if n >= 2:
            assert h ** d >= n


def check_cograph_quotients_are_homogeneous() -> None:
    # Complete and empty quotients of any small order are homogeneous.
    for n in range(1, 6):
        empty: set[tuple[int, int]] = set()
        complete = set(combinations(range(n), 2))
        assert homogeneous_number(n, empty) == n
        assert homogeneous_number(n, complete) == n


def check_p4_is_prime_order_four() -> None:
    # P4: 0-1-2-3. No nontrivial module.
    edges = {(0, 1), (1, 2), (2, 3)}
    n = 4

    def is_module(S: tuple[int, ...]) -> bool:
        Sset = set(S)
        outside = [v for v in range(n) if v not in Sset]
        for x in outside:
            bits = [((min(x, y), max(x, y)) in edges) for y in S]
            if any(bits) and not all(bits):
                return False
        return True

    nontrivial = []
    for r in range(2, n):
        for S in combinations(range(n), r):
            if is_module(S):
                nontrivial.append(S)
    assert nontrivial == []
    assert homogeneous_number(4, edges) == 2


def check_repair_factor_from_mismatch() -> None:
    """If sum_j e_ij <= theta * b_i and theta < 2, repaired price stays positive."""
    for b in (F(1), F(1, 2), F(2, 3), F(3, 5)):
        for theta in (F(0), F(1, 4), F(1, 2), F(1), F(3, 2)):
            repaired = b - F(1, 2) * theta * b
            assert repaired == b * (1 - theta / 2)
            if theta < 2:
                assert repaired > 0
                lam = repaired / b
                assert lam == 1 - theta / 2
                assert F(0) < lam <= 1
                # Repair bill surrogate 1/lam >= 1.
                assert F(1) / lam >= 1


def check_entropy_budget_bounded_width() -> None:
    """Fixed modular width => fixed delta => fixed r; s=1/k eventually rs<1."""
    # For delta=1/4, R67 requires r >= max(2/delta, 1/delta+2, 1) = 8.
    delta = F(1, 4)
    r = max(2 / delta, 1 / delta + 2, F(1))
    assert r == 8
    for k in range(9, 20):
        s = F(1, k)
        assert r * s < 1
        xi = F(1, k * k)
        logp = F(k ** 3)
        H_floor = ((1 - s) / s) * logp
        budget = r * (xi + xi * logp) / (1 - r * s)
        assert H_floor > budget


def check_near_module_repair_bill_constant() -> None:
    """A fixed repair factor lambda=1/2 gives a constant surrogate bill 2."""
    lam = F(1, 2)
    bill = F(1) / lam
    assert bill == 2
    # Constant bill is o(log 1/M) on the hard-limit scale; finite surrogate:
    for log_inv_M in (8, 16, 32, 64):
        assert bill < log_inv_M


def main() -> None:
    checks = [
        check_small_order_homogeneous_floors,
        check_cograph_quotients_are_homogeneous,
        check_p4_is_prime_order_four,
        check_repair_factor_from_mismatch,
        check_entropy_budget_bounded_width,
        check_near_module_repair_bill_constant,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL STAGE-2 MODULAR CHECKS PASSED")


if __name__ == "__main__":
    main()
