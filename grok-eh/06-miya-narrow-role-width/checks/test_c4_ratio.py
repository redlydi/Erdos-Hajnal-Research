
import numpy as np

# Exhaustive / Monte Carlo search over 0-1 matrices M_ab, M_bc, M_cd, M_da, M_ac, M_bd of size N x N:
# Check if we can make t(F) + t(F xor C4) small compared to (1/L)^4,
# where 1/L_exact = max_f { sum f : supp(f) subset F, all 4 3-faces <= 1/N^3 }.
# Wait: for a 0-1 tensor F on N^4, if we just want to see if t(F) + t(F xor C4) can be 0
# when F is NONEMPTY, of course t(F) >= 1/N^4 > 0.
# Instead, compute the RATIO: (t(F) + t(F xor C4)) / (p_3)^k where p_3 is the min 3-face support density of F!
# Wait: if F has a weak law f with all 3-faces <= L/N^3, then p_3 >= 1/L!
# Let's optimize the 6 continuous matrices in [0,1]^{N x N} to minimize (t_F + t_Fl) / (p_2)^6 or similar,
# AND separately let's test the EXACT boolean-function / random-graphon question:
# Can a 4-partite graphon have t(F) = 0 AND t(F xor C4) = 0 while ALL 4 3-faces of F have density >= c > 0?
# WAIT A SECOND!
# In a 4-partite graphon, "all 4 3-faces of F have density >= c" is MUCH WEAKER than "F has a weak law f with cap L"!
# Because F can be EMPTY while all 4 3-faces (red-ab,bc + green-ac, etc.) are dense!
# For example: in F, the 3-face (a,b,c) only sees (ab=1, bc=1, ac=1)!
# If we set ab=bc=cd=da=1 on a 2-block graph where F is empty:
# Wait: let's check if ANY 6 matrices of size N x N can make t(F) = 0 AND t(F xor C4) = 0
# while ALL FOUR 3-face triangles (abc, bcd, cda, dab) of F are dense!

def search_zero_c4_flip(N=3):
    # Check 0-1 matrices on N=3:
    # A 3-face of F is:
    # T_abc: ab=1, bc=1, ac=1
    # T_bcd: bc=1, cd=1, bd=1
    # T_cda: cd=1, da=1, ac=1
    # T_dab: da=1, ab=1, bd=1
    # Wait: if F is EMPTY on N=3, that just means no 4-tuple has all 6 = 1.
    # For a weak law f to exist on F, we MUST have F nonempty (in fact |F| >= N^3 / L)!
    # So for finite N, t(F) >= 1/(L N) ALWAYS!
    # Therefore, to test ASYMPTOTIC behavior as N -> infty, we should check:
    # Given a graphon on N parts, if we scale N = 2, 4, 8, 16, what is the minimum of
    # (t(F) + t(F xor C4)) * L^4?
    # Let's test structured families!
    # Family 1: Product of d copies of a small 4-partite graph G0?
    # Wait: if G = G0^d (coordinatewise AND on edges? No, AND breaks F xor C4!).
    # What about coordinatewise XOR / parity on F_2^d?
    # Let's test ALL affine/linear 2-colorings on F_2^d!
    pass

# Test: on A=B=C=D=F_2^d, suppose each of the 6 bipartite graphs is a linear/quadratic Boolean function of (x, y).
# Even simpler: check on N=4, 6, 8 whether t(F) + t(F xor C4) has a LOWER BOUND in terms of L
# by checking if the 2-step Cauchy-Schwarz works or fails on random/adversarial 0-1 graphs!
rng = np.random.default_rng(7)
for N in [4, 6]:
    min_ratio = 1e9
    best_data = None
    for trial in range(5000):
        # Generate random 0-1 matrices with varying densities
        ps = rng.uniform(0.15, 0.85, 6)
        M = [(rng.random((N, N)) < p).astype(float) for p in ps]
        ab, bc, cd, da, ac, bd = M
        F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
             da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
        tF = np.mean(F)
        if tF == 0:
            continue
        Fl = ((1-ab)[:, :, None, None] * (1-bc)[None, :, :, None] * (1-cd)[None, None, :, :] *
              (1-da.T)[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
        tFl = np.mean(Fl)
        # Uniform law on F: f = F / sum(F). Its max 3-face density L_unif = N^3 * max(3-faces of f)
        S = np.sum(F)
        L_unif = (N**3 / S) * max(
            np.max(np.sum(F, axis=3)),
            np.max(np.sum(F, axis=2)),
            np.max(np.sum(F, axis=1)),
            np.max(np.sum(F, axis=0)),
        )
        ratio = (tF + tFl) * (L_unif ** 4)
        if ratio < min_ratio:
            min_ratio = ratio
            best_data = (tF, tFl, L_unif, ps.round(2).tolist())
    print(f"N={N}: min (tF + tFl) * L_unif^4 = {min_ratio:.6f}, data={best_data}")
