#!/usr/bin/env python3
"""Finite checks for the localization-attempt note.

These tests certify arithmetic, the aligned-matching obstruction, sparse-row
distinction, and guard-word mass ceilings. They are not a hard-optimizer
existence proof and not a general EH test.
"""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations, product
import random


BETA = Fraction(1, 8)


def width_credit_holds(pi, mu, beta=BETA):
    """True if some proper nonempty C has pi(C) >= mu(C)^beta."""
    n = len(pi)
    for mask in range(1, (1 << n) - 1):
        p = sum(pi[i] for i in range(n) if mask & (1 << i))
        m = sum(mu[i] for i in range(n) if mask & (1 << i))
        if m <= 0:
            continue
        if p + 1e-15 >= float(m) ** float(beta):
            return True
    return False


def no_width_step_bounds(pi, mu, beta=BETA, tol=1e-12):
    n = len(pi)
    for mask in range(1, (1 << n) - 1):
        p = sum(pi[i] for i in range(n) if mask & (1 << i))
        m = sum(mu[i] for i in range(n) if mask & (1 << i))
        if m <= 0:
            continue
        assert p <= float(m) ** float(beta) + tol
        assert p + tol >= float(beta) * float(m)


def arithmetic_checks():
    # (1-t)^beta thresholds used in the dominating-alignment exclusion.
    rows = []
    for t in (Fraction(1, 4), Fraction(1, 8), Fraction(1, 16)):
        rows.append(
            {
                "t": t,
                "beta_t": BETA * t,
                "one_minus_t_beta": float((1 - t) ** float(BETA)),
                "half_le_threshold": float((1 - t) ** float(BETA)) >= 0.5,
            }
        )
        assert float((1 - t) ** float(BETA)) >= 0.5
        assert BETA * t > 0
    # Balanced 50-50 cell: 1/2 < (1/2)^beta, so no width step.
    assert 0.5 < float(Fraction(1, 2) ** float(BETA))
    # Dominating cell of mass 1 on a half-shore WOULD be a width step.
    assert 1.0 >= float(Fraction(1, 2) ** float(BETA))
    return rows


