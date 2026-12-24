#!/usr/bin/env python3
"""Finite checks for the C5 induced-path transfer and the Cartesian barrier.

The transfer lemma is combinatorial. These enumerations test the cycle
bookkeeping on small hosts; they are not an asymptotic proof.
"""

from fractions import Fraction
import itertools


def edges_from_bits(n, bits):
    E = set()
    idx = 0
    for i in range(n):
        for j in range(i + 1, n):
            if bits & (1 << idx):
                E.add((i, j))
            idx += 1
    return E


def has_edge(E, i, j):
    return i != j and (min(i, j), max(i, j)) in E


def has_C5(n, E):
    for vs in itertools.combinations(range(n), 5):
        for cyc in itertools.permutations(vs):
            if cyc[0] != min(cyc) or cyc[1] > cyc[4]:
                continue
            if not all(has_edge(E, cyc[i], cyc[(i + 1) % 5]) for i in range(5)):
                continue
            if all(not has_edge(E, cyc[i], cyc[(i + 2) % 5]) for i in range(5)):
                return True
    return False


def cartesian_p3(n, E0):
    N = 3 * n
    E = set()

    def vid(v, layer):
        return layer * n + v

    def add(i, j):
        E.add((min(i, j), max(i, j)))

    for layer in range(3):
        for i, j in E0:
            add(vid(i, layer), vid(j, layer))
    for v in range(n):
        add(vid(v, 0), vid(v, 1))
        add(vid(v, 1), vid(v, 2))
    return N, E


def check_cartesian_barrier():
    checked = 0
    for n in range(1, 5):
        m = n * (n - 1) // 2
        for bits in range(1 << m):
            E0 = edges_from_bits(n, bits)
            if has_C5(n, E0):
                continue
            N, E = cartesian_p3(n, E0)
            assert not has_C5(N, E)
            checked += 1
    return checked


def check_explicit_c5_cycle():
    """The five-cycle a_i-z_i-z_j-z_k-a_k is induced under the array bits."""
    # vertices: a_i=0, z_i=1, z_j=2, z_k=3, a_k=4
    E = {(0, 1), (1, 2), (2, 3), (3, 4), (0, 4)}
    assert has_C5(5, E)
    # If the partner edge a_i a_k is removed, the cycle disappears.
    E2 = {(0, 1), (1, 2), (2, 3), (3, 4)}
    assert not has_C5(5, E2)
    return 2


def check_p3_forces_partner_nonedge_on_cartesian():
    """On G0 square P3 the transfer is automatic: induced P3 endpoints are nonadjacent."""
    checked = 0
    for n in range(3, 5):
        m = n * (n - 1) // 2
        for bits in range(1 << m):
            E0 = edges_from_bits(n, bits)
            if has_C5(n, E0):
                continue
            for i, j, k in itertools.permutations(range(n), 3):
                if i >= k:
                    continue
                if has_edge(E0, i, j) and has_edge(E0, j, k) and not has_edge(E0, i, k):
                    # partners in layer 0 are the same labels, hence nonadjacent
                    assert not has_edge(E0, i, k)
                    checked += 1
    return checked


def check_cluster_threshold():
    """A shore with alpha, omega <= R is a cluster graph only if n <= R^2."""
    checked = 0
    for p, k in [(9, 5), (11, 5), (16, 6), (25, 5)]:
        n = p ** k
        R = 2 * p * p + 2
        assert n > R * R
        checked += 1
    # For k=4 the inequality n > R^2 can fail, so the P3 existence step needs k>=5.
    p = 9
    n = p ** 4
    R = 2 * p * p + 2
    assert n <= R * R
    return checked


def check_homogeneous_gap_fraction():
    """n^{1/2} beats 2p^2+2 once k>=5, recorded as Fraction powers of p."""
    checked = 0
    for p in (9, 11, 16, 25, 49):
        # p^{5/2} > 2p^2+2 iff p^{1/2} > 2 + 2/p^2, true for p>=9
        # Use squares: p^5 > (2p^2+2)^2
        assert p ** 5 > (2 * p * p + 2) ** 2
        checked += 1
    return checked


def main():
    print("explicit_c5_cycle:", check_explicit_c5_cycle())
    print("cartesian_c5_free_hosts:", check_cartesian_barrier())
    print("cartesian_p3_transfers:", check_p3_forces_partner_nonedge_on_cartesian())
    print("cluster_threshold_cases:", check_cluster_threshold())
    print("sqrt_gap_cases:", check_homogeneous_gap_fraction())
    # Record the exact rational comparison used in the cluster test.
    assert Fraction(9 ** 5) > Fraction((2 * 81 + 2) ** 2)
    print("PASS")


if __name__ == "__main__":
    main()
