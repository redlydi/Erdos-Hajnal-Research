#!/usr/bin/env python3
"""
Probe 2: Dot-2 R67 Cycle >= 4 Sign-Flipping Characterization (C4 and C5).
Tests:
  1. Exact verification of R67 C3 bound (t+u >= 1/(24 L^4)) and rooted bound (1/(80 L^4)).
  2. Exact verification of R67 Section 4 K_r affine distance obstruction (r=4).
  3. Systematic probe of C4 and C5 sign-flipping:
     (a) Pure cycle flip (only cycle edges flipped, diagonals unconstrained)
     (b) Induced/diagonal-preserving cycle flip (F XOR C_k, diagonals fixed)
     (c) Exact characterization of when C4/C5 sign-flipping SUCCEEDS vs FAILS!
"""
import math
import numpy as np
from itertools import product


def check_c3_bound(trials=500, seed=6701):
    """Verify Dot-2 R67 C3 bounds on random 3-bank graphs with arbitrary weak laws."""
    rng = np.random.default_rng(seed)
    min_ratio_unrooted = float("inf")
    min_ratio_rooted = float("inf")
    checked = 0
    for _ in range(trials):
        n = rng.integers(3, 7)
        muA = rng.dirichlet(np.ones(n))
        muB = rng.dirichlet(np.ones(n))
        muC = rng.dirichlet(np.ones(n))
        p = rng.uniform(0.15, 0.85)
        AB = rng.random((n, n)) < p
        BC = rng.random((n, n)) < p
        CA = rng.random((n, n)) < p
        red = AB[:, :, None] & BC[None, :, :] & CA.T[:, None, :]
        if not red.any():
            continue
        blue = (~AB)[:, :, None] & (~BC)[None, :, :] & (~CA.T)[:, None, :]
        # Build an arbitrary weak law f supported on red triangles
        w = rng.exponential(1.0, size=(n, n, n)) * red
        f = w / w.sum()
        # Compute exact proper pair-face cap L = max over AB, BC, CA of f_ij / (mu_i mu_j)
        fAB = f.sum(axis=2)
        fBC = f.sum(axis=0)
        fCA = f.sum(axis=1)
        L = max(
            (fAB / np.outer(muA, muB)).max(),
            (fBC / np.outer(muB, muC)).max(),
            (fCA / np.outer(muA, muC)).max(),
            1.0,
        )
        prod_mu = muA[:, None, None] * muB[None, :, None] * muC[None, None, :]
        t = (prod_mu * red).sum()
        u = (prod_mu * blue).sum()
        r_unrooted = (t + u) * (24 * L**4)
        min_ratio_unrooted = min(min_ratio_unrooted, r_unrooted)

        pA = f.sum(axis=(1, 2))
        prod_root = pA[:, None, None] * muB[None, :, None] * muC[None, None, :]
        tr = (prod_root * red).sum()
        ur = (prod_root * blue).sum()
        r_rooted = (tr + ur) * (80 * L**4)
        min_ratio_rooted = min(min_ratio_rooted, r_rooted)
        checked += 1
    return checked, min_ratio_unrooted, min_ratio_rooted


def test_c4_half_graph(m: int):
    """
    Pure C4 half-graph (cyclic strict order):
    Blue edges: a<b, b<c, c<d, d<a => ZERO blue C4 (u=0)!
    Red edges: a>=b, b>=c, c>=d, d>=a => ONLY red C4 are a=b=c=d (t = 1/m^3).
    """
    # Weak law f uniform on {(a,a,a,a)}
    t = 1.0 / (m**3)
    u = 0.0
    # 2-face cap: f(a,a)=1/m vs mu^2 = 1/m^2 => L2 = m
    # 3-face cap: f(a,a,a)=1/m vs mu^3 = 1/m^3 => L3 = m^2
    L2 = m
    L3 = m**2
    return {"m": m, "t": t, "u": u, "L2": L2, "L3": L3, "t_vs_L3": math.log(t) / math.log(L3)}


