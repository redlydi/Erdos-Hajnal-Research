#!/usr/bin/env python3
"""Exact Stage-2 checks: sharpness of the p^{-1} price threshold and q-shore bills."""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations


def F(x, d=None) -> Fraction:
    if d is not None:
        return Fraction(x, d)
    return x if isinstance(x, Fraction) else Fraction(x)


def pair_bill_majorant(p: int, q: int, c: Fraction, C_num: int, C_den: int) -> Fraction:
    """Majorant (q/c) * p^{C-1} for rational C = C_num/C_den.

    Implemented only for integer C, where p^{C-1} is rational.
    """
    if C_den != 1:
        raise ValueError("integer C required for exact p-powers")
    C = C_num
    return (F(q) / c) * (F(p) ** (C - 1))


def income_sum_surrogate(q: int) -> Fraction:
    """t=xi=0 surrogate: each constant-mass shore contributes income 1."""
    return F(q)


def check_boundary_C_equals_one_inconclusive() -> None:
    """At price threshold p^{-1}, two half-shores have income ~2 and bill majorant 2."""
    p = 64
    q = 2
    c = F(1)
    income = income_sum_surrogate(q) * F(1, 2) * 2  # two shores of mass 1/2: each -> 1
    # More explicitly: sum of two shore incomes tends to 2.
    income = F(2)
    bill = pair_bill_majorant(p, q, c, 1, 1)
    # pair bill majorant (q/c) p^{0} = 2; budget 1+bill = 3 >= 2, no contradiction.
    assert bill == 2
    assert income <= 1 + bill


def check_C_greater_than_one_bills_dominate() -> None:
    p = 32
    q = 2
    c = F(1)
    income = F(2)
    for C in (2, 3, 4):
        bill = pair_bill_majorant(p, q, c, C, 1)
        assert bill == F(q) * (F(p) ** (C - 1))
        assert bill > income
        assert income <= 1 + bill


def check_increasing_q_worsens_boundary_ratio() -> None:
    """At C=1, income grows like q while total pair-bill majorant grows like q^3."""
    p = 16
    c = F(1)
    ratios = []
    for q in range(2, 8):
        income = income_sum_surrogate(q)
        pair = pair_bill_majorant(p, q, c, 1, 1)
        total_bill = F(q * (q - 1) // 2) * pair
        ratios.append(total_bill / income)
        # No contradiction from the crude majorant: income <= 1 + total_bill.
        assert income <= 1 + total_bill
    for a, b in zip(ratios, ratios[1:]):
        assert b > a


def check_delta_positive_bills_vanish_exactly() -> None:
    """For C = 1/2, pair bill majorant (q/c) p^{-1/2} compared after squaring."""
    q = 4
    c = F(1, 2)
    for p in (16, 64, 256, 1024):
        # bill^2 = (q/c)^2 / p
        bill_sq = ((F(q) / c) ** 2) / p
        assert bill_sq == F(q * q) / (c * c * p)
        # Eventually bill < 1, checked by bill_sq < 1.
        if p >= 256:
            assert bill_sq < 1


def check_cold_core_not_native_cold() -> None:
    """If min u = p^{-2} and density = 1/p, native bill majorant = p."""
    for p in (8, 16, 32):
        dens = F(1, p)
        u = F(1, p * p)
        bill = dens / u
        assert bill == p
        assert bill > 1


def check_q3_does_not_repair_C_equals_one() -> None:
    income = F(3)  # three constant-mass shores, t=0 surrogate
    # Each pair bill majorant at C=1, q=3, c=1 equals 3; three pairs give 9.
    total_bill = F(3) * F(3)
    assert income <= 1 + total_bill


def check_window_weight_arithmetic() -> None:
    """If hom <= p^2 and u < p^{-2}, cold stable weight < 1.

    Rational model: hom = p^2, u = 1/p^2 * 1/2, weight <= 1/2 < 1.
    """
    for p in (4, 8, 16):
        hom = p * p
        u = F(1, 2 * p * p)
        assert hom * u == F(1, 2)
        assert hom * u < 1
        # Boundary u = 1/p^2 gives weight 1, compatible with alpha_u = 1.
        assert hom * F(1, p * p) == 1


def check_balanced_partition_masses() -> None:
    for q in range(2, 7):
        for w in (F(1), F(2, 3), F(1, 5)):
            parts = [w / q] * q
            assert sum(parts, F(0)) == w
            assert len(list(combinations(range(q), 2))) == q * (q - 1) // 2


def main() -> None:
    checks = [
        check_boundary_C_equals_one_inconclusive,
        check_C_greater_than_one_bills_dominate,
        check_increasing_q_worsens_boundary_ratio,
        check_delta_positive_bills_vanish_exactly,
        check_cold_core_not_native_cold,
        check_q3_does_not_repair_C_equals_one,
        check_window_weight_arithmetic,
        check_balanced_partition_masses,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL STAGE-2 PRICE CHECKS PASSED")


if __name__ == "__main__":
    main()
