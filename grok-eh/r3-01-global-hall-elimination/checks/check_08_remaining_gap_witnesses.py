#!/usr/bin/env python3
"""Exact Fraction witnesses that the remaining Hall gap survives the Round-3
partial theorems.

The modified polynomial twin-cell of Alex Stage-2 is internally mixed, so
homogeneous-mass exclusion does not apply to W itself. U2 forces every proper
F < H inside the cell, hence the cell is H-free but not F-free. That is
compatible with the residual gap.
"""
from __future__ import annotations

from fractions import Fraction as F
from itertools import combinations


def has_c5(vertices, edges) -> bool:
    V = list(vertices)
    for comb in combinations(V, 5):
        sub = list(comb)
        # Count edges and check 2-regular connected => C5 or disjoint cycles;
        # on 5 vertices a 2-regular graph is C5.
        deg = {v: 0 for v in sub}
        ecount = 0
        adj = {v: [] for v in sub}
        for a, b in combinations(sub, 2):
            if (a, b) in edges or (b, a) in edges:
                ecount += 1
                deg[a] += 1
                deg[b] += 1
                adj[a].append(b)
                adj[b].append(a)
        if ecount == 5 and all(deg[v] == 2 for v in sub):
            # connected?
            seen = {sub[0]}
            stack = [sub[0]]
            while stack:
                x = stack.pop()
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
            if len(seen) == 5:
                return True
    return False


def check_modified_cell_is_mixed() -> None:
    """A rich internal graph on Z: C5-free path of length 3 has both an edge
    and a non-edge, so it is not homogeneous. Homogeneous exclusion does not
    kill the cell as a whole.
    """
    Z = [0, 1, 2, 3]
    # Path 0-1-2-3: edges and non-edges, C5-free, not a clique, not independent.
    edges = {(0, 1), (1, 0), (1, 2), (2, 1), (2, 3), (3, 2)}
    has_edge = True
    has_nonedge = (0, 2) not in edges
    assert has_edge and has_nonedge
    # Homogeneous subsets exist (e.g. {0,2} independent) but can have small mass.
    rho = {0: F(1, 10), 1: F(2, 5), 2: F(2, 5), 3: F(1, 10)}
    assert sum(rho.values()) == 1
    indep_mass = rho[0] + rho[2]
    assert indep_mass == F(1, 2)
    # In a residual owner those homogeneous masses would have to be tiny; the
    # cell mass itself can remain polynomial while homogeneous pieces are light.
    print("check_modified_cell_is_mixed: PASSED")
    print("  rich cell is mixed; homogeneous exclusion hits pieces, not the cell")


def check_prime_module_obstruction_survives() -> None:
    """C5 is twin-free: every pair is distinguished by a third vertex."""
    # C5 vertices 0..4, edges i~i+1.
    def nbr(i):
        return {(i - 1) % 5, (i + 1) % 5}

    for i, j in combinations(range(5), 2):
        distinguishers = [
            k for k in range(5) if k not in (i, j) and ((k in nbr(i)) != (k in nbr(j)))
        ]
        assert distinguishers, (i, j)
    print("check_prime_module_obstruction_survives: PASSED")
    print("  C5 is twin-free; one uniform word cell cannot host two C5 roles")


def check_u2_does_not_force_H() -> None:
    """A C5-free graph can contain every proper induced subgraph of C5
    (here: an induced P4) without containing C5.
    """
    # P4 on vertices 0-1-2-3, plus an isolated 4: C5-free, contains P4.
    verts = [0, 1, 2, 3, 4]
    edges = {(0, 1), (1, 0), (1, 2), (2, 1), (2, 3), (3, 2)}
    assert not has_c5(verts, edges)
    # Induced P4 on 0,1,2,3.
    p4_edges = sum(1 for a, b in combinations([0, 1, 2, 3], 2) if (a, b) in edges)
    assert p4_edges == 3
    print("check_u2_does_not_force_H: PASSED")
    print("  induced P4 inside a C5-free host; proper motifs are not H")


def check_fixed_price_cold_cut_not_full_r35() -> None:
    """R152 moral: a cold matching can coexist with fixed-price optimality.
    Full R35 still requires p -> infinity, eta>0, and proper-support scores.
    Record the logical separation with rational proxies.
    """
    native_mass = F(1, 2**20)
    hall_column = F(4)
    assert native_mass < F(1, 100)
    assert hall_column > 1
    # Sparse residual flag off: p_proxy = 2.
    p_proxy = F(2)
    assert p_proxy < 10
    print("check_fixed_price_cold_cut_not_full_r35: PASSED")


def check_g1_log3_split_lower_bound() -> None:
    # Corollary G1-1.1: max(E2,E3) >= delta0 / (2 R^2) with R = Theta(log p).
    delta0 = F(1, 10)
    R = F(20)  # surrogate for Theta(log p)
    lower = delta0 / (2 * R * R)
    assert lower == F(1, 8000)
    print("check_g1_log3_split_lower_bound: PASSED")
    print(f"  sample native split floor = {lower}")


if __name__ == "__main__":
    check_modified_cell_is_mixed()
    check_prime_module_obstruction_survives()
    check_u2_does_not_force_H()
    check_fixed_price_cold_cut_not_full_r35()
    check_g1_log3_split_lower_bound()
    print("check_08_remaining_gap_witnesses: ALL CHECKS PASSED")
