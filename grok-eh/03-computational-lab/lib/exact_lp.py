"""Exact rational linear programming and max-flow.

Two-phase primal simplex with Bland's rule, Fraction arithmetic throughout.
Suitable for the small packing / covering LPs that appear in the open gates.
"""
from __future__ import annotations

from fractions import Fraction
from typing import Sequence

from .exact import F


class LPResult:
    def __init__(self, status: str, value: Fraction | None, x: list[Fraction] | None):
        self.status = status
        self.value = value
        self.x = x

    def as_dict(self) -> dict:
        return {
            "status": self.status,
            "value": None if self.value is None else str(self.value),
            "x": None if self.x is None else [str(v) for v in self.x],
        }


def _pivot(tableau: list[list[Fraction]], basis: list[int], row: int, col: int) -> None:
    piv = tableau[row][col]
    tableau[row] = [v / piv for v in tableau[row]]
    for i, r in enumerate(tableau):
        if i == row:
            continue
        factor = r[col]
        if factor:
            tableau[i] = [a - factor * b for a, b in zip(r, tableau[row])]
    basis[row] = col


def _simplex_iterate(
    tableau: list[list[Fraction]], basis: list[int], n_vars: int
) -> str:
    m = len(basis)
    width = len(tableau[0])
    while True:
        # Bland: smallest index entering variable with negative reduced cost
        enter = None
        for j in range(width - 1):
            if tableau[-1][j] < 0:
                enter = j
                break
        if enter is None:
            return "optimal"
        # Bland leaving: smallest ratio, then smallest basis index
        leave = None
        best_ratio = None
        for i in range(m):
            a = tableau[i][enter]
            if a > 0:
                ratio = tableau[i][-1] / a
                if (
                    best_ratio is None
                    or ratio < best_ratio
                    or (ratio == best_ratio and basis[i] < basis[leave])
                ):
                    best_ratio = ratio
                    leave = i
        if leave is None:
            return "unbounded"
        _pivot(tableau, basis, leave, enter)


def solve_max(
    c: Sequence[Fraction | int],
    A: Sequence[Sequence[Fraction | int]],
    b: Sequence[Fraction | int],
) -> LPResult:
    """Maximize c·x subject to A x <= b, x >= 0. Exact Fraction simplex."""
    n = len(c)
    m = len(b)
    cF = [F(v) for v in c]
    AF = [[F(v) for v in row] for row in A]
    bF = [F(v) for v in b]
    if any(len(row) != n for row in AF):
        raise ValueError("A width mismatch")

    # Convert to standard form with slacks. If some b_i < 0, use artificials.
    # Variables: x[0..n), slack[0..m), artificial[for negative b]
    neg_rows = [i for i in range(m) if bF[i] < 0]
    n_slack = m
    n_art = len(neg_rows)
    n_total = n + n_slack + n_art

    # Build equality system after multiplying negative rows by -1.
    # For row i: if b>=0:  A_i x + s_i = b
    #            if b<0:  -A_i x - s_i + art = -b
    tableau: list[list[Fraction]] = []
    basis: list[int] = []
    art_index = {row: n + n_slack + k for k, row in enumerate(neg_rows)}

    for i in range(m):
        row = [Fraction(0)] * (n_total + 1)
        if bF[i] >= 0:
            for j in range(n):
                row[j] = AF[i][j]
            row[n + i] = Fraction(1)
            row[-1] = bF[i]
            basis.append(n + i)
        else:
            for j in range(n):
                row[j] = -AF[i][j]
            row[n + i] = Fraction(-1)
            row[art_index[i]] = Fraction(1)
            row[-1] = -bF[i]
            basis.append(art_index[i])
        tableau.append(row)

    # Phase I: minimize sum of artificials = maximize -sum art
    if n_art:
        obj = [Fraction(0)] * (n_total + 1)
        for k in range(n_art):
            obj[n + n_slack + k] = Fraction(1)  # maximize -sum art later via sign
        # We'll maximize -sum art, so reduced costs of art start at +1, then
        # subtract rows so basic art columns have 0 reduced cost.
        obj = [Fraction(0)] * (n_total + 1)
        for k in range(n_art):
            obj[n + n_slack + k] = Fraction(-1)  # coeff in maximize -sum
        # make obj consistent with basis
        for i, bv in enumerate(basis):
            if obj[bv]:
                factor = obj[bv]
                obj = [a - factor * t for a, t in zip(obj, tableau[i])]
        tableau.append(obj)
        status = _simplex_iterate(tableau, basis, n_total)
        phase1 = -tableau[-1][-1]  # sum of arts = - objective if we maximized -sum
        # objective value stored as tableau[-1][-1] = current max of -sum art
        if status != "optimal" or tableau[-1][-1] < 0:
            return LPResult("infeasible", None, None)
        # If any artificial remains positive, infeasible
        for i, bv in enumerate(basis):
            if bv >= n + n_slack and tableau[i][-1] != 0:
                return LPResult("infeasible", None, None)
        tableau.pop()
        # Drive remaining artificials out of basis if possible
        for i, bv in enumerate(basis):
            if bv >= n + n_slack:
                # find a non-artificial column with nonzero entry
                swapped = False
                for j in range(n + n_slack):
                    if tableau[i][j] != 0:
                        _pivot(tableau, basis, i, j)
                        swapped = True
                        break
                if not swapped:
                    # redundant row
                    pass

    # Phase II
    obj = [Fraction(0)] * (n_total + 1)
    for j in range(n):
        obj[j] = -cF[j]  # maximize c·x <=> tableau reduced costs -c
    for i, bv in enumerate(basis):
        if obj[bv]:
            factor = obj[bv]
            obj = [a - factor * t for a, t in zip(obj, tableau[i])]
    tableau.append(obj)
    status = _simplex_iterate(tableau, basis, n_total)
    if status == "unbounded":
        return LPResult("unbounded", None, None)
    x = [Fraction(0)] * n
    for i, bv in enumerate(basis):
        if bv < n:
            x[bv] = tableau[i][-1]
    value = sum((cF[j] * x[j] for j in range(n)), Fraction(0))
    return LPResult("optimal", value, x)


