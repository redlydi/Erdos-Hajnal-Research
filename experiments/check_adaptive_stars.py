"""Finite audits of the adaptive extension note. Use Python 3 with assertions."""
from itertools import combinations, product, permutations
from check_bank_colouring import graph, prime, relation


def cell(g, t, i):
    return {x for x in range(len(g))
            if all(x!=y and relation(g,x,y)==relation(g,t[i],y)
                   for j,y in enumerate(t) if i!=j)}


def blow(g,b):
    return graph(len(g)*b, [(i,j) for i,j in combinations(range(len(g)*b),2)
                             if relation(g,i//b,j//b)])


def separated(g, t, pos):
    # Check that every positive pair has a splitter among the common anchors.
    for i,j in combinations(pos,2):
        assert any(relation(g,t[i],t[k])!=relation(g,t[j],t[k])
                   for k in range(len(t)) if k not in (i,j))


def induced(g, target):
    # Exact backtracking over ordered induced embeddings.
    order = sorted(range(len(target)),key=lambda x:-target[x].bit_count())
    def search(t):
        if len(t)==len(order):
            return True
        i = order[len(t)]
        return any(search(t+(x,)) for x in range(len(g)) if x not in t and
                   all(relation(g,x,y)==relation(target,i,j)
                       for y,j in zip(t,order)))
    return search(())


def check_blow(g,jobs,h,pos):
    assert prime(h) and not induced(g,h)
    b = 3
    bg = blow(g,b)
    for t in jobs:
        tt = tuple(b*x+(i%b) for i,x in enumerate(t))
        for i,j in combinations(range(len(t)),2):
            assert relation(g,t[i],t[j]) == relation(h,i+1,j+1)
        separated(bg,tt,pos)
        for i in pos:
            assert cell(bg,tt,i)==set(range(b*t[i],b*t[i]+b))
    print("base size",len(g),"jobs",len(jobs),"bank positions",len(pos))


def examples():
    for h in (5,6):
        target = graph(h,[(i,(i+1)%h) for i in range(h)])
        edges, jobs, n = [], [], 5
        for x,y in combinations(range(n),2):
            t = (x,)+tuple(range(n,n+h-3))+(y,)
            n += h-3
            edges.extend(zip(t,t[1:]))
            jobs.append(t)
        check_blow(graph(n,edges),jobs,target,(0,h-2))
    prism = graph(6,[(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(1,4),(2,5)])
    edges = [(i,(i+1)%5) for i in range(5)]
    jg = graph(5,edges)
    jobs, n = [], 5
    for i,j,k in permutations(range(5),3):
        if relation(jg,i,j) and not (relation(jg,i,k) or relation(jg,j,k)):
            edges.extend([(i,n),(j,n+1),(k,n),(k,n+1),(n,n+1)])
            jobs.append((i,j,k,n,n+1))
            n += 2
    check_blow(graph(n,edges),jobs,prism,(0,1,2))


def shell():
    masks = [i for i in range(16) if i != 9]
    edges = [(i,i+1) for i in range(3)]
    edges += [(i,j) for i,a in enumerate(masks,4) for j in range(4) if a>>j & 1]
    edges += [(4+masks.index(i),4+masks.index(j))
              for i,j in [(5,11),(7,11),(10,13),(13,14)]]
    g = graph(19,edges)
    h = graph(5,[(i,(i+1)%5) for i in range(5)])
    assert not induced(g,h)
    t = (0,1,2,3)
    separated(g,t,(0,3))
    assert {bits & 15 for bits in g[4:]}==set(masks)
    # First-coordinate splitting in the lex square.
    lex = graph(19**2,[(i,j) for i,j in combinations(range(19**2),2)
                        if (relation(g,i//19,j//19) if i//19!=j//19
                            else relation(g,i%19,j%19))])
    old = (0,20,40,60)
    separated(lex,old,(0,3))
    assert {sum(relation(lex,i,x)<<j for j,x in enumerate(old))
            for i in range(len(lex)) if i not in old}==set(masks)
    print("shell and lex square: 15 words")


def ordered():
    # Three overlapping option sets. s=1, so a good option must have zero
    # errors into the selected two-element sets. Include equality as an error.
    opts = [(0,1),(1,2,3),(2,3,4,5)]
    pairs = list(combinations(range(6),2))
    checked = passed = 0
    for mask in range(1<<len(pairs)):
        g = graph(6,[pair for i,pair in enumerate(pairs) if mask>>i & 1])
        for bits in range(8):
            pattern = graph(3,[pair for i,pair in enumerate(combinations(range(3),2))
                               if bits>>i & 1])
            def ok(i,x,j,y):
                return x!=y and relation(g,x,y)==relation(pattern,i,j)
            checked += 1
            success = True
            for i in range(3):
                for sets in product(*(combinations(o,2) for o in opts[:i])):
                    good = [x for x in opts[i] if all(ok(i,x,j,y)
                            for j,u in enumerate(sets) for y in u)]
                    if len(good)<2:
                        success=False
                        break
                if not success:
                    break
            if success:
                passed += 1
                assert any(all(ok(i,t[i],j,t[j]) for i,j in combinations(range(3),2))
                           for t in product(*opts))
    assert 0<passed<checked
    print("overlapping ordered tests",checked,"pass",passed)


def stars():
    # All edge sets through 0 in K5. The passing rows rank 0 first in
    # each required pair. Verify joint probability, including repeated tests.
    perms = list(permutations(range(5)))
    for t in product(range(1,5),repeat=4):
        count = sum(all(p.index(0)<p.index(j) for j in t) for p in perms)
        assert count*(1+len(set(t)))==len(perms)
    # Brute-force all systems of three tests on five rows.
    # A row retires after two hits, tau=1/3. Check greedy accounting.
    count = 0
    for masks in product(range(32),repeat=3):
        losses = [0]*5
        charged=0
        for m in masks:
            active=[i for i,v in enumerate(losses) if v<2]
            hits=[i for i in active if m>>i&1]
            if 3*len(hits)<=len(active):
                break
            for i in hits:
                losses[i]+=1
            charged+=len(hits)
        assert charged==sum(losses)<=10 and max(losses)<=2
        count+=1
    print("permutation stars",4**4,"retirement systems",count)


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    examples()
    shell()
    ordered()
    stars()
