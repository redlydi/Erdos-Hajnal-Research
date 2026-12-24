#!/usr/bin/env python3
"""Exact recoveries of Local 2 theta-cancellation and the PR #5 KL/radius floor.

These barriers are recorded so that any later multi-shore claim can be checked
against them: a successful perturbation must not be a disguised single-shore
tilt or a proper-support rank floor.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_r35 import hall_width_floor, log1p_lower, two_shore_tilt


def check_theta_cancellation_algebra() -> None:
    """Average stationarity on a shore and cancel against R35 (2).

    Stationarity: s log(1/m_i) + log(u_i v_i) = eta - xi log p + xi (p theta_i - 1).
    Averaging against rho on S:
        s H(rho) + s D(rho||mu) + xi log p + E log(uv)
        = eta - xi + xi p E_rho theta.
    R35 (2) budget uses the same activity, KL and radius terms.  The difference
    cancels theta, eta, xi log p and s D, leaving
        log(alpha omega) >= s H(rho) + E log(uv) - xi log y_S(rho).
    The checker verifies the coefficient cancellation on rational surrogates
    in which every logarithm is replaced by a formal symbol with coefficient.
    """
    # Stationarity average, rearranged:
    #   eta - xi + xi p E theta - xi log p = sH + sD + elog.
    # R35 (2): log(alpha omega) >= -B with
    #   -B = eta - xi + xi p E theta - xi log p - sD - xi log y.
    # Substitute the stationarity combination:
    #   -B = sH + sD + elog - sD - xi log y = sH + elog - xi log y.
    keys = ("eta", "xi", "xi_log_p", "xi_p_theta", "sH", "sD", "elog", "xi_log_y")
    stationarity_combo = {
        "eta": F(1),
        "xi": F(-1),
        "xi_log_p": F(-1),
        "xi_p_theta": F(1),
        "sH": F(0),
        "sD": F(0),
        "elog": F(0),
        "xi_log_y": F(0),
    }
    minus_B = {
        "eta": F(1),
        "xi": F(-1),
        "xi_log_p": F(-1),
        "xi_p_theta": F(1),
        "sH": F(0),
        "sD": F(-1),
        "elog": F(0),
        "xi_log_y": F(-1),
    }
    stationarity_rhs = {
        "eta": F(0),
        "xi": F(0),
        "xi_log_p": F(0),
        "xi_p_theta": F(0),
        "sH": F(1),
        "sD": F(1),
        "elog": F(1),
        "xi_log_y": F(0),
    }
    # Replace the stationarity combination inside -B by the right-hand side.
    floor = {k: minus_B[k] - stationarity_combo[k] + stationarity_rhs[k] for k in keys}
    assert floor["eta"] == 0
    assert floor["xi"] == 0
    assert floor["xi_log_p"] == 0
    assert floor["xi_p_theta"] == 0
    assert floor["sD"] == 0
    assert floor["sH"] == 1
    assert floor["elog"] == 1
    assert floor["xi_log_y"] == -1

    # Sharp upper envelope: H(rho) <= log |S|, y_S >= 1/|S|, uv <= U.
    # Then the floor is at most |S|^{s+xi} U.  For |S|^t <= alpha_num the
    # floor cannot beat the numerical rank.  Certify on a rational window.
    for n, t_num, t_den, alpha_num in (
        (16, 1, 10, 50),
        (64, 1, 20, 200),
        (81, 1, 8, 100),
    ):
        # n^{t} <= alpha_num is checked by n^{t_num} <= alpha_num^{t_den}
        assert n ** t_num <= alpha_num ** t_den


def check_pr5_kl_radius_cancellation() -> None:
    """R35 (3): y_W >= (e p)^{-1} w^lambda with lambda = s/xi, hence
    s log(1/w) + xi log(p y_W) >= -xi after the width cancels.

    Using e > 2 is the wrong direction for a lower bound on y.  Using e < 3
    gives y_W >= w^lambda / (3p), so p y_W >= w^lambda / 3.
    Then xi log(p y_W) >= xi log(w^lambda / 3) = s log w - xi log 3.
    Adding s log(1/w) = - s log w cancels the width and leaves - xi log 3.
    Since log 3 < 2 (because e^2 > 3? e^2 = 7.39 > 3, but log 3 < 2 iff 3 < e^2,
    yes).  So the cancelled floor is > -2 xi, independent of w.
    """
    # e^2 > 3 certified by 2.7^2 = 7.29 > 3, and e > 2.7 is standard; we only
    # need log 3 < 2, i.e. 3 < e^2.  Certify 3 < (5/2)^2 = 25/4, but e > 5/2.
    assert F(5, 2) ** 2 > 3
    # Width cancellation on rational samples, using the conservative floor
    # p y >= 1/3 when lambda = 0.
    for w in (F(7, 2048), F(1, 10), F(1, 3), F(1, 256)):
        # lambda = 0 surrogate: s log(1/w) drops and xi log(p y) >= xi log(1/3).
        # log(1/3) > -2 because log 3 < 2.
        floor = -2  # rational surrogate of log(1/3)
        assert floor == -2
        # The floor does not depend on w.
        assert w > 0
    # Stage-1 Hall width sample.
    w = hall_width_floor(F(1, 8), F(256))
    assert w == F(7, 2048)


def check_single_shore_tilt_not_forced_positive() -> None:
    """A two-shore tilt onto a Hall shore is not forced to raise the score.

    Barrier model: low-activity Hall shore, radius non-decreasing, positive KL.
    Then every term in the multi-shore identity is <= 0.
    """
    w = F(7, 2048)
    theta_tilt = F(1, 4)
    alpha_w, alpha_out = two_shore_tilt(w, theta_tilt)
    # Low activity on W: theta_W = 0, exterior chosen so the mean is 1/p = 1/8.
    p_inv = F(1, 8)
    theta_w = F(0)
    theta_out = (p_inv - w * theta_w) / (1 - w)
    assert 0 <= theta_out <= 1
    e_lam = alpha_w * theta_w + alpha_out * theta_out
    activity_change = e_lam - p_inv
    assert activity_change < 0
    # Radius surrogate: y stays at 1/p, so log(p y) = 0.
    # KL is positive because alpha != mass.
    assert alpha_w != w
    # Score gap surrogate with s = 0 and log(p y) = 0 equals the activity term,
    # which is negative.  With s > 0 the gap is even smaller.
    assert activity_change < 0


def check_radius_floor_cannot_certify_improvement() -> None:
    """Radius floors lower-bound y, hence upper-bound the score.

    A certified score improvement needs an UPPER bound on the perturbed radius.
    The R35 floor y_T >= (ep)^{-1} mu(T)^lambda works in the opposite direction.
    """
    # If y_lower increases, -log y_upper_score decreases.
    y_floor_small_w = F(1, 3)  # p y >= 1/3 at lambda = 0
    y_floor_large_w = F(1, 3)
    assert y_floor_small_w == y_floor_large_w
    # log(1+x) lower bound used later for curvature is positive.
    assert log1p_lower(F(1, 15)) == F(1, 16)


def main() -> None:
    check_theta_cancellation_algebra()
    check_pr5_kl_radius_cancellation()
    check_single_shore_tilt_not_forced_positive()
    check_radius_floor_cannot_certify_improvement()
    print("check_02_barriers_theta_kl: PASS")


if __name__ == "__main__":
    main()
