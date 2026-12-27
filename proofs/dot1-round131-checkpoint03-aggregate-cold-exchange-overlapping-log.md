# R131 CP03 — one aggregate cold-history dual, exact recoloring deficit, overlapping packetwise LOG

**PROVED, PARTIAL.** Parent bb23ca10cfcec2643a0562935000c8dcc22d0aac. Original R35 (2),(6), R130 CP08, R131 CP01–02. Synchronized latest Dot3 R278a/b/c cf50df8e, 921bfd63bd9ff39c2716708dd02d623fe20fb97f; Dot2 R113 CP04 c20112ea12b89ffb1fbb22856220b3345e73c275. We use actual saturated packet swaps (also independently in R278a) and original priors. No conversion of arbitrary mixed-sign cyclic consistency from rainbow case.

## 1. Aggregate instead of assuming large native inventory on a deficient cell

On retained original measured h histories choose deficient actual private stock F_h (a designated physical cell N(x) intersect P_ab or R_ab). At any desired fixed-power threshold, noSO and original root clip allow discard of superpolynomial-small mass so that n(F_h)<=epsilon=p^-D, hence theta*(F_h)<=epsilon. Normalize retained h measure nu. Do NOT assume native n(F_h) polynomial. For actual stable I define bounded tax d(I)=E_nu 1_{I hits F_h}. Let P maximize E_P d among ALL original exact stationary laws. Write theta_h=P(I hits F_h) and Theta=E_nu theta_h<=epsilon.

The original hit LP dual of R130 CP08 applies verbatim with d(I) in [0,1] instead of binary hit. It produces one common original globally feasible infinitesimal price k with mean E_m(k/u)=−Theta, and on every actual stable I,
 sum_I k <=−d(I)+lambda0(1−u(I)), lambda0>=0.
No choice of h-dependent optimizer is treated as one shared law. The trivial pure-deletion direction k_i=−Pr_nu(i in F_h) is also feasible locally and has mean −E_nu n(F_h), but cannot improve original LOG componentwise.

## 2. Exact aggregate exchange obstruction, without large n

For any two P-positive saturated packets I,J, independently flip the two shores of every literal balanced red-conflict component with fair probability (common-label equality components are unchanged). Actual modified packets are saturated, and total old incidence of the two is unchanged. For any fixed pair, replacing equal sufficiently small old probability mass by the new pair law preserves original stationarity. Therefore aggregate expected total tax cannot increase.

For fixed h and exactly one hit before the swap, let k_h be the number of conflict components containing F_h labels. These labels all lie initially in one packet. If k_h>=2, the expected increase in hit count is 1−2^(1−k_h)>=1/2; if k_h=1 no change. Neither-hit cannot change. Both-hit can lose one only when there is no shared equality hit and no component with F_h on both shores; in that case at least TWO components hold F_h and probability all hits end on one shore is <=1/2. Thus for EVERY fixed positive I,J,
  nu{exactly one hit and >=2 F components} <= nu{both hit}.
Averaging iid I,J under ONE optimizing law P gives
  **E_nu Pr_{P^2}(dispersed single hit) <= E_nu theta_h^2 <= epsilon Theta.** (131.5)
Total single-hit mass is 2 E_nu theta_h(1−theta_h)>=2(1−epsilon)Theta. Thus apart from relative O(epsilon) of actual single hits their F labels occupy one true balanced conflict component, simultaneously across arbitrary many h. Not just a statement for separately selected stationary laws.

More generally for t original iid P-positive packets, any common actual proper recoloring procedure of their physical occurrence multiset into the same t stable sets preserves total rank t (all resulting packets SAT) and cannot increase aggregate tax. Let N_h,N'_h be hit counts. N_h=0 implies N'_h=0, N_h=1 implies N'_h>=1. At N_h>=2 the loss is at most N_h−1. Hence
  **E[(N'_h−1) 1_{N_h=1}] <= binom(t,2) E_nu theta_h^2.** (131.6)
This includes independently permuting packet colors within actual conflict components of the whole multiset. The recoloring algorithm may use the common nu but must be a SINGLE algorithm independent of the subsequently tested h. A different recoloring for each h does not justify this averaged inequality. No positive lower bound on Theta or on the dispersion event follows here; scalar noSO can force n itself tiny.

## 3. Exact overlapping-support packetwise boundary

Let (T_j,rho_j) be ANY actual proper support and prior family (overlap/repetitions permissible), lambda_j>0 with sum lambda_j=1 and barycenter sum lambda_j rho_j=m. Let G_j^u,G_j^v be true original-price local gains, and r_j in the old stable incidence polytope minimizing D(rho_j||r_j)=G_j^u (R35 dual). Thus R_j=sum r_j>=exp(−G_j^u). Fix ANY actual stable I of old rank1−epsilon. Choose nonnegative coefficients c_j>0 subject ONLY to the physical constraint sum_{j:x in T_j}c_j<=1 for every x in THIS I (no such requirement on vertices outside I). Put C=sum c_j. Use CP02's same-packet actual cheaper endpoint debit D_j(I) with local r_j and original weights. Multiply insertion comparison R_j<=u(I intersect T_j)+epsilon+D_j by c_j and sum. Then
  sum c_j R_j<=1+(C−1)epsilon+sum c_j D_j.
Gibbs lower bound with lambda_j gives log sum c_j R_j >= sum lambda_j ln(c_j/lambda_j)−sum lambda_j G_j^u. Exact weighted proper comparisons (2) cancel reference activity because barycenter exactly m:
  sum lambda_j(G_j^u+G_j^v)+eta <= s sum lambda_j D(rho_j||m)+xi sum lambda_j ln(p y_j).
Writing I_tag=sum lambda_j D(rho_j||m) (actual mutual information), obtain
  **1+(C−1)epsilon+sum c_j D_j >= exp(eta+sum lambda_j G_j^v + sum lambda_j ln(c_j/lambda_j)−s I_tag−xi sum lambda_j ln(p y_j)).** (131.7)
Every local comparison is an actual original proper support. A common packet I is used in each insertion and its retained budget counted ONCE by the pointwise c-constraint. This price is valid even when supports overlap arbitrarily away from I, unlike a true partition-only bound. If clip r_j<=L_j rho_j by removing high-density labels, replace each G_j^u in the Gibbs step by (G_j^u+h(1/L_j))/(1−1/L_j), with L_j>=2. No hidden common budget on other labels. The inequality is conditional on the existence of exact barycentric priors; arbitrary normalized local laws may not be pasted as though barycentric.

## 4. Next gap
The aggregate dual and exchange lemma give one shared physical certificate for original h failure, while (131.7) supplies a simultaneous old-price comparison on overlapping actual supports. What is NOT established: construction from noSO of barycentric priors and I-adaptive c_j with the exact total paid boundary below the RHS of (131.7), or a common recoloring with dispersed-single-hit mass exceeding (131.5). The new Dot3 R278c all-red rainbow defect produces literal P4 packing; its two-swap localization does not enforce private 110/011 at a prescribed original qx. Dot2 R113 ordered-port rigidity requires actual exhaustive matched tags (not inferred from cross-Ferrers). No claim that small scalar j implies large n on a deficient cell. Strict Overlap OPEN. EH OPEN.
