#!/usr/bin/env python3
"""Exact Hall / subcut scaling checks for the R35 transport of R151.

- native subcut lift multiplies by h^2, tester lift by h;
- convertible deletion leaves at least half the subcut tester mass under (151.2);
- finite Hall maxflow reaches mass >= 1-eps when every large row set has
  nonconvertible service;
- ordinary column capacity C m_v is necessary: inflated columns break Hall.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_flow import ExactFlow


def check_subcut_scaling():
    # Original priors pi_X(x)=1/2, subcut mass h=1/4.
    # Normalized subcut marginal can be as large as pi_X / h = 2, but
    # probabilities cannot exceed 1; take a feasible case:
    # f supported on two pairs, T one pair of mass h=1/2.
    h = F(1, 2)
    pi_x = F(1, 2)
    pi_y = F(1, 2)
    # normalized subcut unaries <= old/h
    pi_T_x = min(F(1), pi_x / h)
    pi_T_y = min(F(1), pi_y / h)
    assert pi_T_x == 1 and pi_T_y == 1
    native_T = F(1, 8)  # Gamma_T
    # multiply native law by h^2 to fit original unaries and arcs
    lifted_mass = h * h * native_T
    lifted_row = h * h * pi_T_x
    assert lifted_row <= pi_x
    lifted_arc_factor = h * h * pi_T_x * pi_T_y
    original_arc_factor = pi_x * pi_y
    assert lifted_arc_factor <= original_arc_factor
    # multiplying native law by h only would give row h * pi_T_x = 1/2 = pi_x,
    # but arc h * 1 * 1 = 1/2 > pi_x pi_y = 1/4. So h^2 is necessary.
    bad_arc = h * pi_T_x * pi_T_y
    assert bad_arc > original_arc_factor
    tester_T = F(1, 10)
    lifted_tester = h * tester_T
    lifted_tester_col = h * F(1, 7)  # column <= m_v on normalized? after scale h
    return {
        "lifted_native_mass": lifted_mass,
        "h2_needed": True,
        "lifted_tester": lifted_tester,
        "lifted_tester_col": lifted_tester_col,
    }


def check_convertible_deletion_arithmetic():
    eps = F(1, 8)
    B_star = F(1, 16)
    theta = F(1, 2)
    R_price = F(1)
    # (151.2) second clause: Gamma < theta eps B_* / (8 R_price)
    gamma_cap = theta * eps * B_star / (8 * R_price)
    Gamma = gamma_cap / 2
    # convertible mass <= 4 R_price Gamma / theta
    M_conv = 4 * R_price * Gamma / theta
    # subcut h >= eps: tester mass >= h B_* >= eps B_*
    tester = eps * B_star
    assert M_conv < tester / 2
    remaining = tester - M_conv
    assert remaining >= tester / 2
    return {
        "Gamma": Gamma,
        "M_conv": M_conv,
        "tester": tester,
        "remaining": remaining,
    }


def hall_network(records, testers, f, m, C, allowed, arc_cap):
    """records r with capacity f(r); tester columns v capacity C m_v;
    parallel arcs for allowed (r,v) of capacity arc_cap(r,v)."""
    g = ExactFlow()
    S, T = ("S",), ("T",)
    for r in records:
        g.add_edge(S, ("R", r), f[r])
    for v in testers:
        g.add_edge(("V", v), T, C * m[v])
    for r in records:
        for v in testers:
            if allowed(r, v):
                cap = arc_cap(r, v)
                if cap > 0:
                    g.add_edge(("R", r), ("V", v), cap)
    return g.maxflow(S, T)


def check_hall_nearfull_service():
    # Four records, two physical testers. Every record can use both testers.
    records = ["r0", "r1", "r2", "r3"]
    testers = ["v0", "v1"]
    f = {r: F(1, 4) for r in records}
    m = {"v0": F(1, 4), "v1": F(1, 4)}
    C = F(4)
    def allowed(r, v):
        return True
    def arc_cap(r, v):
        return C * f[r] * m[v] / F(1)  # max(w)=1
    flow = hall_network(records, testers, f, m, C, allowed, arc_cap)
    # column capacity total C * 1/2 = 2 >= 1, row capacity 1, arcs generous
    assert flow == 1
    eps = F(1, 8)
    assert flow >= 1 - eps
    return {"flow": flow}


def check_hall_fails_without_ordinary_column():
    """If column capacity is C m_v but actual service needs activity-inflated
    capacity, a tiny tester set cannot serve nearfull mass."""
    records = ["r0", "r1"]
    testers = ["v"]
    f = {r: F(1, 2) for r in records}
    m = {"v": F(1, 100)}
    C = F(2)
    # ordinary Hall column capacity = C m_v = 1/50, so maxflow <= 1/50 << 1-eps
    def allowed(r, v):
        return True
    def arc_cap(r, v):
        return F(1)  # not the bottleneck
    flow = hall_network(records, testers, f, m, C, allowed, arc_cap)
    assert flow == C * m["v"]
    assert flow < 1 - F(1, 8)
    # Miya-style inflated column m_v + (xi/s) pi_v with pi_v=1, xi/s=100:
    inflated = m["v"] + 100 * F(1)
    assert inflated > 1
    return {"ordinary_flow": flow, "inflated_column": inflated}


def check_subcut_direct_kills_cold_hypothesis():
    eps = F(1, 4)
    A_star = F(1, 32)
    # if some T of mass h>=eps is native, Gamma >= h^2 A_* >= eps^2 A_*
    h = F(1, 3)
    assert h >= eps
    Gamma_lower = h * h * A_star
    assert Gamma_lower >= eps * eps * A_star
    return {"Gamma_lower": Gamma_lower, "threshold": eps * eps * A_star}


def check_r35_B_constants_monotone():
    """B(D') decreases when D' increases: larger unary slack weakens the tester floor.

    Use a rational stand-in of the R83 constant-step floor
    B(D) = ell0(D) * g_F^*(D) * L_*(D)
    with s=0 surrogate: nu=1/4, 1-nu=3/4, ell0 = (K / D^{1/4})^{4/3}.
    K=1, D in {1,2,4,8}: ell0 = D^{-1/3}. Compute with integer powers via
    ell0^3 = 1/D.
    """
    # Compare ell0(D)^3 = 1/D, decreasing in D.
    prev = None
    for D in (1, 2, 4, 8, 16):
        ell0_cubed = F(1, D)
        if prev is not None:
            assert ell0_cubed < prev
        prev = ell0_cubed
        # a0 = ell0/D, a0^3 = 1/(D^4)
        a0_cubed = F(1, D ** 4)
        assert a0_cubed == ell0_cubed / (D ** 3)
    return {"monotone": True}


def main():
    r1 = check_subcut_scaling()
    r2 = check_convertible_deletion_arithmetic()
    r3 = check_hall_nearfull_service()
    r4 = check_hall_fails_without_ordinary_column()
    r5 = check_subcut_direct_kills_cold_hypothesis()
    r6 = check_r35_B_constants_monotone()
    print("check_03_hall_transport: ALL CHECKS PASSED")
    print("  h^2 native lift mass =", r1["lifted_native_mass"])
    print("  remaining after convertible deletion =", r2["remaining"])
    print("  Hall flow =", r3["flow"])
    print("  ordinary-column Hall flow on tiny tester =", r4["ordinary_flow"])
    print("  subcut native lower =", r5["Gamma_lower"])
    print("  B-floor monotone:", r6["monotone"])


if __name__ == "__main__":
    main()
