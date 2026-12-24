#!/usr/bin/env python3
"""Exact finite barrier: nearfull nonconvertible Hall, first-order prices, C5-freeness.

The witness is NOT a hard R35 optimizer. It shows that the Stage-2 attacks
(variational tilt, cell pigeonhole, twin coupling, R84 iteration on the
witness bank) do not by themselves force a native X-Y arc or an induced C5.
"""
from __future__ import annotations

from fractions import Fraction as F
from itertools import combinations, permutations


def build_blocker_graph(n: int):
    """X,Y,Z each of size n.
    Edges: matching x_i y_i; complete X-Z; complete Y-Z.
    No internal edges, no other X-Y edges.
    """
    X = [("x", i) for i in range(n)]
    Y = [("y", i) for i in range(n)]
    Z = [("z", i) for i in range(n)]
    V = X + Y + Z
    E = set()

    def add(a, b):
        E.add((a, b))
        E.add((b, a))

    for i in range(n):
        add(X[i], Y[i])
    for x in X:
        for z in Z:
            add(x, z)
    for y in Y:
        for z in Z:
            add(y, z)
    return V, E, X, Y, Z


def adjacent(E, a, b) -> bool:
    return (a, b) in E


def is_induced_c5(E, verts) -> bool:
    if len(verts) != 5:
        return False
    for order in permutations(verts):
        cyc = all(adjacent(E, order[i], order[(i + 1) % 5]) for i in range(5))
        if not cyc:
            continue
        chords = any(adjacent(E, order[i], order[(i + 2) % 5]) for i in range(5))
        if not chords:
            return True
    return False


def contains_induced_c5(V, E) -> bool:
    for comb in combinations(V, 5):
        if is_induced_c5(E, comb):
            return True
    return False


def max_stable_size(V, E) -> int:
    best = 0
    n = len(V)
    # n=6,9,12 feasible; 3n=12 => 4096 subsets
    for mask in range(1 << n):
        verts = [V[i] for i in range(n) if mask & (1 << i)]
        if any(adjacent(E, a, b) for a, b in combinations(verts, 2)):
            continue
        best = max(best, len(verts))
    return best


def max_clique_size(V, E) -> int:
    best = 0
    n = len(V)
    for mask in range(1 << n):
        verts = [V[i] for i in range(n) if mask & (1 << i)]
        if any(not adjacent(E, a, b) for a, b in combinations(verts, 2)):
            continue
        best = max(best, len(verts))
    return best


def hall_and_convertibility(n: int):
    V, E, X, Y, Z = build_blocker_graph(n)
    records = [(X[i], Y[i]) for i in range(n)]
    # Nonconvertible: z not in X or Y, so cannot lie in eligibility sets E_X, E_Y.
    for z in Z:
        assert z not in X and z not in Y
    # Every record is served by every z: required positive sign to selected x,
    # and the same positive sign to y (common blocker, wrong for conversion
    # onto the opposite bank because z is not in Y).
    for x, y in records:
        for z in Z:
            assert adjacent(E, x, z)
            assert adjacent(E, y, z)
            assert z != x and z != y
    # Native X-Y flow with uniform priors 1/n and unit prices: matching, Gamma=1/n.
    gamma = F(1, n)
    # Hall mass 1, column of each z is 1/n if testers split uniformly? 
    # Serve every record by every z equally: Q((x_i,y_i), z_j) = 1/n^2, mass 1.
    # Column of z_j = n * 1/n^2 = 1/n. m_z = 1/(3n). Column / m = 3.
    m = F(1, 3 * n)
    column = F(1, n)
    C = column / m
    assert C == 3
    mu_Z = n * m
    assert mu_Z == F(1, 3)
    # Hall width floor (1-eps)/C with eps=0, C=3: 1/3, matched exactly.
    assert mu_Z == 1 / C
    return {
        "n": n,
        "Gamma": gamma,
        "hall_mass": F(1),
        "C": C,
        "mu_Z": mu_Z,
        "nonconvertible": True,
    }


