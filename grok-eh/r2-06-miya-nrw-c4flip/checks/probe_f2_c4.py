
import numpy as np

def eval_f2(S_ab, S_bc, S_cd, S_da, S_ac, S_bd):
    N = len(S_ab) # power of 2
    idx = np.arange(N)
    u1 = idx[:, None, None]
    u2 = idx[None, :, None]
    y = idx[None, None, :]
    g = S_ac[:, None, None] & S_bd[None, :, None]
    r1 = S_bc[None, None, :]
    r2 = S_ab[u1 ^ y]
    r3 = S_cd[u2 ^ y]
    r4 = S_da[y ^ u1 ^ u2]
    T = g & r1 & r2 & r3 & r4
    U = g & (1 - r1) & (1 - r2) & (1 - r3) & (1 - r4)
    t_cnt = int(T.sum())
    u_cnt = int(U.sum())
    if t_cnt == 0:
        return None
    d_xy = int(T.sum(axis=1).max())
    d_yz = int(T.sum(axis=0).max())
    T_xyz = T[idx[:, None, None] ^ idx[None, :, None],
              idx[None, :, None] ^ idx[None, None, :],
              idx[None, :, None]]
    d_xu2 = int(T_xyz[idx[:, None, None], idx[None, :, None], idx[None, None, :] ^ idx[None, :, None]].sum(axis=1).max())
    d_u1z = int(T_xyz[idx[:, None, None] ^ idx[None, :, None], idx[None, :, None], idx[None, None, :]].sum(axis=1).max())
    d_max = max(d_xy, d_yz, d_xu2, d_u1z)
    L3 = (N * N * d_max) / t_cnt
    t = t_cnt / (N**3)
    u = u_cnt / (N**3)
    return L3, t, u, t_cnt, u_cnt, d_max

rng = np.random.default_rng(7)
for d in [4, 5]:
    N = 1 << d
    best = None
    for trial in range(15):
        S = [rng.integers(0, 2, size=N) for _ in range(6)]
        for s in S:
            if s.sum() == 0: s[0] = 1
        res = eval_f2(*S)
        if res is None: continue
        L3, t, u, tc, uc, dm = res
        score = (t + u) * (L3 ** 2.5)
        for step in range(300):
            k = rng.integers(0, 6)
            i = rng.integers(0, N)
            S[k][i] ^= 1
            res2 = eval_f2(*S)
            if res2 is not None:
                L3_2, t2, u2, tc2, uc2, dm2 = res2
                s2 = (t2 + u2) * (L3_2 ** 2.5)
                if s2 <= score:
                    score, L3, t, u, tc, uc, dm = s2, L3_2, t2, u2, tc2, uc2, dm2
                    if best is None or score < best[0]:
                        best = (score, L3, t, u, tc, uc, dm, [s.copy() for s in S])
                    continue
            S[k][i] ^= 1
    if best:
        score, L3, t, u, tc, uc, dm, S = best
        print(f"F_2^{d} (N={N}): L3={L3:.2f}, t={t:.5f} (cnt={tc}), u={u:.5f} (cnt={uc}), dmax={dm}, (t+u)*L3^1.5={(t+u)*L3**1.5:.4f}, (t+u)*L3^2={(t+u)*L3**2:.4f}")
        print("   densities:", [round(s.mean(), 3) for s in S])