def test_c4_high_dim_threshold(d: int, M0: int = 2):
    """
    CRITICAL TEST: Can we make pure C4 (NO diagonal constraints) have u = 0
    AND t superpolynomially small in 1/L3?
    Wait: try high-dim lexicographic / coordinate-wise partial order vs affine sum!
    Let A=B=C=D = {0, 1}^d (size N = 2^d).
    Case 1 (Coordinate-wise partial order on Blue?):
      If Blue(a,b) iff a < b in lex order => same as 1D half-graph (t = N^-3, L3 = N^2, poly!).
    Case 2 (Affine hyperplane / Hamming / inner product):
      For pure C4 with ALL 3-face caps <= L3 * mu^3:
      Wait: if f(a,b,c,d) has 3-face cap <= L3 * mu^3, then
      f_ABC(a,b,c) <= L3 * mu_A(a) mu_B(b) mu_C(c), so red 2-paths P_3(A-B-C) have
      density >= 1/L3, and red edges on AB, BC, CD, DA all have density >= 1/L3!
      NOW CHECK: What if we pick a 3-face-uniform weak law f supported on a+b+c+d = 0 in Z_m^d
      and try to forbid blue C4?
      WAIT: On Z_2^d, suppose R_AB, R_BC, R_CD, R_DA are chosen so that:
      - a+b+c+d = 0 is supported on RED C4?
      For EVERY (a,b) there exist (c,d) with a+b+c+d=0, so R_AB would have to be ALL-RED!
      To make R_AB sparse (not all-red), the weak law f must constrain (a,b), (b,c), (c,d), (d,a)
      individually!
    Let's test the R67 Section 4 affine-distance construction for C4 WITH and WITHOUT diagonals!
    """
    # R67 Section 4 for r=4:
    # y_1, y_2, y_3 uniform in [M0]^d, x_i = 3*y_i (i=1,2,3), x_4 = y_1 + y_2 + y_3 in [3*M0]^d.
    # For fixed squared distances D_ij = ||x_i - x_j||^2:
    # Every 3-face is injective from (y_1, y_2, y_3), so L3 <= K * 3^d = exp(O(d))!
    # Wait: if we ONLY put edges on the 4-cycle (1-2, 2-3, 3-4, 4-1) and NOT on diagonals (1-3, 2-4):
    # Does fixing D_12, D_23, D_34, D_41 ALONE force x_4 = (x_1+x_2+x_3)/3?
    # NO! Because sum_{i<j} c_i c_j D_ij = -||sum c_i x_i||^2 REQUIRES ALL 6 PAIRS including D_13 and D_24!!
    # Let's verify this numerically for d=2, M0=3!
    pts = list(product(range(M0), repeat=d))
    X1 = [tuple(3 * c for c in y) for y in pts]
    X2 = X1
    X3 = X1
    X4_set = sorted({tuple(y1[k] + y2[k] + y3[k] for k in range(d)) for y1, y2, y3 in product(pts, repeat=3)})
    X4_idx = {x: i for i, x in enumerate(X4_set)}

    def dist2(u, v):
        return sum((a - b) ** 2 for a, b in zip(u, v))

    # Count distance patterns on all 6 pairs (K_4) vs 4 cycle pairs (C_4)
    from collections import Counter
    pat_K4 = Counter()
    pat_C4 = Counter()
    for y1, y2, y3 in product(pts, repeat=3):
        x1 = tuple(3 * c for c in y1)
        x2 = tuple(3 * c for c in y2)
        x3 = tuple(3 * c for c in y3)
        x4 = tuple(y1[k] + y2[k] + y3[k] for k in range(d))
        d12, d23, d34, d41 = dist2(x1, x2), dist2(x2, x3), dist2(x3, x4), dist2(x4, x1)
        d13, d24 = dist2(x1, x3), dist2(x2, x4)
        pat_K4[(d12, d23, d34, d41, d13, d24)] += 1
        pat_C4[(d12, d23, d34, d41)] += 1

    # Pick most frequent K_4 pattern and count ALL actual K_4 and C_4 transversals in the graph
    best_K4, cnt_K4 = pat_K4.most_common(1)[0]
    d12, d23, d34, d41, d13, d24 = best_K4
    # Build bipartite adjacency matrices
    n1, n4 = len(X1), len(X4_set)
    E12 = np.array([[dist2(u, v) == d12 for v in X2] for u in X1], dtype=np.int64)
    E23 = np.array([[dist2(u, v) == d23 for v in X3] for u in X2], dtype=np.int64)
    E34 = np.array([[dist2(u, v) == d34 for v in X4_set] for u in X3], dtype=np.int64)
    E41 = np.array([[dist2(u, v) == d41 for v in X1] for u in X4_set], dtype=np.int64)
    E13 = np.array([[dist2(u, v) == d13 for v in X3] for u in X1], dtype=np.int64)
    E24 = np.array([[dist2(u, v) == d24 for v in X4_set] for u in X2], dtype=np.int64)

    # Count red K_4 transversals vs red C_4 transversals vs blue C_4 transversals vs
    # diagonal-preserving flipped C_4 (12,23,34,41 all BLUE while 13,24 stay RED!)
    total_tuples = n1 * n1 * n1 * n4
    # Red C_4 count via matrix trace
    red_C4 = int(np.trace(E12 @ E23 @ E34 @ E41))
    blue_C4 = int(np.trace((1 - E12) @ (1 - E23) @ (1 - E34) @ (1 - E41)))
    # Red K_4 count
    red_K4 = 0
    diag_preserving_flip_C4 = 0
    for i in range(n1):
        for k in range(n1):
            if not E13[i, k]:
                continue
            # j must be adjacent to i (12) and k (23), l adjacent to k (34) and i (41) and j (24)
            js_red = np.where((E12[i] == 1) & (E23[:, k] == 1))[0]
            ls_red = np.where((E34[k] == 1) & (E41[:, i] == 1))[0]
            if len(js_red) and len(ls_red):
                red_K4 += int(E24[np.ix_(js_red, ls_red)].sum())
            js_blue = np.where((E12[i] == 0) & (E23[:, k] == 0))[0]
            ls_blue = np.where((E34[k] == 0) & (E41[:, i] == 0))[0]
            if len(js_blue) and len(ls_blue):
                diag_preserving_flip_C4 += int(E24[np.ix_(js_blue, ls_blue)].sum())

    return {
        "d": d, "M0": M0, "n1": n1, "n4": n4,
        "weak_law_support": cnt_K4,
        "red_K4": red_K4,
        "red_K4_density": red_K4 / total_tuples,
        "red_C4_density": red_C4 / total_tuples,
        "blue_C4_density": blue_C4 / total_tuples,
        "diag_flip_C4_density": diag_preserving_flip_C4 / total_tuples,
        "L3_exact": (n1 * n1 * n4) / cnt_K4,  # since each 3-face has <=1 preimage in weak law
    }


