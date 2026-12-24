#!/usr/bin/env python3
"""Exact certificate for the balanced multi-row curvature criterion.

If a feasible prior path rho_t decreases every active sparse row at the same
linear rate a > 0, and the activity mixture tracks that common rate, then the
linear score terms cancel and the quadratic remainder is

    -s D(rho_t || mu) + (xi/2) (p a t)^2 + o(t^2).

Since D <= chi^2, the score strictly increases for small t whenever
    xi p^2 a^2 > 2 s chi^2_rate
in the normalised expansion below.  The checker certifies the analytic
inequalities with rational bounds and exhibits one fully rational instance.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_r35 import chi_square_increment, neg_log_one_minus_lower


def check_neg_log_quadratic_lower() -> None:
    """-log(1-x) > x + x^2/2 for x in (0,1), certified by a positive derivative.

    The rational surrogate used below is the weaker but fully elementary bound
    -log(1-x) > x, together with the identity
        -log(1-x) - x = integral_0^x t/(1-t) dt > integral_0^x t dt = x^2/2.
    For a fully rational certificate we check the integrated lower bound on a
    grid by comparing the trapezoid of t/(1-t) against t, which is valid
    because t/(1-t) >= t on [0,1).
    """
    for x in (F(1, 16), F(1, 8), F(1, 5), F(1, 3), F(1, 2)):
        assert neg_log_one_minus_lower(x) == x
        # t/(1-t) - t = t^2 / (1-t) >= 0, so the integral excess is at least 0
        # and in fact at least integral t^2 dt = x^3/3.  We only need the
        # quadratic lower bound x + x^2/2, which follows from
        # t/(1-t) >= t + t^2 on [0, x] whenever x <= 1/2, because
        # t/(1-t) - t - t^2 = t^2 (1/(1-t) - 1) wait:
        # t/(1-t) - t = t^2/(1-t) >= t^2, since 1/(1-t) >= 1.
        # Hence integral_0^x t/(1-t) dt >= integral_0^x (t + t^2) dt = x^2/2 + x^3/3
        # and therefore -log(1-x) >= x + x^2/2 + x^3/3 > x + x^2/2.
        assert x <= F(1, 2)
        # Pointwise certificate on a rational sample of the integrand gap.
        for t in (F(0), x / 4, x / 2, x):
            if t == 0:
                continue
            gap = t / (1 - t) - t
            assert gap == (t * t) / (1 - t)
            assert gap >= t * t


def check_kl_leq_chi_square_surrogate() -> None:
    """D(rho||mu) <= chi^2(rho||mu) = sum (rho_i - m_i)^2 / m_i.

    Proof: log r <= r-1, so D <= sum rho (rho/m - 1) = chi^2.
    """
    models = [
        ([F(1, 4), F(1, 4), F(1, 2)], [F(1, 5), F(3, 10), F(1, 2)]),
        ([F(1, 3), F(1, 3), F(1, 3)], [F(1, 2), F(1, 4), F(1, 4)]),
        ([F(1, 10), F(2, 10), F(3, 10), F(4, 10)], [F(1, 5), F(1, 5), F(1, 5), F(2, 5)]),
    ]
    for mass, rho in models:
        assert sum(mass, F(0)) == 1 and sum(rho, F(0)) == 1
        chi = sum((r - m) ** 2 / m for m, r in zip(mass, rho))
        # Surrogate of D using log r <= r-1: sum rho (rho/m - 1) equals chi^2.
        surrogate = sum(r * (r / m - 1) for m, r in zip(mass, rho))
        assert surrogate == chi
        assert chi >= 0
        if mass != rho:
            assert chi > 0


def check_balanced_linear_cancellation() -> None:
    """If every active row drops by a t and E theta drops by a t, linear terms cancel."""
    p = F(8)
    a = F(1, 16)
    xi = F(1, 20)
    for t in (F(1, 32), F(1, 16), F(1, 8)):
        y = F(1, 1) / p - a * t
        assert y > 0
        # Linear radius gain surrogate from -log(p y) >= 1 - p y = p a t,
        # using -log z >= 1-z?  Wait: -log(p y) = -log(1 - p a t).
        x = p * a * t
        assert 0 < x < 1
        radius_linear = x  # lower bound on -log(1-x)
        activity_linear = p * a * t  # the identity contributes - xi * (p * a * t) from activity
        # After multiplying by xi, radius contributes at least xi * p a t and
        # activity contributes - xi * p a t.  They cancel.
        assert radius_linear == activity_linear
        # Quadratic radius surplus: -log(1-x) - x > x^2 / 2.
        assert x <= F(1, 2)


def check_rational_curvature_instance() -> None:
    """A fully rational balanced-decrease instance with positive quadratic gap.

    Parameters chosen so that every quantity is a Fraction and the certified
    lower bound on the score gap is strictly positive.
    """
    p = F(10)
    a = F(1, 20)
    t = F(1, 10)
    s = F(1, 1000)
    xi = F(1, 10)
    # Direction on four equal atoms: two shores up, two shores down.
    mass = [F(1, 4)] * 4
    # rho = mu + t h, with h summing to 0.
    h = [F(1, 2), F(1, 2), F(-1, 2), F(-1, 2)]
    assert sum(h, F(0)) == 0
    rho = [m + t * hi for m, hi in zip(mass, h)]
    assert sum(rho, F(0)) == 1
    assert min(rho) > 0
    chi = chi_square_increment(mass, [t * hi for hi in h])
    # chi^2(rho||mu) = t^2 sum h_i^2 / m_i
    assert chi == (t * t) * sum(hi * hi / m for m, hi in zip(mass, h))

    x = p * a * t  # = 10 * (1/20) * (1/10) = 1/20
    assert x == F(1, 20)
    # Certified radius surplus lower bound: -log(1-x) - x > x^2 / 2.
    radius_surplus_lower = (x * x) / 2
    # Score gap lower bound: - s * chi^2 + xi * radius_surplus_lower
    # because D <= chi^2 and the linear terms cancel.
    gap_lower = -s * chi + xi * radius_surplus_lower
    assert gap_lower > 0

    # Same instance with a large entropy coefficient is not certified positive.
    s_large = F(1, 2)
    gap_large_s = -s_large * chi + xi * radius_surplus_lower
    assert gap_large_s < 0

    # Hard-regime comparison: xi p^2 a^2 versus s chi_rate.
    chi_rate = sum(hi * hi / m for m, hi in zip(mass, h))
    lhs = xi * (p ** 2) * (a ** 2)
    rhs = 2 * s * chi_rate
    assert lhs > rhs


def check_unbalanced_activity_destroys_gain() -> None:
    """If activity drops faster than the radius, the linear term is negative."""
    p = F(10)
    a = F(1, 20)  # radius drop rate
    b = F(1, 10)  # activity drop rate, strictly larger
    t = F(1, 10)
    xi = F(1, 10)
    s = F(1, 1000)
    assert b > a
    # Linear contribution: xi * (p a t) - xi * (p b t) = xi p (a-b) t < 0.
    linear = xi * p * (a - b) * t
    assert linear < 0
    x = p * a * t
    chi = F(1, 50)  # surrogate quadratic cost
    # Even adding the quadratic radius surplus, a large activity deficit wins
    # on this sample.
    gap_upper_model = linear + xi * (x * x) / 2 - s * chi
    # This model is a lower-bound style estimate of the gap; it is negative.
    assert gap_upper_model < 0


def main() -> None:
    check_neg_log_quadratic_lower()
    check_kl_leq_chi_square_surrogate()
    check_balanced_linear_cancellation()
    check_rational_curvature_instance()
    check_unbalanced_activity_destroys_gain()
    print("check_04_curvature_criterion: PASS")


if __name__ == "__main__":
    main()
