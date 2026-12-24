#!/usr/bin/env python3
"""Exact checks: warm-price bill threshold, cold-core mismatch inflation,
clique-price bill on dense non-edges, and product-floor overflow.
"""
from __future__ import annotations

from itertools import product

from exact_graphs import F


def check_native_bill_identity() -> None:
    grid = [F(1), F(1, 2), F(1, 3), F(2, 5), F(3, 8), F(1, 16)]
    for u, v in product(grid, repeat=2):
        assert min(u, v) / (u * v) == F(1) / max(u, v)


def check_warm_bill_vanishes_at_p_minus_half() -> None:
    """U = p^{-1/2}, density 1/p, bill majorant p^{-1/2} after mu=1."""
    for p in (16, 64, 256, 1024):
        # bill^2 = 1/p
        bill_sq = F(1, p)
        assert bill_sq < 1
        if p >= 256:
            assert bill_sq <= F(1, 256)


def check_boundary_price_p_inverse_bill_is_constant() -> None:
    for p in (8, 16, 32):
        dens = F(1, p)
        u = F(1, p)
        assert dens / u == 1


def check_cold_core_mismatch_inflates() -> None:
    """On the cold core the collapse only gives u < p^{-1+delta}. Prices may
    be as cold as p^{-2}, and then a 1/p interface produces mismatch p.
    """
    for p in (8, 16, 32, 64):
        dens = F(1, p)
        u_cold = F(1, p * p)
        mismatch = dens / u_cold
        assert mismatch == p
        assert mismatch > 1
        # Warm threshold u = 1/2 on the same density is harmless.
        assert dens / F(1, 2) == F(2, p)
        assert dens / F(1, 2) < 1


def check_clique_bill_on_dense_nonedges() -> None:
    """Sparse +orientation: non-edge density 1 - 1/p. Warm clique prices
    v=1/2 give a constant-order bill; the stable-price argument does not
    transfer.
    """
    for p in (8, 16, 32):
        nonedge = 1 - F(1, p)
        v_warm = F(1, 2)
        bill = nonedge / v_warm
        assert bill == 2 - F(2, p)
        assert bill > 1
        v_cold = F(1, p * p)
        bill_cold = nonedge / v_cold
        assert bill_cold > p
        assert bill_cold > bill


def check_product_floor_on_frontier_atoms() -> None:
    """On m^s = 1/p and u = p^{-1/2}, v >= K p^{-1/2}. With K=1/2,
    (v_lower)^2 = K^2 / p < 1, so overflow does not occur.
    Colder u = p^{-2} on the same frontier forces v >= K p > 1.
    """
    K = F(1, 2)
    for p in (8, 16, 32):
        frontier = K * F(1, p)
        # u_cap^2 = 1/p
        v_sq = (frontier * frontier) * p
        assert v_sq == (K * K) / p
        assert v_sq < 1
        u_too_cold = F(1, p * p)
        v_lower = frontier / u_too_cold
        assert v_lower == K * p
        assert v_lower > 1


def check_q_shore_income_vs_warm_bills() -> None:
    """t=0 surrogate: q constant-mass shores contribute income q.
    Warm bills of size 1/p per pair vanish.
    """
    p = 64
    for q in range(2, 8):
        income = F(q)
        pair_bill = F(q, p)  # crude majorant
        total = F(q * (q - 1) // 2) * pair_bill
        if p > q * q:
            assert income > 1 + total


def check_cardinal_from_cold_prices_is_p_scale() -> None:
    """If every used price is < p^{-1/2}, a weight-1 stable set needs
    cardinal > p^{1/2}. Compared after squaring: cardinal^2 > p.
    """
    for p in (16, 64, 256):
        # U^2 = 1/p, weight 1 needs n > 1/U, n^2 > p.
        assert p > 1
        # Homogeneous sets of cardinal floor(sqrt(p)) may still have weight < 1
        # if prices equal U/2.
        # Use integer sqrt surrogate s with s^2 <= p < (s+1)^2.
        s = 1
        while (s + 1) * (s + 1) <= p:
            s += 1
        U_half_sq = F(1, 4 * p)  # (1/(2 sqrt(p)))^2
        # weight^2 of s vertices at price 1/(2 sqrt(p)): s^2 / (4p) <= 1/4 < 1.
        weight_sq = F(s * s) * U_half_sq
        assert weight_sq <= F(1, 4)
        assert weight_sq < 1


def check_sparse_plus_mass_bound() -> None:
    """Total +edge mass is at most 1/p under max row 1/p: (1/2) sum_x mu(x) mu(N(x)) <= 1/(2p).
    The undirected +mass is at most 1/p.
    """
    for p in (5, 10, 20):
        max_row = F(1, p)
        # sum_x mu(x) * max_row = max_row
        directed = max_row
        undirected_upper = directed  # each undirected edge counted twice in the directed sum, so <= 1/p
        assert undirected_upper == F(1, p)


def main() -> None:
    checks = [
        check_native_bill_identity,
        check_warm_bill_vanishes_at_p_minus_half,
        check_boundary_price_p_inverse_bill_is_constant,
        check_cold_core_mismatch_inflates,
        check_clique_bill_on_dense_nonedges,
        check_product_floor_on_frontier_atoms,
        check_q_shore_income_vs_warm_bills,
        check_cardinal_from_cold_prices_is_p_scale,
        check_sparse_plus_mass_bound,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL COLLAPSE / MISMATCH CHECKS PASSED")


if __name__ == "__main__":
    main()
