
import numpy as np

def test_c4_graphon(N=8, trials=30, steps=600, lr=0.15):
    """
    Search for [0,1] matrices M1(AB), M2(BC), M3(CD), M4(DA) of size N x N
    minimizing t_red(C4) + t_blue(C4) while keeping:
      - red C4 support exists with high entropy / low 3-face cap L.
    Actually even simpler: fix a weak law f on a+b+c+d=0 mod N (so EVERY 3-face has exact density 1/N^3, L=1!!).
    WAIT: if f is uniform on a+b+c+d=0 mod N, then EVERY (a,b) appears in f, so M1 MUST be all 1!
    What if f is supported on a subset S of size ~ N^3 / L where every 3-face has <= 1 element?
    Then M1, M2, M3, M4 must be 1 on the 2-face projections of S!
    """
    # Let's test a general optimization over M1,M2,M3,M4 in [0,1]^{NxN}
    # First: for any 4 matrices M1,M2,M3,M4, what is min of t_red + t_blue
    # subject to ALL 4 red 3-paths having density >= rho?
    # Red 3-path densities:
    # P1 = mean(M1 M2 M3), P2 = mean(M2 M3 M4), P3 = mean(M3 M4 M1), P4 = mean(M4 M1 M2)
    rng = np.random.default_rng(42)
    best = 1.0
    best_info = None
    for tr in range(trials):
        # logits
        Z = [rng.normal(0, 0.5, (N, N)) for _ in range(4)]
        for st in range(steps):
            M = [1.0 / (1.0 + np.exp(-z)) for z in Z]
            B = [1.0 - m for m in M]
            # t_red = tr(M0 M1 M2 M3) / N^4
            M01 = M[0] @ M[1]
            M23 = M[2] @ M[3]
            t_red = np.sum(M01 * M23.T) / (N**4)
            B01 = B[0] @ B[1]
            B23 = B[2] @ B[3]
            t_blue = np.sum(B01 * B23.T) / (N**4)
            # 3-path densities (necessary for L <= 1/rho!)
            P012 = np.sum(M01 @ M[2]) / (N**4)
            P123 = np.sum(M[1] @ M23) / (N**4)
            P230 = np.sum(M23 @ M[0]) / (N**4)
            P301 = np.sum(M[3] @ M01) / (N**4)
            # Wait: for a weak law f with 3-face cap L, the number of red 3-paths (a,b,c) is >= N^3/L,
            # so P012 = (1/N^3) sum_{a,b,c} M0[a,b] M1[b,c] ... wait: (a,b,c) is a 2-path!
            # A 3-face is (a,b,c) which has edges ab, bc (a 2-path), NOT a 3-path!
            # Wait: for (a,b,c,d) to be a red C4, the 3-face (a,b,c) only constrains ab, bc!
            # Let's check exact minimum of t_red + t_blue subject to each 2-path density >= 0.25!
            p01 = np.sum(M01) / (N**3)
            p12 = np.sum(M[1] @ M[2]) / (N**3)
            p23 = np.sum(M23) / (N**3)
            p30 = np.sum(M[3] @ M[0]) / (N**3)
            # penalty if any p_ij < 0.25
            pen = 0.0
            grads = [np.zeros((N, N)) for _ in range(4)]
            # grad of t_red: d/dM0 = (M1 M2 M3)^T / N^4
            grads[0] += (M[1] @ M23).T / (N**4)
            grads[1] += (M23 @ M[0]).T / (N**4)
            grads[2] += (M[3] @ M01).T / (N**4)
            grads[3] += (M01 @ M[2]).T / (N**4)
            # grad of t_blue: - (B...)^T / N^4
            grads[0] -= (B[1] @ B23).T / (N**4)
            grads[1] -= (B23 @ B[0]).T / (N**4)
            grads[2] -= (B[3] @ B01).T / (N**4)
            grads[3] -= (B01 @ B[2]).T / (N**4)
            # grad of penalty for 2-paths < 0.25
            target = 0.25
            J = np.ones((N, N))
            for idx, (val, i, j) in enumerate([(p01,0,1),(p12,1,2),(p23,2,3),(p30,3,0)]):
                if val < target:
                    w = 20.0 * (target - val)
                    grads[i] -= w * (J @ M[j].T) / (N**3)
                    grads[j] -= w * (M[i].T @ J) / (N**3)
            for k in range(4):
                Z[k] -= lr * grads[k] * M[k] * (1.0 - M[k]) * (N**2)
        M = [1.0 / (1.0 + np.exp(-z)) for z in Z]
        B = [1.0 - m for m in M]
        t_red = np.sum((M[0]@M[1]) * (M[2]@M[3]).T) / (N**4)
        t_blue = np.sum((B[0]@B[1]) * (B[2]@B[3]).T) / (N**4)
        pmin = min(np.sum(M[0]@M[1]), np.sum(M[1]@M[2]), np.sum(M[2]@M[3]), np.sum(M[3]@M[0])) / (N**3)
        if pmin >= 0.24 and t_red + t_blue < best:
            best = t_red + t_blue
            best_info = (t_red, t_blue, pmin, [np.mean(m) for m in M])
    print(f"N={N}: best t_red+t_blue = {best:.6f}, info = {best_info}")

test_c4_graphon(N=4)
test_c4_graphon(N=6)
test_c4_graphon(N=8)
