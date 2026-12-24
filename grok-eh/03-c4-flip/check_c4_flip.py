#!/usr/bin/env python3
"""Exact checks for the C4 sequential-flip obstruction note.

All densities and face constants are fractions.Integer arithmetic only.
"""
from __future__ import annotations

from collections import Counter
from fractions import Fraction
from itertools import combinations, product
import random
import sys


PAIRS4 = list(combinations(range(4), 2))
CYCLE = [(0, 1), (1, 2), (2, 3), (0, 3)]
CHORDS = [(0, 2), (1, 3)]
TRIANGLES = {
    "T012": {(0, 1), (1, 2), (0, 2)},
    "T023": {(0, 2), (2, 3), (0, 3)},
    "T013": {(0, 1), (0, 3), (1, 3)},
    "T123": {(1, 2), (2, 3), (1, 3)},
}


def fail(msg: str) -> None:
    raise AssertionError(msg)


def face_L(recs, stocks, totals) -> Fraction:
    n = len(recs)
    L = Fraction(0)
    for r in range(1, 4):
        for S in combinations(range(4), r):
            counts = Counter(tuple(rec[i] for i in S) for rec in recs)
            for lab, c in counts.items():
                prodmu = Fraction(1)
                for idx, i in enumerate(S):
                    prodmu *= Fraction(stocks[i][lab[idx]], totals[i])
                ratio = Fraction(c, n) / prodmu
                if ratio > L:
                    L = ratio
    return L


def product_density_r67(stocks, d, D, flipped) -> Fraction:
    """Exact product density for an R67 distance pattern, with pair tables."""
    keys = [list(st.keys()) for st in stocks]
    totals = [sum(st.values()) for st in stocks]
    nprod = totals[0] * totals[1] * totals[2] * totals[3]

    def sq(x, y):
        return sum((x[k] - y[k]) ** 2 for k in range(d))

    # edge[(i,j)][(xi,xj)] = whether the prescribed distance holds
    edge = {}
    for i, j in PAIRS4:
        tab = {}
        target = D[(i, j)]
        for xi in keys[i]:
            for xj in keys[j]:
                tab[(xi, xj)] = sq(xi, xj) == target
        edge[(i, j)] = tab

    def bit(i, j, xi, xj) -> bool:
        a, b = (i, j) if i < j else (j, i)
        xa, xb = (xi, xj) if i < j else (xj, xi)
        val = edge[(a, b)][(xa, xb)]
        return (not val) if (a, b) in flipped else val

    mass = 0
    e = edge
    for x0 in keys[0]:
        w0 = stocks[0][x0]
        for x1 in keys[1]:
            if bit(0, 1, x0, x1) is False:
                continue
            w1 = w0 * stocks[1][x1]
            for x2 in keys[2]:
                if bit(0, 2, x0, x2) is False or bit(1, 2, x1, x2) is False:
                    continue
                w2 = w1 * stocks[2][x2]
                for x3 in keys[3]:
                    if (
                        bit(0, 3, x0, x3)
                        and bit(1, 3, x1, x3)
                        and bit(2, 3, x2, x3)
                    ):
                        mass += w2 * stocks[3][x3]
    return Fraction(mass, nprod)


# ---------------------------------------------------------------------------
# Half-graph
# ---------------------------------------------------------------------------

def half_bits(a, b, c, d):
    return {
        (0, 1): a <= b,
        (1, 2): b <= c,
        (2, 3): c <= d,
        (0, 3): d <= a,
        (0, 2): a <= c,
        (1, 3): b <= d,
    }


def half_pattern(bits, flipped) -> bool:
    return all((not bits[e]) if e in flipped else bits[e] for e in PAIRS4)


