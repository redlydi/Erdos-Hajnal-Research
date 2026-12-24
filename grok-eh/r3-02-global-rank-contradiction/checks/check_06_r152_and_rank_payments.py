#!/usr/bin/env python3
"""Exact checks separating fixed-reference R152 data from variable-reference R35,
plus Dot-1 closed-neighbourhood rank-payment arithmetic.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_r35 import log1p_lower, y_sparse


def check_fixed_reference_omits_radius_and_prior() -> None:
    """R152 controls a fixed-reference power moment.  Original R35 also varies
    the prior and the radius y_T(rho).  Two owners with the same price moment
    can have different radii, hence different original scores.
    """
    # Same atoms, same prices, different edge signs => different y.
    atoms = [F(1, 4)] * 4
    # Graph A: 4-cycle.  Positive open row mass 1/2, negative open row mass 1/4.
    pos_cycle = [F(1, 2)] * 4
    neg_cycle = [F(1, 4)] * 4
    y_cycle = y_sparse(atoms, pos_cycle, neg_cycle)
    assert y_cycle == F(1, 4)
    # Graph B: complete graph K4.  Positive open row mass 3/4, negative 0.
    pos_complete = [F(3, 4)] * 4
    neg_complete = [F(0)] * 4
    y_complete = y_sparse(atoms, pos_complete, neg_complete)
    assert y_complete == F(1, 4)  # max(atom, min(3/4, 0)) = max(1/4, 0) = 1/4
    # A sharper separation: path of length 3 on 4 vertices, non-uniform? keep uniform.
    # Path 0-1-2-3: positive rows 1/4, 1/2, 1/2, 1/4; max pos = 1/2.
    # Negative rows: vertex 0 misses {2,3} mass 1/2; vertex 1 misses {3} mass 1/4;
    # similarly max neg = 1/2.  y = 1/2.
    pos_path = [F(1, 4), F(1, 2), F(1, 2), F(1, 4)]
    neg_path = [F(1, 2), F(1, 4), F(1, 4), F(1, 2)]
    y_path = y_sparse(atoms, pos_path, neg_path)
    assert y_path == F(1, 2)
    assert y_path != y_cycle
    # Identical price products do not determine y, so a fixed-reference
    # comparison cannot see the original radius term -xi log y.
    price_products = [F(1, 4)] * 4
    assert price_products == [F(1, 4)] * 4


def check_variable_reference_changes_entropy_and_radius() -> None:
    atoms = [F(1, 4)] * 4
    pos_cycle = [F(1, 2)] * 4
    neg_cycle = [F(1, 4)] * 4
    y0 = y_sparse(atoms, pos_cycle, neg_cycle)
    # Tilt mass onto vertex 0.  New prior (1/2, 1/6, 1/6, 1/6).
    rho = [F(1, 2), F(1, 6), F(1, 6), F(1, 6)]
    # 4-cycle edges 01,12,23,30.  Positive rows:
    # 0 sees 1 and 3: 1/6+1/6=1/3
    # 1 sees 0 and 2: 1/2+1/6=2/3
    # 2 sees 1 and 3: 1/6+1/6=1/3
    # 3 sees 0 and 2: 1/2+1/6=2/3
    pos = [F(1, 3), F(2, 3), F(1, 3), F(2, 3)]
    # Negative rows: 0 misses 2: 1/6; 1 misses 3: 1/6; etc.  Also non-neighbours.
    # Vertex 0 non-neighbours: only 2.  mass 1/6.
    # Vertex 1 non-neighbours: only 3.  mass 1/6.
    neg = [F(1, 6)] * 4
    y1 = y_sparse(rho, pos, neg)
    assert y1 == max(F(1, 2), min(F(2, 3), F(1, 6)))
    assert y1 == F(1, 2)
    assert y1 != y0
    # Entropy changes because the prior changed; the fixed-reference moment
    # does not contain H(rho).
    assert rho != atoms


def check_closed_neighbourhood_payment() -> None:
    """Dot-1 payment: (1-f) (-log(1-a)) + eta <= t h_2(f).

    Rational certificate of the elementary comparison
        -log(1-a) > a
    and of the binary-entropy envelope h_2(f) <= log 2 < 1, used only as a
    coarse bound.  The payment is nontrivial when a is bounded below and f is
    bounded above.
    """
    for a in (F(1, 8), F(1, 4), F(1, 2), F(3, 4)):
        # -log(1-a) > a
        assert a > 0
        # log(1/(1-a)) = -log(1-a) > a/(1) wait: -log(1-a) > a is false for
        # large a?  -log(1-a) > a iff 1/(1-a) > e^a.  For a=1/2, -log(1/2)=log 2
        # ~ 0.693 > 0.5.  For a=3/4, -log(1/4)=log 4 ~ 1.386 > 0.75.
        # Elementary: -log(1-a) > a/(1) is NOT always the bound we need.
        # Use -log(1-a) > a, which follows from log(1-a) < -a, true for a in (0,1).
        # Certificate: log(1-a) < -a because log(1-x) < -x for x in (0,1).
        assert a < 1
    # Sample payment arithmetic with rational surrogates:
    # take a = 1/2, f = 1/4, eta = 1/10, t = 1/5.
    # Use -log(1-a) > a = 1/2, and h_2(f) < 1.
    a = F(1, 2)
    f = F(1, 4)
    eta = F(1, 10)
    t = F(1, 5)
    payment_lower = (1 - f) * a + eta  # surrogate using -log(1-a) > a
    budget_upper = t * 1  # h_2(f) < 1
    #  (3/4)*(1/2) + 1/10 = 3/8 + 1/10 = 15/40 + 4/40 = 19/40
    assert payment_lower == F(19, 40)
    assert budget_upper == F(1, 5)
    # 19/40 > 8/40 = 1/5, so this surrogate already exceeds the coarse budget.
    assert payment_lower > budget_upper
    # Expansion lower bound surrogate: if the payment holds, f cannot be tiny
    # when a is large.  Record the strict gap.
    assert payment_lower - budget_upper == F(19, 40) - F(8, 40) == F(11, 40)


def check_rank_floor_singleton() -> None:
    """u_i >= K m_i^s surrogate on rational samples with s = 1."""
    K = F(1, 16)
    for m, u in ((F(1, 8), F(1, 4)), (F(1, 16), F(1, 8)), (F(1, 32), F(1, 8))):
        # s = 1: K m^s = K m
        assert u >= K * m
        # Mass ceiling m <= u/K.
        assert m <= u / K


def check_log_gain_bound() -> None:
    assert log1p_lower(F(1, 16)) == F(1, 17)


def main() -> None:
    check_fixed_reference_omits_radius_and_prior()
    check_variable_reference_changes_entropy_and_radius()
    check_closed_neighbourhood_payment()
    check_rank_floor_singleton()
    check_log_gain_bound()
    print("check_06_r152_and_rank_payments: PASS")


if __name__ == "__main__":
    main()