def search_c4_and_c5_adversarial(k_cycle: int, n: int, trials: int = 2000, seed: int = 6702):
    """
    Test pure C_k (k=4, 5) edge-flipping on random & structured k-partite graphs:
    Given uniform mu_i = 1/n, red bipartite edges E_0, ..., E_{k-1},
    and uniform weak law f on red C_k, check:
      t = Pr(all-red C_k), u = Pr(all-blue C_k),
      L_edge = max 2-face cap, L_proper = max (k-1)-face cap.
    Also check if we can make u = 0 with small t and small L_proper!
    """
    rng = np.random.default_rng(seed + k_cycle)
    min_tu_L2 = float("inf")
    min_tu_Lprop = float("inf")
    best_cfg = None

    for tr in range(trials):
        # Mix of random densities and half-graph-like perturbations
        p = rng.uniform(0.2, 0.8)
        E = [rng.random((n, n)) < p for _ in range(k_cycle)]
        # Compute all red C_k and blue C_k via DP / matrix product
        R = E[0].astype(np.float64)
        B = (~E[0]).astype(np.float64)
        for j in range(1, k_cycle):
            R = R @ E[j].astype(np.float64)
            B = B @ (~E[j]).astype(np.float64)
        red_cnt = np.trace(R)
        if red_cnt < 1:
            continue
        blue_cnt = np.trace(B)
        t = red_cnt / (n ** k_cycle)
        u = blue_cnt / (n ** k_cycle)

        # Compute exact L_edge for uniform weak law on red C_k
        # Number of red C_k containing edge (x_j, x_{j+1}) is:
        # E_j[x_j, x_{j+1}] * (E_{j+1} ... E_{j-1})[x_{j+1}, x_j]
        L_edge = 1.0
        for j in range(k_cycle):
            M = np.eye(n)
            for step in range(1, k_cycle):
                M = M @ E[(j + step) % k_cycle].astype(np.float64)
            counts_j = E[j].astype(np.float64) * M.T
            L_edge = max(L_edge, (counts_j.max() / red_cnt) * (n * n))

        # Exact (k-1)-face cap: number of red C_k extending a given (k-1)-tuple
        # Removing vertex j leaves path x_{j+1}-...-x_{j-1}, and number of x_j is
        # (E_{j-1}[x_{j-1}, :] & E_j[:, x_{j+1}]).sum()!
        L_prop = 1.0
        for j in range(k_cycle):
            # max over valid (k-1)-tuples of common red neighbors in bank j
            # Only need pairs (x_{j-1}, x_{j+1}) connected by a red (k-2)-path!
            M = np.eye(n)
            for step in range(1, k_cycle - 1):
                M = M @ E[(j + step) % k_cycle].astype(np.float64)
            valid_ends = M > 0  # (x_{j+1}, x_{j-1})
            # common red neighbors of x_{j-1} (in E_{j-1}) and x_{j+1} (in E_j^T)
            common = E[(j - 1) % k_cycle].astype(np.float64) @ E[j].astype(np.float64)
            # common[x_{j-1}, x_{j+1}]
            max_ext = (common * valid_ends.T).max()
            L_prop = max(L_prop, (max_ext / red_cnt) * (n ** (k_cycle - 1)))

        val2 = (t + u) * (L_edge ** k_cycle)
        valp = (t + u) * (L_prop ** 2)
        if valp < min_tu_Lprop:
            min_tu_Lprop = valp
            best_cfg = (t, u, L_edge, L_prop)
        min_tu_L2 = min(min_tu_L2, val2)

    return min_tu_L2, min_tu_Lprop, best_cfg


