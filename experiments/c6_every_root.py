"""Finite field girth-eight obstruction to common rooted row orders; standard library."""
from itertools import product

def run(p):
    T=list(product(range(p),repeat=3))
    V=[(s,*u) for s in (0,1) for u in T]
    N={v:set() for v in V}
    for _,x,y,z in V[:len(T)]:
        u=(0,x,y,z)
        for t in range(p):
            l=(1,t,(y-t*x)%p,(z-t*t*x)%p)
            N[u].add(l); N[l].add(u)
    visited=set(); pending=V[:1]
    while pending:
        v=pending.pop()
        if v not in visited: visited.add(v); pending.extend(N[v]-visited)
    assert len(visited)==2*p**3
    for x in V:
        assert len(N[x])==p
        # The first three distance layers form a rooted tree: no C3..C7.
        L={x}; seen={x}
        for h in range(1,4):
            nxt=set().union(*(N[v] for v in L))-seen
            assert len(nxt)==p*(p-1)**(h-1)
            seen.update(nxt); L=nxt
        A=sorted(N[x])
        B=[min(N[a]-{x}) for a in A]
        Y=[min(N[b]-{a}) for a,b in zip(A,B)]
        for i,y in enumerate(Y):
            assert y not in N[x] and N[y].isdisjoint(A)
            assert N[y].intersection(B)=={B[i]}
            assert N[B[i]].intersection(A)=={A[i]}
    print(p, 'vertices',len(V),'edges',sum(map(len,N.values()))//2,
          'roots checked',len(V),'necessary orders per root',p)
if __name__=='__main__':
    for p in (3,5,7): run(p)