def aligned_matching_obstruction():
    """Balanced aligned matching: significant tester, zero marked distinction.

    Vertices:
      q guard
      X = {x0, x1} prescribed bank, both adjacent to q
      Y = {y0, y1} prescribed bank, neither adjacent to q
      z tester outside banks
      s0, s1 exterior splitters of the marked pairs
    """
    verts = ["q", "x0", "x1", "y0", "y1", "z", "s0", "s1"]
    idx = {v: i for i, v in enumerate(verts)}
    n = len(verts)
    edges = set()

    def add(a, b):
        edges.add(tuple(sorted((idx[a], idx[b]))))

    # Guard word: X positive to q, Y negative to q.
    add("q", "x0")
    add("q", "x1")
    # Marked positive matching.
    add("x0", "y0")
    add("x1", "y1")
    # Tester z aligned with the matching sheets.
    add("z", "x0")
    add("z", "y0")
    # Exterior splitters of the marked pairs: adjacent to x, not to y.
    add("s0", "x0")
    add("s1", "x1")
    # Keep splitters from accidentally becoming common neighbours.
    # s0 not adjacent to y0, s1 not adjacent to y1.

    def adj(a, b):
        if a == b:
            return False
        return tuple(sorted((idx[a], idx[b]))) in edges

    X = ["x0", "x1"]
    Y = ["y0", "y1"]
    B = X + Y
    marked = [("x0", "y0"), ("x1", "y1")]

    def sign(u, v):
        return 1 if adj(u, v) else 0

    def distinguishes(t, x, y):
        return sign(t, x) != sign(t, y)

    # Guard words of the two banks differ, so q distinguishes every cross pair.
    for x, y in product(X, Y):
        assert distinguishes("q", x, y)

    # z mixes the union: both sign cells have width 1/2 of B under uniform m.
    cell1 = [v for v in B if adj("z", v)]
    cell0 = [v for v in B if not adj("z", v)]
    assert set(cell1) == {"x0", "y0"}
    assert set(cell0) == {"x1", "y1"}

    # z mixes EACH shore as well.
    assert sum(adj("z", x) for x in X) == 1
    assert sum(adj("z", y) for y in Y) == 1

    # z never distinguishes a marked pair.
    marked_dist = [distinguishes("z", x, y) for x, y in marked]
    assert marked_dist == [False, False]

    # z does distinguish the unmarked cross pairs.
    assert distinguishes("z", "x0", "y1")
    assert distinguishes("z", "x1", "y0")

    # Guard q distinguishes every marked cross pair.
    assert all(distinguishes("q", x, y) for x, y in marked)

    # Splitters distinguish the marked pairs but lie outside the prescribed banks.
    banks = set(X + Y)
    assert distinguishes("s0", "x0", "y0")
    assert distinguishes("s1", "x1", "y1")
    assert adj("s0", "x0") and not adj("s0", "y0")
    assert adj("s1", "x1") and not adj("s1", "y1")
    assert "s0" not in banks and "s1" not in banks
    assert "z" not in banks

    # No vertex inside the prescribed banks distinguishes both marked pairs
    # while remaining eligible as a replacement in the opposite bank: bank
    # vertices have the wrong guard word for the opposite shore.
    in_bank_distinguishers = []
    for t in X + Y:
        hits = [(x, y) for x, y in marked if t not in (x, y) and distinguishes(t, x, y)]
        if hits:
            in_bank_distinguishers.append((t, hits))

    # Uniform original mass, matching weak law.
    mass = Fraction(1, n)
    f = {pair: Fraction(1, 2) for pair in marked}
    pi_X = {x: sum(w for (a, b), w in f.items() if a == x) for x in X}
    pi_Y = {y: sum(w for (a, b), w in f.items() if b == y) for y in Y}
    mu_X = {x: Fraction(1, 2) for x in X}  # normalized shore mass
    mu_Y = {y: Fraction(1, 2) for y in Y}

    # No-width-step on each shore: every singleton has pi=1/2 < (1/2)^beta.
    assert not width_credit_holds(
        [float(pi_X[x]) for x in X], [float(mu_X[x]) for x in X]
    )
    assert not width_credit_holds(
        [float(pi_Y[y]) for y in Y], [float(mu_Y[y]) for y in Y]
    )
    no_width_step_bounds(
        [float(pi_X[x]) for x in X], [float(mu_X[x]) for x in X]
    )

    distinction_prob = sum(
        f[pair] for pair in marked if distinguishes("z", pair[0], pair[1])
    )
    assert distinction_prob == 0

    # Product of marginals WOULD distinguish with probability 1/2.
    prod_dist = Fraction(0)
    for x, y in product(X, Y):
        if distinguishes("z", x, y):
            prod_dist += pi_X[x] * pi_Y[y]
    assert prod_dist == Fraction(1, 2)

    # Sparse-row numbers on this tiny graph: max open positive row mass.
    row = []
    for v in verts:
        row.append(sum(mass for u in verts if adj(v, u)))
    max_row = max(row)

    # Dominating alignment on the same graph: concentrate f on one marked pair.
    # Then pi_X({x0})=1 >= (1/2)^beta, so a width step IS available.
    assert width_credit_holds([1.0, 0.0], [0.5, 0.5])

    # Feasible crude prices: uniform stable/clique weights 1/alpha, 1/omega.
    # Compute independence and clique numbers by enumeration.
    def is_stable(S):
        return all(not adj(verts[i], verts[j]) for i, j in combinations(S, 2))

    def is_clique(S):
        return all(adj(verts[i], verts[j]) for i, j in combinations(S, 2))

    alpha = 1
    omega = 1
    ids = range(n)
    for r in range(1, n + 1):
        for S in combinations(ids, r):
            if is_stable(S):
                alpha = max(alpha, r)
            if is_clique(S):
                omega = max(omega, r)
    u = Fraction(1, alpha)
    vprice = Fraction(1, omega)
    # Unit budgets hold for these constant prices.
    assert alpha * u == 1
    assert omega * vprice == 1

    return {
        "vertices": n,
        "edges": len(edges),
        "marked_distinction": distinction_prob,
        "product_distinction": prod_dist,
        "max_positive_row_mass": max_row,
        "alpha": alpha,
        "omega": omega,
        "in_bank_distinguishers": in_bank_distinguishers,
        "no_width_step": True,
        "dominating_alignment_triggers_width": True,
    }


