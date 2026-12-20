"""Finite integer checks of Sections 2, 5 and 7. Python 3, no dependencies."""
from itertools import combinations, product
from math import prod


def check_frame(parts, edge):
    """Test every labelled target and every ordered pair of star supports."""
    h = len(parts)
    pairs = list(combinations(range(h), 2))
    m = len(pairs)
    size = prod(map(len, parts))
    counts = [0] * (1 << m)
    for row in product(*parts):
        bits = sum(1 << k for k, (i, j) in enumerate(pairs)
                   if edge(row[i], row[j]))
        counts[bits] += 1
    # Positive counts by the superset transform.
    positive = counts.copy()
    for k in range(m):
        for mask in range(1 << m):
            if mask & (1 << k) == 0:
                positive[mask] += positive[mask | (1 << k)]
    assert positive[0] == size
    excess = 0  # denominator 2*m*size
    for bit, (i, j) in enumerate(pairs):
        others = [v for v in range(h) if v not in (i, j)]
        total = [0] * (1 << (2 * len(others)))
        for anchors in product(*(parts[v] for v in others)):
            def domains(bank):
                return [[x for x in bank if all(
                    edge(x, y) for k, y in enumerate(anchors) if s >> k & 1)]
                        for s in range(1 << len(others))]
            left, right = domains(parts[i]), domains(parts[j])
            for k, (a, d) in enumerate(product(left, right)):
                hits = sum(edge(x, y) for x in a for y in d)
                total[k] += max(0, 2 * m * hits - len(a) * len(d))
        excess += max(total)
        for mask in range(1 << m):
            if not (mask >> bit & 1):
                assert (2 * m * positive[mask | (1 << bit)]
                        <= positive[mask] + max(total))
    for target, induced in enumerate(counts):
        assert 2 * m * induced >= m * positive[target] - excess
        assert 2 * m * induced >= m * counts[-1] - excess
    return counts, excess


def exhaustive(widths):
    start = 0
    parts = []
    for width in widths:
        parts.append(range(start, start + width))
        start += width
    cross = [(x, y) for a, b in combinations(parts, 2)
             for x in a for y in b]
    frame_count = 1 << len(cross)
    for mask in range(frame_count):
        edges = {pair for k, pair in enumerate(cross) if mask >> k & 1}
        check_frame(parts, lambda x, y: (min(x, y), max(x, y)) in edges)
    print(widths, "frames", frame_count, "frame/target tests",
          frame_count * (1 << (len(widths) * (len(widths) - 1) // 2)))


def induced_pentagons(vertices, edge):
    # A finite simple 2-regular graph on five vertices is a pentagon.
    return sum(all(sum(edge(x, y) for y in five if x != y) == 2 for x in five)
               for five in combinations(vertices, 5))


def adversarial():
    parts = [[(i, b) for b in range(2)] for i in range(3)]
    edge = lambda x, y: x[1] == y[1]
    counts, excess = check_frame(parts, edge)
    assert counts[5] == 0 and counts[-1] == 2 and excess >= 3 * counts[-1]
    for outer in (4, 5):
        parts = [[(i, b) for b in range(4)] for i in range(outer)]
        def lex(x, y):
            if x[0] == y[0]:
                return abs(x[1] - y[1]) == 1
            return outer == 5 or abs(x[0] - y[0]) == 1
        assert not induced_pentagons(sum(parts, []), lex)
        if outer == 5:
            counts, excess = check_frame(parts, lex)
            assert counts[-1] == 4**5 and excess >= 10 * counts[-1]
    print("Incompatible roles, P4[P4] and K5[P4] passed")


def equality_model():
    # Three distinct children. All colors for both other roles are present.
    q = 7  # greater than 2*binom(3,2)
    parts = [[(i, w) for w in product(range(q), repeat=2)] for i in range(3)]
    def edge(x, y):
        i, a = x
        j, b = y
        return a[j - (j > i)] == b[i - (i > j)]
    counts, excess = check_frame(parts, edge)
    assert excess == 0
    for mask, n in enumerate(counts):
        assert n == q**3 * (q - 1)**(3 - mask.bit_count())
    print("Equality model", sum(counts), "transversals, excess", excess)


if __name__ == "__main__":
    exhaustive((2, 2, 2))
    exhaustive((2, 2, 1, 1))
    adversarial()
    equality_model()
