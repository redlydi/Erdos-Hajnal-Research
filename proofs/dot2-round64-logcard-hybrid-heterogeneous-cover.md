# R64 — Log-cardinal hybrid: Hardy cancellation for truly heterogeneous covers
Kraft's proposed correction, root derivation. **PARTIAL**. A third separately selectable owner: keeps cardinal ages and proportional micro tariffs while restoring a measured heterogeneous cover comparison. It does NOT import R63 large-group merger Hall or prove cover extraction. Independently audited base hybrid; new Hardy proof analytic below, further independent audit requested next round.

## 1. Modified selection and cardinal control
Use R64 hybrid parameters S=s+zeta,c=s-epsilon,E=epsilon+zeta; take chi=2 epsilon, zeta>>epsilon, E<<xi<<s, fixed q,p0. Put L(n)=1+log n; use score
 F = S H(m)+E_m log(uv)+c E_m log lambda - xi log Y - zeta log n + chi log L(n).
Uniform candidate from EH failure still positive for sufficiently large n (residual epsilon). Set theta=zeta/E, beta=chi/E=2(1-theta), f(k)=k^theta/L(k)^beta. For zeta>=2epsilon, theta>=beta, f increasing on k>=1, since derivative of log f wrt log k is theta-beta/L(k). Proper support reduction improves score because cardinal penalty E log f(n) increases, along with original lambda support gain. Compact selection and every price/reference stationarity as hybrid, except original C_n=exp(eta) f(n)^E Y^xi in uv lambda^c=C_n m^S. Exact (64.H1) cardinal factor now (f(k)/f(n))^(E/S). Actual arbitrary prior/reference comparisons remain valid.

For k<=n, log L(n)-log L(k)<=log(n/k), so cardinal factor <=(k/n)^((zeta-chi)/S). Repeat actual star AM-GM with J'=(zeta-chi)/S to obtain real all-stock excess
 (E/S)d - ((zeta-chi)/S)|F|/n +(xi/(Sq))E[(N_F-1)_+].
This is a safe upper bound on the exact product-factor tariff, no new Taylor estimate. Micro charge O(E/S)m, first-order total epsilon+chi. First obtain weak rank floor K(n/k)^(zeta-chi) m(T)^E and heavy-atom bound via E as in hybrid. Singleton tariff then gives m_i>=c1/n, c1=(zeta-chi)/(E+C xi M)→1. Upper m_i<=n^(-(zeta-chi)/E) for small parameters by singleton comparison and actual sign-shore deficit. Stronger hereditary actual rank floor K c1^(zeta-chi) m(T)^(epsilon+chi); reapply sign-shore maximum estimate to obtain M^(epsilon+chi)=O(xi). Thus old price exponent epsilon+chi=3epsilon, every relative age ratio bounded by E/(zeta-chi), arbitrary fixed-history bookkeeping survives with 3epsilon in place of epsilon. R141/hybrid Hall mask comparison can use the weaker monotone cardinal exponent zeta-chi; normalized m-layer refund then yields epsilon+chi instead of E. Weighted fractional Rodl still helps because f(k) monotone, E/xi→0. No automatic R63 prime-owner or large-module collapse claim.

## 2. Hardy inequality: no harmonic bank-size loss
Let k_i be actual positive integer bank cardinalities with sum k_i<=n. Let a_i>=0 with EVERY subset J of indices satisfying sum_{i∈J}a_i<=C f(|J|). Then uniformly for theta∈[2/3,1), beta=2(1-theta),
  sum_i a_i f(k_i) <= C C_* f(n),                          (64.L)
where C_* absolute.

Proof: group k_i into dyadic bins [2^j,2^{j+1}), j integer>=0, count l_j and sum n_j (omit empty), p_j=n_j/n. Bin contribution <=C f(l_j) f(2^{j+1}), hence divided by C f(n) <=2^theta p_j^theta R_j^beta, R_j=L(n)/(L(l_j)L(2^j)). Let J=log_2 n (real). Bins with n_j<sqrt(n) contribute at most O((1+log n)n^(-theta/2)L(n)^beta), universally bounded since theta>=2/3,beta<=2/3. On other bins, log l_j+j log2>=.5 log n-log2, so maximum of these logs is >=.25 log n-O(1), implying R_j<=C'/(1+min(j,log l_j)) with absolute constants. Among these bins, if l_j<2^((J-j)/2), then p_j<=2*2^(-(J-j)/2), and R_j bounded; geometric sum of p_j^theta bounded uniformly. For remaining bins, log l_j>=((J-j)/2)log2, hence R_j<=C''/(1+min(j,J-j)). The sum of squares of those R_j over j=0,...,floor J is bounded by the two convergent reciprocal-square endpoint series. Holder with exponents 1/theta and 1/(1-theta) and beta/(1-theta)=2 gives sum p_j^theta R_j^beta <=(sum p_j)^theta(sum R_j²)^(1-theta), bounded. Small n handled by enlarged absolute constant. This proves (64.L), with no dependence on bank cardinal spread, number of grades, or theta approaching 1.

