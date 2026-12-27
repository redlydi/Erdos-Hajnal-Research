# R142 CP01 — alternate direct-EH owner: near-uniform prior forced by cardinal entropy penalty

**PROVED alternate normalization, PARTIAL for EH.** Parent 7be82ecdb2297a76c3a06d482392e568113f2d6f. This is explicitly a route-C independent optimizer for general EH, NOT a proof of an inequality about an already fixed R35 LOG owner. No transfer of prices, probability, or conditional histories between objectives. Original strict overlap remains OPEN. Started R142 with six real full-proof attacks (no audit allocation). Fresh Dot3 R288b 36cf278fe5054c5e15d5a82262369d82e666f66b (full AP exterior flow even at unequal ages, wrong physical source not automatically paid); Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee; Astra main CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Dependency: original entropy optimizer algebra and qualitative Rödl in Dot2 Round23 (notes/dot2-round23-entropy-prime-cover-lift.md), but proof below pays the changed prior exactly.

## 1. Alternate owner exists from ANY hereditary EH failure

Let a fixed proper hereditary class fail EH. Choose s,ξ,κ>0, tending to zero, with s/ξ→0, β=(s+ξ)/κ→0, (s/ξ)ln(1/β)→0 (e.g. ξ small, s=ξ², κ=ξ^1/2). Put S=s+κ, t=s+ξ. On actual n-label G with prior m and rank-feasible old trial prices u,v, maximize
 Ψ_κ = S H(m)−κ ln n+E_m ln(uv)−ξ ln y
     = s H(m)−κ D(m||uniform_n)+E_m ln(uv)−ξ ln y.
Here y is exactly original regularized open-degree radius max{max atom,min_sign max open row}. All logs natural. A uniform prior on a graph with αω<n^{s/2} gives Ψ_κ>0 (κ penalty zero), so choose actual graph of minimum n permitting positive score, then its global optimizing prior/prices. Compactness upper semicontinuity (zero-mass terms) as original; restriction to positive support increases cardinality term and cannot increase y, so m>0. Actual proper induced supports at ALL priors and feasible prices have score≤0. Let η>0 be actual full score. Matched stable/clique laws by old log-price KKT, budgets one and u_i,v_i≥m_i as usual. These are the new owner's real prices, not earlier R35 prices.

Take working sparse sign, p=1/y; its branch also maximized. Let θ actual mixture of active max-row (atoms or neighborhoods) indicators. Stationarity:
 S ln(1/m_i)+ln(u_i v_i)=η+κ ln n−ξ ln p−ξ+ξ p θ_i.          (142.1)
Old u_i≤m(N[i])≤2/p by true saturated packet replacement. Thus uv≥K n^κ m_i^S (K=e^-ξ p^-ξ), and at max atom M, nM≥1 gives uv≥K M^s. Therefore M≤(2/(pK))^(1/s), the usual hard upper bound at p→∞. No assumed upper bound on ln n or ln(1/M).

For actual T, |T|=n_T, actual probability ρ, write G_T for max total trial log price gain relative to u,v. Exact proper comparison gives
 G_T(ρ)≤ S D(ρ||m)+κ ln(n_T/n)+ξ ln(p y_T(ρ))
                 +ξ(1−p E_ρ θ)−η.                           (142.2)
For full support omit −η. This is essential: using R35 inequality without the CARDINALITY term would be wrong.

## 2. Global concentration at uniform m, without sacrificing small partition budget

For any actual proper partition T_i of V, masses w_i, size fractions c_i=n_i/n, conditioned original μ_i, average (142.2). D(μ_i||m)=ln1/w_i, y_i≤y/w_i and active field cancels exactly. Consequently
 Σ w_i G_i ≤ (s+ξ) H(w)−κ D(w||c)−η.                        (142.3)
Thus the effective partition coefficient is SMALL t, not S+ξ, and an additional negative KL counts debit. This holds for *any* true partition, no quotient. For one part the non-η version is trivial.

Let u_n be uniform prior and d_0=D(m||u_n). Partition by bins of log density ℓ_i=ln(n m_i), width δ=β, indexed by integer J_i=floor(ℓ_i/δ). In each bin density ratio relative to its own uniform prior is between exp(−δ),exp(δ), so KL chain gives d_0≤D(w||c)+δ≤β H(J)+δ (if only one bin, d_0≤δ). Negative log-density under m satisfies E_m(−ℓ)_+ ≤1/e, as (1/n)Σ_{n m_i<1} n m_i ln(1/(n m_i))≤1/e. Hence E|J|≤1+(d_0+2/e)/δ. Signed integer entropy H(J)≤ln 2+1+ln(1+E|J|) by comparison to geometric distribution of absolute value. Therefore
 d_0 ≤ β+β[ln2+1+ln(2+(d_0+2/e)/β)]
       ≤ O(β ln(1/β))+β d_0.
