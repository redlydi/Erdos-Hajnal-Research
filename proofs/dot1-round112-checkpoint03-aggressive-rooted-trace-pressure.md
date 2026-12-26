# R112 CP03 — Aggressive full-score thinning and unconditional rooted two-sign entropy pressure

PARTIAL, actual original R35 necessary condition, not an asserted activation of Strict Overlap. CP01 786dfc7, CP02 9f83b39bbd3e8a5166372c164b389ad7e705b021; inputs R93 CP03 d8d8a74a9bdef45992b7c1b13cbf075e4905b7aa, R94 final 5038c0cd50d2f64f369ad9ffdf2b465ffd39f4a4, R236 7bda52ab4aacc9744b06b0919f69e33af1d8be9f. Actual thinning and trace research lanes, checked by coordinator.

## 1. Rare mask, price multiplier decoupled from prior multiplier

Use exact old R35 on one actual usable grade U of mass b, a/2<m_x≤a, b≥a^(Bs), one chosen old compatible price w_x≤ω there. Let q=exp(−γ/s), with fixed 0<γ<ln2. Independently retain U labels with probability q; outside U all remain. Prior raw multiplier is 1/q on retained U, zero on deleted U, one outside; actual prior ρ=mr/g where g=Σmr. Price raw multiplier on surviving U is ONLY 2, one outside. By R93 CP03 genuine row VC estimate, e_m≤C q^{-1}sqrt(ab(d+1)ln(1/a)) controls all original sparse rows, atoms, g−1, and old active mixture with probability 1−o(1). Since s ln(1/a)≥(1−o(1))ln p, q^{-1}=a^{-o(1)} and p e_m/b=o(1). No assumption on minimum atom outside U.

For each nonempty maximal old compatible trace D=I∩U put W_D=Σ_D w and d_D=min true old slack over I with this trace. Let Y_D=Σ_D w_x1_ret. Raw new rank of any corresponding witness ≤1−d_D−W_D+2Y_D. For τ=ln(1/q), convexity of exp gives E exp(τY_D/ω)≤exp(W_D/ω), since e^{τ w_x/ω}−1≤(w_x/ω)(e^τ−1). Consequently
Pr(raw rank >1+E)≤exp(−[(τ/2−1)W_D+τ(d_D+E)/2]/ω),
with zero probability when W_D≤d_D+E. A union bound over true original traces is valid. In particular with E=κ b and 0<κ<ln2−γ, log(2 N_trace)≤c b/(sω) for fixed c<γκ/2 ensures rank-test success ≥1/2 eventually, so intersects the row-good event. More general sum of the displayed trace bounds <1−o(1) suffices. Normalize the chosen price by 1+E, leave the other old price unchanged; both valid on the actual surviving support.

Original Euler gives a strict true score variation
ΔΦ≥ρ(U∩R)(ln2−γ)−ln(1+E)+t ln g−ξ ln(1+p e_m)+ξ(p Eρ θ−1)
≥b(ln2−γ−κ−o(1))>0.
Therefore the actual hard owner must violate this improved entropy threshold for EACH sign on each eligible stock. Unlike R93's half-mask criterion log N=o(b²/ω), this permits a fixed-order entropy rate relative to 1/ω for broad b, and grows like 1/s. It does NOT prove that either trace family must satisfy the threshold.

## 2. Global rooted pressure, without any price-grade hypothesis

Write M=max m, p→∞. First trim labels of large old clique price v>4s. Put k=floor(1/(4s)). On B={v>4s}, clique size≤k, and on B_z={x∈B:u_x≥z}, stable size≤floor(1/z). Elementary Ramsey recursion yields |B_z|≤binom(k+floor(1/z),k)≤(2e/z)^k for z∈(0,1]. Since uv≤u, integrate tail to get Σ_B (uv)^{2k}≤2(2e)^k. From original point floor uv≥K m^s and 2ks≤1/2,
m(B)≤2(2e)^k K^{-2k} M^{1−2ks}=p^{-Ω(1/s)}.
Also exact original saturated stable law gives u_x≤m(N[x])≤1/p+M: for every saturated stable packet I, replacing its closed-neighborhood intersection by x forces u(I∩N[x])≥u_x, and expectation is m(N[x]). Work on V0=V\B, m(V0)=1−δ with δ superpolynomially small. All old weights remain unchanged.

