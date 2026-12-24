#!/usr/bin/env python3
"""Exact Fraction audit of repaired Theorems U1--U3 on the original R35 owner.

Constants follow Alex Stage-2:
  A_R35(D') = 2^{-68} ell(D')^2
  B_R35(D') = (5 / 2^{20}) K ell(D') a_0(D')^{1+s}
  B_k^{rep}(D') = (5 c_k / (2^{19} k)) K ell(D') a_0(D')^{1+s}
  c_k = (200(k-1))^{-4k}
  J_k = k(k+1) 2^{k_roots}
"""
from __future__ import annotations

from fractions import Fraction as F


def check_u1_constants() -> None:
    b0 = F(1, 8)
    assert 1 + b0 / 2 == F(17, 16)
    # log(1+x) > x/(1+x) at x=1/16 gives log(17/16) > 1/17.
    assert F(1, 16) / F(17, 16) == F(1, 17)

    delta = F(1, 2**24)
    assert (1 - delta) ** 8 > F(1, 2)
    assert F(1, 2) * F(1, 17) == F(1, 34) > F(1, 40)

    L_cap = 128 / delta
    assert L_cap == F(2**31)
    gamma_N = F(1, 64) / (L_cap * L_cap)
    assert gamma_N == F(1, 2**68)
    assert gamma_N + 8 / L_cap < delta

    assert 2 * F(7, 8) * F(3, 4) - F(1, 64) == F(83, 64) > 1

    rho = F(27, 32)
    Delta = 1 - rho
    assert Delta == F(5, 32)
    t_p = Delta / 4
    assert t_p == F(5, 128)
    g_F_coeff = Delta * Delta / 128
    assert g_F_coeff == F(25, 2**17)
    rank_shrink = (rho + 2 * g_F_coeff) / (1 - t_p)
    assert rank_shrink == F(55321, 62976)
    assert rank_shrink < F(59, 64) == 1 - Delta / 2

    atom_loss = 2 * F(5, 512)
    assert atom_loss == Delta / 8
    exterior = 2 * g_F_coeff * (1 + 1 / t_p)
    assert exterior == F(1330, 131072)
    total = atom_loss + exterior
    assert total == F(3890, 131072) == F(1945, 65536)
    assert total < Delta / 4 == F(5120, 131072)

    assert F(1, 40) * F(25, 2**17) == F(5, 2**20)
    print("check_u1_constants: PASSED")
    print(f"  A coeff = 2^-68; B coeff = 5/2^20; polar shrink = {rank_shrink}")


def check_u2_window() -> None:
    for s in (F(0), F(1, 100), F(1, 20)):
        nu = s + F(1, 4)
        exp_K = 1 + (2 + s) / (1 - nu)
        exp_D_in_B = (nu + 1 + s) / (1 - nu)
        exp_D_in_C = 1 + exp_D_in_B
        if s == 0:
            assert exp_K == F(11, 3)
            assert exp_D_in_B == F(5, 3)
            assert exp_D_in_C == F(8, 3)

    p = F(10**6)
    s = F(1, 100)
    q = 10
    assert 1 - s * (q + 1) == F(89, 100)
    K = F(1, 10)
    D = p**2
    eps = F(1, 10)
    Dprime = D / eps
    C_upper = (F(2**21, 5) / eps) * (K ** (-4)) * (Dprime ** 2)
    k_roots = 10
    J = 6 * (2 ** k_roots)
    Lam = 8 * J
    lhs1 = 2 * C_upper * (K ** (-1)) * k_roots * (p ** (-99))
    lhs2 = Lam * C_upper * (K ** (-(q + 1))) * (p ** (-89))
    assert lhs1 < F(1, 4)
    assert lhs2 < 1

    # k not O(1) breaks the atom threshold.
    assert 48 * (2 ** 1800) * (F(10) ** (-534)) > 1
    print("check_u2_window: PASSED")
    print("  s=0: K exponent 11/3 in B_*, D-exponent 8/3 in C; k=O(1) necessary")


def check_u3_repair() -> None:
    Delta = F(5, 32)
    t_p = Delta / 4
    for k in (2, 3, 4):
        eta0 = F(1, 100 * (k - 1))
        L_cap = 128 / eta0
        L0 = 64 * L_cap * L_cap
        assert eta0 - 8 / L_cap == F(15, 16) * eta0 > eta0 / 2
        assert 2 * F(7, 8) * F(3, 4) - (L_cap * L_cap) / L0 == F(83, 64)
        assert 1 - (k - 1) * eta0 == F(99, 100)

        kgF_term = (Delta * Delta / 128) * (1 + 1 / t_p)
        assert kgF_term == F(665, 131072)
        exact_atom = Delta / 4 - kgF_term
        assert exact_atom == F(4455, 131072) == F(891, 4096) * Delta
        assert F(5, 512) == F(1280, 131072) < exact_atom

        beta_k = F(1, 4 * k)
        c_k = (eta0 / 2) ** (4 * k)
        assert c_k == F(1, (200 * (k - 1)) ** (4 * k))
        claimed = F(25, (2**17) * 20 * k)
        repaired = c_k * F(1, 20) * F(25, (2**17) * k)
        assert claimed / repaired == (200 * (k - 1)) ** (4 * k)
        assert repaired == F(5, 2**19) * c_k / k
        assert repaired < claimed
        _ = beta_k

    assert 200**8 == 2560000000000000000
    assert 400**12 == 16777216000000000000000000000000

    for k, k_roots in ((2, 2), (3, 4), (4, 5)):
        J_k = k * (k + 1) * (2 ** k_roots)
        if k == 2:
            assert J_k == 6 * (2 ** k_roots)
        else:
            assert J_k > 6 * (2 ** k_roots)

    # Direct-tree sharp exponent is 2, not k: 0.99 (eps ell)^2 > 0.99 (eps ell)^k
    # for eps ell < 1 and k >= 3. Check a rational sample.
    sample = F(1, 8)
    assert sample ** 2 > sample ** 3
    print("check_u3_repair: PASSED")
    print("  c_2 = 200^{-8}; c_3 = 400^{-12}; J_k = k(k+1)2^{k_roots}")


def check_convertibility_hall_bill() -> None:
    # Gamma < theta eps B_* / (8 R) => M_conv <= 4 R Gamma / theta < eps B_* / 2.
    # Remaining mass on h >= eps is >= h B_*/2; C = 2/(eps B_*) pays bill >= 1.
    for eps, h in ((F(1, 8), F(1, 8)), (F(1, 8), F(1, 2)), (F(1, 100), F(1, 10))):
        assert h >= eps
        C_unit = 2 / eps
        bill = C_unit * (h / 2)
        assert bill == h / eps >= 1
    print("check_convertibility_hall_bill: PASSED")


if __name__ == "__main__":
    check_u1_constants()
    check_u2_window()
    check_u3_repair()
    check_convertibility_hall_bill()
    print("check_01_repaired_u1_u2_u3: ALL CHECKS PASSED")
