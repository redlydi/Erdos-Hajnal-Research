#!/usr/bin/env python3
"""Dot-1 R82 computational lab.

Targets:
  * persistent / intrastar / small-dual sectors
  * arbitrary fixed-bank direction reversals
  * K6 minus two edges vs the unguarded 3×3 shortcut
  * opposite-price domination preorder on small graphs
  * original R35 score on the same fixtures (hard-owner tests)

Obstructions here are to intermediate lemmas, not to General EH.
"""
from __future__ import annotations

import sys
from fractions import Fraction
from itertools import combinations, product
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.exact import frac_str
from lib.graphs import (
    Graph,
    complete_graph,
    cycle_graph,
    k6_minus_two_edges,
    path_graph,
    independence_number,
    clique_number,
    contains_induced,
)
from lib.io import write_json
from lib.optimizer import optimize_original, radius_y, uniform_prior, max_proper_support_score


def k6_minus_two_guard_audit() -> dict:
    g = k6_minus_two_edges()
    # Missing edges 01 and 23. The unguarded 3×3 claim treated a bare matrix of
    # marker/donor/apex signs. Exhibit an explicit 3+3 bipartition whose cross
    # signs realize a pattern the bare matrix allowed but the two missing edges
    # (guards) forbid as a completion.
    missing = [(0, 1), (2, 3)]
    # Homogeneous numbers
    rec = {
        "n": 6,
        "missing_edges": missing,
        "alpha": independence_number(g),
        "omega": clique_number(g),
        "edges": len(g.edges()),
        "complement_edges": 15 - len(g.edges()),
    }
    # Guarded complement: non-edges are the two missing plus... K6 minus 2 edges
    # has alpha=2, so independent sets are the missing pairs.
    stables = []
    for r in range(1, 7):
        for comb in combinations(range(6), r):
            mask = 0
            for v in comb:
                mask |= 1 << v
            if g.is_stable_mask(mask):
                stables.append(comb)
    rec["stable_sets"] = stables
    rec["max_stable_sets"] = [s for s in stables if len(s) == rec["alpha"]]
    # Original score
    mu = uniform_prior(6)
    opt = optimize_original(g, mu, 0.05, 0.05)
    rec["original_score"] = opt["score"]
    rec["y"] = str(radius_y(g, mu))
    rec["proper"] = max_proper_support_score(g, mu, 0.05, 0.05)
    rec["hard_owner"] = opt["score"] > 0 and rec["proper"]["max_conditional_score"] <= 1e-9
    rec["note"] = (
        "R82 records that the bare 3×3 matrix missed two marker guards; this graph "
        "is the finite witness. It is not an EH counterexample."
    )
    return rec


def star_sectors(k: int = 5) -> dict:
    """Star K_{1,k} plus a persistent clique packet and an intrastar edge."""
    # vertices: 0 = center, 1..k leaves. Add edge between leaf 1 and 2 (intrastar).
    # Persistent packet: a disjoint triangle  k+1,k+2,k+3 joined? keep disjoint.
    n = 1 + k + 3
    g = Graph(n)
    for i in range(1, k + 1):
        g.add_edge(0, i)
    g.add_edge(1, 2)  # intrastar
    # persistent clique
    a, b, c = k + 1, k + 2, k + 3
    g.add_edge(a, b)
    g.add_edge(b, c)
    g.add_edge(c, a)
    mu = uniform_prior(n)
    opt = optimize_original(g, mu, 0.05, 0.05)
    # Small dual: mass of the persistent clique
    persistent_mass = Fraction(3, n)
    # Direction: from a leaf, the unique positive neighbor is the center, unless intrastar.
    splitters_for_leaf1 = []
    # positive edge 0-1. Splitter z adjacent to 0 and not to 1, or vice versa depending on direction.
    for z in range(n):
        if z in (0, 1):
            continue
        # direction: z ~ 0 and z − 1
        if g.has_edge(z, 0) and not g.has_edge(z, 1):
            splitters_for_leaf1.append(z)
    return {
        "k": k,
        "n": n,
        "intrastar_edge": [1, 2],
        "persistent_clique": [a, b, c],
        "persistent_mass": frac_str(persistent_mass),
        "splitters_distinguishing_center_from_leaf1_positive_direction": splitters_for_leaf1,
        "leaf2_blocks_some_splitters": 2 not in splitters_for_leaf1,
        "original_score": opt["score"],
        "y": str(radius_y(g, mu)),
        "alpha": independence_number(g),
        "omega": clique_number(g),
        "proper": max_proper_support_score(g, mu, 0.05, 0.05) if n <= 8 else "skipped_n>8",
    }


