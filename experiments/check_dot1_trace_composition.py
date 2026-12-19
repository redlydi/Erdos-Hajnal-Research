"""Exact finite checks for trace composition; run with Python 3 (no -O)."""
from itertools import combinations, product
from math import comb

def graph(n, edges):
    g = [0]*n
    for v,w in edges:
        g[v] |= 1<<w
        g[w] |= 1<<v
    return g

def bits(m):
    while m:
        u=m&-m
        yield u.bit_length()-1
        m-=u

def edges(g,a,b):
    return sum((g[i]&b).bit_count() for i in bits(a))

def clique_number(g,a):
    if not a:
        return 0
    v=next(bits(a))
    a^=1<<v
    return max(clique_number(g,a),1+clique_number(g,a&g[v]))

def turan(n,r):
    a,b=divmod(n,r)
    return comb(n,2)-(r-b)*comb(a,2)-b*comb(a+1,2)

def test_partitions():
    tested=0
    for n in range(1,7):
        pairs=list(combinations(range(n),2))
        whole=(1<<n)-1
        for word in range(1<<len(pairs)):
            g=graph(n,[pair for j,pair in enumerate(pairs) if word>>j&1])
            c=[whole^ng^(1<<i) for i,ng in enumerate(g)]
            a=clique_number(c,whole)
            e=word.bit_count()
            t=turan(n,a)-(comb(n,2)-e)
            blocks=[]
            residue=whole
            while residue:
                v=max(bits(residue),key=lambda u:(c[u]&residue).bit_count())
                block=residue&~c[v]
                blocks.append(block)
                residue^=block
            miss=sum(edges(c,b,b)//2 for b in blocks)
            cross=sum(edges(g,x,y) for x,y in combinations(blocks,2))
            assert len(blocks)<=a and miss<=t and cross<=2*t
            assert sum(b.bit_count()**2 for b in blocks)<=2*(e+t)+n
            tested+=1
    return tested

def test_codegree():
    count=0
    for n in range(2,5):
        pairs=list(combinations(range(n),2))
        allv=(1<<n)-1
        for word in range(1<<len(pairs)):
            g=graph(n,[pair for j,pair in enumerate(pairs) if word>>j&1])
            lhs=[[0]*8 for _ in range(8)]
            for roots in product(range(n),repeat=3):
                B=[allv]*8
                for s in range(1,8):
                    i=(s&-s).bit_length()-1
                    B[s]=B[s^(1<<i)]&g[roots[i]]
                for s,t in product(range(8),repeat=2):
                    lhs[s][t]+=edges(g,B[s],B[t])
            for s,t in product(range(8),repeat=2):
                k=(s&t).bit_count()
                a=(s&~t).bit_count()
                b=(t&~s).bit_count()
                rhs=sum((g[x]&g[y]).bit_count()**k*g[x].bit_count()**a*g[y].bit_count()**b
                        for x in range(n) for y in bits(g[x]))*n**(3-k-a-b)
                assert lhs[s][t]==rhs
                count+=1
    return count

def test_prime_trace():
    roots=[set(range(i,i+3)) for i in (0,3,6)]
    words=[1,3,5,7]
    h=graph(7,[(i,3+j) for j,w in enumerate(words) for i in range(3) if w>>i&1])
    for m in range(1,127):
        if 2<=m.bit_count()<=6:
            assert any(h[v]&m not in (0,m) for v in range(7) if not m>>v&1)
    triples=[set(a) for a in combinations(range(18),3)]
    banks=[[] for _ in range(8)]
    for i,a in enumerate(triples):
        if a not in roots:
            s=sum(1<<j for j,b in enumerate(roots) if a&b)
            banks[s].append(i)
    for s,t in combinations(words,2):
        bad=sum(bool(triples[i]&triples[j]) for i in banks[s] for j in banks[t])
        assert 3*bad>=len(banks[s])*len(banks[t])
    for a,b,c in product(*(banks[s] for s in words[:3])):
        A,B,C=(triples[i] for i in (a,b,c))
        if not (A&B or A&C or B&C):
            U=A|B|C
            assert all(U&triples[i] for i in banks[words[3]])
    return [len(a) for a in banks]

if __name__=="__main__":
    assert __debug__
    print("Turán-style partitions:",test_partitions())
    print("Codegree moment identities:",test_codegree())
    print("Prime obstruction exact bank sizes:",test_prime_trace())