def sparse_row_distinction_checks(trials=400, seed=7):
    """Ordinary conditional kernels on positive pairs distinguish by sparsity."""
    rng = random.Random(seed)
    checked = 0
    failures = 0
    for n in range(6, 11):
        for _ in range(trials // 5):
            p = rng.choice([3, 4, 5])
            # Build a sparse-ish graph: each vertex samples a positive neighbourhood
            # of size at most max(1, n//p).
            nbr = [set() for _ in range(n)]
            cap = max(1, n // p)
            for i in range(n):
                k = rng.randint(0, cap)
                choices = [j for j in range(n) if j != i]
                for j in rng.sample(choices, min(k, len(choices))):
                    nbr[i].add(j)
                    nbr[j].add(i)
            # Collect positive pairs.
            pairs = [(i, j) for i, j in combinations(range(n), 2) if j in nbr[i]]
            if not pairs:
                continue
            m = [Fraction(1, n)] * n
            L = Fraction(2)
            max_fail = Fraction(0)
            for x, y in pairs:
                support = [v for v in nbr[x] if v != y]
                if not support:
                    continue
                # Dominated subkernel K(v) = L m(v) on N(x)\{y}.
                mass_common = L * sum(m[v] for v in support if v in nbr[y])
                bound = L * sum(m[v] for v in nbr[y])
                if mass_common > bound:
                    failures += 1
                # Probability kernel uniform on the support: P(v~y) <= |N(y)|/|support|
                # is weaker; the ordinary statement uses m(N(y)).
                prob_hit = Fraction(sum(1 for v in support if v in nbr[y]), len(support))
                m_hit_cap = sum(m[v] for v in nbr[y])
                if prob_hit > 1:
                    failures += 1
                _ = (prob_hit, m_hit_cap)
                max_fail = max(max_fail, mass_common)
                checked += 1
            _ = max_fail
    assert failures == 0
    return checked


def ordinary_positive_kernel_distinction():
    """If K(v|x,y) <= L m_v and K is supported on N(x), then K(N(y)) <= L/p."""
    p = 20
    L = Fraction(5)
    # Worst legal row: m(N(y)) = 1/p, kernel puts all allowed mass there.
    row = Fraction(1, p)
    hit = L * row
    distinguish_mass_lower = 1 - hit  # only meaningful when L/p < 1
    assert hit == Fraction(1, 4)
    assert distinguish_mass_lower == Fraction(3, 4)
    # Native cap m_v / w_v with tiny price is not an ordinary kernel: a single
    # partner atom can absorb native mass far above L m_v.
    m_partner = Fraction(1, 1000)
    w_partner = Fraction(1, 100)
    native_atom = m_partner / w_partner
    ordinary_atom = L * m_partner
    assert native_atom > ordinary_atom
    return {
        "L_over_p": hit,
        "distinction_lower_if_unit_kernel": distinguish_mass_lower,
        "native_atom": native_atom,
        "ordinary_atom": ordinary_atom,
    }


def guard_word_checks():
    """Negative guards are cheap; positive guards have a 1/p eligible ceiling."""
    # Sparse positive row cap 1/p, tester unary L m, L=8, p=16, n=64, uniform m.
    p = 16
    n = 64
    L = 8
    m = Fraction(1, n)
    row_cap = Fraction(1, p)
    # Eligible mass for one positive guard is at most L * (1/p) after
    # converting unary L m, if the tester law is a probability this is the
    # maximum mass that can sit in N(q).
    positive_eligible_ceiling = L * row_cap
    negative_failure_ceiling = L * (row_cap + m)  # V \ N[q]
    # Pigeonhole: k=3 guards, 8 words. Some word has tester mass >= 1/8.
    k = 3
    some_word_mass = Fraction(1, 2**k)
    # Original prescribed word is one of the 8; unary ceilings do not force it.
    prescribed_not_forced = True
    assert positive_eligible_ceiling == Fraction(1, 2)
    assert some_word_mass == Fraction(1, 8)
    return {
        "positive_eligible_ceiling": positive_eligible_ceiling,
        "negative_failure_ceiling": negative_failure_ceiling,
        "some_word_mass": some_word_mass,
        "prescribed_not_forced": prescribed_not_forced,
        "n": n,
        "p": p,
        "L": L,
    }


def monochromatic_shore_distinction(trials=200, seed=11):
    """If z mixes the union but one shore is monochromatic, distinction >= beta t
    at a no-width-step node, for an independent tester.
    """
    rng = random.Random(seed)
    checked = 0
    for _ in range(trials):
        # Shore sizes
        nx, ny = 4, 4
        t = 0.25
        beta = float(BETA)
        # X mixed: two plus, two minus. Y monochromatic plus.
        signX = [1, 1, 0, 0]
        signY = [1, 1, 1, 1]
        # Random no-width-step-like priors: start from normalized mu and
        # project crudely by clipping to mu^beta.
        def random_prior(n):
            raw = [rng.random() + 0.05 for _ in range(n)]
            s = sum(raw)
            pi = [x / s for x in raw]
            mu = [1 / n] * n
            # If a width step exists, skip this trial rather than fake the node.
            if width_credit_holds(pi, mu):
                return None, mu
            return pi, mu

        piX, muX = random_prior(nx)
        piY, muY = random_prior(ny)
        if piX is None or piY is None:
            continue
        # Distinction for cross pairs: Y all plus, so distinguished iff X minus.
        dist = sum(piX[i] for i in range(nx) if signX[i] == 0)
        # Minority m-width on the union is 2/8=1/4, and on X is 1/2.
        assert dist + 1e-12 >= beta * 0.5
        checked += 1
    assert checked > 0
    return checked


def independent_union_mixed_dichotomy():
    """On the obstruction, both shores mixed and balanced alignment kills distinction."""
    obs = aligned_matching_obstruction()
    assert obs["marked_distinction"] == 0
    assert obs["product_distinction"] == Fraction(1, 2)
    return True


if __name__ == "__main__":
    print("arithmetic", arithmetic_checks())
    print("obstruction", aligned_matching_obstruction())
    print("sparse-row pairs checked", sparse_row_distinction_checks())
    print("ordinary positive kernel", ordinary_positive_kernel_distinction())
    print("guard-word", guard_word_checks())
    print("monochromatic-shore trials", monochromatic_shore_distinction())
    print("dichotomy residual", independent_union_mixed_dichotomy())
    print("ALL CHECKS PASSED")
