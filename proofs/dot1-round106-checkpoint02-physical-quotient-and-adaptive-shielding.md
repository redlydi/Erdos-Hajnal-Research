# DOT-1 R106 CP02 — Simultaneous physical quotient repair and adaptive old-packet shielding

PARTIAL; no Strict Overlap closure. Original R35 LOG only. External sync: Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 a3dfabe15075304c3ddada48685e753e8f237a84 (new CP05). The following two mechanisms use exact relative or absolute original proper comparisons, not the new cardinal-owner coefficients.

## 1. A variable-cell physical quotient theorem with no number-of-cells loss

Let C_i be an actual partition of V into at least two nonempty cells, at least one of size >1. q_i=m(C_i), μ_i=m|C_i/q_i, y_i=y_{C_i}(μ_i), α_i,ω_i old physical ranks. For signs separately let g_i^s,g_i^c be the exact optimum log-price gains on C_i over the original prices, U_i=e^{-g_i^s},V_i=e^{-g_i^c}. Choose arbitrary clipping parameters L_i^s,L_i^c>0. Define
  ℓ_i=α_i/(e L_i^s)+ω_i/(e L_i^c),
  n^+_{ij}=Σ_{x∈C_i,y∈C_j,xy red} μ_i(x) μ_j(y)/max(u_x,u_y),
  n^-_{ij}=Σ_{x∈C_i,y∈C_j,xy blue} μ_i(x) μ_j(y)/max(v_x,v_y).
All prices old; these are relative physical invoices, not nominal cluster conflicts.

Choose one actual representative per cell, forming its true induced quotient F (no editing). Set E_s=max over actual stable sets I of F of Σ_{i<j∈I}L_i^s L_j^s n^+_{ij}; E_c analog over actual cliques with n^-.
Then
  η ≤ ξ[ln(y_F(q)/y_V)+Σ_i q_i ln y_i]
       +Σ_i q_i ℓ_i+ln(1+E_s)+ln(1+E_c).                (106.2)
Proof: on each cell use the true locally optimal *new* stable price u'_x. Matched law has old weighted inclusion μ_i(x)r_x with r_x=u_x/u'_x. Its expected old rank E_{μ_i}r≤α_i and its geometric mean is U_i. Independently thin each included label by min(1,L_i^s/r_x). The resulting legal old stable packet has weighted incidence ≤L_i^s μ_i and expected old rank ≥exp(E ln min(r,L_i^s))≥U_i exp(−α_i/(e L_i^s)), using ln(r/L)_+≤r/(eL). For any actual stable I of F sample these packets independently over i∈I; delete cheaper old endpoint of each actual red conflict, deduplicating. Expected deletion before deduplication at pair i,j is at most L_i^s L_j^s n^+_{ij}. Hence Σ_{i∈I} U_i exp(−α_i/(e L_i^s))≤1+E_s. Dividing by 1+E_s gives feasible stable quotient prices. Clique mirror identical, with actual blue conflicts. Exact entropy decomposition and log-price decomposition through local optimal prices; apply original absolute proper comparison to all cells and actual quotient with constructed feasible prices. This proves (106.2). No maximum-witness rank transfer between graphs. The sign-specific maxima pay a conflict at most once in each actual witness invoice.

Random-representative strengthening: choose independent representative X_i~μ_i. Assume qmax=max q_i≤y=1/p and set δ=p qmax/ε²<1/2 for ε>0. Let d_ij be ordinary red density μ_i×μ_j. Put
  D=Σ_i q_i ln(1/y_i),
  E=Σ_{i<j}[L_i^s L_j^s(1−d_ij)n^+_ij+L_i^c L_j^c d_ij n^-_ij].
A sufficient strict contradiction is
  ξ(1−δ)D > t h₂(δ)+ξ ln(1+ε)+Σ_i q_i ℓ_i+E.        (106.3)
For proof, at a fixed representative x_i, its random red row R_i=Σ_{j≠i}q_j 1_{x_iX_j+} has mean≤y and variance≤qmax*y, by independent representatives. Chebyshev gives P(R_i>(1+ε)y)≤δ uniformly, without union bound over cells. Remove precisely the bad cells, total width f, good width w=1−f. On the good quotient all rows≤(1+ε)y/w and atoms≤y/w. It is an actual proper induced representative graph: if f>0 proper automatically, if f=0 by initial nonsingleton; even one surviving representative is allowed. Apply previous packet feasibility and proper local comparisons to good cells and actual good quotient with masses q_i/w. On bad union if nonempty use original proper comparison with old prices and y_bad≤y/f. Exact entropy splitting, not conditioning away the old cost, gives
  η ≤ t h₂(f)+w ξ ln(1+ε)−ξΣ_good q_i ln(1/y_i)
       +Σ_good q_i ℓ_i+w[ln(1+E_s^good)+ln(1+E_c^good)].
For f=1 omit entire outcome (no proper comparison on V). On that outcome define RHS 0. P(f=1)≤E f≤δ. Taking expectation: E h₂(f)≤h₂(δ), expected retained debit≥(1−δ)D, expected log repair ≤ E by ln(1+z)≤z and since independent rep sign on i,j has probability d_ij. Thus (1−Pr(f=1))η≤RHS of (106.3) with the debit moved left. Strict reverse impossible. Bernstein replaces δ by exp(−ε² y/[2qmax(1+ε/3)]) if desired. Neither fixed number of cells nor minimum age assumed. Choosing L_i=R q_i converts the error part to absolute native invoices, with clipping cost Σ_i α_i/(eR) (or clique); other choices optimize heterogeneous cell costs. This is a genuine same-original-score quantitative approximate-module exclusion, not an ordinary row-density-only theorem. No proof that strict failure supplies such a partition with the measured native mixed-error debit.

