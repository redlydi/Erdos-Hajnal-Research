# R114 CP08 — precise real cofiber rank credit, one native deficit account

Entropy lane extends CP06 848178e08f97af80ae8466b2728f2c9e9799dd. R35 original w-prices only. A fixed actual old source region T_h can be arbitrarily ancient or history-adaptive; the theorem uses its actual old rank rather than lower bounding ordinary mass. No hidden local optimum.

Fix compatible sign w. For each actual history h choose a genuine recipient bank B_h (all its prescribed static guard signs already verified). Let I_h be a real maximum original-w compatible witness in B_h, b_h=w(I_h)>0. Let U_h contain all source regions T_hj and B_h, of old compatible rank a_h>=b_h. Add one accounting cemetery label * of capacity d_h=a_h-b_h; this label is never a real placement. For actual compatible S in source T_hj and A subset S, original compatible insertion gives
w(N_conflict[I_h](A)) >= w(A)-d_h:
A union (I_h minus closed conflict-neighbors of A) is disjoint and truly compatible in U_h, so its original weight <=a_h. Thus exact Hall from S to I_h plus cemetery exists (row w on S, columns <=w|I_h,d_h), with all real arcs actual conflict-or-equal and capped by min(w_y,w_q). For given source prior rho_hj choose a minimizing true compatible incidence submeasure in the original price dual G_w(T_hj,rho_hj). Average these Hall flows and tilt source rows exactly as CP06. The resulting probability output nu*_hj, including accounting failure, satisfies
 D(nu*_hj || (w|I_h + d_h delta_*)/a_h) <= G_w(T_hj,rho_hj)+log a_h,
with genuine real native arc cap F(y,q)<=rho_y w_q/max(w_y,w_q). Explanation: substochastic target capacity has total a_h, so converting the substochastic KL comparison to normalized reference adds exactly log a_h. This quantity is nonnegative as required. No local reoptimization. If e_j is cemetery mass, splitting KL gives
 d_bin(e_j||d_h/a_h) + (1-e_j) D(nu_j,real normalized||w|I_h/b_h) <= same.
In particular U_h=B_h gives zero cemetery, even where b_h is extremely small; both-sign cost then gets exact old rank product credit log(alpha_u(B_h) omega_v(B_h)). The term is charged once per actual source comparison; no assumption that all arms are already compatible.

## Common real separator with rank deficit
For k arms sharing h use same actual I_h. Write nu_hj for REAL unnormalized output on I_h and J_h=sum_q min_j nu_hj(q). On uniform arm j and normalized reference shared across arms, mark q real with j the least minimizing arm; never mark cemetery. Reference mark probability b_h/(k a_h); true probability J_h/k. Binary data processing gives the exact all-age test
 d_bin(J_h/k || b_h/(k a_h)) <= (1/k)sum_j G_w(T_hj,rho_hj)+log a_h.
One can keep the extra cemetery category if desired: reference (d_h/a_h,b_h/(k a_h), (k-1)b_h/(k a_h)), actual (mean cemetery,J_h/k,1-mean cemetery-J_h/k). A zero real separator therefore costs at least -log(1-b_h/(k a_h)) in the actual original price gain with rank credit, with no min-atom denominator. Positive J yields an actual common sublaw by disintegration retaining whole arm records conditional on shared h,q. Extra arm correlations beyond h must not be presumed.

If each arm uses a different original union U_hj with rank a_j but same B_h, choose arm weights lambda_j=a_j/sum_i a_i. Normalized references have equal (weighted) real q-coordinate w_q/sum_i a_i. Mark the least minimizing weighted real arm. The same data processing gives
 d_bin(sum_q min_j lambda_j nu_hj(q) || b_h/sum_i a_i)
 <=sum_j lambda_j [G_w(T_hj,rho_hj)+log a_j].
For an averaged R35 comparison with adaptive arm weights the active term cancels only when the ACTUAL mixed source barycenter is m; otherwise retain the full original activity term.

## Scope / remaining
The result preserves every guard defining actual B_h and every old arm record, with original rank credit even when the allowed stock is narrower than any fixed power of p. It does NOT force b_h/a_h bounded below for an arbitrary desired cofiber, or guarantee its price budget stays below the binary threshold. Physical equality must be removed (at most rho(I_h), not automatically small on arbitrary pinned histories); disjoint source/target banks suffice. Cross-arm extra chords and distinctness outside the common separator must be verified separately. A failure now yields a precise relative old-rank/information debt, but strict global optimality has not been shown to rule out that debt in every root-cold history.
