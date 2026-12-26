# R90 CP09 — Finite original global variation forces robust partial-cell occupancy
PROVED (rank lane, independently audited PASS). This improves CP01/03 by permitting arbitrary active row distinctions and finite radius trimming. Not a claim of exact saturated old Nash occupancy.

Fix same ancient source A covered by actual same-grade stable N-cells C_i, a=m(A), N=floor(1/(4s)), cmax≤NM_A, original hard comparison and a≥p^-C M_A^{gs}. Old u,v,m. Define for every actual stable I
 M(I)=Σ_i min(u(I∩C_i),u(C_i\I)),
 d(I)=[M(I)−(1−u(I))/τ]_+,
 Δ_A=max_{λ_I≥0, Σ_{I∋x}λ_I≤m_x/u_x} Σ_I λ_I d(I),
 τ=1/32. Claim Δ_A>a/100 eventually. The λ are true actual packet weights, not assumed original Nash or probability.

## 1. Random two-balanced perturbations, exact feasible price repair
For each C_i choose an extreme point f_i of [-1,1]^N∩{Σ u_x f_x=Σ m_x f_x=0}; at most two fractional coordinates (otherwise nonzero feasible tangent in at least 3 variables), same grades yield Σ_{C_i}m f²≥(1−O(1/N))m(C_i). Independently multiply each chosen f_i by random fair sign; f=0 exterior. E_m f²≥a/2 late. Set γ=1/4, ρ=m(1+γ f), probability since each mass balance zero.
For fixed f choose h≥0 solving LP min B=Σ m_x h_x/u_x subject to
 h(I)≥D_I=[Σ_{I} u_x f_x−(1−u(I))/τ]_+ for EVERY actual stable I.
Then u'=u+τ(uf−h) is feasible; clip h_x≤u_x(f_x+1/τ)>0 without spoiling any constraint, as D_I≤D_{I\{x}}+u_x(f_x+1/τ) for I containing x. With each clip, constraint for I\{x} unaffected. Thus price nonnegative, half blend with old u strictly positive. Its ratio R_x=1+τ f_x/2−τh_x/(2u_x)∈[1/2,1+τ/2]. LP dual λ incidence≤m/u. Since Σ_C u f=0 and |f|≤1, Σ_{I∩C}uf≤min(u(I∩C),u(C\I)); hence D_I≤d(I), B≤Δ_A uniformly f.
log R_x≥log(1+τf_x/2)−τ h_x/u_x by denominator≥1/2. Using log(1+z)≥z−z² and Σm f=0, ideal receipt under ρ≥[τγ/2−τ²(1+γ)/4] E_m f²=59/16384 E_m f²≥59a/32768. Debit≤τ(1+γ)B. If Δ_A≤a/100, net original relative receipt ≥a/1024 for EVERY realization.

## 2. Radius clipping on original physical carrier
For any actual sparse row, mean under ρ≤1/p, variance ≤γ² cmax/p by independent cell sign, since each cell contribution absolute≤m(N(v)∩C). ε=(p cmax)^(1/3); Chebyshev and averaging give E m(BAD rows)> threshold (1+ε)/p ≤γ² ε (notation: BAD is set of labels whose row violates). Let δ=ρ(BAD), Eδ≤ε/8. If δ≤1/2, retain actual good support with normalized Q. Restricted radius ≤(1+ε)/(p(1−δ)) including original tiny atoms. Price restriction remains feasible. Original (2) with old θ (active mixture), dropping −η on proper support and omitting it on full, gives E_Q log R≤sD(Q||m)+ξ log(p y_Q)+ξ(1−pE_Q θ).
Use D(Q||m)≤D(ρ||m)+4δ≤γ²a+4δ, log radius≤ε+2δ, E_Qθ−Eρθ absolute≤δ (θ∈[0,1]), and E_Q logR−Eρ logR absolute≤δ since logR range<1. Hence
 Eρ logR≤sγ²a+ξε+(4s+2ξ+ξp+1)δ+ξ(1−pEρθ).
For skipped event δ>1/2 (prob≤2Eδ) bound logR≤1 and any activity error by O(ξp Eδ). The untrimmed activity term has expectation 0 since E f_x=0 and original θ balance. Average bound sγ²a+O((1+t+ξp)ε)=o(a) using local ancient cmax≤NM_A (pε/a superpolynomial small). Contradicts a/1024. This is actual feasible global R35 comparison; no assumption on exact active row equality or avoiding constraints with small slack.

## 3. Quantified real packet law
Choose maximizing λ, discard d=0 packets. Since M(I)≤u(I), d>0 implies u(I)>1/(1+τ)=32/33. Σ λ_I u(I)≤Σ m=1, hence Σλ≤33/32, and per-packet slack 1−u(I)<τ M(I). Also Σλ M≤a by receiver incidence on A, and
 Σλ [M(I)−(1−u(I))/τ]>a/100.
This is one real old-weight near-saturated packet family with substantial partial-cell occupancy after explicit slack penalty. It need not consist of exactly saturated packets, nor be the CP02 Nash kernel. Near-saturation slack may exceed any one source price. The next step must replace many actual source labels jointly in a packet to pay slack ONCE, not sum per-anchor inequalities incorrectly; see upcoming aggregation. Complement mirror valid with clique prices (original radius calculation remains on tested sparse graph). Independent audit PASS. Sources R35 56fa40b, R90 CP01–03, R89 CP09, current R231.
