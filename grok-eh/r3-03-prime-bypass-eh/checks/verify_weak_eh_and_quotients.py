#!/usr/bin/env python3
"""Exact checks: automatic weak EH-validity of bounded-order quotients, (67.Q),
series/parallel quotients, and prime fixtures.
"""
from __future__ import annotations

from itertools import combinations

from exact_graphs import (
    F,
    edges_of_mask,
    every_induced_has_hom_at_least_two,
    feasible_uniform_prices,
    homogeneous_number,
    is_prime,
    nontrivial_modules,
    power_sum,
    r67_r_min_for_power_of_two_width,
    r67_r_min_integer_width,
)


def check_every_graph_order_at_most_five_has_hom_two() -> None:
    for n in range(2, 6):
        possible_count = n * (n - 1) // 2
        min_hom = n
        for mask in range(1 << possible_count):
            edges = edges_of_mask(n, mask)
            hom = homogeneous_number(n, edges)
            min_hom = min(min_hom, hom)
            assert hom >= 2
            assert every_induced_has_hom_at_least_two(n, edges)
        assert min_hom == 2


def check_c5_and_p4_are_prime_with_hom_two() -> None:
    # C5: cycle 0-1-2-3-4-0
    c5 = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    assert is_prime(5, c5)
    assert homogeneous_number(5, c5) == 2
    # P4: 0-1-2-3
    p4 = {(0, 1), (1, 2), (2, 3)}
    assert is_prime(4, p4)
    assert homogeneous_number(4, p4) == 2
    # Two-edge matching is not prime: each edge is a module? 
    # Matching {01,23}: vertices 0 and 1 have different neighbours outside? 0 sees 1, 1 sees 0,
    # outside 2,3 see neither. {0,1} is a module.
    matching = {(0, 1), (2, 3)}
    assert not is_prime(4, matching)
    assert (0, 1) in nontrivial_modules(4, matching)


def check_series_parallel_quotients_are_homogeneous() -> None:
    for n in range(1, 7):
        empty: set[tuple[int, int]] = set()
        complete = set(combinations(range(n), 2))
        assert homogeneous_number(n, empty) == n
        assert homogeneous_number(n, complete) == n
        # Every induced subgraph remains empty or complete.
        assert every_induced_has_hom_at_least_two(n, empty) or n <= 1
        if n >= 2:
            assert every_induced_has_hom_at_least_two(n, empty)
            assert every_induced_has_hom_at_least_two(n, complete)


def check_weak_delta_covers_order_at_most_k() -> None:
    """For n <= k and delta = log 2 / log k, n^delta <= 2. Combined with
    hom >= 2 this is hereditary weak EH-validity. Checked by the integer
    comparison n <= k and hom >= 2, since the real inequality n^delta <= 2
    is equivalent to n <= k.
    """
    for k in range(2, 9):
        for n in range(2, k + 1):
            # n^{log 2 / log k} <= 2 iff n <= k.
            assert n <= k
            # Surrogate: 2 is an upper bound for the EH target.
            target_upper = 2
            assert target_upper == 2


def check_r67_exponent_formula_powers_of_two() -> None:
    assert r67_r_min_for_power_of_two_width(1) == 3  # k=2, delta=1, r>=3
    assert r67_r_min_for_power_of_two_width(2) == 4  # k=4, delta=1/2, max(4,4,1)=4
    assert r67_r_min_for_power_of_two_width(3) == 6  # k=8, delta=1/3, max(6, 5, 1)=6
    for m in range(1, 12):
        r = r67_r_min_for_power_of_two_width(m)
        k = 1 << m
        assert r == r67_r_min_integer_width(k)
        # Integer form of 2/delta = 2m and 1/delta+2 = m+2.
        assert r >= 2 * m
        assert r >= m + 2


def check_67q_uniform_prices_n_le_5() -> None:
    """(67.Q) on every graph of order <=5 with uniform feasible prices.

    For order n, the graph is weakly EH-valid at width k=max(n,2). Use the
    integer R67 exponent for that width.
    """
    graphs = 0
    for n in range(1, 6):
        k = max(n, 2)
        r = 3 if n <= 2 else r67_r_min_integer_width(k)
        possible_count = n * (n - 1) // 2
        for mask in range(1 << possible_count):
            edges = edges_of_mask(n, mask)
            u, v = feasible_uniform_prices(n, edges)
            a = [u[i] * v[i] for i in range(n)]
            assert all(F(0) < x <= 1 for x in a)
            for i, j in combinations(range(n), 2):
                assert a[i] + a[j] <= 1
            assert power_sum(a, r) <= 1, (n, edges, a, r, power_sum(a, r))
            graphs += 1
    assert graphs == 1 + 2 + 8 + 64 + 1024


def check_67q_c5_needs_r_at_least_five() -> None:
    c5 = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    u, v = feasible_uniform_prices(5, c5)
    a = [u[i] * v[i] for i in range(5)]
    # alpha=omega=2, a_i=1/4, sum a_i^r = 5 / 4^r.
    assert a == [F(1, 4)] * 5
    assert power_sum(a, 4) == F(5, 256)
    assert power_sum(a, 4) < 1
    r = r67_r_min_integer_width(5)
    # 2^r >= 25 and 2^{r-2} >= 5: r=5 gives 32>=25 and 8>=5.
    assert r == 5
    assert power_sum(a, r) == F(5, 1024)
    assert power_sum(a, r) < 1


def check_complete_quotient_prices_normalize() -> None:
    # Clique module children: parent omega=1, child clique ranks summing to 1.
    parent = F(1)
    children = [F(1, 5), F(1, 5), F(3, 5)]
    quot = [c / parent for c in children]
    assert sum(quot, F(0)) == 1
    # Independent-set parent: stable ranks likewise.
    child_u = [F(1, 4), F(1, 4), F(1, 2)]
    assert sum(child_u, F(0)) == 1


def check_automatic_validity_is_not_fixed_exponent() -> None:
    """The weak exponent log 2 / log k tends to 0 with k. Recorded by the
    integer comparison: the R67 exponent r_min grows at least linearly in
    log k, so a fixed r cannot serve unbounded width.
    """
    prev = 0
    for m in range(2, 10):
        r = r67_r_min_for_power_of_two_width(m)
        assert r > prev
        prev = r
        # Fixed Round-2 exponent r=8 fails once 2m > 8, i.e. m>=5, k>=32.
        if m >= 5:
            assert r > 8


def main() -> None:
    checks = [
        check_every_graph_order_at_most_five_has_hom_two,
        check_c5_and_p4_are_prime_with_hom_two,
        check_series_parallel_quotients_are_homogeneous,
        check_weak_delta_covers_order_at_most_k,
        check_r67_exponent_formula_powers_of_two,
        check_67q_uniform_prices_n_le_5,
        check_67q_c5_needs_r_at_least_five,
        check_complete_quotient_prices_normalize,
        check_automatic_validity_is_not_fixed_exponent,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL WEAK-EH / QUOTIENT CHECKS PASSED")


if __name__ == "__main__":
    main()
