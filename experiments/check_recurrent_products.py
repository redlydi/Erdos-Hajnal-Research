"""Finite tests of the pivot operation and the disjoint-position argument.
Run from the repository root with Python 3 and assertions enabled.
"""
from itertools import combinations, permutations, product


def graph(n, edges):
    g = [0] * n
    for i, j in edges:
        assert i != j
        g[i] |= 1 << j
        g[j] |= 1 << i
    return tuple(g)


def bit(g, u, v):
    return (g[u] >> v) & 1


def cycle(n):
    return graph(n, [(i, (i + 1) % n) for i in range(n)])


def shell():
    masks = [i for i in range(16) if i != 9]
    loc = {b: i + 4 for i, b in enumerate(masks)}
    edges = [(0, 1), (1, 2), (2, 3)]
    edges += [(loc[b], j) for b in masks for j in range(4) if b >> j & 1]
    edges += [(loc[a], loc[b]) for a, b in [(5, 11), (7, 11), (10, 13), (13, 14)]]
    return graph(19, edges)


def induced(g, a, h):
    return all(bit(g, a[i], a[j]) == bit(h, i, j)
               for i, j in combinations(range(len(a)), 2))


def check_walk(g, h, w, a, order):
    """Last role of h is v. Include all old labels in the forbidden history."""
    v = len(h) - 1
    b = bit(g, w, a[0])
    assert len(set(a + (w,))) == v + 1 and induced(g, a, h)
    assert all(bit(g, w, x) == b for x in a)
    assert sorted(order) == [i for i in range(v) if bit(h, i, v) != b]

    def rec(current, seen, j):
        assert induced(g, current, h)
        if j == len(order):
            assert induced(g, current + (w,), h)
            return 0, 1
        i = order[j]
        assert current[i] == a[i]
        cell = [x for x in range(len(g)) if x != w
                and all(x != current[t] and bit(g, x, current[t]) == bit(h, i, t)
                        for t in range(v) if t != i)]
        assert a[i] in cell
        moves = [x for x in cell if x not in seen and bit(g, w, x) != b]
        if not moves:
            assert all(bit(g, w, x) == b for x in cell if x not in seen or x == a[i])
            return 1, 0
        stopped = finished = 0
        for x in moves:
            u, z = rec(current[:i] + (x,) + current[i+1:], seen | {x}, j + 1)
            stopped += u
            finished += z
        return stopped, finished

    return rec(a, set(a) | {w}, 0)


def test_diagrams(h):
    """All stars with full-cell replacements, all pivot bits, both row signs."""
    f = len(h) - 1
    diagrams = stops = finishes = opt_checks = 0
    for sign in [0, 1]:
        a = tuple(range(f))
        roles = tuple(i for i in a if bit(h, i, f) != sign)
        y = {i: f+1+k for k, i in enumerate(roles)}
        pairs = list(combinations(roles, 2))
        for values in product([0, 1], repeat=len(pairs) + len(roles)):
            edges = [(i, j) for i, j in combinations(a, 2) if bit(h, i, j)]
            edges += [(f, i) for i in a if sign]
            for i, pivot in zip(roles, values):
                edges += [(y[i], t) for t in a if (pivot if t == i else bit(h, i, t))]
                if not sign:
                    edges.append((f, y[i]))
            edges += [(y[i], y[j]) for (i, j), e in zip(pairs, values[len(roles):]) if e]
            g = graph(f+1+len(roles), edges)
            diagrams += 1
            right = all(bit(g, y[i], y[j]) == bit(h, i, j) for i, j in pairs)
            for order in permutations(roles):
                p, q = check_walk(g, h, f, a, order)
                assert (p, q) == (int(not right), int(right))
                stops += p
                finishes += q
            # Duplicate each option (independent twins) and check the whole
            # product at every wrong pair of every optimum.
            opts = {i: [(y[i], c) for c in range(2)] for i in roles}
            def score(z):
                return sum(bit(g, z[i][0], z[j][0]) == bit(h, i, j) for i, j in pairs)
            zz = [dict(zip(roles, x)) for x in product(*opts.values())]
            best = max(map(score, zz))
            for z in zz:
                if score(z) < best:
                    continue
                for i, j in pairs:
                    if bit(g, z[i][0], z[j][0]) == bit(h, i, j):
                        continue
                    assert all(bit(g, u[0], v[0]) != bit(h, i, j)
                               for u, v in product(opts[i], opts[j]))
                    opt_checks += 1
    return diagrams, stops, finishes, opt_checks


def check_scores():
    # Three positions with two labels each. Keep all bits to the frozen third.
    pairs = [(0, 1), (0, 2), (1, 2)]
    choices = list(product(range(2), repeat=3))
    total = checks = 0
    for mask in range(4096):
        def edge(z, t):
            i, j = pairs[t]
            return mask >> (4*t + 2*z[i] + z[j]) & 1
        signs = [tuple(edge(z, t) for t in range(3)) for z in choices]
        for target in choices:
            total += 1
            costs = [sum(a != b for a, b in zip(s, target)) for s in signs]
            best = min(costs)
            for z, s, cost in zip(choices, signs, costs):
                if cost != best:
                    continue
                for t, (i, j) in enumerate(pairs):
                    if s[t] == target[t]:
                        continue
                    k = 3 - i - j
                    for y, r in zip(choices, signs):
                        if y[k] == z[k] and all(s[l] == r[l] for l in range(3) if l != t):
                            assert r[t] == s[t]
                            checks += 1
    return total, checks


