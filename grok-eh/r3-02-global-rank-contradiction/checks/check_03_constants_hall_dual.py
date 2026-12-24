#!/usr/bin/env python3
"""Exact repaired U3 constants, Miya dual bound, and Hall width floors."""
from __future__ import annotations

from fractions import Fraction as F

from exact_r35 import (
    hall_width_floor,
    log1p_lower,
    miya_dual_lower,
    r84_parameters,
    repaired_bk,
    repaired_ck,
)


def check_ck_identity() -> None:
    for k in range(2, 9):
        params = r84_parameters(k)
        eta0 = F(1, 100 * (k - 1))
        assert params["eta0"] == eta0
        assert params["beta"] == F(1, 4 * k)
        assert params["ck"] == repaired_ck(k)
        assert params["ck"] == (eta0 / 2) ** (4 * k)
        # Explicit small-k values.
        if k == 2:
            assert params["ck"] == F(1, 200 ** 8)
        if k == 3:
            assert params["ck"] == F(1, 400 ** 12)


def check_log_17_16() -> None:
    # log(17/16) = log(1 + 1/16) > (1/16)/(17/16) = 1/17.
    assert log1p_lower(F(1, 16)) == F(1, 17)
    assert F(1, 17) > F(1, 20)


def check_miya_dual() -> None:
    # P > m(C) log(17/16) > m(C)/17, m(C) >= c_k a0, excess <= 3U/32,
    # L >= P / (3U/32) > (32/3) * (c_k a0 / 17) / U = 32 c_k a0 / (51 U).
    assert F(32, 3) / 17 == F(32, 51)
    assert F(32, 51) > F(1, 2)
    for k in (2, 3, 4):
        ck = repaired_ck(k)
        for a0 in (F(1, 10), F(1, 100), F(1, 10 ** 6)):
            for U in (F(1), F(3, 4), F(1, 2)):
                L = miya_dual_lower(ck, a0, U)
                assert L > ck * a0 / (2 * U)
                # Miya also records the weaker R84 constant c_k a0 / 20.
                assert L > ck * a0 / 20


def check_repaired_bk_and_hall_width() -> None:
    """Hall C = 2 / (eps B) with repaired B, then width (1-eps)/C."""
    eps = F(1, 8)
    K = F(1, 16)
    ell = F(1, 32)
    a0 = F(1, 64)
    s = F(0)  # envelope only; B uses a0^2 as a lower surrogate for a0^{1+s}
    rows = []
    for k in (2, 3, 4):
        ck = repaired_ck(k)
        B = repaired_bk(k, ck, ell, a0, s, K)
        assert B > 0
        C = 2 / (eps * B)
        width = hall_width_floor(eps, C)
        # width = (1-eps) eps B / 2
        assert width == (1 - eps) * eps * B / 2
        rows.append((k, ck, B, C, width))
        # Omitting c_k overstates B by 1/c_k.
        B_omitted = repaired_bk(k, F(1), ell, a0, s, K)
        assert B_omitted / B == 1 / ck
    # k=2 omission factor 200^8.
    assert F(1, repaired_ck(2)) == 200 ** 8
    assert 200 ** 8 == 2560000000000000000


def check_u3_cell_count() -> None:
    for k, k_roots in ((2, 2), (3, 3), (4, 1), (5, 4)):
        J_k = k * (k + 1) * (2 ** k_roots)
        assert J_k == k * (k + 1) * 2 ** k_roots
        # Old U3 count 6 * 2^k is not the k-bank count in general.
        if k != 2 or k_roots != 2:
            assert J_k != 6 * 2 ** k or (k == 2 and k_roots == 2 and J_k == 24)


def check_dual_column_hall_network() -> None:
    """If every subcut of mass h >= eps has nonconvertible tester mass >= h B / 2
    and C = 2 / (eps B), then the column-arc cut invoice is at least 1.
    """
    eps = F(1, 8)
    B = F(1, 50)
    C = 2 / (eps * B)
    for h in (eps, F(1, 4), F(1, 2), F(1)):
        tester = h * B / 2
        invoice = C * tester
        assert invoice == h / eps
        assert invoice >= 1


def main() -> None:
    check_ck_identity()
    check_log_17_16()
    check_miya_dual()
    check_repaired_bk_and_hall_width()
    check_u3_cell_count()
    check_dual_column_hall_network()
    print("check_03_constants_hall_dual: PASS")


if __name__ == "__main__":
    main()
