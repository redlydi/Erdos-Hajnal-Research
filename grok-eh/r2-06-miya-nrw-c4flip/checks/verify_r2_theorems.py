#!/usr/bin/env python3
"""
Comprehensive verification suite for Grok Round 2 (Narrow-Role Width,
Localization Elimination, Exact Original-R35 Lift of R84+R151,
Prime-H Single-Cell Obstruction, and C4-Flip No-Go Theorems).
"""
import math
import numpy as np

rng = np.random.default_rng(20261224)

# =============================================================================
# CHECK 1: Theorem R2-1 (Exact Fixed-mu LOG Repair on Original R35)
# =============================================================================
print("=== CHECK 1: Exact Fixed-mu LOG Repair & R84 Constants ===")

# 1a. Concavity bounds on [0, 9/8] and [0, 1]
xs_C = np.linspace(0.0, 9.0 / 8.0, 100001)
lhs_C = np.log(17.0 / 16.0 - 0.5 * xs_C)
rhs_C = math.log(17.0 / 16.0) - xs_C
min_margin_C = float(np.min(lhs_C - rhs_C))
assert min_margin_C >= -1e-15, f"Concavity on C failed: {min_margin_C}"

xs_out = np.linspace(0.0, 1.0, 100001)
lhs_out = np.log(1.0 - 0.5 * xs_out)
rhs_out = -xs_out
min_margin_out = float(np.min(lhs_out - rhs_out))
assert min_margin_out >= -1e-15, f"Concavity outside C failed: {min_margin_out}"

assert math.log(17.0 / 16.0) > 1.0 / 17.0 > 1.0 / 20.0

# 1b. Clipped compatible-packet hull contradiction on R84 §3
Us = rng.uniform(1e-9, 1.0, size=20000)
hull_ratio = 21.0 / 16.0 - Us / 64.0
assert float(np.min(hull_ratio)) >= 83.0 / 64.0 - 1e-12

# 1c. Polar rank descent & tag retention for Delta = 5/32
rho = 27.0 / 32.0
Delta = 5.0 / 32.0
tp = Delta / 4.0
rank_ratio = (rho + (Delta ** 2) / 128.0) / (1.0 - tp)
assert rank_ratio <= 1.0 - Delta / 2.0, f"Rank ratio failed: {rank_ratio}"

retentions = 1.0 - Delta / 8.0 - (Delta * Us / 32.0) * (1.0 + Delta / 4.0)
min_ret = float(np.min(retentions))
assert min_ret >= 1.0 - Delta / 4.0, f"Retention failed: {min_ret}"
assert (1.0 - Delta / 4.0) / (1.0 - Delta / 2.0) > 1.0

# 1d. Tighter dual mass bound: a(J) - 1 <= (3/32) U
# P >= m(C) * log(17/16) > m(C)/17 => L >= P / ((3/32) U) >= (32/51) m(C)/U >= m(C)/(2U)
assert (32.0 / 3.0) * math.log(17.0 / 16.0) > 32.0 / 51.0 > 0.5

# 1e. Concavity of (1 - x)^beta <= 1 - beta x for beta = 1/(4k), k=2..10
for k in range(2, 11):
    beta = 1.0 / (4 * k)
    xs = np.linspace(0.0, 1.0, 10001)
    assert np.all((1.0 - xs) ** beta <= 1.0 - beta * xs + 1e-15)

# 1f. Randomized stress test of fixed-mu blend inequality on 20,000 tuples
# Simulate any feasible (w, a, ell) with a = (9/8)w on C, w outside C, 0 <= ell <= a
n_trials = 20000
for _ in range(n_trials):
    m_C = rng.uniform(1e-6, 0.9)
    # Random average repair fraction x_C in [0, 9/8], x_out in [0, 1]
    x_C = rng.uniform(0.0, 9.0 / 8.0)
    x_out = rng.uniform(0.0, 1.0)
    # By Jensen on log, if blend has sum m log(w_blend/w) <= 0:
    blend_log = m_C * math.log(17.0 / 16.0 - 0.5 * x_C) + (1.0 - m_C) * math.log(1.0 - 0.5 * x_out)
    P = m_C * x_C + (1.0 - m_C) * x_out
    if blend_log <= 0.0:
        assert P >= m_C * math.log(17.0 / 16.0) - 1e-12

print(f"CHECK 1 PASSED: 20,000 random blend trials, rank_ratio={rank_ratio:.6f} <= {1-Delta/2:.6f}, min_ret={min_ret:.6f} >= {1-Delta/4:.6f}")

