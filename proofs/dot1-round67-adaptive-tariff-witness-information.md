# Round 67 — Exact adaptive-tariff transfer and original witness information receipts

**PARTIAL.** These statements address the difference between the pure native atlas of Dot-3 R55 and the actual R64 mixed negative cap. They preserve the original physical supports, measures, prices and histories. The positivity of a sufficient budget slack or requisite actual visibility is still open.

## 1. Exact transfer from pure native to adaptive maximum

On a fixed real history h=(a,x), with actual marker prior β and donor prior ρ, let ell_z=ρ_z u_z/m_z. The required negative arcs are only genuine distinct b-z nonedges. Define their pure and adaptive capacities

    c_bz=β_b ρ_z/max(v_b,v_z),
    c'_bz=β_b ρ_z/max(v_b,v_z,ell_z),
    λ_bz=c'_bz/c_bz≤1, d_bz=−log λ_bz≥0.

Zero-unary arcs can be omitted. Both networks have identical original unary ceilings β,ρ. For any one genuine minimizing ADAPTIVE cut let S,T denote its retained banks, E0 its actual surviving negative arcs, a its unary bill, b its residual adaptive arc bill. Thus F_mix=a+b. Define a finite bounded price-loss optimization

    C*=max Σ_{bz∈E0}(1−λ_bz) Q_bz
       subject to Q_B≤β, Q_T≤ρ, 0≤Q_bz≤c_bz on E0.

**Theorem 67.3.** F_pure≤F_mix+C*. No assumption on old price tails, fixed atom grades or logarithmic moments. Moreover if F_pure≥m* and F_mix≤ε, there is a genuine pure native-v sublaw on E0 of mass ≥m*−ε and for any q0∈(0,1] its mass on λ_bz>q0 is ≤ε/q0.

Proof. Select one actual pure maxflow (legal physical subflow at original v, same β,ρ). Its endpoint-hit mass relative to this particular adaptive cut is ≤a. On surviving arcs λ_bz Q_bz≤c'_bz, so Σ λ Q≤b. The remaining discount-weighted mass is ≤C* by its actual feasible LP. This proves F_pure≤a+b+C*. The normalized-free retained original pure flow has mass ≥F_pure−a and Σ λ Q≤b; the stated threshold bound is direct. In particular on persistently superpolynomially cold mixed histories with a polynomial pure receipt, almost all that retained weak-v flow lies on genuine relative-cheap arcs ell_z/max(v_b,v_z)>p^A for any fixed A, with the original native-v tariff EXACT (no higher cap invented). This sublaw has not paid ell.

The same argument works for any nested true tariffs with identical unaries, including augmented equalities if their role is only bookkeeping. Apply to each actual pair of a R55 atlas (or to the nominal-pair sums in R67 mixed-template groups). One can replace pure M in every tax by M_mix+C*, not silently by M_mix alone. Consequently a strictly positive measured budget slack forces actual mixed mass OR an actual pure-native flow charging its missing transfer, located on the surviving real cut, not an uncapacitated formal edge system. This is a bounded invoice: supertiny mass with unbounded log-price ratio cannot by itself pay it.

There is also a useful exact logarithmic LP proof with a weighted cover of d_bz on the surviving E0. Choose h_b,k_z≥0 with h_b+k_z≥d on every such true arc; minimize θ Eβ h+(1−θ)Eρ k (real dual weighted unary subflow). Use true R55 clipped clique laws, then thin an actual vertex by exp(−h_b) or exp(−k_z). The original income logarithmic shortfall is at most the old local log gain plus the mean discount and 1/(eR). On each surviving conflict the expected cheaper-old-price debit is now ≤R² c'_bz; cut endpoint loss ≤R times its original unary cost. Thus
     
    h(θ) <= θ g_v(β)+(1−θ)g_v(ρ)+D_θ
                         +1/(eR)+log(1+R²F_mix),
     
with D_θ this exact physical logarithmic cover toll. It may be unbounded, whereas C* above extracts actual positive mass and cap once the pure gate pays. No inference of positive mixed budget from pure coldness or from a small *ordinary* error.

## 2. Original saturated-witness side-information rebate

Let w be either OLD sign (u or v). Fix any actual old w-saturated packet law P0(K) with w_i P0(i∈K)=m_i. Conditional on the packet choose a physical label Z by probabilities w_i on K, so Z~μ. For a real tilted prior σ, let L_i=σ_i/m_i and ℓ_K=Σ_{i∈K}w_i L_i. The tilted joint distribution is P0(K) w_i L_i, with K marginal Pσ(K)=P0(K)ℓ_K and Z marginal σ. Define
     
    C_w(σ)=KL(σ||μ)−KL(Pσ(K)||P0(K)).

