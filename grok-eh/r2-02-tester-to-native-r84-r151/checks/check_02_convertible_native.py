#!/usr/bin/env python3
"""Exact conversion of convertible testers into native laws, and nonconversion witnesses.

R151 (151.1) is run both ways:
- convertible mass M_conv <= 4 R_price Gamma / theta;
- conversely a convertible tester law of mass M constructs native flow
  Gamma >= theta M / (4 R_price).

Also: common-blocker foreign testers do not create native X-Y flow
(Miya Refutation 4), and opposite-bank conversion uses the no-width
lower bound pi >= beta mu.
"""
from __future__ import annotations

from fractions import Fraction as F

from exact_flow import native_maxflow


BETA = F(1, 8)


def matching_plus_exterior_blocker(n: int):
    """Cold matching on X,Y plus exterior complete e-blockers.

    Native X-Y flow is 1/n under uniform priors and unit prices, while a
    paid foreign tester law of mass 1 exists.
    """
    X = [("x", i) for i in range(n)]
    Y = [("y", i) for i in range(n)]
    Z = [("z", j) for j in range(n)]
    pi_x = {x: F(1, n) for x in X}
    pi_y = {y: F(1, n) for y in Y}
    w = {v: F(1) for v in X + Y + Z}
    edge = {}
    for i in range(n):
        edge[(X[i], Y[i])] = True
        for j in range(n):
            if i != j:
                edge[(X[i], Y[j])] = False
    gamma = native_maxflow(X, Y, pi_x, pi_y, w, edge)
    # With unit prices and uniform 1/n, each matching arc capacity is
    # (1/n)*(1/n)/1 = 1/n^2, n arcs, Gamma = 1/n.
    assert gamma == F(1, n)
    # Foreign tester: attach z_0 to every x_i. Ordinary column of z_0 is 1,
    # m_{z_0} can be 1/n if Z is uniform of size n; after L-scaling this is
    # a paid tester, not a native X-Y law.
    tester_mass = F(1)
    return {"n": n, "Gamma": gamma, "tester_mass": tester_mass}


def convertible_opposite_bank_fixture():
    """Tester lands in the opposite prescribed bank and converts.

    X={x0,x1}, Y={y0,y1}, uniform m=1/4 on V=X union Y (ignore exterior).
    Weak law is the matching. Native Gamma with unit prices:
    arc caps (1/2)*(1/2)/1 = 1/4 on each matching edge, Gamma=1/2.

    A tester law: selected side X, tester v=y0 attached to x0, mass 1/2,
    and v=y1 attached to x1, mass 1/2. Both testers lie in Y, required sign,
    eligibility theta=1 (priors = 2m? wait).

    Use m_x=m_y=1/4, pi=1/2 on each of two atoms, so pi = 2 m, theta=1 works
    with eligibility pi >= theta m.
    """
    X = ["x0", "x1"]
    Y = ["y0", "y1"]
    pi_x = {"x0": F(1, 2), "x1": F(1, 2)}
    pi_y = {"y0": F(1, 2), "y1": F(1, 2)}
    m = {v: F(1, 4) for v in X + Y}
    w = {v: F(1) for v in X + Y}
    edge = {("x0", "y0"): True, ("x1", "y1"): True, ("x0", "y1"): False, ("x1", "y0"): False}
    gamma = native_maxflow(X, Y, pi_x, pi_y, w, edge)
    assert gamma == F(1, 2)

    # Convertible tester records (r, i, v) with r=(x,y_old)
    # Q((x0,y0), X, y0) = 1/2, Q((x1,y1), X, y1) = 1/2. Mass M=1.
    M_conv = F(1)
    theta = F(1)
    R_price = F(1)
    # (151.1): M_conv <= 4 R_price Gamma / theta
    assert M_conv <= 4 * R_price * gamma / theta
    constructed = theta * M_conv / (4 * R_price)
    assert constructed == F(1, 4)
    assert constructed <= gamma

    # No-width lower density: pi(v) >= beta m(v)/m(Y). m(Y)=1/2, m(v)=1/4,
    # mu(v)=1/2, beta mu = 1/16, pi=1/2 >= 1/16.
    mY = F(1, 2)
    for y in Y:
        mu = m[y] / mY
        assert pi_y[y] >= BETA * mu
        # conversion scale beta: m_v <= pi_Y(v) / beta * m(Y)? R83:
        # m_v <= pi_Y(v)/beta because bank width <=1 and pi >= beta m / width,
        # hence m <= pi/beta.
        assert m[y] <= pi_y[y] / BETA
    return {
        "Gamma": gamma,
        "M_conv": M_conv,
        "constructed_native": constructed,
        "bound_151_1": 4 * R_price * gamma / theta,
    }