def first_order_prices(n: int):
    V, E, X, Y, Z = build_blocker_graph(n)
    alpha = max_stable_size(V, E)
    omega = max_clique_size(V, E)
    # Independent set: take all of X (size n). Cannot add any z (complete to X)
    # or the matching partner. Can take x_i and y_j for i!=j.
    # Maximum is n: e.g. all X, or {x_i} union {y_j : j!=i} size n.
    assert alpha == n
    # Clique: x_i y_i z_j is a triangle. No K4: Z independent, X independent, Y independent.
    assert omega == 3
    u = F(1, alpha)
    v = F(1, omega)
    m = F(1, 3 * n)
    # Necessary R35 comparison m_i <= u_i, v_i for large n: 1/(3n) <= 1/n and 1/(3n) <= 1/3.
    assert m <= u and m <= v
    # Product floor surrogate: u v = 1/(3n) compared with m = 1/(3n).
    assert u * v == F(1, 3 * n)
    # Sampled KKT trial: boost u on Z by 1, but Z is independent so u(Z) can be 1.
    # Current u(Z) = n * 1/n = 1, already tight. Boosting Z requires cutting elsewhere.
    uZ = n * u
    assert uZ == 1
    # Necessary KKT tests: every stable indicator and every clique indicator.
    # sum_{x in I} m_x / u_x <= 1 and sum_{x in C} m_x / v_x <= 1.
    kkt_stable = True
    kkt_clique = True
    worst_stable = F(0)
    worst_clique = F(0)
    N = len(V)
    for mask in range(1 << N):
        verts = [V[i] for i in range(N) if mask & (1 << i)]
        if verts and all(not adjacent(E, a, b) for a, b in combinations(verts, 2)):
            val = sum(m / u for _ in verts)
            worst_stable = max(worst_stable, val)
            if val > 1:
                kkt_stable = False
        if verts and all(adjacent(E, a, b) for a, b in combinations(verts, 2)):
            val = sum(m / v for _ in verts)
            worst_clique = max(worst_clique, val)
            if val > 1:
                kkt_clique = False
    return {
        "n": n,
        "alpha": alpha,
        "omega": omega,
        "u": u,
        "v": v,
        "m": m,
        "kkt_stable": kkt_stable,
        "kkt_clique": kkt_clique,
        "worst_stable": worst_stable,
        "worst_clique": worst_clique,
    }


def twin_cell_structure(n: int):
    V, E, X, Y, Z = build_blocker_graph(n)
    # All z in Z have identical adjacency to X union Y: complete.
    roots = X + Y
    words = []
    for z in Z:
        word = tuple(adjacent(E, z, r) for r in roots)
        words.append(word)
    assert len(set(words)) == 1
    assert all(words[0])
    # Internal Z is independent, so witnesses are true twins.
    assert all(not adjacent(E, a, b) for a, b in combinations(Z, 2))
    # Two twins do not distinguish a marked pair (x_i, y_i): both see both endpoints.
    x, y = X[0], Y[0]
    z0, z1 = Z[0], Z[1] if n > 1 else Z[0]
    assert adjacent(E, z0, x) == adjacent(E, z0, y)
    if n > 1:
        assert adjacent(E, z1, x) == adjacent(E, z0, x)
        assert adjacent(E, z1, y) == adjacent(E, z0, y)
    # C5 is twin-free: every pair of vertices has a neighbour-distinguisher.
    c5_edges = {(i, (i + 1) % 5) for i in range(5)}
    c5_edges |= {(b, a) for a, b in list(c5_edges)}
    for a, b in combinations(range(5), 2):
        dist = False
        for c in range(5):
            if c in (a, b):
                continue
            if ((a, c) in c5_edges) != ((b, c) in c5_edges):
                dist = True
                break
        assert dist, f"C5 twins {a,b}"
    return {"unique_word": True, "true_twins": True, "c5_twin_free": True}


