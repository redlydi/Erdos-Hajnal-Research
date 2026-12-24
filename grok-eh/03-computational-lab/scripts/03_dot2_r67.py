#!/usr/bin/env python3
"""Dot-2 R67 computational lab: triangle/cactus flips vs cycles ≥ 4.

Tests:
  * triangle flip bound t+u ≥ 1/(24 L^4) on explicit 3-role panels
  * rooted triangle bound 1/(80 L^4)
  * explicit 4-cycle / 5-cycle / non-cactus (bowtie, K4) sign patterns
  * proper-face caps vs full motif density (R67 §4 geometric obstruction)
  * what survives under product-measure coldness of the original motif

Every density is an exact Fraction from exhaustive enumeration.
"""
from __future__ import annotations

import sys
from fractions import Fraction
from itertools import product
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.exact import frac_str
from lib.graphs import Graph, cycle_graph, complete_graph, contains_induced
from lib.io import write_json


def bipartite_panel_triangle(n: int, density_num: int, density_den: int) -> dict:
    """Three role banks of size n. Edges between consecutive roles by modular rule.

    Required red triangle: all three pair bits edges.
    """
    # vertices 0..n-1, n..2n-1, 2n..3n-1
    g = Graph(3 * n)
    def edge_rule(a, b, shift):
        return ((a + shift * b) % density_den) < density_num

    for i in range(n):
        for j in range(n):
            if edge_rule(i, j, 1):
                g.add_edge(i, n + j)
            if edge_rule(j, i, 2):
                g.add_edge(n + j, 2 * n + i)
            if edge_rule(i, j, 3):
                g.add_edge(i, 2 * n + j)
    return measure_triangle(g, n)


def measure_triangle(g: Graph, n: int) -> dict:
    N = n ** 3
    red = 0
    blue = 0
    pair_ab = pair_bc = pair_ca = 0
    for a, b, c in product(range(n), repeat=3):
        A, B, C = a, n + b, 2 * n + c
        eab = g.has_edge(A, B)
        ebc = g.has_edge(B, C)
        eca = g.has_edge(C, A)
        if eab:
            pair_ab += 1
        if ebc:
            pair_bc += 1
        if eca:
            pair_ca += 1
        if eab and ebc and eca:
            red += 1
        if (not eab) and (not ebc) and (not eca):
            blue += 1
    t = Fraction(red, N)
    u = Fraction(blue, N)
    # pair densities relative to product (uniform)
    dab = Fraction(pair_ab, n * n)
    dbc = Fraction(pair_bc, n * n)
    dca = Fraction(pair_ca, n * n)
    # L from proper pair faces: pair mass / product. For uniform, L >= 1 / min density? 
    # Cap is pair law <= L mu_i mu_j. For the weak law supported on red triangles,
    # we take L as the max of 1 and the reciprocal of the smallest positive proper density
    # needed to dominate the empirical pair projections of the red law.
    # Empirical: red-supported pair density on AB is red/(n^3) * n = red / n^2, product mu=1/n^2,
    # so L_AB = (red / n^2) / (1/n^2) = red/n? Wait pair projection mass of uniform triples
    # is not the weak law. For the PRODUCT reference, proper face density of the red set is
    # (# red triples with given pair) / n compared to... Standard: density of red pairs
    # among all pairs is dab, and L >= dab / 1? The R67 hypothesis is proper pair faces
    # of the WEAK LAW f, not of the graph. If f is uniform on red triangles, pair marginal
    # f_AB(a,b) <= L /(n*n).
    if red == 0:
        L = None
        bound = None
        holds = None
        rooted_holds = None
    else:
        # compute max pair atom of uniform red law
        from collections import Counter
        cab, cbc, cca = Counter(), Counter(), Counter()
        for a, b, c in product(range(n), repeat=3):
            A, B, C = a, n + b, 2 * n + c
            if g.has_edge(A, B) and g.has_edge(B, C) and g.has_edge(C, A):
                cab[(a, b)] += 1
                cbc[(b, c)] += 1
                cca[(c, a)] += 1
        def L_of(counter):
            mx = max(counter.values()) if counter else 0
            # f_pair(a,b) = count(a,b)/red; mu_i mu_j = 1/n^2
            # L >= f_pair / (mu mu) = count/red * n^2
            return Fraction(mx, red) * n * n
        L = max(L_of(cab), L_of(cbc), L_of(cca), Fraction(1))
        # also unary caps
        bound = Fraction(1, 24) / (L ** 4)
        rooted = Fraction(1, 80) / (L ** 4)
        holds = (t + u) >= bound
        rooted_holds = (t + u) >= rooted
    return {
        "n": n,
        "red_triples": red,
        "blue_triples": blue,
        "t": frac_str(t),
        "u": frac_str(u),
        "t_plus_u": frac_str(t + u),
        "pair_density_ab": frac_str(dab),
        "pair_density_bc": frac_str(dbc),
        "pair_density_ca": frac_str(dca),
        "L": None if L is None else frac_str(L),
        "bound_1_over_24_L4": None if bound is None else frac_str(bound),
        "triangle_bound_holds": holds,
        "rooted_bound_holds": rooted_holds,
    }


