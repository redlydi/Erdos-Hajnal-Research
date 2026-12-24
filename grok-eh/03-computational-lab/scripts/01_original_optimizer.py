#!/usr/bin/env python3
"""Exact original R35 optimizer census on small graphs.

Tests the ACTUAL original objective
    s H(ρ) + E_ρ log(u v) − ξ log y_T(ρ)
with log-optimal feasible prices, not a simplified surrogate.
"""
from __future__ import annotations

import math
import sys
from fractions import Fraction
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.graphs import (
    Graph,
    clique_number,
    cycle_graph,
    complete_bipartite,
    complete_graph,
    empty_graph,
    from_upper_triangle_bits,
    independence_number,
    labelled_graph_count,
    paley,
    p3_matching_array,
)
from lib.io import write_json
from lib.optimizer import (
    max_proper_support_score,
    optimize_original,
    radius_y,
    rank_product_floor_holds,
    uniform_prior,
)


def graph_record(g: Graph, s: float, xi: float) -> dict:
    mu = uniform_prior(g.n)
    y = radius_y(g, mu)
    p = float(1 / y)
    rec = optimize_original(g, mu, s, xi)
    a = independence_number(g)
    w = clique_number(g)
    return {
        "n": g.n,
        "edges": len(g.edges()),
        "alpha": a,
        "omega": w,
        "P": a * w,
        "y": str(y),
        "p": p,
        "score": rec["score"],
        "H": rec["H"],
        "Elog_uv": rec["Elog_uv"],
        "u_budget": rec["u_budget"],
        "v_budget": rec["v_budget"],
        "feasible": rec["feasible"],
    }


def census_labelled(n: int, s: float, xi: float) -> dict:
    total = labelled_graph_count(n)
    best = None
    worst = None
    positive = 0
    infeasible = 0
    scores = []
    for bits in range(total):
        g = from_upper_triangle_bits(n, bits)
        rec = graph_record(g, s, xi)
        scores.append(rec["score"])
        if not rec["feasible"]:
            infeasible += 1
        if rec["score"] > 0:
            positive += 1
        if best is None or rec["score"] > best["score"]:
            best = rec
            best["bits"] = bits
        if worst is None or rec["score"] < worst["score"]:
            worst = rec
            worst["bits"] = bits
    return {
        "n": n,
        "labelled_graphs": total,
        "s": s,
        "xi": xi,
        "positive_full_score": positive,
        "infeasible_price_repairs": infeasible,
        "max_score": best,
        "min_score": worst,
        "mean_score": sum(scores) / len(scores),
    }


def named_graphs(s: float, xi: float) -> list[dict]:
    items = {
        "C5": cycle_graph(5),
        "C6": cycle_graph(6),
        "K5": complete_graph(5),
        "E5": empty_graph(5),
        "K33": complete_bipartite(3, 3),
        "Paley5": paley(5),
        "Paley13": paley(13),
        "P3array_n4": p3_matching_array(4),
    }
    out = []
    for name, g in items.items():
        rec = graph_record(g, s, xi)
        rec["name"] = name
        if g.n <= 8:
            rec["proper_conditional"] = max_proper_support_score(g, uniform_prior(g.n), s, xi)
            mu = uniform_prior(g.n)
            opt = optimize_original(g, mu, s, xi)
            y = radius_y(g, mu)
            rec["rank_floor"] = rank_product_floor_holds(
                g, mu, opt["u"], opt["v"], s, xi, float(1 / y)
            )
        out.append(rec)
    return out


def parameter_scan_c5() -> list[dict]:
    g = cycle_graph(5)
    mu = uniform_prior(5)
    rows = []
    for s, xi in [
        (0.2, 0.2),
        (0.1, 0.1),
        (0.05, 0.05),
        (0.01, 0.05),
        (0.05, 0.01),
        (1 / math.log(5), 1 / math.sqrt(math.log(5))),
    ]:
        rec = optimize_original(g, mu, s, xi)
        rows.append({"s": s, "xi": xi, "score": rec["score"], "y": rec["y"]})
    return rows


def main() -> None:
    s, xi = 0.05, 0.05
    payload = {
        "objective": "s H(rho) + E log(u v) - xi log y_T(rho), natural log, original R35",
        "note": (
            "Positive full-graph score on a small graph is not a hard-owner certificate: "
            "the hard regime requires p→∞, s,ξ→0, proper-support scores ≤0 for ALL priors "
            "and prices, and the atom ceiling. This census measures the actual objective."
        ),
        "named": named_graphs(s, xi),
        "c5_parameter_scan": parameter_scan_c5(),
        "census_n3": census_labelled(3, s, xi),
        "census_n4": census_labelled(4, s, xi),
        "census_n5": census_labelled(5, s, xi),
    }
    path = write_json("01_original_optimizer.json", payload)
    print("wrote", path)
    print("n5 positive scores", payload["census_n5"]["positive_full_score"], "/", payload["census_n5"]["labelled_graphs"])
    print("n5 max", payload["census_n5"]["max_score"]["score"], "min", payload["census_n5"]["min_score"]["score"])


if __name__ == "__main__":
    main()
