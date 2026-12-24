#!/usr/bin/env python3
"""Exact and high-precision checks for the shore rank-price exclusion.

Original R35 floor used here:
    alpha(S) * omega(S) >= K * mu(S)^s,    K = exp(-xi) * p^{-xi}.
Combinatorial comparison:
    alpha(S) <= hom(S) * max_u(S),    omega(S) <= 1.

All Fraction comparisons are strict finite checks of the algebraic threshold.
The floating checks illustrate the hard-limit scales; they are not the proof.
"""

from fractions import Fraction
import math


def exclusion_holds(floor, hom, max_u):
    """True when the rank floor strictly exceeds hom * max_u."""
    return floor > hom * max_u


def check_fraction_threshold_grid():
    checked = 0
    # Finite rational stand-ins. If floor > hom * U and omega <= 1,
    # the product floor cannot hold.
    for floor, hom, U in [
        (Fraction(1, 2), 8, Fraction(1, 32)),
        (Fraction(2, 3), 10, Fraction(1, 20)),
        (Fraction(1, 5), 6, Fraction(1, 40)),
        (Fraction(9, 10), 4, Fraction(1, 8)),
    ]:
        assert exclusion_holds(floor, hom, U)
        # The contradictory upper product is hom * U * 1.
        assert floor > hom * U
        checked += 1
    # A light shore can evade the test: floor below the combinatorial cap.
    assert not exclusion_holds(Fraction(1, 100), 8, Fraction(1, 32))
    return checked


def check_atom_ceiling_vs_threshold():
    """Compare log_p scales.

    Exclusion threshold from K * mu^s > p^{2-2*J0}:
        mu > p^{(2-2*J0)/s}   up to p^{o(1/s)} factors.
    Atom ceiling: any n = p^k labels have mass at most n * M,
        M <= p^{-(1-o)/s}, so mass <= p^{k - (1-o)/s}.

    For J0 >= 2 the threshold exponent (2-2*J0)/s is strictly smaller
    than k - 1/s for large 1/s. Thus a shore whose mass is within a
    fixed factor of the atom-ceiling maximum is excluded, while a shore
    of mass below the threshold is not excluded by this comparison.
    """
    reports = []
    for p_exp, s_inv, k, J0 in [
        (6, 8, 4, 40),
        (12, 20, 4, 40),
        (20, 40, 4, 40),
        (12, 20, 5, 48),
    ]:
        # Work in log_p units with exact Fractions.
        s = Fraction(1, s_inv)
        thresh_exp = Fraction(2 - 2 * J0, 1) / s  # (2-2 J0)/s
        max_mass_exp = Fraction(k) - Fraction(1, 1) / s
        assert thresh_exp < max_mass_exp
        reports.append(
            {
                "log_p": p_exp,
                "s": str(s),
                "threshold_log_p": str(thresh_exp),
                "atom_max_mass_log_p": str(max_mass_exp),
                "threshold_below_atom_max": True,
            }
        )
    return reports


def check_price_cap_implies_small_stable_weight():
    hom = 2 * 10**4 + 2  # stand-in for 2 p^2 + 2 at p = 100
    U = Fraction(1, 10**6)
    upper_alpha = hom * U
    assert upper_alpha < 1
    # If the floor is at least 1/2, exclusion holds.
    assert exclusion_holds(Fraction(1, 2), hom, U)
    return str(upper_alpha)


def illustrate_hard_limit():
    rows = []
    for p in (10**6, 10**9, 10**12):
        logp = math.log(p)
        xi = 0.5 * math.sqrt(math.log(2) / logp)
        s = xi / (logp ** 0.5)
        k = 4
        J0 = 8 * (k + 1)
        # threshold exponent (2-2 J0)/s
        thresh = (2 - 2 * J0) / s
        atom_max = k - 1 / s
        rows.append(
            {
                "p": p,
                "s": s,
                "threshold_log_p_mass": thresh,
                "atom_ceiling_log_p_mass": atom_max,
                "moderate_t_xi_log_p": (s + xi) * xi * logp,
            }
        )
        assert thresh < atom_max
        assert (s + xi) * xi * logp < math.log(2)
    return rows


def main():
    print("fraction_threshold_cases:", check_fraction_threshold_grid())
    print("price_cap_upper_alpha:", check_price_cap_implies_small_stable_weight())
    for row in check_atom_ceiling_vs_threshold():
        print("scale:", row)
    for row in illustrate_hard_limit():
        print("hard_limit:", row)
    print("PASS")


if __name__ == "__main__":
    main()