def four_cycle_panel(n: int, kind: str) -> dict:
    """Four role banks. Measure C4 density, proper faces, and the flipped 4-cycle."""
    g = Graph(4 * n)

    def add_between(p, q, rule):
        for i in range(n):
            for j in range(n):
                if rule(i, j):
                    g.add_edge(p * n + i, q * n + j)

    if kind == "complete_c4_blowup":
        add_between(0, 1, lambda i, j: True)
        add_between(1, 2, lambda i, j: True)
        add_between(2, 3, lambda i, j: True)
        add_between(3, 0, lambda i, j: True)
        # no chords
    elif kind == "matching_c4":
        add_between(0, 1, lambda i, j: i == j)
        add_between(1, 2, lambda i, j: i == j)
        add_between(2, 3, lambda i, j: i == j)
        add_between(3, 0, lambda i, j: i == j)
    elif kind == "shift_c4":
        add_between(0, 1, lambda i, j: (i + j) % 2 == 0)
        add_between(1, 2, lambda i, j: (i + 2 * j) % 3 != 0)
        add_between(2, 3, lambda i, j: (2 * i + j) % 2 == 0)
        add_between(3, 0, lambda i, j: (i + j) % 3 != 1)
        add_between(0, 2, lambda i, j: (i * j) % 2 == 0)  # chord
        add_between(1, 3, lambda i, j: (i + 2 * j) % 2 == 1)
    elif kind == "affine_c4":
        # labels in Z_n; edge iff difference in a Sidon-like set {0,1}
        add_between(0, 1, lambda i, j: (j - i) % n in (0, 1))
        add_between(1, 2, lambda i, j: (j - i) % n in (0, 1))
        add_between(2, 3, lambda i, j: (j - i) % n in (0, 1))
        add_between(3, 0, lambda i, j: (j - i) % n in (0, 2))
    else:
        raise ValueError(kind)

    return measure_cycle(g, n, 4, kind)


def five_cycle_panel(n: int, kind: str) -> dict:
    g = Graph(5 * n)

    def add_between(p, q, rule):
        for i in range(n):
            for j in range(n):
                if rule(i, j):
                    g.add_edge(p * n + i, q * n + j)

    if kind == "complete_c5_blowup":
        for p in range(5):
            add_between(p, (p + 1) % 5, lambda i, j: True)
    elif kind == "matching_c5":
        for p in range(5):
            add_between(p, (p + 1) % 5, lambda i, j: i == j)
    elif kind == "affine_c5":
        for p in range(5):
            add_between(p, (p + 1) % 5, lambda i, j, p=p: (j - i) % n in (0, 1, p % 2))
    else:
        raise ValueError(kind)
    return measure_cycle(g, n, 5, kind)


