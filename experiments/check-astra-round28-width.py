"""Finite checks for the Astra Round 28 width paper. Python 3, no dependencies."""
from itertools import combinations, product
from fractions import Fraction as F


def flat_peel():
    # One labelled vertex (0 or 1) from each of three disjoint banks.
    # A row weight is in units of 1/4 of its own bank.
    weights = [(1, 3), (2, 2), (3, 1)]
    roles = range(3)
    pairs = list(combinations(roles, 2))
    universe = list(product(range(2), repeat=3))
    contexts = []
    for i in roles:
        for q in range(3):
            for S in combinations([j for j in roles if j != i], q):
                for b in product(range(2), repeat=q):
                    fiber = {t for t in universe if tuple(t[j] for j in S) == b}
                    contexts.append((i, S, b, fiber))
    nonempty = survived = changed = cascades = 0
    # Changing a requested bit just complements its 2x2 table. Enumerate
    # every such table for each pair. The sign order used here is all +.
    for masks in product(range(16), repeat=3):
        R = {t for t in universe if all(
            masks[e] & (1 << (2*t[i]+t[j]))
            for e, (i, j) in enumerate(pairs))}
        if not R:
            continue
        nonempty += 1
        left = R.copy()
        bill = 0
        steps = 0
        removed = set()
        while True:
            for i, S, b, fiber in contexts:
                ext = {t[i] for t in left & fiber}
                mass = sum(weights[i][v] for v in ext)
                if 0 < mass < 2:
                    key = (i, S, b)
                    assert key not in removed
                    removed.add(key)
                    # Upper bound under the original independent prior,
                    # in units of 1/64. Forget unused coordinates.
                    price = mass * 4**(2-len(S))
                    for j, v in zip(S, b):
                        price *= weights[j][v]
                    bill += price
                    left -= fiber
                    steps += 1
                    break
            else:
                break
        assert sum(weights[0][x]*weights[1][y]*weights[2][z]
                   for x,y,z in R-left) <= bill
        for i, S, b, fiber in contexts:
            ext = {t[i] for t in left & fiber}
            assert not ext or sum(weights[i][v] for v in ext) >= 2
        survived += bool(left)
        changed += (left != R)
        cascades += (steps >= 2)
    return 4096, nonempty, survived, changed, cascades


def cycle(q, m):
    labels = list(product(range(q), range(m)))
    n = len(labels)
    def ac(x,z):
        i,r = x
        j,s = z
        return (j == (i+1) % q and (r,s) != (0,0)) or (i == j and r == s == 0)
    assert all(sum(ac(x,z) for z in labels) == m for x in labels)
    assert all(sum(ac(x,z) for x in labels) == m for z in labels)
    triples = [(x,y,z) for x,y,z in product(labels,repeat=3)
               if x[0] == y[0] == z[0] and ac(x,z)]
    assert len(triples) == n
    assert all(x[1] == z[1] == 0 for x,y,z in triples)
    assert F(len(triples)*q**3, n**3) == F(q,m*m)
    return len(triples)


def exposure():
    # Compare every subfamily of unweighted marker pairs with the integral
    # formula for deleting the better coordinate. Repeated codes have
    # unequal weights. The exact numeric example also has a Wolfram check.
    codes = [(1,1),(1,1),(2,2),(2,3),(3,1),(3,3)]
    masses = [2,3,5,7,11,13]
    total = sum(masses)
    Z = {e:F(sum(m for d,m in zip(codes,masses) if d==e),total)
         for e in set(codes)}
    proj = {(j,x):sum(v for e,v in Z.items() if e[j]==x)
            for j in range(2) for x in range(1,4)}
    def cost(e):
        return min(proj[j,e[j]] for j in range(2))
    assert sum(Z[e]*(cost(e)/Z[e]) for e in Z) == F(58,41)
    count = 0
    for size in range(len(Z)+1):
        for E in combinations(Z,size):
            # Layer cake on a typed face. The number of incident
            # surviving faces at level t integrates to the largest
            # incident cost on each face.
            faces = {(j,e[j]) for e in E for j in range(2)}
            high = sum(max(cost(e) for e in E if e[j]==x) for j,x in faces)
            assert high <= sum(proj[f] for f in faces)
            levels = sorted({F(0)} | set(map(cost,E)))
            integral = sum((b-a)*len({(j,e[j]) for e in E if cost(e)>=b
                                      for j in range(2)})
                           for a,b in zip(levels,levels[1:]))
            assert integral == high
            count += 1
    return count, F(58,41)


def atom_envelope():
    # All subfamilies, nonuniform finite measure, s=1/8, B=4, d=2.
    # Choose atoms whose eighth roots are rational. Each active set
    # uses its own best width bound and its own largest atom.
    atoms = [F(i,12)**8 for i in range(1,10)]
    assert sum(atoms)<1
    for mask in range(1,1<<len(atoms)):
        ids = [i for i in range(1,10) if mask & (1<<(i-1))]
        budget = max(sum(atoms[j-1] for j in ids if j<=i)/F(i,12)**4 for i in ids)
        assert sum(F(i,12)**6 for i in ids) <= 2*budget*F(max(ids),12)**2
    return 511


def transport_cuts():
    # Finite part of (16), with the exact source packet supplied.
    # Take a fixed stable A, b=u(A), rho(a)=u_a/b. Global law uniform
    # on maximum-weight stable sets. Check every cut for L=V minus A.
    n = 5
    pairs = list(combinations(range(n),2))
    parts = [[i for i in range(n) if mask & (1<<i)] for mask in range(1<<n)]
    cases = cuts = unequal = 0
    for graph in range(1<<len(pairs)):
        edges = {e for j,e in enumerate(pairs) if graph & (1<<j)}
        stable = [xs for xs in parts if all(e not in edges for e in combinations(xs,2))]
        for w in ((1,1,1,1,1),(1,1,1,2,2),(1,1,2,2,3)):
            alpha = max(sum(w[i] for i in S) for S in stable)
            saturated = [S for S in stable if sum(w[i] for i in S) == alpha]
            # mu_i in units 1/(alpha * len(saturated)).
            mass = [w[i]*sum(i in S for S in saturated) for i in range(n)]
            if min(mass)==0:
                continue
            cases += 1
            for A in stable:
                if not A or len(A)==n:
                    continue
                for R in parts:
                    S = [i for i in A if i in R]
                    T = [j for j in R if j not in A]
                    Y = [j for j in range(n) if j not in A and j not in R]
                    # Scale the stated cut inequality by 6 alpha times
                    # the number of maximum stable sets.
                    lhs = 6 * len(saturated)*sum(w[i] for i in S)
                    cost = sum(6*w[i]*mass[j]//max(w[i],w[j])
                               for i in S for j in Y if (min(i,j),max(i,j)) in edges)
                    assert lhs <= 6*sum(mass[i] for i in A+T) + cost
                    cuts += 1
                    unequal += (w[0]!=w[-1])
    return cases,cuts,unequal


if __name__ == "__main__":
    print("Flat tables, nonempty, surviving, changed, multistep", flat_peel())
    print("Positive return fixtures", [cycle(*args) for args in [(2,5),(3,7),(4,8),(5,9)]])
    print("Marker subfamilies and inverse moment", exposure())
    print("Atom envelopes",atom_envelope())
    print("Transport graphs/weights, cuts, nonconstant weight cuts",transport_cuts())
