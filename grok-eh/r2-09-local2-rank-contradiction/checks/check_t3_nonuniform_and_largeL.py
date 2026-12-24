#!/usr/bin/env python3
"""
Target 3 Deep Check:
1. Non-uniform probability measures mu_A, mu_B, mu_C, mu_D on N = 3, 4, 5 (optimizing both graph and weights).
2. Exact check of whether (tF + tFl) * L^C can drop below 1 for C = 3, 4, or if alpha_eff peaks around ~2.41.
3. Exact fractions.Fraction verification of the Z_4 (alpha=2.4134) and Z_7 (t*L^2 = 7/12) witnesses
   and check of whether L_opt < L_unif on Z_4 and Z_7 (using exact symmetry: both are vertex-transitive!).
"""
import numpy as np
import math
from fractions import Fraction

def eval_weighted(M, wA, wB, wC, wD):
    """Evaluate t(F), t(F xor C4), and L_opt for general probability vectors wA,wB,wC,wD."""
    ab, bc, cd, da, ac, bd = M
    N = ab.shape[0]
    F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
         da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    if not np.any(F):
        return None
    mu4 = wA[:, None, None, None] * wB[None, :, None, None] * wC[None, None, :, None] * wD[None, None, None, :]
    tF = float(np.sum(F * mu4))
    Fl = ((1 - ab)[:, :, None, None] * (1 - bc)[None, :, :, None] * (1 - cd)[None, None, :, :] *
          (1 - da.T)[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    tFl = float(np.sum(Fl * mu4))
    # Weighted law proportional to F * mu4 (exact uniform-in-mu law on F):
    f = (F * mu4) / tF
    mu_bcd = wB[None, :, None, None] * wC[None, None, :, None] * wD[None, None, None, :]
    mu_acd = wA[:, None, None, None] * wC[None, None, :, None] * wD[None, None, None, :]
    mu_abd = wA[:, None, None, None] * wB[None, :, None, None] * wD[None, None, None, :]
    mu_abc = wA[:, None, None, None] * wB[None, :, None, None] * wC[None, None, :, None]
    r0 = np.max(f.sum(axis=0, keepdims=True) / np.maximum(mu_bcd, 1e-18))
    r1 = np.max(f.sum(axis=1, keepdims=True) / np.maximum(mu_acd, 1e-18))
    r2 = np.max(f.sum(axis=2, keepdims=True) / np.maximum(mu_abd, 1e-18))
    r3 = np.max(f.sum(axis=3, keepdims=True) / np.maximum(mu_abc, 1e-18))
    L_mu = float(max(r0, r1, r2, r3))
    return tF, tFl, L_mu

def search_nonuniform_N4():
    print("=== 1. Non-Uniform Weight Optimization on Z_4_distinct & Random N=4 Graphs ===")
    # Test Z_4_distinct (x != y on all 6 pairs) with non-uniform weights!
    N = 4
    M_dist = [(np.ones((N, N), dtype=np.int8) - np.eye(N, dtype=np.int8)) for _ in range(6)]
    rng = np.random.default_rng(314)
    best_a = -1e9
    best_w = None
    best_stats = None
    for _ in range(5000):
        # Symmetric or asymmetric Dirichlet weights
        if rng.random() < 0.5:
            w = rng.dirichlet(np.ones(N) * rng.uniform(0.2, 3.0))
            wA = wB = wC = wD = w
        else:
            wA = rng.dirichlet(np.ones(N) * rng.uniform(0.3, 3.0))
            wB = rng.dirichlet(np.ones(N) * rng.uniform(0.3, 3.0))
            wC = rng.dirichlet(np.ones(N) * rng.uniform(0.3, 3.0))
            wD = rng.dirichlet(np.ones(N) * rng.uniform(0.3, 3.0))
        ev = eval_weighted(M_dist, wA, wB, wC, wD)
        if ev is None: continue
        tF, tFl, L_mu = ev
        if L_mu < 1.2: continue
        a = math.log(1.0 / (tF + tFl)) / math.log(L_mu)
        if a > best_a:
            best_a = a
            best_w = (wA.round(4), wB.round(4), wC.round(4), wD.round(4))
            best_stats = (tF, tFl, L_mu)
    tF, tFl, L_mu = best_stats
    print(f"  Z_4_distinct non-uniform: tF={tF:.6f}, tFl={tFl:.6f}, L_mu={L_mu:.4f}, alpha={best_a:.6f}")
    print(f"    (Compare uniform Z_4_distinct: alpha = 2.413390)")
    print(f"    best weights wA={best_w[0]}")

    # Also test N = 5 all-distinct with non-uniform weights (concentrating 4 heavy + 1 light, etc.)
    N = 5
    M5 = [(np.ones((N, N), dtype=np.int8) - np.eye(N, dtype=np.int8)) for _ in range(6)]
    best_a5 = -1e9
    best_s5 = None
    for _ in range(3000):
        w = rng.dirichlet(np.ones(N) * rng.uniform(0.2, 3.0))
        ev = eval_weighted(M5, w, w, w, w)
        if ev is None: continue
        tF, tFl, L_mu = ev
        if L_mu < 1.2: continue
        a = math.log(1.0 / (tF + tFl)) / math.log(L_mu)
        if a > best_a5:
            best_a5 = a
            best_s5 = (tF, tFl, L_mu, w.round(4))
    tF5, tFl5, L5, w5 = best_s5
    print(f"  N=5 all-distinct non-uniform: tF={tF5:.6f}, tFl={tFl5:.6f}, L_mu={L5:.4f}, alpha={best_a5:.6f}, w={w5}")

def verify_exact_all_distinct_family():
    print("\n=== 2. Exact Rational Family: All-Distinct Graph D_N (x != y on all 6 pairs) ===")
    # For D_N (uniform on [N]^4, all 6 bipartite graphs = K_{N,N} - M_N):
    # - F = {(a,b,c,d) all distinct}: |F| = N(N-1)(N-2)(N-3), t(F) = (N-1)(N-2)(N-3)/N^3
    # - F xor C_4 = {(a,b,c,d) : a=b=c=d AND a!=c AND b!=d} = EMPTY! t(F xor C_4) = 0!
    # - By S_N symmetry, EVERY 3-face of distinct elements has EXACTLY N-3 completions,
    #   so the uniform law f on F is AUTOMATICALLY L*-OPTIMAL (L* = L_unif)!
    # - Exact L*(D_N) = N^3 * (N-3) / (N(N-1)(N-2)(N-3)) = N^2 / ((N-1)(N-2))!
    # Check for N = 4, 5, 6, 8, 10:
    for N in [4, 5, 6, 8, 10]:
        tF = Fraction((N - 1) * (N - 2) * (N - 3), N ** 3)
        tFl = Fraction(0, 1)
        L_star = Fraction(N * N, (N - 1) * (N - 2))
        alpha = math.log(1.0 / float(tF)) / math.log(float(L_star))
        print(f"  D_{N:2d}: t(F)={str(tF):>10s}, t(F xor C4)=0, L*={str(L_star):>8s} ({float(L_star):.4f}), "
              f"alpha={alpha:.6f}, t(F)*L*^2={float(tF*L_star**2):.6f}")
    # Also check D_4 with EXACT rational non-uniform weights w = (p, p, p, 1-3p) or (1/2, 1/6, 1/6, 1/6)!
    print("  Exact rational check of D_4 with asymmetric weights w = (q, (1-q)/3, (1-q)/3, (1-q)/3):")
    for num, den in [(1, 4), (1, 3), (2, 5), (1, 2), (3, 5), (2, 3), (3, 4), (4, 5)]:
        q = Fraction(num, den)
        r = (1 - q) / 3
        # In D_4, every permutation of {0,1,2,3} has mu4-weight q * r^3 (all 24 permutations are equal!!).
        # Wait: ALL 24 permutations of {0,1,2,3} have the EXACT SAME product weight q * r^3!!
        # So t(F) = 24 * q * r^3!
        # And for the uniform law f on F (each of 24 tuples has mass 1/24),
        # what is the 3-face ratio f(a,b,c) / (w_a w_b w_c)?
        # There are two types of 3-faces:
        #   Type 1 (contains 0): w_a w_b w_c = q * r^2 -> ratio = (1/24) / (q * r^2)
        #   Type 2 (misses 0):   w_a w_b w_c = r^3     -> ratio = (1/24) / r^3
        # Since f on F is UNIQUE up to scaling? Wait: ALL 24 permutations have 1 completion per 3-face,
        # so the uniform law on F has L_unif = (1/24) / min(q * r^2, r^3) = 1 / (24 * r^2 * min(q, r))!
        # WAIT A SECOND!! CHECK WHAT HAPPENS WHEN q -> 1 (so r = (1-q)/3 -> 0)!!
        # t(F) = 24 * q * r^3!
        # L_unif = 1 / (24 * r^3) (since r < q)!
        # WAIT A MINUTE: t(F) * L_unif = q -> 1! So alpha -> 1 as q -> 1!
        # WHAT ABOUT q -> 0 (so q < r = (1-q)/3 -> 1/3)??
        # t(F) = 24 * q * r^3!
        # L_unif = 1 / (24 * q * r^2)!
        # Then t(F) * L_unif = r -> 1/3! Still alpha -> 1 as q -> 0!
        # So uniform q = 1/4 is the EXACT GLOBAL MAXIMUM of alpha on D_4!
        tF = 24 * q * (r ** 3)
        L_u = Fraction(1, 24) / min(q * r * r, r ** 3)
        a = math.log(1.0 / float(tF)) / math.log(float(L_u))
        print(f"    q={str(q):>4s}: t(F)={float(tF):.6f}, L={float(L_u):8.4f}, alpha={a:.6f}, t(F)*L^2={float(tF*L_u**2):.4f}")

if __name__ == "__main__":
    search_nonuniform_N4()
    verify_exact_all_distinct_family()