def measure_cycle(g: Graph, n: int, r: int, kind: str) -> dict:
    roles = [range(n) for _ in range(r)]
    total = n ** r
    full = 0
    flipped = 0  # all cycle bits reversed
    pair_counts = {(i, (i + 1) % r): 0 for i in range(r)}
    pair_tuple_den = n * n
    # proper pair max atom under uniform full-cycle law
    from collections import Counter
    pair_atom = {e: Counter() for e in pair_counts}
    triple_ok = 0
    for labels in product(range(n), repeat=r):
        verts = [p * n + labels[p] for p in range(r)]
        bits = [g.has_edge(verts[i], verts[(i + 1) % r]) for i in range(r)]
        if all(bits):
            full += 1
            for i in range(r):
                pair_atom[(i, (i + 1) % r)][(labels[i], labels[(i + 1) % r])] += 1
        if not any(bits):
            flipped += 1
        if all(bits[:-1]):
            triple_ok += 1  # path of first r-1 edges, a proper face surrogate
    # pair_counts currently tallies r-tuples; convert to pair counts below
    t = Fraction(full, total)
    u = Fraction(flipped, total)
    pair_density = {}
    for p in range(r):
        q = (p + 1) % r
        edges = 0
        for i in range(n):
            for j in range(n):
                if g.has_edge(p * n + i, q * n + j):
                    edges += 1
        pair_density[f"{p}{q}"] = frac_str(Fraction(edges, pair_tuple_den))
    if full == 0:
        L = None
        flip_over_L = None
    else:
        Ls = []
        for e, ctr in pair_atom.items():
            mx = max(ctr.values())
            # f_pair = mx/full; mu mu = 1/n^2; L >= mx/full * n^2
            Ls.append(Fraction(mx, full) * n * n)
        L = max(Ls + [Fraction(1)])
        flip_over_L = u
    # coldness: product density of original motif
    return {
        "r": r,
        "n": n,
        "kind": kind,
        "full_cycle_count": full,
        "flipped_cycle_count": flipped,
        "t_full": frac_str(t),
        "u_flipped": frac_str(u),
        "pair_density": pair_density,
        "L_pair_from_full_law": None if L is None else frac_str(L),
        "original_cold_t_le_1_over_n": t <= Fraction(1, n),
        "flip_survives_positive": flipped > 0,
        "flip_density_vs_full": None if full == 0 else frac_str(Fraction(flipped, full) if full else 0),
        "path_face_count": triple_ok,
    }


def cactus_vs_noncactus() -> dict:
    """Triangle cactus (two triangles sharing a vertex) vs bowtie flip, and K4."""
    # Roles 0,1,2,3: triangles 0-1-2 and 0-2-3? That's a cactus sharing vertex 2? 
    # Two triangles sharing an edge is NOT a cactus.
    n = 4
    # Cactus: triangles (0,1,2) and (0,3,4) sharing vertex 0 — 5 roles
    # Non-cactus: K4 on 4 roles, or two triangles sharing an edge (diamond).
    results = {}
    # Diamond: roles A,B,C,D with edges AB,BC,CA, AD,DC, and maybe BD.
    g = Graph(4 * n)
    def complete(p, q):
        for i in range(n):
            for j in range(n):
                g.add_edge(p * n + i, q * n + j)
    for e in [(0, 1), (1, 2), (2, 0), (0, 3), (3, 2)]:
        complete(*e)
    # count diamond motifs (all 5 edges) and the all-flip
    total = n ** 4
    diamond = 0
    diamond_flip = 0
    k4 = 0
    for a, b, c, d in product(range(n), repeat=4):
        v = [a, n + b, 2 * n + c, 3 * n + d]
        e = {
            (0, 1): g.has_edge(v[0], v[1]),
            (1, 2): g.has_edge(v[1], v[2]),
            (2, 0): g.has_edge(v[2], v[0]),
            (0, 3): g.has_edge(v[0], v[3]),
            (3, 2): g.has_edge(v[3], v[2]),
            (1, 3): g.has_edge(v[1], v[3]),
        }
        if e[0, 1] and e[1, 2] and e[2, 0] and e[0, 3] and e[3, 2]:
            diamond += 1
        if (not e[0, 1]) and (not e[1, 2]) and (not e[2, 0]) and (not e[0, 3]) and (not e[3, 2]):
            diamond_flip += 1
        if all(e.values()):
            k4 += 1
    results["diamond_n4"] = {
        "diamond_count": diamond,
        "diamond_flip_count": diamond_flip,
        "k4_count": k4,
        "total": total,
        "diamond_density": frac_str(Fraction(diamond, total)),
        "flip_density": frac_str(Fraction(diamond_flip, total)),
    }
    # Cactus two triangles sharing a vertex: 5 roles, n=3
    n = 3
    g = Graph(5 * n)
    def complete5(p, q):
        for i in range(n):
            for j in range(n):
                g.add_edge(p * n + i, q * n + j)
    for e in [(0, 1), (1, 2), (2, 0), (0, 3), (3, 4), (4, 0)]:
        complete5(*e)
    total = n ** 5
    cactus = 0
    cactus_flip = 0
    for labs in product(range(n), repeat=5):
        v = [p * n + labs[p] for p in range(5)]
        bits = [
            g.has_edge(v[0], v[1]),
            g.has_edge(v[1], v[2]),
            g.has_edge(v[2], v[0]),
            g.has_edge(v[0], v[3]),
            g.has_edge(v[3], v[4]),
            g.has_edge(v[4], v[0]),
        ]
        if all(bits):
            cactus += 1
        if not any(bits):
            cactus_flip += 1
    results["cactus_two_triangles_n3"] = {
        "cactus_count": cactus,
        "cactus_flip_count": cactus_flip,
        "total": total,
        "density": frac_str(Fraction(cactus, total)),
        "flip_density": frac_str(Fraction(cactus_flip, total)),
    }
    return results


