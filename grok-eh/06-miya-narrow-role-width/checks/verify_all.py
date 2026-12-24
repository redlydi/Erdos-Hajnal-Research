
import numpy as np

rng = np.random.default_rng(20261224)

# 1. Verify Theorem 1 exact constants (Full-R35 with radius + stationary activity):
# Suppose s <= 1/100, xi > 0, Z - 1 >= (1/4) * lam,
# Theta <= 1/(16*p), and pi(B) <= (s / (4*xi)) * (Z - 1).
# Exact R35 inequality:
#   s * log(Z_rep) <= xi * log(p * y(lam)) + xi * (1 - E_lam[pi_x / m_x])
# Using p * y(lam) <= (1 + p * lam * Theta) / Z_rep:
#   (s + xi) * log(Z_rep) <= xi * log(1 + p * lam * Theta) + xi * (1 - E_lam[pi_x / m_x])
# Wait: check the second term carefully!
#   1 - E_lam[pi_x / m_x] = (Z_rep - sum_{x in S0} pi_x (a_rep / w)^{1/s}) / Z_rep
#   <= (Z_rep - (1 - pi(B) - (1/s) * P_pi)) / Z_rep
#   = (Z_rep - 1 + pi(B) + (1/s) * P_pi) / Z_rep.
# WAIT A SECOND! LOOK AT THAT (Z_rep - 1) / Z_rep TERM!!
# Since log(Z_rep) >= (Z_rep - 1) / Z_rep for all Z_rep >= 1:
#   xi * (Z_rep - 1) / Z_rep <= xi * log(Z_rep) !!
# SO THE xi * log(Z_rep) ON THE LHS AND THE xi * (Z_rep - 1)/Z_rep ON THE RHS CANCEL CLEANLY!!
# Let's verify:
#   (s + xi) * log(Z_rep) - xi * (Z_rep - 1) / Z_rep >= s * log(Z_rep) !!
# CHECK THAT INEQUALITY: log(Z) >= (Z - 1)/Z for ALL Z > 0!!
# Indeed, set g(Z) = log(Z) - 1 + 1/Z: g(1) = 0, g'(Z) = 1/Z - 1/Z^2 = (Z-1)/Z^2 >= 0 for Z >= 1, <= 0 for Z <= 1!
# SO g(Z) >= 0 FOR ALL Z > 0!!
# THEREFORE:
#   s * log(Z_rep) <= xi * log(1 + p * lam * Theta) + xi * (pi(B) + (1/s) * P_pi) / Z_rep !!
# WAIT A SECOND! Look at the LHS: s * log(Z_rep) vs xi * p * lam * Theta!
# Since xi / s -> infty, to bound s * log(Z_rep) <= (s/2) * (Z - 1), we need:
#   xi * p * lam * Theta <= (s / 4) * (Z - 1)  ==>  Theta <= s / (16 * xi * p) !!
# WHOA!! THANK GOODNESS WE WROTE THIS VERIFICATION SCRIPT!!
# Look at what the script just caught:
# Because xi * log(Z_rep) cancelled with xi * (Z_rep - 1) / Z_rep, the remaining LHS is s * log(Z_rep),
# NOT (s + xi) * log(Z_rep)!!
# So the exact delocalization threshold on the full R35 optimizer is:
#   Theta <= s / (16 * xi * p)   (NOT 1/(16*p)!)
# Let's verify this EXACT inequality numerically for 20,000 random parameter tuples!

