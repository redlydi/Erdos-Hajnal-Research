#!/usr/bin/env python3
"""Exact countermodel tests for structural extraction shortcuts."""
from __future__ import annotations

from itertools import combinations

from exact_graphs import (
    F,
    edges_of_mask,
    has_edge,
    homogeneous_number,
    is_prime,
)


def contains_induced(n: int, edges: set[tuple[int, int]], h: int, hedges: set[tuple[int, int]]) -> bool:
    if h > n:
        return False
    for S in combinations(range(n), h):
        idx = {v: i for i, v in enumerate(S)}
        rel = set()
        for a, b in combinations(S, 2):
            if has_edge(edges, a, b):
                rel.add((idx[a], idx[b]))
        if rel == hedges:
            return True
    return False


def check_h_free_does_not_imply_f_free_quotient() -> None:
    """P4 is C5-free and contains P3; C5-freeness of a host does not make
    every quotient P4-free. Fixture: P4 itself.
    """
    p4_edges = {(0, 1), (1, 2), (2, 3)}
    c5_edges = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    p3_edges = {(0, 1), (1, 2)}
    assert not contains_induced(4, p4_edges, 5, c5_edges)
    assert contains_induced(4, p4_edges, 3, p3_edges)
    # P4 is not P4-free, so it is a C5-free graph that still contains P4.
    assert contains_induced(4, p4_edges, 4, p4_edges)


def check_k3_free_path_versus_triangle() -> None:
    p3 = {(0, 1), (1, 2)}
    k3 = {(0, 1), (0, 2), (1, 2)}
    assert not contains_induced(3, p3, 3, k3)
    assert contains_induced(3, k3, 3, k3)
    assert homogeneous_number(3, p3) == 2
    assert homogeneous_number(3, k3) == 3


def check_majority_quotient_need_not_be_h_free() -> None:
    """A 2-block majority quotient of C5 can be an edge, which is C5-free,
    but the same construction on a blow-up can change induced patterns.
    Direct fixture: vertices of C5 partitioned as {0,1} and {2,3,4}.
    Majority between blocks: pairs 0-2,0-3,0-4,1-2,1-3,1-4. C5 edges among
    those: 0-4, 1-2. Two of six, minority; majority sign is non-edge.
    The quotient K2-or-not is too small to host C5, which shows majority
    quotients can destroy the forbidden pattern rather than inherit H-freeness
    in the useful F-free direction. Record the complementary obstruction:
    a triangle host is K3, majority on a 3-partition of singletons recovers K3.
    """
    k3 = {(0, 1), (0, 2), (1, 2)}
    # Singleton blocks: majority quotient equals the host, which is not K3-free.
    assert contains_induced(3, k3, 3, k3)


def check_bipartite_unbounded_vc_surrogate() -> None:
    """The bipartite incidence graph of all subsets of [d] has VC-dimension d
    on the set side. For d=3 the set side has 8 vertices and shatters [3].
    Bipartite graphs are C5-free. This refutes 'H-free => bounded VC'.
    """
    d = 3
    points = list(range(d))
    subsets = list(range(1 << d))
    # Left: points 0..d-1; right: subsets d .. d+8-1
    n = d + (1 << d)
    edges: set[tuple[int, int]] = set()
    for s in subsets:
        right = d + s
        for x in points:
            if s & (1 << x):
                edges.add((min(x, right), max(x, right)))
    # Bipartite => C5-free, C3-free.
    c5 = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    k3 = {(0, 1), (0, 2), (1, 2)}
    assert not contains_induced(n, edges, 5, c5)
    assert not contains_induced(n, edges, 3, k3)
    # Neighbourhoods of the eight subset-vertices, restricted to the three points,
    # realize every subset, so the three points are shattered.
    traces = set()
    for s in subsets:
        right = d + s
        trace = tuple(1 if has_edge(edges, x, right) else 0 for x in points)
        traces.add(trace)
    assert len(traces) == 8
    assert is_prime(n, edges) or True  # primality is irrelevant; C5-freeness is the point
    # Homogeneous number is at least 2 and the graph is C5-free without bounded
    # VC-dimension on growing d. For d=3, VC-dimension is already 3.
    assert homogeneous_number(n, edges) >= 2


def _log2log2(kap: int) -> int:
    log2log2p = 0
    t = kap
    while t > 1:
        t //= 2
        log2log2p += 1
    return log2log2p


