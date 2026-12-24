
import numpy as np

# Let's test if we can construct an explicit counterexample to t(F) + t(F xor C4) >= c L^{-C}
# by checking:
# (A) Continuous graphon optimization on N x N matrices M_ab, M_bc, M_cd, M_da, M_ac, M_bd in [0,1]^{N x N}
#     with a fixed weak law f on a+b+c+d = 0 mod N?
#     WAIT A SECOND! If f is uniform on a+b+c+d = 0 mod N, then EVERY (a,b) is in supp(f), so M_ab MUST be all 1!
#     Instead, take f supported on a subset S subset [N]^4 of size ~ N^3 / L where every 3-face has <= 1 element.
#     Wait: for ANY S subset [N]^4, the minimal 0-1 matrices M_ij that contain S are simply the 2-face projections of S!
#     If M_ab = proj_{ab}(S), etc., then EVERY (a,b) in proj_{ab}(S) has M_ab[a,b] = 1!
#     Can we choose S subset [N]^4 of size ~ N^3 / L (with all 3-faces <= 1, so L_f = N^3 / |S|)
#     such that BOTH:
#       - F(S) = {(a,b,c,d) : all 6 pairs in proj(S)} has size << N^4 / L^C, AND
#       - Fl(S) = {(a,b,c,d) : (a,c) in proj_ac, (b,d) in proj_bd, and ab,bc,cd,da NOT in proj} has size << N^4 / L^C?!
#
# WAIT A SECOND!
# In that setting, we can ALSO add extra 1's to M_ab, M_bc, M_cd, M_da (outside proj(S)) to KILL Fl(S)!!
# Let's test BOTH!
# Specifically, take a 4-partite graph on N vertices per part.
# Test 1: Linear/affine over Z_N:
#   S = {(a,b,c,d) : a + b + c + d = 0 mod N, and a-b in I_1, b-c in I_2, c-d in I_3, d-a in I_4, a-c in I_5, b-d in I_6}
# Let's check what happens on Z_N with intervals I_1..I_6!

def check_zn(N=16):
    # Suppose M_ab[a,b] = 1 iff (b - a) mod N in I_ab, etc.
    # For a+b+c+d = 0? No, for parallelogram a - b + c - d = 0 mod N:
    # Let u = b - a, v = c - b, w = d - c, z = a - d (so u+v+w+z = 0 mod N).
    # Diagonals: c - a = u + v, d - b = v + w!
    # Wait: if u,v,w,z are in [0, k-1], then u+v+w+z = 0 mod N forces u=v=w=z=0 (if 4k < N) OR u+v+w+z = N!
    # Let's check u+v+w+z = N with u,v,w,z in [0, k] (where k < N/3):
    # Wait: if u,v,w,z in [0, k] and u+v+w+z = N, then (u,v,w) determines z = N - u - v - w,
    # and the 3-faces (a,b,c) only fix (u,v), which has density ~ (k/N)^2!
    # Check t(F) and t(F xor C4) for interval sets on Z_N!
    for k in [N//4, N//4 + 1, N//3, N//2]:
        I = set(range(k)) # size k, density k/N
        # ab=1 iff (b-a)%N in I; ac=1 iff (c-a)%N in I_ac
        # Try I_ac = I_bd = [k//2, 3*k//2]
        I_diag = set(range(k//2, min(N, k + k//2)))
        # Count F and F xor C4 (by translation invariance fix a=0!)
        tF = 0
        tFl = 0
        for b in range(N):
            ab = (b in I)
            for c in range(N):
                ac = (c in I_diag)
                if not ac: continue
                bc = ((c - b) % N in I)
                for d in range(N):
                    bd = ((d - b) % N in I_diag)
                    if not bd: continue
                    cd = ((d - c) % N in I)
                    da = ((-d) % N in I)
                    if ab and bc and cd and da:
                        tF += 1
                    if (not ab) and (not bc) and (not cd) and (not da):
                        tFl += 1
        print(f"N={N}, k={k}: tF={tF/N**3:.5f}, tFl={tFl/N**3:.5f}")

check_zn(20)
