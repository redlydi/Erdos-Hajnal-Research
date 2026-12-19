"""Exact finite checks; the asymptotic matching-lift proof is in the note."""
from itertools import combinations, permutations
from random import Random


def mk_graph(n, edges):
    A = [0]*n
    for i,j in edges:
        A[i] |= 1<<j
        A[j] |= 1<<i
    return A


def induced_count(A, E, h):
    n = len(A)
    full = (1<<n)-1
    links = mk_graph(h,E)
    # Choose the next role with the smallest actual current support.
    def go(mask, support):
        if not mask:
            return 1
        i = min((i for i in range(h) if mask>>i&1),
                key=lambda i: support[i].bit_count())
        rest = mask ^ (1<<i)
        allow = support[i]
        total = 0
        while allow:
            bit = allow & -allow
            v = bit.bit_length()-1
            allow ^= bit
            prop = support.copy()
            for j in range(h):
                if rest>>j&1:
                    link = A[v] if links[i]>>j&1 else full ^ A[v]
                    prop[j] &= link & ~bit
                    if not prop[j]:
                        break
            else:
                total += go(rest, prop)
        return total
    return go((1<<h)-1,[full]*h)


def real_posterior_zero():
    k,L = 10,7
    H = {(u,v) for u,v in combinations(range(7),2)
                 if (v-u) not in (1,6)}
    J = H-{(0,2)}
    for seed in range(60):
        rng = Random(seed)
        edges = []
        for i,j in combinations(range(k),2):
            q = rng.sample(range(L),L)
            edges.extend((i*L+x,j*L+q[x]) for x in range(L))
        A = mk_graph(k*L,edges)
        jc = induced_count(A,J,7)
        if jc and induced_count(A,H,7)==0:
            return (seed,k,L,jc)
    raise AssertionError("no finite witness found")


def check_hall():
    cases = 0
    for r in range(1,4):
        for s in range(1,4):
            cut = [(u,r+v) for u in range(r) for v in range(s)]
            for mask in range(1<<len(cut)):
                e = [pair for i,pair in enumerate(cut) if mask>>i&1]
                R = max(len(U) for m in range(r+s+1)
                        for U in combinations(range(r+s),m)
                        if all(i not in U or j not in U for i,j in e))
                assert max(0,r+s-R)<=len(e)
                if r+s>R:
                    assert 0< (r+s-R)/(r*s) <= 1/R+1e-14
                cases += 1
    return cases


def audit_schedules():
    schedules = 0
    def append(n,tests):
        nonlocal schedules
        if n==8:
            return
        for size in range(1,min(3,8-n)+1):
            for anchor in [None]+list(range(n)):
                T = tests.copy()
                new = list(range(n,n+size))
                def key(i,j):
                    return (min(i,j),max(i,j))
                def sig(i,j):
                    return {(u,T[key(i,u)]) for u in range(n+size)
                            if u not in (i,j) and key(i,u) in T}
                def fresh(i,j):
                    return all(sign==0 for _,sign in sig(i,j))
                for i in new:
                    for j in range(n):
                        if j!=anchor:
                            assert fresh(i,j)
                            T[key(i,j)] = 0
                if anchor is not None:
                    for i in new:
                        assert fresh(i,anchor)
                        T[key(i,anchor)] = 1
                for i,j in combinations(new,2):
                    assert sig(i,j)<=sig(j,i) or sig(j,i)<=sig(i,j)
                    T[key(i,j)] = 1
                schedules += 1
                append(n+size,T)
    append(0,{})
    return schedules


def paired_pivot_fixtures():
    H = {(0,2),(0,3),(0,5),(1,2),(1,4),(1,5),(2,3),(3,4)}
    want = mk_graph(6,H)
    profiles = [(0,0),(1,0),(1,1)]
    pairs = list(combinations(profiles,2))
    free = [(1,6),(1,7),(6,7),(5,8),(5,9),(8,9),(6,8),(6,9),(7,8),(7,9)]
    masks = [[6,518,518],[4,4,4],[3,647,647]]
    def bit(A,i,j):
        return A[i]>>j&1
    def audit(A, moving, ordered):
        roles = [i for i in range(6) if i!=moving]
        counted = 0
        for seq in permutations(range(10),5):
            f = dict(zip(roles,seq))
            if any(bit(A,f[i],f[j])!=bit(want,i,j) for i,j in combinations(roles,2)):
                continue
            counted += 1
            at = set()
            for u in set(range(10))-set(seq):
                if all(bit(A,u,f[i])==bit(want,moving,i)
                       for i in roles if i not in ordered):
                    at.add(tuple(bit(A,u,f[i]) for i in ordered))
            assert set(profiles)-at
        return counted
    counts=[0,0]
    for i,ypy in enumerate(pairs):
        for j,upy in enumerate(pairs):
            E = set(H)-{(1,5)}
            for labels, states, anchors, moving, partner in [
                ((6,7),ypy,(0,2),1,5), ((8,9),upy,(2,0),5,1)]:
                for v,state in zip(labels,states):
                    E.add((partner,v))
                    E.update((a,v) for a,b in zip(anchors,state) if b)
                    E.update((a,v) for a in (3,4) if bit(want,moving,a))
            E.update(edge for a,edge in enumerate(free) if masks[i][j]>>a&1)
            G=mk_graph(10,E)
            assert induced_count(G,H,6)==0
            counts[0]+=audit(G,1,(0,2))
            counts[1]+=audit(G,5,(2,0))
    return counts


if __name__=="__main__":
    print("Hall cuts:",check_hall())
    print("Fresh/nested schedules:",audit_schedules())
    print("True repaired law with zero next edge (seed, bags, width, copies):",real_posterior_zero())
    print("Paired-pivot anchor frames; no triple:",paired_pivot_fixtures())