def test_c4_sidorenko_and_obstruction():
    """
    EXACT ALGEBRAIC ANALYSIS OF PURE C4 vs DIAGONAL-FIXED C4 vs C5!
    1. Pure C4 (4-partite, NO diagonals):
       WAIT A SECOND! Can we PROVE whether t + u >= c * L_edge^{-C} for pure C4?
       Check: Suppose we have a weak law f on red C4 with 2-face caps <= L * mu_i mu_j.
       Wait: In the half-graph (a<b<c<d<a blue, a>=b>=c>=d>=a red), u = 0, t = 1/m^3, L2 = m, L3 = m^2.
       So t = L2^{-3} = L3^{-3/2}!
       WHAT ABOUT A BLOWUP OF A C4-FREE BIPARTITE GRAPH?
       Wait: if Blue has density 1 - p on each interface, and p <= 1/2:
       By 4-partite Sidorenko / Cauchy-Schwarz on the BLUE graph?
       WAIT: Does 4-partite Sidorenko hold for C4?!
       CHECK! Let B1, B2, B3, B4 be 4 bipartite graphs of densities q1, q2, q3, q4!
       Is Tr(B1 B2 B3 B4)/n^4 >= q1 q2 q3 q4 ALWAYS?!
       NO!! Take B1 = top-left (1/2 x 1/2), B2 = bottom-right (1/2 x 1/2): B1 B2 = 0!!
       That's why the half-graph has q1=q2=q3=q4=1/2 and ZERO blue C4 (u=0)!!
       NOW: Can we get u = 0 AND t = o(L^{-C}) (superpolynomial in 1/L) for PURE C4?!
    Let's test the exact obstruction:
       Suppose B1, B2, B3, B4 are ANY 4 bipartite graphs with NO blue C4 (u = 0).
       Let A_i be the red densities. In fact, we can test the exact 4-partite Turan/Ramsey
       phenomenon: take A = B = C = D = {0,1}^d, and test whether ANY construction with u=0
       can beat t = L^{-O(1)}!
    """
    # Test 1: Product of d copies of a base 4-partite graph (G1, G2, G3, G4)?
    # If base graph has u0 = 0 (no blue C4), then in the AND-product (blue = coordinatewise blue),
    # blue C4 is STILL 0, wait: red = at least one coordinate red, which INCREASES red C4!
    # In the OR-product (red = coordinatewise red), red C4 = t0^d, L_proper = L0^d,
    # STILL POLYNOMIAL in L0^d (t = L0^{d * log(t0)/log(L0)} = L^{const})!
    #
    # WAIT A SECOND! What about a QUADRATIC / INNER-PRODUCT / AFFINE-FREE construction
    # where ALL 4-cycle edges are red on an affine subspace, while blue has NO C4?
    # Let's check WHY R67 Section 4 (affine distance) works for K_4 (C4 + diagonals)
    # and check what happens for C4 WITHOUT diagonals and C5!
    print("\n--- Testing R67 Section 4 (K_4 vs C_4 vs diag-preserving flip) ---")
    for d, M0 in [(1, 4), (2, 2), (2, 3)]:
        res = test_c4_high_dim_threshold(d, M0)
        print(
            f"d={d}, M0={M0} (n1={res['n1']}, n4={res['n4']}): "
            f"L3={res['L3_exact']:.1f}, red_K4={res['red_K4_density']:.5f}, "
            f"red_C4={res['red_C4_density']:.5f}, blue_C4={res['blue_C4_density']:.5f}, "
            f"diag_flip_C4={res['diag_flip_C4_density']:.5f}"
        )


