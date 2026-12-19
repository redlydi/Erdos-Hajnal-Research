"""Finite checks for deletion-ranks-and-certified-cuts.md. Python 3, no -O."""
from itertools import combinations, permutations, product


def subsets(n, size):
    for entries in combinations(range(n), size):
        yield sum(1 << x for x in entries)


def ranks():
    # Test every P3 with its nonedge marked and its complement with edge marked.
    # Compute the shadow after each deletion, both by full copy enumeration
    # and by common neighbors. Test the actual union-of-deletions charge.
    n = 5
    pairs = list(combinations(range(n), 2))
    universe = (1 << n) - 1
    count = hits = gains = 0
    for code in range(1 << len(pairs)):
        g = [0] * n
        for bit, (i, j) in enumerate(pairs):
            if code >> bit & 1:
                g[i] |= 1 << j
                g[j] |= 1 << i
        independent = []
        shadows = []
        for d in range(1 << n):
            alive = [i for i in range(n) if not d >> i & 1]
            actual = {1 << a | 1 << b for a, b, c in permutations(alive, 3)
                      if not g[a] >> b & 1 and g[a] & g[b] & (1 << c)}
            fast = {1 << a | 1 << b for a, b in combinations(alive, 2)
                    if not g[a] >> b & 1 and g[a] & g[b] & ~d}
            assert fast == actual
            shadows.append(actual)
            independent.append([i for i in range(1 << n) if not i & d
                                and all(i & e != e for e in actual)])
        r = [max(i.bit_count() for d in range(1 << n) if d.bit_count() <= ell
                 for i in independent[d]) for ell in range(n+1)]
        assert all(a <= b for a, b in zip(r, r[1:]))
        gains += r[1] > r[0]
        for a, b, t in product([0, *subsets(n, 1)], repeat=3):
            d = a | b | t
            assert shadows[d] <= shadows[a] & shadows[b] & shadows[t]
            for i in independent[a]:
                if not i or i & d:
                    continue
                for j in independent[b]:
                    if not j or j & (i | d):
                        continue
                    e = sum((x & (i | j)) == x for x in shadows[t])
                    assert (i | j).bit_count() - e <= r[d.bit_count()]
                    v = (i | j).bit_count()
                    assert v*v <= r[d.bit_count()] * (v + 2*e)
                    count += 1
                    hits += e > 0
    print('packet unions', count, 'positive charges', hits, 'rank gains', gains)


PRISM = {(0, 1), (0, 2), (1, 2), (3, 4), (3, 5), (4, 5),
         (0, 3), (1, 4), (2, 5)}
MARKS = [(0, 3), (0, 4)]


def check_prism(q, d):
    adj = [set() for _ in range(q)]
    banks = [set() for _ in range(q)]

    def edge(a, b):
        adj[a].add(b)
        adj[b].add(a)

    ports = {}
    frames = 0
    for sign, block in product(range(2), range(q)):
        cells = []
        for role in range(6):
            cells.append(list(range(len(adj), len(adj) + q*d)))
            adj.extend(set() for _ in range(q*d))
        pattern = PRISM ^ {MARKS[sign]}
        for a, b in pattern:
            for u, v in product(cells[a], cells[b]):
                edge(u, v)
        for role in MARKS[sign]:
            for offset, u in enumerate(cells[role]):
                i = offset // d
                edge(i, u)
                banks[i].add(u)
        ports[sign, block] = [cells[a] for a in MARKS[sign]]
        for x in product(*cells):
            assert {(i, j) for i, j in combinations(range(6), 2)
                    if x[j] in adj[x[i]]} == pattern
            frames += 1
    assert len(adj) == q + 12*q*q*d
    assert all(adj[i] == banks[i] and len(banks[i]) == 4*q*d for i in range(q))
    # Every prism is two disjoint triangles with cross degrees all one.
    triangles = [{a, b, c} for a in range(len(adj)) for b in adj[a] if b > a
                 for c in adj[a] & adj[b] if c > b]
    checked = 0
    for a, b in combinations(triangles, 2):
        if a & b:
            continue
        checked += 1
        assert not (all(len(adj[x] & b) == 1 for x in a)
                    and all(len(adj[x] & a) == 1 for x in b))
    # All endpoint trims and ambient deletions projected to relevant labels.
    cut_tests = 0
    for i, j in combinations(range(q), 2):
        for sign in range(2):
            pairs = [(u, v) for block in range(q) for left, right in [ports[sign, block]]
                     for u in banks[i].intersection(left) for v in banks[j].intersection(right)]
            assert len(pairs) == q*d*d
            assert all((v in adj[u]) == sign for u, v in pairs)
            # Removing the maximum allowed numbers dominates smaller trims.
            for l, r in product(combinations({u for u, _ in pairs}, q*d//8),
                                combinations({v for _, v in pairs}, q*d//8)):
                for t in combinations({x for pair in pairs for x in pair}, q*d//4):
                    bad = set(l+r+t)
                    assert 2*sum(u not in bad and v not in bad for u, v in pairs) >= q*d*d
                    cut_tests += 1
    print('q,d', q, d, 'order', len(adj), 'frames', frames,
          'disjoint triangle pairs', checked, 'cut tests', cut_tests)


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Assertions required')
    ranks()
    for params in [(2, 1), (4, 1), (2, 2), (2, 4)]:
        check_prism(*params)
