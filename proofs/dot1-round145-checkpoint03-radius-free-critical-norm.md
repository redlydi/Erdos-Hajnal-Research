# R145 CP03 — radius-free critical norm owner and high-income sparse extraction (independent EH route)

**PROVED reduction and strong native cut law, not EH.** Parent 010ea6df9399020bd6726df26e3f76280227446a, bypass lane plus coordinator exact support comparison. Distinct from original R35 LOG, R64 LOGCARD and R144 geometric objective. Assume EH false for a fixed minimal bad H (prime by established substitution closure), so for arbitrarily large q the objective below has positive owners. No old graph prices transferred.

## 1. Minimum-order positive norm owner
Let q=1/s>2 and F_q(G)=max_{u,v feasible} Σ_i (u_i v_i)^q over actual stable/clique budgets. Uniform old prices 1/α_card,1/ω_card on an EH-countersequence make F_q>1, for each fixed q. Choose minimum-order H-free G with F=F_q(G)>1, maximize on its price polytope. Prices positive on full support (otherwise positive smaller support). All proper H-free supports have norm<=1, at these SAME powers. Set m_i=(u_i v_i)^q/F. The log objective sH(m)+E ln uv=s ln F=η>0, globally maximal on G by Gibbs variational formula; exact KKT old matched packets on each sign.

For any vertex x, partition N(x), V\N[x], {x}. First stock clique rank<=1-v_x, second stable rank<=1-u_x, both other ranks<=1. Normalize true old prices there and use proper norm. Then
 F<=(u_xv_x)^q+(1-u_x)^q+(1-v_x)^q.
For c=u_xv_x>1/2, u_x,v_x≥c, upper <=c^q+2(1-c)^q<=1 by convexity on [1/2,1] and q≥2. For c≤1/2 but c≥2/q, upper <=2^-q+2e^-2<1 late. Thus all products uv<2s, and M=max m_i< (2s)^(1/s), without any radius incentive. Genuine prime owner: on substitution of actual modules, F(G)≤F(quotient) max_i F(module) by normalizing each local rank and factoring the sum, so two proper norm bounds prevent nontrivial modules.

For any actual stable packet I of rank a (not just one vertex), T=V\N[I] has α(T)<=1−a, ω(T)<=1. Thus
 **m(N[I])>=1−(1−a)^q/F>=1−exp(−q a).**     (145.norm1)
Mirror clique/blue. In particular closed red row at x >=1−(1−u_x)^q, not merely u_x. Useful genuine broad ordinary domination by a measured stable source, not a simultaneous signed extension assertion.

## 2. Sparse nearcritical penalized owner
By weighted Rödl sparse-substock theorem in the actual prime H-free class, choose T with original mass w>=δ_H(1/p_R) and sparse red conditional open row <=1/p_R (incl negligible atoms). Let p_R→∞ arbitrarily slowly as s→0; choose w guarantee s ln(1/w)≪ any specified fixed inverse powers of p_R. (Weighted form via finite rational multiplicities/blow-ups in prime class, then approximation.) Resolve orientation by symmetry. If T=V, unpenalized optimum η≥0 and no restriction penalty, the same following floor applies; for proper T its unpenalized optimum<=0.

On T with reference m_T old original prior conditioned T, maximize
 Ψ(ρ;a,b)=sH(ρ)+Eρ ln(ab)−κ D(ρ||m_T)
for κ>0→0 chosen ≫s ln(1/w) so that TV loss below any prescribed fixed inverse poly p_R. Take κ also sufficiently slowly/diagonally small so (s+κ)ln p_R→0, and κ≫s. Feasible old trial at m_T has score η+s ln w. Proper unpenalized norm<=1 supplies upper 0. Hence new η_T≥−s ln1/w and ≤0 and D(ρ||m_T)≤s ln1/w /κ. If T=V the bound is 0 for reference original optimum; same conclusions with η_T≥0. New actual sparse red row ≤1/p_R+2TV≤2/p_R. At the full new optimum ρ,u*,v*, exact Euler (in log density)
 s ln1/ρ_i+ln(u_i*v_i*)−κ ln(ρ_i/m_T(i))=η_T.
