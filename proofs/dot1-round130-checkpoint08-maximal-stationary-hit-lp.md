# R130 CP08 — maximizing private hit over ALL original stationary packet laws gives exact price-perturbation dual

**PARTIAL, new exact original-optimality target.** Parent 067bedc98ec5941483b2d77f3c8536e3eb532063. Independent audit lane derived LP/physical witness; coordinator checks dual signs, all real stable sets and score tangent scope. No altered rank owner. Original R35 (1),(2),(9), actual common-root H with common clip R127 CP03 and R130 CP06. 

## 1. Adaptive choice of original stationary law retains exact native inclusion

Let r_i=m_i/u_i, and let \mathcal P be the nonempty set of probability distributions on actual stable sets I of the ORIGINAL graph with Pr(i∈I)=r_i. Because ∑ m_i=1 and every old stable rank≤1, each such law selects exact saturated packets almost surely. For any actual F⊂V define
    θ*(F)=max_{P∈mathcal P} P(I∩F≠empty).
This is a finite actual LP, not a local optimum on F. On a given actual original full root h=(a,b,q,x) with common q receipt and original clip H_abx≤D R_ab m_x[c_x], set F_P=N(x)∩P_ab, F_R=N(x)∩R_ab. At EACH h choose an optimal ORIGINAL stationary packet law for F_P and independently one for F_R, conditional on that SAME h, and choose a witness in the hit cell if hit. Its conditional native label probability always ≤r_y=m_y/u_y because EVERY chosen law has identical original exact incidences, even if packet law is arbitrarily adaptive in h. This is independence of the two deliberately chosen conditional experiments, not inference from unrelated marginals. Actual original a,b,q,x retained, both hits give actual distinct opposite private labels. Each arm conditional mass exactly θ*(F_i), with total cap ≤[n(x,F_i)]. Sum true donors and root clip:
    E_H[θ*(F_P) θ*(F_R)] ≤D j.                              (130.10)
No need private witnesses lie in same packet or even nonadjacent: scalar J donor-donor chords free. Thus under noSO one private cell must have superpolynomial-small maximal hit on most measured root histories (for each fixed tested threshold, bad mass supertiny after division by square of threshold), NOT merely low hit in one selected original KKT law. This strengthens R130 CP04/06 fixed packet obstruction. One cannot infer low-hit implies small old cardinal or width; r(F) may be huge if many labels always hit together rarely.

## 2. Exact finite dual = genuine full original stable-price direction

For fixed actual F, write δ_I=1_{I∩F≠empty}. Primal maximizes ∑_I p_I δ_I subject ∑p_I=1, ∑_{I∋i}p_I=r_i, p≥0, over ALL actual stable sets (including non-saturated; equality old rank forces them absent). Strong dual:
    θ*(F)=min_{λ0,h_i real} [λ0+∑_i r_i h_i]
    λ0+∑_{i∈I}h_i ≥ δ_I for EVERY actual stable I.        (130.11)
Variables free real except constraints; empty I forces λ0≥0. Take attained optimal dual (finite LP with feasible bounded primal), define k_i=−h_i−λ0 u_i. Then for EVERY actual stable witness
    ∑_{i∈I} k_i ≤ −δ_I+λ0(1−u(I)).
Therefore u+ε k is genuinely feasible on full actual graph for any ε>0 small enough for positivity and ε λ0≤1 (if λ0=0 latter automatic). No reliance only on tight stable sets. Moreover
    E_m(k_i/u_i)=∑ r_i k_i = −θ*(F).                      (130.12)
This direction is a concrete globally feasible old-price perturbation with very small first-order deficit on low-MAX-hit cells. In any original saturated witness meeting F, its total rank direction is at most −1. Thus the optimized low-hit certificate is much stronger than a conditional one-packet failure; it is an actual global dual supporting hyperplane.

Caveat: original R35 second variation (9) assumes mean-zero feasible direction. Here mean is negative θ*, not zero. Tiny θ* alone does NOT give contradiction; admissible positive step may be supertiny if k_i/u_i huge, and projection to active-row nullspace may vanish. Need bound an actual finite feasible step and second-order/first-order balance, or produce genuine nonnegative-mean direction via simultaneous price changes (not add arbitrary constant to k). Dual h_i free; replacing equality r by ≤r can change θ*, so no positivity bound on dual h_i inferred. A useful next attack is normalize (130.11) using both signs or cross-history root geometry and show high-variance, active-null signal relative to θ*, with actual price constraints.

## 3. Next central issue
NoSO forces this global low-MAX-hit dual on many original same-root histories. Can it be turned into strict full original LOG via actual u/v price directions and active row control? This is a more precise variational target than just repeating separate Hall matches or old-rank coupons, while CP128 true nearwhole native cold partition supplies possible support for a common mixed-price direction. NoSO still OPEN, EH OPEN.
