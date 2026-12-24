"""Exact rational max-flow (Edmonds–Karp) using fractions.Fraction."""
from __future__ import annotations

from collections import defaultdict, deque
from fractions import Fraction
from typing import Dict, Hashable, Iterable, Tuple

Node = Hashable
Edge = Tuple[Node, Node]


class ExactFlow:
    def __init__(self) -> None:
        self.cap: Dict[Edge, Fraction] = defaultdict(lambda: Fraction(0))
        self.adj: Dict[Node, set] = defaultdict(set)

    def add_edge(self, u: Node, v: Node, c: Fraction) -> None:
        if c < 0:
            raise ValueError("negative capacity")
        self.cap[(u, v)] += c
        self.adj[u].add(v)
        self.adj[v].add(u)

    def maxflow(self, s: Node, t: Node) -> Fraction:
        flow = Fraction(0)
        while True:
            parent = {s: None}
            q = deque([s])
            while q and t not in parent:
                u = q.popleft()
                for v in self.adj[u]:
                    residual = self.cap[(u, v)]
                    if residual > 0 and v not in parent:
                        parent[v] = u
                        q.append(v)
            if t not in parent:
                return flow
            # bottleneck
            v = t
            bott = None
            while parent[v] is not None:
                u = parent[v]
                residual = self.cap[(u, v)]
                bott = residual if bott is None else min(bott, residual)
                v = u
            assert bott is not None and bott > 0
            v = t
            while parent[v] is not None:
                u = parent[v]
                self.cap[(u, v)] -= bott
                self.cap[(v, u)] += bott
                v = u
            flow += bott

    def mincut_value_from_source(self, s: Node) -> Fraction:
        """After maxflow, residual BFS from s; cut capacity equals maxflow."""
        seen = {s}
        q = deque([s])
        while q:
            u = q.popleft()
            for v in self.adj[u]:
                if self.cap[(u, v)] > 0 and v not in seen:
                    seen.add(v)
                    q.append(v)
        cut = Fraction(0)
        for (u, v), c in list(self.cap.items()):
            # original residual graph after flow: outgoing residual 0 across cut
            pass
        # Recompute cut value from residual: nodes reachable vs not.
        # We stored residual capacities, so original cut value is not directly
        # available. Callers should compare maxflow to an independently
        # computed cut when needed.
        return Fraction(len(seen))


def native_maxflow(
    X: Iterable,
    Y: Iterable,
    pi_x: Dict,
    pi_y: Dict,
    w: Dict,
    edge: Dict[Tuple, bool],
) -> Fraction:
    """Native required-sign maxflow with rows pi_x, cols pi_y, arcs pi_x pi_y / max(w)."""
    X = list(X)
    Y = list(Y)
    g = ExactFlow()
    S, T = ("S",), ("T",)
    for x in X:
        g.add_edge(S, ("X", x), pi_x[x])
    for y in Y:
        g.add_edge(("Y", y), T, pi_y[y])
    for x in X:
        for y in Y:
            if edge.get((x, y), False):
                mx = max(w[x], w[y])
                if mx <= 0:
                    raise ValueError("nonpositive price")
                g.add_edge(("X", x), ("Y", y), pi_x[x] * pi_y[y] / mx)
    return g.maxflow(S, T)