**Theorem 67.4.** The actual local old-price log gain g_w(σ) is at most C_w(σ). Also an actual old-packet clipping law with weighted incidence ≤Rσ exists with expected total original weight a obeying −log a≤C_w(σ)+1/(eR).

Proof. Given K, Gibbs/log-sum for any trial feasible price w' supported on the real T=suppσ (zero off T) gives E_{Pσ(Z|K)}log(w'_Z/w_Z)≤KL(Pσ(Z|K)||w|K), since the actual old packet K is homogeneous so Σ_K w'_i≤1. Average and use chain rule. For explicit clipping sample the actual K from Pσ and retain each label i with probability min(1,R L_i/ℓ_K); then old weighted incidence≤R w_i L_i P0(i∈K)=Rσ_i. Its expected total weight equals E_{Pσ(Z,K)}min(ℓ_K/L_Z,R); the ratio q=ℓ_K/L_Z has mean≤1 by old packet saturation (zero-σ labels omitted) and E log q=−C_w. Jensen and log_+(q/R)≤q/(eR) give the bound. K and the real labels never leave the old owner.

On an arbitrary atlas i with priors σ_i and mixing weights α, ν=Σ α σ_i, sample K conditionally through this SAME original Markov channel i−Z−K. Chain rule gives the exact averaged charge

    Σ α_i C_w(σ_i)=C_w(ν)+I(i;Z|K).                     (67.5)

It is the information left INSIDE a genuine old homogeneous packet, not unconditionally I(i;Z). If ν=μ the first term vanishes. No assertion that this conditional info is automatically small.

A further useful variant: choose a genuine ν-optimal comparison w' and its actual saturated local packet law on suppν (not necessarily original wide carrier). Conditional K|Z from that one actual law gives the inequality

    Σ α_i g_w(σ_i) <= g_w(ν)+I(i;Z|K).                   (67.6)

