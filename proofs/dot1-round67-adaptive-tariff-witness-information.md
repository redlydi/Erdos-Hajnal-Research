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

## 2a. Local actual rank reimbursement and active-radius selector

The min-cut packet union in (67.3)/(67.7) and R55.5 takes place entirely in the actual union U=suppβ∪suppρ for one row. Its old homogeneous budget in consumed sign is r_e=α_w(U), not necessarily one. Thus the same two-packet AM-GM proof gives for pure native M_e,
     
    h(θ)−log r_e−θg_e(β)−(1−θ)g_e(ρ)
          <= 1/(eR)+log(1+R² M_e/r_e).
    
For mixed negative use F_mix+C* by (67.3); the logarithmic discount cover contributes its own exact D_θ. In the equal mixture additionally set a=α_u(U), r=ω_v(U). The untouched-sign gains are at least −log a by true stable-price rescaling on actual substock. If B_h is the averaged original R35 budget for the TWO actual row priors, then a sufficient mixed/transfer slack is measured by
     
    d_h=log(2/(a r))−B_h
     
(with separate discount invoice if used). The error bound is scaled by the actual r, not one. When β is ordinary p^Cμ-dominated, r>=K μ(U)^s>=K p^-Cs=p^-o by original rank floors. Therefore a fixed-power surplus above the actual error price pays a fixed-power old native mass, not merely a microscopic one. Both rank reimbursements are actual old maxima, never prices transplanted to a different owner. No assertion d_h>0 for arbitrary h.

For local side information relative to a genuine ν-optimal clique law on U (see (67.6)/(67.7)) the same calculation reimburses −log r: the binary side information must exceed g_v(ν)+log r (a nonnegative residual normalized gain) and the true error. This can be sharper when most of g_v is explained by genuine local old rank shrinkage.

There is an exact alternative to the row-information price, retaining the ORIGINAL active drift even without a global barycenter. Let Θ be the original active sparse-row/atom mixture from KKT; for fixed actual prior σ let Q be any distribution on its genuinely active rows absolutely continuous relative to Θ, with σ(R)>0 on used rows. Put b(σ,Q)=E_Q log[y_T(σ)/σ(R)] (it need not be positive if externally tested rows larger than the internal radius). Then

    log(p y_T(σ))+1−E_σ(π/m)
                     <= b(σ,Q)+KL(Q||Θ).                 (67.4a)

Indeed log-sum gives E_Q log(p σ(R))≤log(E_Θ pσ(R))+KL(Q||Θ), while E_Θ pσ(R)=E_σ(π/m) by the true original active mixture and log z+1−z≤0. If original active rows of Θ-mass θ0 have σ(R)>=y_T/L, selecting Θ conditional on them bounds this entire combined radius+drift by log(L/θ0). If none, the failure specifically has local radius peaks inaccessible to original active rows. Fixed inactive rows cannot be assigned Θ mass without an explicitly paid comparison. This can replace the xi radius+active term in a true conditional atlas exactly, but the stated active coverage is not yet forced.

## 2b. Binary divergence reimbursement at actual restricted rank

There is a compatible refinement of the R64.4 rate-distortion test, useful without comparable source/target sizes. Fix literal U containing the source and target, consumed old sign w, and actual rank r=α_w(U)>0. Let a true old homogeneous source packet have expected weighted inclusion k_z and total b<=r, and target prior σ on a literal stock in U (overlap charged by equality). Write
   
    d(x)=Σ_{z conflict x or equality} k_z/max(w_x,w_z),
    e=E_σ min(1,d(x)).
    
Then the original local optimized gain satisfies

    g_w(σ)+log r >= D^-_Ber(e || b/r),                    (67.4b)

where the lower-sided binary divergence is zero if e≥b/r. Indeed let w' be the actual unit maximizing comparison on the target and t_x=w_x/w'_x. Independently sample the actual local comparison packet and the true old source packet, deleting the cheaper conflicted or repeated physical label. Apply the actual budget r to their surviving union, not one. Restricting to d(x)<1 gives Eσ t_x(1−d(x))_+≤r−b, and Eσ t_x≤r. Therefore for 0≤θ<1,
     
    Eσ[(t_x/r)(1−θ min(1,d(x)))]<=1−θ b/r.
     
