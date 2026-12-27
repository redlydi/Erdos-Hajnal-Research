# R134 CP01 — radius-aware original relative normalization and precise numerical-J tariff

**PROVED, PARTIAL.** Parent 21aa6e5dec76be0f82c3b8dd0fce34860c146d93; R133.8 uniform AP private priors, Dot3 R280a/d/e 666cdccb918f7080fafd642d7e5f55a0c6198ef0, Dot2 R115 CP03–05 3cc5daee44cd1c6df851ff5ce97a8f086ef95dfb (actual private motif replay, not common external apex). Latest Dot3 R281a-c ba0b5a21 actual multi-cell merge read. Astra 5fc24a5, other Astra branches unchanged, Grok 02608ab. This is a radius-aware original normalization (no new local optimization), plus precise audit of the extra inverse in mixed normalized cells.

## 1. Normalize true mixed role mixture using actual radius
Fix actual probability ν supported on B⊂V, e.g. equal mixture of the true four priors Q,P,R,X in R133.8. For actual nonempty T⊂B put P(T)=α_u(T)ω_v(T), y_T=y_T(ν_T) actual min-sign regularized radius; y_B as true baseline. Define Φ(T)=P(T)(y_T/y_B)^ξ. Greedily choose actual nonempty U from remaining R maximizing ν(U)/Φ(U)^(1/d), where 0<d<1/4 fixed, remove U and continue. All finite actual subsets, no price substitution. For T⊂U, r=ν_U(T), true y_T≤y_U/r (retain the minimizing sign from U and max atom upper); maximality implies
 P(T)/P(U)≥r^d(y_U/y_T)^ξ≥r^(d+ξ).
Hence EACH old relative rank floor on this same U is ≥ν_U(T)^(d+ξ), so R280d applies with exponent d+ξ on measured balanced roles there. This is radius-aware rather than the rank-only Φ=P choice.

Original (2) at actual ν_T, old normalized ranks, gives −ln Φ(T)≤sD(ν_T||m)+ξ ln(p y_B)+ξ(1−p E_νT θ)−eta (drop −eta for full T). For residual mass R_i=ν(remaining), c_i=ν(U_i), f_i=c_i/R_i, Φ(residual)≤R_i^(-ξ) using original full old rank bounds and radius relative to B. Comparing actual residual candidate, and D(ν_U||m)=E_{ν_U}ln(ν/m)+ln1/c_i, obtain pointwise
 **(d−s)ln(1/f_i) ≤ s E_{ν_i}ln(ν/m)+ξ ln(p y_B)+ξ(1−p E_{ν_i}θ)+t ln(1/R_i)−eta.** (134.1)
If cell full omit eta. Note last log residual is POSITIVE; θ active reference favorable, not silently changed. This gives a stronger mixed-cell criterion than rank-only entropy requiring tKL: actual cost now s KL plus actual conditional radius. Conditional AP of selected individual cell remains to be checked if used for later composition: Φ includes y ratio and need a genuine lower bound on Φ(U) against physical point, not just P(U); do not import (280.1) verbatim for this modified rule.

For k0 role priors equal mixed ν, if no cell has every relative role share ≥1/(2k0), every cell mass c_i≤1−1/(2k0) (one missing role total c_i θ, its remaining mass ≤1−c_i; solve; conservative bound follows). While R_i≥r0=1−1/(4k0), f_i≤(1−1/(2k0))/r0<1−1/(4k0). Such early cells cover total mass at least 1−r0=1/(4k0) (including crossing cell). Sum (134.1) over their weights, bound E positive log(ν/m)≤D(ν||m)+1/e, and use R_i≥r0. Thus no mixed cell forces
 **s[D(ν||m)+1/e] + (ξ ln(p y_B)+ξ)_+
 + t ln(1/r0) ≥ c(d,k0)>0**                              (134.2)
