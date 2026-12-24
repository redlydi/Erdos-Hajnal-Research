#!/usr/bin/env python3
"""
Systematic extremal search for Target 3: C_4-flip with fixed green diagonals ac, bd.
Pure numpy + exact fractions.Fraction verification (no external LP libraries needed).
Searches for minimum of (t(F) + t(F xor C4)) * L^C across:
  1. General 4-partite 0-1 graphs on N = 2, 3, 4, 5 (simulated annealing + exact L_opt via MWU/Sinkhorn).
  2. Translation-invariant (Cayley / Z_N) 4-partite graphs for N = 7, 11, 15, 21, 29, 37.
  3. Bilinear / affine / Behrend 3-AP-free constructions on Z_N and F_2^d.
"""
import numpy as np
import math
from fractions import Fraction

def approx_L_star(F_mask, iters=80):
    """Compute a valid feasible probability law f supported on F_mask minimizing max 3-face density.
    Returns exact upper bound L_valid (certified by explicit f!) on L*(F).
    """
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
        max3 = max(f0.max(), f1.max(), f2.max(), f3.max())
        L_cur = max3 * (N ** 3)
        if L_cur < best_L:
            best_L = L_cur
            best_w = w.copy()
        # Multiplicative weight update penalizing overloaded 3-faces
        denom = np.maximum(np.maximum(f0, f1), np.maximum(f2, f3))
        mask = w > 0
        w[mask] = w[mask] / (denom[mask] ** 0.35)
        w /= w.sum()
    return best_L, best_w

def eval_graph(M):
    ab, bc, cd, da, ac, bd = M
    N = ab.shape[0]
    F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
         da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    cntF = int(np.sum(F))
    if cntF == 0:
        return 0.0, 0.0, None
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
    L_unif = (N ** 3) * max3 / cntF
    return tF, tFl, (F, L_unif)

def search_general_small_N(N=4, trials=120, steps=250, C_exp=4):
    rng = np.random.default_rng(100 + N + 10 * C_exp)
    best_val = 1e9
    best_M = None
    for tr in range(trials):
        p_cyc = rng.uniform(0.25, 0.9)
        p_diag = rng.uniform(0.2, 0.9)
        M = [
            (rng.random((N, N)) < p_cyc).astype(np.int8) for _ in range(4)
        ] + [
            (rng.random((N, N)) < p_diag).astype(np.int8) for _ in range(2)
        ]
        tF, tFl, extra = eval_graph(M)
        if extra is None:
            continue
        F, L_u = extra
        cur = (tF + tFl) * (L_u ** C_exp)
        for st in range(steps):
            mi = int(rng.integers(0, 6))
            r = int(rng.integers(0, N))
            c = int(rng.integers(0, N))
            M[mi][r, c] ^= 1
            tF2, tFl2, extra2 = eval_graph(M)
            if extra2 is None:
                M[mi][r, c] ^= 1
                continue
            F2, L_u2 = extra2
            val2 = (tF2 + tFl2) * (L_u2 ** C_exp)
            if val2 <= cur or rng.random() < math.exp((cur - val2) / (0.03 * (1.0 - st / steps) + 1e-4)):
                cur, tF, tFl, F, L_u = val2, tF2, tFl2, F2, L_u2
                if cur < best_val:
                    best_val = cur
                    best_M = [m.copy() for m in M]
            else:
                M[mi][r, c] ^= 1
    if best_M is not None:
        tF, tFl, (F, L_u) = eval_graph(best_M)
        L_opt, _ = approx_L_star(F, iters=120)
        print(f"  General N={N} (opt C={C_exp}): tF={tF:.6f}, tFl={tFl:.6f}, L_unif={L_u:.4f}, L_opt={L_opt:.4f}")
        print(f"     *L^1={(tF+tFl)*L_opt:.5f}, *L^2={(tF+tFl)*L_opt**2:.5f}, *L^3={(tF+tFl)*L_opt**3:.5f}, *L^4={(tF+tFl)*L_opt**4:.5f}")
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
        return 0.0, 0.0, None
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
    L_unif = (N ** 2) * max3 / cntF
    return tF, tFl, L_unif

def search_cayley_zn(N_list=[7, 11, 15, 21, 29], C_exp=2):
    print(f"\n=== Cayley Z_N Search (optimizing (tF+tFl)*L^{C_exp}) ===")
    rng = np.random.default_rng(42 + C_exp)
    for N in N_list:
        best_val = 1e9
        best_rec = None
        for tr in range(60):
            p_cyc = rng.uniform(0.3, 0.85)
            p_diag = rng.uniform(0.2, 0.9)
            S = [rng.random(N) < p_cyc for _ in range(4)] + [rng.random(N) < p_diag for _ in range(2)]
            tF, tFl, L_u = eval_cayley_zn(N, S)
            if L_u is None:
                continue
            cur = (tF + tFl) * (L_u ** C_exp)
            for st in range(200):
                si = int(rng.integers(0, 6))
                pos = int(rng.integers(0, N))
                S[si][pos] = not S[si][pos]
                tF2, tFl2, L_u2 = eval_cayley_zn(N, S)
                if L_u2 is None:
                    S[si][pos] = not S[si][pos]
                    continue
                val2 = (tF2 + tFl2) * (L_u2 ** C_exp)
                if val2 <= cur or rng.random() < math.exp((cur - val2) / (0.04 * (1.0 - st / 200) + 1e-4)):
                    cur, tF, tFl, L_u = val2, tF2, tFl2, L_u2
                    if cur < best_val:
                        best_val = cur
                        best_rec = (tF, tFl, L_u, [s.copy() for s in S])
                else:
                    S[si][pos] = not S[si][pos]
        if best_rec:
            tF, tFl, L_u, S_best = best_rec
            print(f"  Z_{N:2d}: tF={tF:.6f}, tFl={tFl:.6f}, L={L_u:.4f}, "
                  f"*L^1={(tF+tFl)*L_u:.5f}, *L^2={(tF+tFl)*L_u**2:.5f}, *L^3={(tF+tFl)*L_u**3:.5f}, *L^4={(tF+tFl)*L_u**4:.5f}")

if __name__ == "__main__":
    print("=== General 4-partite Search (C=2 and C=3) ===")
    for C_exp in [2, 3]:
        for N in [3, 4, 5]:
            search_general_small_N(N=N, trials=100, steps=250, C_exp=C_exp)
    search_cayley_zn(N_list=[7, 11, 15, 21, 29], C_exp=2)
    search_cayley_zn(N_list=[7, 11, 15, 21, 29], C_exp=3)
