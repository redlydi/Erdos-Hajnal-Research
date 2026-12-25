# R86 CP17 — phase parity, determinant veto, and one-blue endpoint price

PROVEN conditional structure; no full optimizer contradiction. Inputs CP08, CP14, R85 CP21 (exact genuine stationary common law). Audit and rank lanes, root verification. Synchronization as CP14.

## A. All supported successor permutations must be even
In an optimal unrestricted shortest-winding decomposition from CP14, fix any positive actual simple k*ell-cycle C and one seam. Label its source and target ell vertices by their aligned old successors, so all diagonal entries are permitted desired arcs. Let P be any permutation supported on the actual desired incidence matrix at that seam. Replace all ell old successor arcs there by those of P, keeping every other actual arc in C. The resulting set is a disjoint union of simple directed cycles, its lap permutation is the original cyclic permutation composed with P (up to conjugation; composition orientation does not affect parity). If there were >=2 resulting cycles, replacing a positive common cycle weight in the minimum-winding LP would strictly reduce the squared lap cost, preserving every physical vertex marginal. Thus the resulting lap permutation must be one ell-cycle, with sign (-1)^(ell-1). The old permutation has this same sign, so P must be even. In particular an even directed off-diagonal cycle in the aligned incidence matrix is impossible, by choosing that successor permutation and diagonal elsewhere.

Consequently any nonnegative matrix M on that supported seam has per(M)=det(M): every term of a nonzero product comes from an even permutation. If M is exactly doubly stochastic in these SAME aligned phase labels, the van der Waerden permanent inequality gives per(M)>=ell!/ell^ell>=e^(-ell) and Hadamard gives det(M)<=prod_i ||M_i||_2<=prod_i sqrt(max_j M_ij). Hence
 (1/ell) sum_i log(1/max_j M_ij)<=2.
In particular an aligned exact uniform-phase coupling all of whose conditional probabilities are strictly smaller than e^-2 is impossible. This is stronger than CP14's pair-switch obstruction, but exact alignment is critical. CP08 exact broad role marginals do NOT supply conditional doubly stochastic phase laws on the vertices of each selected minimum-winding cycle; approximately balanced phase laws may have a long one-way shift and arbitrarily small boundary defect. No native cap is claimed for the unrestricted cycle decomposition. Thus the new determinant obstruction is measurable but not yet an original rank contradiction.

## B. One-blue no-closure forces endpoint price asymmetry
Consider actual disjoint roles A=A_1,A_2,...,A_h=C, and all required path seams red, last closing seam blue. Let F_i be actual red path seam laws with common marginals b_i<=mu_i of mass g>=1-d, native bound L mu_i(x)mu_{i+1}(y)/max(u_x,u_y), mu_i original normalized on A_i. Suppose no literal one-blue ring. Then every genuine red path has red endpoints A,C, since roles disjoint exclude equality and blue closure is absent.

Fix 0<r<1. Trim the first target labels y with b_2(y)<(1-r)mu_2(y), losing mass <=d/r by the common marginal defect and b_2<=mu_2. On remaining y,
 F_1(x,y)<=L mu_A(x)b_2(y)/[(1-r)u_x].
Push through the remaining actual Markov path transitions F_i/b_i (arbitrary values on zero rows irrelevant). This preserves the domination by b_C and gives a genuine endpoint sublaw P on RED A x C, of mass >=g-d/r, with
 P(x,z)<=L mu_A(x)b_C(z)/[(1-r)u_x],
 P_A<=mu_A.
The original red degree radius 1/p on m implies b_C(N(x))<=1/[p m(C)]. Hence summing over actual allowed z gives
 P_A(x)<=L mu_A(x)/[(1-r)p m(C)u_x].
Labels x with P_A(x)<(1-r)mu_A(x) have total mu_A mass <= (d+d/r)/r. Outside this exception, simultaneously
 u_x<= L/[(1-r)^2 p m(C)].
The mirror reversed actual path forces the same bound on u_z in C with m(A), outside the corresponding exception. Using the original product floor u_x v_x>=K m_x^s, the SAME x obeys
 v_x>=K (1-r)^2 p m(C)m_x^s/L.
No multiplication of independent donor densities, no reoptimization, no substitute banks. The result is a precise constraint on true endpoint price asymmetry and may feed an age-tier test when m_x^s is near p^-1. At arbitrary ancient scale the latter lower bound can vanish arbitrarily; this regime remains open.

**Next step:** after CP16 showed that proper-support inequalities (not merely KKT) are essential, seek a single true within-cycle phase balance or hierarchical rank amplification that charges these tiny prices at once. All-sign common marginals alone are insufficient.
