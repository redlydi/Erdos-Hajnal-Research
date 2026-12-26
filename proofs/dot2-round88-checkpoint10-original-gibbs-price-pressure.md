# R88 CP10 — Original Gibbs price pressure, native activation and sharpened diffuse-stock descent

PROVEN true R35 LOG comparison, no transfer of LOGCARD/R219. This uses the same original physical prices u,v, not the choice of a new optimizer. Inputs R35 §1 (56fa40b), R88 CP05/08, stabilized two oriented unliftable T from CP14. Partial: no proof all pinned priors meet the pressure gate.

Set τ_x=(u_xv_x)^(1/s), a positive unnormalized old-price measure. On every nonempty proper real T, with normalized τ_T, use feasible original restrictions u/α_u(T), v/ω_v(T). Since sH(τ_T)+E log(uv)=s log τ(T), original proper score says
 α_u(T)ω_v(T) ≥ τ(T)^s y_T(τ_T)^(−ξ) ≥ τ(T)^s.    (G)
This is exact at any atom age, unlike replacing maximum radius by energy.

## Gibbs-native packet activation
For any probability ρ on a proper stock with ρ≤L τ pointwise, (G) implies for either original compatible rank w and every actual subset E, rank_w(E)≥(ρ(E)/L)^s (other original rank≤1). Weighted layer-cake as CP10 of R87 yields actual packet law with OLD weighted incidence cρ, c=(1−s)L^−s. Explicitly for nonnegative f, maximize Σ_{I} w_x f_x ≥L^−s sup_z z ρ{f≥z}^s≥(1−s)L^−s Eρ f, by integrating tail min(1,(A/z)^(1/s)). Finite convex separation and thinning obtain the exact inclusions. For actual d-superlevel trims, use c=(1−s)(d/L)^s. Hence R87 relative native kernel LP can use these original c_i instead of ordinary-density rank floor: every endpoint pair for which c_i+c_j>1+4/(T d) excludes marked-cut separation by the actual expected min-price bill. The exact shared marginals and both relative native caps follow as R87 CP10; blue ordinary cap additionally needs its separate density condition. No arbitrary joint cycle inferred. This is controlled by measured OLD price surplus, not absolute m width.

## Intrinsic descent using τ instead of μ, without changing optimizer
Define S(U)=α_u(U)ω_v(U)/τ(U)^s. For proper U, S(U)≥1; for any real T⊊V contained in U, monotonicity and (G) imply
 y_T(τ_T)≥S(U)^(-1/ξ) [τ(T)/τ(U)]^λ.
Let Q=exp(κ log(1/s)/s), same fixed κ=1/(4D) as CP05, with D large for the certified omission exponents. For EVERY actual U (including V) satisfying max_{x∈U}τ_x/τ(U)≤Q^(−C_H(1+ξ/s)) with sufficiently large fixed C_H, claim
 **S(U)>Q^ξ.**
Suppose S(U)≤Q^ξ. Use weighted Rödl for probability τ_U (actual graph H-free); rounding valid under max relative atom. Run CP14 failed-lift block exactly as CP05 but read widths in τ, not m. At every ratio descent root B, S(B)≤Q^ξ, giving residual conditional degree bound ≥Q^−1 [τ(T)/τ(B)]^λ, hence Q^−1−o(1) throughout L=floor(1/s) stages and sample replay cutoff. Every proper residual obeys (G); if initial residual is whole V, first delete one negligible atom before replay or use relative degree at a proper substock of mass≥1−max normalized atom. Rounding and true copy extraction work at Q-scale as in CP05. Saved opposite-guard stocks are genuine, fixed omitted types from both orientations, all signs exact. Original rank addition forces S(B′)<r S(B), r=8e^C s Q^(Ds)→0. No price rescaling in rank addition. After N=ceil((ξ logQ+1)/log(1/r)) blocks S<1 on real proper stock, contradicting (G). Relative log width debt ≤N(D logQ+C/s)+O(a logQ)=O_H(1+ξ/s)logQ as CP08; choose C_H large to preserve atom margin and collisions. Thus strict shelf lower bound holds. Same one-block proof as CP08 shows for fixed z>1, max τ_x/τ(U)≤exp(−C_H,z/ξ) forces S(U)>z.

## Actual pressure/activity consequence
Original KKT gives exactly τ_x/m_x=K^(1/s) exp[(η+ξ pθ_x)/s]. Thus if U pressure-diffuse and every x∈U has pθ_x≥h, then above theorem forces
 R(U)>K Q^ξ exp(η+ξ h).
For whole V with diffuse pressure it implies
 s log E_m exp(ξ pθ/s) < ξ(P+1−log Q)−η.
When pressure atoms concentrate, theorem says nothing; when activity is regular and P≫log Q the necessary inequality is consistent. This is an exact new alternative (pressure concentration or stronger rank floor), not universal proof. A useful next step is to force an already paid history's conditional prior dominated by τ with favorable L, or to exploit pressure concentration in the original variable-reference objective. No proof of either generally.

R88 ancient lane supplied exact Gibbs comparison and packet gate; root independently derived τ-relative intrinsic descent using the earlier old-rank argument. All comparisons proper supports with supplied τ prior, no claim that τ is globally optimal. No new graph, no rank substitution.