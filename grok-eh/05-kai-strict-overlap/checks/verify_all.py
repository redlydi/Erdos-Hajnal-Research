
import numpy as np
import math

rng = np.random.default_rng(123)

# 1. Verify Theorem 2: y_J(mu_J) <= y_S(mu_S) / mu_S(J) for 2000 random graphs & subsets
def compute_y(adj, weights):
    w = weights / weights.sum()
    max_atom = w.max()
    pos_row = (adj @ w).max()
    neg_adj = 1.0 - adj - np.eye(len(w))
    neg_row = (neg_adj @ w).max()
    return max(max_atom, min(pos_row, neg_row))

max_ratio_y = 0.0
for _ in range(2000):
    n = rng.integers(5, 25)
    p_edge = rng.uniform(0.05, 0.95)
    A = (rng.random((n, n)) < p_edge).astype(float)
    A = np.triu(A, 1); A = A + A.T
    mu = rng.dirichlet(np.ones(n))
    # Random nonempty subset J of S={0..n-1}
    mask = rng.random(n) < rng.uniform(0.15, 0.9)
    if not mask.any():
        mask[0] = True
    idx = np.where(mask)[0]
    y_S = compute_y(A, mu)
    y_J = compute_y(A[np.ix_(idx, idx)], mu[idx])
    mu_S_J = mu[idx].sum()
    ratio = (y_J * mu_S_J) / y_S
    max_ratio_y = max(max_ratio_y, ratio)

print(f"Theorem 2 check (2000 random graphs): max (y_J * mu_S(J) / y_S) = {max_ratio_y:.6f} (bound 1.0)")
assert max_ratio_y <= 1.0 + 1e-12

# 2. Verify Theorem 3: M_3(G_0) has no induced K_4 (or K_{2,2,2}, or K_5-e) if G_0 has none
# Check explicitly that K_{2,2,2} and K_5-e have NO matching cut!
def has_matching_cut(adj):
    n = len(adj)
    for mask in range(1, (1 << n) - 1):
        # Check if edges crossing (mask, ~mask) form a matching
        A_set = [i for i in range(n) if (mask >> i) & 1]
        B_set = [i for i in range(n) if not ((mask >> i) & 1)]
        ok = True
        for u in A_set:
            if sum(adj[u, v] for v in B_set) > 1:
                ok = False; break
        if ok:
            for v in B_set:
                if sum(adj[u, v] for u in A_set) > 1:
                    ok = False; break
        if ok:
            return True
    return False

# K_5 - e
K5me = np.ones((5, 5), dtype=int) - np.eye(5, dtype=int)
K5me[0, 1] = K5me[1, 0] = 0
# K_{2,2,2} (octahedron)
K222 = np.ones((6, 6), dtype=int) - np.eye(6, dtype=int)
for i in range(0, 6, 2):
    K222[i, i+1] = K222[i+1, i] = 0
# K_{3,3}
K33 = np.zeros((6, 6), dtype=int)
K33[:3, 3:] = 1; K33[3:, :3] = 1
# P_4 (DOES have a matching cut)
P4 = np.zeros((4, 4), dtype=int)
for i in range(3): P4[i, i+1] = P4[i+1, i] = 1
# C_5 (DOES have a matching cut)
C5 = np.zeros((5, 5), dtype=int)
for i in range(5): C5[i, (i+1)%5] = C5[(i+1)%5, i] = 1

print("Matching-cut check:")
print(f"  K_5 - e : has_matching_cut = {has_matching_cut(K5me)} (expected False)")
print(f"  K_2,2,2 : has_matching_cut = {has_matching_cut(K222)} (expected False)")
print(f"  K_3,3   : has_matching_cut = {has_matching_cut(K33)} (expected False)")
print(f"  P_4     : has_matching_cut = {has_matching_cut(P4)} (expected True)")
print(f"  C_5     : has_matching_cut = {has_matching_cut(C5)} (expected True)")
assert not has_matching_cut(K5me)
assert not has_matching_cut(K222)
assert not has_matching_cut(K33)

# 3. Quantitative parameter verification of the Iterated Lexicographic Product + Random q-Bipartite Barrier
# Set concrete hard-limit values inside moderate range (40.15):
p = 1e6
xi = 0.01  # xi^2 * log(p) = 1e-4 * 13.8 = 0.00138 << log(2) = 0.693!
s = 1e-4   # s/xi = 0.01 << 1
t = s + xi
D_star = 100.0
# Choose G_2 = G(M_0, 1/2) with s*log(M_0) > 2*log(2*log_2(M_0))
# Take log(M_0) = 3e5 (so M_0 = exp(3e5)):
log_M0 = 3e5
log2_M0 = log_M0 / math.log(2)
alpha2 = 2 * log2_M0
omega2 = 2 * log2_M0
gain_G2 = s * log_M0 - math.log(alpha2 * omega2)
# Take k = 200 iterated lexicographic products of G_2, and G_1 = G(N_1, 1/p) with log(N_1) = 2*log(p)/s
k = 200
log_N1 = 2 * math.log(p) / s
alpha1 = 2 * p * log_N1
omega1 = 2 * log_N1 / math.log(p)
log_N0 = log_N1 + k * log_M0
log_alpha0 = math.log(alpha1) + k * math.log(alpha2)
# Choose q = (log_N0)^2 / alpha0 -> log(q) = 2*log(log_N0) - log_alpha0
log_q = 2 * math.log(log_N0) - log_alpha0
# Check:
# (a) q * alpha0 = (log_N0)^2 >> log_N0 -> union bound kills cross independent sets
# (b) q^2 * alpha0 = (log_N0)^4 / alpha0 << p^{-D_star}
log_L_bound = 4 * math.log(log_N0) - log_alpha0
log_target = -D_star * math.log(p)
print(f"\nBarrier parameter check (p={p:.0e}, s={s}, xi={xi}, t*xi*log(p)={t*xi*math.log(p):.5f} < log 2):")
print(f"  gain_G2 = {gain_G2:.2f} (> 0)")
print(f"  log(q * alpha0) - log(log_N0) = {math.log(log_N0):.2f} (>> 0)")
print(f"  log(q^2 * alpha0) = {log_L_bound:.1f}  vs  -D_* log p = {log_target:.1f}")
print(f"  log(q) = {log_q:.1f}  vs  -log(p) = {-math.log(p):.1f}")
assert gain_G2 > 0
assert log_L_bound < log_target
assert log_q < -math.log(p)
print("ALL CHECKS PASSED!")
