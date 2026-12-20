"""Finite audits for recurrent trace tables. Run with Python 3, assertions on."""
from itertools import combinations
from check_bank_colouring import graph, relation, prime
from check_adaptive_stars import induced


def switch(h,mask,pivots):
    n=len(h)
    A=[i for i in range(1,n) if relation(h,0,i)]
    others=list(range(1,n))
    pairs=list(combinations(range(len(A)),2))
    edges=[(i,j) for i,j in combinations(others,2) if relation(h,i,j)]
    for pos,u in enumerate(A):
        edges.append((0,n+pos))
        for j in others:
            if (relation(h,u,j) if u!=j else pivots>>pos & 1):
                edges.append((n+pos,j))
    edges += [(n+i,n+j) for k,(i,j) in enumerate(pairs) if mask>>k & 1]
    return graph(n+len(A),edges)


def templates(h,name):
    assert prime(h)
    A=[i for i in range(1,len(h)) if relation(h,0,i)]
    target=sum(relation(h,i,j)<<k for k,(i,j) in enumerate(combinations(A,2)))
    wrong=survive=0
    survivors=[]
    for mask in range(1<<(len(A)*(len(A)-1)//2)):
        for pivots in range(1<<len(A)):
            g=switch(h,mask,pivots)
            actual=induced(g,h)
            if mask==target:
                assert actual
            else:
                wrong+=1
                if not actual:
                    survive+=1
                    survivors.append((mask,pivots))
    print(name, "wrong",wrong,"survive",survive,"example",survivors[:1])
    assert survivors
    # In a substitution, any use of two labels of a cell in a crossing
    # induced copy would be a nontrivial module, excluded by primeness.
    # Check one nonconstant replacement directly as well.
    g=switch(h,*survivors[0])
    slots=list(range(len(g)))+[0,len(g)-1]
    test=graph(len(slots),[(i,j) for i,j in combinations(range(len(slots)),2)
         if (relation(g,slots[i],slots[j]) if slots[i]!=slots[j] else slots[i]==0)])
    assert not induced(test,h)


def fingerprints():
    # Exhaust all 3-uniform hypergraphs on 5 labels and all independent sets.
    # Threshold = four labels. Only test graphs hitting every four-set.
    def run(fam,independent=None,record=()):
        V=set(range(5))
        log=[]
        while len(V)>=4:
            current={e for e in fam if e<=V}
            assert current
            # One deletion is enough to complete a small round. Also
            # continue a link until empty or a forced singleton deletion,
            # to exercise order replay with several positive steps.
            while current:
                if len(next(iter(current)))==1:
                    forced={next(iter(e)) for e in current}
                    if independent is not None:
                        assert not (forced & independent)
                    V-=forced
                    break
                x=max(sorted(V),key=lambda u:sum(u in e for e in current))
                V.remove(x)
                yes=(x in independent if independent is not None else
                     len(log)<len(record) and x==record[len(log)])
                if yes:
                    log.append(x)
                    current={e-{x} for e in current if x in e}
                else:
                    current={e for e in current if x not in e}
        return log,V
    def sets(r):
        return [frozenset(s) for s in combinations(range(5),r)]
    triples=sets(3)
    count=0
    for code in range(1<<len(triples)):
        fam={e for i,e in enumerate(triples) if code>>i&1}
        if not all(any(e<=s for e in fam) for s in sets(4)):
            continue
        for r in range(4):
            for I in sets(r):
                if any(e<=I for e in fam):
                    continue
                rec,V=run(fam,I)
                assert I<=V|set(rec)
                assert run(fam,record=rec)==(rec,V)
                count+=1
    print("fingerprint replays",count)


def shell():
    masks=[i for i in range(16) if i!=9]
    edges=[(i,i+1) for i in range(3)]
    edges += [(i,j) for i,a in enumerate(masks,4) for j in range(4) if a>>j&1]
    edges += [(4+masks.index(i),4+masks.index(j))
              for i,j in [(5,11),(7,11),(10,13),(13,14)]]
    g=graph(19,edges)
    assert {bits&15 for bits in g[4:]}==set(masks)
    cells=[{x for x in range(4,19) if all(relation(g,x,j)==relation(g,i,j)
               for j in range(4) if j!=i)} for i in (0,3)]
    rows=[x for x in range(4,19) if g[x]&15==0]
    assert not (cells[0]&cells[1])
    assert rows and all(any(not any(relation(g,x,y) for y in cell)
                            for cell in cells) for x in rows)
    print("15-word shell",cells,"rows",rows)


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    for n in (5,6):
        templates(graph(n,[(i,(i+1)%n) for i in range(n)]),"C"+str(n))
    templates(graph(6,[(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(1,4),(2,5)]),"prism")
    shell()
    fingerprints()
