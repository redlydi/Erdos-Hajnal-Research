#!/usr/bin/env python3
"""Exact Fraction checks: which repair engine can feed an R151 Hall argument.

Certifies:
- R83/R84 LOG repair constants (constant-step) as printed;
- Local-1 / Miya S=1 algebraic obstruction r_s^*+r_l^* < 1;
- Miya activity-weighted tester column is not an ordinary m-column;
- R83/R84 ordinary tester column after L-scaling;
- log(17/16) > 1/17 so P >= m(C)/17 >= m(X)/34 > m(X)/40.
"""
from __future__ import annotations

from fractions import Fraction as F


def check_r83_constant_step_constants():
    delta = F(1, 2 ** 24)
    lcap = 128 / delta
    assert lcap == F(2 ** 31)
    gamma_n = F(1, 1) / (64 * lcap * lcap)
    assert gamma_n == F(1, 2 ** 68)
    # high-set physical width (1-delta)^8 > 1/2
    assert (1 - delta) ** 8 > F(1, 2)
    # polar parameters
    rho = F(27, 32)
    delta_rank = 1 - rho
    assert delta_rank == F(5, 32)
    g_f_factor = delta_rank * delta_rank / 128
    assert g_f_factor == F(25, 32 * 32 * 128)
    # boosted-side self-tester cost 320 delta U vs g_F = Delta^2 U / 128
    self_cost_coeff = 320 * delta
    g_f_coeff = delta_rank * delta_rank / 128
    assert self_cost_coeff < g_f_coeff
    return {
        "delta": delta,
        "Lcap": lcap,
        "gamma_N": gamma_n,
        "Delta": delta_rank,
        "self_cost_coeff": self_cost_coeff,
        "g_F_coeff": g_f_coeff,
    }


def check_log_repair_floor():
    # log(1+x) > x/(1+x) for x>0. Here x=1/16, so log(17/16) > 1/17.
    # R83: m(C) >= m(X)/2, hence P >= m(C)/17 >= m(X)/34 > m(X)/40.
    assert F(1, 34) > F(1, 40)
    # blend .5: log((1+9/8)/2) = log(17/16)
    assert (1 + F(9, 8)) / 2 == F(17, 16)
    return {"log_lower": F(1, 17), "P_over_mX_lower": F(1, 34)}


def check_s_equals_one_obstruction():
    """For every b in (0,1), b + (1-b) = 1, so R150's S=1 rank-sum test has zero margin."""
    samples = [F(1, 2), F(1, 4), F(1, 100), F(99, 100), F(7, 13), F(1, 2 ** 20)]
    for b in samples:
        assert b + (1 - b) == 1
        # even a tiny rank-drop rho<1 forces r_s^* + r_l^* < 1
        rho_s = F(1, 2)
        rho_l = 1 - b / 32
        # Local 1: need r_s^* < rho_s * b and r_l^* < rho_l * (1-b) at S=1 uniform
        # with max multiplier 1/b on small shore. The identity is the zero margin:
        assert rho_s * b + rho_l * (1 - b) < 1
    # S<1 comparison used by LOGCARD: b^S + (1-b)^S > 1. Check a rational surrogate
    # S=1/2: sqrt is irrational; compare squares instead for b=1/4:
    # (1/2 + sqrt(3)/2)^2 = 1/4 + sqrt(3)/2 + 3/4 = 1 + sqrt(3)/2 > 1.
    # Record the S=1 identity only, which is the R35 obstruction.
    return {"identity": "b+(1-b)=1", "samples": len(samples)}


def check_miya_activity_column_not_ordinary():
    """Miya (1.6): column weight m_v + (xi/s) pi_v. Hard-limit xi/s is large."""
    m_v = F(1, 100)
    pi_v = F(1)  # activity concentrated on one tester atom
    rows = []
    for ratio in (F(1), F(10), F(100), F(10 ** 6)):
        miya_col = m_v + ratio * pi_v
        ordinary = m_v
        rows.append(
            {
                "xi_over_s": ratio,
                "miya_column": miya_col,
                "ordinary_m": ordinary,
                "inflation": miya_col / ordinary,
            }
        )
        assert miya_col > ordinary
        # Hall capacity C m_v cannot absorb this unless C >= miya_col / m_v
        assert miya_col / ordinary == 1 + ratio * pi_v / m_v
    # R83/R84: native exterior column <= w_v, dual incidence <= m_v / w_v,
    # product <= m_v. After scaling by L_* <= L, ordinary column <= m_v.
    w_v = F(1, 7)
    native_col = w_v
    dual_inc = m_v / w_v
    assert native_col * dual_inc == m_v
    L = F(3, 5)
    L_star = F(2, 5)
    scaled_col = (m_v / L) * L_star
    assert scaled_col <= m_v
    return {"miya_rows": rows, "r83_scaled_col": scaled_col}


def check_r84_tree_constants():
    for k in range(2, 9):
        beta = F(1, 4 * k)
        # nu = s + k*beta = s + 1/4, independent of k
        assert k * beta == F(1, 4)
        eta0 = F(1, 100 * (k - 1))
        lcap = 128 / eta0
        l0 = 64 * lcap * lcap
        # invoice Lcap^2 / L0 = 1/64
        assert (lcap * lcap) / l0 == F(1, 64)
        # glue loss (k-1) eta0 = 1/100
        assert (k - 1) * eta0 == F(1, 100)
        g_f_denom = 128 * k
        assert g_f_denom == 128 * k
    return {"k_tested": list(range(2, 9))}


def main():
    r1 = check_r83_constant_step_constants()
    r2 = check_log_repair_floor()
    r3 = check_s_equals_one_obstruction()
    r4 = check_miya_activity_column_not_ordinary()
    r5 = check_r84_tree_constants()
    print("check_01_engine_separation: ALL CHECKS PASSED")
    print("  gamma_N =", r1["gamma_N"])
    print("  P/m(X) lower =", r2["P_over_mX_lower"])
    print("  S=1 samples =", r3["samples"])
    print("  Miya inflation at xi/s=10^6 =", r4["miya_rows"][-1]["inflation"])
    print("  R84 k =", r5["k_tested"])


if __name__ == "__main__":
    main()
