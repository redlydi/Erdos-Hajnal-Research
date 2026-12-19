"""Exhaustive integer checks for the cover bound. Python 3.10+."""
from itertools import product, permutations

def profile(adj, bank):
    size = 1 << len(adj)
    rank = [0]*size
    best = [0]*(len(adj)+1)
    for mask in range(1, size):
        if mask & ~bank:
            continue
        v = (mask & -mask).bit_length()-1
        rank[mask] = max(rank[mask ^ (1<<v)], 1+rank[mask & adj[v]])
        k = rank[mask]
        best[k] = max(best[k], mask.bit_count())
    for i in range(1,len(best)):
        best[i] = max(best[i],best[i-1])
    return rank[bank], best

checks = 0
n = 6
for bits in range(1 << (n*(n-1)//2)):
    adj = [0]*n
    j = 0
    for u in range(n):
        for v in range(u):
            if bits >> j & 1:
                adj[u] |= 1<<v
                adj[v] |= 1<<u
            j += 1
    w, L = profile(adj, (1<<n)-1)
    for a in range(1,n):
        U = (1<<a)-1
        R = range(a,n)
        _, B = profile(adj, ((1<<n)-1)^U)
        _, C = profile(adj, U)
        for q in range(1,4):
            d = 0
            for ys in product(R,repeat=q):
                missed = U
                for y in ys:
                    missed &= ~adj[y]
                d += (missed == 0)
            if d:
                k = next(i for i in range(1,w+1) if q*B[i]*len(R)**(q-1)>=d)
                assert a <= C[w-k]*sum(k**i for i in range(q))
                assert a*d <= q*len(R)**(q-1)*max(
                    B[h]*C[w-h]*sum(h**i for i in range(q)) for h in range(1,w+1))
            checks += 1
print("cover instances",checks)

cases=0
for w in (3,5,7):
    for q in range(2,5):
        S = {t for t in product(range(w),repeat=q) if sum(t)%w==0}
        assert len(S)==w**(q-1)
        for order in permutations(range(q)):
            assert len({tuple(t[i] for i in order[:-1]) for t in S})==len(S)
        direction = [1]*(q-1)+[-(q-1)]
        if direction[-1]%w == 0:
            direction[:2] = [2, -1]
            direction[-1] = -sum(direction[:-1])
        assert all(d%w for d in direction) and sum(direction)%w==0
        lines = {tuple((x+j*d)%w for x,d in zip(t,direction)) for t in S for j in range(w)}
        assert lines==S
        cases+=1
print("modular cases",cases)

# Direct star-switch counts. Three ordered roles after the distinguished root.
from collections import Counter
cases = 0
for bits in range(1<<10):
    adj = [0]*5
    j=0
    for u in range(5):
        for v in range(u):
            if bits>>j&1:
                adj[u] |= 1<<v
                adj[v] |= 1<<u
            j+=1
    w, _ = profile(adj,31)
    def code(t):
        s,a,b,c = t
        pairs = [(s,a),(s,b),(s,c),(a,b),(a,c),(b,c)]
        return sum(((adj[u]>>v)&1)<<i for i,(u,v) in enumerate(pairs))
    seen = {code(t) for t in permutations(range(5),4)}
    for cut in (1,2):
        R = (1<<cut)-1
        _, L = profile(adj,R)
        _, B = profile(adj,31^R)
        counts = Counter(code((s,)+t) for s in range(cut)
                         for t in permutations(range(cut,5),3))
        for J,count in counts.items():
            for switch in range(1,8):
                if J & switch != switch or J^switch in seen:
                    continue
                r = switch.bit_count()
                assert count <= r*(5-cut)**2*max(
                    B[h]*L[w-h]*sum(h**i for i in range(r)) for h in range(1,w+1))
                cases += 1
print("nonempty switched patterns with absent target",cases)
