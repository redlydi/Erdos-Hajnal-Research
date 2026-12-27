# R286d — weighted twin Hall removes ALL absolute-width and relative ordinary-marginal assumptions for an actual AP pair

**PROVED, PARTIAL.** Original hard R35. Parent 625402b0d313d52cc004007661ff567e1fe6486b. This substantially strengthens R286/R121. Use original complete proper-score comparison at the **actual conditional marginal of the very twin-pair stock**, not uniform μ_S; stratify by two old age grades and apply the entropy estimate to older endpoint alone in highly unequal grades. Result: any genuine full AP pair-law has nearfull true splitters inside the SAME physical positive cofiber, whose marginal is dominated by the actual combined endpoint prior (hence AP). No inherited relative normalization or density vs μ_S, no lower width, all atom ages. It does NOT generate initial full AP two-pair law across arbitrary prescribed banks, nor conditional full AP of splitter. No new agents, no Lean.

## 1. Weighted original twin entropy on arbitrary actual prior

Fix actual S⊂V, probability ν positive on its support (restrict to that actual support if necessary). Consider true e-twin homogeneous modules in S wrt one fixed sign e. If at least one pair of distinct true twins, quotient keeping one actual representative per class C is proper; choose true old α_u(C),ω_v(C) as new representative prices, genuine feasibility by all cross-class signs uniform. Since C homogeneous, price product≥Σ_{x∈C}u_xv_x (one max, other sum). Log-sum at ν_C gives log(new product)≥E_{ν_C}ln(uv)+H(ν_C). Exact original Euler,
 sH(ν)+E_ν ln(uv)=η−ξ ln p−ξ+ξ pE_ν θ−sD(ν||m).
Original proper quotient score ≤0, y_Q≤1, entropy decomposition ⇒
 **E_ν ln[ν(C_x)/ν_x] ≤ [sD(ν||m)+ξ(ln p+1)]/(1−s).** (286.9)
If no nontrivial twin class entropy zero trivial. This holds for arbitrary actual source prior, not only μ_S. No local price normalization transferred, all true original comparison.

## 2. Uniform twin-substock exclusion for full AP input, any grades/age ratio

Let P be actual probability on marked distinct pairs in one fixed physical chart T, with FULL pair AP marginal ≤p^C(m_xm_y)^(1−B s) and each single-label marginal ≤p^C m_z^(1−B s), constants fixed (enlarge C,B for both). For any actual S⊂T, consider any P sublaw supported on pairs with both endpoints in S and true e-twin equivalence there, e can be pair's actual sign. Claim its mass p^-omega along hard owner sequence, uniformly over actual S or chosen sublaw.

Grade each endpoint by m_z^s∈(a/2,a], a=2^-j M^s. Split sublaw by grades, sign, and order (larger ordinary age designated second if necessary). Fix ANY constant D>0. Drop pieces of mass q<p^-D (ab)^D; total ≤constant p^-D (Σ_j a_j^D)^2=o(p^-D). For any retained grade piece normalize its true pair law P_g. Let ν=(two actual endpoint marginals of P_g)/2, a probability on actual support S_g⊂S. Every positive pair remains true e-twin in S_g, because restricting S cannot break identical adjacency signatures or same mutual sign. ν has point cap ≤(p^C/q)m_z^(1−Bs). Apply (286.9) on S_g to actual ν. Set
 A=ln(1/a)/s, A'=ln(1/b)/s with A≤A' (reorder grades).
 Actual endpoint ages lie in [A,A+ln2/s] and [A',A'+ln2/s]. Since A≥(1−o(1))ln p/s by hard M bound, ln2/s=o(A). Moreover ln(p^C/q)≤O_{C,D}(s A'), so
 D(ν||m)≤ln(p^C/q)+Bs E_ν ln1/m≤O_{B,C,D}(s A').
By (286.9),
 **E_ν ℓ^ν_x≤O_{B,C,D}(s(s+ξ) A'),  ℓ^ν_x=ln(ν(C_x)/ν_x).** (286.10)
Every twin class here is on same actual S_g and chosen sign. No use of conditional entropy subsidies from other grade cells. E0=s+ξ→0 and s→0.

Case I: A<A'/2 (highly unequal LOG ages). Old-grade endpoint y has ν_y≤exp[−(1−O(s))A'] from original AP and q lower. Its probability under P_g of ℓ^ν_y>A'/8 is O(s t) by ν mixture and (286.10). A good y therefore lies in class of total ν-mass≤exp[−(7/8−O(s))A']. Its partner x in younger grade lies in SAME class, so ν_x≤that. Total count of all younger labels ≤(2/a)^{1/s}=exp(A+ln2/s)≤exp[(1/2+o(1))A']. Thus total ν-mass of younger labels occurring in such a good class exp(−Ω(A')), and P_g probability of that event at most twice this. Since P_g is a probability and older y good except O(st), contradiction for late parameters. This covers extreme age imbalance WITHOUT ratio assumption or transferring one grade's AP to the other.

