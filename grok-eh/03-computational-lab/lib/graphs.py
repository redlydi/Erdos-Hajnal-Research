"""Finite simple graphs with exact induced-subgraph enumeration."""
from __future__ import annotations

from itertools import combinations, permutations
from typing import Iterable, Iterator, Sequence


class Graph:
    """Undirected simple graph on vertices 0..n-1. Adjacency as bitmasks."""

    __slots__ = ("n", "adj")

    def __init__(self, n: int, edges: Iterable[tuple[int, int]] | None = None):
        self.n = n
        self.adj = [0] * n
        if edges:
            for u, v in edges:
                self.add_edge(u, v)

    def add_edge(self, u: int, v: int) -> None:
        if u == v:
            raise ValueError("loops forbidden")
        self.adj[u] |= 1 << v
        self.adj[v] |= 1 << u

    def has_edge(self, u: int, v: int) -> bool:
        return bool((self.adj[u] >> v) & 1)

    def neighbors(self, v: int) -> int:
        return self.adj[v]

    def degree(self, v: int) -> int:
        return self.adj[v].bit_count()

    def complement(self) -> "Graph":
        g = Graph(self.n)
        full = (1 << self.n) - 1
        for i in range(self.n):
            g.adj[i] = full ^ (1 << i) ^ self.adj[i]
        return g

    def copy(self) -> "Graph":
        g = Graph(self.n)
        g.adj = self.adj[:]
        return g

    def edges(self) -> list[tuple[int, int]]:
        out = []
        for i in range(self.n):
            bits = self.adj[i] >> (i + 1)
            j = i + 1
            while bits:
                if bits & 1:
                    out.append((i, j))
                bits >>= 1
                j += 1
        return out

    def is_stable_mask(self, mask: int) -> bool:
        m = mask
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            if self.adj[v] & mask:
                return False
            m ^= lsb
        return True

    def is_clique_mask(self, mask: int) -> bool:
        m = mask
        k = mask.bit_count()
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            if (self.adj[v] & mask).bit_count() != k - 1:
                return False
            m ^= lsb
        return True

    def vertices_of(self, mask: int) -> list[int]:
        return [i for i in range(self.n) if (mask >> i) & 1]


def empty_graph(n: int) -> Graph:
    return Graph(n)


def complete_graph(n: int) -> Graph:
    g = Graph(n)
    for i, j in combinations(range(n), 2):
        g.add_edge(i, j)
    return g


def cycle_graph(n: int) -> Graph:
    g = Graph(n)
    for i in range(n):
        g.add_edge(i, (i + 1) % n)
    return g


def path_graph(n: int) -> Graph:
    g = Graph(n)
    for i in range(n - 1):
        g.add_edge(i, i + 1)
    return g


def complete_bipartite(a: int, b: int) -> Graph:
    g = Graph(a + b)
    for i in range(a):
        for j in range(b):
            g.add_edge(i, a + j)
    return g


def disjoint_union(graphs: Sequence[Graph]) -> Graph:
    n = sum(g.n for g in graphs)
    out = Graph(n)
    off = 0
    for g in graphs:
        for u, v in g.edges():
            out.add_edge(off + u, off + v)
        off += g.n
    return out


def join_graphs(g: Graph, h: Graph) -> Graph:
    out = disjoint_union([g, h])
    for i in range(g.n):
        for j in range(h.n):
            out.add_edge(i, g.n + j)
    return out


def blowup(g: Graph, sizes: Sequence[int]) -> Graph:
    if len(sizes) != g.n:
        raise ValueError("sizes must match |G|")
    offsets = [0]
    for s in sizes:
        offsets.append(offsets[-1] + s)
    out = Graph(offsets[-1])
    for i in range(g.n):
        for a in range(sizes[i]):
            for b in range(a + 1, sizes[i]):
                out.add_edge(offsets[i] + a, offsets[i] + b)
        for j in range(i + 1, g.n):
            if g.has_edge(i, j):
                for a in range(sizes[i]):
                    for b in range(sizes[j]):
                        out.add_edge(offsets[i] + a, offsets[j] + b)
    return out