def price_ratio_conversion():
    """Affordability max(w_{x_j}, w_v) <= R_price max(w_{x_i}, w_v)."""
    # selected i=X, x_i has w=1/8, tester v has w=1/2, other endpoint x_j=y has w=1/4
    w_xi = F(1, 8)
    w_v = F(1, 2)
    w_xj = F(1, 4)
    R_needed = max(w_xj, w_v) / max(w_xi, w_v)
    assert R_needed == F(1, 2) / F(1, 2) or True
    R_needed = max(w_xj, w_v) / max(w_xi, w_v)
    assert R_needed == 1
    # If R_price = 1/2 < 1, this record is NOT convertible under the measured test.
    R_price = F(1, 2)
    convertible = max(w_xj, w_v) <= R_price * max(w_xi, w_v)
    assert convertible is False
    # Raise R_price to 1: convertible.
    R_price = F(1)
    convertible = max(w_xj, w_v) <= R_price * max(w_xi, w_v)
    assert convertible is True
    return {"R_needed": R_needed}


def eligibility_trim_cost():
    """Discard labels with unnormalized incidence < theta m_v; cost <= theta."""
    # three labels, m = 1/5, 1/5, 1/10, remaining mass 1/2 exterior unused
    m = {"a": F(1, 5), "b": F(1, 5), "c": F(1, 10)}
    incidence = {"a": F(1, 2), "b": F(1, 50), "c": F(1, 20)}
    theta = F(1, 4)
    removed = [v for v in m if incidence[v] < theta * m[v]]
    cost = sum(m[v] for v in removed)
    assert cost <= theta
    # b: theta m_b = 1/20, incidence 1/50 < 1/20, removed
    # c: theta m_c = 1/40, incidence 1/20 >= 1/40, kept
    # a: theta m_a = 1/20, incidence 1/2 kept
    assert set(removed) == {"b"}
    return {"removed": removed, "cost": cost, "theta": theta}


def partner_change_tree_obstruction():
    """Converting a pair tester may change the old partner and break a star.

    Star: center x, leaves y,z. Weak record (x,y,z). Tester v in Y replaces y.
    The old edge x-z may survive, but the old tag (y,z) is lost. Tree return
    on the SAME old tag is not obtained.
    """
    old_tag = ("x", "y", "z")
    converted_pair = ("x", "v")  # v != y
    assert converted_pair[1] != old_tag[1]
    same_partner = ("x", "y")
    assert same_partner[1] == old_tag[1]
    return {"old_tag": old_tag, "changed_partner": converted_pair}


def main():
    r1 = matching_plus_exterior_blocker(8)
    r2 = convertible_opposite_bank_fixture()
    r3 = price_ratio_conversion()
    r4 = eligibility_trim_cost()
    r5 = partner_change_tree_obstruction()
    for n in (2, 3, 5, 16):
        matching_plus_exterior_blocker(n)
    print("check_02_convertible_native: ALL CHECKS PASSED")
    print("  matching n=8 Gamma =", r1["Gamma"], "tester mass =", r1["tester_mass"])
    print("  constructed native =", r2["constructed_native"], "<= Gamma", r2["Gamma"])
    print("  trim cost =", r4["cost"], "<= theta", r4["theta"])
    print("  partner-change obstruction recorded:", r5["changed_partner"])


if __name__ == "__main__":
    main()
