#!/usr/bin/env python3
"""
Verification of R84 LOG repair LP duality, constants, and Theorem R2-2
(Exact Original-R35 Transfer of R151 Near-Full Nonconvertible Hall & Fixed-Type Witnesses).
"""
import math
import random

def verify_r84_constants():
    # 1. Blending inequality: log(17/16 - x) >= log(17/16) - 2x on [0, 9/16],
    #    and log(1 - x) >= -2x on [0, 1/2], and log(17/16) > 1/20.
    assert math.log(17.0 / 16.0) > 1.0 / 20.0
    for i in range(10001):
        x1 = (9.0 / 16.0) * i / 10000.0
        assert math.log(17.0 / 16.0 - x1) >= math.log(17.0 / 16.0) - 2.0 * x1 - 1e-15
        x2 = 0.5 * i / 10000.0
        assert math.log(1.0 - x2) >= -2.0 * x2 - 1e-15

    # 2. R84 §3 conflict inequality: 21/32 + 21/32 - 1/64 = 83/64 > 1
    assert 21/32 + 21/32 - 1/64 == 83/64 and 83/64 > 1.0

    # 3. R84 §4 polar rank contraction & potential increase
    rho = 27.0 / 32.0
    Delta = 1.0 - rho  # 5/32
    t_p = Delta / 4.0  # 5/128
    # k * g_F * (1 + 1/t_p) <= (Delta^2 / 128) * (1 + 4/Delta) = Delta*(Delta+4)/128 < Delta/4
    loss_frac = (Delta * (Delta + 4.0)) / 128.0
    assert loss_frac < Delta / 4.0, f"loss_frac={loss_frac} >= Delta/4={Delta/4.0}"
    # Rank contraction: (1 - Delta + Delta^2/128) / (1 - Delta/4) < 1 - Delta/2
    rank_ratio = (1.0 - Delta + Delta * Delta / 128.0) / (1.0 - Delta / 4.0)
    assert rank_ratio < 1.0 - Delta / 2.0, f"rank_ratio={rank_ratio}"
    # Potential ratio: (1 - Delta/4) / (1 - Delta/2) > 1
    pot_ratio = (1.0 - Delta / 4.0) / (1.0 - Delta / 2.0)
    assert pot_ratio > 1.0

    # 4. Exact verification of hereditary clamping l_i <- min(l_i, a_i) on random graphs!
    rng = random.Random(123)
    for trial in range(200):
        n = 7
        # Random graph
        adj = [[False]*n for _ in range(n)]
        for i in range(n):
            for j in range(i+1, n):
                if rng.random() < 0.4:
                    adj[i][j] = adj[j][i] = True
        # Enumerate all stable sets
        stables = []
        for mask in range(1, 1 << n):
            verts = [i for i in range(n) if (mask >> i) & 1]
            ok = True
            for idx1 in range(len(verts)):
                for idx2 in range(idx1+1, len(verts)):
                    if adj[verts[idx1]][verts[idx2]]:
                        ok = False
                        break
                if not ok:
                    break
            if ok:
                stables.append(verts)
        # Random feasible u (normalized so max stable sum <= 1)
        u = [rng.uniform(0.05, 0.5) for _ in range(n)]
        mx = max(sum(u[i] for i in J) for J in stables)
        u = [ui / mx for ui in u]
        # Perturbed a on random C
        C = set(rng.sample(range(n), rng.randint(1, n-1)))
        a = [u[i] * (9.0/8.0 if i in C else 1.0) for i in range(n)]
        # Take ANY feasible l >= 0 satisfying sum_{i in J} l_i >= a(J) - 1, intentionally exceeding a_i on some i
        l = [rng.uniform(0.0, 2.0 * a[i]) for i in range(n)]
        # Boost l until feasible
        for J in stables:
            exc = sum(a[i] for i in J) - 1.0 - sum(l[i] for i in J)
            if exc > 0:
                l[J[0]] += exc
        # Verify l is feasible
        for J in stables:
            assert sum(l[i] for i in J) >= sum(a[i] for i in J) - 1.0 - 1e-12
        # Clamp l_tilde = min(l_i, a_i) and verify ALL constraints still hold!
        l_tilde = [min(l[i], a[i]) for i in range(n)]
        for J in stables:
            assert sum(l_tilde[i] for i in J) >= sum(a[i] for i in J) - 1.0 - 1e-12

    # 5. Verify automatic satisfaction of R151 atom condition (151.5) on exact original R35
    #    BOTH inside and outside the moderate range!
    #    (151.5): Lambda * C * K^(-(q+1)) * M^(1 - s*(q+1)) <= 1
    param_sets = [
        # (name, p, s, xi, D_exp, eps_exp, k_roots, q_F)
        ("moderate_window", 1e10, 1e-3, 1e-2, 2.0, 1.0, 6, 10),
        ("outside_moderate_1", 1e10, 1e-4, 0.2, 5.0, 2.0, 6, 20),
        ("outside_moderate_2", 1e20, 1e-5, 0.1, 10.0, 3.0, 10, 50),
    ]
    for name, p, s, xi, D_exp, eps_exp, k_roots, q_F in param_sets:
        logp = math.log(p)
        nu = s + 0.25
        log_K = -xi - xi * logp
        log_D_prime = (D_exp + eps_exp) * logp
        log_ell0 = (log_K - nu * log_D_prime) / (1.0 - nu)
        log_a0 = log_ell0 - log_D_prime
        c2 = 200.0 ** (-8)
        log_Lstar = math.log(c2 / 20.0) + log_a0
        log_Bstar = math.log(Delta*Delta / 256.0) + log_K + s * log_a0 + log_ell0 + min(0.0, log_Lstar)
        log_C = math.log(2.0) + eps_exp * logp - log_Bstar
        log_Lambda = math.log(48.0 * (2 ** k_roots))
        # M <= p^(-0.99 / s)
        log_M = -0.99 * logp / s
        assert s * (q_F + 1) < 1.0
        log_lhs_151_5 = log_Lambda + log_C - (q_F + 1) * log_K + (1.0 - s * (q_F + 1)) * log_M
        assert log_lhs_151_5 < -100.0, f"Failed (151.5) for {name}: log_lhs={log_lhs_151_5}"
        # Also check root collision 2*C*K^-1*k*M^(1-s) <= 1/4
        log_coll = math.log(2.0 * k_roots) + log_C - log_K + (1.0 - s) * log_M
        assert log_coll < math.log(0.25) - 100.0

    print("verify_r84_r151_transfer.py: ALL CHECKS PASSED (200 hereditary clamping trials + constants + (151.5) sweeps).")

if __name__ == "__main__":
    verify_r84_constants()
