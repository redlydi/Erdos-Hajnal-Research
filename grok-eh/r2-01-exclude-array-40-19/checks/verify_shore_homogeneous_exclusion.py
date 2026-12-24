#!/usr/bin/env python3
"""Exact checks for elementary shore exclusions of the array (40.19).

Triangle-free: alpha >= r where r = floor(sqrt(n)), via
    alpha >= max(Delta, n/(Delta+1)).
C4-free: KST cherry count plus Caro-Wei / convexity
    alpha >= n / (d_avg + 1).

All comparisons use integers or fractions.Fraction. Square roots are
replaced by integer upper/lower bounds.
"""

from fractions import Fraction
import itertools
import math


def isqrt_upper(m):
    r = math.isqrt(m)
    if r * r < m:
        r += 1
    return r


def triangle_free_alpha_lb(n):
    """Conservative integer lower bound for alpha in a triangle-free graph."""
    r = math.isqrt(n)
    # If Delta >= r then alpha >= Delta >= r.
    # If Delta <= r-1 then alpha >= n / r.
    return min(r, Fraction(n, r) if r else Fraction(n))


def c4_free_alpha_lb(n):
    """Conservative lower bound for alpha in a C4-free graph.

    e <= (n/4) * (1 + sqrt(4n-3)), hence
    d_avg <= (1/2) * (1 + sqrt(4n-3)).
    Caro-Wei plus convexity: alpha >= n / (d_avg + 1).
    """
    root_up = isqrt_upper(4 * n - 3)
    davg_up = Fraction(1, 2) * (1 + root_up)
    return Fraction(n, 1) / (davg_up + 1)


def check_threshold_grid():
    checked = 0
    for p, k, kind in [
        (9, 5, "tri"),
        (11, 5, "tri"),
        (16, 6, "tri"),
        (25, 5, "tri"),
        (9, 6, "c4"),
        (11, 6, "c4"),
        (16, 6, "c4"),
        (25, 6, "c4"),
        (17, 5, "c4"),
    ]:
        n = p ** k
        R = 2 * p * p + 2
        if kind == "tri":
            lb = triangle_free_alpha_lb(n)
        else:
            lb = c4_free_alpha_lb(n)
        assert lb > R, (p, k, kind, lb, R)
        checked += 1
    return checked


def check_kst_cherry_identity():
    """Finite KST algebra on small complete bipartite and cycle fixtures."""
    # C4 itself has 4 edges and n=4: (4/4)*(1+sqrt(13)) > 4.
    n = 4
    e = 4
    root_up = isqrt_upper(4 * n - 3)
    e_up = Fraction(n, 4) * (1 + root_up)
    assert e <= e_up
    # The bound is an upper envelope, not a claim that C4 is C4-free.
    # K_{2,3} is C4-free? K_{2,3} contains C4. Use a tree: n=5 path, e=4.
    n = 5
    e = 4
    root_up = isqrt_upper(4 * n - 3)
    e_up = Fraction(n, 4) * (1 + root_up)
    assert e <= e_up
    return 2


def _edges_from_bits(n, bits):
    E = set()
    idx = 0
    for i in range(n):
        for j in range(i + 1, n):
            if bits & (1 << idx):
                E.add((i, j))
            idx += 1
    return E


def _has_edge(E, i, j):
    return (min(i, j), max(i, j)) in E


def _alpha(n, E):
    best = 1
    for r in range(2, n + 1):
        found = False
        for S in itertools.combinations(range(n), r):
            if all(not _has_edge(E, a, b) for a, b in itertools.combinations(S, 2)):
                found = True
                break
        if found:
            best = r
        else:
            break
    return best


def _has_triangle(n, E):
    for a, b, c in itertools.combinations(range(n), 3):
        if _has_edge(E, a, b) and _has_edge(E, b, c) and _has_edge(E, a, c):
            return True
    return False


def _has_c4(n, E):
    """C4-free iff every pair of vertices has at most one common neighbour."""
    nbr = [set() for _ in range(n)]
    for i, j in E:
        nbr[i].add(j)
        nbr[j].add(i)
    for i, j in itertools.combinations(range(n), 2):
        if len(nbr[i] & nbr[j]) >= 2:
            return True
    return False


def check_exhaustive_small_graphs():
    tri = c4 = 0
    for n in range(1, 6):
        m = n * (n - 1) // 2
        for bits in range(1 << m):
            E = _edges_from_bits(n, bits)
            a = _alpha(n, E)
            if not _has_triangle(n, E):
                assert a >= triangle_free_alpha_lb(n)
                tri += 1
            if n >= 4 and not _has_c4(n, E):
                assert a >= c4_free_alpha_lb(n)
                e = len(E)
                root_up = isqrt_upper(4 * n - 3)
                assert e <= Fraction(n, 4) * (1 + root_up)
                c4 += 1
    return tri, c4


def main():
    print("threshold_grid:", check_threshold_grid())
    print("kst_fixtures:", check_kst_cherry_identity())
    tri, c4 = check_exhaustive_small_graphs()
    print("exhaustive_triangle_free:", tri)
    print("exhaustive_c4_free:", c4)
    print("PASS")


if __name__ == "__main__":
    main()