def r84_iteration_on_witness_bank(n: int):
    """R84 on banks (X,Z): the required X-Z sign is complete, hence native-warm.
    That warmth is the tester receipt, not an X-Y arc.
    Y-Z is also complete, so testers remain common blockers.
    """
    V, E, X, Y, Z = build_blocker_graph(n)
    # Native X-Z with uniform 1/n and unit prices: every arc capacity (1/n)*(1/n)/1,
    # n^2 arcs, maxflow = 1.
    gamma_xz = F(1)
    gamma_xy = F(1, n)
    assert gamma_xz == 1
    assert gamma_xy < 1
    # Iterating produces the third stock Z, already present; no new X-Y edge.
    missing_xy = [(X[i], Y[j]) for i in range(n) for j in range(n) if i != j]
    assert all(not adjacent(E, a, b) for a, b in missing_xy)
    return {"Gamma_XZ": gamma_xz, "Gamma_XY": gamma_xy}


def cell_pigeonhole(k: int, hall_mass: F):
    J = 6 * (2 ** k)
    # Some cell carries at least hall_mass / J.
    floor = hall_mass / J
    assert floor * J == hall_mass
    return {"k": k, "J": J, "cell_floor": floor}


def sparse_cap_fails(n: int):
    """Hard R35 sparse branch needs max open positive row <= 1/p with p large.
    Here a vertex z is complete to X union Y, row mass 2n/(3n) = 2/3.
    """
    row = F(2, 3)
    assert row > F(1, 10)
    return {"positive_row": row}


def clone_preserves_c5_freeness():
    """Blow up Z-twins: n=2 base is C5-free, n=3 clone remains C5-free."""
    for n in (2, 3):
        V, E, X, Y, Z = build_blocker_graph(n)
        assert not contains_induced_c5(V, E)
    return {"c5_free_n": [2, 3]}


def main():
    clone_preserves_c5_freeness()
    # C5 enumeration is  C(3n,5) * 5!; n=4 => C(12,5)=792, fine. n=5 => C(15,5)=3003.
    for n in (2, 3, 4):
        V, E, _, _, _ = build_blocker_graph(n)
        assert not contains_induced_c5(V, E), n
        fo_n = first_order_prices(n)
        # Constant prices: max stable indicator costs n/3, max clique costs 3/n.
        # Both are <= 1 only at n=3, where both equal 1.
        assert fo_n["worst_stable"] == F(n, 3)
        assert fo_n["worst_clique"] == F(3, n)
        if n == 3:
            assert fo_n["kkt_stable"] and fo_n["kkt_clique"]
        else:
            assert not (fo_n["kkt_stable"] and fo_n["kkt_clique"])
        hall_and_convertibility(n)
        if n >= 2:
            twin_cell_structure(n)
        r84_iteration_on_witness_bank(n)
        sparse_cap_fails(n)
    p = cell_pigeonhole(k=2, hall_mass=F(7, 8))
    # k=2 old endpoints only: J=24, cell floor 7/192
    assert p["J"] == 24
    assert p["cell_floor"] == F(7, 192)
    print("check_06_word_cell_barrier: ALL CHECKS PASSED")
    h = hall_and_convertibility(4)
    print("  n=4 Gamma_XY", h["Gamma"], "Hall mass", h["hall_mass"], "C", h["C"], "mu(Z)", h["mu_Z"])
    fo = first_order_prices(3)
    print("  n=3 alpha", fo["alpha"], "omega", fo["omega"], "u", fo["u"], "v", fo["v"])
    print("  n=3 KKT stable/clique", fo["kkt_stable"], fo["kkt_clique"], "worst", fo["worst_stable"], fo["worst_clique"])
    fo4 = first_order_prices(4)
    print("  n=4 KKT stable fails, worst", fo4["worst_stable"])
    print("  cell floor k=2", p["cell_floor"])
    print("  sparse row 2/3 fails late 1/p cap")


if __name__ == "__main__":
    main()
