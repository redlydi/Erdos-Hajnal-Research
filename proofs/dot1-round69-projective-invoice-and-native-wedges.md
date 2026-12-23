# Round 69 — Exact projected receipt invoices and a repaired native wedge gate

**PARTIAL. Strict Overlap OPEN.** Original owner, old prices and R36/R40 roles unchanged. This corrects the overly strong full-wedge marker selector target in the R68 handoff: paying the true history and individual arm subrecords is not paying the marker pair conditionally on the entire four-donor wedge. The latter can be superpolynomially expensive even in a true fully paid configuration. We retain only a sufficient, not necessary, role for that earlier test.

## 1. Exact positive-log projection invoice

Let Ω be any finite set of actual legal physical records; all signs, collisions and prescribed banks have already been checked. Let each projection j have an actual resource table b_j(t)≥0 on its possible records t=π_j(ω). Let F be the greatest sublaw mass satisfying every table, with a total mass cap one included. No transport between different owners. For a probability P on Ω define
\[
 c_P(\omega)=\max_j \log_+\frac{P_j(\pi_j\omega)}{b_j(\pi_j\omega)},\qquad
 C(P)=E_P c_P.
\]
Use infinity for positive load over zero (and zero on unused rows). Then
\[
 -\log F=\inf_{P\in\Delta(\Omega)} C(P).                     \tag{69.1}
\]
Indeed thin each literal record by exp(−c_P(ω)). The j-projection is at most \(\min(P_j,b_j)\), and Jensen gives F≥exp(−C(P)). Conversely normalize an attaining sublaw of positive mass F; its per-record cost is at most −log F. If F=0 every admissible record touches a zero capacity (or Ω empty), so both sides are infinite. The same proof works for arbitrary nonnegative resource matrix A, using the full load (AP)_r and the maximum over r with A_{rω}>0. Only for projection resources is \(E\log_+(P_j/b_j)\) directly the corresponding projection divergence.

For \(D_+(P_j\Vert b_j)=\sum_tP_j(t)\log_+(P_j(t)/b_j(t))\), polynomial F is therefore equivalent, for a FIXED finite number of original projection types, to the existence of ONE true P with their sum O(log p). This works even if a native cap table has enormous total bill; no normalization of that table or negative KL credit is allowed. No assertion F>0 from the optimizer.

**Pooling refund.** If the SAME legal configuration law is a mixture \(P=\sum_h\lambda_h P^h\), a projection table b satisfies
\[
 D_+(P_j\Vert b)+
 \sum_{t:P_j(t)\ge b(t)>0}P_j(t)D(P(H|t)\Vert\lambda)
 \le\sum_h\lambda_h D_+(P_j^h\Vert b).
\]
On each hot cell use \(\log_+\ge\log\) in the individual contributions and the exact entropy decomposition. On cold cells no subtraction. Use this independently on each ACTUALLY required table (not an invented full Cartesian wedge).

For Strict Overlap the tables are the old planting/history-apex \(R(a,b)m_x\), full arms \(R(a,b)m_xm_z/u_z\) (similarly q,y), original required signed pair cap and ordinary role unaries. Donor-donor signs free. All projective invoices are on the SAME legal law. Conditional independence is permitted only to BUILD a NEW law after matching its old actual history marginal; it is not implied by (69.1).

With only history/apex and full arm caps, write b(h)=R(a,b)m_x on allowed 00 histories, and n_i(h)=sum_{z in the actual word-neighborhood of x} m_z/u_z. The optimum is exactly \(F_0=\sum_h b(h)\min(1,n_1,n_2,n_3)\): thin a common history load and then take the three actual native kernels at that same h. Distinct by words and positive open spokes. With \(J=\sum_h b(h)\prod_i\min(1,n_i)\), \(F_0^3\le J\le F_0\) by pointwise comparison and Jensen (complete the base subprobability by zero). Additional actual global unary and signed pair resources require their own invoices or the R36/R40 projection audit. No full-wedge conditional marker entropy required.

## 2. A two-leg minimum invoice, not the full-path marker KL