Jensen and log(1−θ h)≥h log(1−θ) on [0,1] yield
     
    g_w(σ)+log r>=−log(1−θ b/r)+e log(1−θ).
    
Optimize θ. This is precisely R64's proof with the local actual rank reimbursed throughout; no price substitution. If δ=g_w(σ)+log r, an actual source k to receiver unary r σ, with true arc caps r k_z σ_x/max(w_z,w_x), has mass at least [b−sqrt(2br δ)]_+ (also [b−r sqrt(δ/2)]_+), by applying the same divergence bound to the surviving source subset in each minimizing cut, whose receiver bill is at least r e_C. These are valid subflows at the larger receiver/numerator σ caps as well. This refinement only pays low normalized gain δ, not every global gain g_w; the donor-dependent full adaptive cap is still a different condition.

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

## 5a. Sharp complement gate and actual tiny-mask avoidance

For any literal A of old μ-width a∈(0,1), and either consumed old homogeneous price w, every real U⊂A has α_w(U)≥K μ(U)^s by original rank floors (both signs). Thus there is a genuine subnormalized old-flat homogeneous packet law on A with old weighted incidence exactly b μ_A, b=(1−s)K a^s. For completeness, the actual homogeneous incidence hull is downclosed by deleting labels. For each nonnegative test vector h, its support function is at least sup_{q>=0} q α_w({h>=q})≥K a^s sup_q q μ_A(h>=q)^s. If S=sup_q q μ_A(h>=q)^s, integrating min(1,(S/q)^(1/s)) gives E_{μ_A}h≤S/(1−s). Nonnegative separation proves the exact flat incidence vector in that actual hull. Empty packets are allowed.

Independently sample this real packet on A and the original saturated same-sign packet restricted to V\A, whose expected old weight is 1−a. A minimum weighted cover of their real crossing conflicts leaves a genuine homogeneous packet of unit old weight, hence actual fractional matching weight at least their old summed weight minus one. Its expected real crossing mass is ≥b−a. Per-arc caps use b μ_A(i)μ_j/max(w_i,w_j)≤μ_A(i) μ_{V\A}(j)/max(w_i,w_j), and unary caps are the old relative priors. Thus

    M_e(μ_A,μ_{V\A}) >= [(1−s)K a^s−a]_+.              (67.10)

This differs from Dot-2 R42.2's a^t-type bound; it is stronger on very small real sets (not asserted stronger for every a). No local radius or surrogate old weight.

**Application to frozen tiny physical masks.** Let F be one actual masked stock with µ(F)≤δ=p^-c for fixed c>0 (include any fixed number of actual forbidden guards/positive neighborhoods, with their actual sparse row masses in δ). Define Y_F as labels whose true native content outside F is <2/p. For A⊂Y_F, every real native flow to V\A puts mass ≤δ/(1−a) into F and ≤(2/p)/(1−a) outside F by each actual bad-row cap. R42.2 first gives a≤[O(δ+1/p)]^{1/t}=p^-ω for Y_F: if its mass ≥1/2 use a literal substock with width bounded away from 0, available by tiny old atoms, to get a contradiction. Hence a/[(1−s)K a^s]=o(1). Applying (67.10) to the genuine Y_F and its complement yields

    μ(Y_F) <= [4(δ+2/p)/((1−s)K)]^(1/s)=:q_*           (67.11)

for late p. If multiple predeclared small masks are combined, use their actual union cost, not a nominal cell. For an arbitrary real joint history/mask/root law, compare law of (F,Z) with P_F⊗μ. The bad event has reference probability ≤q_* uniformly. By binary KL its actual probability is at most

    [KL(P_{F,Z} || P_F⊗μ)+log2]/log(1/q_*).

This is a larger information window O(log p/s) than previous /t. In particular at the honest copy horizon A log p/λ, λ=s/xi, the ratio is O_{A,c}(xi)=o(1) even if λ tends to zero extremely fast. Thus genuine small-mask avoidance survives a fixed number of foreign NONedge exclusions with compatible true history caps (and independently measurable information at each step), before using Dot-2 R44.2 to lift actual native content. It does NOT allow deletion of complement of an arbitrarily narrow required receiving bank, or replace a missing positive spoke by an unrestricted sign.