def maxflow(
    n: int,
    edges: Sequence[tuple[int, int, Fraction | int]],
    source: int,
    sink: int,
) -> tuple[Fraction, list[Fraction]]:
    """Edmonds–Karp max-flow with Fraction capacities.

    Returns (value, flow_on_each_input_edge).
    """
    # residual adjacency
    cap: dict[tuple[int, int], Fraction] = {}
    adj: list[list[int]] = [[] for _ in range(n)]

    def add_res(u: int, v: int, c: Fraction) -> None:
        if (u, v) not in cap and (v, u) not in cap:
            adj[u].append(v)
            adj[v].append(u)
        elif (u, v) not in cap:
            adj[u].append(v)
        cap[(u, v)] = cap.get((u, v), Fraction(0)) + c
        cap.setdefault((v, u), Fraction(0))

    orig = []
    for u, v, c in edges:
        cf = F(c)
        if cf < 0:
            raise ValueError("negative capacity")
        orig.append((u, v, cf))
        add_res(u, v, cf)

    flow_val = Fraction(0)
    while True:
        parent = [-1] * n
        parent[source] = source
        q = [source]
        for u in q:
            for v in adj[u]:
                if parent[v] < 0 and cap.get((u, v), Fraction(0)) > 0:
                    parent[v] = u
                    q.append(v)
                    if v == sink:
                        break
            if parent[sink] >= 0:
                break
        if parent[sink] < 0:
            break
        # bottleneck
        v = sink
        bn = None
        while v != source:
            u = parent[v]
            c = cap[(u, v)]
            bn = c if bn is None else min(bn, c)
            v = u
        assert bn is not None and bn > 0
        v = sink
        while v != source:
            u = parent[v]
            cap[(u, v)] -= bn
            cap[(v, u)] = cap.get((v, u), Fraction(0)) + bn
            v = u
        flow_val += bn

    # Recover flow on original edges: original cap minus residual forward.
    # Because we may have parallel edges, recompute by sending original caps
    # against residual. Safer: reconstruct from residual vs initial.
    # We rebuild initial capacities.
    init: dict[tuple[int, int], Fraction] = {}
    for u, v, c in orig:
        init[(u, v)] = init.get((u, v), Fraction(0)) + c
    flows = []
    used: dict[tuple[int, int], Fraction] = {}
    for u, v, c in orig:
        residual_forward = cap.get((u, v), Fraction(0))
        total_init = init[(u, v)]
        total_flow = total_init - residual_forward
        already = used.get((u, v), Fraction(0))
        take = min(c, total_flow - already)
        if take < 0:
            take = Fraction(0)
        flows.append(take)
        used[(u, v)] = already + take
    return flow_val, flows


def native_maxflow(
    rows: Sequence[Fraction],
    cols: Sequence[Fraction],
    allowed: Sequence[Sequence[bool]],
    caps: Sequence[Sequence[Fraction]],
) -> tuple[Fraction, list[list[Fraction]]]:
    """Native two-bank maxflow: row sums <= rows, col sums <= cols, 0<=f<=cap on allowed arcs."""
    nL = len(rows)
    nR = len(cols)
    # nodes: source=0, left 1..nL, right nL+1..nL+nR, sink=nL+nR+1
    S = 0
    T = nL + nR + 1
    N = T + 1
    edges: list[tuple[int, int, Fraction]] = []
    for i, r in enumerate(rows):
        edges.append((S, 1 + i, F(r)))
    arc_index = []
    for i in range(nL):
        for j in range(nR):
            if allowed[i][j] and F(caps[i][j]) > 0:
                edges.append((1 + i, 1 + nL + j, F(caps[i][j])))
                arc_index.append((i, j, len(edges) - 1))
    for j, c in enumerate(cols):
        edges.append((1 + nL + j, T, F(c)))
    val, fl = maxflow(N, edges, S, T)
    mat = [[Fraction(0) for _ in range(nR)] for _ in range(nL)]
    for i, j, idx in arc_index:
        mat[i][j] = fl[idx]
    return val, mat