Work on the actual R40 stocks A,Z,X with priors τ,ρ,ν, old consumed u. Let P(a,z)=τ_aρ_z f_az and Q(z,x)=ρ_zν_x g_zx be true positive incident subflows with both unary ceilings and old native caps. The two-leg product is a proof experiment \(M(a,z,x)=P(a,z)Q(z,x)/\rho_z=\tau_a\rho_z\nu_xfg\); define zero on empty fibers. It preserves incident and unary caps but need NOT preserve the original history cap.

For each literal triple put
\[
 L=\tfrac12\tau_a\rho_z\nu_x\min(fg,\max(f,g)).
                                                               \tag{69.2}
\]
This is a genuine sublaw of M and obeys the full old R40 path cap \(\tau_a\rho_z\nu_x/u_z\), as both f,g≤1/u_z. It also satisfies the ordinary history AX cap τ_aν_x because \(\sum_z\rho_z\max(f,g)\le\sum_z\rho_z f+\sum_z\rho_z g\le2\). All original incident and unary projections are inherited from M. The cheap leg may change on EACH actual triple. No need for either entire input to be ordinary. If a and x must have an extra specified sign, filter actual L afterwards; the conclusion concerns surviving mass, not that sign for free.

For the best sublaw OF THIS fixed M, set \(t_{azx}=\min(fg,1/u_z)\), \(H_{ax}=\sum_z\rho_z t_{azx}\). The exact maximizing choice is
\[
 L^*(a,z,x)=\tau_a\rho_z\nu_x t_{azx}/\max(1,H_{ax}),        \tag{69.3}
\]
and its history loads are \(\tau_a\nu_x\min(1,H_{ax})\). Every legal thinning is bounded entrywise by the full cap and by the history cap; (69.3) attains each bound in aggregate, and all other original ceilings decrease. This is NOT a maximum over all possible correlated conditional proposals.

On two separate actual path systems with the same honest apex prior ν, assume their M_i have exactly ν as terminal. Write \(d_i(x)=E_{M_i(\cdot|x)}\log_+\min(f_i,g_i)\). By conditional Jensen (69.2) supplies terminal fraction ≥ exp(−d_i(x))/2. Therefore their exact common apex mass F satisfies
\[
 F\ge\tfrac12 E_\nu[\exp(-d_1-d_2)]
   \ge\tfrac12\exp(-E_\nu[d_1+d_2]).                       \tag{69.4}
\]
If only a common actual subload d≤M_iX is known, thin both proposals at x to d; use d/|d| for the expectation, and prefactor |d|/2. With R40's true cold-marker visibilities, common donor receipt, guard tolerances and other preparation, its §4 gluing applies whenever the displayed bound is polynomial and those errors remain smaller than its stated powers. No guard inferred from independent marginal old laws.

Conversely if one path optimum is negligible, for ANY such M of mass a≥poly and any fixed C, its mass on min(f,g)≤p^C is at most 2p^C F_path. Thus both legs must be superpolynomially concentrated on the SAME joined records. For each donor z the two legs are independent only in this proof experiment; under its literal conditional law both rare likelihood tails occur with product probability. The resulting same-donor obstruction is sharper than requiring low full-wedge marker information. It is not a proof that full optimality bounds the smaller leg's log-density.

## 3. Fixed-H counterexample to a NECESSARY full-wedge marker KL payment

Integer P≥8, n=P^P, N=2n(P+2), Δ=4n+P. Build bipartite core, left markers A_i,B_i (n each) and X_g (n apices each, g≤P). Right U=disjoint U_g (4n/P each) and Z_g={z_ig},Y_g={y_ig} (n each). Every A_i sees all U and its z_ig for each g; every B_i sees all U and its y_ig. X_g sees U_g,Z_g,Y_g, no other core labels. All core degrees≤Δ; markers have precisely Δ.

Balance each original shore to N by isolated pads and add N dummy labels on each shore. Complete to a simple Δ-regular bipartite graph with new edges only incident to dummies: let δ_i=Δ−old degree on original labels. For each original left label send its δ_i residual edges to distinct consecutive dummy-right positions cyclically, moving the index forward; do the symmetric operation from the original right shore with same starting index. Both dummy-load sequences are aligned, taking two consecutive integer values since sums of original residuals coincide. Residual dummy degrees are k or k+1, 0≤k≤N. Add k cyclic offdiagonal shifts between dummy shores (if k=N use all shifts); if k<N add a diagonal at the aligned high-residual positions. All edges simple, marker neighborhoods unchanged.

