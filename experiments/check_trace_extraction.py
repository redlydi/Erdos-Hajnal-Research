"""Finite tests of the peeling and common-neighborhood estimates. No -O."""
from itertools import combinations, product
from random import Random


def graph(n, adj):
    g = [0]*n
    for i, j in combinations(range(n), 2):
        if adj(i, j):
            g[i] |= 1 << j
            g[j] |= 1 << i
    return g


def bits(x):
    while x:
        v = x & -x
        yield v.bit_length()-1
        x -= v


def edges(g, a, b):
    return sum((g[i] & b).bit_count() for i in bits(a))


def check(g, w, b, r):
    # Ordered samples with replacement. Conditional moment sums for
    # every prefix shared by two banks (other positions are distinct).
    m = w.bit_count()
    d = max((x & w).bit_count() for x in g)
    banks = {(): b}
    for l in range(1, r+1):
        for t in product(bits(w), repeat=l):
            banks[t] = banks[t[:-1]] & g[t[-1]]
            cells = [b]
            for i in t:
                cells = [u for c in cells for u in (c & g[i], c & ~g[i])]
            assert sum(x.bit_count() for x in cells) == b.bit_count()
            assert cells[0] == banks[t]
    count = 0
    for t, c in banks.items():
        for i in range(r-len(t)+1):
            left = [banks[t+s] for s in product(bits(w), repeat=i)]
            assert sum(x.bit_count() for x in left) <= c.bit_count()*d**i
            for j in range(r-len(t)-i+1):
                right = [banks[t+s] for s in product(bits(w), repeat=j)]
                assert sum(edges(g,x,y) for x in left for y in right) <= edges(g,c,c)*d**(i+j)
                count += 1
    assert len(banks) == sum(m**i for i in range(r+1))
    return count


def peel(g):
    # Width two, threshold 1/3, discard at most one exceptional row.
    w = (1 << len(g))-1
    parts = []
    while w.bit_count() >= 2:
        for i,j in combinations(bits(w),2):
            b = (1 << i) | (1 << j)
            bad = sum(1 << v for v in bits(w ^ b) if 3*(g[v]&b).bit_count() > 2)
            if bad.bit_count() <= 1:
                parts.append(b)
                w &= ~(b | bad)
                break
        else:
            assert all(((g[i]|g[j]) & w & ~(1<<i | 1<<j)).bit_count() >= 2
                       for i,j in combinations(bits(w),2))
            break
    for a,b in combinations(parts,2):
        assert not a & b and 3*edges(g,a,b) <= 4
    return len(parts)


if __name__ == '__main__':
    assert __debug__
    total = pairs = 0
    for mask in range(1024):
        it = iter(range(10))
        g = graph(5, lambda i,j: mask >> next(it) & 1)
        total += check(g,31,23,3)
        pairs += peel(g) >= 2
    print('five vertices: conditional edge bounds, two parts', total, pairs)
    rng = Random(20261219)
    for name,g in [('C6 square',graph(36,lambda i,j:
                       (i//6-j//6 if i//6 != j//6 else i-j)%6 in (1,5))),
                   ('random',graph(36,lambda i,j:rng.randrange(6)==0)),
                   ('six cliques',graph(36,lambda i,j:i//6==j//6))]:
        print(name, check(g,(1<<36)-1,(1<<36)-1,3), peel(g),
              sum(all(any(all((g[v]>>x & 1)==(s>>k & 1) for k,x in enumerate(t))
                              for v in set(range(36))-set(t)) for s in range(8))
                  for t in combinations(range(36),3) if not edges(g,sum(1<<x for x in t),sum(1<<x for x in t))))
