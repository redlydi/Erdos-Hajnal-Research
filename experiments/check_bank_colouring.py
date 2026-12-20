"""Finite checks for the bank colouring note. Python 3, assertions enabled."""
from itertools import combinations, product


def graph(n, edges):
    g = [0]*n
    for i, j in edges:
        assert i != j
        g[i] |= 1 << j
        g[j] |= 1 << i
    return g


def relation(g, i, j):
    return (g[i] >> j) & 1


def prime(g):
    n = len(g)
    for k in range(2, n):
        for part in combinations(range(n), k):
            mask = sum(1 << i for i in part)
            if all(g[i] & mask in (0, mask) for i in range(n) if i not in part):
                return False
    return True


def weight(g, sizes, bit):
    n = len(g)
    score = [0]*(1 << n)
    for mask in range(1, 1 << n):
        i = mask.bit_length()-1
        left = mask ^ (1 << i)
        score[mask] = max(score[left],
                          sizes[i]+score[left & (g[i] if bit else ~g[i])])
    return score[-1]


def shells():
    masks = [i for i in range(16) if i != 9]
    edges = [(i,i+1) for i in range(3)]
    edges += [(i,j) for i,a in enumerate(masks,4) for j in range(4) if a>>j & 1]
    edges += [(4+masks.index(i),4+masks.index(j))
              for i,j in [(5,11),(7,11),(10,13),(13,14)]]
    g = graph(19, edges)
    assert len(edges) == 37
    assert {x & 15 for x in g[4:]} == set(masks)
    for t in combinations(range(19),5):
        mask = sum(1 << i for i in t)
        assert any((g[i] & mask).bit_count() != 2 for i in t)
    print("shell ranks", [weight(g,[1]*19,b) for b in (0,1)])
    # For A the endpoints, take the full cells matching the old path entries.
    x = [[k for k in range(19) if all(k != j and relation(g,k,j)==relation(g,i,j)
          for j in range(4) if j != i)] for i in (0,3)]
    overlaps = 0
    for w in range(4,19):
        if g[w] & 6:
            continue
        for a,b in product(*x):
            if relation(g,w,a) and relation(g,w,b):
                overlaps += 1
                assert a == b or relation(g,a,b)
    print("shell endpoint cells", x, "simultaneous hit triples", overlaps)


def lift(name, g):
    assert prime(g)
    n = len(g)
    A = [i for i in range(1,n) if relation(g,0,i)]
    B = [i for i in range(1,n) if i not in A]
    # Two options per positive role and one spectator at each negative role.
    slots = A*2+B
    pairs = [(i,j) for i,j in combinations(range(len(slots)),2)
             if slots[i] in A and slots[j] in A and slots[i]!=slots[j]]
    options = [[i for i,x in enumerate(slots) if x==r] for r in A]
    tested = free = 0
    for mask in range(1<<len(pairs)):
        conflicts = {pair for i,pair in enumerate(pairs) if mask>>i & 1}
        good = [t for t in product(*options)
                if not any(tuple(sorted(pair)) in conflicts for pair in combinations(t,2))]
        tested += 1
        if not good:
            free += 1
            assert len(conflicts)*2**(len(A)-2) >= 2**len(A)
        # One common row sees every option, misses all spectators.
        edges = [(i,len(slots)) for i,r in enumerate(slots) if r in A]
        edges += [(i,j) for i,j in combinations(range(len(slots)),2)
                  if relation(g,slots[i],slots[j]) ^ ((i,j) in conflicts)]
        host = graph(len(slots)+1,edges)
        for t in product(*options):
            labels = [len(slots)]+[t[A.index(i)] if i in A else slots.index(i)
                                   for i in range(1,n)]
            ok = all(relation(host,labels[i],labels[j])==relation(g,i,j)
                     for i,j in combinations(range(n),2))
            assert ok == (t in good)
    # Unequal stable cells. Compare two independent computations of both ranks.
    sizes = [1+i%3 for i in range(n)]
    slots = [i for i,s in enumerate(sizes) for _ in range(s)]
    blown = graph(len(slots), [(i,j) for i,j in combinations(range(len(slots)),2)
                               if relation(g,slots[i],slots[j])])
    for bit in (0,1):
        assert weight(blown,[1]*len(slots),bit) == weight(g,[1]*n if bit else sizes,bit)
    print(name, "prime; conflict masks", tested, "without aligned lift", free)


def colours():
    # A finite analogue of retaining indices hit by both sampled rows.
    # Enumerate four (possibly repeated) nonempty assigned row sets of size >=3.
    sets = [m for m in range(32) if m.bit_count() >= 3]
    checks = 0
    for E in product(sets,repeat=4):
        remaining = set(range(4))
        while remaining:
            choices = [{i for i in remaining if E[i]&mask == mask}
                       for mask in sets2]
            part = max(choices,key=len)
            assert len(part)*10 >= 3*len(remaining)
            common = 31
            for i in part:
                common &= E[i]
            assert common.bit_count() >= 2
            remaining -= part
        checks += 1
    print("row systems", checks)


def dense_blocks():
    # Every 4x4 matrix above density 5/8 contains a K2,2
    # (left and right are separate parts here). Also test the general
    # common-neighbour averaging inequality with sample size two.
    count = 0
    for m in range(1<<16):
        rows = [(m >> (4*i)) & 15 for i in range(4)]
        cols = [sum(x >> j & 1 for x in rows) for j in range(4)]
        common = [(x & y).bit_count() for x,y in combinations(rows,2)]
        assert sum(common) == sum(t*(t-1)//2 for t in cols)
        if m.bit_count() > 10:
            assert max(common) >= 2
            count += 1
    print("dense matrices above 5/8",count)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    sets2 = [m for m in range(32) if m.bit_count()==2]
    for n in (5,6):
        lift("C"+str(n),graph(n,[(i,(i+1)%n) for i in range(n)]))
    lift("prism",graph(6,[(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(1,4),(2,5)]))
    dense_blocks()
    shells()
    colours()