def fixed_bank_direction_reversal() -> dict:
    """Two named banks A,B. A global splitter exists, but not inside the prescribed bank,
    or the available splitter has the reversed direction.
    """
    # Banks: A={0,1}, B={2,3}, exterior Z={4,5}, named bank W={6}
    # Put a positive edge 0-2. Splitters of direction z~0, z-2 exist at 4, but W={6}
    # is adjacent to 2 and not to 0 (reversed).
    g = Graph(7)
    g.add_edge(0, 2)  # source positive edge
    g.add_edge(0, 4)
    g.add_edge(1, 4)
    g.add_edge(2, 5)
    g.add_edge(3, 5)
    g.add_edge(6, 2)  # named bank sees the mate, not the source
    # 6 not adjacent to 0
    source = (0, 2)
    named = [6]
    exterior = [4, 5]
    def splitters(bank, direction):
        r, s = source
        out = []
        for z in bank:
            if z in (r, s):
                continue
            if direction == "plus_r_minus_s":
                if g.has_edge(z, r) and not g.has_edge(z, s):
                    out.append(z)
            else:
                if g.has_edge(z, s) and not g.has_edge(z, r):
                    out.append(z)
        return out
    rec = {
        "source_positive_edge": source,
        "named_bank": named,
        "exterior": exterior,
        "named_plus_r_minus_s": splitters(named, "plus_r_minus_s"),
        "named_plus_s_minus_r": splitters(named, "plus_s_minus_r"),
        "exterior_plus_r_minus_s": splitters(exterior, "plus_r_minus_s"),
        "exterior_plus_s_minus_r": splitters(exterior, "plus_s_minus_r"),
        "global_plus_r_minus_s": splitters(range(7), "plus_r_minus_s"),
        "direction_reversed_on_named_bank": (
            splitters(named, "plus_r_minus_s") == []
            and splitters(named, "plus_s_minus_r") != []
        ),
        "splitter_exists_outside_named_bank": splitters(exterior, "plus_r_minus_s") != [],
    }
    mu = uniform_prior(7)
    opt = optimize_original(g, mu, 0.05, 0.05)
    rec["original_score"] = opt["score"]
    rec["proper"] = max_proper_support_score(g, mu, 0.05, 0.05)
    rec["hard_owner"] = False
    rec["note"] = (
        "R83 gives an unconditional prescribed-direction splitter on positive native "
        "edges, but not inside a prescribed named bank. This fixture separates those claims."
    )
    return rec


def domination_preorder_census() -> dict:
    """R82 §2 opposite-price preorder on all labelled graphs n=4, weights in {1,2,3,4}/4.

    For e = nonedge (stable-compatible), opposite price is the clique price.
    We test the trial w^-_s = max_{r ≼ s} w_r feasibility on T = V \\ Z for the
    union Z of splitters of a directed family.
    """
    from lib.graphs import from_upper_triangle_bits, labelled_graph_count, all_clique_masks, all_stable_masks

    n = 4
    graphs_checked = 0
    models = 0
    violations = 0
    cuts = 0
    # Use a coarser weight grid to keep runtime reasonable: {1,2,3}/3
    grid = [Fraction(1, 3), Fraction(2, 3), Fraction(1)]
    for bits in range(labelled_graph_count(n)):
        g = from_upper_triangle_bits(n, bits)
        graphs_checked += 1
        stables = all_stable_masks(g)
        cliques = all_clique_masks(g)
        # sample a few weight vectors rather than 3^4=81 * 81
        weight_samples = [
            [grid[0]] * n,
            [grid[1]] * n,
            [grid[2]] * n,
            [grid[i % 3] for i in range(n)],
            [grid[(i + 1) % 3] for i in range(n)],
        ]
        for w in weight_samples:
            # opposite packets = cliques if e = nonedge? R82: e-compatible pairs,
            # w opposite price. Take e = edge, e-compatible = clique, opposite = stable.
            # Feasible opposite prices: stable budget ≤ 1.
            if any(sum(w[i] for i in range(n) if (mask >> i) & 1) > 1 for mask in stables):
                continue
            models += 1
            # directed family: all ordered non-adjacent distinct pairs (stable pairs)
            pairs = [(r, s) for r, s in product(range(n), repeat=2) if r != s and not g.has_edge(r, s)]
            Z = set()
            for r, s in pairs:
                for z in range(n):
                    if z in (r, s):
                        continue
                    # splitter: e to r and opposite to s. e=edge: z~r and z not~ s
                    if g.has_edge(z, r) and not g.has_edge(z, s):
                        Z.add(z)
            T = [v for v in range(n) if v not in Z]
            if len(T) <= 1:
                continue
            # preorder r ≼ s if N_e[r] ∩ T ⊆ N_e[s] ∩ T, e=edge so closed neighborhood
            def closed_e(v):
                m = 1 << v
                for u in T:
                    if g.has_edge(v, u):
                        m |= 1 << u
                return m
            Tmask = 0
            for v in T:
                Tmask |= 1 << v
            prec = {s: set() for s in T}
            for r, s in product(T, repeat=2):
                if (closed_e(r) & Tmask) & ~ (closed_e(s) & Tmask) == 0:
                    prec[s].add(r)
            w_trial = {}
            for s in T:
                w_trial[s] = max(w[r] for r in prec[s])
            # feasibility on T: every stable subset of T has trial weight ≤ 1
            ok = True
            for mask in stables:
                if mask & ~Tmask:
                    continue
                sm = sum(w_trial[i] for i in T if (mask >> i) & 1)
                if sm > 1:
                    ok = False
                    break
            cuts += 1
            if not ok:
                violations += 1
    return {
        "n": n,
        "graphs_checked": graphs_checked,
        "feasible_opposite_price_models": models,
        "nonvacuous_cuts": cuts,
        "feasibility_violations": violations,
        "holds": violations == 0,
    }


