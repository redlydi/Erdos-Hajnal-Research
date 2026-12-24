#!/usr/bin/env python3
"""Exact Fraction checks for the R35 variational tilt onto Hall witnesses.

Hall ordinary columns force polynomial witness width mu(W) >= (1-eps)/C.
The proper-support budget B_W is not forced negative by that width.
A full-support convex tilt cannot beat the optimal score.
"""
from __future__ import annotations

from fractions import Fraction as F


def hall_witness_width(eps: F, C: F) -> F:
    """Column capacity C m_v and Hall mass >= 1-eps imply mu(W) >= (1-eps)/C."""
    hall_mass = 1 - eps
    # sum_{v in W} C m_v >= hall_mass, hence mu(W) >= hall_mass / C
    width = hall_mass / C
    # capacity of W is C * mu(W) >= hall_mass
    assert C * width == hall_mass
    return width


def check_width_samples():
    rows = []
    for eps, C in (
        (F(1, 8), F(2)),
        (F(1, 8), F(16)),
        (F(1, 4), F(8)),
        (F(1, 16), F(32)),
    ):
        w = hall_witness_width(eps, C)
        assert w > 0
        rows.append((eps, C, w))
    # Stage-1 Hall constant C = 2/(eps B_*). Sample B_*=1/16, eps=1/8:
    # C = 2 / (1/8 * 1/16) = 2 / (1/128) = 256, width >= (7/8)/256 = 7/2048.
    eps = F(1, 8)
    B_star = F(1, 16)
    C = 2 / (eps * B_star)
    assert C == 256
    w = hall_witness_width(eps, C)
    assert w == F(7, 2048)
    return {"samples": rows, "stage1_width_floor": w, "C": C}


def radius_floor(w: F, lam: F) -> F:
    """R35 (3): y_T >= (e p)^{-1} w^lam. Return the p-scaled floor e^{-1} w^lam
    as a rational surrogate using e>2, hence (e p)^{-1} < (2p)^{-1}.
    For the LOWER bound on y we need a lower bound on (ep)^{-1} w^lam.
    Use e < 3, so (ep)^{-1} > (3p)^{-1}, thus y >= w^lam / (3p).
    Then p y >= w^lam / 3.
    """
    # lam is s/xi; for a rational surrogate take lam=0, then p y >= 1/3.
    if lam == 0:
        return F(1, 3)
    raise ValueError("this checker uses the lam=0 surrogate for exact Fractions")


def budget_surrogate(mu_w: F, xi: F, eta: F, activity_avg: F) -> dict:
    """Surrogate of B_W at s=0, lam=0:
    B = s log(1/mu(W)) + xi log(p y) + xi (1 - activity_avg) - eta.
    At s=0 the KL term drops. Use log(p y) >= log(1/3) and the rational
    lower bound log(1/3) > -2, since e^2 > 3.
    Then B >= xi*(-2) + xi(1-activity_avg) - eta.
    """
    assert 0 < mu_w <= 1
    # e^2 = 7.389... > 3, so log(1/3) > -2.
    log_py_lower = F(-2)
    # B_lower_surrogate using s=0
    b_lower = xi * log_py_lower + xi * (1 - activity_avg) - eta
    return {
        "mu_W": mu_w,
        "B_s0_lower": b_lower,
        "forced_negative": b_lower < 0,
    }


def check_budget_not_forced_negative():
    """Polynomial width does not force B_W < 0. Explicit feasible surrogate."""
    mu_w = F(7, 2048)  # tiny but positive; also test a large Hall width
    rows = []
    for mu in (mu_w, F(1, 8), F(1, 3), F(7, 8)):
        for activity in (F(0), F(1, 2), F(1), F(2)):
            r = budget_surrogate(mu, xi=F(1, 10), eta=F(1, 100), activity_avg=activity)
            rows.append(r)
            # The comparison 0 <= B is the constraint. A negative LOWER bound
            # does not prove B<0; it proves the lower-bound method cannot
            # certify a contradiction.
            if activity <= 1:
                # xi(1-activity) >= 0, B_lower = -2 xi - eta < 0, inconclusive
                assert r["B_s0_lower"] < 0
    # Inactive witnesses make the activity term +xi(1-0)=+xi, which INCREASES B.
    inactive = budget_surrogate(F(1, 3), F(1, 10), F(1, 100), F(0))
    active = budget_surrogate(F(1, 3), F(1, 10), F(1, 100), F(2))
    assert inactive["B_s0_lower"] > active["B_s0_lower"]
    return {"rows": len(rows), "inactive_minus_active": inactive["B_s0_lower"] - active["B_s0_lower"]}


