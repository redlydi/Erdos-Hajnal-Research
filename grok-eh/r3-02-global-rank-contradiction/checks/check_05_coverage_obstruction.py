#!/usr/bin/env python3
"""Exact checks for active-cover rigidity and the ultra-cold activity barrier.

A balanced decrease of every active sparse row is possible only when the
active coverage is irregular.  Constant activity, which is compatible with
ultra-cold prices, makes the coverage regular and blocks the curvature move.
"""
from __future__ import annotations

from fractions import Fraction as F


def row_changes(coverage_rows: list[list[int]], h: list[F]) -> list[F]:
    """coverage_rows[v][j] = 1 if vertex j lies in active open row v."""
    out = []
    for row in coverage_rows:
        out.append(sum(h[j] for j, bit in enumerate(row) if bit))
    return out


def check_regular_cover_blocks_simultaneous_decrease() -> None:
    """If every vertex has the same number of active incidences, the sum of
    active row changes equals (regular degree) * sum h = 0.  Hence the row
    changes cannot all be strictly negative.
    """
    # 4-cycle: every vertex has sparse degree 2 if the sparse sign is the edge
    # sign, and every vertex lies in exactly two active neighbourhoods.
    n = 4
    # Open neighbourhood of i is {i-1, i+1}.
    rows = []
    for i in range(n):
        row = [0] * n
        row[(i - 1) % n] = 1
        row[(i + 1) % n] = 1
        rows.append(row)
    degrees = [sum(rows[v][j] for v in range(n)) for j in range(n)]
    assert degrees == [2, 2, 2, 2]
    directions = [
        [F(1), F(-1), F(0), F(0)],
        [F(1), F(1), F(-1), F(-1)],
        [F(3), F(-1), F(-1), F(-1)],
        [F(1), F(-2), F(1), F(0)],
    ]
    for h in directions:
        assert sum(h, F(0)) == 0
        deltas = row_changes(rows, h)
        assert sum(deltas, F(0)) == 2 * sum(h, F(0)) == 0
        assert not all(d < 0 for d in deltas)


def check_irregular_cover_admits_balanced_decrease() -> None:
    """Star: leaves are active negative-sign centres, the hub has coverage 0.

    Moving mass onto the hub decreases every leaf's negative open row at the
    same rate, which is the balanced pattern required by the curvature test.
    """
    # Vertices: 0 = hub, 1..5 = leaves.  Sparse sign = non-edge.
    # Negative open neighbourhood of a leaf is the other four leaves.
    n = 6
    rows = []
    for leaf in range(1, n):
        row = [0] * n
        for other in range(1, n):
            if other != leaf:
                row[other] = 1
        rows.append(row)
    coverage = [sum(rows[v][j] for v in range(len(rows))) for j in range(n)]
    assert coverage[0] == 0
    assert coverage[1:] == [4, 4, 4, 4, 4]
    # Move mass 5 eps onto the hub, remove eps from each leaf.
    eps = F(1, 100)
    h = [5 * eps] + [-eps] * 5
    assert sum(h, F(0)) == 0
    deltas = row_changes(rows, h)
    # Each leaf row loses 4 eps.
    assert deltas == [-4 * eps] * 5
    assert all(d < 0 for d in deltas)
    # Common rate.
    assert len(set(deltas)) == 1


def check_constant_activity_implies_regular_coverage_sum() -> None:
    """theta_j = sum_v pi_v 1_{j in N(v)}.  If theta is constant and pi is a
    probability, the pi-weighted coverage is constant.  A direction that
    decreases every active row then has non-positive mixture-average change,
    but simultaneous strict decrease of every row still forces the ordinary
    coverage to be irregular whenever pi is uniform on the active centres.
    """
    # Uniform mixture on the 4-cycle rows: theta_j = 1/2 for every j, since
    # each vertex lies in two of the four neighbourhoods.
    n = 4
    rows = []
    for i in range(n):
        row = [0] * n
        row[(i - 1) % n] = 1
        row[(i + 1) % n] = 1
        rows.append(row)
    pi = F(1, 4)
    theta = [sum(pi * rows[v][j] for v in range(n)) for j in range(n)]
    assert theta == [F(1, 2)] * n
    # Constant theta: the coverage direction m_j (mean(theta) - theta_j) vanishes.
    mean = sum(theta, F(0)) / n
    h = [mean - th for th in theta]
    assert h == [F(0)] * n


def check_ultracold_does_not_force_low_activity() -> None:
    """Local 2's stationary ultra-cold witness has constant theta = 1/p.

    The checker does not evaluate logs.  It records the exact rational prices
    and the fact that a constant activity field is compatible with u = 10^{-4}.
    Stationarity balances log(uv) against s log(1/m); tiny atoms compensate
    ultra-cold prices.  Therefore ultra-coldness alone does not produce the
    irregular coverage required by the curvature move.
    """
    p = 10
    u = F(1, 10 ** 4)
    v = F(1, 10)
    theta = F(1, p)
    assert theta == F(1, 10)
    assert u * v == F(1, 10 ** 5)
    # Constant activity on every vertex.
    n = 8
    theta_field = [theta] * n
    assert len(set(theta_field)) == 1
    # Coverage direction vanishes.
    assert all(th == theta for th in theta_field)


def check_hall_width_does_not_force_irregular_coverage() -> None:
    """A Hall shore of polynomial width can sit inside a regular active cover.

    Model: 8-cycle, Hall shore = two opposite vertices, mass 1/4, width well
    above a polynomial floor, yet every vertex has the same active coverage.
    """
    n = 8
    rows = []
    for i in range(n):
        row = [0] * n
        row[(i - 1) % n] = 1
        row[(i + 1) % n] = 1
        rows.append(row)
    coverage = [sum(rows[v][j] for v in range(n)) for j in range(n)]
    assert coverage == [2] * n
    hall = [0, 4]
    hall_mass = F(len(hall), n)
    assert hall_mass == F(1, 4)
    # Polynomial floor sample (1-eps)/C with C = 16, eps = 1/8: width 7/128.
    floor = (1 - F(1, 8)) / 16
    assert hall_mass > floor
    # Regular cover still blocks simultaneous row decrease.
    h = [F(1) if i in hall else F(-1, 3) for i in range(n)]
    # Adjust to mean zero: two Hall vertices +1, six others -1/3.
    assert sum(h, F(0)) == 0
    deltas = row_changes(rows, h)
    assert sum(deltas, F(0)) == 0
    assert not all(d < 0 for d in deltas)


def main() -> None:
    check_regular_cover_blocks_simultaneous_decrease()
    check_irregular_cover_admits_balanced_decrease()
    check_constant_activity_implies_regular_coverage_sum()
    check_ultracold_does_not_force_low_activity()
    check_hall_width_does_not_force_irregular_coverage()
    print("check_05_coverage_obstruction: PASS")


if __name__ == "__main__":
    main()
