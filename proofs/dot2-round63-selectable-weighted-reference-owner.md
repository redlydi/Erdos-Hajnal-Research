# R63 — Selectable weighted-reference owner: exact full optimization with stationary deletion
Information, Audit, Kraft, Pin, Safe and root. This is a new selectable owner, NOT an additional constraint asserted on R58. All statements apply under hypothetical failure of EH for one fixed H. Still PARTIAL, no arbitrary prescribed-bank extraction.

## 1. Selection and compactness
Pick a0=1/p0∈(0,1/4], integer q≥2 fixed, s,c,ξ>0 with ε=s−c>0, c>ξ(1+1/q), ε≪ξ≪s≪1. For actual graph G and reference probability λ, choose signs e∈{edge,nonedge} and put A^e_ij=a0+1_{i=j or ij has sign e}, D_i=Σ_j A_ij λ_j, Y_e=(Σ_i λ_i D_i^q)^(1/q), Y=min_e Y_e. Feasible u,v are true nonnegative stable/clique prices, sums on corresponding homogeneous sets at most 1. Optimize over λ, probability m, and u,v:
F=sH(m)+E_m log(uv)+cE_m logλ−ξ logY.
Optimizing m gives s log Σ_i (u_i v_i λ_i^c)^(1/s)−ξlogY. The underlying partition sum is continuous on compact simplices and price polytopes, Y≥a0; the positive maximum exists if positive candidate exists. If fixed H fails EH, for any sufficiently small exponent δ<ε/4 choose arbitrarily large H-free G with α,ω<n^δ. Uniform m=λ, constant u=1/α,v=1/ω give F≥(ε−2δ)log n−ξlog(1+a0)>0. Select least order n of a positive graph and maximize all variables at that order. n>1 because a singleton optimal score −ξlog(1+a0)<0.

Every vertex has m,λ,u,v>0. Indeed take T=supp m (Gibbs excludes zero products). Renormalize λ on T, ℓ=λ(T)>0. For winning e, closure restriction gives Y_T≤Y ℓ^(−1−1/q), so old trial m,u,v on T gains at least [c−ξ(1+1/q)]log(1/ℓ)≥0. If T proper this contradicts least order; includes ℓ=1. Thus full interior in m,λ and positive prices. Denote η=F>0. Full m stationarity:
u_i v_i λ_i^c=e^η Y^ξ m_i^s.                 (63.1)
Old prices individually log-optimal at this m and thus have actual saturated compatible packet incidence laws (standard finite LP KKT). Full original optimization and true smaller H-free graph comparisons also permit arbitrary reference changes, not merely λ restriction.

## 2. Exact λ stationary law
Fix a winning e at optimum. F_e≤F= max signs F_e everywhere and equality here, so the differentiable F_e is maximized here. Write
ω_i=λ_i D_i^q/Σ_j λ_j D_j^q,
β_z=λ_z Σ_i ω_i A_iz/D_i.
Both sums one. Differentiating log Y_e gives (ω_z/q+β_z)/λ_z. Euler under λ simplex gives
c m_z=[c−ξ(1+1/q)]λ_z+ξ(ω_z/q+β_z).         (63.2)
Let γ=1−ξ(1+1/q)/c. Since D_i∈[a0,1+a0], γλ≤m≤L0 λ, L0=γ+(ξ/c)[(p0+1)^q/q+p0+1]. For fixed q,p0 and ξ/c→0 both constants approach 1. This is pointwise reference comparability, NOT cardinal uniformity.

## 3. Exact proper comparisons, original rank and atomic packet size
Let nonempty actual T proper, a,b any true feasible prices there, Λ=ab/(uv). Optimize prior with normalized original λ_T. Exact Gibbs gives
Σ_T m_i Λ_i^(1/s)≤ e^(−η/s) λ(T)^(c/s)(Y_T/Y)^(ξ/s).      (63.3)
For T=V use RHS 1. In particular with locally scaled old prices on T and Y_T≤1+a0, old stable/clique ranks satisfy
β_u(T)β_v(T)≥K m(T)^ε, K=γ^c[a0/(1+a0)]^ξ≤1,
and either rank ≥same lower bound (the other≤1). Singleton uv≥K m_i^ε. Retaining e^η is also valid on proper T but unnecessary.

All physical atoms supertiny uniformly in n. If an atom i has M=m_i≥1/2, d=1−M>0, closed row radius Y≥(1+a0)λ_i^(1+1/q) implies by (63.1) u_i v_i≥M^s since c>ξ(1+1/q), λ_i≤1, η>0. Each price≥M^s, hence 1−u_i,1−v_i≤2s d. One of its two literal neighbor/nonneighbor shores has mass≥d/2. Appending i to the compatible homogeneous sets on this shore bounds the corresponding old rank by 2s d. But K(d/2)^ε≤2sd is impossible for sufficiently small s, K→1, 0<d≤1/2 and ε<1. Hence all atoms <1/2. For every i one shore mass≥1/4, so one price≤1−K4^(−ε), and
M≤[(1−K4^(−ε))/K]^(1/ε).
This is smaller than every fixed power of s when e.g. ξ=s², ε=s³ and p0,q fixed. Alternatively old saturated incidences give u_i≤m(N_edge[i]), v_i≤m(N_nonedge[i]), hence uv≤(1+m_i)^2/4≤9/16, providing the simpler M≤(9/(16K))^(1/ε). Both bounds valid. Every real old homogeneous packet I has Σ_I m_i^ε≤1/K by singleton rank and feasibility, so m(I)≤M^(1−ε)/K=:b. The reference max ≤M/γ. No lower atom bound in terms of n is asserted.