def check_half_graph(m: int) -> dict:
    recs = [(k, k, k, k) for k in range(m)]
    stocks = [Counter({k: 1 for k in range(m)}) for _ in range(4)]
    totals = [m, m, m, m]
    L = face_L(recs, stocks, totals)
    if L != m * m:
        fail(f"half-graph m={m}: L={L}, expected {m*m}")

    counts = Counter({k: 0 for k in ["F", "C4", *TRIANGLES]})
    cycle_flip = 0
    for a, b, c, d in product(range(m), repeat=4):
        bits = half_bits(a, b, c, d)
        if half_pattern(bits, set()):
            counts["F"] += 1
        if half_pattern(bits, set(CYCLE)):
            counts["C4"] += 1
        if all(not bits[e] for e in CYCLE):
            cycle_flip += 1
        for name, T in TRIANGLES.items():
            if half_pattern(bits, T):
                counts[name] += 1

    tot = m ** 4
    dens = {k: Fraction(v, tot) for k, v in counts.items()}
    dens["cycle_flip"] = Fraction(cycle_flip, tot)
    if dens["F"] != Fraction(1, m ** 3):
        fail(f"half-graph m={m}: dens(F)={dens['F']}")
    if dens["C4"] != 0 or dens["cycle_flip"] != 0:
        fail(f"half-graph m={m}: flipped density not zero")
    if dens["T023"] != 0 or dens["T013"] != 0:
        fail(f"half-graph m={m}: expected empty T023/T013 intermediates")

    # closed count for T012
    closed = sum(a * (a - 1) * (a + 4) // 6 for a in range(2, m))
    if counts["T012"] != closed:
        fail(f"half-graph m={m}: T012 count {counts['T012']} != {closed}")
    if dens["T012"] != dens["T123"]:
        fail(f"half-graph m={m}: T012/T123 mismatch")

    # supporting lemmas and lift
    if dens["F"] + dens["T012"] < Fraction(1, 24) / (L ** 4):
        fail("half-graph lift T012 failed")
    chord = Fraction(0)
    cyc = Fraction(0)
    for a, b, c, d in product(range(m), repeat=4):
        bits = half_bits(a, b, c, d)
        if bits[(0, 2)] and bits[(1, 3)]:
            chord += 1
        if all(bits[e] for e in CYCLE):
            cyc += 1
    chord /= tot
    cyc /= tot
    if chord < Fraction(1, 1) / (L ** 2):
        fail("half-graph chord lemma failed")
    if cyc < Fraction(1, 1) / (L ** 2):
        fail("half-graph cycle lemma failed")

    thr = Fraction(1, 48) / (L ** 4)
    return {
        "m": m,
        "L": L,
        "dens": dens,
        "cold": dens["F"] < thr,
        "thr": thr,
    }


# ---------------------------------------------------------------------------
# R67 affine diagnostic
# ---------------------------------------------------------------------------

def r67_analyze(d: int, M0: int = 2, full_flips: bool = True) -> dict:
    Ys = list(product(range(M0), repeat=d))
    pairs = PAIRS4
    pats = Counter()
    stocks = [Counter() for _ in range(4)]
    nweak = 0
    for ys in product(Ys, repeat=3):
        xs = tuple(tuple(3 * a for a in ys[i]) for i in range(3)) + (
            tuple(sum(ys[i][k] for i in range(3)) for k in range(d)),
        )
        nweak += 1
        for i in range(4):
            stocks[i][xs[i]] += 1
        key = tuple(
            sum((xs[i][k] - xs[j][k]) ** 2 for k in range(d)) for i, j in pairs
        )
        pats[key] += 1
    top, topc = pats.most_common(1)[0]
    D = {pairs[k]: top[k] for k in range(6)}
    recs = []
    for ys in product(Ys, repeat=3):
        xs = tuple(tuple(3 * a for a in ys[i]) for i in range(3)) + (
            tuple(sum(ys[i][k] for i in range(3)) for k in range(d)),
        )
        key = tuple(
            sum((xs[i][k] - xs[j][k]) ** 2 for k in range(d)) for i, j in pairs
        )
        if key == top:
            recs.append(xs)
    totals = [sum(st.values()) for st in stocks]
    L = face_L(recs, stocks, totals)

    def edge(i, j, xi, xj) -> bool:
        a, b = (i, j) if i < j else (j, i)
        return sum((xi[k] - xj[k]) ** 2 for k in range(d)) == D[(a, b)]

    def dens_flip(flipped) -> Fraction:
        return product_density_r67(stocks, d, D, flipped)

    out = {
        "d": d,
        "M0": M0,
        "mass": Fraction(topc, nweak),
        "D": D,
        "L": L,
        "F": dens_flip(set()),
        "C4": dens_flip(set(CYCLE)),
    }
    if full_flips:
        for name, T in TRIANGLES.items():
            out[name] = dens_flip(T)
            if out["F"] + out[name] < Fraction(1, 24) / (L ** 4):
                fail(f"R67 d={d} lift failed for {name}")
    out["thr"] = Fraction(1, 48) / (L ** 4)
    out["cold"] = out["F"] < out["thr"]
    return out


# ---------------------------------------------------------------------------
# Random four-role hosts
# ---------------------------------------------------------------------------

def random_host_checks(trials: int = 250, seed: int = 67) -> dict:
    rng = random.Random(seed)
    checked = 0
    min_lift = None
    min_cycle = None
    min_chord = None
    for n in (2, 3):
        local_trials = trials if n == 2 else trials // 2
        banks = [list(range(i * n, (i + 1) * n)) for i in range(4)]
        for _ in range(local_trials):
            adj = {}
            p = rng.choice([0.25, 0.4, 0.55, 0.7])
            for i, j in PAIRS4:
                for x in banks[i]:
                    for y in banks[j]:
                        adj[min(x, y), max(x, y)] = 1 if rng.random() < p else 0

            def edge(u, v, adj=adj):
                return adj[min(u, v), max(u, v)]

            recs = [
                tup
                for tup in product(*banks)
                if all(edge(tup[i], tup[j]) for i, j in PAIRS4)
            ]
            if not recs:
                continue
            stocks = [Counter({lab: 1 for lab in bank}) for bank in banks]
            totals = [n, n, n, n]
            L = face_L(recs, stocks, totals)
            tot = n ** 4

            def dens(flipped) -> Fraction:
                c = 0
                for tup in product(*banks):
                    bits = {e: edge(tup[e[0]], tup[e[1]]) for e in PAIRS4}
                    if all((not bits[e]) if e in flipped else bits[e] for e in PAIRS4):
                        c += 1
                return Fraction(c, tot)

            t = dens(set())
            for name, T in TRIANGLES.items():
                s = t + dens(T)
                ratio = s * 24 * (L ** 4)
                if s < Fraction(1, 24) / (L ** 4):
                    fail(f"random lift failed n={n} {name} t={t} L={L}")
                if min_lift is None or ratio < min_lift:
                    min_lift = ratio

            cyc = Fraction(
                sum(
                    1
                    for tup in product(*banks)
                    if all(edge(tup[i], tup[j]) for i, j in CYCLE)
                ),
                tot,
            )
            chord = Fraction(
                sum(
                    1
                    for tup in product(*banks)
                    if edge(tup[0], tup[2]) and edge(tup[1], tup[3])
                ),
                tot,
            )
            if cyc < Fraction(1, 1) / (L ** 2):
                fail(f"random cycle lemma failed n={n}")
            if chord < Fraction(1, 1) / (L ** 2):
                fail(f"random chord lemma failed n={n}")
            cr = cyc * (L ** 2)
            hr = chord * (L ** 2)
            if min_cycle is None or cr < min_cycle:
                min_cycle = cr
            if min_chord is None or hr < min_chord:
                min_chord = hr
            checked += 1
    return {
        "checked": checked,
        "min_lift_ratio": min_lift,
        "min_cycle_ratio": min_cycle,
        "min_chord_ratio": min_chord,
    }


def even_cycle_parity(k: int = 4) -> dict:
    # 2 labels per bank; equality on first k-1 cycle edges, inequality on the closing edge.
    total = 2 ** k
    red = blue = 0
    for mask in range(total):
        bits = [(mask >> i) & 1 for i in range(k)]
        edges = [bits[i] == bits[i + 1] for i in range(k - 1)] + [bits[k - 1] != bits[0]]
        if all(edges):
            red += 1
        if not any(edges):
            blue += 1
    if red != 0 or blue != 0:
        fail("even-cycle parity host produced a monochromatic cycle")
    return {"k": k, "red": red, "blue": blue, "interface_density": Fraction(1, 2)}


def main() -> int:
    print("== half-graph ==", flush=True)
    for m in (4, 5, 8, 10, 12):
        row = check_half_graph(m)
        d = row["dens"]
        print(
            f"m={m} L={row['L']} F={d['F']} C4={d['C4']} "
            f"T012={d['T012']} T023={d['T023']} cold={row['cold']}",
            flush=True,
        )
        if row["cold"]:
            fail("half-graph unexpectedly cold vs 1/(48 L^4)")
        if d["T012"] <= d["F"]:
            fail("half-graph T012 intermediate is not warmer than F")

    print("== R67 d=5 M0=2 ==", flush=True)
    r = r67_analyze(5, 2, full_flips=True)
    expected = {
        "L": Fraction(262144, 405),
        "F": Fraction(405, 8388608),
        "T012": Fraction(405, 16777216),
        "T023": Fraction(5265, 8388608),
        "T013": Fraction(5265, 8388608),
        "T123": Fraction(5265, 8388608),
        "C4": Fraction(18225, 4194304),
        "mass": Fraction(15, 256),
    }
    for key, val in expected.items():
        if r[key] != val:
            fail(f"R67 d=5 {key}={r[key]} expected {val}")
    if r["cold"]:
        fail("R67 d=5 unexpectedly cold vs 1/(48 L^4)")
    print(
        f"L={r['L']} F={r['F']} C4={r['C4']} "
        f"T012={r['T012']} T023={r['T023']} cold={r['cold']}"
    )
    print(f"(F+C4)*L={(r['F']+r['C4'])*r['L']}")

    print("== R67 smaller exact coldness scan ==", flush=True)
    for d in (3, 4):
        rd = r67_analyze(d, 2, full_flips=False)
        print(f"d={d} L={rd['L']} F={rd['F']} C4={rd['C4']} cold={rd['cold']}")
        if rd["cold"]:
            fail(f"R67 d={d} unexpectedly cold")

    print("== random hosts ==", flush=True)
    rnd = random_host_checks()
    print(rnd)
    if rnd["checked"] < 20:
        fail("too few random hosts with a red K4")

    print("== even-cycle parity ==", flush=True)
    print(even_cycle_parity(4))
    print(even_cycle_parity(6))

    print("ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