Thus **D(m||u_n)=O(β ln(1/β))→0** uniformly, independent of n,p. By Pinsker, TV→0. In particular with any δ_b→0 much larger than sqrt(β ln1/β), actual bulk B={|n m_i−1|≤δ_b} has both m-mass and count fraction 1−o(1); mass outside ≤2 TV/δ_b and count difference ≤TV. All bulk ordinary atom ratios 1+o(1), not just log age. This is a new property of an ALTERNATE owner and cannot be imposed on original R35.

## 3. Genuine p→∞ despite κ≫ξ

An extra argument is needed: naïve weighted Rödl comparison would cost S/ξ (large), and using TV alone with δ_b≫β could cost κδ_b/ξ too much.

For ε_0=β², let A={n m_i≥1−ε_0}, count c, mass w. If c≤1/2, w≥c+ε_0(1−c)≥ε_0/2. Binary partition (142.3) implies d(w||c)≤β h(w). For w>0,
 d(w||c)≥w ln(w/c)−w,
 h(w)/w≤ln(1/w)+1,
 so c≥exp(−1−β) w^(1+β)≥c_abs ε_0 for late β. If c>1/2 or A=V same count lower trivial. Thus A has at least c_abs β² n actual labels each with m_i≥(1−β²)/n. No upper atom bound needed on this stock.

For any actual T⊂A use the UNIFORM prior ρ on T. Then
 S D(ρ||m)+κ ln(n_T/n)
 = s ln(n/n_T)−S E_ρ ln(n m_i)
 ≤ s ln(n/n_T)+2S β².                                      (142.4)
For fixed desired sparsity ε_R>0, ordinary qualitative Rödl on actual H-free A gives T of at least ρ_H(ε_R)|A| labels with one sign max degree≤ε_R n_T. Uniform prior y_T≤max(ε_R,1/n_T). Need n_T large: for n labels any rank-feasible products b_i=u_iv_i have b_i+b_j≤1 for i≠j (one compatible sign, each other factor≤1). Therefore Σ b_i^q≤1 for q≥1+log_2 n: if max≤1/2 automatic; else with max b, sum others≤(n−1)(1−b)^q≤1−b, max term≤b. By logsum D_rank≥H/q. Because penalty≤0 and −ln y≤H, positivity needs t>1/(1+log_2 n), so n grows ≥exp(c/t). Since κ→0, β=t/κ≥t late, n_T≥c_abs ρ_H β² n→∞. Apply (142.2), G≥0, E θ≥0:
 y ≤ y_T exp[1+(s/ξ)ln(n/n_T)+2Sβ²/ξ].
Our parameter relations give (s/ξ)ln(n/n_T)≤(s/ξ)O_H,ε(log(1/β))→0 and Sβ²/ξ=O(β) (s≪ξ). Hence limsup y≤e ε_R for every fixed ε_R. This proves p→∞ on this SAME alternate owner, then M≤p^{−(1−o)/s}. No reliance on assuming a favorable prior, graph count, or sign.

## 4. What the alternate owner buys, and the remaining barrier

On bulk B with actual m_i within 1±δ_b of 1/n, for ANY actual T⊂B and prior ρ there,
 S D(ρ||m)+κ ln(n_T/n)
 ≤ s ln(n/n_T)+S D(ρ||uniform_T)+O(S δ_b).
Also old uv_i≥K n^−s (1−δ_b)^S uniformly on B. Thus one may do actual uniform-cell comparisons with effective coefficient s on width, all ordinary atoms comparable to 1/n, while arbitrary prior within-cell entropy is paid with S. This could remove the unequal-ordinary-age obstruction in actual representative contraction and chronological history, but does NOT bound common age n^−s below p^−O(1). Classical/subexponential EH lower bounds do not fix that missing relationship.

Cautions: exact module entropy factorization persists for D_rank and Shannon part, but the cardinal term changes quotient by κ ln(n/n') and the local proper comparison includes −κ ln n_T. For a general hard module one cannot claim original R35 primeness or substitution quotient gain without paying this size difference (homogeneous module merges are favorable when S<1; arbitrary module case not automatic). Row curvature uses S, not s. R35 ordinary root/strict-overlap proofs invoking original stationarity/partition inequalities MUST be rederived; no mixing old u,v, m, or q laws. This is a legitimate independent owner reduction from hypothetical EH failure, not a proof of original SO or of EH. The first new question: does near-uniformity plus exact (142.3) eliminate low-income exterior matching/cross-word obstructions or allow a full forbidden H construction? Not proved here. Other five full-proof lanes still attack the unchanged original R35.