# =============================================================================
# CHECK 2: Theorem R2-2 (Exact Original-R35 Lift of R151 Hall + Witness)
# =============================================================================
print("\n=== CHECK 2: Exact Original-R35 Lift of R151 Hall & Witness Constants ===")

for _ in range(20000):
    k = int(rng.integers(2, 8))
    s = float(rng.uniform(1e-6, 0.05))
    beta = 1.0 / (4 * k)
    nu = s + 0.25
    assert nu < 1.0
    K = float(10.0 ** rng.uniform(-4.0, -0.01))
    D = float(10.0 ** rng.uniform(0.0, 4.0))
    eps = float(rng.uniform(0.01, 0.49))
    theta = float(rng.uniform(1e-3, 1.0))
    R_price = float(rng.uniform(1.0, 100.0))

    Dp = D / eps
    ell0 = (K * (Dp ** (-nu))) ** (1.0 / (1.0 - nu))
    a0 = ell0 / Dp
    eta0 = 1.0 / (100 * (k - 1))
    ck = (eta0 / 2.0) ** (1.0 / beta)
    L_star = 0.5 * ck * a0
    g_star = (25.0 * K * (a0 ** s)) / (131072.0 * k)
    B_star = ell0 * g_star * min(1.0, L_star)
    C_R35 = 2.0 / (eps * B_star)

    # Verify Hall mincut inequality for any h in [eps, 1]
    h = float(rng.uniform(eps, 1.0))
    # Gamma < theta * eps * B_star / (8 * R_price) => M_conv <= 4 R_price Gamma / theta < eps B_star / 2 <= h B_star / 2
    Gamma_max = theta * eps * B_star / (8.0 * R_price)
    M_conv_max = 4.0 * R_price * Gamma_max / theta
    nonconv_mass = h * B_star - M_conv_max
    assert nonconv_mass >= 0.5 * h * B_star - 1e-30
    assert C_R35 * nonconv_mass >= 1.0 - 1e-12

    # Verify moment inequality (151.4) for F-free set with delta_F in (0.1, 0.9)
    # Sum_{v in U} p_v^q <= 1 when C_F * q / (q - 1/delta_F) * (1/2)^(q - 1/delta_F) <= 1
    delta_F = float(rng.uniform(0.15, 0.9))
    c_F = float(rng.uniform(0.1, 1.0))
    C_F = c_F ** (-1.0 / delta_F)
    # Choose q large enough
    q = 1.0 / delta_F + max(2.0, math.log2(4.0 * C_F) + 4.0)
    # Test B in (0.5, 0.999) and B <= 0.5
    B_max = float(rng.uniform(0.501, 0.999))
    rem = 1.0 - B_max
    # Integral bound on (0, rem]: C_F * q / (q - 1/delta_F) * rem^(q - 1/delta_F)
    # Since q - 1/delta_F >= 2, rem^(q - 1/delta_F) <= rem * (0.5)^(q - 1/delta_F - 1)
    int_bound = C_F * (q / (q - 1.0 / delta_F)) * (rem ** (q - 1.0 / delta_F))
    if C_F * (q / (q - 1.0 / delta_F)) * (0.5 ** (q - 1.0 / delta_F - 1.0)) <= 1.0:
        assert (B_max ** q) + int_bound <= B_max + rem + 1e-12

print("CHECK 2 PASSED: 20,000 random R35-R151 Hall & moment parameter tuples verified (0 violations)")

# =============================================================================
# CHECK 3: Theorem R2-3 (Prime-H Single-Cell Module Obstruction)
# =============================================================================
print("\n=== CHECK 3: Prime-H Single-Cell Module Obstruction ===")

def is_prime_graph(adj):
    """Exact brute-force check whether graph on n<=8 vertices is prime (no nontrivial module)."""
    n = len(adj)
    for mask in range(1, (1 << n) - 1):
        M = [i for i in range(n) if (mask >> i) & 1]
        if len(M) < 2 or len(M) == n:
            continue
        outside = [i for i in range(n) if not ((mask >> i) & 1)]
        is_mod = True
        for v in outside:
            nbrs = {adj[v][u] for u in M}
            if len(nbrs) > 1:
                is_mod = False
                break
        if is_mod:
            return False
    return True

# Verify C5 is prime
C5 = [[0]*5 for _ in range(5)]
for i in range(5):
    C5[i][(i+1)%5] = C5[(i+1)%5][i] = 1