The frozen-mask estimate can additionally credit original active prices on the offending root. For any level R0>=0, on A=Y_F∩{π_i/m_i>=R0} all literal substocks have old rank floor at least K exp(xi R0) μ(stock)^s, by the original arbitrary-support comparison. Apply the same flat-packet proof; old smallness bootstrap already holds for every substock of Y_F. Thus

    μ(Y_F∩{π/m>=R0}) <= q_* exp(−R0/λ).

For Q=P_F⊗μ and E=true bad event, integrate to obtain E_Q[1_E exp((1−τ)(π/m)/λ)]≤q_*/τ for 0<τ<1. The conditional KL inequality gives for ANY genuine joint P (p0=P(E))
     
    KL(P||Q)>=p0 log(τ/q_*)−h(p0)
                         +(1−τ) E_P[1_E π/m]/λ.
     
This charges the active load of actual failed roots only (derive by applying DV to Q conditioned on E plus binary chain rule; the case of zero Q(E) is trivial). In fact π_i/m_i≤p, so integration at the full exponent is finite:
     
    E_Q[1_E exp((π/m)/λ)]<=q_*(1+p/λ).
     
Consequently if the actual conditional density L(F,i)=P(i|F)/m_i obeys the compensated bound [λ log L(F,i)−π_i/m_i]_+≤A log p on its used records, its actual bad probability is ≤p^{A/λ}q_*(1+p/λ), still p^{−(min(c,1)−o(1))/s}, since A xi→0 and s log(1+p/λ)=o(log p). A failed compensated bound must be trimmed and charged separately. This does not imply the same for arbitrary upper m/u caps without checking the actual active loads and densities.

## 5b. Exact coarsening pullback for the full adaptive tariff

Let C be any genuine (possibly stochastic) coarsening of H=(a,x), with conditional law π(h) given C=j. Put βbar=E_{h|j}β_h and ρbar=E_{h|j}ρ_h (actual conditional physical label priors; supports can overlap across histories). Let F_j be a genuine DISTINCT negative subflow at the old coarse strong cap
     
    L βbar_b min(m_z/u_z,ρbar_z/max(v_b,v_z))
     
with old unaries βbar,ρbar. For each b,z,h lift this actual flow by the nonnegative weight
     
    W_h(b,z)=π(h) min(1,β_h(b)/βbar_b)
                         min(1,ρ_h(z)/ρbar_z).
    
Zero-denominator entries carry no coarse flow. The resulting tagged sublaw is EXACTLY feasible on SAME original histories: source and sink unaries ≤π(h)β_h,π(h)ρ_h; full-arm cap follows from W≤π β_h/βbar; pair cap from W≤π(β_h/βbar)(ρ_h/ρbar); each supported z belongs to actual T_h and so sees a,x, and b,z real nonedge, no nominal replacement. Its lost mass is at most
     
    E_{h|j} TV(β_h,βbar)+E TV(ρ_h,ρbar),
    
because 1−AB≤1−A+1−B and coarse unaries are genuine. The average over j loss is at most sqrt(I(H;B|C)/2)+sqrt(I(H;Z|C)/2) by Pinsker and Jensen; actual flow-weighted overlap can be much better. This fixes the incorrect practice of independently mixing banks and silently retaining all old foreign signs. Coarsening buys a lower measured atlas/packet-disclosure budget but incurs a real restoration loss. Combining (67.7) and (67.3) on the physical coarse law plus this exact lift is a conditional method, not proof there exists a coarsening with net positive strongly funded mass. It is not a native transfer for unprescribed roles.

## 5c. Compensated marked-motif replay and the sharper price exponent

Use the verified relative omission recurrence for a fixed present labeled motif F in the original stabilized class (R35/R37, NOT arbitrary H assumed already proved). For an actual probability κ_i≤p^A m_i^{1-ds} with fixed d, define j_i=[λ log(κ_i/m_i)−π_i/m_i]_+, with λ=s/xi. There are constants depending only on the fixed motif/envelope such that one genuine F law satisfies all singleton caps ≤8|F| κ, every higher projection I at actual coordinates has cap

    p^C exp(C min_{i∈I} j_i) product_{i∈I} κ_i.          (67.12)