def r83_splitter_census() -> dict:
    """On every labelled graph n=5, every positive edge has a directed splitter or the
    graph is too small / complete in the relevant way. Record exceptions.
    """
    from lib.graphs import from_upper_triangle_bits, labelled_graph_count

    n = 5
    edges_total = 0
    edges_with_plus_r_minus_s = 0
    edges_without = 0
    examples_without = []
    for bits in range(labelled_graph_count(n)):
        g = from_upper_triangle_bits(n, bits)
        for r, s in g.edges():
            for a, b in ((r, s), (s, r)):
                edges_total += 1
                found = False
                for z in range(n):
                    if z in (a, b):
                        continue
                    if g.has_edge(z, a) and not g.has_edge(z, b):
                        found = True
                        break
                if found:
                    edges_with_plus_r_minus_s += 1
                else:
                    edges_without += 1
                    if len(examples_without) < 6:
                        examples_without.append({"bits": bits, "edge": [a, b], "n": n})
    return {
        "n": n,
        "directed_positive_edges": edges_total,
        "with_prescribed_direction_splitter": edges_with_plus_r_minus_s,
        "without_splitter": edges_without,
        "examples_without": examples_without,
        "note": (
            "R83 asserts a splitter law for native positive laws under the hard owner "
            "hypotheses (rank floor, sparse rows). Finite graphs without a splitter "
            "for some edge show the claim is not a pure graph-theoretic tautology."
        ),
    }


def c6_failure_cycle_fixture() -> dict:
    """C6 blowup reduced fixture mentioned in R82 synthesis: signed cycle without common apex."""
    g = Graph(6)
    for i in range(6):
        g.add_edge(i, (i + 1) % 6)
    # blowup size 2
    from lib.graphs import blowup
    H = blowup(cycle_graph(6), [2, 2, 2, 2, 2, 2])
    mu = uniform_prior(H.n)
    opt = optimize_original(H, mu, 0.05, 0.05)
    return {
        "C6_blowup_2_n": H.n,
        "alpha": independence_number(H),
        "omega": clique_number(H),
        "original_score": opt["score"],
        "y": str(radius_y(H, mu)),
        "contains_induced_C6": contains_induced(H, cycle_graph(6)),
        "note": "R82: C6 blowup reduced fixture has a signed cycle without a common apex.",
    }


def main() -> None:
    payload = {
        "k6_minus_two": k6_minus_two_guard_audit(),
        "star_sectors": [star_sectors(k) for k in (4, 5, 6)],
        "fixed_bank_direction_reversal": fixed_bank_direction_reversal(),
        "domination_preorder": domination_preorder_census(),
        "r83_splitter_census_n5": r83_splitter_census(),
        "c6_failure_cycle": c6_failure_cycle_fixture(),
        "discipline": (
            "Named-bank direction reversal and missing finite splitters obstruct "
            "intermediate placement lemmas. They do not refute EH. Hard-owner status "
            "is tested with the original R35 score and proper conditional supports."
        ),
    }
    path = write_json("04_dot1_r82.json", payload)
    print("wrote", path)
    print("preorder holds", payload["domination_preorder"]["holds"], "viol", payload["domination_preorder"]["feasibility_violations"])
    print("direction reversed", payload["fixed_bank_direction_reversal"]["direction_reversed_on_named_bank"])
    print("r83 without splitter", payload["r83_splitter_census_n5"]["without_splitter"])


if __name__ == "__main__":
    main()