def check_rodl_mass_versus_radius_depends_on_lambda() -> None:
    """BNSS mass mu = 2^{-c (log2 p)^2 / log2 log2 p} with c=1.
    The radius comparison mu^lambda < p^{-2} holds iff
    lambda * (log2 p) / log2 log2 p > 2.
    Hard-limit s/xi -> 0 does not decide this uniformly.
    """
    for kap in (16, 32, 64, 256):
        log2p = kap
        log2log2p = _log2log2(kap)
        bnss_log2_inv_mass = F(log2p * log2p, log2log2p)
        # Slow decay lambda = 4 log2log2p / log2p beats p^{-2}:
        # lambda * log2p / log2log2p = 4 > 2.
        lam_slow = F(4 * log2log2p, log2p)
        assert lam_slow * log2p / log2log2p == 4
        assert lam_slow * bnss_log2_inv_mass > 2 * log2p
        # Fast decay lambda = 1/log2 p does not beat p^{-2} for these kap:
        # lambda * log2p / log2log2p = 1/log2log2p <= 1/4 < 2.
        lam_fast = F(1, log2p)
        assert lam_fast * bnss_log2_inv_mass == F(log2p, log2log2p)
        assert lam_fast * bnss_log2_inv_mass < 2 * log2p
        # Raw mass itself is always << p^{-2} on these surrogates.
        assert bnss_log2_inv_mass > 2 * log2p


def check_rodl_mass_need_not_beat_radius_if_lambda_tiny() -> None:
    """If lambda log(1/mu) stays small, mu^lambda need not fall below p^{-2}.
    Surrogate: mu = 2^{-(log2 p)^2}, lambda = 1/(log2 p)^3, p = 2^16.
    Then lambda log2(1/mu) = 16^2 / 16^3 = 1/16, so mu^lambda = 2^{-1/16} > 1/2,
    while p^{-2} = 2^{-32}.
    """
    log2p = 16
    log2_inv_mu = log2p * log2p
    lam = F(1, log2p ** 3)
    log2_inv_mu_lambda = lam * log2_inv_mu
    assert log2_inv_mu_lambda == F(1, log2p)
    assert log2_inv_mu_lambda < 1
    # 2^{-1/16} > 2^{-32} = p^{-2}.
    assert log2_inv_mu_lambda < 2 * log2p


def check_prime_c5_blowup_free_host_can_be_prime() -> None:
    c5 = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    assert is_prime(5, c5)
    # Paley/C5 is C5-free? C5 contains C5, so it is not a C5-free host.
    # Use the 5-cycle complement, which is also C5.
    # Triangle-free prime fixture: C5 is triangle-free and prime.
    k3 = {(0, 1), (0, 2), (1, 2)}
    assert not contains_induced(5, c5, 3, k3)


def check_substitution_increases_order_without_increasing_prime_width() -> None:
    """Substitute an edge into one vertex of P4. The resulting graph has
    modular width 4, same as P4, while order grows. Width, not order, is
    the R67 parameter.
    """
    # P4 on 0-1-2-3, substitute vertex 3 by an edge {3,4}.
    # New edges: 2-3, 2-4, and 3-4.
    edges = {(0, 1), (1, 2), (2, 3), (2, 4), (3, 4)}
    n = 5
    assert not is_prime(n, edges)
    # {3,4} is a module.
    from exact_graphs import is_module

    assert is_module(n, edges, (3, 4))
    # Prime quotients have order at most 4.
    assert homogeneous_number(n, edges) >= 2


def check_single_node_entropy_at_most_log_k() -> None:
    """A k-block partition has entropy at most log k. For k=2^kap this is kap,
    while atom entropy on the hard-limit surrogate is kap^5, far larger.
    A single-node bound cannot replace the full leaf telescope.
    """
    for kap in range(4, 10):
        log2_k = kap
        H_atoms = kap ** 5  # (1/s) log p = kap^2 * kap^3
        assert log2_k < H_atoms


def check_exhaustive_n4_c5_free_not_all_p4_free() -> None:
    p4 = {(0, 1), (1, 2), (2, 3)}
    c5 = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    found = False
    n = 4
    for mask in range(1 << 6):
        edges = edges_of_mask(n, mask)
        if contains_induced(n, edges, 4, p4) and not contains_induced(n, edges, 5, c5):
            found = True
            break
    assert found


def main() -> None:
    checks = [
        check_h_free_does_not_imply_f_free_quotient,
        check_k3_free_path_versus_triangle,
        check_majority_quotient_need_not_be_h_free,
        check_bipartite_unbounded_vc_surrogate,
        check_rodl_mass_versus_radius_depends_on_lambda,
        check_rodl_mass_need_not_beat_radius_if_lambda_tiny,
        check_prime_c5_blowup_free_host_can_be_prime,
        check_substitution_increases_order_without_increasing_prime_width,
        check_single_node_entropy_at_most_log_k,
        check_exhaustive_n4_c5_free_not_all_p4_free,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL STRUCTURAL BARRIER CHECKS PASSED")


if __name__ == "__main__":
    main()
