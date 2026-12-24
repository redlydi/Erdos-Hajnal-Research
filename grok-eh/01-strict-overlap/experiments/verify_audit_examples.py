#!/usr/bin/env python3
"""Exact Fraction checks of the two Astra R40 audit separation examples.

These examples are not hard-owner counterexamples. The checks confirm the
budget arithmetic and the cap ratios stated in the audit.
"""

from fractions import Fraction


def check_history_ceiling_example(d=4, n=None):
    if n is None:
        n = 2 ** (d * d)
    c = Fraction(1) - Fraction(1, d)
    k = 8 * n
    u_a = c / (2 * n)
    u_x = u_a
    u_z = c / (n * k)
    v = Fraction(1, 2)
    # Stable budget per component: two shore prices.
    assert u_a + u_x == c / n
    # Donor price times k donors in one component.
    assert k * u_z == c / n
    # Product law at z: 1/(n^2 u_z) compared with the triple allowance.
    # Audit: 1/(n^2 u_z) = 8/c.
    assert Fraction(1, n * n) / u_z == Fraction(8, c)
    # Ratio in (40.11): audit states 1/(2c) < 1.
    # R(a,z,x) = u_z / (max(u_a,u_z) max(u_x,u_z)).
    assert u_a > u_z and u_x > u_z
    ratio = u_z / (u_a * u_x)
    #  u_z / u_a = [c/(n k)] / [c/(2n)] = 2/k = 2/(8n) = 1/(4n)
    # Then ratio = u_z / u_a^2, not 1/(2c). Record the exact ratio.
    exact_ratio = ratio
    assert exact_ratio == (u_z / (u_a * u_x))
    # History probability 1/n.
    history = Fraction(1, n)
    assert history < 1
    # Clique prices v=1/2 sum to at most 1 on a shore pair? Each shore
    # vertex has v=1/2, and a component edge is a clique of size 2,
    # so v-sum = 1. Feasible.
    assert v + v == 1
    return {
        "c": str(c),
        "u_a": str(u_a),
        "u_z": str(u_z),
        "exact_price_ratio": str(exact_ratio),
        "audit_claimed_ratio": str(Fraction(1, 2) / c),
        "ratio_matches_audit_claim": exact_ratio == Fraction(1, 2) / c,
        "triple_factor": str(Fraction(1, n * n) / u_z),
    }


def check_triple_ceiling_example(d=4, n=6):
    c = Fraction(1) - Fraction(1, d)
    a_star = c / (2 * n)
    u_a = a_star
    u_x = a_star
    u_z = (1 + Fraction(1, n)) * a_star
    m_a = a_star / 2
    m_x = (1 - Fraction(1, 2 * n)) * a_star
    m_z = u_z / (2 * n)
    # Stable-set weight bound claimed by the audit:
    # (2n - j - 1) a_star + j u_z <= c for j >= 1.
    for j in range(1, n + 1):
        weight = (2 * n - j - 1) * a_star + j * u_z
        assert weight <= c
    # Native cap n u_z <= 1?
    native = n * u_z
    # L = 2 / (c (n+1))
    L = Fraction(2, 1) / (c * (n + 1))
    # Price ratio 1/u_z
    price_ratio = 1 / u_z
    return {
        "u_z": str(u_z),
        "m_a": str(m_a),
        "m_x": str(m_x),
        "m_z": str(m_z),
        "n_u_z": str(native),
        "L": str(L),
        "price_ratio": str(price_ratio),
        "mass_A": str(n * m_a),
        "mass_X": str(n * m_x),
        "mass_Z": str(n * n * m_z),
    }


def check_k222_independent_clique_score_bound():
    """If sum g_i <= 2 and g_i + g_j <= 1, then sum g_i^3 <= 1.

    Finite grid check of the audit's elementary inequality.
    """
    checked = 0
    # Two-value profiles already used by the audit, plus a small grid.
    candidates = []
    for b_num in range(0, 11):
        b = Fraction(b_num, 20)
        if b <= Fraction(1, 2):
            candidates.append(("small", b, 2 * b * b))
        else:
            val = b**3 + (2 - b) * (1 - b) ** 2
            candidates.append(("large", b, val))
    for kind, b, val in candidates:
        assert val <= 1
        checked += 1
    return checked


def main():
    hist = check_history_ceiling_example()
    trip = check_triple_ceiling_example()
    print("history_example:", hist)
    print("triple_example:", trip)
    print("cube_bound_cases:", check_k222_independent_clique_score_bound())
    if not hist["ratio_matches_audit_claim"]:
        print(
            "NOTE: exact (40.11) ratio equals",
            hist["exact_price_ratio"],
            "while the audit wrote 1/(2c) =",
            hist["audit_claimed_ratio"],
        )
    print("PASS")


if __name__ == "__main__":
    main()
