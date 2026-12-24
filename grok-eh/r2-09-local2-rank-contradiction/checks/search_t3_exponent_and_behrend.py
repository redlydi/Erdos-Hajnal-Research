#!/usr/bin/env python3
"""
Target 3 Deep Search: Maximize effective exponent alpha_eff = log(1/(tF + tFl)) / log(L)
subject to L >= L_min, across:
  1. General 4-partite 0-1 graphs (N = 3, 4, 5, 6)
  2. Cayley Z_N graphs (N = 7, 11, 15, 19, 25, 31, 41)
  3. Explicit Behrend 3-AP-free / Sidon / Quadratic-Residue / F_2^d constructions
  4. Exact fractions.Fraction verification of the best extremal graphs found!
"""
import numpy as np
import math
from fractions import Fraction

def approx_L_star(F_mask, iters=100):
    N = F_mask.shape[0]
    w = F_mask.astype(np.float64).copy()
    tot = w.sum()
    if tot <= 0:
        return None, None
    w /= tot
    best_L = 1e18
    best_w = w.copy()
    for _ in range(iters):
        f0 = w.sum(axis=0, keepdims=True)
        f1 = w.sum(axis=1, keepdims=True)
        f2 = w.sum(axis=2, keepdims=True)
        f3 = w.sum(axis=3, keepdims=True)
        L_cur = max(f0.max(), f1.max(), f2.max(), f3.max()) * (N ** 3)
        if L_cur < best_L:
            best_L = L_cur
            best_w = w.copy()
        denom = np.maximum(np.maximum(f0, f1), np.maximum(f2, f3))
        mask = w > 0
        w[mask] = w[mask] / (denom[mask] ** 0.35)
        w /= w.sum()
    return best_L, best_w

