#!/usr/bin/env python3
"""
Probe 2B: Deep characterization of C4 and C5 sign-flipping:
  - Pure C4 and C5 (no diagonals) under 2-face cap L2 and proper (k-1)-face cap L_prop
  - Diagonal-preserving C4 and C5 (F XOR C_k)
  - Exact algebraic & optimization probe for when sign-flipping FAILS vs SUCCEEDS!
"""
import math
import numpy as np


def eval_pure_cycle(E_list, f_uniform_red=True):
    """
    Given k bipartite adjacency matrices E_0, ..., E_{k-1} of shape (n, n),
    compute exact t (all-red C_k density), u (all-blue C_k density),
    L2 (max 2-face cap of uniform weak law on red C_k),
    and L_prop (max (k-1)-face cap of uniform weak law on red C_k).
    """
    k = len(E_list)
    n = E_list[0].shape[0]
    R = E_list[0].astype(np.float64)
    B = (1 - E_list[0]).astype(np.float64)
    for j in range(1, k):
        R = R @ E_list[j].astype(np.float64)
        B = B @ (1 - E_list[j]).astype(np.float64)
    red_cnt = np.trace(R)
    blue_cnt = np.trace(B)
    t = red_cnt / (n ** k)
    u = blue_cnt / (n ** k)
    if red_cnt == 0:
        return t, u, float("inf"), float("inf")

    L2 = 1.0
    for j in range(k):
        M = np.eye(n)
        for step in range(1, k):
            M = M @ E_list[(j + step) % k].astype(np.float64)
        counts_j = E_list[j].astype(np.float64) * M.T
        L2 = max(L2, (counts_j.max() / red_cnt) * (n * n))

    L_prop = 1.0
    for j in range(k):
        M = np.eye(n)
        for step in range(1, k - 1):
            M = M @ E_list[(j + step) % k].astype(np.float64)
        valid_ends = M > 0
        common = E_list[(j - 1) % k].astype(np.float64) @ E_list[j].astype(np.float64)
        max_ext = (common * valid_ends.T).max()
        L_prop = max(L_prop, (max_ext / red_cnt) * (n ** (k - 1)))

    return t, u, L2, L_prop


