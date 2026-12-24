
import numpy as np

# Test whether we can find 6 matrices (AB, BC, CD, DA, AC, BD) in {0,1}^{NxN}
# and a probability distribution f on (a,b,c,d) supported on F (AB=BC=CD=DA=1, AC=BD=1)
# such that max 3-face density L is small, while t(F) + t(F xor C4) is tiny!
# Wait: F xor C4 has AB=BC=CD=DA=0, AC=BD=1.

# First, check a concrete 2-block (N=2) or 3-block (N=3) or 4-block (N=4) exhaustive/random search!
# Wait: if we have a finite N x N 0-1 graph with a weak law f supported on F,
# then t(F) = |F| / N^4 >= (1 / (L N)) ... wait: for fixed N, t(F) > 0 if f exists!
# What we really want to know is: as N -> infty (with L = O(1)), can t(F) + t(F xor C4) -> 0?
# In graphon language: M_AB, M_BC, M_CD, M_DA, M_AC, M_BD in [0,1]^{NxN},
# let F_tens[a,b,c,d] = M_AB[a,b]*M_BC[b,c]*M_CD[c,d]*M_DA[d,a]*M_AC[a,c]*M_BD[b,d].
# Notice: if there exists a weak law f <= F_tens (meaning supp(f) subset {F_tens > 0}) with all 3-faces <= L/N^3,
# then in particular the 0-1 indicator of F has ALL 4 3-face projections >= 1/L!
# Wait: for a 0-1 graphon, a weak law f with all 3-faces <= L/N^3 exists iff
# by max-flow / LP, max sum f(a,b,c,d) subject to f(a,b,c,d)=0 outside F and all 3-faces <= L/N^3 is >= 1.
# Even simpler: check the 2-colorings of the 6 edges of K_4 on blowups!
# Wait: in a blowup of a finite 4-partite graph on N vertices per part:
# if F is nonempty, then t(F) >= 1/N^4, which is > 0!
# To get t(F) + t(F xor C4) = o(1/poly(L)) as N -> infty, we need a FAMILY of graphs as N -> infty!

# WAIT A SECOND! Let's check a super simple algebraic/product family:
# Take A = B = C = D = {0, 1}^d (or Z_m^d), and try to make BOTH t(F) and t(F xor C4) = exp(-Theta(d^2)) or 0!
# Wait: what if we take a 0-1 graph on N=4, 6, 8 where we minimize (t(F) + t(F xor C4)) * L^4?
# Let's check! If inf (t(F) + t(F xor C4)) * L^C -> 0 as N grows, we'll see the ratio drop with N!

def min_ratio_c4(N=4, trials=40, steps=400, lr=0.2):
    rng = np.random.default_rng(123)
    best = 1e9
    best_info = None
    # Optimize 6 matrices M_ab, M_bc, M_cd, M_da, M_ac, M_bd in [0,1]^{NxN}
    # Objective: log(t_F + t_Fflip + 1e-9) + 2*log(L_proxy)
    # where L_proxy = 1 / min(4 3-face densities of F_tens... wait: 3-face of F_tens is NOT 1/L,
    # if F_tens is sparse, the 3-face of F_tens is small!
    # Wait: the 3-face of f is <= L/N^3, so the 3-face SUPPORT size of F is >= N^3/L!
    # Even simpler: optimize f directly? No, N^4 for N=5 is 625, super fast!
    for tr in range(trials):
        Z = [rng.normal(0, 0.7, (N, N)) for _ in range(6)]
        # Also optimize a distribution f on (N,N,N,N)? No, just check 0-1 matrices or soft matrices!
        for st in range(steps):
            M = [1.0 / (1.0 + np.exp(-z)) for z in Z]
            ab, bc, cd, da, ac, bd = M
            # F_tens[a,b,c,d] = ab[a,b]*bc[b,c]*cd[c,d]*da[d,a]*ac[a,c]*bd[b,d]
            # Wait: for continuous M, t_F = mean(F_tens)
            # t_flip = mean((1-ab)*(1-bc)*(1-cd)*(1-da)*ac*bd)
            F = (ab[:, :, None, None] * bc[None, :, :, None] * cd[None, None, :, :] *
                 da.T[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
            Fl = ((1-ab)[:, :, None, None] * (1-bc)[None, :, :, None] * (1-cd)[None, None, :, :] *
                  (1-da.T)[:, None, None, :] * ac[:, None, :, None] * bd[None, :, None, :])
            tF = np.mean(F)
            tFl = np.mean(Fl)
            # Necessary condition for a weak law f on F with 3-face cap L:
            # Each 3-face of F_indicator has mass >= 1/L!
            # For soft M, approximate indicator(exists d: F[a,b,c,d]>0) by 1 - prod_d (1 - F[a,b,c,d])
            # or simply soft-max over d: s_abc = 1 - exp(-N * mean_d F[a,b,c,d])
            # Wait: if F is 0-1, sum_d F[a,b,c,d] >= 1 iff exists d!
            # Smooth proxy: 1 - prod_d (1 - F[a,b,c,d])
            s_abc = 1.0 - np.prod(1.0 - F, axis=3)
            s_abd = 1.0 - np.prod(1.0 - F, axis=2)
            s_acd = 1.0 - np.prod(1.0 - F, axis=1)
            s_bcd = 1.0 - np.prod(1.0 - F, axis=0)
            p3 = min(np.mean(s_abc), np.mean(s_abd), np.mean(s_acd), np.mean(s_bcd))
            # Actually let's just check random/structured 0-1 graphs with exact LP!
            break
    print("Ready for exact 0-1 / algebraic check")

min_ratio_c4()