## 3. Actual quotient power upper bound after fixed top-price trim
Let Q be a REAL smaller H-free quotient on k indices, with actual feasible two prices a_i,b_i (possibly after genuine cross-error clipping). Set A_i=(a_i b_i)^(1/E). From proper score with trial prior=reference on each ACTUAL subset J,
 sum_{i∈J} A_i <= f(|J|)(1+a0)^(xi/E).
If normalized A on J diffuse (max<=psi from weighted Rodl fraction rho), fractional reference selection gives improved bound
 sum_{i∈J} A_i <= rho^-1 f(|J|)(C0 a0)^(xi/E).
Indeed choose prior=reference proportional to t_i A_i/retained mass on actual induced retained support, score weighted part >=E log(sum_J A)+E log rho by KL calculation, cardinal f of retained order<=f(|J|), radius<=C0 a0.

Even nondiffuse subsets satisfy the same improved bound after discarding a FIXED parameter-only number J0 of highest original A_i from the actual quotient: by sorted prefix bound every remaining A_i <= (1+a0)^(xi/E) f(J0)/J0, which tends to zero as J0→infinity at fixed theta<1. Choose J0 so this <=psi (C0 a0)^(xi/E). For any remaining subset, if nondiffuse, sum A_i<=max A_i/psi<= (C0 a0)^(xi/E), also sufficient since f(k)>=1. This discard has small original mass whenever every bank's original m mass <<1/J0 (explicit measured cover requirement). Reuse actual quotient and unchanged adjusted prices restricted to retained labels, no new graph adjacency. Thus Hardy gives
 sum_retained A_i f(k_i) <= C_* rho^-1 (C0 a0)^(xi/E) f(n).

## 4. Heterogeneous measured cover contradiction
Consider disjoint actual banks B_i of cardinalities k_i, original r_i=m(B_i), ell_i=lambda(B_i). Suppose true quotient after actual cross-price repair is smaller H-free and feasible prices a_i,b_i satisfy measured inner comparison
 (a_i b_i)^(1/E) f(k_i) >= f(n) r_i [exp(eta)(Y/(C0 a0))^xi gamma^c exp(-ell_loss)]^(1/E).   (64.I)
Here ell_loss=O(xi) with explicit small enough constant compared to log p0. This criterion is not assumed to follow from arbitrary banks without cross control.

For clarity a sufficient genuine inner proof: on each actually atom-diffuse bank, take high-ratio stock m_x/lambda_x >=(1-d)r_i/ell_i of m-mass >=d r_i as R63, apply real fractional weighted Rodl (provided its conditional reference atoms <=a0 rho/10). With actual local old ranks U,V, compare normalized old prices on retained actual support with reference t_x lambda_x/sum t lambda. Proper graph size <=k_i, f monotone. Same Gibbs estimate as R63 yields
 UV >= C_n r_i^S ell_i^-c f(k_i)^(-E) (C0 a0)^(-xi) exp[E log r_frac + c log(1-d)],
where r_frac>=fixed rho(1-d)d gamma/L0. Hence (64.I) before cross losses, using r_i/ell_i>=gamma. If using actual adaptive hulls with common retained highsets, include actual common mass loss and (1-d')² hull adjustment and cross relative losses in ell_loss; all of these are measured and must satisfy the displayed inequality. We do not count near-singletons whose local income has not been certified.

If after deleting top J0 price labels (§3) total actual covered mass r remains with E log1/r=o(xi), summing (64.I) and comparing Hardy upper bound gives
 E log r + eta + xi log(Y/(C0 a0)) + c log gamma - ell_loss
 <= E log(C_* /rho) + xi log(C0 a0).
Since Y>=a0, c log gamma= -O(xi) with constant controlled by fixed q, choose p0 first large, then small parameter diagonal E/xi→0 and measured losses to make inequality impossible (right side contains -xi log p0 while left only bounded multiples of xi). This is a true arbitrary-size-heterogeneous cover contradiction despite the hybrid cardinal fee, for measured diffuse/sufficient-income tiny banks and actual quotient feasibility. No maximum-to-minimum bank size restriction, no cardinal spread factor. It does not assert such actual cover exists.

## 5. Limit
This restores a Hardy-type global cover comparison with comparable-label age bookkeeping on a SINGLE separately selected owner. R63's simultaneous partial contraction of arbitrary groups leaves many singleton labels outside the contracted stock; its outer cardinal fee need not cancel by Hardy, so do not import age-free source-tag or arbitrary-group growth proofs automatically. Broad endpoint discriminator cover mincut can be revisited with verified (64.I) for its actual retained groups. All required physical fixed-history direct signs and native mass are still unproved. General EH OPEN.
