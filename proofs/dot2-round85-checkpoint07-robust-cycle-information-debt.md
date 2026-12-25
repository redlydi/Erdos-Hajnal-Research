# R85 CP07 — robust cycle information debt from actual ring hypergraph packing

PROVEN by entropy lane, independently rechecked. Generalizes R84 CP11 beyond exact zero support. No deletion of original edges or unjustified exact stationary retrim.

## Literal ring LP
Fixed h≥3 disjoint actual role banks, exact shared endpoint probabilities b_i, directed literal signed seam laws γ_i of mass one. Maximize z=sum of nonnegative weights on all actual rings with every seam marginal ≤its given γ_i. Finite LP dual costs a_i(x,y)≥0 with Σ_i a_i(x_i,x_{i+1})≥1 on every literal ring supported on given seams, objective Σ_i E_{γ_i}a_i=z. (Outside seam support can be omitted from rings.) Mark arcs with a_i≥1/h; every real ring meets a mark, total removed genuine law mass Δ=Σ_i γ_i(marked)≤h z. The remaining pair kernels have row/column ≤original b, but do NOT have exact common marginal in general. No step restores them by unproved trimming.

Use ORIGINAL Markov path excluding the closing seam, actual endpoints X,Y, interior Z. Denote closing mark mass d_c and total path mark mass d=Δ−d_c. Let A_x be set of actual interior histories z whose internal arcs and first arc from x are all positive unmarked support; define B_y similarly with last path arc to y. For every retained actual closing arc (x,y), A_x∩B_y empty, else one literal unmarked ring; physical distinctness from disjoint banks. Original path event all arcs unmarked has probability≥1−d by exact path marginal union bound, therefore E_{b_X}P(Z∈A_X|X), E_{b_Y}P(Z∈B_Y|Y)≥1−d. For r∈(0,1/2], except endpoint marginal d/r at each end, survival into its set ≥1−r. On any retained good closing pair, binary log sum gives
 D(P(Z|x)||P_Z)≥(1−r)log(1/P_Z(A_x))−h_bin(r),
and same B_y. Since disjoint, sum≥2(1−r)log2−2h_bin(r). The retained good pair mass under γ_closing≥1−d_c−2d/r, using EXACT original marginals. Integrate both divergences against the ORIGINAL closing γ, not the remaining sublaw's normalized marginal, to obtain
 I(X;Z)+I(Y;Z) ≥ [1−d_c−2d/r]_+ [2(1−r)log2−2h_bin(r)]_+ .
Choose r=sqrt(Δ) when Δ≤1/4 and limiting r→0 if Δ=0. Thus a vanishing actual full ring packing implies at least 2log2−o(1) information from the same real path history. This does not imply the old budget cannot cover that constant. Additional arbitrary cross-endpoint chords may break factorization; this theorem concerns literal seam-ring restrictions, not a fictional all-chord law.

## Stronger rank-certified conditional-support veto
Let physical endpoint prior q≤p^A m^(1−gs) (not necessarily ordinary domination). If every true support of X|Z is F-free with certified tariff ℓ_x≥K' m_x^(ks) and Σ_support ℓ≤1, CP11 log-sum gives I(X;Z)≥H(q)+E_q log ℓ. If the true first entry step has K(y|x)≤C m_y/max(w_x,w_y), old floor w≥K m^s, then information processing and comparison to m give I(X;Z)≤log(C/K)+s E_q age_x. Viability implies E_q age_x≤(H(q)+A log p)/(1−gs), and H(q)≥(1−gs)log1/M−A log p. Combining yields
 [1−(k+1)s/(1−gs)]H(q) ≤ log(C/(KK'))+[(k+1)s A log p]/(1−gs).
Under original hard tiny max atom and polynomial C,K^-1,K'^-1 this is impossible late. This veto works for arbitrary atom-power viable endpoint even deeply ancient bank; a pure wrong cross rectangle on distinct banks still does NOT imply either internal conditional support is EH-certified F-free. Additional structure required.

Both results use the same actual histories and old prices; no score variation on a different optimizer, no inferred higher-order support from marginal flows. Dependencies R84 CP11 ddef02a2, R85 CP01/03. Next: force internal certified support or incompatible history cardinality large enough to beat actual information budget, or use distinct-source selector original cut payments.
