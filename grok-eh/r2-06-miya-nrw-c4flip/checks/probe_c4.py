
import numpy as np

def compute_L_and_tu(AC, BD, AB, BC, CD, DA):
    """
    Given 0/1 adjacency matrices of shape (n, n):
    F: AC=1, BD=1, AB=1, BC=1, CD=1, DA=1
    U: AC=1, BD=1, AB=0, BC=0, CD=0, DA=0
    Returns (t, u, L_min_3face) where L_min_3face is the minimum L for a weak law f on F
    with all four 3-face marginals <= L / n^3.
    """
    n = AC.shape[0]
    # Count F and U
    # F(a,b,c,d) = AC[a,c]*BD[b,d]*AB[a,b]*BC[b,c]*CD[c,d]*DA[d,a]
    # Use einsum
    t_cnt = np.einsum('ac,bd,ab,bc,cd,da->', AC, BD, AB, BC, CD, DA, optimize=True)
    u_cnt = np.einsum('ac,bd,ab,bc,cd,da->', AC, BD, 1-AB, 1-BC, 1-CD, 1-DA, optimize=True)
    t = t_cnt / (n**4)
    u = u_cnt / (n**4)
    return t, u, int(t_cnt), int(u_cnt)

def best_L_uniform_on_F(AC, BD, AB, BC, CD, DA):
    """Compute exact L for uniform measure on F (upper bound on optimal L)."""
    n = AC.shape[0]
    # 4D tensor for small n
    F = (AC[:, None, :, None] * BD[None, :, None, :] *
         AB[:, :, None, None] * BC[None, :, :, None] *
         CD[None, None, :, :] * DA.T[:, None, None, :])
    cnt = F.sum()
    if cnt == 0:
        return None, 0.0, 0.0
    m_abc = F.sum(axis=3).max()
    m_abd = F.sum(axis=2).max()
    m_acd = F.sum(axis=1).max()
    m_bcd = F.sum(axis=0).max()
    L3 = max(m_abc, m_abd, m_acd, m_bcd) * (n**3) / cnt
    t = cnt / (n**4)
    U = (AC[:, None, :, None] * BD[None, :, None, :] *
         (1-AB)[:, :, None, None] * (1-BC)[None, :, :, None] *
         (1-CD)[None, None, :, :] * (1-DA.T)[:, None, None, :])
    u = U.sum() / (n**4)
    return L3, t, u

# Test 1: Half-graph with diagonals constrained!
print("=== Test 1: Half-graph with constrained diagonals ===")
for n in [6, 10, 16]:
    idx = np.arange(n)
    A = idx[:, None]
    B = idx[None, :]
    # ab red iff a <= b, bc red iff b <= c, cd red iff c <= d, da red iff d <= a
    # ac green iff a <= c, bd green iff b <= d
    M = (A <= B).astype(np.int64)
    L3, t, u = best_L_uniform_on_F(M, M, M, M, M, M)
    print(f"n={n:2d}: L3={L3:.2f}, t={t:.6f}, u={u:.6f}, (t+u)*L3^1.5={(t+u)*L3**1.5:.4f}")

# Test 2: Adversarial search for small n=5,6,7 to minimize (t+u) * L3^C
print("\n=== Test 2: Simulated annealing minimizing (t+u)*L3^3 on n=6 ===")
rng = np.random.default_rng(42)
n = 6
best_score = 1e9
best_state = None
for trial in range(10):
    mats = [rng.integers(0, 2, size=(n, n)) for _ in range(6)]
    res = best_L_uniform_on_F(*mats)
    if res[0] is None:
        continue
    L3, t, u = res
    score = (t + u) * (L3 ** 3)
    for step in range(400):
        k = rng.integers(0, 6)
        i, j = rng.integers(0, n), rng.integers(0, n)
        mats[k][i, j] ^= 1
        res2 = best_L_uniform_on_F(*mats)
        if res2[0] is not None:
            L3_2, t2, u2 = res2
            s2 = (t2 + u2) * (L3_2 ** 3)
            if s2 <= score:
                score, L3, t, u = s2, L3_2, t2, u2
                if score < best_score:
                    best_score = score
                    best_state = (L3, t, u, [m.copy() for m in mats])
                continue
        mats[k][i, j] ^= 1
L3, t, u, mats = best_state
print(f"Best n=6: L3={L3:.3f}, t={t:.6f}, u={u:.6f}, (t+u)*L3^2={(t+u)*L3**2:.4f}, (t+u)*L3^3={(t+u)*L3**3:.4f}")
print("densities (AC,BD,AB,BC,CD,DA):", [round(m.mean(), 3) for m in mats])
