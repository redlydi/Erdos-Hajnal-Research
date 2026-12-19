"""Finite audits. Run with Python 3 and assertions enabled."""
from itertools import combinations, permutations, product


def vicinal():
    pairs = list(combinations(range(5), 2))
    chains = incomparable = 0
    for code in range(1 << len(pairs)):
        g = [0] * 5
        for bit, (i, j) in enumerate(pairs):
            if code >> bit & 1:
                g[i] |= 1 << j
                g[j] |= 1 << i
        le = [[not (g[i] & ~(g[j] | (1 << j))) for j in range(5)] for i in range(5)]
        for a,b,c in permutations(range(5), 3):
            assert not le[a][b] or not le[b][c] or le[a][c]
        for a,b in pairs:
            if not le[a][b] and not le[b][a]:
                masks = {(g[i] >> a & 1, g[i] >> b & 1)
                         for i in range(5) if i not in (a,b)}
                assert {(0,1),(1,0)} <= masks
                incomparable += 1
        for length in range(2, 6):
            for seq in permutations(range(5), length):
                if not all(le[x][y] for x,y in zip(seq,seq[1:])):
                    continue
                groups = [[],[]]
                for i,x in enumerate(seq):
                    groups[int(any(g[x] >> y & 1 for y in seq[:i]))].append(x)
                for bit,part in enumerate(groups):
                    assert all((g[x] >> y & 1) == bit for x,y in combinations(part,2))
                chains += 1
    print("vicinal", chains, "chains", incomparable, "incomparable pairs")


def is_cycle(g, s):
    mask = sum(1 << i for i in s)
    return all((g[i] & mask).bit_count() == 2 for i in s)


def shell():
    # Path labelled 0,1,2,3. Other labels have trace equal to their mask.
    masks = [i for i in range(16) if i != 9]
    g = [0] * 19
    def add(a,b):
        g[a] |= 1 << b
        g[b] |= 1 << a
    for j in range(3):
        add(j, j+1)
    for i,mask in enumerate(masks,4):
        for j in range(4):
            if (mask >> j) & 1:
                add(j,i)
    forced = [(5,11),(7,11),(10,13),(13,14)]
    for a,b in forced:
        i,j = 4+masks.index(a),4+masks.index(b)
        assert any(is_cycle(g, (*s,i,j)) for s in combinations(range(4),3))
        add(i,j)
    assert {bits & 15 for bits in g[4:]} == set(masks)
    trials = 0
    for s in combinations(range(19),5):
        assert not is_cycle(g, s)
        trials += 1
    assert {9 ^ (1 << i) for i in range(4)} <= set(masks)
    print("shell", sum(x.bit_count() for x in g)//2, "edges", trials, "five-sets, no C5")


def compressed():
    # Lex cube of every labelled 3-vertex base. Prefix of length two.
    # A P3 with its ends marked or its complement can have an outside center.
    letters = range(3)
    words = list(product(letters, repeat=3))
    pairs = list(combinations(letters, 2))
    cases = external = partial = 0
    for code in range(8):
        edges = {p for i,p in enumerate(pairs) if code >> i & 1}
        def bit(x,y):
            a,b = next((a,b) for a,b in zip(x,y) if a != b)
            return int(tuple(sorted((a,b))) in edges)
        adj = [[0]*27 for _ in range(2)]
        for i,j in combinations(range(27), 2):
            c = bit(words[i],words[j])
            adj[c][i] |= 1 << j
            adj[c][j] |= 1 << i
        for prefix in product(letters, repeat=2):
            old = [i for i,w in enumerate(words) if w[:2] == prefix]
            for side in range(2):
                out = [i for i in range(27) if i not in old and adj[side][old[0]] >> i & 1]
                if not out:
                    continue
                col = next(t for t in range(2) if prefix[t] != words[out[0]][t])
                fibers = [[i for i,w in enumerate(words) if w[:2] == (prefix[col],a)]
                          for a in letters]
                for a,b in pairs:
                    x,y=old[a],old[b]
                    if adj[side][x] >> y & 1:
                        continue
                    assert adj[side][x] & adj[side][y]
                    # Check all deletions of up to three labels affecting the
                    # two endpoint fibers. Outside common cells have size nine.
                    for size in range(4):
                        for gone in combinations(fibers[a]+fibers[b],size):
                            d = sum(1 << j for j in gone)
                            for u,v in product(fibers[a],fibers[b]):
                                if u in gone or v in gone:
                                    continue
                                assert not (adj[side][u] >> v & 1)
                                centers = adj[side][u] & adj[side][v] & ~d
                                assert centers.bit_count() > 3-size
                                cases += 1
                                external += int(not any((adj[side][x] & adj[side][y]) >> w & 1 for w in old))
                                partial += int(size>0)
    print("compressed", cases, "lifts", external, "external only", partial, "nonempty projected deletions")


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("Run without -O")
    vicinal()
    shell()
    compressed()
