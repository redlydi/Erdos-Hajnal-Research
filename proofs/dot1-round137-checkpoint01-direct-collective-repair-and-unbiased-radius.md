# R137 CP01 — direct collective clique-only contradiction tests, with actual radius paid

**PARTIAL.** Starting 5b4668566d09669eb013700ede9052355ccdfef1. Six full-proof lanes, no separate audits. Latest new input Dot2 R118 22a7c71b406bef4c82a7e07c96da8d6642ecf0af / final 919ee4022d28895439a42570bcc50fa6ed1d5616: literal no-overlap near-twin transport using w=eps u v and one age exponent. It does NOT derive literal no-overlap from original numeric failure and does not cover arbitrary full exterior. We attack the full strict score, not a local price surrogate.

## Arbitrary disjoint red stars: one actual clique choice per witness

Let actual U_i={i}∪B_i be disjoint, i red to all its leaves, u(B_i)≤u_i. Centers need NOT be mutually stable. Delete actual leaves and keep u on remaining labels. For any actual original clique-feasible weights p_i on center graph (sum on each clique≤1), choose per actual clique K at most one center i∈K with probability ε p_i, then leaf j∈B_i with subprob u_j/u_i. Put b_i=Σ_j (u_j/u_i) v_j. For retained d let
 h_d=max_{i≠d,di RED} Σ_{j∈B_i: dj BLUE or d=j} (u_j/u_i) min(v_j,v_d)/v_d
(empty max zero). No cost on d if d not neighbor of any center. Define v'_d=(1−ε h_d)v_d+ε p_d b_d, with p_d b_d=0 off centers. For every actual clique, expected added weight εΣ_{i∈K}p_i b_i, and expected cheaper deletion ≤εΣ_{d∈K}v_d h_d (sum selection probabilities≤ε, actual conflicts; equality charged even though deleted leaves not in quotient). Thus v' globally feasible for 0<ε<1 without a spurious product of two simultaneous clique incidences. Use actual quotient representatives and original u. Move all leaf masses to i.

For ε≤1/2 the exact product lower bound is u_i v'_i≥ε p_i Σ_{j∈U_i}u_j v_j. The resulting original score test has contraction credit Σ W_i[(1−s)H(μ_i)+D(μ_i||λ_i)], and loss W ln(1/ε)+Σ W_i ln(1/p_i)+2εΣ m'_d h_d+ξ ln(1+p m(B)). The actual Euler form retaining old center contribution is sharper. **Caution:** taking p_i=v_i from old feasible clique prices makes the crude lower product ε p_i Σuv ≤old center product, since u(B_i)≤u_i and each v_j≤1−v_i. Thus that crude p choice cannot by itself yield strict positive proper score. Optimize actual p or use exact old term and seek strong mass-shift contrast. We eliminated cross-record clique compatibility only at price of genuine center information debit.

Actual new red radius incurs at most
 p y_s'≤ max(p max_i W_i, 1+p sup_d Σ_i Σ_{j∈B_i}m_j 1_{d∈N(i)\N(j)}),
including remaining actual singletons. This is the SAME directional mismatch as clique repair, not total moved mass. Fixed-guard overlap does not bound it on all exterior labels.

## Independent unbiased representative contraction on a single TWO-stable-shore matching

Let actual disjoint RED pairs {x,y}, all endpoints in two actual stable shores (e.g. one original joint matching, after any true disjoint rounding). For each pair independently choose one actual representative with probabilities p=m_x/W,1−p=m_y/W, W=m_x+m_y. Delete the other, transfer its mass to rep. Keep u. The new representative set lies in two stable shores, so every true quotient clique contains at most TWO reps. Apply preceding feasible v trial with p_i=1/2 for reps. Thus v'_r≥(1−ε h_r)(v_r+ε v_leaf/2), v'_d=(1−ε h_d)v_d elsewhere. Importantly no assumption u or v ages comparable. All old priors are recovered exactly in expectation because E m'_d=m_d.

For one cell let t=v_y/v_x. Expected price boost (prior-weighted before shrink) is at least ε W H(p)/2: by log concavity ln(1+k t)≥k ln(1+t) for k≤1, and
 p ln(1+t)+(1−p)ln(1+1/t)≥H(p)
by binary cross-entropy. Entropy loss is exactly s W H(p). Therefore expected non-radius score gain is at least
 (ε/2−s) E_pair − 2ε E[Σ_d m'_d h_d],
 E_pair=Σ_pairs W H(p),
using ε≤1/2. This removes previous age-ratio loss in either orientation.

Radius: every actual red row under the unbiased transfer has mean its original value ≤1/p, independent cell contributions each ≤2M. Conditional on own representative survival, mean changes by at most 2M, other pair choices independent. Hoeffding bounds probability of row>(1+δ)/p by q=exp(−cδ²/(p² M)) for fixed inverse-power δ, late hard parameters. Do NOT union over count of vertices. Expected new mass of bad retained labels ≤q. Delete them, keep prices and renormalize; actual radius ≤(1+δ)/(p(1−d)), max atom≤2M/(1−d) on nonempty retained support. To avoid a false uniform upper bound on logarithmic cell energy, before bad-label deletion omit the nonpositive shrink terms. The per-label upper energy s ln1/W+ln(u_r(v_r+ε v_leaf/2))+ξln p depends only on its own rep choice; its conditional bad probability is ≤q. Original Euler bounds its negative part in expectation by ξ+s ln2 (singleton terms similarly), so expected positive lost energy ≤q times total positive expected upper energy, which is ≤q times (expected total upper energy+ξ+s ln2). Entropy/normalization/radius debit after multiplying by retained mass is O(t q+ξδ+q(1+ξ+s)). Thus if the direct gain (ε/2−s)E_pair−2ε EΣ m'_d h_d exceeds this actual radius/edit cost, some true proper support has positive original LOG. This is a genuine full original score route with unbiased radius control, not a new optimum. The remaining obstruction is **ordinary entropy E_pair versus actual clique exterior repair**, not radius.

## Exact limitation and next target

The absolute rank of one collective red matching is not a polynomial ordinary pair-entropy bound. On a disjoint multimatching across different original SAT packets, the 1/2 clique selector fails; only the actual clique-feasible p_i of §1 is justified, paying its true log cost. R118 near-twin pairs are BLUE on a free literal-no-overlap chart, not these RED common-q/center edges. Their one-A discrepancy still divides by the other old price at ordinary scale. A valid full contradiction needs either the rank-dependent ordinary entropy surplus in actual age fibers, a true all-exterior discrepancy bound on SAME matched pairs, or directly common paid W. No claim any of these supplied yet.
