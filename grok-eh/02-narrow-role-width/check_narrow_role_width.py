#!/usr/bin/env python3
"""Exact finite checks for the narrow-role-width manuscript.

Python 3, standard library only. Fractions are used wherever a printed
constant is rational. These checks certify arithmetic, finite witnesses,
and local native/ordinary comparisons. They are not a hard-optimizer
existence proof and not a general Erdős–Hajnal test.
"""
from __future__ import annotations

from fractions import Fraction as F
from itertools import combinations, product
from math import log, sqrt


BETA = F(1, 8)


def check_width_credit_algebra():
    # No-width-step lower bound 1-(1-x)^beta >= beta x at beta=1/8
    # is equivalent, after the standard concavity comparison, to the
    # endpoint checks used below. Direct rational samples:
    for num in range(1, 17):
        x = F(num, 16)
        # Compare (1 - x/8)**8 with 1-x. The inequality
        # 1-(1-x)^{1/8} >= x/8 is equivalent to 1-x/8 >= (1-x)^{1/8}
        # for x in (0,1], i.e. (1-x/8)**8 >= 1-x.
        assert (1 - x / 8) ** 8 >= 1 - x

    # Balanced alignment survives no-width-step: 1/2 < (1-t)^{1/8}
    # for t<=1/4, because 1-t >= 3/4 and (1/2)^8 = 1/256 < 3/4.
    assert (F(1, 2) ** 8) < F(3, 4)
    for t in (F(1, 4), F(1, 8), F(1, 16), F(1, 100)):
        assert F(1, 2) ** 8 < 1 - t

    # Dominating half-shore alignment is a width step: 1 > (1/2)^{1/8}.
    assert F(1) > F(1, 2) ** 8

    # High-set width at delta=2^{-24}: (1-delta)^8 > 1/2.
    delta = F(1, 2 ** 24)
    assert (1 - delta) ** 8 > F(1, 2)

    # A high prior on a slightly smaller physical cell need not be a width step.
    pi = F(249, 250)
    mu = F(99, 100)
    assert pi ** 8 < mu
    return {
        "half_eighth": F(1, 2) ** 8,
        "highset_gt_half": True,
        "beta_t_quarter": BETA * F(1, 4),
        "beta2_t2_quarter": (BETA * F(1, 4)) ** 2,
    }


def check_r83_constant_descent():
    delta = F(1, 2 ** 24)
    lcap = 128 / delta
    gamma_n = 1 / (64 * lcap ** 2)
    # Cold high-set loss: Gamma + 8/Lcap <= delta, using Gamma < gamma_N.
    assert gamma_n + 8 / lcap <= delta
    assert 8 / lcap == delta / 16

    # Two packet means 21/32, conflict invoice 1/64.
    assert F(7, 8) * F(3, 4) == F(21, 32)
    assert 2 * F(21, 32) - F(1, 64) == F(83, 64) > 1

    # Raw boost rank and step.
    assert F(9, 8) * F(3, 4) == F(27, 32)
    rho = F(27, 32)
    delta_rank = 1 - rho
    assert delta_rank == F(5, 32)

    # log(17/16) >= 31/512 > 1/20, hence m(C) log(17/16) >= m(X)/40
    # once m(C) >= m(X)/2.
    x = F(1, 16)
    log_lb = x - x ** 2 / 2
    assert log_lb == F(31, 512) > F(1, 20)
    assert F(1, 2) * log_lb > F(1, 40)

    # Polar rank drop at Delta=5/32.
    g_f = delta_rank ** 2 / 128
    lhs = (rho + 2 * g_f) / (1 - delta_rank / 4)
    rhs = 1 - delta_rank / 2
    assert lhs == F(55321, 62976)
    assert rhs == F(59, 64)
    assert lhs <= rhs

    # Same rank-ratio inequality on a rational grid of (0,1).
    for i in range(1, 256):
        d = F(i, 256)
        left = (1 - d + d ** 2 / 64) / (1 - d / 4)
        right = 1 - d / 2
        assert left <= right

    # Boosted-side self-tester cost 320 delta U versus g_F.
    assert 320 * delta == F(5, 262144)
    assert g_f == F(25, 131072)
    assert 320 * delta < g_f
    assert (320 * delta) / g_f == F(1, 10)

    # Opposite-bank conversion uses pi >= beta mu, hence m_v <= pi_v / beta
    # on a bank of width at most 1.
    assert BETA == F(1, 8)
    return {
        "gamma_N": gamma_n,
        "rank_lhs": lhs,
        "rank_rhs": rhs,
        "self_over_gF": F(1, 10),
        "L_lower_uses": F(1, 40),
    }


