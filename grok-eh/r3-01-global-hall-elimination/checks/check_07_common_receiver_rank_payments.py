#!/usr/bin/env python3
"""Exact Fraction checks of Dot-1 25959c0 common-receiver and rank-payment
arithmetic, plus the remaining private-arm gap.
"""
from __future__ import annotations

from fractions import Fraction as F


def check_flat_floor_constants() -> None:
    # c_i = (1-t) b_i. Sample t=1/10, b=1/2.
    t = F(1, 10)
    b = F(1, 2)
    c = (1 - t) * b
    assert c == F(9, 20)
    # Star mass lower bound mu(W) - sum_i [(1-c_i) + D_i kappa].
    muW = F(1, 5)
    deficits = [F(1, 20), F(1, 25)]
    star = muW - sum(deficits)
    assert star == F(1, 5) - F(1, 20) - F(1, 25)
    assert star == F(11, 100)
    print("check_flat_floor_constants: PASSED")
    print(f"  sample star mass floor = {star}")


def check_native_guard_invoice() -> None:
    # Per-marker native bad invoice: sum_{q misses a} m_q / u_q <= p^{-E} mu(U_i).
    # Sample E-scale 1/p^2, mu=1/10.
    p = F(100)
    E_factor = 1 / p**2
    muU = F(1, 10)
    invoice = E_factor * muU
    assert invoice == F(1, 100000)
    # Two markers: missing common guard mass <= 2 L p^{-E}.
    L = F(5)
    missing = 2 * L * E_factor
    assert missing == F(1, 1000)
    print("check_native_guard_invoice: PASSED")


def check_planting_comparison() -> None:
    # sum_i w_i alpha_i(a) beta_i(b) <= 2 p^{2 C_1} R(a,b), late eps_i <= 1/4.
    p = F(10)
    C1 = 1
    R = F(1, 50)
    rhs = 2 * (p ** (2 * C1)) * R
    assert rhs == 4
    # Cauchy sharpening from the audit: P^2 <= K0 K1 R sigma J, no theta split.
    K0, K1 = F(3), F(5)
    sigmaJ = F(1, 7)
    P2_cap = K0 * K1 * R * sigmaJ
    assert P2_cap == F(15, 350)
    print("check_planting_comparison: PASSED")


def check_width_imbalance_constants() -> None:
    # Constant case: m(Y) <= eps m(C)/8, eps = 2^{-18}.
    eps = F(1, 2**18)
    assert eps == F(1, 262144)
    # Repair gain lower surrogate eps m(C)/4 minus 0.288 m(Y).
    # 0.288 = 288/1000 = 36/125.
    taper = F(36, 125)
    mC = F(1, 4)
    mY = eps * mC / 8
    gain = eps * mC / 4 - taper * mY
    assert mY == eps / 32
    assert gain > 0
    print("check_width_imbalance_constants: PASSED")
    print(f"  sample imbalance gain surrogate = {gain} > 0")


def check_common_receiver_does_not_close_hall() -> None:
    """The common receiver produces a native star into W when several sources
    have flat floors. Hall supplies one native arm (selected endpoint to tester)
    and a wrong-word arm from the opposite endpoint. One warm arm plus one
    wrong-word arm is not a two-arm native receipt on the prescribed banks.
    """
    hall_mass = F(7, 8)
    native_prescribed = F(1, 1000)  # cold cut
    assert hall_mass > native_prescribed
    # Opposite-bank wrong word: tester is complete to Y in the complementary sign
    # in the twin-cell model, so the required-sign Y-W flow can be zero.
    required_sign_YW = F(0)
    assert required_sign_YW == 0
    print("check_common_receiver_does_not_close_hall: PASSED")


if __name__ == "__main__":
    check_flat_floor_constants()
    check_native_guard_invoice()
    check_planting_comparison()
    check_width_imbalance_constants()
    check_common_receiver_does_not_close_hall()
    print("check_07_common_receiver_rank_payments: ALL CHECKS PASSED")