def from_upper_triangle_bits(n: int, edge_bits: int) -> Graph:
    g = Graph(n)
    k = 0
    for i in range(n):
        for j in range(i + 1, n):
            if (edge_bits >> k) & 1:
                g.add_edge(i, j)
            k += 1
    return g


def labelled_graph_count(n: int) -> int:
    return 1 << (n * (n - 1) // 2)


def independence_number(g: Graph, mask: int | None = None) -> int:
    """Exact α by Bron–Kerbosch on independent sets."""
    if mask is None:
        mask = (1 << g.n) - 1
    best = 0

    def bk(r: int, p: int, x: int) -> None:
        nonlocal best
        if p == 0 and x == 0:
            best = max(best, r.bit_count())
            return
        if r.bit_count() + p.bit_count() <= best:
            return
        u = p | x
        pivot = (u & -u).bit_length() - 1
        # Independent-set BK: iterate P minus non-neighbors of pivot
        # = P ∩ (N(pivot) ∪ {pivot}).
        cand = p & (g.adj[pivot] | (1 << pivot))
        m = cand
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            bk(r | lsb, p & ~g.adj[v] & ~lsb, x & ~g.adj[v])
            p ^= lsb
            x |= lsb
            m = cand = cand & ~lsb
            # refresh cand against updated p
            cand = p & (g.adj[pivot] | (1 << pivot))
            m = cand

    bk(0, mask, 0)
    return best


def clique_number(g: Graph, mask: int | None = None) -> int:
    return independence_number(g.complement(), mask)


def all_stable_masks(g: Graph, mask: int | None = None) -> list[int]:
    if mask is None:
        mask = (1 << g.n) - 1
    verts = g.vertices_of(mask)
    n = len(verts)
    if n > 20:
        raise ValueError("all_stable_masks only for |T|<=20")
    out = [0]
    for r in range(1, n + 1):
        for comb in combinations(verts, r):
            m = 0
            for v in comb:
                m |= 1 << v
            if g.is_stable_mask(m):
                out.append(m)
    return out


def all_clique_masks(g: Graph, mask: int | None = None) -> list[int]:
    if mask is None:
        mask = (1 << g.n) - 1
    return all_stable_masks(g.complement(), mask)


def homogeneous_pair(g: Graph, mask: int | None = None) -> tuple[int, int, int]:
    a = independence_number(g, mask)
    w = clique_number(g, mask)
    return a, w, a * w


def contains_induced(g: Graph, h: Graph) -> bool:
    k = h.n
    if k > g.n:
        return False
    h_adj = h.adj
    for comb in combinations(range(g.n), k):
        for perm in permutations(comb):
            ok = True
            for i in range(k):
                for j in range(i + 1, k):
                    want = bool((h_adj[i] >> j) & 1)
                    got = g.has_edge(perm[i], perm[j])
                    if want != got:
                        ok = False
                        break
                if not ok:
                    break
            if ok:
                return True
    return False


def is_h_free(g: Graph, h: Graph) -> bool:
    return not contains_induced(g, h)


def p3_matching_array(n: int) -> Graph:
    """Astra R40 pattern (40.19): n disjoint P3s a_i—z_i—x_i, no a_i x_j edges.

    Vertices: A = 0..n-1, Z = n..2n-1, X = 2n..3n-1.
    """
    g = Graph(3 * n)
    for i in range(n):
        g.add_edge(i, n + i)
        g.add_edge(n + i, 2 * n + i)
    return g


def k222() -> Graph:
    g = Graph(6)
    parts = [(0, 1), (2, 3), (4, 5)]
    for i in range(3):
        for j in range(i + 1, 3):
            for a in parts[i]:
                for b in parts[j]:
                    g.add_edge(a, b)
    return g


def k6_minus_two_edges() -> Graph:
    g = complete_graph(6)
    g.adj[0] &= ~(1 << 1)
    g.adj[1] &= ~(1 << 0)
    g.adj[2] &= ~(1 << 3)
    g.adj[3] &= ~(1 << 2)
    return g


def paley(q: int) -> Graph:
    if q % 4 != 1:
        raise ValueError("Paley prime must be 1 mod 4")
    residues = {(i * i) % q for i in range(1, q)}
    g = Graph(q)
    for i in range(q):
        for j in range(i + 1, q):
            if (j - i) % q in residues:
                g.add_edge(i, j)
    return g