On V0 take independent q=e^{−γ/s} retention, raw Z_x=m_x1_ret/q. Set χ=(pM/q)^{1/8}; χ is superpolynomially small. For each original sparse open row with expected raw mass≤1/p, variance ≤M/(qp), so Pr[Z(N(x))>(1+χ)/p]≤χ^6. Bad centers are exactly those failing this test. Crucially its own retention coin is independent of its open-row event, so E Z(BadCentres)≤χ^6, without an extra 1/q loss. Also g=Z(V0) concentrates within χ of 1−δ, and Z(θ) within χ/p of E_m[θ 1_V0], by Var(g)≤M/q, Var(Zθ)≤M/(qp). With probability 1−o(1) all these hold and Z(BadCentres)≤χ³. Delete the bad centers from such masks. The true surviving raw mass g' lies in [1−δ−χ−χ³,1−δ+χ]. The original prior ρ'=Z 1_good_survivors/g' has y≤(1+χ)/(p g') from actual good rows and M/q<1/p. Also p Eρ'θ≥1−O(pδ+χ+pχ³); D(ρ'||m)=ln(1/q)−ln g'. All errors are o(s) including the activity term in the hard hierarchy; the trim δ is kept separately from χ and not asserted smaller than χ.

Apply (2) with genuine rooted old normalization in BOTH signs, as R35 §2: for each surviving x put A_x=max original u-rank of a stable packet on support containing x, C_x analogous clique rank. Prices u_x/A_x and v_x/C_x are feasible on that support, because every denominator on a witness dominates its old rank. Thus
Eρ'[−ln(A_X C_X)]≤γ+o(s)
on EVERY good retained mask (drop favorable proper −eta). No new optimizer or fresh source.

The total raw mass of exceptional masks is o(1) by Cauchy–Schwarz and E g²≤1+M/q; deleted raw center mass also o(1). Therefore under the original joint experiment X∼m, mask conditioned retain X (ignore B at its o(1) mass), the bad probability of failing same-history survival of both rooted ranks≥1/2 is O(γ)+o(1), by averaging the last display weighted by g' and Markov. It follows that for original x in a set of mass ≥1−O(sqrtγ)−o(1), conditional on retain x, probability of BOTH rank≥1/2 witnesses through that SAME physical x in one mask is ≥1−O(sqrtγ)−o(1). Constants universal, choose small fixed γ.

For each such x and each true maximal old compatible witness I on V0 containing x, its total rank ≤1. Put Ω_u=1/p+M, Ω_v=4s. Conditional on retaining x, all other coins independent; with τ=γ/s the same exponential moment bound as §1 yields
Pr[w(I∩R)≥1/2]≤exp(−[τ(1/2−Ω_w)−1]/Ω_w)≤exp(−γ/(4sΩ_w))
eventually. Every rooted surviving packet extends to a true maximal original witness on V0. Hence for these SAME genuine x, BOTH signs have at least
(1−O(sqrtγ)−o(1)) exp(γ/(4sΩ_w))
distinct rooted old maximal witnesses of old rank≥1/2, taking one sign's Ω at a time. This is an unconditional whole-owner rooted richness conclusion, stronger than earlier unavoidable disjoint unrooted KKT traces. All opposite rooted witnesses intersect exactly at x. It still specifies no cross signs among their other labels.

## 3. Audit of what cannot be inferred

KKT alone already gives on a grade with lower price ℓ, b=m(U), actual disjoint saturated traces: for c=(1−ε)b, their law has Pr[w(D)≥c]≥ε b/(1−c). Probability a random packet intersects any fixed trace ≤a/ℓ² via its cardinality≤1/ℓ and matched incidence probabilities≤a/ℓ. Greedy gives ≥floor((ε b/(1−c))ℓ²/a) disjoint such traces. This can defeat the earlier half-mask test, but does not imply the rooted exponential rate above. Simultaneous high maximal trace multiplicity is not by itself a fixed-H contradiction (CP01); precisely the original full-positive comparison and omission structure still must enter. The rooted conclusion provides genuine fixed common anchor, but NOT the originally pinned markers or the required q-rooted private wings and J. No full SO or EH claim. Next: use actual omission-certified smaller motifs on many rooted petals together with global score; old witness rank and trace count alone cannot guarantee cross signs.