def geometric_kr_obstruction(r: int, d: int, M0: int) -> dict:
    """R67 §4: proper-face promotion fails for K_r in a K_{r+1}-free host.

    Small exact instance: d=1 or 2, small M0. Count proper-face injectivity
    and full K_r density after distance pigeonhole is skipped; we measure the
    raw affine construction.
    """
    # y_i in [M0]^d, x_i = (r-1) y_i for i<r, x_r = sum y_i
    coords = list(product(range(M0), repeat=d))
    # For exact census, |coords|^r may explode. Cap.
    if len(coords) ** r > 200000:
        return {"skipped": True, "reason": "grid too large", "r": r, "d": d, "M0": M0}
    # Build labels
    # Count tuples where all r-1 projections determine the missing coordinate
    from collections import defaultdict
    full = 0
    face_buckets = [defaultdict(int) for _ in range(r)]
    for ys in product(coords, repeat=r - 1):
        xs = [tuple((r - 1) * c for c in y) for y in ys]
        last = tuple(sum(y[k] for y in ys) for k in range(d))
        xs.append(last)
        full += 1
        for omit in range(r):
            key = tuple(xs[i] for i in range(r) if i != omit)
            face_buckets[omit][key] += 1
    max_face = [max(b.values()) if b else 0 for b in face_buckets]
    # role stock sizes
    # x_i for i<r live in {(r-1)*0 .. (r-1)*(M0-1)}^d size M0^d
    # last lives in [0, (r-1)(M0-1)]^d size ((r-1)(M0-1)+1)^d
    stock = [M0 ** d] * (r - 1) + [((r - 1) * (M0 - 1) + 1) ** d]
    product_stocks = 1
    for s in stock:
        product_stocks *= s
    return {
        "r": r,
        "d": d,
        "M0": M0,
        "weak_law_support": full,
        "role_stock_sizes": stock,
        "product_of_stocks": product_stocks,
        "full_density_vs_product": frac_str(Fraction(full, product_stocks)),
        "max_preimage_on_omit_face": max_face,
        "every_proper_r_minus_1_face_injective": all(m == 1 for m in max_face),
        "note": (
            "Injective proper faces give polynomial L in the R67 writeup after distance "
            "pigeonhole; full K_r density is 1/product. This is a reduced-hypothesis "
            "obstruction to proper-face ⇒ full density, not an EH counterexample: "
            "the host is r-partite with large independent parts."
        ),
    }


