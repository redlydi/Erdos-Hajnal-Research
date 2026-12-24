#!/usr/bin/env python3
"""Shared exact graph helpers for R3-03. All arithmetic is integral or Fraction."""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations


def F(x, d=None) -> Fraction:
    if d is not None:
        return Fraction(x, d)
    return x if isinstance(x, Fraction) else Fraction(x)


def edges_of_mask(n: int, mask: int) -> set[tuple[int, int]]:
    possible = list(combinations(range(n), 2))
    return {possible[i] for i in range(len(possible)) if mask & (1 << i)}


def has_edge(edges: set[tuple[int, int]], a: int, b: int) -> bool:
    return (min(a, b), max(a, b)) in edges


def induced_edges(S: tuple[int, ...], edges: set[tuple[int, int]]) -> set[tuple[int, int]]:
    idx = {v: i for i, v in enumerate(S)}
    rel: set[tuple[int, int]] = set()
    for a, b in combinations(S, 2):
        if has_edge(edges, a, b):
            rel.add((idx[a], idx[b]))
    return rel


def alpha_omega_hom(n: int, edges: set[tuple[int, int]]) -> tuple[int, int, int]:
    alpha = 1 if n else 0
    omega = 1 if n else 0
    for r in range(1, n + 1):
        for S in combinations(range(n), r):
            ecount = sum(1 for a, b in combinations(S, 2) if has_edge(edges, a, b))
            if ecount == 0:
                alpha = max(alpha, r)
            if ecount == r * (r - 1) // 2:
                omega = max(omega, r)
    return alpha, omega, max(alpha, omega)


def homogeneous_number(n: int, edges: set[tuple[int, int]]) -> int:
    return alpha_omega_hom(n, edges)[2]


def is_module(n: int, edges: set[tuple[int, int]], S: tuple[int, ...]) -> bool:
    Sset = set(S)
    outside = [v for v in range(n) if v not in Sset]
    for x in outside:
        bits = [has_edge(edges, x, y) for y in S]
        if any(bits) and not all(bits):
            return False
    return True


def nontrivial_modules(n: int, edges: set[tuple[int, int]]) -> list[tuple[int, ...]]:
    found: list[tuple[int, ...]] = []
    for r in range(2, n):
        for S in combinations(range(n), r):
            if is_module(n, edges, S):
                found.append(S)
    return found


def is_prime(n: int, edges: set[tuple[int, int]]) -> bool:
    if n <= 2:
        return True
    return nontrivial_modules(n, edges) == []


def r67_r_min_for_power_of_two_width(m: int) -> int:
    """If k = 2^m and m >= 1, then delta = log 2 / log k = 1/m.

    R67 requires r >= max(2/delta, 1/delta + 2, 1) = max(2m, m+2, 1).
    """
    if m < 1:
        raise ValueError("m must be at least 1")
    return max(2 * m, m + 2, 1)


def r67_r_min_integer_width(k: int) -> int:
    """Smallest integer r meeting R67 for delta = log 2 / log k, k >= 2.

    2/delta = 2 log k / log 2, so r >= 2 log k / log 2 iff 2^r >= k^2.
    1/delta + 2 = log k / log 2 + 2, so r >= that iff 2^{r-2} >= k.
    """
    if k < 2:
        raise ValueError("k must be at least 2")
    r = 1
    while True:
        two_over_delta_ok = (1 << r) >= k * k
        one_over_delta_ok = r >= 2 and (1 << (r - 2)) >= k
        if r >= 3 and two_over_delta_ok and one_over_delta_ok:
            return r
        r += 1
        if r > 64:
            raise RuntimeError(f"r search failed for k={k}")


def every_induced_has_hom_at_least_two(n: int, edges: set[tuple[int, int]]) -> bool:
    if n <= 1:
        return homogeneous_number(n, edges) >= n
    for r in range(2, n + 1):
        for S in combinations(range(n), r):
            if homogeneous_number(r, induced_edges(S, edges)) < 2:
                return False
    return True


def feasible_uniform_prices(n: int, edges: set[tuple[int, int]]) -> tuple[list[Fraction], list[Fraction]]:
    alpha, omega, _ = alpha_omega_hom(n, edges)
    u = [F(1) / alpha] * n
    v = [F(1) / omega] * n
    return u, v


def power_sum(values: list[Fraction], r: int) -> Fraction:
    total = F(0)
    for a in values:
        term = F(1)
        for _ in range(r):
            term *= a
        total += term
    return total