Proof. Use the same actual finite projection packing LP as R66. A dual of total cost less than one permits deleting labels with any unary tariff >=1/(2|F|), loss at most 1/4 κ. Partition the survivors into actual j-bands: bottom L0=C0 log p, upper L/2<j≤L with L=2^k L0. Some band retains raw κ mass q≥2^{-k-3}. For any actual U in its normalized conditional law with width >n^-3, original R35 comparison and nonnegative gains give

    y_U >= (ep)^-1 exp(−L)(q/n³)^λ.

Indeed λ KL(κ_U||μ)−Eκ_U R<=L+λ log(1/q)+3λ log n. Let T0=p exp(L) q^-λ, n=ceil(T0^a) with a large fixed relative to the verified omission exponent of F. For late p, each actual sign has row width ≥T0^-2 unless a single atom supplies the radius. Birthday clearance: on bottom bands n fixed-power and old atoms tiny; on upper band j_i>L/2 implies log(κ_i/m_i)>L/(2λ), so κ_i≤p^A exp[-(1-ds)L/(4dsλ)] for late p by its original atom-power cap (constant d=0 case has no high band). The normalized max atom times n² tends uniformly to zero. Hence the R35 encoding conducted in this actual band prior (as R66 §3b) records ≤T0^3 positions, terminal width n^-3, and both homogeneous sizes ≤2T0^4 with high probability. Fixed omission recurrence gives genuine iid F probability ≥1/(2n^{|F|}). On the band every induced F pays at least half the dual on higher slots. The higher projection multipliers in (67.12) dominate 2q^{-|F|} times the inverse iid prevalence: upper bands min j≥L/2, bottom L=O(log p), and log1/q=O(k) is absorbed by C L. This contradicts small dual cost by summing product expectations, giving actual packing and then normalization. No replacement of conditional κ by an arbitrary old prior.

For the special native row κ_i≤p^A m_i/max(w,v_i)^d, 1≤d≤2, one may alternatively band raw log likelihood with bottom threshold C log p/λ rather than C log p. The actual R66 §3b honest recurrence supplies polynomial iid probability already throughout that bottom. On upper bands log n=O_F(log p+λL), the band fraction q^{-|F|} is absorbed by λ L because L≥C log p/λ. Original birthday bound follows from v_i≥K m_i^s as in R66 M. The SAME LP therefore has higher projection multiplier p^C max(w,max v_i)^{-C_F λ} (no extra 1/log p in the exponent needed). Such marked pure-v replay stays polynomial on the genuinely measured portion λ log[1/max(w,v_i)]≤C log p, or on active-funded slots as in (67.12). An actual opposite sign and ell still need payment.

Combining (67.12) with the compensated tiny-mask tail in §5a: a true fixed F panel with compensated j at the designated root at most J retains native extension outside a real union of finitely many original sparse positive neighborhoods, provided J≤(min(c,1)−ε0)log p/xi (constant ε0>0). Indeed its actual joint density can be bounded by p^C exp[(R_i+(1+Cλ)J)/λ] m_i times the product reference marginal of other positions, and the same mask moment bound works for that reference even without pretending it is the actual other-position joint distribution. Integrating gives superpoly small failure. This permits compatible prescribed foreign NONedges in successive true one-root native extensions on funded histories. It does NOT force a second positive edge to an already pinned common neighbor, nor survival in the complement of an old narrow role. The exact unresolved positive spoke remains.

## 6. Remaining implication

All new receipts preserve the physical same-history maximum or explicitly pay its missing tariff. None proves the needed positive measured slack, low certificate disclosure or side visibility. Even if a polynomial pure native-v law is forced, its whole mass can sit on ell≫max v (Theorem 67.3), the R66 ultra-cold mismatch. Replaying a wrong sign or using a genuine old clique to decode a different role cannot force the private arms of the same original apex. The new atlas/mixed transfer tools may combine once one can rule out this real information/price/exterior alternative. **Strict Overlap remains OPEN.**
