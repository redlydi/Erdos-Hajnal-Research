#!/usr/bin/env python3
"""Exact checks for minimality saturation and heavy alpha-bounded cores."""

from fractions import Fraction
import math


def check_saturation_gap():
    """If F has EH exponent delta and k * delta > 2, then n^delta > 2p^2+2."""
    checked = 0
    for p, delta_num, delta_den in [
        (9, 1, 2),
        (16, 1, 3),
        (25, 2, 5),
        (11, 1, 4),
    ]:
        delta = Fraction(delta_num, delta_den)
        # choose k > 2 / delta
        k = int(2 / delta) + 2
        n = p ** k
        R = 2 * p * p + 2
        # n^delta > R, tested by integer powers when delta = a/b:
        # n^a > R^b
        assert n ** delta_num > R ** delta_den
        checked += 1
    return checked


def check_core_g1_implication():
    """A heavy ultra-cold core with alpha <= R violates the rank-price floor."""
    checked = 0
    for floor, R, U in [
        (Fraction(1, 2), 8, Fraction(1, 32)),
        (Fraction(2, 3), 10, Fraction(1, 20)),
        (Fraction(1, 5), 6, Fraction(1, 40)),
        (Fraction(9, 10), 4, Fraction(1, 8)),
    ]:
        assert floor > R * U
        checked += 1
    # Light core: floor below the combinatorial cap, G1 silent.
    assert not (Fraction(1, 100) > 8 * Fraction(1, 32))
    return checked


def check_partner_can_supply_native_degree():
    """A single ultra-cold neighbour can meet D_A >= d.

    tau / u = d is feasible for rational prices. Extra neighbours are
    therefore not forced by the native-degree lower bound alone.
    """
    tau = Fraction(1, 100)
    u = Fraction(1, 1000)
    d = Fraction(1, 20)
    contrib = tau / u
    assert contrib >= d
    # Ordinary mass of that single neighbour is tau, which can sit below p^{-2 J0}
    # in a rational model with a small degree budget.
    b = tau
    assert b >= d * u
    return str(contrib)


def check_degree_one_completion_counts():
    """Miya leaf completion: n^{delta} beats R for the recorded exponents."""
    checked = 0
    for p, k, R_factor in [(9, 6, 1), (16, 8, 1), (25, 6, 1)]:
        n = p ** k
        R = 2 * p * p + 2
        # delta = 1/2 model: n^{1/2} > R for these k
        assert n > R * R
        checked += 1
    return checked


def check_kst_square_comparison():
    """Integer form of (1/2) sqrt(n) > 2p^2+2 for n = p^6, p >= 9."""
    checked = 0
    for p in (9, 11, 16, 25, 81):
        n = p ** 6
        # (1/2) sqrt(n) > 2p^2+2 iff n > 4 (2p^2+2)^2
        assert n > 4 * (2 * p * p + 2) ** 2
        checked += 1
    return checked


def main():
    print("saturation_gap_cases:", check_saturation_gap())
    print("core_g1_cases:", check_core_g1_implication())
    print("partner_degree_contrib:", check_partner_can_supply_native_degree())
    print("leaf_completion_cases:", check_degree_one_completion_counts())
    print("c4_half_sqrt_cases:", check_kst_square_comparison())
    print("isqrt_9_6:", math.isqrt(9 ** 6))
    print("PASS")


if __name__ == "__main__":
    main()
