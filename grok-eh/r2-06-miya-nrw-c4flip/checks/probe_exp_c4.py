
import numpy as np
import math

def eval_cayley(S_ab, S_bc, S_cd, S_da, S_ac, S_bd):
    N = len(S_ab)
    idx = np.arange(N)
    u1 = idx[:, None, None]
    u2 = idx[None, :, None]
    y = idx[None, None, :]
    g = S_ac[:, None, None] & S_bd[None, :, None]
    r1 = S_bc[None, None, :]
    r2 = S_ab[(u1 - y) % N]
    r3 = S_cd[(u2 - y) % N]
    r4 = S_da[(y - u1 - u2) % N]
    T = g & r1 & r2 & r3 & r4
    U = g & (1 - r1) & (1 - r2) & (1 - r3) & (1 - r4)
    t_cnt = int(T.sum())
    u_cnt = int(U.sum())
    if t_cnt == 0:
        return None
    d_xy = int(T.sum(axis=1).max())
    d_yz = int(T.sum(axis=0).max())
    T_xyz = T[(idx[:, None, None] + idx[None, :, None]) % N,
              (idx[None, :, None] + idx[None, None, :]) % N,
              idx[None, :, None]]
    d_xu2 = int(T_xyz[idx[:, None, None], idx[None, :, None], (idx[None, None, :] - idx[None, :, None]) % N].sum(axis=1).max())
    d_u1z = int(T_xyz[(idx[:, None, None] - idx[None, :, None]) % N, idx[None, :, None], idx[None, None, :]].sum(axis=1).max())
    d_max = max(d_xy, d_yz, d_xu2, d_u1z)
    L3 = (N * N * d_max) / t_cnt
    t = t_cnt / (N**3)
    u = u_cnt / (N**3)
    return L3, t, u, t_cnt, u_cnt, d_max

rng = np.random.default_rng(99)
for N in [15, 25, 35]:
    best_exp = 0.0
    best = None
    for trial in range(10):
        # Start with sparser sets to get large L3
        p = rng.uniform(0.2, 0.7)
        S = [(rng.random(N) < p).astype(np.int64) for _ in range(6)]
        for s in S:
            if s.sum() == 0: s[0] = 1
        res = eval_cayley(*S)
        if res is None or res[0] <= 1.5: continue
        L3, t, u, tc, uc, dm = res
        exp_val = math.log(1.0 / (t + u)) / math.log(L3)
        if exp_val > best_exp:
            best_exp = exp_val
            best = (exp_val, L3, t, u, tc, uc, dm, [s.copy() for s in S])
        for step in range(200):
            k = rng.integers(0, 6)
            i = rng.integers(0, N)
            S[k][i] ^= 1
            res2 = eval_cayley(*S)
            if res2 is not None and res2[0] > 1.5:
                L3_2, t2, u2, tc2, uc2, dm2 = res2
                e2 = math.log(1.0 / (t2 + u2)) / math.log(L3_2)
                if e2 >= exp_val:
                    exp_val, L3, t, u, tc, uc, dm = e2, L3_2, t2, u2, tc2, uc2, dm2
                    if exp_val > best_exp:
                        best_exp = exp_val
                        best = (exp_val, L3, t, u, tc, uc, dm, [s.copy() for s in S])
                    continue
            S[k][i] ^= 1
    if best:
        exp_val, L3, t, u, tc, uc, dm, S = best
        print(f"N={N:2d}: MAX exp C={exp_val:.4f} | L3={L3:.2f}, t={t:.6f} (cnt={tc}), u={u:.6f} (cnt={uc}), dmax={dm}")
        print("   densities:", [round(s.mean(), 3) for s in S])