## 2. Original activity-weighted aggregate shielding, for actual adaptive histories

Set B(F)=s m(F)+ξπ(F) for an actual excluded F, T=V\F. For x∉F, let b_u(x,F) be maximum old stable price of a genuine stable witness through x in T, b_v analog. The rooted vectors u/b_u and v/b_v are feasible on T. R35 proper comparison (2) at μ_T implies
  Σ_{x∉F}m_x ln[1/(b_u b_v)]+η(1−f)≤B(F),     f=m(F)>0.
This uses (1−f)ln(1/(1−f))≤f, p y_T≤1/(1−f). For F=∅ old rooted ranks equal1, use zero bound. Also π(F)≤f[1+(t/ξ)ln(1/f)] by (2) with old prices and μ_F, so B(F)≤t f(1+ln(1/f)) uniformly for tiny actual deleted sets.

Fix a sign w=u or v, a probability σ supported T with σ≤D0 m, threshold r=e^{-ℓ}. Permit actual homogeneous witnesses J containing their source x∈T with old rank w(J)≥r. If every permitted witness through x hits B (vacuously including absence), then x∈B or b_w(x,F∪B)<r, hence the violating σ-mass≤D0 m(B)+D0[B(F)+s m(B)+ξπ(B)]/ℓ (if F∪B=V the trivial source-in-B bound suffices). Consider finite LP Q(x,J) with source rows ≤σ_x and aggregate OLD weighted incidence columns ≤D0[(1+s/ℓ)m_y+(ξ/ℓ)π_y]. Dual a_x+Σ_{j∈J} w_j b_j≥1, nonnegative duals. For z∈(0,1), a_x<1−z implies each permitted J hits B_z={b_j>z}, since w(J)≤1. Integrate in z: Eσ(1−a)_+≤D0B(F)/ℓ+Σ_y c_y min(1,b_y)≤D0B(F)/ℓ+Σ_y c_y b_y. Every dual has value≥1−D0B(F)/ℓ. This proves actual paid source-conditioned witness law with this mass and near-saturated old rank≥r. Both signs can be joined on the common source sublaw min(rows_s,rows_c), losing at most 2D0 B(F)/ℓ; disintegrate ONLY after conditioning on the SAME source. The signs need no mutual homogeneous condition on the two witnesses; both are real and preserve all old source roles.

For actual adaptive histories h with probabilities λ_h, σ_h≤D_h m and exclusions F_h, same construction separately on each actual h, min on source, gives loss≤2 E D_h B(F_h)/ℓ and aggregate old columns bounded by E D_h times above common reference. Density tail pruning is legitimate if paid against σ_h (not m). In particular R105 CP04/CP06 private A-law with b frozen has y,x ordinary marginal density p^{o(1)}, avoiding N[b]; F=N[b] width≤1/p+M. Choose ℓ=p^{-1/3}; attach genuine both-sign packets through either y or x avoiding N[b], rank≥1−p^{-1/3}, with actual lost mass p^{-2/3+o(1)} (tP subpower since P=ln p); conditional disintegration preserves the ORIGINAL full private arm record. Mirror B. For fixed finite old labels in F_h whose largest atom≤a_h, if a retained label has m_x≥a_h and conditional cap σ_h(x)≤p^A m_x^{1-bs} after normalization, then D_h≤p^A a_h^{-bs}, so D_h B(F_h)≤p^A t k a_h^{1-bs}(1+ln(1/a_h)), superpolynomially small by hard M for fixed A,b,k. Thus any fixed polynomial precision ℓ is available in this age order. Does not extend automatically to entire old neighborhoods at arbitrary conditional D_h.

This is the original max-row LOG version of a shielding idea from Dot3 R203, with explicit activity payment, not a transfer from LOGCARD. It attaches old homogenous witnesses, not the missing common physical apex. Appending a single marker of rank≤2/p does not pay ℓ=p^{-1/3}. Need aggregate compatible marker rank or a same-history feasible price variation. Independent dual and actual rank checks performed.

## 3. New external selector (not a silent replacement)

Dot3 CP05 a3dfabe selects directly L#=sH+E ln(uv)−ξ ln y−z ln |T|, 0<z<s, e=s−z. Proper differences acquire extra −z ln(n/k), Gibbs has +z ln n, minimum atom ≥ z/[n(s+ξp)+z], and actual old inverse age bounds in the paper. These are useful for a *new* EH bypass attempt, not a proof of fixed-original-R35 Strict Overlap. In particular (106.2),(106.3) used ABSOLUTE proper score ≤0, which on L# becomes ≤z ln k; the quotient/local decomposition has a real cardinal bill and cannot be carried across unchanged. R35 (2)-only results can be checked individually. The selected owner does not yet force shared mixed bias or ordinary two-arm width.

First missing step: turn one-arm shielding or absence-driven trace cells into a single actual approximate quotient satisfying (106.3), or force root activation and Δ from true full optimum. Neither is assumed. The finite mixed-bias criterion CP01 remains correct. 