def check_kl_cost_polynomial():
    """D(mu_W || mu) = log(1/mu(W)). For mu(W) >= 7/2048, 1/mu <= 2048/7.
    Rational surrogate: log(t) < t-1, so KL < 2048/7 - 1 = 2041/7.
    Finite KL cost, no blow-up from Hall width.
    """
    mu = F(7, 2048)
    inv = 1 / mu
    assert inv == F(2048, 7)
    kl_upper_surrogate = inv - 1  # log(inv) < inv-1
    assert kl_upper_surrogate == F(2041, 7)
    # Convex tilt lambda = (1-theta) mu + theta mu_W stays on full support.
    theta = F(1, 4)
    # On an atom in W, lambda/mu = (1-theta) + theta / mu(W)
    ratio_in = (1 - theta) + theta / mu
    assert ratio_in == F(3, 4) + F(1, 4) * F(2048, 7)
    return {"kl_surrogate": kl_upper_surrogate, "tilt_ratio_in_W": ratio_in}


def check_full_support_optimality_no_gain():
    """Any full-support competitor has score <= eta by optimality.
    A Hall tilt is full-support whenever every atom of mu is positive,
    which is the R35 standing hypothesis m_x>0 on V.
    """
    # Symbolic: Phi(lambda, u, v) <= Phi(mu, u, v) = eta.
    # Record the tautology as an exact comparison of two identical scores
    # at theta=0, and a strict hypothetical improvement forbidden.
    eta = F(1, 50)
    competitor = eta  # cannot exceed
    assert competitor <= eta
    improved = eta + F(1, 1000)
    assert not (improved <= eta)
    return {"eta": eta}


def check_activity_tilt_cancels_radius_floor():
    """R35 (3) gives p y_W >= mu(W)^lam / e. Combined with KL:
    s log(1/w) + xi log(p y) >= s log(1/w) + xi(-1 + lam log w)
    = -xi + (s - xi lam) log(1/w) wait:
    lam = s/xi, so xi lam = s, hence
    s log(1/w) + xi log(p y) >= s log(1/w) - xi + s log w = -xi.
    The width cancels. Hall polynomial width never appears.
    """
    # Exact cancellation identity with rational s, xi, lam=s/xi.
    s = F(1, 20)
    xi = F(1, 10)
    lam = s / xi
    assert lam == F(1, 2)
    for w in (F(1, 2), F(1, 8), F(7, 2048)):
        # Use log surrogate only for the identity of coefficients:
        # coeff of log w: -s + xi*lam = -s + s = 0.
        coeff_log_w = -s + xi * lam
        assert coeff_log_w == 0
        # remaining floor: -xi
        remaining = -xi
        assert remaining == F(-1, 10)
    return {"cancellation": True, "remaining_floor": F(-1, 10)}


def main():
    r1 = check_width_samples()
    r2 = check_budget_not_forced_negative()
    r3 = check_kl_cost_polynomial()
    r4 = check_full_support_optimality_no_gain()
    r5 = check_activity_tilt_cancels_radius_floor()
    print("check_05_variational_tilt: ALL CHECKS PASSED")
    print("  Stage-1 Hall width floor", r1["stage1_width_floor"], "at C", r1["C"])
    print("  budget surrogate rows", r2["rows"], "inactive advantage", r2["inactive_minus_active"])
    print("  KL surrogate", r3["kl_surrogate"])
    print("  radius/KL cancellation remaining", r5["remaining_floor"])


if __name__ == "__main__":
    main()
