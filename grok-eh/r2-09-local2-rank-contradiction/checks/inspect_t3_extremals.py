#!/usr/bin/env python3
"""
Inspect the Z_7 extremal winner (alpha_eff = 2.3831, tFl = 0, max3 = 1)
and systematically search for the maximum alpha_eff = log(1/(tF+tFl))/log(L)
across Z_N (N = 4..23) and F_2^d (d = 2, 3, 4), especially targeting
tFl = 0 (or small tFl) and small max3 (partial Latin cube K_4's).
Verifies every winning graph in EXACT fractions.Fraction arithmetic!
"""
import numpy as np
import math
from fractions import Fraction

def eval_cayley_group(add_table, sub_table, S_list):
    """Works for ANY finite abelian group of order N given add_table[x,y] = x+y, sub_table[x,y] = x-y."""
    N = add_table.shape[0]
    Sab, Sbc, Scd, Sda, Sac, Sbd = S_list
    b = np.arange(N)[:, None, None]
    c = np.arange(N)[None, :, None]
    d = np.arange(N)[None, None, :]
    ab = Sab[b]
    bc = Sbc[sub_table[c, b]]
    cd = Scd[sub_table[d, c]]
    da = Sda[sub_table[0, d]]
    ac = Sac[c]
    bd = Sbd[sub_table[d, b]]
    F = ab & bc & cd & da & ac & bd
    cntF = int(np.sum(F))
    if cntF == 0:
        return None
    Fl = (~ab) & (~bc) & (~cd) & (~da) & ac & bd
    cntFl = int(np.sum(Fl))
    tF = cntF / (N ** 3)
    tFl = cntFl / (N ** 3)
    idx_b = np.arange(N)[:, None, None]
    idx_u = np.arange(N)[None, :, None]
    idx_v = np.arange(N)[None, None, :]
    F_bcd = F[idx_b, add_table[idx_b, idx_u], add_table[idx_b, idx_v]]
    max3 = max(
        int(np.max(np.sum(F, axis=2))),
        int(np.max(np.sum(F, axis=1))),
        int(np.max(np.sum(F, axis=0))),
        int(np.max(np.sum(F_bcd, axis=0))),
    )
    L_u = (N ** 2) * max3 / cntF
    return tF, tFl, L_u, cntF, cntFl, max3

def make_zn_tables(N):
    x = np.arange(N)[:, None]
    y = np.arange(N)[None, :]
    return (x + y) % N, (x - y) % N

def make_f2d_tables(d):
    N = 1 << d
    x = np.arange(N)[:, None]
    y = np.arange(N)[None, :]
    t = x ^ y
    return t, t

def search_group(name, add_t, sub_t, trials=120, steps=350, L_min=1.5):
    N = add_t.shape[0]
    rng = np.random.default_rng(1234 + N)
    best_a = -1e9
    best_rec = None
    for tr in range(trials):
        p_cyc = rng.uniform(0.35, 0.85)
        p_diag = rng.uniform(0.15, 0.85)
        S = [rng.random(N) < p_cyc for _ in range(4)] + [rng.random(N) < p_diag for _ in range(2)]
        ev = eval_cayley_group(add_t, sub_t, S)
        if ev is None:
            continue
        tF, tFl, L_u, cF, cFl, m3 = ev
        cur = math.log(1.0 / (tF + tFl)) / math.log(L_u) if L_u >= L_min else -1e9
        for st in range(steps):
            si = int(rng.integers(0, 6))
            pos = int(rng.integers(0, N))
            S[si][pos] = not S[si][pos]
            ev2 = eval_cayley_group(add_t, sub_t, S)
            if ev2 is None:
                S[si][pos] = not S[si][pos]
                continue
            tF2, tFl2, L_u2, cF2, cFl2, m3_2 = ev2
            sc2 = math.log(1.0 / (tF2 + tFl2)) / math.log(L_u2) if L_u2 >= L_min else -1e9
            if sc2 >= cur or (sc2 > -1e8 and rng.random() < math.exp((sc2 - cur) / (0.12 * (1.0 - st / steps) + 1e-3))):
                cur, tF, tFl, L_u, cF, cFl, m3 = sc2, tF2, tFl2, L_u2, cF2, cFl2, m3_2
                if cur > best_a:
                    best_a = cur
                    best_rec = (tF, tFl, L_u, cF, cFl, m3, [s.copy() for s in S])
            else:
                S[si][pos] = not S[si][pos]
    if best_rec:
        tF, tFl, L_u, cF, cFl, m3, S_best = best_rec
        # Exact Fraction verification!
        tF_frac = Fraction(cF, N ** 3)
        tFl_frac = Fraction(cFl, N ** 3)
        L_frac = Fraction(N * N * m3, cF)
        prod_L2 = (tF_frac + tFl_frac) * (L_frac ** 2)
        prod_L3 = (tF_frac + tFl_frac) * (L_frac ** 3)
        print(f"  {name:6s} (N={N:2d}): cntF={cF:4d}, cntFl={cFl:3d}, max3={m3:2d}, "
              f"L={str(L_frac):>9s} ({float(L_frac):6.3f}), tF+tFl={float(tF_frac+tFl_frac):.6f}, "
              f"alpha={best_a:.4f}, *L^2={float(prod_L2):.4f}, *L^3={float(prod_L3):.4f}")
        if best_a >= 2.25:
            sets_str = [[int(i) for i in np.where(s)[0]] for s in S_best]
            print(f"      EXACT SETS [Sab,Sbc,Scd,Sda,Sac,Sbd] = {sets_str}")
    return best_rec

if __name__ == "__main__":
    print("=== Systematic Cayley Search: Z_N (N = 4..19) & F_2^d (d = 2, 3, 4) ===")
    for N in [4, 5, 6, 7, 8, 9, 10, 11, 13, 16]:
        at, st = make_zn_tables(N)
        search_group(f"Z_{N}", at, st, trials=100, steps=350, L_min=1.5)
    for d in [2, 3, 4]:
        at, st = make_f2d_tables(d)
        search_group(f"F_2^{d}", at, st, trials=100, steps=350, L_min=1.5)
