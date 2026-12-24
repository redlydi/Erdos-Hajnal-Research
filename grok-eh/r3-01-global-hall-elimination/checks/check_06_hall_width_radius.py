#!/usr/bin/env python3
"""Exact Fraction checks of Hall width versus sparse radius on original R35."""
from __future__ import annotations

from fractions import Fraction as F


def check_hall_width_floor() -> None:
    # Column cap C m_v and Hall mass >= 1-eps give mu(W) >= (1-eps)/C.
    eps = F(1, 8)
    C = F(256)
    width = (1 - eps) / C
    assert width == F(7, 2048)
    print("check_hall_width_floor: PASSED")
    print(f"  sample width floor = {width}")


def check_conditional_sparse_cap() -> None:
    """On a shore W of mass w, every positive open row has conditional mass
    <= 1/(p w), because global positive rows are <= 1/p.
    """
    p = F(10**6)
    for w in (F(1, 3), F(1, 10**3), F(7, 2048), F(1, p**2)):
        cap = 1 / (p * w)
        # If p w > 1, the conditional cap is < 1.
        if p * w > 1:
            assert cap < 1
        else:
            assert cap >= 1
    # Typical Hall width p^{-8/3} at p=10^6 is far below 1/p, so p w < 1.
    # Use w = p^{-3} as a rational proxy for a large Hall constant.
    w = 1 / p**3
    assert p * w == 1 / p**2 < 1
    assert 1 / (p * w) == p**2 > 1
    print("check_conditional_sparse_cap: PASSED")
    print("  Hall width p^{-3}: conditional sparse cap = p^2 > 1, hence useless")


def check_modified_twin_cell_multishore_budget() -> None:
    """Alex Stage-2 modified twin-cell: m(X)=m(Z)=p^{-3}, y_S >= 1/2 - o(1)
    on S=X union Z, so B_S stays positive.
    """
    p = F(10**6)
    xi = F(1, 20)
    eta = F(1, 10)
    py_S_lower = p / 3
    # log(p/3) > 11 because e < 3 and 3^11 = 177147 < 333333.333 = p/3.
    assert 3**11 < py_S_lower
    B_S_lower = xi * 11 - eta
    assert B_S_lower == F(9, 20) > 0
    print("check_modified_twin_cell_multishore_budget: PASSED")
    print(f"  B_S >= {B_S_lower} > 0, so proper nonpositivity is not violated")


def check_sparse_sign_ordinary_split_gap() -> None:
    """G1 obstruction A-3: if m(W) >> 1/p, every sparse-sign row meets W in
    ordinary mass <= 1/(p m(W)) << 1.
    """
    p = F(10**6)
    mW = F(1, 10**3)
    assert mW > 1 / p
    ordinary = 1 / (p * mW)
    assert ordinary == F(1, 10**3)
    assert ordinary < 1
    print("check_sparse_sign_ordinary_split_gap: PASSED")
    print(f"  ordinary sparse split of W is <= {ordinary} << 1")


def check_word_cell_count() -> None:
    for k in range(0, 6):
        J = 6 * (2**k)
        assert J == 6 * (2**k)
        # Hall mass 7/8, cell floor (7/8)/J.
        floor = F(7, 8) / J
        assert floor * J == F(7, 8)
    # k-bank repaired cell count
    for k, k_roots in ((2, 2), (3, 3), (4, 4)):
        Jk = k * (k + 1) * (2**k_roots)
        assert Jk >= 6 * (2**k_roots) or k == 2
    print("check_word_cell_count: PASSED")


if __name__ == "__main__":
    check_hall_width_floor()
    check_conditional_sparse_cap()
    check_modified_twin_cell_multishore_budget()
    check_sparse_sign_ordinary_split_gap()
    check_word_cell_count()
    print("check_06_hall_width_radius: ALL CHECKS PASSED")