The optimizer is positive on the whole T: if any zero coordinates, adding tiny positive mass and positive price perturbations needs care; alternatively take maximum across supports and restrict to its positive support. Euler/KKT and conclusions stated on that actual support. The KL and sparse row still hold after this restriction, and exact support trial below applies to all subsets of its support. Pointwise uv>=e^{η_T}ρ^(s+κ) since m_T≤1, and ρ_i<=e^{-η_T/(s+κ)}m_T(i)^(κ/(s+κ)); old M bound makes new max atom arbitrarily small at slow p_R. Original price reference never installed on new owner.

Write t*=s+κ. For ANY feasible new price trial a,b and any actual probability σ on support, full penalized maximum plus Euler gives
 **Eσ ln(ab/(u*v*))<=t* D(σ||ρ).**
Trial on subset S extends with zero outside and by limiting positive feasible prices. Take σ=ρ_S and normalized actual old ranks on S. Exact floor, stronger than using proper unpenalized comparison alone:
 **α_*(S)ω_*(S)>=ρ(S)^t*.**                  (145.norm2)
The new η_T cancels in full comparison. By Gibbs, Σρ (ab/(u*v*))^(1/t*)<=1. One sign also separately.

## 3. Near-full native sign from arbitrary broad ordinary banks (not just nearwhole)
For disjoint actual banks and any probability σ<=D ρ on a bank, reoptimize local single-sign log prices there at σ, with true local normalized KKT packets. Original new full comparison with other price unchanged bounds its consumed-price gain G<=t* ln D. In local saturated packet old weighted incidences are σ_i r_i (r_i=old price/local price); Eσ r<=1 (old rank) and Eσ ln r=−G. Thus Eσ(1−sqrt r)^2<=G; Cauchy gives Eσ|1−r|<=2 sqrt G. Independently clip labels by min(1,1/r_i); weighted inclusion<=σ_i and expected old weight>=1−2sqrt G. Draw the two real clipped packets independently on disjoint banks. Delete a minimum old weighted cover of their TRUE cross conflict graph: remainder compatible in original new full graph and old rank<=1. Bipartite weighted matching dual gives flow mass at least (R_A+R_B−1)_+. Average: row<=σ, col<=τ, arc cap σ_a τ_b/max(w_a,w_b) because actual edge capacity≤min(w_a,w_b) and independent occurrence before clipping. Thus each required sign has actual unit relative native transfer mass
 **>=1−2 sqrt(t* ln D_A)−2 sqrt(t* ln D_B).**
At all fixed polynomial widths/density ceilings in slow p_R this tends 1, no low-income native-cut barrier for such ORDINARY banks. Not simultaneous conditional flow on arbitrary native/AP banks.

## 4. Precise gap
Actual max red row may be far smaller than 1/p_R. There is NO inherited lower red-degree floor at p_R on broad stocks; ordinary positive cofibers and original planting could be superpoly small. Native transfer and exact rank floor above apply to ordinary dominated priors only. Native conditional m/u moves from (q,q) moment to shifted (q−1,q); a hypothetical proper norm bound at shifted exponents would give nearunit rank on those conditional fibers, but min-order positive norm at q does not imply a plateau of minimum counterexample order for q−1. Choosing a smaller shifted-exponent owner loses current mixed words/history. Asymmetric q_u,q_v analog exact but same missing shift. Sparse threshold radius cap or adding dummy modules cannot imply actual lower degree floor without further comparison. Therefore neither arbitrary H embedding nor Strict Overlap closure claimed. This route genuinely avoids R35 low income on ordinary cuts while exposing a different concrete remaining gap.