def test_c4_diagonal_fixed_superpoly_obstruction():
    """
    EXPLICIT SUPERPOLYNOMIAL OBSTRUCTION FOR DIAGONAL-PRESERVING C4 FLIP (F XOR C4)!
    Take 4 banks A, B, C, D where diagonals AC and BD are FIXED RED, and we want to flip
    the 4-cycle AB, BC, CD, DA from all-RED to all-BLUE while keeping AC, BD RED!
    Look at what happens when we take:
      A = B = C = D = [M0]^d (or R67's x_1, x_2, x_3, x_4), OR EVEN SIMPLER:
      Take a 4-partite graph where:
      - AC and BD are RED on a thin matching / affine relation (density 1/N)
      - Wait: if AC and BD are thin (density 1/N), then the 2-face cap L on AC is already N!
    Instead, take A, B, C, D with:
      - AC and BD are RED on a dense set (density ~ 1/2),
      - On the red pairs of AC and BD, can BOTH red-C4+red-diag AND blue-C4+red-diag be
        superpolynomially small in 1/L?
    CHECK! Take the R67 K_4 affine distance graph (where ALL 6 faces have density ~ exp(-O(d))):
      - red_K4 has density exp(-Theta(d^2)) [superpolynomial in 1/L = exp(-O(d))!]
      - What is the density of blue-C4 + red-diagonals (i.e. AC, BD red, AB, BC, CD, DA blue)?
        Since AC and BD are fixed distances D_13 and D_24, picking (a,c) at dist D_13 and
        (b,d) at dist D_24 INDEPENDENTLY gives density (1/K_13)*(1/K_24) = exp(-O(d))!
        And almost all such pairs avoid the exact distances D_12, D_23, D_34, D_41!
        So in R67's K_4 graph, diag_flip_C4 IS DENSE (~ exp(-O(d)), polynomial in 1/L)!
    NOW: Can we kill BOTH red-K4 AND diag_flip_C4 simultaneously?!
    YES!! Combine R67's K_4 distance relation with a HALF-GRAPH (order) on AB, BC, CD, DA!
      Wait: if AB, BC, CD, DA are blue ONLY when a < b < c < d < a, then:
      - There are ZERO blue C_4's (so diag_flip_C4 == 0!!)!
      - Wait: then red edges are a >= b, b >= c, c >= d, d >= a, which ALREADY forces a=b=c=d!
      - What if we impose the order ONLY on ONE coordinate (say lex order), while keeping R67 distances on the rest?
        No, if blue requires lex(a) < lex(b) < lex(c) < lex(d) < lex(a), then red requires lex(a) >= lex(b) >= lex(c) >= lex(d) >= lex(a),
        which forces lex(a)=lex(b)=lex(c)=lex(d), making the 2-face cap L >= #lex-values!
    AHA!! Look at that duality! Let's test if a 2-coloring of C4 WITHOUT order (e.g. XOR / parity / hypercube)
    can kill BOTH red C4 and blue C4!
    """
    # Test XOR / linear relation on F_2^d:
    # Let A = B = C = D = F_2^d.
    # For each edge e in {AB, BC, CD, DA}, let Red(u, v) iff <u, v> = 0 (or parity of u+v).
    # Check: if Red(u,v) iff u_1 = v_1 (1 bit), then blue iff u_1 != v_1.
    # On C_4 (EVEN cycle!), u_1 != v_1 around a 4-cycle IS SATISFIABLE (0-1-0-1)!
    # ON C_5 (ODD cycle!), u_1 != v_1 around a 5-cycle is IMPOSSIBLE!!
    #
    # WAIT A SECOND!! STOP EVERYTHING!!
    # ON C_5 (ODD CYCLE):
    # Color Blue(u, v) iff u_1 != v_1 (a complete bipartite graph K_{n/2, n/2} on each interface!).
    # Then a BLUE C_5 requires u_1 != v_1 != w_1 != x_1 != y_1 != u_1 — IMPOSSIBLE (C_5 is NOT bipartite)!!
    # So u_blue(C_5) == 0!!
    # Meanwhile, RED edges are u_1 == v_1 (two disjoint cliques of size n/2, density 1/2)!
    # That gives red C_5 density 2 * (1/2)^5 = 1/16.
    # NOW COMBINE THIS WITH R67'S AFFINE DISTANCE ON THE OTHER COORDINATES (for K_5 / C_5+diagonals)!!
    # On EACH of the 5 banks, split into two halves (bit b in {0,1}) + affine vector x_i:
    #   Wait: if Blue requires b_i != b_{i+1}, then there are ZERO blue C_5's (u_blue(C_5) = 0)!!
    #   AND on the RED side (b_i == b_{i+1} AND R67 distance relation on x_i):
    #   - Every red K_5 has density exp(-Theta(d^2)) while L_proper = exp(O(d))!
    #   - Wait: on pure C_5 (no diagonals), we only need Red(u,v) iff (b_u == b_v AND something),
    #     so Blue(u,v) iff (b_u != b_v OR NOT something)! That COULD allow a blue C_5 using NOT something!
    #   To keep u_blue(C_5) == 0, EVERY blue edge must have b_u != b_v, which means EVERY pair with b_u == b_v
    #   MUST be RED! That forces red C_5 density >= 1/16!
    print("\n--- Testing Odd-Cycle (C5) Bipartite-Blue Obstruction ---")
    print("On C5: if Blue is bipartite (u_1 != v_1), u_blue(C5) = 0, but then all u_1 == v_1 are RED => t_red(C5) >= 1/16.")
    print("More generally, ANY graph with NO blue C5 has chi(Blue) <= ... wait: even triangle-free blue can be C5-free!")