def exhaustive_c4_small() -> dict:
    """All 4-partite graphs with parts of size 2: 4*4=16 possible cross edges per pair of parts,
    4 consecutive pairs ⇒ 16 bits if only cycle edges, 2^16=65536. Include chords: 6 pairs * 4 = 24 bits,
    2^24 too big. Cycle edges only: exhaustive 2^16.
    """
    n = 2
    r = 4
    best_flip_when_full_cold = None
    checked = 0
    full_positive = 0
    flip_positive = 0
    both = 0
    # edges between part p and p+1: 4 bits each, 16 bits
    examples_flip_fail = []
    cold_full_and_flip_zero = 0
    cold_full_and_flip_positive = 0
    for bits in range(1 << 16):
        g = Graph(8)
        k = 0
        for p in range(4):
            q = (p + 1) % 4
            for i in range(2):
                for j in range(2):
                    if (bits >> k) & 1:
                        g.add_edge(p * 2 + i, q * 2 + j)
                    k += 1
        rec = measure_cycle(g, 2, 4, f"bits{bits}")
        checked += 1
        if rec["full_cycle_count"]:
            full_positive += 1
        if rec["flipped_cycle_count"]:
            flip_positive += 1
        if rec["full_cycle_count"] and rec["flipped_cycle_count"]:
            both += 1
        # cold original on this panel: t ≤ 1/4
        cold = rec["full_cycle_count"] > 0 and Fraction(rec["full_cycle_count"], 16) <= Fraction(1, 4)
        if cold and rec["flipped_cycle_count"] == 0:
            cold_full_and_flip_zero += 1
        if cold and rec["flipped_cycle_count"] > 0:
            cold_full_and_flip_positive += 1
        if rec["full_cycle_count"] > 0 and rec["flipped_cycle_count"] == 0:
            examples_flip_fail.append(
                {
                    "bits": bits,
                    "full": rec["full_cycle_count"],
                    "L": rec["L_pair_from_full_law"],
                    "t": rec["t_full"],
                }
            )
    # Keep only a few minimal examples: smallest full count
    examples_flip_fail.sort(key=lambda e: (e["full"], e["bits"]))
    return {
        "checked_cycle_edge_graphs": checked,
        "full_positive": full_positive,
        "flip_positive": flip_positive,
        "both_positive": both,
        "full_positive_flip_zero": len(examples_flip_fail),
        "cold_t_le_1_4_and_flip_zero": cold_full_and_flip_zero,
        "cold_t_le_1_4_and_flip_positive": cold_full_and_flip_positive,
        "minimal_flip_fail_examples": examples_flip_fail[:8],
        "note": (
            "A graph with a full 4-cycle law and zero flipped 4-cycles is an obstruction "
            "to automatic cycle-bit reversal, not to EH. Global coldness of the original "
            "motif is the extra R66/R67 hypothesis; these finite graphs are not hard owners."
        ),
    }


def triangle_bound_census() -> list[dict]:
    rows = []
    for n in (3, 4, 5):
        for num, den in [(1, 2), (1, 3), (2, 3), (1, 1)]:
            rec = bipartite_panel_triangle(n, num, den)
            rec["rule"] = f"{num}/{den}"
            rows.append(rec)
    return rows


def main() -> None:
    payload = {
        "triangle_panels": triangle_bound_census(),
        "c4_panels": [
            four_cycle_panel(n, kind)
            for n in (3, 4, 5)
            for kind in ("complete_c4_blowup", "matching_c4", "shift_c4", "affine_c4")
        ],
        "c5_panels": [
            five_cycle_panel(n, kind)
            for n in (3, 4)
            for kind in ("complete_c5_blowup", "matching_c5", "affine_c5")
        ],
        "cactus_vs_noncactus": cactus_vs_noncactus(),
        "geometric_kr": [
            geometric_kr_obstruction(3, 1, 3),
            geometric_kr_obstruction(3, 2, 2),
            geometric_kr_obstruction(4, 1, 3),
            geometric_kr_obstruction(4, 2, 2),
        ],
        "exhaustive_c4_parts2": exhaustive_c4_small(),
        "discipline": (
            "Failure of a cycle flip on a finite panel obstructs the intermediate "
            "strengthening 'proper faces + cold original ⇒ flipped cycle', not EH. "
            "Triangle L^{-4} is a proven R67 bound; the census checks the inequality "
            "on explicit panels."
        ),
    }
    path = write_json("03_dot2_r67.json", payload)
    tri_fail = [r for r in payload["triangle_panels"] if r["triangle_bound_holds"] is False]
    print("wrote", path)
    print("triangle bound failures", len(tri_fail))
    print("c4 exhaustive flip-zero with full>0", payload["exhaustive_c4_parts2"]["full_positive_flip_zero"])
    print("geometric r=4 d=1 injective", payload["geometric_kr"][2].get("every_proper_r_minus_1_face_injective"))


if __name__ == "__main__":
    main()