Case II: A≥A'/2. Then q inverse factor can be absorbed into each label's fixed atom powers (all old ages ≥A'/2). Write ν_z≤L_1 m_z^(1−B_1 s), P_g marginal≤L_2(m_xm_y)^(1−B_2 s), fixed B_1,B_2 depending C,B,D, L_i polynomial (or simply fixed constants). By (286.10) actual ν-mass of ℓ^ν_z>θ A_z is O(st) for θ=1/4, since A_z≥A'/2. Trim labels with ν_z<δ0 m_z, δ0=1/100; ν-mass≤δ0. P_g combined endpoints ≤2ν, so good retained pairs have mass≥1−O(st)−2δ0.

For good twin x,y, ν(C)≤ν_x m_x^(−θ)≤L_1 m_x^(1−B_1 s−θ). Also ν(C)≤ν_y m_y^(−θ)≤L_1 m_y^(1−B_1 s−θ), so m_y≥(ν(C)/L_1)^(1/(1−B_1s−θ)). Since good ν_y≥δ0 m_y and exponent positive,
 Σ_{good y∈C} m_y^(1−B_2s)
 ≤δ0^-1 ν(C) (ν(C)/L_1)^(-B_2 s/(1−B_1s−θ))
 ≤δ0^-1 L_1 m_x^(1−B_1s−θ−B_2s).
Multiply P_g pair cap's x factor and sum over all good x, using Σm_x=1:
 actual good twin-pair mass ≤δ0^-1 L_1L_2 M^(1−θ−(B_1+2B_2)s)=p^-omega.
Contradiction. Thus no retained piece of either type. D arbitrary fixed yields claimed superpoly bound uniformly for ANY chosen actual chart S and twin-supported sublaw. This proof uses BOTH full AP and unary AP. Full cap alone does not imply unary AP; weak-only matching could be thin within size-two classes, not ruled out.

## 3. Local true positive-cofiber splitter, column caps from ACTUAL endpoint prior

Take arbitrary actual cofiber T (any absolute width, fixed h signs positive and negative all true, exclude recorded fixed guard labels). P as §2 on its actual marked pair records, endpoints in T. Define ν=(actual two unaries)/2; may freely restrict column domain to supp ν (itself real subset of T). Build actual finite maxflow: row capacities P(r), columns L0 ν_z, legal z∈suppν distinct endpoints with exactly one red adjacency to x,y. For any cut row stock with positive deficit let W union of all its actual legal columns; ν(W)<1/L0. Delete from those rows any pair with endpoint in W (mass≤2ν(W)≤2/L0). On S=suppν\W every surviving pair is true sign twins. Apply §2 to exactly that remaining cut row sublaw, gives p^-omega uniformly over all cuts. Therefore
 **Γ_R≤P, Γ_Z≤L0 ν, |Γ|≥1−2/L0−p^-omega(1).** (286.11)
Every z in the EXACT common prescribed positive/mixed cofiber T, not external substitute; whole original marked history retained row-wise. No μ_T density assumption; D_rel removed rather than an exponent/logarithmic restriction. Column ν has original atom-power cap by hypothesis, so splitter's actual unary AP retained with fixed/poly L0. Does not provide pair-to-splitter conditional AP or native tariff. If input source h varies T_h with uniform conditional AP, run per true h and actual pair/drop counts uniform; mix by original actual h prior. A joint original externally pinned prefix without these conditional requirements is not covered.

## 4. Exact limits and next task
- Original two preassigned banks of DIFFERENT guard words: target-only trace equivalence not true twins on actual union, so (286.9) invalid unless first prove module interface. Do not equate.
- Full AP pair P is still assumed; (286.11) repairs arbitrary narrow same-cofiber splitter eligibility and marginal priors once that measured input is available. The desired initial weak-to-full AP on arbitrary distinct banks remains CP05 (282.8).
- Column reference ν is actual original endpoint pool, but not a separately preassigned target word/prior. Cannot replace with arbitrary pinned bank.
- Actual all-face new record cap not automatic; splitting may correlate z with exact pair. Need conditional law or measured newer/older continuation (R284e/R286b) and actual foreign signs.
This is nonetheless an all-age positive-cofiber gain genuinely from full original score, removing both ordinary-width and relative-cap requirements in Dot2 R121. Narrow-role width universal remains OPEN.