def test_structured_families():
    print("=== 1. STRUCTURED FAMILIES FOR PURE C4 AND C5 ===")
    # Family A: Half-graph (strict order on Blue => u = 0)
    for k in (4, 5):
        print(f"\n[Half-graph, pure C_{k}, u=0]:")
        for n in (4, 8, 16):
            # Red: a >= b; Blue: a < b
            H = np.triu(np.ones((n, n), dtype=np.int8)).T  # H[i,j]=1 iff i>=j
            t, u, L2, Lp = eval_pure_cycle([H] * k)
            print(f"  n={n:2d}: t={t:.6f}, u={u:.1f}, L2={L2:.1f}, Lp={Lp:.1f}, log(t)/log(L2)={math.log(t)/math.log(L2):.3f}, log(t)/log(Lp)={math.log(t)/math.log(Lp):.3f}")

    # Family B: Bipartite-Blue on C5 (Blue iff parity differs => u = 0, Red iff parity same)
    # Plus half-graph INSIDE each parity class!
    print("\n[Parity + Half-graph on C_5, u=0]:")
    for m in (2, 4, 8):
        n = 2 * m
        E = np.zeros((n, n), dtype=np.int8)
        for i in range(n):
            for j in range(n):
                # Same parity AND i//2 >= j//2 => Red; else Blue
                # Wait: if Blue allows same parity with i//2 < j//2, can Blue have a C_5?
                # A blue C_5 must have an EVEN number of parity switches (0, 2, or 4).
                # If 0 switches: all same parity, requires strict increasing i//2 < j//2 < ... < i//2, IMPOSSIBLE!
                # If 2 or 4 switches: possible! Let's check!
                if (i % 2 == j % 2) and (i // 2 >= j // 2):
                    E[i, j] = 1
        t, u, L2, Lp = eval_pure_cycle([E] * 5)
        print(f"  n={n:2d}: t={t:.6f}, u={u:.6f}, L2={L2:.1f}, Lp={Lp:.1f}")

    # Family C: Complement-shifted / cyclic-group C4 & C5
    # On Z_n: Red iff (b - a) in S_j
    print("\n[Cyclic group Z_n with interval Red sets on C_4 & C_5]:")
    for k in (4, 5):
        for n in (7, 11, 17):
            # Red iff (j - i) % n in {0, 1, ..., r-1}
            # Choose r so that Blue has small or zero C_k? No, for interval of length r < n/k?
            # If Blue is {0, 1, ..., b-1} with k*b < n and 0 not in Blue => Blue is {1,...,b},
            # then sum of k elements of {1,...,b} is in [k, kb] < n, so NEVER 0 mod n => u = 0!!
            b = (n - 1) // k
            E = np.zeros((n, n), dtype=np.int8)
            for i in range(n):
                for j in range(n):
                    diff = (j - i) % n
                    if not (1 <= diff <= b):
                        E[i, j] = 1
            t, u, L2, Lp = eval_pure_cycle([E] * k)
            print(f"  C_{k} Z_{n:2d} (blue_step=1..{b}): t={t:.5f}, u={u:.5f}, L2={L2:.2f}, Lp={Lp:.2f}")


def test_annealing_pure_cycle(k: int, n: int, restarts: int = 30, steps: int = 800, seed: int = 6710):
    """
    Simulated annealing to MINIMIZE (t + u) * L_prop^2 (and check if u=0 with tiny t*L_prop^2 is possible)
    on n x n x ... x n k-partite graphs.
    """
    rng = np.random.default_rng(seed + 100 * k + n)
    best_score = float("inf")
    best_info = None

    for _ in range(restarts):
        p = rng.uniform(0.25, 0.75)
        E = [(rng.random((n, n)) < p).astype(np.int8) for _ in range(k)]
        t, u, L2, Lp = eval_pure_cycle(E)
        if not math.isfinite(Lp):
            continue
        cur = (t + u) * (Lp ** 2)
        for step in range(steps):
            j = int(rng.integers(0, k))
            a = int(rng.integers(0, n))
            b = int(rng.integers(0, n))
            E[j][a, b] ^= 1
            nt, nu, nL2, nLp = eval_pure_cycle(E)
            if not math.isfinite(nLp):
                E[j][a, b] ^= 1
                continue
            nxt = (nt + nu) * (nLp ** 2)
            temp = 0.05 * ((1 - step / steps) ** 2) + 1e-5
            if nxt < cur or rng.random() < math.exp((cur - nxt) / temp):
                cur = nxt
                t, u, L2, Lp = nt, nu, nL2, nLp
                if cur < best_score:
                    best_score = cur
                    best_info = (t, u, L2, Lp)
            else:
                E[j][a, b] ^= 1
    return best_score, best_info


def test_c4_cauchy_schwarz_vs_c3():
    """
    EXACT ALGEBRAIC PROBE: Why does C_3's proof fail on C_4, and when does C_4 SUCCEED?
    In C_4 (A-B-C-D-A):
      Let f(a,b,c,d) be supported on red C_4 with ALL 3-face caps <= L * mu^3.
      Consider the 2-path matrix P_R(a, c) = mu_B({b : ab red, bc red})
      and Q_R(a, c) = mu_D({d : ad red, dc red}),
      and blue 2-path matrices P_B(a, c) = mu_B({b : ab blue, bc blue}),
      Q_B(a, c) = mu_D({d : ad blue, dc blue}).
      Then:
        t = E_{a,c}[ P_R(a,c) * Q_R(a,c) ]
        u = E_{a,c}[ P_B(a,c) * Q_B(a,c) ]
      WAIT A SECOND!! LOOK AT THAT IDENTITY FOR C_4:
        t = <P_R, Q_R>_{L2(mu_A x mu_C)}
        u = <P_B, Q_B>_{L2(mu_A x mu_C)}
      AND WHAT IS P_R(a,c) + P_B(a,c)?
        P_R(a,c) + P_B(a,c) = 1 - mu_B({b : ab, bc have OPPOSITE colors})!
      NOW CHECK: Can P_R(a,c)*Q_R(a,c) == 0 AND P_B(a,c)*Q_B(a,c) == 0 simultaneously?!
      YES — IF for every (a,c), EITHER:
        - ab and bc ALWAYS have opposite colors (so P_R = P_B = 0), which is IMPOSSIBLE since
          f is supported on red C_4 so E_f[P_R(a,c) Q_R(a,c)] > 0!
      WAIT A MINUTE!! What if we choose B and D so that:
        For almost all (a,c):
          P_R(a,c) = 0 OR Q_R(a,c) = 0   (killing t!), AND
          P_B(a,c) = 0 OR Q_B(a,c) = 0   (killing u!)?
      CHECK HOW THAT HAPPENS!
      Let A = C = [m] (size m), and let B = {0,1}^m? No, even simpler:
      For each (a,c):
        - To make P_R(a,c) = 0 and P_B(a,c) = 0: we just need N_R^B(c) = B \ N_R^B(a) (complements in B)!
          As we proved earlier, that only allows 2 types of vertices in A U C!
        - To make P_R(a,c) = 0 and Q_B(a,c) = 0:
          * P_R(a,c) = 0 means N_R^B(a) and N_R^B(c) are DISJOINT in B;
          * Q_B(a,c) = 0 means N_R^D(a) U N_R^D(c) = D (they COVER D!).
      HOLD EVERYTHING!! STOP!!
      LOOK AT THOSE TWO CONDITIONS ON (a, c):
        1. N_R^B(a) cap N_R^B(c) = empty  (NO red 2-path A-B-C)
        2. N_R^D(a) U   N_R^D(c) = D      (NO blue 2-path A-D-C)
      TEST THIS!! Take A = B = C = D = {0, 1}^d (size N = 2^d)!!
      Wait: if (a, c) has N_R^B(a) cap N_R^B(c) = empty for almost all (a,c), then average |N_R^B(a)| <= sqrt(N) or small?
      NO! What if N_R^B(a) = {b : b <= a} (half-graph) and N_R^B(c) = {b : b >= c}?!
      Then for a < c: N_R^B(a) cap N_R^B(c) = empty (P_R(a,c) = 0)!
      And on D: N_R^D(a) = {d : d >= a} and N_R^D(c) = {d : d <= c} => for a < c, N_R^D(a) U N_R^D(c) = D (Q_B(a,c) = 0)!
      And for a > c: by symmetry, Q_R(a,c) = 0 AND P_B(a,c) = 0!!
      THAT'S LITERALLY THE HALF-GRAPH WE JUST FOUND!!

      NOW TEST THE 2D / d-DIMENSIONAL PRODUCT OF THIS EXACT MECHANISM!!
      Can we use d coordinates to make t = exp(-Theta(d^2)) while L_prop = exp(O(d))?!
      Let's test BOTH:
      (i) Taking A = B = C = D = {0,1}^d with threshold / ball / sphere on B and D!
      (ii) Taking A = B = C = D = [m]^d with sum_k a_k <= sum_k b_k (1D projection => still poly!)
      vs coordinatewise b_k <= a_k (Wait: if Red_AB is coordinatewise b_k <= a_k, then Blue_AB is
      "exists k: b_k > a_k", which HAS tons of blue C_4's!).
      Let's verify coordinatewise vs 1D threshold in Python!
    """
    print("\n=== 2. TESTING d-DIM COORDINATEWISE ORDER ON C4 ===")
    for d in (2, 3, 4):
        N = 2 ** d
        # Red_AB(a,b) iff b <= a coordinatewise (submask)
        E_le = np.array([[(b & a) == b for b in range(N)] for a in range(N)], dtype=np.int8)
        t, u, L2, Lp = eval_pure_cycle([E_le, E_le, E_le, E_le])
        print(f"  d={d} (N={N:2d}) coordinatewise submask: t={t:.6f}, u={u:.6f}, L2={L2:.2f}, Lp={Lp:.2f}")

    # Test 2: Exact complementary-2-path obstruction with DIFFERENT B and D!
    # Put B = {0,1}^d, D = {0,1}^d, A = C = {0,1}^d.
    # For a in A, c in C: we want P_R(a,c)=0 OR Q_R(a,c)=0, AND P_B(a,c)=0 OR Q_B(a,c)=0.
    # Try: Red_AB = (a & b == 0), Red_BC = (b & c != 0), etc.
    print("\n=== 3. TESTING SIMULATED ANNEALING ON PURE C4 & C5 (n=4, 5, 6) ===")
    for k in (4, 5):
        for n in (4, 5):
            sc, info = test_annealing_pure_cycle(k, n, restarts=25, steps=600)
            print(f"  C_{k}, n={n}: min (t+u)*Lp^2 = {sc:.5f}, (t,u,L2,Lp) = {tuple(round(x, 5) for x in info)}")


def main():
    test_structured_families()
    test_c4_cauchy_schwarz_vs_c3()


if __name__ == "__main__":
    main()
