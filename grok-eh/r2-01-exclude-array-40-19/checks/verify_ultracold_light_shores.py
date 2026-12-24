#!/usr/bin/env python3
"""Exact Fraction checks: ultra-cold atom ceilings force light array shores.

All comparisons are finite rational stand-ins for the hard-limit exponents.
They do not replace the asymptotic proof in MANUSCRIPT.md.
"""

from fractions import Fraction


def check_g1_threshold_algebra():
    """Cloud 1 / Corollary G2 threshold algebra, reused as the light-shore cut."""
    checked = 0
    for p, J0 in [(9, 40), (16, 40), (25, 48), (36, 56)]:
        # 2p^2+2 <= p^3 for p >= 2
        assert 2 * p * p + 2 <= p ** 3
        # p^{3-2 J0} < p^{4-2 J0}
        assert 3 - 2 * J0 < 4 - 2 * J0
        checked += 1
    return checked


def check_ultracold_mass_below_threshold():
    """If C0 > 2 J0 and s is small, n * m_cold < mu_*.

    Exponents in log_p units:
      shore mass <= k - (C0 - 1)/s     (atom ceiling with xi < 1)
      mu_*        = (4 - 2 J0)/s
    """
    reports = []
    for k in (4, 5, 6, 8):
        J0 = 8 * (k + 1)
        C0 = 2 * J0 + 1
        for s_inv in (8, 16, 32, 64, 128):
            s = Fraction(1, s_inv)
            mass_exp = Fraction(k) - Fraction(C0 - 1, 1) / s
            mu_exp = Fraction(4 - 2 * J0, 1) / s
            assert mass_exp < mu_exp, (k, C0, s, mass_exp, mu_exp)
            reports.append((k, str(s), str(mass_exp), str(mu_exp)))
    return reports


def check_g1_silent_on_ultracold_ceiling():
    """The ultra-cold n-atom mass ceiling lies below the ultra-cold G1 threshold.

    Threshold exponent (4 - C0)/s versus ceiling k - (C0 - 1)/s.
    """
    checked = 0
    for k in (4, 5, 6):
        J0 = 8 * (k + 1)
        C0 = 2 * J0 + 3
        for s_inv in (10, 20, 50, 100):
            s = Fraction(1, s_inv)
            ceiling = Fraction(k) - Fraction(C0 - 1, 1) / s
            thresh = Fraction(4 - C0, 1) / s
            # ceiling < thresh iff k s + 1 < 4, true for s <= 1/10 and k <= 6
            assert ceiling < thresh
            checked += 1
    return checked


def check_sample_misses_light_core():
    """If a core has mass <= p^{-A} and the sample law is dominated by D mu
    with D = p^C, then n = p^k samples miss the core once A > k + C.
    """
    checked = 0
    for k, C, A in [(4, 3, 8), (5, 4, 10), (6, 5, 12), (8, 6, 16)]:
        # n * D * mass <= p^{k+C-A} < 1
        assert k + C - A < 0
        checked += 1
    return checked


def main():
    print("g1_threshold_cases:", check_g1_threshold_algebra())
    rows = check_ultracold_mass_below_threshold()
    print("ultracold_mass_rows:", len(rows))
    print("g1_silent_cases:", check_g1_silent_on_ultracold_ceiling())
    print("sample_miss_cases:", check_sample_misses_light_core())
    print("PASS")


if __name__ == "__main__":
    main()