Uniform m=1/(4N), u=2m, v=1/2, p=4N/Δ~2P. A perfect matching of this regular bipartite graph bounds independent sets by 2N, so both old budgets are feasible and saturated; two shores with probability half and uniform edge of a perfect matching are the required old matched witness laws. Thus fixed-prior logarithmic price optimality holds. All positive open rows are active; uniform mixture gives π=μ and exact original stationary identity. For ANY induced support and any budgeted positive trial prices u',v', take a uniform real threshold t∈[0,1] and independent set of left labels v'_l≥t and right labels v'_r>1−t. Every true edge has v'_l+v'_r≤1, so this is a genuine stable set with inclusions v'. Hence Σu'v'≤1 and every score ≤−(1−s−ξ)H(prior), since y≥max atom≥exp(−H). Take s,ξ→0 with s/ξ→0. All proper comparisons hold; full η<0. This is a fixed-H (triangle-free) reduced-hypothesis countermodel, NOT a positive hard owner or EH counterexample.

D excludes A,B; D'=U, true planted R uniform independent A×B. W=X,Z_A=Z,Z_B=Y each has width→1/8. For any legal actual wedge, a private z must be one z_ig, identifying its unique A_i (all U also see B, and saturated markers have no dummy neighbors); similarly y uniquely identifies B_j. Thus its eligible marker pair mass under R is ≤1/n², superpolynomial, EVEN though a bona-fide paid joint history exists: draw g, x∈X_g, q∈U_g, i,j all independent uniform and use a=A_i,b=B_j,z=z_ig,y=y_jg. All signs and distinctness actual. The history/apex ratio to R×m is 8(P+2)/P, each private full arm uses m_z/u_z=1/2, q conditional P/(4n). Every required unary, pair (negative cap uses v=1/2), history and full-arm cap is paid after the common factor 1000(P+2)^2. In particular J≥μ(X)/4→1/32. The conditional marker information given the full wedge is 2 log n, but all required projected invoices are O(log p). This disproves the necessity of the stronger R68 target, not its stated sufficiency.

The positive hard owner specifically excludes the single-ID mechanism: if a true first receipt has donor load f0ρ and marker prior τ≤D μ, every used donor z must have at least f0 K/(D M^{1−s}) actual marker neighbors (each contributes at most D m_a/u_a≤D K^-1 M^{1−s}). This is superpolynomial at fixed-power f0,D, but does not force low two-leg minimum invoice on arbitrary deeper labels.

## 4. Marginal rebuilding can also destroy already paid histories

For k binary coordinates let a,x be independent uniform k-words. Assign donor z coordinatewise: common bit if a=x, '*' otherwise. Physical incidences az+,zx+ iff all fixed z bits agree, ρ_z=2^{-2k+j} where j=#stars. Prescribed tariffs u_z=ρ_z,u_a=u_x=2^{-k}. The actual original triple uses x=1−a at stars, giving ordinary AX, genuine full entry τν on consistent records, and both incident caps: P(a,z)=ρ_z 2^{-j} for allowed a, bounded by τ_aρ_z/max(u_a,u_z) because u_z≤u_a; similarly x. Unit full arm τ_aν_xρ_z/u_z=τ_aν_x. All unaries match. Replacing the actual conditional a,x|z by independent uniforms preserves BOTH incident marginals but gives Ham(a,x)~Bin(k,1/4) instead of Bin(k,1/2). On E={Ham≤3k/8}, ordinary AX(E) and rebuilt law(E^c) both ≤exp(−k/32) by Hoeffding. Any legal thinning of the rebuilt proposal has mass at most 2exp(−k/32). Fixed-H triangle-free incidence host, declared tariffs (not a verified hard optimizer). This is why (69.3) optimizes only within a fixed physical proposal, and a correlated conditional replay remains a separate possibility.

**First remaining implication:** full positive original optimality in one fixed H-free age must force polynomial mass with small required PROJECTED invoices (or a strict old comparison). A sufficient actual pathway is a jointly funded honest apex with small smaller-leg invoice (69.4), or a different correlated cofiber paying (69.1). R49's price lists and R97's conditional atom-width tests do not automatically provide these on the exact guard history. The full-wedge KL is no longer a necessary target.
