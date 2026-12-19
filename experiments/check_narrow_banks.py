from itertools import product, permutations, combinations
from fractions import Fraction


def adjacent(u,v):
    for a,b in zip(u,v):
        if a!=b:
            return (a-b)%5 in (1,4)
    return False


def packet(prefix,K,kind):
    alphabet=(0,2) if kind==0 else (0,1)
    return [prefix+tail for tail in product(alphabet,repeat=K-len(prefix))]


def cylinders(prefix,K):
    return [prefix+tail for tail in product(range(5),repeat=K-len(prefix))]


def guard_checks():
    checked=0
    for K in range(1,5):
        for j in range(1,K+1):
            prefix=(0,)*(j-1)
            X=prefix+(0,)
            Y=prefix+(2,)
            def clique_guards(U):
                return [v for i,x in enumerate(U)
                        for v in packet(U[:i]+((x+1)%5,),K,1)]
            cx,cy=clique_guards(X),clique_guards(Y)
            stable=[v for i,x in enumerate(prefix)
                    for v in packet(prefix[:i]+((x+2)%5,),K,0)]
            bx,by=cylinders(X,K),cylinders(Y,K)
            for C,B,sign in [(cx,bx,True),(cy,by,True),
                              (stable,bx,False),(stable,by,False),(bx,by,False)]:
                assert all(adjacent(v,u)==sign for v in C for u in B)
                checked+=len(C)*len(B)
            assert all(adjacent(u,v) for C in (cx,cy) for u,v in combinations(C,2))
            assert not any(adjacent(u,v) for u,v in combinations(stable,2))
            R=2**K
            z=Fraction(1,4**j)
            assert z/(1-Fraction(len(cx),R))+z/(1-Fraction(len(cy),R))==1-Fraction(len(stable),R)
    return checked


def house_checks():
    pairs=list(combinations(range(5),2))
    E={(0,1),(0,2),(2,3),(0,4),(1,4),(3,4)}
    enc=lambda u,v: (min(u,v),max(u,v))
    houses={frozenset(enc(f[u],f[v]) for u,v in E) for f in permutations(range(5))}
    checked=0
    for mask in range(1<<10):
        edges=frozenset(e for i,e in enumerate(pairs) if mask>>i&1)
        if edges in houses:
            continue
        for f in permutations(range(5)):
            required={enc(f[u],f[v]) for u,v in E}
            variable=enc(f[1],f[2])
            if required<=edges and edges-required<={variable}:
                assert variable in edges
                checked+=1
    return checked


def two_orientation_target():
    E = {(0,2),(2,3),(0,4),(1,4),(4,5),(0,5),(1,5),(3,5),
         (4,6),(4,7),(5,6),(6,7)}
    V = set(range(8))
    def run(E, roles):
        a,b,v,s=roles
        A={i:{j for j in V-{i} if tuple(sorted((i,j))) in E} for i in V}
        R=V-set(roles)
        assert A[a]&R==A[b]&R
        assert A[v]=={a,s}
        assert s not in A[a]|A[b]
        for x,y in combinations(V,2):
            mod={x,y}
            while True:
                add={i for i in V-mod if 0<len(A[i]&mod)<len(mod)}
                if not add:
                    break
                mod|=add
            assert mod==V
        for u,w in E:
            seen={u}
            while True:
                nxt=seen|{b for a in seen for b in A[a]
                         if tuple(sorted((a,b)))!=(u,w)}
                if nxt==seen:
                    break
                seen=nxt
            assert seen==V
    run(E,(0,1,2,3))
    run(set(combinations(V,2))-E,(3,0,4,2))
    return 2


if __name__=="__main__":
    print("Physical guard incidence tests:",guard_checks())
    print("All labelled House-free row implications satisfied; qualifying frames:",house_checks())
    print("Prime bridgeless split-twin orientations:",two_orientation_target())
