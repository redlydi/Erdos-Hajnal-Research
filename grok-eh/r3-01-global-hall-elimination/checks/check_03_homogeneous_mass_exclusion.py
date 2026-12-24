#!/usr/bin/env python3
"""Exact Fraction checks for polynomial-mass homogeneous-set exclusion on R35.

On a residual R35 owner every atom satisfies m_i <= M with M superpolynomially
small. A clique or independent set S has one sign with empty open rows, hence
y_S(mu_S) equals the largest conditional atom. The R35 radius floor
  y_S >= (e p)^{-1} mu(S)^lambda
then fails as soon as mu(S) >= p^{-A} for any fixed A.
"""
from __future__ import annotations

from fractions import Fraction as F
from itertools import combinations


def y_exact(vertices, edges, rho) -> F:
    max_atom = max(rho[v] for v in vertices)
    max_pos = max(
        sum(rho[w] for w in vertices if w != v and (v, w) in edges) for v in vertices
    )
    max_neg = max(
        sum(rho[w] for w in vertices if w != v and (v, w) not in edges) for v in vertices
    )
    return max(max_atom, min(max_pos, max_neg))


def check_homogeneous_radius_equals_atom() -> None:
    # Independent triple, nonuniform masses.
    S = [0, 1, 2]
    edges = set()
    rho = {0: F(1, 2), 1: F(1, 3), 2: F(1, 6)}
    y = y_exact(S, edges, rho)
    assert y == F(1, 2)  # max atom; min(max_pos=0, max_neg)=0

    # Clique triple.
    K_edges = {(i, j) for i in S for j in S if i != j}
    yk = y_exact(S, K_edges, rho)
    assert yk == F(1, 2)

    # Mixed triangle-plus-pendant on 4 vertices: y is not forced to the atom.
    T = [0, 1, 2, 3]
    mix_edges = {
        (0, 1), (1, 0), (1, 2), (2, 1), (2, 0), (0, 2), (0, 3), (3, 0)
    }
    rho4 = {i: F(1, 4) for i in T}
    yp = y_exact(T, mix_edges, rho4)
    assert yp == F(1, 2) > F(1, 4)
    print("check_homogeneous_radius_equals_atom: PASSED")
    print("  independent/clique: y = max conditional atom; mixed host: y > atom")


def check_residual_floor_contradiction() -> None:
    """Compare M/w against a rational lower bound on (e p)^{-1} w^lambda.

    Sample: p=10^6, lambda=1/5, w=p^{-5}=10^{-30}, M=p^{-100}.
    Then w^lambda = 10^{-6}. Use e<3 so (e p)^{-1} > 1/(3p).
    """
    p = 10**6
    w = F(1, p**5)
    w_lambda = F(1, 10**6)  # (10^{-30})^{1/5} = 10^{-6}
    floor_lower = F(1, 3 * p) * w_lambda
    M = F(1, p**100)
    max_conditional_atom = M / w
    assert max_conditional_atom < floor_lower

    # Same comparison for a macroscopic shore w=1/3, lambda=1/5:
    # w^lambda > 1/2 because (1/2)^5 = 1/32 < 1/3.
    assert F(1, 2) ** 5 < F(1, 3)
    floor_macro = F(1, 3 * p) * F(1, 2)
    M_macro = F(1, p**100) / F(1, 3)
    assert M_macro < floor_macro

    # Singleton loophole: conditional atom = 1, floor = (ep)^{-1} m_i^lambda < 1.
    assert F(1, 3 * p) < 1
    print("check_residual_floor_contradiction: PASSED")
    print(f"  w=p^-5: M/w={max_conditional_atom} < floor_lower={floor_lower}")
    print("  singleton survives because conditional atom equals 1")


def check_pr5_independent_Z_killed_in_residual_window() -> None:
    """PR #5 cell Z is independent of mass 1/3. In the residual window this
    already contradicts the radius floor, independently of the four Alex kills.
    """
    n = 3
    # Conditional uniform on Z: atom 1/n = 1/3, but residual M/w is tiny.
    # Use residual parameters rather than the finite n=3 atoms.
    p = 10**6
    w = F(1, 3)
    M = F(1, p**100)
    assert F(1, 2) ** 5 < w  # w^{1/5} > 1/2
    floor_lower = F(1, 3 * p) * F(1, 2)
    assert (M / w) < floor_lower
    print("check_pr5_independent_Z_killed_in_residual_window: PASSED")
    print("  independent Hall cell of mass 1/3 is impossible for residual p,M")


def check_both_sign_rows_on_mixed_polynomial_shore() -> None:
    """If S is not homogeneous, R35 (3) still forces each sign to have a heavy
    open row once atoms cannot supply the floor.
    """
    p = 10**6
    w = F(1, p**3)
    # lambda=1/5, w=10^{-18}, w^{1/5}=10^{-3.6}. Use w^{1/5} > 10^{-4}
    # because (10^{-4})^5 = 10^{-20} < 10^{-18}.
    assert F(1, 10**4) ** 5 < w
    floor_lower = F(1, 3 * p) * F(1, 10**4)
    M_over_w = F(1, p**100) / w
    assert M_over_w < floor_lower
    # Therefore min(max_pos, max_neg) >= floor > atom, so EACH sign has a row
    # of conditional mass at least floor_lower.
    print("check_both_sign_rows_on_mixed_polynomial_shore: PASSED")
    print(f"  mixed shore w=p^-3: each sign has a row >= {floor_lower}")


def check_finite_independent_set_score_proxy() -> None:
    """Finite proxy: independent set of conditional atoms 1/n with n large
    relative to p has y=1/n, so p y = p/n. Not a residual owner, but the
    radius identity is exact.
    """
    n = 50
    p = 10
    y = F(1, n)
    assert p * y == F(p, n) == F(1, 5)
    # Clique of the same order has the same y.
    verts = list(range(n))
    rho = {i: F(1, n) for i in verts}
    empty = set()
    complete = {(i, j) for i in verts for j in verts if i != j}
    assert y_exact(verts, empty, rho) == y
    assert y_exact(verts, complete, rho) == y
    print("check_finite_independent_set_score_proxy: PASSED")


if __name__ == "__main__":
    check_homogeneous_radius_equals_atom()
    check_residual_floor_contradiction()
    check_pr5_independent_Z_killed_in_residual_window()
    check_both_sign_rows_on_mixed_polynomial_shore()
    check_finite_independent_set_score_proxy()
    print("check_03_homogeneous_mass_exclusion: ALL CHECKS PASSED")