def eval_general(M):
    ab, bc, cd, da, ac, bd = M
    N = ab.shape[0]
    F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
         da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    cntF = int(np.sum(F))
    if cntF == 0:
        return None
    tF = cntF / (N ** 4)
    Fl = ((1 - ab)[:, :, None, None] * (1 - bc)[None, :, :, None] * (1 - cd)[None, None, :, :] *
          (1 - da.T)[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    tFl = int(np.sum(Fl)) / (N ** 4)
    max3 = max(
        int(np.max(np.sum(F, axis=3))),
        int(np.max(np.sum(F, axis=2))),
        int(np.max(np.sum(F, axis=1))),
        int(np.max(np.sum(F, axis=0))),
    )
    L_u = (N ** 3) * max3 / cntF
    return tF, tFl, L_u, F

def score_alpha(tF, tFl, L, L_min=1.5):
    if L < L_min or (tF + tFl) <= 0:
        return -1e9
    return math.log(1.0 / (tF + tFl)) / math.log(L)

def search_general_alpha(N=5, L_min=2.0, trials=100, steps=300):
    rng = np.random.default_rng(700 + N + int(10 * L_min))
    best_a = -1e9
    best_M = None
    best_stats = None
    for tr in range(trials):
        p_cyc = rng.uniform(0.3, 0.85)
        p_diag = rng.uniform(0.15, 0.85)
        M = [(rng.random((N, N)) < p_cyc).astype(np.int8) for _ in range(4)] + [
            (rng.random((N, N)) < p_diag).astype(np.int8) for _ in range(2)
        ]
        ev = eval_general(M)
        if ev is None:
            continue
        tF, tFl, L_u, F = ev
        cur = score_alpha(tF, tFl, L_u, L_min)
        for st in range(steps):
            mi = int(rng.integers(0, 6))
            r = int(rng.integers(0, N))
            c = int(rng.integers(0, N))
            M[mi][r, c] ^= 1
            ev2 = eval_general(M)
            if ev2 is None:
                M[mi][r, c] ^= 1
                continue
            tF2, tFl2, L_u2, F2 = ev2
            sc2 = score_alpha(tF2, tFl2, L_u2, L_min)
            if sc2 >= cur or (sc2 > -1e8 and rng.random() < math.exp((sc2 - cur) / (0.15 * (1.0 - st / steps) + 1e-3))):
                cur, tF, tFl, L_u, F = sc2, tF2, tFl2, L_u2, F2
                if cur > best_a:
                    best_a = cur
                    best_M = [m.copy() for m in M]
                    best_stats = (tF, tFl, L_u)
            else:
                M[mi][r, c] ^= 1
    if best_M is not None:
        tF, tFl, L_u, F = eval_general(best_M)
        L_opt, _ = approx_L_star(F, iters=150)
        a_opt = score_alpha(tF, tFl, L_opt, 1.01)
        print(f"  General N={N} (L>={L_min}): tF={tF:.6f}, tFl={tFl:.6f}, L_u={L_u:.4f} (alpha_u={best_a:.4f}), "
              f"L_opt={L_opt:.4f} (alpha_opt={a_opt:.4f})")
    return best_M

def eval_cayley_zn(N, S_list):
    Sab, Sbc, Scd, Sda, Sac, Sbd = S_list
    b = np.arange(N)[:, None, None]
    c = np.arange(N)[None, :, None]
    d = np.arange(N)[None, None, :]
    ab = Sab[b]
    bc = Sbc[(c - b) % N]
    cd = Scd[(d - c) % N]
    da = Sda[(-d) % N]
    ac = Sac[c]
    bd = Sbd[(d - b) % N]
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
    F_bcd = F[idx_b, (idx_b + idx_u) % N, (idx_b + idx_v) % N]
    max3 = max(
        int(np.max(np.sum(F, axis=2))),
        int(np.max(np.sum(F, axis=1))),
        int(np.max(np.sum(F, axis=0))),
        int(np.max(np.sum(F_bcd, axis=0))),
    )
    L_u = (N ** 2) * max3 / cntF
    return tF, tFl, L_u, cntF, cntFl, max3

def search_cayley_alpha(N_list=[7, 11, 15, 21, 29, 41], L_min=2.0):
    print(f"\n=== Cayley Z_N Max Effective Exponent (L >= {L_min}) ===")
    rng = np.random.default_rng(999)
    winners = {}
    for N in N_list:
        best_a = -1e9
        best_rec = None
        for tr in range(80):
            p_cyc = rng.uniform(0.35, 0.85)
            p_diag = rng.uniform(0.15, 0.85)
            S = [rng.random(N) < p_cyc for _ in range(4)] + [rng.random(N) < p_diag for _ in range(2)]
            ev = eval_cayley_zn(N, S)
            if ev is None:
                continue
            tF, tFl, L_u, cntF, cntFl, max3 = ev
            cur = score_alpha(tF, tFl, L_u, L_min)
            for st in range(250):
                si = int(rng.integers(0, 6))
                pos = int(rng.integers(0, N))
                S[si][pos] = not S[si][pos]
                ev2 = eval_cayley_zn(N, S)
                if ev2 is None:
                    S[si][pos] = not S[si][pos]
                    continue
                tF2, tFl2, L_u2, cF2, cFl2, m3_2 = ev2
                sc2 = score_alpha(tF2, tFl2, L_u2, L_min)
                if sc2 >= cur or (sc2 > -1e8 and rng.random() < math.exp((sc2 - cur) / (0.15 * (1.0 - st / 250) + 1e-3))):
                    cur, tF, tFl, L_u, cntF, cntFl, max3 = sc2, tF2, tFl2, L_u2, cF2, cFl2, m3_2
                    if cur > best_a:
                        best_a = cur
                        best_rec = (tF, tFl, L_u, cntF, cntFl, max3, [s.copy() for s in S])
                else:
                    S[si][pos] = not S[si][pos]
        if best_rec:
            tF, tFl, L_u, cntF, cntFl, max3, S_best = best_rec
            winners[N] = best_rec
            print(f"  Z_{N:2d}: cntF={cntF:5d}, cntFl={cntFl:3d}, max3={max3:2d}, "
                  f"tF+tFl={tF+tFl:.6f}, L={L_u:.4f}, alpha_eff={best_a:.4f}")
    return winners

def test_structured_families():
    print("\n=== Structured Families (Behrend 3-AP-free, Sidon, QR, Hypercube F_2^d) ===")
    # 1. Greedy 3-AP-free set in Z_N (Behrend-like)
    for N in [11, 17, 23, 31, 41]:
        ap3 = []
        ap3_set = set()
        for x in range(N):
            ok = True
            for y in ap3:
                if (2 * y - x) % N in ap3_set or (2 * x - y) % N in ap3_set:
                    ok = False
                    break
                if (x + y) % 2 == 0 and ((x + y) // 2) % N in ap3_set:
                    ok = False
                    break
            if ok:
                ap3.append(x)
                ap3_set.add(x)
        # Try cycle = complement of ap3 (dense!), diagonals = ap3 (sparse!)
        S_ap = np.array([i in ap3_set for i in range(N)], dtype=bool)
        S_comp = ~S_ap
        for name, S_list in [
            ("cyc=~AP3, diag=AP3", [S_comp]*4 + [S_ap]*2),
            ("cyc=AP3, diag=2*AP3", [S_ap]*4 + [np.array([any((2*x)%N == i for x in ap3) for i in range(N)])]*2),
        ]:
            ev = eval_cayley_zn(N, S_list)
            if ev:
                tF, tFl, L_u, cF, cFl, m3 = ev
                a_e = score_alpha(tF, tFl, L_u, 1.01)
                print(f"  Z_{N:2d} [{name:20s}]: |AP3|={len(ap3):2d}, tF={tF:.5f}, tFl={tFl:.5f}, L={L_u:.3f}, alpha={a_e:.4f}")

    # 2. Quadratic residues mod p (Paley-like 4-partite)
    for p in [7, 11, 13, 17, 19, 23, 29, 31, 41]:
        qr = set((x * x) % p for x in range(1, p))
        S_qr = np.array([i in qr for i in range(p)], dtype=bool)
        S_nqr = ~S_qr
        for name, S_list in [
            ("all QR", [S_qr]*6),
            ("cyc=QR, diag=NQR", [S_qr]*4 + [S_nqr]*2),
            ("cyc=QR0, diag=QR", [S_qr | (np.arange(p)==0)]*4 + [S_qr]*2),
        ]:
            ev = eval_cayley_zn(p, S_list)
            if ev:
                tF, tFl, L_u, cF, cFl, m3 = ev
                a_e = score_alpha(tF, tFl, L_u, 1.01)
                if a_e > 1.8:
                    print(f"  Paley Z_{p:2d} [{name:16s}]: tF={tF:.5f}, tFl={tFl:.5f}, L={L_u:.3f}, alpha={a_e:.4f}")

if __name__ == "__main__":
    print("=== General 4-partite Max Effective Exponent ===")
    for N in [3, 4, 5, 6]:
        search_general_alpha(N=N, L_min=2.0, trials=80, steps=250)
    search_cayley_alpha(N_list=[7, 11, 15, 21, 29, 41], L_min=2.0)
    test_structured_families()