## 4. Weighted Rödl on actual support and reference
For fixed h=|H|≥3 take the explicit prime supergraph K* on v_i,a_i,z (2h+1 labels), v_i carry H, a_i adjacent only to v_i and z, z adjacent to every a_i. Any pair in a module forces all labels: two originals force their private markers, two markers force their originals, a mixed original/marker pair forces z, pair z/v_i forces at least two other markers, pair z/a_i forces v_i. Such closures reach all originals and markers for h≥3. Thus no nontrivial module. (Graphs H of order ≤2 satisfy EH directly.) A twin independent blowup of H-free G is K*-free: any induced prime K* meeting clone class twice would have module there, or lie wholly in a stable class, impossible. Take rational λ approximants, blow up with those proportions, apply ordinary fixed-K* Rödl for δ. Retained clone proportions give real t_i∈[0,1], r=Σ t_i λ_i≥ρ(H,δ)>0 by finite compact limit, one sign e with open row Σ_{j:ij e} t_j λ_j≤δ r on every t_i>0. This is an actual fractional reference on T={t>0}, not a nominal graph. Normalize λ'=tλ/r; closed diagonal ≤M/(γρ). Choose δ small relative a0 (e.g. a0/10) and parameters so M/(γρ)≤a0/10, then Y(T,λ')≤1.2 a0. This remains true if T=V. Comparing original prices on T with arbitrary λ' and optimal trial m gives
ξ log(Y/Y(T,λ'))≤−s logγ−ε log r,
since Σ_T m_i t_i^(c/s)≥Σ_T m_i t_i≥γr and trial score≤η (≤0 if proper). Thus Y≤C a0 with C a fixed absolute constant for small parameters and ε/ξ log(1/ρ)→0. Choose p0 first large, then δ,ρ, then any fixed q, then s↓0 on e.g. ξ=s², ε=s³. Only true L^q row control: λ{D_i>L a0}≤(C/L)^q; pointwise m comparable λ. Do NOT infer uniform maximum row sparsity. If actual whole-label stock desired, independent retain labels with probabilities t_i; selected mass mean r and variance≤λ_max r. Conditional selected row expected e-degree ≤δr; mark rows exceeding √δ r, expected marked mass≤√δ r. Markov plus Chebyshev (λ_max≪ρ, δ small) leave some actual stock of λ-mass≥r/2, with each normalized open row≤2√δ and diagonal≤2λ_max/ρ. No union over n. Use δ≈a0²/C for whole-label version.

## 5. Deterministic micro tariff, exact cancellation
For true deletion F, d=m(F), ℓ=λ(F)≤d/γ, r=1−d, actual remaining T; x_i=Σ_{z∈F} A_iz λ_z/D_i≤(p0+1)ℓ, Σω_i x_i=β(F). For ℓ≤1/2,
log(Y_T/Y)≤(1+1/q)(ℓ+ℓ²)−ω(F)/q−β(F)
 +(p0+1)ℓω(F)+(q/2)(p0+1)ℓβ(F).
Proof: actual radius restriction, expand (1−x)^q≤1−qx+q²x²/2, add back omitted rows in linear term, log z≤z−1.
Actual budget B_F=−η−s log r+c log(1−ℓ)+ξ log(Y_T/Y)≥0 by old trial. Multiplying r and using −r log r≤d, c r log(1−ℓ)≤−cℓ+cdℓ yields first-order term s d−cℓ+ξ[(1+1/q)ℓ−ω(F)/q−β(F)]=εd by (63.2). All higher terms ≤C(q,p0)(s+ξ)d² via ℓ≤d/γ and pointwise ω,β reference bounds. Consequently for every true micro deletion d≤b common nonnegative tariff h_i=[ε+C(q,p0)(s+ξ)b]m_i satisfies
r B_F≤h(F), Σh=ε+o(ε).
In fact the exact star comparison in companion proof improves this to a uniform proportional POWER-excess tariff with no Taylor. Old R58 prior replay that only needs (63.3), tariff, and physical micro blockers may be repeated here with same m; no cardinal or max-degree assumptions silently inherited. For arbitrary normalized history posteriors f=σ/m,g=τ/m, Σ(f+g)h=2[ε+o(ε)], not a worst-age loss. This is a genuine removal of old high-disclosure tariff-concentration cost, not a proof of history localization.

## 6. Pure ε-power absolute comparison
On every actual smaller H-free graph Q, take arbitrary genuine feasible a,b and choose both prior and reference ν. Then εH(ν)+E_ν log(ab)−ξlogY(Q,ν)≤0. Since Y≤1+a0 and optimize ν, obtain
Σ_i (a_i b_i)^(1/ε)≤(1+a0)^(ξ/ε).             (63.4)
On full graph same holds with extra e^(η/ε). This is a **strong power norm** with no log n profile loss, exploiting selectable reference. A Gibbs ν with diffuse atoms also permits weighted Rödl sharpening on a real retained stock. It improves local price tests but does not force low measured opposite-price rank slack on arbitrary frozen priors.

Audit: independent derivations by Information, Kraft and Audit, Pin sharpening, compactness/boundary, true signs, exact proper exponent, fixed q, primeness and twin argument, all-label atom scale, no cardinal import. Arbitrarily prescribed histories, foreign returns and all-face projection without cardinal atom comparability are still open. 
