"""Finite checks for switch paths and sampling. Python 3, no -O."""
from itertools import combinations, permutations

def edge(g, u, v):
    return g[u] >> v & 1

def mask(g, p):
    return sum(edge(g, u, v) << i
               for i, (u, v) in enumerate(combinations(p, 2)))

def switches():
    cases = positive = 0
    for bits in range(1024):
        g = [0]*5
        for i, (u, v) in enumerate(combinations(range(5), 2)):
            if bits >> i & 1:
                g[u] |= 1 << v
                g[v] |= 1 << u
        # Root 0, B all vertices, sigma=1. Include present targets.
        for E in range(0, 32, 2):
            if E & ~g[0]:
                continue
            classes = {}
            for p in permutations(range(1, 5), 3):
                if any(g[0] >> v & 1 and not E >> v & 1 for v in p):
                    continue
                z = sum((1-edge(g, 0, v)) << i for i,v in enumerate(p))
                classes.setdefault(mask(g, p), {}).setdefault(z, set()).add(p)
            for levels in classes.values():
                if not levels.get(0):
                    continue
                for q in range(1, 4):
                    for order in permutations(range(3), q):
                        z = 0
                        live = levels[0]
                        bill = [0, 0]
                        for step, i in enumerate(order):
                            def key(p):
                                return p[:i]+p[i+1:]
                            old = levels.get(z, set())
                            z |= 1 << i
                            new = levels.get(z, set())
                            keys = {key(p) for p in live}
                            live = {p for p in new if key(p) in keys}
                            for a in {key(p) for p in old}:
                                m = sum(key(p)==a for p in old)
                                d = sum(key(p)==a for p in new)
                                for j, r in enumerate((2, 3)):
                                    if r*d <= m:
                                        bill[j] += r**step*m
                        for r, b in zip((2, 3), bill):
                            assert len(levels[0]) <= b+r**q*len(live)
                            cases += 1
                            positive += b < len(levels[0])
    print("path inequalities, strict", cases, positive)

def cycles():
    count = 0
    for h in range(5, 11):
        V = range(h*h)
        def adj(a,b):
            i,j = divmod(a,h)
            k,l = divmod(b,h)
            return (i-k if i!=k else j-l) % h in (1,h-1)
        # Dihedral symmetry fixes the root letter. Internal letters
        # in different modules rotate independently. Inner-root case
        # uses the whole cycle inside module zero.
        for p in (list(range(0,h*h,h)),list(range(h))):
            for i in range(1,h):
                for w in set(V)-set(p):
                    assert adj(w,0)==adj(p[i],0) or any(
                        adj(w,p[j])!=adj(p[i],p[j])
                        for j in range(1,h) if j!=i)
                    count += 1
    print("cycle replacement tests",count)

def fingerprints():
    cases = 0
    for bits in range(1024):
        g = [0]*5
        for i,(u,v) in enumerate(combinations(range(5),2)):
            if bits >> i & 1:
                g[u] |= 1<<v
                g[v] |= 1<<u
        def encode(S):
            U = set(range(5))
            T = set()
            while len(U)>2:
                v = max(U,key=lambda v:(sum(edge(g,v,w) for w in U),-v))
                U.remove(v)
                if v in S:
                    T.add(v)
                    U = {w for w in U if not edge(g,v,w)}
            return T,U
        for b in range(32):
            S = {v for v in range(5) if b>>v & 1}
            if any(edge(g,v,w) for v,w in combinations(S,2)):
                continue
            T,U = encode(S)
            assert S <= T|U and encode(T)==(T,U)
            cases += 1
    print("fingerprint tests",cases)

def rectangles():
    # Two-level powers on three letters. Root pair and two anchors.
    checks = 0
    for bits in range(8):
        def adj(i,j):
            if i//3 != j//3:
                i,j = i//3,j//3
            else:
                i,j = i%3,j%3
            return i != j and (bits >> (i+j-1)) & 1
        for sign in (0,1):
            boxes = {}
            for i,j in permutations(range(9),2):
                if adj(i,j)==sign:
                    key = (i//3,j//3) if i//3!=j//3 else (i//3,i%3,j%3)
                    X,Y = boxes.setdefault(key,(set(),set()))
                    X.add(i)
                    Y.add(j)
            for a,b in permutations(range(9),2):
                banks = [set() for _ in range(4)]
                for v in set(range(9))-{a,b}:
                    banks[adj(v,a)+2*adj(v,b)].add(v)
                for S in banks:
                    for T in banks:
                        direct = {(i,j) for i in S for j in T
                                  if i!=j and adj(i,j)==sign}
                        listed = [(i,j) for X,Y in boxes.values()
                                  for i in X&S for j in Y&T]
                        assert set(listed)==direct and len(listed)==len(direct)
                        checks += 1
    print("rectangle tests",checks)

if __name__=="__main__":
    assert __debug__
    switches()
    cycles()
    fingerprints()
    rectangles()
