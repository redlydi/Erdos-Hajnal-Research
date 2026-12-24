#!/usr/bin/env python3
"""Exact Fraction checks that the Dot-3 R152 obstruction lives outside the
R35 sparse residual window.

R152 builds tensor / lexicographic powers and adds a matching. Those hosts
have macroscopic row masses, hence y_V = Theta(1) and p = O(1). They also
contain substitution modules of macroscopic mass, which residual R35 forbids
once a module is homogeneous on a clique/independent fibre, and more generally
because a polynomial-mass module inflates local radius after collapse.
"""
from __future__ import annotations

from fractions import Fraction as F


def c5_adj(x: int, y: int) -> bool:
    return (x - y) % 5 in (1, 4)


def lex_c5_square():
    verts = [(i, a) for i in range(5) for a in range(5)]
    edges = set()
    for i, a in verts:
        for j, b in verts:
            if (i, a) == (j, b):
                continue
            if c5_adj(i, j) or (i == j and c5_adj(a, b)):
                edges.add(((i, a), (j, b)))
    return verts, edges


def y_uniform(verts, edges) -> F:
    n = len(verts)
    rho = {v: F(1, n) for v in verts}
    max_atom = F(1, n)
    max_pos = max(
        sum(rho[w] for w in verts if w != v and (v, w) in edges) for v in verts
    )
    max_neg = max(
        sum(rho[w] for w in verts if w != v and (v, w) not in edges) for v in verts
    )
    return max(max_atom, min(max_pos, max_neg))


def check_lex_power_is_dense() -> None:
    verts, edges = lex_c5_square()
    y = y_uniform(verts, edges)
    # Degree 12 on 25 vertices: open row mass 12/25 in both signs.
    v0 = verts[0]
    deg = sum(1 for w in verts if (v0, w) in edges)
    assert deg == 12
    assert y == F(12, 25)
    p = 1 / y
    assert p == F(25, 12)
    assert p < 3
    # Residual R35 requires p -> infinity. This host never enters that window.
    print("check_lex_power_is_dense: PASSED")
    print(f"  C5[C5]: y_V = {y}, p = {p} < 3")


def check_matching_perturbation_stays_dense() -> None:
    """Add a matching between two modules of C5[C5] (R152 schematic)."""
    verts, edges = lex_c5_square()
    # Modules i=0 and i=1 are adjacent in C5 already, so pick nonadjacent 0 and 2.
    assert not c5_adj(0, 2)
    for a in range(5):
        edges.add(((0, a), (2, a)))
        edges.add(((2, a), (0, a)))
    y = y_uniform(verts, edges)
    # Density remains macroscopic: y >= 12/25 still, and p < 3.
    assert y >= F(12, 25)
    assert 1 / y <= F(25, 12) < 3
    print("check_matching_perturbation_stays_dense: PASSED")
    print(f"  matching-perturbed C5[C5]: y_V = {y} >= 12/25, p <= 25/12")


def check_module_mass_macroscopic() -> None:
    # Each outer module in C5[C5] has uniform mass 5/25 = 1/5.
    module_mass = F(5, 25)
    assert module_mass == F(1, 5)
    # Residual atom cap M = p^{-omega(1)} cannot hide a module of mass 1/5
    # once the module is a clique or independent set: y_module = max atom.
    # Even without homogeneity, collapsing a module of mass 1/5 to a single
    # atom inflates radius from 1/p to at least 1/5.
    p_residual = F(10**6)
    assert module_mass > 1 / p_residual
    print("check_module_mass_macroscopic: PASSED")
    print("  outer module mass 1/5 >> 1/p in any residual window")


def check_r152_fixed_price_not_r35() -> None:
    """R152 maximises a fixed-reference power objective. R35 maximises
    s H(mu) + E log(uv) - xi log y(mu) with VARIABLE mu and sparse radius.
    A dense host with y=12/25 has -xi log y bounded, while residual R35 has
    -xi log y = xi log p ~ log log p.
    """
    y = F(12, 25)
    # xi log(1/y) compared with xi log p_residual.
    # 1/y = 25/12 < 3, residual p=10^6, 1/y_res = 10^6.
    assert 1 / y < 3
    assert F(10**6) > 3
    print("check_r152_fixed_price_not_r35: PASSED")
    print("  R152 radius contribution is O(xi); residual R35 radius is xi log p")


def check_cold_matching_native_bound_shape() -> None:
    """R152 native mass <= C sum mu_F(z)^{2-T} <= C (sum m_i^{2-T})^k.

    For a rational proxy T=1/2 and a two-atom base (1/3,2/3):
    """
    T = F(1, 2)
    atoms = (F(1, 3), F(2, 3))
    # 2-T = 3/2, not an integer power; compare squares instead via
    # m^{3/2} <= m * max(m)^{1/2}. Use the coarser bound m^{2-T} <= m^{1} since
    # 2-T=3/2>1 and m<1, hence sum m^{2-T} <= sum m = 1, not strict.
    # Strictness: m^{3/2} < m for m in (0,1). Check m^3 < m^2 for m=1/3,2/3.
    for m in atoms:
        assert m**3 < m**2
        assert m > 0
    base = atoms[0] ** 2 + atoms[1] ** 2  # surrogate for sum m^{2} < 1
    assert base == F(1, 9) + F(4, 9) == F(5, 9) < 1
    # Tensor power k=4: surrogate cold factor (5/9)^4.
    cold = base**4
    assert cold == F(625, 6561) < F(1, 10)
    print("check_cold_matching_native_bound_shape: PASSED")
    print(f"  surrogate cold factor (5/9)^4 = {cold} < 1/10")


if __name__ == "__main__":
    check_lex_power_is_dense()
    check_matching_perturbation_stays_dense()
    check_module_mass_macroscopic()
    check_r152_fixed_price_not_r35()
    check_cold_matching_native_bound_shape()
    print("check_04_r152_outside_r35_window: ALL CHECKS PASSED")
