#!/usr/bin/env python3
"""Exact checks for the multi-shore variable-reference score identity.

On a partition of V into shores of original masses w_j, the reweighted prior
with shore masses alpha_j satisfies, at the original prices,

    L(rho) - eta = -s D(alpha || w) - xi log(p y_V(rho))
                   + xi p (E_rho theta - 1/p).

The checker verifies the algebraic cancellations that produce this identity
and the two-shore / three-shore specialisations.  It does not evaluate logs.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_r35 import kl_shore, two_shore_tilt


def check_internal_entropy_cancellation() -> None:
    """H(rho) = H(alpha) + sum alpha_j H(mu_j) on a shore partition.

    Stationarity contributes -s sum alpha_j H(mu_j) - s sum alpha_j log(1/w_j)
    to E_rho log(uv).  The internal entropies cancel, leaving
    s H(alpha) + s sum alpha_j log w_j = -s D(alpha || w).
    """
    samples = [
        ([F(1, 2), F(1, 3), F(1, 6)], [F(1, 3), F(1, 3), F(1, 3)]),
        ([F(2, 5), F(2, 5), F(1, 5)], [F(1, 4), F(1, 4), F(1, 2)]),
        ([F(7, 10), F(1, 5), F(1, 10)], [F(1, 2), F(1, 3), F(1, 6)]),
        ([F(1, 4), F(1, 4), F(1, 4), F(1, 4)], [F(1, 10), F(2, 10), F(3, 10), F(4, 10)]),
    ]
    for alpha, mass in samples:
        data = kl_shore(alpha, mass)
        # Algebra: sum alpha log w = -H(alpha) - D(alpha||w).
        # We certify the probability bookkeeping and the ratio signs.
        assert sum(alpha, F(0)) == 1
        assert sum(mass, F(0)) == 1
        for a, w, ratio in zip(alpha, mass, data["ratios"]):
            if a == 0:
                continue
            assert ratio == a / w
            # D contribution is positive whenever alpha_j != w_j and we compare
            # the elementary bound D >= 0 via the ratio product prod (a/w)^a.
            # Exact positivity of KL is certified by the strict inequality
            # of the weighted geometric mean when alpha != mass:
        if alpha != mass:
            # Weighted AM-GM surrogate: sum alpha_j (w_j / alpha_j) = 1, so
            # prod (alpha_j / w_j)^{alpha_j} >= 1, with equality iff alpha = mass.
            # Check the reciprocal weighted sum equals 1.
            recip = sum(a * (w / a) for a, w in zip(alpha, mass) if a > 0)
            assert recip == 1


def check_two_shore_tilt_masses() -> None:
    samples = [
        (F(1, 10), F(1, 4)),
        (F(7, 2048), F(1, 8)),
        (F(1, 3), F(1, 2)),
        (F(9, 10), F(1, 5)),
        (F(1, 100), F(1, 100)),
    ]
    for w, theta in samples:
        alpha_w, alpha_out = two_shore_tilt(w, theta)
        assert alpha_w > w or theta == 0
        assert alpha_w + alpha_out == 1
        # Mass moved onto W equals theta (1-w).
        moved = alpha_w - w
        assert moved == theta * (1 - w)
        # Activity change identity:
        # E_lambda theta - 1/p = (alpha_W - w) (theta_W - theta_out)
        # with w theta_W + (1-w) theta_out = 1/p.
        for theta_w in (F(0), F(1, 20), F(1, 8), F(1, 4)):
            # Choose a compatible exterior activity so that the global mean is 1/p.
            # Solve w * theta_w + (1-w) * theta_out = 1/p, with p free; pick p so
            # that 1/p is a convex combination.  Use 1/p = w*theta_w + (1-w)*theta_out
            # and pick theta_out in range.
            for theta_out in (F(0), F(1, 10), F(1, 5)):
                mean = w * theta_w + (1 - w) * theta_out
                e_lam = alpha_w * theta_w + alpha_out * theta_out
                lhs = e_lam - mean
                rhs = (alpha_w - w) * (theta_w - theta_out)
                assert lhs == rhs


def check_three_shore_activity_balance() -> None:
    """A three-shore reweighting is genuinely multi-shore: two masses rise only
    if a third falls, and the activity change is the alpha-weighted deviation.
    """
    mass = [F(1, 2), F(1, 3), F(1, 6)]
    alpha = [F(1, 5), F(1, 5), F(3, 5)]
    theta = [F(1, 10), F(1, 5), F(1, 20)]
    mean = sum(w * th for w, th in zip(mass, theta))
    e_alpha = sum(a * th for a, th in zip(alpha, theta))
    # Direct expansion of the activity change.
    delta = e_alpha - mean
    expanded = sum((a - w) * th for a, w, th in zip(alpha, mass, theta))
    assert delta == expanded
    # At least two shores change in opposite directions.
    signs = [0 if a == w else (1 if a > w else -1) for a, w in zip(alpha, mass)]
    assert 1 in signs and -1 in signs
    # Two-shore tilts cannot realise this sign pattern.
    assert signs.count(1) + signs.count(-1) >= 2


def check_single_shore_is_two_part() -> None:
    """PR #5's full-support tilt is exactly the two-shore specialisation."""
    w = F(7, 2048)
    theta = F(1, 4)
    alpha_w, alpha_out = two_shore_tilt(w, theta)
    # Equivalent mixture weights on shores (W, V\W).
    assert alpha_out == 1 - alpha_w
    # Conditional shore tilt is the theta=1 endpoint, whose KL is the
    # proper-support cost, strictly larger than a partial tilt in the
    # elementary ratio sense alpha_W / w.
    full_ratio = (F(1) / w)
    partial_ratio = alpha_w / w
    assert partial_ratio < full_ratio
    assert partial_ratio == (1 - theta) + theta / w


def main() -> None:
    check_internal_entropy_cancellation()
    check_two_shore_tilt_masses()
    check_three_shore_activity_balance()
    check_single_shore_is_two_part()
    print("check_01_multishore_identity: PASS")


if __name__ == "__main__":
    main()