def check_r83_log_repair():
    # Balanced boost b0=1/8 recovers log(17/16).
    # Imbalanced boost b0=z0: log(1+z0/2) >= z0/4 for z0<=1/64.
    z0 = F(1, 64)
    x = z0 / 2
    assert x - x ** 2 / 2 >= z0 / 4
    # m(C)>=r/8 then pays r z0/32.
    assert F(1, 8) * (z0 / 4) == z0 / 32
    return {"imbalance_log_ok": True}


def check_r83_activity_threshold():
    # s<=xi, t=s+xi<=2 xi, tau=c/16:
    # xi*tau*c/(16 t) >= c**2/512, square >= c**4/2**18.
    c = F(1, 5)
    xi = F(1, 100)
    s = xi
    t = s + xi
    tau = c / 16
    raw = xi * tau * c / (16 * t)
    assert raw >= c ** 2 / 512
    assert raw ** 2 >= c ** 4 / 2 ** 18

    # Printed comparison f(1+log(1/f)) <= 2 sqrt(f) on (0,1).
    worst = 0.0
    for i in range(1, 2000):
        f = i / 2000
        ratio = (f * (1.0 + log(1.0 / f))) / (2.0 * sqrt(f))
        worst = max(worst, ratio)
        assert ratio <= 1.0 + 1e-12

    # Atom rows miss the high-center threshold when pM<=1/2, tau<=1/16.
    assert F(1, 2) * F(17, 16) == F(17, 32) < F(7, 8)
    # (1-2 tau)/(1+tau) >= 1-3 tau.
    tau = F(1, 16)
    assert (1 - 2 * tau) / (1 + tau) >= 1 - 3 * tau
    return {"sqrt_ratio_max": worst, "threshold_square": c ** 4 / 2 ** 18}


def check_r150_temperature():
    # Printed constraint S[14+2 log(2^100)+2 log 5] <= 1/128.
    denom = 14 + 2 * log(2 ** 100) + 2 * log(5)
    debit = 0.01 * denom
    smax = (1 / 128) / denom
    second = log(4 / 3) / log(3 * 16 ** 7)
    assert debit > 1 / 128
    assert smax < 1 / 100
    # Smaller admissible S still has b^{1-9S} small on the printed imbalance cut.
    # Use b=2^{-100}, S=smax.
    # Check the coarser printed claim b^{1-9/100} <= 2^{-91} at S=1/100,
    # which is the only place S=1/100 was used besides the failed debit.
    # 1-9/100=0.91, b=2^{-100}, b^{0.91}=2^{-91}.
    assert abs((1 - 9 / 100) * 100 - 91) < 1e-12
    return {
        "S_printed": F(1, 100),
        "debit_at_printed_S": debit,
        "budget": 1 / 128,
        "Smax_first": smax,
        "Smax_second": second,
        "printed_S_admissible": False,
    }


def cycle_c4_witness():
    """n=3, seed 14, trial 636: dense cycle pairs, zero monochromatic C4."""
    banks = [list(range(i * 3, (i + 1) * 3)) for i in range(4)]
    edges = {
        (0, 1): [(0, 4), (1, 3), (2, 3)],
        (0, 2): [(0, 6), (0, 7), (0, 8), (1, 6), (1, 7), (2, 6), (2, 7), (2, 8)],
        (0, 3): [(0, 9), (0, 11), (1, 9), (2, 9), (2, 10), (2, 11)],
        (1, 2): [(3, 7), (4, 6), (4, 7), (5, 6), (5, 7)],
        (1, 3): [(3, 9), (3, 10), (3, 11), (4, 9), (4, 10), (5, 9)],
        (2, 3): [(6, 10), (8, 9), (8, 10), (8, 11)],
    }
    adj = set()
    for pairs in edges.values():
        for a, b in pairs:
            adj.add((min(a, b), max(a, b)))

    def edge(u, v):
        return (min(u, v), max(u, v)) in adj

    cycle = [(0, 1), (1, 2), (2, 3), (0, 3)]
    dens = []
    for i, j in cycle:
        red = sum(edge(x, y) for x in banks[i] for y in banks[j])
        dens.append(F(red, 9))
    assert dens == [F(1, 3), F(5, 9), F(4, 9), F(2, 3)]

    red = blue = 0
    for tup in product(*banks):
        bits = tuple(edge(tup[a], tup[b]) for a, b in cycle)
        red += bits == (1, 1, 1, 1)
        blue += bits == (0, 0, 0, 0)
    assert red == 0 and blue == 0
    # Every cycle pair has positive density in both signs.
    for d in dens:
        assert 0 < d < 1
    return {"densities": dens, "red_c4": red, "blue_c4": blue, "tuples": 81}


