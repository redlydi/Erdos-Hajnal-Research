"""Exact induced-C6 and pooled-root audit, Python 3.10+ standard library.

Run: python3 c6_pooled_audit.py. Counts are unlabeled (and labelled in parentheses).
Graph masks index pairs (0,1),(0,2),... in lexicographic order.
"""
from collections import Counter
from itertools import combinations, permutations
from math import comb

def pairs(n): return list(combinations(range(n), 2))

def atlas(n):
    """Mark each orbit of the full permutation group, then choose its least mask."""
    p = pairs(n)
    bit = {e: 1 << k for k,e in enumerate(p)}
    maps = [tuple(bit[tuple(sorted((s[i],s[j])))] for i,j in p)
            for s in permutations(range(n))]
    seen = bytearray(1 << len(p))
    for g in range(len(seen)):
        if seen[g]: continue
        ones = [i for i in range(len(p)) if g >> i & 1]
        images = {sum(m[i] for i in ones) for m in maps}
        for h in images: seen[h] = 1
        yield g,len(images)

def adj(n,g):
    N = [set() for _ in range(n)]
    for i,(a,b) in enumerate(pairs(n)):
        if g >> i & 1: N[a].add(b); N[b].add(a)
    return N

def connected(N,S):
    seen=set(); todo=[next(iter(S))]
    while todo:
        v=todo.pop()
        if v not in seen:
            seen.add(v); todo.extend((N[v]&S)-seen)
    return seen==S

def shape(N,S):
    d=sorted(len(N[i]&S) for i in S)
    if d==[2]*len(S) and connected(N,S): return 'C'+str(len(S))
    if d==[1,1]+[2]*(len(S)-2) and connected(N,S): return 'P'+str(len(S))
    return ''

def facts(N):
    """Independent degree/connectivity recognition versus direct rooted predicates."""
    n=len(N); V=set(range(n))
    types={shape(N,set(S)) for t in (6,7) for S in combinations(range(n),t)}
    local=relax=pool=False
    for x in V:
        Z=V-N[x]-{x}
        for a,c in combinations(N[x],2):
            if c in N[a]: continue
            R=Z-N[a]-N[c]  # maximal admissible pool for this row pair
            for b in Z&(N[a]-N[c]):
                for d in Z&(N[c]-N[a]):
                    common=bool(R & N[b] & N[d])
                    relax |= common   # no independent-column requirement
                    if d in N[b]: continue
                    local |= common
                    pool |= bool(R&N[b]) and bool(R&N[d])
    assert local==('C6' in types)
    assert pool==bool(types & {'C6','C7','P7'})
    return {'free':not local,
            'free_relaxed_failure':not local and relax,
            'free_pooled_failure':not local and pool}

def sub(Q,v,B):  # replace one vertex of Q by B
    O=sorted(set(range(len(Q)))-{v}); m=len(O)
    G=[{j for j,t in enumerate(O) if t in Q[s]} for s in O]
    G += [{m+t for t in nbr} for nbr in B]
    for i,s in enumerate(O):
        if s in Q[v]:
            for j in range(m,m+len(B)):
                G[i].add(j); G[j].add(i)
    return G

def has_c6(N):
    return any(shape(N,set(S))=='C6' for S in combinations(range(len(N)),6))

def main():
    allrep={}; tot=Counter()
    for n in range(1,8):
        u=Counter(); lab=Counter(); allrep[n]=[]
        for g,weight in atlas(n):
            N=adj(n,g); allrep[n].append(N)
            cols=[k for k,v in facts(N).items() if v]+['graphs']
            for k in cols: u[k]+=1; lab[k]+=weight
        assert lab['graphs']==2**comb(n,2)
        print(n,[(k,u[k],lab[k]) for k in
            ('graphs','free','free_relaxed_failure','free_pooled_failure')])
    for q in range(2,7):
        for b in range(2,9-q):
            for Q in allrep[q]:
                for v in range(q):
                    for B in allrep[b]:
                        a=has_c6(Q) or has_c6(B)
                        assert has_c6(sub(Q,v,B))==a
                        tot['cases']+=1; tot['contains_C6']+=a
    print('one-vertex substitutions, quotient and bag order >=2, total <=7:',tot)

if __name__=='__main__': main()

