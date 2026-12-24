#!/usr/bin/env python3
"""Quantifier checks for the Dot-3 R62 two-cofiber gate.

G(C) asks for native mass >= (p D)^{-C} uniformly in D >= 1.
A bound that assumes D <= p^A for one fixed A does not imply G(C).
"""

from fractions import Fraction


def native_gate(p, D, C):
    return Fraction(1, 1) / (p * D) ** C


def check_superpolynomial_D_separates():
    p = 16
    C = 3
    poly_D = p**2
    # Superpolynomial stand-in: D = 2^{p}. Compare after taking logs later;
    # here use an exact integer larger than every p^A for A <= 4.
    super_D = 2 ** (p + 1)
    assert super_D > p**4
    gate_poly = native_gate(p, poly_D, C)
    gate_super = native_gate(p, super_D, C)
    assert gate_super < gate_poly
    # A polynomial lower bound p^{-A} with A = C(1+2) matches the poly-D gate
    # but sits strictly above the super-D gate.
    poly_bound = Fraction(1, p ** (C * 3))
    assert poly_bound == gate_poly
    assert gate_super < poly_bound
    return {
        "gate_poly_D": str(gate_poly),
        "gate_super_D": str(gate_super),
        "poly_bound": str(poly_bound),
    }


def check_planted_density_is_polynomial():
    # R40 shore domination is p^{C_*} for fixed C_*, hence D = p^{C_*}.
    # The planted gate at that density is a fixed inverse power of p.
    p = 32
    Cstar = 6
    C = 5
    D = p**Cstar
    gate = native_gate(p, D, C)
    assert gate == Fraction(1, p ** (C * (1 + Cstar)))
    return str(gate)


def main():
    print("superpoly:", check_superpolynomial_D_separates())
    print("planted_poly_gate:", check_planted_density_is_polynomial())
    print("PASS")


if __name__ == "__main__":
    main()
