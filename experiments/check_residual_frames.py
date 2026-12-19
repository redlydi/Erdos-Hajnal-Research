"""Finite audits for residual frames. Run without python -O."""
from itertools import permutations, combinations, product


def adjacency(n, mask):
    a = [0]*n
    for bit, (i, j) in enumerate(combinations(range(n), 2)):
        if mask >> bit & 1:
            a[i] |= 1 << j
            a[j] |= 1 << i
    return a


def subsets(m):
    t = m
    while True:
        yield t
        if not t:
            return
        t = (t-1) & m


def sign(a, i, j):
    return (a[i] >> j) & 1


def induced(a, v):
    return sum(sign(a, x, y) << i
               for i, (x, y) in enumerate(combinations(v, 2)))


def audit():
    # The root is fixed at 0 by relabelling. B may contain the root.
    # All labelled H on 4 vertices with root 0. Both orientations are
    # already included by complementing all the masks.
    n = 5
    count = nonzero = stages = 0
    for g in range(1 << 10):
        a = adjacency(n, g)
        seen = {induced(a, p) for p in permutations(range(n), 4)}
        for b in (31, 30, 15, 14):
            vertices = [v for v in range(1, n) if b >> v & 1]
            copies = {}
            for p in permutations(vertices, 3):
                copies.setdefault(induced(a, p), []).append(p)
            for h in range(64):
                if h in seen:
                    continue
                target = adjacency(4, h)
                neg = [j for j in range(3) if not sign(target, 0, j+1)]
                if not neg:
                    continue
                f = induced(target, (1, 2, 3))
                tuples = copies.get(f, [])
                for e in subsets(b & a[0]):
                    for order in permutations(neg):
                        switched = set()
                        def allowed(i, v):
                            return not sign(a, 0, v) if i in switched else e >> v & 1
                        def total():
                            return sum(all(allowed(i, v) for i, v in enumerate(p))
                                       for p in tuples)
                        initial = total()
                        old = initial
                        sums = [0, 0]
                        for step, j in enumerate(order):
                            rest = [k for k in range(3) if k != j]
                            before = after = 0
                            for pair in permutations(vertices, 2):
                                if not all(allowed(k, v) for k, v in zip(rest, pair)):
                                    continue
                                if sign(a, *pair) != sign(target, rest[0]+1, rest[1]+1):
                                    continue
                                y = [v for v in vertices if v not in pair
                                     and all(sign(a, v, w) == sign(target, j+1, k+1)
                                             for k, w in zip(rest, pair))]
                                m = sum(e >> v & 1 for v in y)
                                d = sum(1-sign(a, 0, v) for v in y)
                                before += m
                                after += d
                                for i, r in enumerate((2, 3)):
                                    if r*d <= m:
                                        sums[i] += m * r**step
                            switched.add(j)
                            assert before == old and after == total()
                            old = after
                            stages += 1
                        assert old == 0 and min(sums) >= initial
                        count += 1
                        nonzero += int(initial != 0)
    print("residual tests", count, "positive initial counts", nonzero, "steps", stages)


def cylinders():
    # Every mixed role localizes its extension set in a clean lex product.
    checked = 0
    words = list(product(range(3), repeat=2))
    for template in range(8):
        a = adjacency(3, template)
        graph = [sum(1 << j for j, v in enumerate(words) if u[0] != v[0]
                     and sign(a, u[0], v[0])) for u in words]
        for i, u in enumerate(words):
            for j, v in enumerate(words):
                if u[0] == v[0] and sign(a, u[1], v[1]):
                    graph[i] |= 1 << j
        for u, v in permutations(range(9), 2):
            if words[u][0] == words[v][0]:
                for flip in range(1 << 9):
                    # A flip at either anchor is charged to its error row.
                    for w in range(9):
                        if words[w][0] == words[u][0]:
                            continue
                        if (sign(graph,u,w) ^ (flip >> w & 1)) != sign(graph,v,w):
                            assert flip >> w & 1
                        checked += 1
    print("outside-cylinder tests", checked)


if __name__ == "__main__":
    assert __debug__
    cylinders()
    audit()