def aligned_matching():
    """Eight-vertex balanced aligned matching from the localization note."""
    verts = ["q", "x0", "x1", "y0", "y1", "z", "s0", "s1"]
    edges = {
        frozenset(e)
        for e in [
            ("q", "x0"),
            ("q", "x1"),
            ("x0", "y0"),
            ("x1", "y1"),
            ("z", "x0"),
            ("z", "y0"),
            ("s0", "x0"),
            ("s1", "x1"),
        ]
    }

    def adj(a, b):
        return frozenset((a, b)) in edges

    X = ["x0", "x1"]
    Y = ["y0", "y1"]
    marked = [("x0", "y0"), ("x1", "y1")]
    # z mixes the union and each shore, and distinguishes neither marked pair.
    signs = {v: adj("z", v) for v in X + Y}
    assert signs["x0"] and signs["y0"] and (not signs["x1"]) and (not signs["y1"])
    distinguished = [
        (x, y) for x, y in marked if adj("z", x) != adj("z", y)
    ]
    assert distinguished == []
    # Product of uniform shore marginals distinguishes with probability 1/2.
    prod = 0
    for x in X:
        for y in Y:
            if adj("z", x) != adj("z", y):
                prod += 1
    assert F(prod, 4) == F(1, 2)
    # No-width-step on two equal atoms: 1/2 < (1/2)^{1/8}.
    assert F(1, 2) ** 8 < F(1, 2)
    # Dominating alignment on one atom is a width step.
    assert not (F(1) ** 8 < F(1, 2))
    # Sparse-row failure: z and q have positive row mass 1/2.
    max_row = max(
        F(sum(1 for v in verts if v != u and adj(u, v)), 8) for u in verts
    )
    assert max_row == F(1, 2)
    # In-bank distinguishers of a marked pair.
    in_bank = []
    for z0 in X + Y:
        for x, y in marked:
            if z0 not in (x, y) and adj(z0, x) != adj(z0, y):
                in_bank.append((z0, x, y))
    assert in_bank == []
    return {
        "marked_distinction": 0,
        "product_distinction": F(1, 2),
        "max_positive_row_mass": max_row,
        "no_width_step": True,
    }


def triangle_matching(n=6):
    """Pair-private positive triangles: ordinary marginal tester, distinction 0."""
    # vertices 0..n-1 = X, n..2n-1 = Y, 2n..3n-1 = private testers
    def xid(i):
        return i

    def yid(i):
        return n + i

    def zid(i):
        return 2 * n + i

    edges = set()
    for i in range(n):
        for a, b in ((xid(i), yid(i)), (zid(i), xid(i)), (zid(i), yid(i))):
            edges.add((min(a, b), max(a, b)))

    def adj(a, b):
        return (min(a, b), max(a, b)) in edges

    N = 3 * n
    # Every marked positive pair is blocked by its private tester.
    blocked = 0
    for i in range(n):
        x, y, z = xid(i), yid(i), zid(i)
        assert adj(x, y) and adj(z, x) and adj(z, y)
        if adj(z, x) == adj(z, y):
            blocked += 1
    assert blocked == n

    max_row = F(0)
    for v in range(N):
        mass = F(sum(1 for u in range(N) if u != v and adj(u, v)), N)
        max_row = max(max_row, mass)
    # degree 2, uniform mass 1/N
    assert max_row == F(2, N)

    # Ordinary tester unary: each private tester carries pair mass 1/n
    # and atom mass 1/N, ratio L=3.
    L = F(3)
    assert F(1, n) / F(1, N) == L
    # Conditional ordinary with the same L fails: Dirac mass 1 > L/N.
    assert F(1) > L * F(1, N)
    return {
        "pairs": n,
        "distinction": 0,
        "max_positive_row_mass": max_row,
        "ordinary_marginal_L": L,
        "conditional_ordinary_L3": False,
    }


def negative_common_nonneighbour(p=16, n=64):
    """Sparse positive rows leave a dense common non-neighbour set."""
    # Regular model: each row has positive mass 1/p, atoms uniform 1/n.
    row = F(1, p)
    # Two distinct vertices, worst-case disjoint positive neighbourhoods
    # after removing the partner if it were a neighbour.
    common_non = 1 - 2 * row - F(2, n)
    assert common_non > F(1, 2)
    return {"common_nonneighbour_mass_lb": common_non, "p": p, "n": n}


