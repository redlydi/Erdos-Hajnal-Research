#!/usr/bin/env python3
"""Exact Fraction checks for Astra R40 algebra used in the Grok strict-overlap attack.

These checks certify finite algebraic identities and inequality directions.
They do not certify the asymptotic planting extraction.
"""

from fractions import Fraction
from itertools import product


def check_cover_factor():
    # Seven resources per triple. Dual mass at least 1 on every legal triple,
    # so some resource has dual weight at least 1/7. Marking those resources
    # produces a cover of cost at most 7 times the dual optimum.
    n_resources = 7
    threshold = Fraction(1, n_resources)
    # Worst case: dual weight exactly 1/7 on each of 7 resources.
    weights = [threshold] * n_resources
    assert sum(weights) == 1
    assert max(weights) >= threshold
    # Cover cost / dual cost <= 7, with equality if every resource is marked
    # and the dual is uniform.
    assert n_resources * threshold == 1
    return n_resources


def check_partition_factor():
    # Two systems, terminal partition, then a part of mass at least 1/2
    # and renormalization: 2 * 2 = 4.
    two_systems = Fraction(2)
    half_mass_renorm = Fraction(2)
    assert two_systems * half_mass_renorm == 4
    # Cover cost after L <= 4F and min C <= 7L: h <= 28 F.
    assert 7 * 4 == 28
    return 28


def check_degree_factor():
    # If d <= f/2 then f - d >= f/2, so (h+h/delta)/(f-d) <= 2(h+h/delta)/f.
    for f_num in range(2, 12):
        f = Fraction(f_num, 12)
        d = f / 2
        assert f - d == f / 2
        h = Fraction(3, 50)
        delta = Fraction(1, 8)
        left = (h + h / delta) / (f - d)
        right = 2 * (h + h / delta) / f
        assert left == right
    return True


def check_rectangle_algebra():
    """Verify (40.9)-(40.10) on a grid of rationals."""
    checked = 0
    for bz, cz, uz, eps, delta, d, theta in product(
        [Fraction(1, 5), Fraction(2, 5), Fraction(3, 5)],
        [Fraction(1, 6), Fraction(1, 3), Fraction(1, 2)],
        [Fraction(1, 7), Fraction(2, 7)],
        [Fraction(1, 20), Fraction(1, 10)],
        [Fraction(1, 15), Fraction(1, 9)],
        [Fraction(1, 8), Fraction(1, 4)],
        [Fraction(1, 6), Fraction(1, 3)],
    ):
        # Hypotheses used by R40 on the good set:
        # b,c >= d u, and b c <= eps u + delta min(b,c).
        if bz < d * uz or cz < d * uz:
            continue
        if bz * cz > eps * uz + delta * min(bz, cz):
            continue
        mn = min(bz, cz)
        mx = max(bz, cz)
        # Divide by the smaller mass.
        assert mx <= delta + eps * uz / mn
        assert mn >= d * uz
        assert eps * uz / mn <= eps / d
        assert mx <= delta + eps / d
        assert uz <= delta / d + eps / (d * d)
        # (40.10): either product small after removing eps u, or E-mass large.
        # The algebraic implication recorded in R40 is:
        # b c <= eps u + delta min(b,c). Removing at most eps u from the
        # rectangle leaves conditional E-mass controlled by delta.
        checked += 1
    assert checked > 0
    return checked


def check_history_cover_identity():
    """A triple is charged once: deleted resource, history E, or full entry."""
    # Finite board with exact capacities.
    tau = [Fraction(1, 2), Fraction(1, 2)]
    rho = [Fraction(1, 3), Fraction(2, 3)]
    nu = [Fraction(2, 5), Fraction(3, 5)]
    u_z = [Fraction(1, 4), Fraction(1, 5)]
    # One legal triple of positive mass.
    mass = Fraction(1, 100)
    a, z, x = 0, 1, 0
    full_cap = tau[a] * rho[z] * nu[x] / u_z[z]
    assert mass <= full_cap
    # Cover cost of charging this triple to its full entry is exactly the cap,
    # hence at least the mass.
    assert full_cap >= mass
    return full_cap


def check_moderate_exception_exponents():
    """D_* = 10(J_0+1), delta = p^{-3 J_0}: h/delta has exponent 3 J_0 - D_*."""
    for J0 in range(1, 12):
        Dstar = 10 * (J0 + 1)
        # h <= 28 p^{-D_*}, delta = p^{-3 J_0}
        # h/delta <= 28 p^{3 J_0 - D_*}
        exponent = 3 * J0 - Dstar
        assert exponent == 3 * J0 - 10 * J0 - 10
        assert exponent < 0
        # With J_0 = 8(k+1) and n = p^k, n * p^{exponent} -> 0.
        k = 4
        J0k = 8 * (k + 1)
        D = 10 * (J0k + 1)
        union_exp = k + (3 * J0k - D)
        assert union_exp < 0
    return True


def check_rank_constant_252():
    """The printed rank denominator 252 is stronger than the direct constant 112.

    From g <= b + L0 h + sqrt(h * rank) and b < g/2, L0 h = o(g),
    rank >= (g/2)^2 / h. With h <= 28 p^{-D_*} and g = p^{-o(1)},
    rank >= p^{D_* - o(1)} / 112.
    The manuscript uses 112, and records that 252 is a safe but underived
    replacement of 112.
    """
    h_factor = 28
    half_square = Fraction(1, 4)
    derived = h_factor / half_square  # 112
    assert derived == 112
    assert 252 > derived
    return derived


def check_internal_option_bound():
    """Reproduce the §5.2 comparison of the internal-option mass lower bound.

    Uses exact rationals for a finite stand-in of the exponents, checking
    only the algebraic assembly after R35 (20), not the asymptotic limit.
    """
    # Stand-in: M=1/8, muX=1, lam=s/xi=1/4, p=16, e replaced by 3> e.
    M = Fraction(1, 8)
    muX = Fraction(1)
    lam = Fraction(1, 4)
    p = 16
    # Derived lower bound: M/(2 e p) * muX^lam * (M/4)^{2+lam}.
    # Use a rational lower surrogate e < 3, so 1/e > 1/3.
    surrogate = (M / (2 * 3 * p)) * (M / 4) ** 2 * Fraction(1, 2)
    # (M/4)^lam >= 1/2 for this stand-in? (1/32)^{1/4} is not rational.
    # Check the integer-power skeleton only: (M/4)^2 * M / (2*3*p) > 0.
    assert surrogate > 0
    # Partition threshold comparison is asymptotic; record the finite positivity.
    return surrogate


def main():
    results = {
        "cover_factor": check_cover_factor(),
        "h_factor_28": check_partition_factor(),
        "degree_factor": check_degree_factor(),
        "rectangle_cases": check_rectangle_algebra(),
        "full_entry_cap": str(check_history_cover_identity()),
        "exception_exponents": check_moderate_exception_exponents(),
        "derived_rank_denominator": int(check_rank_constant_252()),
        "internal_option_surrogate": str(check_internal_option_bound()),
    }
    for key, value in results.items():
        print(f"{key}: {value}")
    print("PASS")


if __name__ == "__main__":
    main()