def check_pool():
    # Two main roles and one fixed auxiliary. Without role separation,
    # an old occurrence at another position can block a legitimate move.
    # Here columns have labels 0,1 and rows 2,3. Test every kept relation
    # and every opposite-bit matrix, allowing a third moving main position.
    records = [(x, w, z) for x in range(2) for w in range(2, 4) for z in (4, 5)]
    passed = 0
    for mask in range(1, 256):
        r = [a for i, a in enumerate(records) if mask >> i & 1]
        xs = {a[0] for a in r}
        ws = {a[1] for a in r}
        for e in range(16):
            def wrong(w, x):
                return (e >> (2*(w-2) + x)) & 1
            if any(wrong(w, x) or any(t not in (x, w, z) and wrong(w, t)
                                      for t in xs) for x, w, z in r):
                continue
            assert not any(wrong(w, x) for w in ws for x in xs)
            passed += 1
    return passed


def check_nested_shell(g):
    # Graph on ordered pairs of shell vertices. The old blocks at the root
    # are the four path cells. At each child the last coordinate splits.
    n = len(g)
    vertices = list(product(range(n), repeat=2))
    def adj(x, y):
        return bit(g, x[0], y[0]) if x[0] != y[0] else bit(g, x[1], y[1])
    path = [(i, 0) for i in range(4)]
    def words(t):
        return {sum(adj(x, y) << i for i, y in enumerate(t))
                for x in vertices if x not in t}
    assert words(path) == set(range(16)) - {9}
    for b in range(n):
        old = [(b, i) for i in range(4)]
        assert words(old) == words(path)
    for i, j in combinations(range(4), 2):
        for x, y in product(range(n), repeat=2):
            assert adj((i, x), (j, y)) == bit(g, i, j)
    # If two distinct first digits are 0 and 2, the corresponding full
    # cells are anticomplete. Use both digits at both levels.
    leaves = list(product((0, 2), repeat=2))
    assert all(not adj(x, y) for x, y in combinations(leaves, 2))
    return n + 1, 6*n*n


def check_nested_branches():
    h = graph(7, [(0,1), (1,2), (2,3), (4,5), (4,6), (5,6), (5,1), (6,2)])
    count = 0
    for g, want in [(shell(), False), (h, True)]:
        n = len(g)
        for t in combinations(range(n), 5):
            assert any(sum(bit(g, i, j) for j in t) != 2 for i in t)
        vertices = list(product(range(n), repeat=2))
        def adj(x, y):
            return bit(g, x[0], y[0]) if x[0] != y[0] else bit(g, x[1], y[1])
        for path in [[(i, 0) for i in range(4)]] + [[(b, i) for i in range(4)] for b in range(n)]:
            outside = [x for x in vertices if x not in path]
            traces = {x: sum(adj(x, y) << i for i, y in enumerate(path)) for x in outside}
            assert 9 not in traces.values()
            cells = [[x for x in outside if all(adj(x, path[j]) == int(abs(i-j) == 1)
                                                 for j in range(4) if j != i)]
                     for i in (0, 3)]
            found = False
            for w in outside:
                if traces[w]:
                    continue
                left, right = [[x for x in pool if adj(w, x)] for pool in cells]
                if left and right:
                    found = True
                    assert all(adj(x, y) for x in left for y in right)
            assert found == want
            count += 1
    return count


def check_union_cut():
    # A full product of two old roles with two labels each. New row
    # positions 4,5 miss all old labels and see the replacement of role 0
    # at 6,7. Test a new candidate 8 against each row and each replacement.
    # The required mutual bit may be either sign. Keep all feasible old
    # choices at role 0, with the old role 1 fixed across its entire bank.
    kept = strict = 0
    for goal in (0, 1):
        for m in range(256):
            old_bits = [(m >> i) & 1 for i in range(4)]
            to_rows = [(m >> i) & 1 for i in (4, 5)]
            to_options = [(m >> i) & 1 for i in (6, 7)]
            agrees = any(x == goal for x in old_bits[:2])
            extends = agrees and any(x == goal for x in to_options)
            if extends and any(to_rows):
                continue
            kept += 1
            if extends:
                assert to_rows == [0, 0]
                strict += 1
    return kept, strict


def main():
    assert __debug__
    prism = graph(6, [(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(1,4),(2,5)])
    for name, h in [('C5', cycle(5)), ('C6', cycle(6)), ('prism', prism)]:
        print(name, test_diagrams(h))
    g = shell()
    assert sum(x.bit_count() for x in g) == 74
    assert {g[x] & 15 for x in range(4, 19)} == set(range(16)) - {9}
    for s in combinations(range(19), 5):
        assert any(sum(bit(g, i, j) for j in s) != 2 for i in s)
    print('shell, both orders', [check_walk(g, cycle(5), 4, (0,1,2,3), o)
                                 for o in [(0,3),(3,0)]])
    print('nested shell', check_nested_shell(g))
    print('nested outcomes', check_nested_branches())
    print('union cut', check_union_cut())
    print('three-role tables and checks', check_scores())
    print('separated projection checks', check_pool())


if __name__ == '__main__':
    main()
