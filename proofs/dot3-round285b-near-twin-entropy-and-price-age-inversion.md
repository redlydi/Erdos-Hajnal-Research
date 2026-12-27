# R285b — all-donor near-twin entropy barrier and price-age inversion test for the SAME directional splitter

**PROVED, PARTIAL.** Original hard R35. Parent 9e04b5fa4c5458f824a78c3fa689936f8cd2b39f. Combine R284e actual nearfull directional conditional tariff with Dot2 R118 all-donor minimax (which is an AVERAGE per fixed donor, not pointwise pair discrepancy). New result: exact tilted information lower bound plus actual price/atom inversion obstruction, even with no deterministic literal near-twin inequality for the selected pair. No new agents, no Lean. Not a proof that splitter must enter the pinned bank.

## 1. Generic actual directional difference budget

Let Q be a true probability law on actual histories r=(h,x,y) oriented according to old w-price (w compatible with pair sign), all on same original chart; no full AP assumption. Let D be actual fixed donor domain. For each d∈D, define B_d subset of records where d is a literal directional splitter: for BLUE x→y, dx red, dy blue, for RED x→y, dx blue, dy red, all distinct. Suppose measured positive a_r with
       Σ_r Q(r) 1_{r∈B_d}/a_r ≤L0     EVERY actual d∈D.       (285.3)
This is exactly type of bound from R118 minimax on fixed donor chart, with a_r=eps_x u_x for BLUE, or appropriate counterpart. Crucial no assumption about individual near-twin pair pointwise discrepancy; (285.3) is averaged on same original Q chart. Need domain and orientation actually match, not multiple histories' unrelated donors.

True separator-support reference Π(r,d)=Q(r)m_d 1_{r∈B_d,d∈D}/a_r has mass≤L0 by averaging with original m. For any actual probability W supported on these directed separator records, Gibbs/log-sum against finite Π gives
 **D(W||Q⊗m) ≥ E_W ln(1/a_r)−ln L0.** (285.4)
Thus if W_R≤A Q and W_Z≤B m, its real mutual information satisfies
 **I_W(R;Z)≥E_W ln(1/a_r)−ln(L0 A B).** (285.5)
This holds for every rerouted legal splitter LAW on actual support, not only given Q's old joint choices. No presumption W has same marginals exact. If no positive support, no law as stated.

## 2. Old-age escalation from AVERAGE near-twin budget

Specialize to BLUE input with compatible w=u, other w'=v; or sign-reversed counterpart if actual same-chart bound exists. Use literal near-overlap scale of Dot1 R137 CP02 and Dot2 R118/R119:
 eps_x=L1 m_x/(u_xv_x), a_r=eps_x w_x=L1 m_x/w'_x
 with L1 fixed poly in chart inverse scale and p, since actual old u_xv_x floor. Exact (285.3) is still a hypothesis (literal no-overlap under actual same donor chart, not implied by funded failure). Then
 ln(1/a_r)≥(1−s) A_x+ln K−ln L1, A_x=ln(1/m_x).
Hence (285.4) implies severe whole-record info debt, even though separate donor payoff small. More strongly consider actual sublaw S on same directional separator relation with conditional added-role cap
 S(r,d)≤L2 Q(r)m_d^{1−C s}.
On any records with A_x≥0 and A_d≤λ A_x/s, fixed λ<1/C, total
 |S_restricted| ≤ L2 Σ_d m_d Σ_r Q(r)1_sep/a_r · a_r m_d^{-Cs}
 ≤ L0 L2 L1 K^-1 · max_{restricted x} m_x^{1−s−Cλ}.        (285.6)
If markers have fine age a, L2,L1 polynomial in p and reciprocal a, then this is exp(−ω(ln1/a)) for λ≤1/(2C) and hard s→0. Thus a funded AP splitter on same chart must put nonnegligible mass on **extremely older actual label d**, even using only the per-donor expected test rather than pointwise trace bound (R284e). This cannot be applied to arbitrary outside d without (285.3). If old donor domain has total mass tiny at such old scale, ordinary splitter marginal from R284e bounds that portion too, so no AP directional splitter on that actual chart. Still no implication that splitter must land there.

## 3. Price-mass inversion test using conditional tariff rather than full AP

Let Γ be true same-history directional splitter of R284e (284.9) with actual row cap Γ_R≤Q and conditional
 Γ(r,d)≤C0 Q(r)m_d/m_o, m_o=max(m_x,m_y).
C0=O(ln1/ε) in nearfull fine-grade case, explicit scale otherwise. For any subset of input records F with
 a_r/m_o ≤δ on F,
 use genuine reference Π above:
 **Γ(r∈F, d∈D) ≤ C0 L0 δ.** (285.7)
No product of unrelated marker and splitter marginals; follows pointwise cap, factor a_r/m_o and same per-donor bound. More generally tail filter only records where this quotient≤δ. For eps_x=L1 m_x/(uv_x), condition is L1 m_x/(w'_x m_o)≤δ. In direction larger compatible price x→smaller y, if x has MUCH SMALLER ordinary atom than y, this can hold even when both in a single fine m^s band. Thus this **price-age inversion** substock, if large original Q-mass and Γ nearfull, must send nearly all splitters OUTSIDE the original donor chart D. Contradiction only if actual opposite-bank eligibility forces Γ into D. If direction follows larger ordinary mass, a_r/m_o=L1/w'_x, not small; exact inverse-other-price obstruction remains, no unjustified estimate. This corrects the idea that an all-donor small expected difference automatically rules out any physical splitter.

Pointwise pair re-routing if strengthened ratio available: on actual eligible splitter z in ORIGINAL bank of x, y in other, direction guarantees true desired sign y-z. On records with a_r/m_o≤L3 m_y^{1−C s}, irrespective age of z, integrate (284.9) over r whose smaller compatible-price endpoint=y:
 Γ(y,z) ≤ C0 m_z L3 m_y^{1−Cs} Σ_{r: y} Q(r)1_{sep}/a_r
 ≤ C0 L0 L3 m_z m_y^{1−Cs}.                           (285.8)
This is a full pair AP cap using per-donor average on same Q, rather than conditional z-age test. Needs actual mass on this re-routing subset and measured original reference unary caps; large L3 grade may be absorbed only at correct measured ages. Strong criterion, not automatic: (285.3) imposes no such ratio. Good records satisfying it might be excluded by (285.7) itself.

## 4. Exact remaining original optimization issue

Combine (285.2) negative guard entropy and (285.7) inversion: if all required guard eligibility is truly known, an appreciable original inversion substock plus nearfull splitter forces an outside-chart violation/contradiction. But ordinary negative-guard control does not force positive-pinned donor-bank membership. Literal free no-overlap D=V is already stronger than arbitrary funded no-J failure. If actual full R35 supplied an all-exterior (285.3) on same large weak original pairs plus inversion, this would be a strict contradiction, but not derived here. Universal prescribed NRW OPEN. Do not equate severe whole-record info (285.5) with single-vertex original entropy charge.