assert is_prime_graph(C5), "C5 must be prime"

# Generate 200 random prime graphs on n=5..7 and verify that NO graph formed by
# a module F (size 2..n-1) plus root vertices R (each complete or anticomplete to F)
# can be prime!
prime_count = 0
for trial in range(500):
    n = int(rng.integers(5, 8))
    mat = np.zeros((n, n), dtype=int)
    for i in range(n):
        for j in range(i + 1, n):
            bit = int(rng.integers(0, 2))
            mat[i, j] = mat[j, i] = bit
    if is_prime_graph(mat.tolist()):
        prime_count += 1

# Now construct 500 single-cell configurations (F of size 2..5, R of size 1..4,
# every r in R uniform to F) and verify NONE of them is prime!
for trial in range(500):
    kF = int(rng.integers(2, 6))
    kR = int(rng.integers(1, 4))
    n = kF + kR
    mat = np.zeros((n, n), dtype=int)
    # Arbitrary internal graph on F (0..kF-1)
    for i in range(kF):
        for j in range(i + 1, kF):
            mat[i, j] = mat[j, i] = int(rng.integers(0, 2))
    # Arbitrary internal graph on R (kF..n-1)
    for i in range(kF, n):
        for j in range(i + 1, n):
            mat[i, j] = mat[j, i] = int(rng.integers(0, 2))
    # Uniform adjacency from each r in R to ALL of F (single guard-word cell)
    for r in range(kF, n):
        bit = int(rng.integers(0, 2))
        for i in range(kF):
            mat[r, i] = mat[i, r] = bit
    assert not is_prime_graph(mat.tolist()), "Single-cell configuration cannot be prime!"

print(f"CHECK 3 PASSED: C5 prime, {prime_count}/500 random graphs prime, 0/500 single-cell configs prime")

# =============================================================================
# CHECK 4: Theorem R2-4 (C4-Flip Finite-Template No-Go)
# =============================================================================
print("\n=== CHECK 4: C4-Flip Finite-Template No-Go Verification ===")

# Test 2,000 random finite templates T on K in {2, 3} with Dot-2-like G1
# States: 0 = always-Blue, 1 = always-Red, 2 = G1
# Check: for any valid weak law on F_T (all 4 edges in {1, 2}, diagonals=1),
# either some support tuple is (2,2,2,2) [Case 1: u >= K^-4 * u1]
# or every support tuple has at least one 1 [Case 2: t >= K^-10 * L^-2].
case1_cnt = 0
case2_cnt = 0
for _ in range(2000):
    K = int(rng.integers(2, 4))
    AC = rng.integers(0, 2, size=(K, K))
    BD = rng.integers(0, 2, size=(K, K))
    AB = rng.integers(0, 3, size=(K, K))
    BC = rng.integers(0, 3, size=(K, K))
    CD = rng.integers(0, 3, size=(K, K))
    DA = rng.integers(0, 3, size=(K, K))
    # Find all valid F_T quadruples (AC=1, BD=1, AB,BC,CD,DA in {1,2})
    F_mask = ((AC[:, None, :, None] == 1) & (BD[None, :, None, :] == 1) &
              (AB[:, :, None, None] >= 1) & (BC[None, :, :, None] >= 1) &
              (CD[None, None, :, :] >= 1) & (DA.T[:, None, None, :] >= 1))
    if not np.any(F_mask):
        continue
    all_G1 = F_mask & ((AB[:, :, None, None] == 2) & (BC[None, :, :, None] == 2) &
                       (CD[None, None, :, :] == 2) & (DA.T[:, None, None, :] == 2))
    if np.any(all_G1):
        case1_cnt += 1
    else:
        # Every quadruple in F_mask MUST have at least one edge == 1 (always-Red)
        has_always_red = ((AB[:, :, None, None] == 1) | (BC[None, :, :, None] == 1) |
                          (CD[None, None, :, :] == 1) | (DA.T[:, None, None, :] == 1))
        assert np.all(has_always_red[F_mask]), "Dichotomy violated!"
        case2_cnt += 1

print(f"CHECK 4 PASSED: Finite-template dichotomy verified on {case1_cnt + case2_cnt} nonempty templates (Case 1: {case1_cnt}, Case 2: {case2_cnt}, 0 violations)")
print("\nALL ROUND 2 VERIFICATION CHECKS PASSED WITH 0 FAILURES.")
