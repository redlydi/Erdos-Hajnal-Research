#!/usr/bin/env python3
"""Self-test exact LP, maxflow, graph invariants, and original prices."""
from __future__ import annotations

import sys
from fractions import Fraction
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.exact_lp import maxflow, native_maxflow, solve_max
from lib.graphs import (
    clique_number,
    cycle_graph,
    complete_graph,
    empty_graph,
    independence_number,
    k222,
    k6_minus_two_edges,
    p3_matching_array,
    paley,
    contains_induced,
)
from lib.io import write_json
from lib.optimizer import optimize_original, radius_y, uniform_prior


def main() -> None:
    checks = []

    r = solve_max(
        [1, 1],
        [[1, 1], [1, 0], [0, 1]],
        [1, Fraction(1, 2), Fraction(7, 10)],
    )
    assert r.status == "optimal" and r.value == 1
    checks.append({"lp_basic": str(r.value), "x": [str(v) for v in r.x]})

    val, fl = maxflow(4, [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)], 0, 3)
    assert val == 5
    checks.append({"maxflow_classic": str(val)})

    rows = [Fraction(1, 2), Fraction(1, 2)]
    cols = [Fraction(1, 2), Fraction(1, 2)]
    allowed = [[True, False], [False, True]]
    caps = [[Fraction(1, 4), 0], [0, Fraction(1, 4)]]
    nv, mat = native_maxflow(rows, cols, allowed, caps)
    assert nv == Fraction(1, 2)
    checks.append({"native_matching_flow": str(nv)})

    c5 = cycle_graph(5)
    assert independence_number(c5) == 2 and clique_number(c5) == 2
    assert independence_number(complete_graph(5)) == 1
    assert independence_number(empty_graph(6)) == 6
    assert independence_number(k6_minus_two_edges()) == 2
    assert clique_number(k6_minus_two_edges()) == 4
    assert contains_induced(k222(), cycle_graph(4))
    assert not contains_induced(k222(), cycle_graph(5))
    assert contains_induced(paley(13), cycle_graph(5))
    a, w, p = independence_number(p3_matching_array(4)), clique_number(p3_matching_array(4)), None
    assert a == 8 and w == 2
    checks.append({"graph_invariants": "pass"})

    mu = uniform_prior(5)
    y = radius_y(c5, mu)
    assert y == Fraction(2, 5)
    rec = optimize_original(c5, mu, 0.05, 0.05)
    assert rec["feasible"]
    assert abs(rec["u"][0] - 0.5) < 1e-9
    checks.append({"c5_original_prices": rec["u"][0], "c5_score": rec["score"], "y": str(y)})

    payload = {"status": "PASS", "checks": checks}
    path = write_json("00_self_test.json", payload)
    print("PASS", path)


if __name__ == "__main__":
    main()
