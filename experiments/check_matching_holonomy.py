"""Exact finite checks for matching holonomy and scoped obstructions."""
from itertools import combinations, permutations
from random import Random


def independent_rank(adj):
    n = len(adj)
    def visit(todo):
        if not todo:
            return 0
        # Branch on a maximum-degree vertex in the actual remaining graph.
        v = max((i for i in range(n) if todo >> i & 1),
                key=lambda i: (todo & adj[i]).bit_count())
        rest = todo ^ (1 << v)
        return max(visit(rest), 1 + visit(rest & ~adj[v]))
    return visit((1 << n) - 1)


def graph(n, edges):
    adj = [0] * n
    for u, v in edges:
        assert u != v
        adj[u] |= 1 << v
        adj[v] |= 1 << u
    return adj


def induced_cycles(adj, size, complement=False):
    for S in combinations(range(len(adj)), size):
        mask = sum(1 << x for x in S)
        rows = [((mask ^ (1 << x)) & ~adj[x]) if complement else
                (mask & adj[x]) for x in S]
        if all(r.bit_count() == 2 for r in rows):
            reached = 1 << S[0]
            for _ in S:
                for x, row in zip(S, rows):
                    if (1 << x) & reached:
                        reached |= row
            if reached == mask:
                yield S


def triangle_checks():
    count = 0
    for L in range(1, 5):
        for P in permutations(range(L)):
            edges = [(x, L+x) for x in range(L)]
            edges += [(x, 2*L+x) for x in range(L)]
            edges += [(L+x, 2*L+P[x]) for x in range(L)]
            visited = set()
            expected = 0
            moved = 0
            for x in range(L):
                if x in visited:
                    continue
                d, y = 0, x
                while y not in visited:
                    visited.add(y)
                    d, y = d+1, P[y]
                expected += (3*d)//2
                moved += d if d > 1 else 0
            extra = [(a,b) for a,b in combinations(range(3*L), 2)
                     if a//L != b//L and (a,b) not in edges]
            trials = [()] + [(e,) for e in extra] + list(combinations(extra, 2))
            for added in trials:
                actual = independent_rank(graph(3*L, edges + list(added)))
                assert actual >= expected - len(added)
                assert moved <= 3 * (actual - L + len(added))
                if not added:
                    assert actual == expected
                count += 1
    return count


def random_fixture_checks():
    rng = Random(1977)
    out = []
    for k,L in [(4,4),(5,4),(5,5)]:
        edges = []
        for i,j in combinations(range(k), 2):
            q = rng.sample(range(L), L)
            edges.extend((i*L+x, j*L+q[x]) for x in range(L))
        adj = graph(k*L,edges)
        for i,j in combinations(range(k), 2):
            for d,e in [(i,j),(j,i)]:
                mask = ((1<<L)-1) << (L*e)
                assert all((adj[d*L+x]&mask).bit_count()==1 for x in range(L))
        # One fixture at each size; this is not the asymptotic existence proof.
        assert not list(induced_cycles(adj,7,complement=True))
        out.append((k,L,independent_rank(adj)))
    return out


def parity_fixture_check():
    words = [1,2,4,7,8,11,13,14,16,19,21,22,25,26,28,31]
    masks = [8320,33792,48872,64100,1024,61004,32428,57157,
             8320,30956,61686,53996,61132,38765,7912,15534]
    edges = [(i,i+1) for i in range(4)]
    for i,w in enumerate(words):
        edges.extend((j,i+5) for j in range(5) if w >> j & 1)
        assert not (masks[i] >> i & 1)
        for j in range(i+1, 16):
            assert (masks[i] >> j & 1) == (masks[j] >> i & 1)
            if masks[i] >> j & 1:
                edges.append((i+5,j+5))
    assert not list(induced_cycles(graph(21,edges),6))
    for k in range(1,5):
        for inds in combinations(range(5), k):
            mask = sum(1 << x for x in inds)
            counts = {w & mask: 0 for w in words}
            for w in words:
                counts[w & mask] += 1
            assert len(counts) == 1 << k
            assert set(counts.values()) == {16 >> k}
    assert 17 not in words
    return 54264


if __name__ == "__main__":
    print(f"triad/surplus tests: {triangle_checks()}")
    print(f"small perfect-matching lifts (k,L,alpha): {random_fixture_checks()}")
    print(f"parity fixture six-sets: {parity_fixture_check()}")
