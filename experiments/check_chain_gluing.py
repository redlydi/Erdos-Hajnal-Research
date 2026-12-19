"""Finite audit of the sparse matching-cut and framed-chain reductions."""
from itertools import combinations
from random import Random

def bits(x):
    while x:
        b=x&-x
        yield b.bit_length()-1
        x^=b

def parts(mask):
    return [1<<i for i in bits(mask)]

def sizes(n, m=2):
    if n==0:
        yield ()
    for i in range(m,n+1):
        for r in sizes(n-i,i):
            yield (i,)+r

def restricted(n):
    def go(a,r):
        if len(a)==n:
            if r>=1 and min(a.count(j) for j in range(r+1))>=2:
                yield tuple(a)
            return
        for j in range(r+2):
            yield from go(a+[j],max(r,j))
    return go([0],0)

def prime(g):
    n=len(g)
    full=(1<<n)-1
    return all(any(g[i]&v not in (0,v) for i in bits(full^v))
               for v in range(1,full) if 2<=v.bit_count())

def connected(g):
    seen=1
    while True:
        b=seen
        for i in bits(seen): b|=g[i]
        if b==seen: return seen==(1<<len(g))-1
        seen=b

def valid(g,part):
    for j in set(part):
        b=sum(1<<i for i,p in enumerate(part) if p==j)
        t=sum(1<<i for i in bits(b) if g[i]&~b)
        if not t or t==b:
            return False
        traces={g[i]&(b^t) for i in bits(t)}
        if any(g[i]&t for i in bits(t)) or len(traces)!=1 or 0 in traces:
            return False
    return True

def cases(n):
    full=(1<<n)-1
    leaves=passes=0
    for ns in sizes(n):
        if len(ns)<2: continue
        a=tuple(j for j,k in enumerate(ns) for _ in range(k))
        for b in restricted(n):
            if any(sum(a[i]!=a[j] and b[i]!=b[j] for j in range(n))>2
                   for i in range(n)):
                continue
            pairs=sorted(combinations(range(n),2),key=lambda ij:(
                -(a[ij[0]]!=a[ij[1]])-(b[ij[0]]!=b[ij[1]])))
            g=[0]*n
            def scan(k,ep,em):
                nonlocal leaves,passes
                if k==len(pairs):
                    leaves+=1
                    h=[full^g[i]^(1<<i) for i in range(n)]
                    if connected(g) and connected(h) and prime(g) and valid(g,a) and valid(h,b):
                        passes+=1
                        assert n==4 and sorted(x.bit_count() for x in g)==[1,1,2,2]
                    return
                i,j=pairs[k]; x=(1<<i)|(1<<j)
                ca,cb=a[i]!=a[j],b[i]!=b[j]
                if not ca or not ep&x:
                    g[i]^=1<<j;g[j]^=1<<i
                    scan(k+1,ep|x if ca else ep,em)
                    g[i]^=1<<j;g[j]^=1<<i
                if not cb or not em&x:
                    scan(k+1,ep,em|x if cb else em)
            scan(0,0,0)
    return leaves,passes

def greedy_matching_lift():
    rng=Random(91845)
    q,L,h=4,64,16
    checks=0
    for _ in range(120):
        g=[set() for _ in range(q*L)]
        match={}
        for i,j in combinations(range(q),2):
            ys=list(range(j*L,(j+1)*L));rng.shuffle(ys)
            E=list(zip(range(i*L,(i+1)*L),ys)); rng.shuffle(E)
            match[i,j]=E
            for x,y in E: g[x].add(y);g[y].add(x)
        chosen=set(); edges=set()
        jobs=list(match); rng.shuffle(jobs)
        blocked=set()
        for i,j in jobs+jobs:
            # One possible forbidden neighbour per prior endpoint in a given bank.
            assert len(match[i,j])>2*(h+1)
            x,y=next((x,y) for x,y in match[i,j] if x not in blocked and y not in blocked)
            edges.add((x,y));chosen.update((x,y));blocked.update({x,y}|g[x]|g[y])
        for x,y in combinations(sorted(chosen),2):
            assert (y in g[x])==((x,y) in edges)
            checks+=1
    return checks


def exact_port_fixture(h,l):
    ports=l+1
    n=ports+l*(h-2)
    g=[0]*n
    def add(i,j):
        g[i]|=1<<j;g[j]|=1<<i
    for i,j in combinations(range(ports),2):
        if j-i>=2: add(i,j)
    frames=[]
    for i in range(l):
        fr=list(range(ports+i*(h-2),ports+(i+1)*(h-2)));frames.append(fr)
        for x,y in zip([i]+fr,fr+[i+1]): add(x,y)
    def induced_cycle(path):
        start,last=path[0],path[-1]
        for x in bits(g[last]):
            if x<=start or x in path: continue
            if len(path)==h-1:
                if g[x]&(1<<start) and all(not (g[x]&(1<<t)) for t in path[1:-1]):
                    return True
            elif all(not (g[x]&(1<<t)) for t in path[:-1]) and induced_cycle(path+[x]):
                return True
        return False
    assert not any(induced_cycle([i]) for i in range(n))
    count=0
    for i,fr in enumerate(frames):
        for endpoint,pos in ((i,0),(i+1,h-3)):
            matches=[]
            for x in range(n):
                if x not in fr and all(bool(g[x]&(1<<y))==(j==pos) for j,y in enumerate(fr)):
                    matches.append(x)
            assert matches==[endpoint]
            count+=n
    return count


def alternating_heights():
    rng=Random(625116)
    checked=0
    for _ in range(2500):
        n=6;full=(1<<n)-1
        g=[[0]*n for _ in range(2)]
        both=[[0]*n for _ in range(2)]
        for i,j in combinations(range(n),2):
            c=rng.randrange(7)
            if c==0: continue
            b=(c-1)//3; z=(c-1)%3+1
            if z&1:g[b][i]|=1<<j
            if z&2:g[b][j]|=1<<i
            both[b][i]|=1<<j;both[b][j]|=1<<i
        def longest(i,b,unused):
            p=[]
            for j in bits(g[b][i]&unused):
                child=longest(j,1-b,unused^(1<<j))
                if len(child)>len(p): p=child
            return [i]+p
        W=[[longest(i,b,full^(1<<i)) for i in range(n)] for b in range(2)]
        h=[[len(p)-1 for p in ws] for ws in W]
        L=max(map(max,h))
        al=max(m.bit_count() for b in range(2) for m in range(1,full+1)
               if all(not both[b][i]&m for i in bits(m)))
        assert n<=(L+1)**2*(2*L+1)*al
        for b in range(2):
            for i in range(n):
                for j in bits(g[b][i]):
                    if i not in W[1-b][j]:
                        assert h[b][i]>h[1-b][j]
                    checked+=1
    return checked

if __name__=="__main__":
    assert __debug__
    for n in range(4,9): print("both signs (order, labelled partition instances, prime survivors):",n,*cases(n))
    print("robust matching lift pair checks:",greedy_matching_lift())
    print("exact port-membership checks:",sum(exact_port_fixture(h,5) for h in range(5,9)))
    print("bicolored arc height checks:",alternating_heights())