Indeed for every local trial w'' for σ_i, compare to w' using the same conditional Gibbs bound on actual K with base w'|K. Restoring the expectation of log(w'/w) over ν gives precisely g_w(ν). All graph comparisons are on literal supports and OLD prices, not using w' in any native tariff. One can optimize which actual ν-optimal packet law is chosen. If ν=μ w'=w and g_w(ν)=0.

## 3. A same-history side-information certificate for the actual private negative cut

For each retained physical history H=h take its actual disjoint β_h,ρ_h, give each side I=B,T weight 1/2. Let ν be their genuine aggregate over the old history law. Use one actual ν-optimal clique packet channel K|Z (or original channel in (67.5)). Since I determined by the actual Z when h fixed, and Markov (H,I)−Z−K, exact chain rule yields

    I((H,I);Z|K)=I(H;Z|K)+log2−I(I;K|H).

R55's native mincut union+AM-GM comparison on the paired histories, together with (67.6), therefore implies for every R>=1

    I(I;K|H)−g_v(ν)−I(H;Z|K)
       <=1/(eR)+ E_h log(1+R²[F_mix(h)+C*_h]).             (67.7)

All terms are for ONE physical law and its real clique packets. This is a different sufficient slack from the original atlas's full label information/radius. It remains meaningful even if I(H;Z) or conditional row radius huge; neither is arbitrarily dropped, rather the side-information bound replaces the old gain upper. A directly testable visibility contribution: in the real pin h=(a,x), B misses x and T sees x; a true clique K containing a B label cannot contain x. If under the T posterior P_T(x∈K)=γ_h, then I(I;K|h)≥(γ_h/2)log2 from the event x∈K (posterior side is then T). γ_h is an actual posterior packet probability, NOT m_x/v_x transferred unconditionally. Actual adjacency of z to x does not alone give a saturated old clique containing both. The certificate requires measured positive visibility minus history info/g_v; no such lower bound on γ or upper bound on competing info has been established on the arbitrary pinned owner.

## 4. Paying old label information by an actual completed witness

For a general atlas of actual σ_h with barycenter ν, sample Z~σ_h and a true local log-optimal w'-saturated witness I, choosing Z conditional I by w'. Thus H(Z|I,h)=D_w(σ_h), where D_w(σ)=−P_w(σ) is the homogeneous packet entropy maximum. Extend I to an actual global homogeneous packet K⊇I, randomly or deterministically, independently of Z given h,I. On the positively weighted old support suppσ_h, K∩suppσ_h=I by local saturation and positivity of local w' (otherwise one could append a positive-price label in that local witness). Hence H(Z|K,h)=H(Z|I,h). Since D_w(ν)≥H(Z|K),

    E g_w(σ_h)−g_w(ν)
       =D_w(ν)−H(Z|K,H)
       ≥ I(H;Z|K).                                       (67.8)
     
This is the LOWER bound on a possibly different packet channel from §2; do not identify their witness laws. For the other sign, use original R55.1 and subtract actual unused-sign gain. Exact decomposition

    s I(H;Z)−I(H;Z|K)
       =s I(H;K)−(1−s)I(H;Z|K)−s I(H;K|Z).

Choose any actual sparse-row/atom selector R_h attaining at least the conditional radius y_h in the fixed original positive orientation; indeed y_h=min sign-adjusted row maximum with max atom, so such a positive row/atom exists. Its actual original μ mass ≤1/p for every selected row/atom. If ν=μ, on independent H,R the nonnegative p σ_H(R) has expectation ≤1, so KL variational inequality gives E_h log(p σ_h(R_h))≤I(H;R_h). Thus the ORIGINAL aggregate bound for the required opposite-sign gains is

    E g_opp(σ_H) <= s I(H;K)+xi I(H;R_H)
      −(1−s)I(H;Z|K)−s I(H;K|Z)
      −eta P(support proper).                             (67.9)

It is legal even for unbounded old label information; the actual certificate disclosure carries the positive coefficients, and residual actual inside-packet information carries a favorable term. At nonoriginal ν, keep the exact additional s KL(ν||μ)−g_w(ν)+xi(1−E_ν π/m), and add xi E log(p ν(R_H)) when using the normalized row likelihood σ_h(R)/ν(R). Extended K need not be original saturated, but must be actual homogeneous. The entropy identity uses only true feasible comparison prices at proper supports, and never pays a foreign adjacency from these comparison prices. Low disclosure of a real completion/row selector has not been derived.

## 5. True pruning of conditional radius spikes

On any actual paired history atlas of probability Q=1 and ORIGINAL barycenter μ, let d_hi be the smaller of the two literal iid closed-row densities (including equality) on the actual side prior σ_hi. For fixed ε∈(0,1), retain U_hi whose actual chosen-sign closed-row mass ≤d_hi/ε; q_hi=σ_hi(U_hi)≥1−ε. Fairly keep each original slot with history-dependent probability ω_h=min_i q_hi by further unbiased thinning. Send all failed mass c=E(1−ω_h)≤ε to one cemetery prior. The kept normalized side priors have actual radius ≤d_hi/(ε q_hi), old physical barycenter stays μ including cemetery, and native side maxima satisfy M_original≥q_hB q_hT M_kept (restrict and scale down exact fresh flow, original cap restored). The same is true for mixed tariff only IF its actual auxiliary ell is kept fixed consistently when scaling; changing ρ changes ell, so do not simply use it there.

Disclosure of original history/side and the single flag costs at most s[I_original+h(c)] by KL chain, the residual prior is ≤μ/c and its weighted log radius price at most xi c log(1/c). The active drift cancels globally. Therefore R55's cold kept rank tax Q_kept log2=(1−c)log2 must be paid by a budget at most

    s[I_original+h(c)] +xi E_{slots} ω_h log[p d_hi/(ε q_hi)]
                                   +xi c log(1/c),

dropping the favorable proper margins. For pure-cold histories, taking ε=t→0, if sI_original=o(1), forces a truly high averaged **positive part** of log(p d_hi) on actual sides (>= (log2−o(1))/xi); an isolated extreme max row on a tiny omitted mass cannot by itself account for the whole tax. The exact weighted signed log bound is the one displayed; unweighted signed averaging is not legal with arbitrarily negative tails. This is a positive structural density requirement, not proof it is impossible for arbitrary fixed H.

## 6. Remaining implication

All new receipts preserve the physical same-history maximum or explicitly pay its missing tariff. None proves the needed positive measured slack, low certificate disclosure or side visibility. Even if a polynomial pure native-v law is forced, its whole mass can sit on ell≫max v (Theorem 67.3), the R66 ultra-cold mismatch. Replaying a wrong sign or using a genuine old clique to decode a different role cannot force the private arms of the same original apex. The new atlas/mixed transfer tools may combine once one can rule out this real information/price/exterior alternative. **Strict Overlap remains OPEN.**