for sufficiently late t,xi (explicit constant below (d−s)(1−r0) ln(1/(1−1/(4k0)))). Conversely if charged global s KL and radius excess tend to zero, there exists an actual mixed cell with all role shares constant and nearunit relative rank. For rank-only normalization using P, replace s KL by t KL and omit radius excess, via original P≥e^-ξ m(T)^t. Crucial: CP133.8 conditional ancient private ν may have HUGE sKL or conditional radius inflation; uniform AP is NOT a bound on either. No assertion full owner always pays (134.2) with small budget. This is an amplified role-separation entropy cost, not merely constant bit information.

## 2. Numerical J from genuinely mixed cell requires explicit tariff discount
For fixed original h=(a,b), take CP133.8 normalized private priors rho_P≤C m_y/max(u_a,u_y), rho_R analogous; common Q true ordinary rho_Q=m|Q/m(Q), target τ_X=m|X. On actual mixed normalized U let w_i=rho_i(U) for i=P,R,Q, w_X=τ_X(U), b_U=α_u(U). R280d yields each red arm sublaw on U with actual target λ_i≤τ_X^U and native pair cap
 F_P(y,x)≤γ b_U rho_P(y) τ_X^U(x)/[w_P max(u_y,u_x)].
Thus
 λ_P(x)/τ_X^U(x) ≤ (C γ b_U/[w_P max(u_a,u_x)]) n(x,P_ab)
since u_y/[max(u_a,u_y)max(u_x,u_y)]≤1/max(u_a,u_x). Mirror R; for Q use coefficient γ b_U/[w_Q m(Q)]. Define D_P(x)=min(1,w_P max(u_a,u_x)/(Cγ b_U)), D_R mirror, D_Q=min(1,w_Q m(Q)/(γ b_U)).
Then literal clipped native count [n_i(x)]≥D_i(x) λ_i(x)/τ_X^U(x) because λ≤τ. Consequently EXACT
 **J(a,b;U∩X) ≥ m(X) w_X E_{τ_X^U}[ ∏ D_i(x) · ∏ (λ_i(x)/τ_X^U(x)) ].** (134.3)
If D_i uniformly ≥p^-E, union bound on λ deficits gives full numerical lower m(X)w_X p^-3E[1−sum(1−|F_i|)]_+. Multiple cells disjoint in x can sum. This is the correct numerical original J conversion; no multiplied conditional success probabilities. Even a TRUE common normalized cell with ALL role AP shares constant and actual common apex does NOT imply (134.3) polynomial if private prices and target x all superancient. Need measured tariff/R_u/w_i or ordinary donor caps beyond AP. This refines earlier handoff; do not claim R280d alone solves original scalar.

## 3. Two exact cautions for common-cell search
Adding point priors δ_a,δ_b to force b_U comparable u_a,u_b will indeed pay private discounts on a cell with all shares constant (or suitable polynomial mass/rank), but such a cell with both actual marker atoms and broad original τ_X cannot exist in general hard R35: ν(U)≥1/(k0) if it contains an entire point role, hence target share constant implies m(U)≥constant. Relative α floor on singleton marker implies b_U≤constant·u_a≤O(1/p), contrary to original α(U)≥e^-ξ m(U)^t→1. Do not solve J by requiring impossible relative near-equality between one old atom and broad 00 target.
If all private source priors forced to live inside ONE actual old stable I (CP132.3) on disjoint banks, a common normalized U with constant shares for all three and small fixed d is ALSO impossible: α(U)≥sum α(U intersect source_i), since those three subsets are stable and compatible in I and actually disjoint. Relative α floors would give 1≥sum θ_i^(d+ξ), impossible for small d and constant θ. Thus don't use same-I witness law as independent mixed normalization carrier. CP133.8 priors on full actual D (NOT one I) remain valid.

The open transition remains true common cell extraction OR a different full original score payment, PLUS exact original numerical tariff for any candidate common cell. No claim AP alone implies J. Strict Overlap OPEN. EH OPEN.
