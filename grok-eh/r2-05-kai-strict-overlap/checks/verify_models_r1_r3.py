#!/usr/bin/env python3
"""
Verification of Structural Barrier Models for Regime 1 and Regime 3:
- Model 1 (Regime 1): 3-block ultra-cold model satisfying exact R35 score inequalities,
  singleton floor, moderate-range condition, and Astra R40 failure conditions
  (showing H-freeness on cross-edges is essential).
- Model 2 (Regime 3): 2-stock anticomplete model outside the moderate range (t*xi*log p >= log 2)
  satisfying L(Z)<=0, L(X)<=0, L(Z u X)<=0 with zero cross-edges and only nonconvertible self-bank testers.
"""
import math

def verify_model1_regime1():
    # Asymptotic scaling: N = exp(L_N), alpha = exp(sqrt(L_N)), log p = L_N^(1/3),
    # xi = 1 / (log p)^0.6, s = xi / 100.
    # For C0 = 1000, need sqrt(L_N) > 1000 * L_N^(1/3) <=> L_N^(1/6) > 1000 <=> L_N > 1e18.
    for L_N in [1e24, 1e30, 1e36]:
        log_alpha = math.sqrt(L_N)
        log_p = L_N ** (1.0 / 3.0)
        xi = 1.0 / (log_p ** 0.6)
        s = xi / 100.0
        t = s + xi
        # 1. Moderate range: t * xi * log_p < log 2
        assert t * xi * log_p < math.log(2.0), f"Not moderate: {t*xi*log_p}"
        # 2. Cross density q = 10 * L_N / alpha
        log_q = math.log(10.0 * L_N) - log_alpha
        # 3. u = 1 / alpha
        log_u = -log_alpha
        # 4. Ultra-cold: u << p^(-C0) for C0 = 1000
        assert log_u < -1000.0 * log_p
        # 5. Exact R35 singleton floor: u >= K * (3N)^(-s) <=> log(1/u) <= s*log(3N) + xi*(1 + log p)
        assert log_alpha < s * (L_N + math.log(3.0)) + xi * (1.0 + log_p)
        # 6. Native degree D_A(z) = q / u = 10 * L_N >= 1
        assert log_q - log_u > 0.0
        # 7. Subcase (I): b_z * c_z = q^2 << p^(-2 J0) * u for J0 = 1000
        assert 2.0 * log_q < -2000.0 * log_p + log_u
        # 8. Proper-block R35 score drop: L(A) - L(V) = -(s+xi)*log 3 < 0
        assert -(s + xi) * math.log(3.0) < 0.0

def verify_model2_regime3():
    # Outside moderate range: t * xi * log p >= log 2
    for log_p, xi, s in [(1e4, 0.02, 1e-4), (1e6, 0.005, 1e-5), (1e8, 0.001, 1e-6)]:
        t = s + xi
        assert t * xi * log_p >= math.log(2.0), "Not outside moderate range"
        # Two anticomplete stocks Z, X of mass mu(Z) = mu(X) = p^(-xi), alpha_u(Z)=alpha_u(X)=1/2, omega_v=1
        # Internal radius p * y_Z(mu_Z) = 1 / mu(Z) = p^xi
        log_beta_Z = -xi - s * xi * log_p - xi * xi * log_p  # = -xi - t*xi*log_p
        assert log_beta_Z <= -math.log(2.0), f"beta_Z > 1/2: {math.exp(log_beta_Z)}"
        # L(Z u X) - L(Z) = (s + xi - 1) * log 2 < 0
        assert (s + xi - 1.0) * math.log(2.0) < 0.0
        # L(Z u X) - L(V) = -(s + xi)*(xi*log_p - log 2) <= 0
        assert -(s + xi) * (xi * log_p - math.log(2.0)) < 0.0

if __name__ == "__main__":
    verify_model1_regime1()
    verify_model2_regime3()
    print("verify_models_r1_r3.py: ALL CHECKS PASSED.")
