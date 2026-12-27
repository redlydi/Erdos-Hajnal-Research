# R134 CP03 — exact global partition relative normalization, preserving old AP criterion

**PROVED, PARTIAL.** Parent c334c3066afb8bceb23a00e4c0798295eb605021; R134 CP01–02, R280a/d relative rank, original R35 (2). Integration and audit lanes; true finite partition over actual vertices, no new price optimizer. Latest Dot3 R281a-c ba0b5a21 actual proof read. This removes greedy residual entropy slack, and separately retains original R280a's fixed-multiple-s conditional AP when using rank-only greedy. Still conditional on actual local entropy/radius debt.

## 1. Rank-only greedy already gets s-KL and true radius (simpler than CP134.1)
With actual prior ν on B, choose R280a old rank-only maximizing ν(U)/P(U)^(1/d) from current residual of mass R, cell mass c, f=c/R. Since true residual P≤1, −ln P(U)≥d ln1/f. Original (2) at actual ν_U gives
 −ln P(U)≤s E_{ν_U}ln(ν/m)+s ln1/c+xi ln(p y_U)+xi(1−p Eθ)−eta.
Use actual y_U≤y_B/c. Rearrange
 **(d−t)ln1/f≤s E_{ν_U}ln(ν/m)+xi ln(p y_B)+xi(1−pEθ)+t ln1/R−eta.** (134.6)
Full-support cell omit eta. Thus CP134.2 constant role-split obstruction holds with d−t instead of d−s, using SAME sKL and actual baseline radius, not merely tKL. And rank-only greedy conditional AP (280.1) remains original fixed multiple s (no xi loss). Radius-aware variant is slightly better relative exponent but NOT needed for sKL criterion.

## 2. Global optimal actual partition, no greedy +d entropy slack
Fix actual probability ν on actual B, choose ANY maximum over finite partitions C of its positive support of
  **F(C)=sum_c ν(c)[−ln P(c)]−d H(C)**,       d fixed >t, <1/4.
All P(c) true old stable-clique rank product; d is penalty parameter, no local price reopt. Compare one-cell partition ⇒ F≥−ln P(B). Split one optimum cell c into actual T and c\T with r=ν_c(T)∈(0,1). Maximality yields
 r ln(P(c)/P(T))+(1−r)ln(P(c)/P(c\T)) ≤d h_bin(r).
Both logs≥0 by original monotonicity. Hence
 P(T)/P(c) ≥ exp(−d h_bin(r)/r) ≥e^−d r^d
using (1−r)ln1/(1−r)≤r. Each original rank ratio ≥same by monotonicity other sign. Thus every selected actual cell has genuine hereditary relative floors e^−d ν_c(T)^d. R280d flat packet proof works with gamma=(1−d)e^−d D_0^−d under measured role domination D_0, nearunit for fixed role shares and small d.

Average exact proper comparison at conditional ν_c (eta only for actual proper cells), use D chain and y_c≤y_B/ν(c):
 **(d−t)H(C) ≤ sD(ν||m)+xi ln(p y_B)+xi(1−pE_νθ)+ln P(B)−eta Pr(c proper).** (134.7)
No additive greedy entropy constant. This is the EXACT original local rank-normalized entropy debt of the whole measured ν. Could be significantly less than sKL+radius when P(B) small, but for nearwhole X mixture B broad rank≈1. No positive RHS presumed. If conditional supports are proper actual V, η term genuine. If RHS small relative d−t, H(C) small, largest cell mass≥exp(−H(C))≈1. For equal k0 role mixture, each role retains mass≥1−k0(1−ν(c_max)), so all shares near1/k0. More generally if every selected cell has least one role share≤θ<1/k0, conditional role entropy≤h_bin(θ)+(1−θ)ln(k0−1) (maximize entropy given one small share). Thus
 H(C)≥I(role;C)≥ln k0−h_bin(θ)−(1−θ)ln(k0−1).
Role separation has exact positive threshold in (134.7) with no greedy residual term. Conditional AP on selected cells with ν(c)≥p^-D follows directly from original ν AP by polynomial normalization. For bounded H(C), total mass of cells ν(c)<p^-D at most H(C)/(D ln p), no grade-count factor. Thus if debt o(1), entire h admits mixed nearfull cell and old AP; still use (134.3)/(134.5) to pay ORIGINAL J and original target marginal. For ν with ancient private conditional priors, sD+radius can be huge. We have not proved existence of low-debt chart or controlled numerical discount.

## 3. Exact guarded clip for actual measured arm laws
At each actual x of common ordinary-root (or comparable measured) marginal μ_x, define genuine conditional kernel K_i(marker,y|x) for each arm. Apply individual donor age discount χ_i≤1 as necessary so resulting cap≤C τ_i(marker)m_y/u_y (with actual x normalization constants measured). Then CLIP EACH remaining marker row at τ_i(marker): multiply it by min(1,τ_i(marker)/∑_y χ_i K_i). Define actual resulting mass r_i(x)=Σ_marker min(τ_i(marker),Σ_y χ_i K_i). These are true subkernels with pointwise old donor native caps and original marker ordinary unary conditional x, not inference from unrelated ordinary marginals. Sample both independently conditional SAME x, attach original q|x; foreign marker/donor darkness costs now legitimately bounded by original marker conditional τ because other subkernel mass≤1 and original actual q purity. Provided unnormalized common x law ≤poly m and original q conditional native cap, scalar comparison gives
 **j >= poly^-1 [ E_{μ_x} r_A(x) r_B(x) − measured guard losses ].** (134.8)
All additional signs tested on actual law. This is exact even when raw marker posteriors after native crossing have arbitrarily large KL; does not drop additive errors relative to tiny e^-KL. NoSO allows discounts or posterior overlap to vanish superpolynomially. Need force product or strict original comparison; not solved by AP star alone.
Strict Overlap OPEN. EH OPEN.