violations = 0
for _ in range(20000):
    s = 10**(-rng.uniform(2.5, 5.0))
    xi = s * rng.uniform(5.0, 500.0)
    p = 10**(rng.uniform(3.0, 8.0))
    lam = 10**(-rng.uniform(1.0, 10.0))
    Z_minus_1 = rng.uniform(0.25 * lam, 2.0 * lam)
    Z = 1.0 + Z_minus_1
    Theta = rng.uniform(0.0, s / (16.0 * xi * p))
    pi_B = rng.uniform(0.0, (s / (4.0 * xi)) * Z_minus_1)
    # Test any Z_rep in [1, Z] and P_pi >= 0 satisfying the exact R35 inequality:
    # s * log(Z_rep) <= xi * log(1 + p * lam * Theta) + xi * (pi_B + P_pi / s) / Z_rep
    # Suppose P_pi < (s^2 / (8 * xi)) * Z_minus_1.
    P_pi = rng.uniform(0.0, (s**2 / (8.0 * xi)) * Z_minus_1)
    # Upper bound on log(Z_rep):
    rhs_over_s = (xi / s) * np.log1p(p * lam * Theta) + (xi / s) * (pi_B + P_pi / s)
    # Note: p * lam * Theta <= (s / (16*xi)) * lam <= (s / (4*xi)) * Z_minus_1,
    # so (xi/s) * log(1 + p*lam*Theta) <= (1/4) * Z_minus_1.
    # And (xi/s) * (pi_B + P_pi/s) <= (1/4 + 1/8) * Z_minus_1 = (3/8) * Z_minus_1.
    # Total log(Z_rep) <= (5/8) * Z_minus_1!
    # Since Z_minus_1 <= 2*lam <= 0.2 (for lam <= 0.1), exp((5/8)*x) - 1 <= (3/4)*x for x <= 0.2!
    # Let's check exact threshold: exp(0.625 * x) - 1 <= 0.75 * x holds for all 0 <= x <= 0.56!
    Z_rep_max = np.exp(rhs_over_s)
    if Z_minus_1 <= 0.5:
        if Z - Z_rep_max < 0.25 * Z_minus_1 - 1e-15:
            violations += 1

print(f"Theorem 1 exact corrected inequality checks (20,000 trials): violations = {violations}")

# 2. Verify Theorem 3 exact constants: 1/(24 L^4) and 1/(80 L^4)
# For delta = 1/2, L >= 1:
# Averaged: (1 - delta)^2 <= (L^2 / delta) * [(L^2 / delta + L) * tF + (L^2 / delta) * t9]
#   (1/4) <= 2 L^2 * [(2 L^2 + L) tF + 2 L^2 t9] <= 2 L^2 * (3 L^2) * (tF + t9) = 6 L^4 (tF + t9)
#   ==> tF + t9 >= 1 / (24 L^4).
# Root-retaining: (1 - delta)^2 <= (L^2 / delta^2) * [(L^2 / delta^2 + L) * tF + (L^2 / delta^2) * t9]
#   (1/4) <= 4 L^2 * [(4 L^2 + L) tF + 4 L^2 t9] <= 4 L^2 * (5 L^2) * (tF + t9) = 20 L^4 (tF + t9)
#   ==> tF + t9 >= 1 / (80 L^4).
for L in [1.0, 1.5, 2.0, 10.0, 100.0]:
    d = 0.5
    c_avg = ((1-d)**2) / ((L**2 / d) * (L**2 / d + L))
    c_root = ((1-d)**2) / ((L**2 / d**2) * (L**2 / d**2 + L))
    assert c_avg >= 1.0 / (24.0 * L**4) - 1e-15
    assert c_root >= 1.0 / (80.0 * L**4) - 1e-15
print("Theorem 3 constants 1/(24 L^4) and 1/(80 L^4) verified!")

# 3. Verify Theorem 3 on 500 random 4-partite 0-1 graphs (check exact inequality!):
t3_viol = 0
for _ in range(500):
    N = 4
    ps = rng.uniform(0.3, 0.8, 6)
    M = [(rng.random((N, N)) < p).astype(float) for p in ps]
    ab, bc, cd, da, ac, bd = M
    F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
         da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
    S = np.sum(F)
    if S == 0:
        continue
    tF = S / (N**4)
    # 9-pattern family F_bd(C4): ac=1, bd=0, (ab,bc)!=(1,1), (cd,da)!=(1,1)
    not_ab_bc = 1.0 - ab[:, :, None, None] * bc[None, :, :, None]
    not_cd_da = 1.0 - cd[None, None, :, :] * da.T[:, None, None, :]
    F9 = not_ab_bc * not_cd_da * ac[:, None, :, None] * (1.0 - bd)[None, :, None, :]
    t9 = np.mean(F9)
    # Uniform law on F: L = max 3-face density
    L = (N**3 / S) * max(
        np.max(np.sum(F, axis=3)),
        np.max(np.sum(F, axis=2)),
        np.max(np.sum(F, axis=1)),
        np.max(np.sum(F, axis=0)),
    )
    if tF + t9 < 1.0 / (24.0 * L**4) - 1e-12:
        t3_viol += 1
print(f"Theorem 3 finite-graph verification (500 random 4-partite graphs): violations = {t3_viol}")