def cd_packing_toy():
    """Ordinary product mass is a feasible C_d packing at d=0, and
    sum m^{1-ds} m^{1-ds} upper-bounds every pair-capped law.
    """
    # Two banks, three labels each, nonuniform atoms summing to 1 globally
    # after padding; local bank masses below.
    mx = [F(1, 10), F(1, 20), F(1, 20)]
    my = [F(1, 8), F(1, 16), F(1, 16)]
    # Required-sign relation: all cross pairs except (0,0) and (1,1).
    rel = [(i, j) for i in range(3) for j in range(3) if (i, j) not in {(0, 0), (1, 1)}]
    ordinary = sum(mx[i] * my[j] for i, j in rel)
    # d=0 packing pi=m x m on the relation is feasible for C_0 and equals ordinary.
    # For ds>0, m_z <= m_z^{1-ds} because m_z<=1, so the same ordinary mass
    # remains a lower bound only after comparing with the amplified envelope.
    assert all(m <= 1 for m in mx + my)
    # m <= m^{9/10} is equivalent to m^{1/10} <= 1, true for m<=1.
    for m in mx + my:
        assert m ** 10 <= 1
    # Thin support: a matching on 4+4 uniform atoms of a 8-vertex host
    # has ordinary mass 4*(1/8)*(1/8)=1/16, while a one-label projection
    # has capacity at most that label's nu_d mass.
    match_ordinary = 4 * F(1, 8) * F(1, 8)
    assert match_ordinary == F(1, 16)
    # Dense-sign complement on equal banks of width 1/4, p=16:
    a = b = F(1, 4)
    dense_lb = a * b - a / 16
    assert dense_lb == F(1, 16) - F(1, 64)
    assert dense_lb >= a * b / 2
    return {
        "ordinary": ordinary,
        "matching_ordinary": match_ordinary,
        "dense_lb": dense_lb,
    }


def saturation_neighbour_identity():
    """On a tiny graph, sum_{v~y} m_v/u_v equals E[|I cap N(y)|]
    for the uniform saturated law on maximum stable sets with unit prices
    proportional to inclusion. Diagnostic only.
    """
    # C5: stable number 2, vertices 0..4, edges i~i+1.
    n = 5
    edges = {(i, (i + 1) % n) for i in range(n)}

    def adj(a, b):
        return (min(a, b), max(a, b)) in {(min(x, y), max(x, y)) for x, y in edges}

    stables = []
    for r in range(1, 3):
        for comb in combinations(range(n), r):
            if all(not adj(a, b) for a, b in combinations(comb, 2)):
                stables.append(comb)
    # maximum stables only, uniform
    max_stables = [s for s in stables if len(s) == 2]
    # inclusion probability
    pr = [F(0) for _ in range(n)]
    for s in max_stables:
        for v in s:
            pr[v] += F(1, len(max_stables))
    # choose prices u_v = m_v / Pr(v in I) with uniform m, then m/u = Pr.
    m = F(1, n)
    for y in range(n):
        lhs = sum(pr[v] for v in range(n) if adj(y, v))
        rhs = F(0)
        for s in max_stables:
            rhs += F(sum(1 for v in s if adj(y, v)), len(max_stables))
        assert lhs == rhs
        # Adjacent pairs never co-occur in a stable set.
        for v in range(n):
            if adj(y, v):
                assert all(not (y in s and v in s) for s in max_stables)
    return {"c5_max_stables": len(max_stables), "inclusion": pr[0]}


def sign_split_mass():
    foreign = F(7, 16)
    splitter = F(3, 16)
    blocker = foreign - splitter
    assert max(splitter, blocker) >= foreign / 2
    return {"foreign": foreign, "heavier": max(splitter, blocker)}


def main():
    reports = {
        "width_credit": check_width_credit_algebra(),
        "r83_constant_descent": check_r83_constant_descent(),
        "r83_log_repair": check_r83_log_repair(),
        "r83_activity_threshold": check_r83_activity_threshold(),
        "r150_temperature": check_r150_temperature(),
        "c4_witness": cycle_c4_witness(),
        "aligned_matching": aligned_matching(),
        "triangle_matching": triangle_matching(),
        "negative_common_nonneighbour": negative_common_nonneighbour(),
        "cd_packing": cd_packing_toy(),
        "saturation_identity": saturation_neighbour_identity(),
        "sign_split": sign_split_mass(),
    }
    for key, value in reports.items():
        print(key, value)
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()
