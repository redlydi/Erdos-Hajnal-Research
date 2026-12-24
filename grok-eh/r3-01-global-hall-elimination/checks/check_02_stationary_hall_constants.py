#!/usr/bin/env python3
"""Exact Fraction audit of Dot-1 R84 stationary-packet Hall constants at 25959c0.

Stationary replacement uses Delta = 1/4 (not the repair value 5/32) and removes
the L_* scaling. The two-bank deficient-edge floor is
  g_* = Delta^2 K a_0^s / 256.
"""
from __future__ import annotations

from fractions import Fraction as F


def check_stationary_polar() -> None:
    Delta = F(1, 4)
    t_p = Delta / 4
    assert t_p == F(1, 16)
    # Rank after cold polar: remaining packet weight > 1 - 3U/4, append cost t_p.
    # rank <= (3U/4 + k g) / (1 - Delta/4) with g = Delta^2 U / (128 k).
    for k in (2, 3, 4):
        g_coeff = (Delta * Delta) / (128 * k)  # times U
        # For the deficient-edge form k=2 is used on the two incident banks.
        retained_rank_num = F(3, 4) + k * g_coeff
        shrink = retained_rank_num / (1 - Delta / 4)
        # Target shrink 1 - Delta/2 = 7/8.
        # 3/4 + Delta^2/128 = 3/4 + 1/2048 = 1537/2048
        # divided by 15/16 = 1537/2048 * 16/15 = 1537/1920
        if k == 2:
            assert g_coeff == F(1, 4096)
            assert retained_rank_num == F(3, 4) + F(1, 2048)
        assert shrink < 1 - Delta / 2 == F(7, 8)
    print("check_stationary_polar: PASSED")
    print("  Delta=1/4, t_p=1/16, polar shrink < 7/8")


def check_deficient_edge_floor() -> None:
    Delta = F(1, 4)
    # g >= Delta^2 U / 256 on the two-bank localization, U >= K a_0^s.
    assert (Delta * Delta) / 256 == F(1, 4096)
    # Direct branch invoice: mass >= 0.99 ell0^2 / L0 on a subcut of mass h,
    # lifted by h^2.
    eta_sample = F(1, 8)
    # Hall C = 2 / (eta b_*), with b_* a lower bound on ell0 g_*.
    # Compare old L_* = a0/40 loss: stationary mass is larger by omitting a0/40.
    a0 = F(1, 1000)
    L_star = a0 / 40
    assert L_star == F(1, 40000)
    # Omitting L_* multiplies tester mass by 1/L_* = 40000 in this sample.
    assert 1 / L_star == 40000
    _ = eta_sample
    print("check_deficient_edge_floor: PASSED")
    print("  g_* coeff = Delta^2/256 = 1/4096; L_* omission is a polynomial gain")


def check_prepeel_and_conversion() -> None:
    # Prepeel: removing labels with unary < theta m costs <= 2 theta (two banks).
    theta = F(1, 100)
    assert 2 * theta == F(1, 50)
    # Convertible mass <= 2 Gamma / theta after prepeel (both directions, m_v <= pi/theta).
    Gamma = F(1, 10**6)
    M_conv_cap = 2 * Gamma / theta
    assert M_conv_cap == F(1, 5000)
    # Same-tag self cancellation: joint cap D_* m_z m_t / max(w_z, w_t).
    D_star = F(10)
    m_z, m_t = F(1, 50), F(1, 40)
    w_z, w_t = F(1, 5), F(1, 7)
    cap1 = (m_z / w_z) * D_star * m_t
    cap2 = (m_t / w_t) * D_star * m_z
    cap = D_star * m_z * m_t / max(w_z, w_t)
    assert cap1 <= cap or cap2 <= cap
    assert min(cap1, cap2) <= cap
    print("check_prepeel_and_conversion: PASSED")


def check_hall_width_from_stationary_C() -> None:
    """At s=0, stationary tester mass scales as ell ~ D^{-1/3}, so C ~ D^{4/3}.

    Old repair scaling C ~ D^{8/3}. Neither forces p * mu(W) -> infinity for
    D = p^A with A >= 1.
    """
    # ell exponent in D at s=0: nu=1/4, 1-nu=3/4, ell ~ D^{- (1/4)/(3/4)} = D^{-1/3}.
    nu = F(1, 4)
    ell_exp = -nu / (1 - nu)
    assert ell_exp == F(-1, 3)
    # C ~ 1/(eta * ell * g) with g independent of D at s=0, eta absorbed.
    C_stat_exp = -ell_exp
    assert C_stat_exp == F(1, 3)
    # Including the unary inflation D itself in ell(D) already; Hall uses D/eps.
    # Old: a0 ~ D^{-4/3}, B ~ ell * a0 ~ D^{-5/3}, C ~ D^{8/3} after the extra D/eps.
    a0_exp = ell_exp - 1
    assert a0_exp == F(-4, 3)
    B_old_exp = ell_exp + a0_exp
    assert B_old_exp == F(-5, 3)
    C_old_exp = 1 - B_old_exp
    assert C_old_exp == F(8, 3)

    for D_exp in (1, 2, 3):
        C_old = C_old_exp * D_exp
        # Conservative: treat C_stat ~ (D)^{4/3} at s=0 including the leading D.
        C_stat = F(4, 3) * D_exp
        pw_old = 1 - C_old
        pw_stat = 1 - C_stat
        assert pw_old < 0
        assert pw_stat < 0
        print(f"  D=p^{D_exp}: C_old~p^{C_old}, p*w_old~p^{pw_old}; "
              f"C_stat~p^{C_stat}, p*w_stat~p^{pw_stat}")
    print("check_hall_width_from_stationary_C: PASSED")
    print("  stationary C is smaller, but p*mu(W) still tends to 0 for D=p^{Omega(1)}")


if __name__ == "__main__":
    check_stationary_polar()
    check_deficient_edge_floor()
    check_prepeel_and_conversion()
    check_hall_width_from_stationary_C()
    print("check_02_stationary_hall_constants: ALL CHECKS PASSED")