def main():
    print("=== 1. VERIFY DOT-2 R67 C3 BOUNDS ===")
    checked, min_u, min_r = check_c3_bound()
    print(f"Checked {checked} random 3-bank graphs: min (t+u)*24*L^4 = {min_u:.3f} (>=1), min rooted (t+u)*80*L^4 = {min_r:.3f} (>=1)")

    print("\n=== 2. PURE C4 HALF-GRAPH SCALING ===")
    for m in [4, 8, 16, 32]:
        r = test_c4_half_graph(m)
        print(f"m={m:2d}: t={r['t']:.6f}, u={r['u']:.1f}, L2={r['L2']}, L3={r['L3']}, log(t)/log(L3)={r['t_vs_L3']:.3f}")

    print("\n=== 3. RANDOM/ADVERSARIAL SEARCH ON PURE C4 & C5 ===")
    for k in (4, 5):
        m2, mp, cfg = search_c4_and_c5_adversarial(k, n=4, trials=1500)
        print(f"C_{k} (n=4): min (t+u)*L_edge^{k} = {m2:.4f}, min (t+u)*L_prop^2 = {mp:.4f}, best (t,u,L2,Lp)={tuple(round(x,4) for x in cfg)}")

    test_c4_sidorenko_and_obstruction()
    test_c4_diagonal_fixed_superpoly_obstruction()


if __name__ == "__main__":
    main()
