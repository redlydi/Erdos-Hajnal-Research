# Round 180 — Exponential local power gap from native coldness; exact original exterior repair dual

**PROVEN:** a direct old-power local deficit forced by any cold prescribed cut, and a single actual exterior price-repair LP for both signs with a clean physical dual receipt. The deficit is exponential on the 1/S scale for a balanced cold cut, and its exterior repayment is measured in ORIGINAL mass, with a precise shared-column budget. This strengthens the R179 pointwise headroom criterion to arbitrary actual local feasible trials and gives concrete collective exterior packets rather than only singleton blockers. Narrow-role width OPEN: those real receipts have not yet been converted to a strict full original contradiction or a native return on the specified cut in the very small-width regime.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 a5582865cb8b6b73283f95fd72954dbfec9545da; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Exact inputs R171 full power, R179 exterior extension, R177/R178 native convention, R67 exponential group rebate. No agents, Codex or Lean.

## 1. A direct quantitative local power deficit on the prescribed cut

Let W be any nonempty actual stock, r=m(W), pi=m_W, R_u,R_v the two genuine original local ranks on W, hat w=w/R_w. Original positive prices on W use the same physical labels. Let
    Z_W=max_{t_u,t_v genuinely feasible on W}
          sum_{z in W} pi_z [(t_u(z)t_v(z))/(hat u_z hat v_z)]^(1/S). (180.1)
The maximum is finite and attained on the compact local price polytopes (allow zero trial prices by continuity). Z_W>=1 by using hat u,hat v. This is a true measured local power maximum, NOT a new optimizer presumed to inherit original global stationarity or the full original comparison.

For an actual probability sigma on W define C_pi(sigma)=[sum sigma^q' pi^(1-q')]^(-1/q'), q'=1/(1-S), as in R171. If X,Y are actual disjoint prescribed banks in W, with actual unaries sigma,tau and native required-sign old capacity Gamma, then
    Gamma >= [(C_pi(sigma)+C_pi(tau))/Z_W^S-1]_+,
    Z_W >= [(C_pi(sigma)+C_pi(tau))/(1+Gamma)]^(1/S). (180.2)
Proof. For either hat w, the local true selector maximum M(f) satisfies M(f)>=[sum pi f^(1/S)]^S/Z_W^S, because t_w=hat w f/M(f) and t_other=hat other are actual feasible price tests in (180.1). Weighted Holder and exact downward hull separation give actual compatible packet laws on each bank with normalized weighted incidence a sigma, b tau, where a=C_pi(sigma)/Z_W^S, b=C_pi(tau)/Z_W^S. Sample those auxiliary real packets independently; the true conflict cover weighted by hat w must have cost >=hat w(J_X)+hat w(J_Y)-1, by actual normalized rank feasibility on W. Average actual bipartite flows. Their arc cap <=ab sigma_x tau_y/max(hat w_x,hat w_y)<=original native cap, and actual unaries <=sigma,tau. Thus Gamma>=a+b-1, which gives (180.2). No independent resampling of a supplied legal weak pair history. QED.

If W=X union Y and unaries normalized actual m on the banks, C_pi(sigma)=p_X^S, C_pi(tau)=p_Y^S where p_i=pi(bank). In particular for actual balanced mass split, Gamma<=1/4 and S<=1/4,
    Z_W >= exp(a_*/S), a_*=log(2^(3/4)/(5/4))>0.
More generally if sigma<=L_X pi,tau<=L_Y pi, their coefficients are at least L_X^(-S),L_Y^(-S). This recovers an exponential local power gap with exact true old native capacities and no local clipping surcharge. It is local: Z_W can be very large without violating full original optimization if its price trials cannot be extended across the actual exterior.

## 2. Exact original-price repair LP for arbitrary actual local trials

Use the full original fixed-reference power comparison (171.1) on V, on the same positive original m,u,v. Choose ANY measured pair t_u,t_v feasible on the ACTUAL W. The local desired prices are R_w t_w on W (old price normalization, no graph change). Seek the cheapest way to preserve these local prices while decreasing prices ONLY on the actual exterior O=V minus W. For each sign w and actual w-compatible exterior packet K, put
    A_K={z in W: K union {z} is w-compatible},
    I_K an actual maximizer of t_w weight in A_K over real w-compatible packets,
    D_K=[w(K)+R_w t_w(I_K)-1]_+.
All witnesses are finite literal subsets; D_K<=w(K) since R_w<=1,t_w(I_K)<=1. We consider the following real finite primal optimization:
    L_w = min sum_{z in O} m_z a_z,
    0<=a_z<=1,
    sum_{z in K} w_z a_z >= D_K for every actual exterior compatible K. (180.3)
This is exactly the least original-mass-relative PRICE repair for this chosen local trial with arbitrary exterior price multipliers (1-a_z). It is not a nominal graph edit: for any global homogeneous set I union K, its local part I lies in A_K; the inequality is necessary by using I_K, and sufficient for all possible I by maximality of I_K. A feasible repair always exists by a_z=1 on O, and the minimum is attained.

Theorem 180.1 (full original debit). Let
    Z(t_u,t_v)=sum_W pi_z [(t_u(z)t_v(z))/(hat u_z hat v_z)]^(1/S).
Then the exact repair costs obey
    L_u+L_v >= S r [Z(t_u,t_v)-1].                  (180.4)
Proof. Make the actual globally feasible trial pair with R_w t_w on W and old w(1-a_z^w) on O, using the two actual minimizing repairs. Outside W its power factor is [(1-a_z^u)(1-a_z^v)]^(1/S). For 0<=a,b<=1 and q=1/S>=1 this is >=1-q(a+b): since (1-a)(1-b)>=1-a-b and Bernoulli gives the inequality when a+b<=1, while RHS<=0 when a+b>=1. Thus the unchanged exterior old measure contributes at least 1-r-(L_u+L_v)/S to the actual original power test. The internal contribution is EXACTLY r Z(t_u,t_v). The full comparison bounds their sum by 1. Rearrange. QED.
This does not assume the exterior reductions are disjoint between signs; the valid inequality accounts for both. In particular with a maximizing pair from (180.1) the native-cold cut forces L_u+L_v>= S r(Z_W-1). The total repair <=2(1-r). Hence r S(Z_W-1)>2(1-r) is an unconditional contradiction to the full owner on that actual cut. At balanced cold cuts this is a genuine width threshold of order exp(-a_*/S), while older tiny stocks can be far below it.

## 3. Clean exact physical dual, with shared original exterior capacity

The dual of (180.3) is
    maximize sum_K lambda_K D_K - sum_z mu_z,
    lambda_K,mu_z>=0,
    w_z sum_{K containing z} lambda_K - mu_z <= m_z on O. (180.5)
A penalty mu_z here is essential in general, because the primal has an upper bound 1. Simply removing it would not be an exact dual. Nevertheless there is a clean residual receipt after accounting for the actual fully zeroed prices.

Theorem 180.2. For each sign choose an actual minimizing repair a, let F_w={z in O:a_z=1} (physical original labels with fully zeroed trial price, graph itself not edited), and define
    D_K^F=[D_K-w(K intersect F_w)]_+
          =[R_w t_w(I_K)+w(K minus F_w)-1]_+.
There exists a finite nonnegative family lambda_K such that
    L_w=m(F_w)+sum_K lambda_K D_K^F,
    w_z sum_{K containing z} lambda_K <= m_z for every z in O minus F_w.
                                                              (180.6)
Proof. Hold the fully zeroed coordinates at 1 and restrict to the actual remaining exterior variables. Their residual LP has the displayed D_K^F demands and caps 0<=a<=1, and its optimum is L_w-m(F_w); otherwise the original minimizer could be improved. Its chosen optimum has every remaining a_z<1. By finite LP strong duality and complementary slackness the residual upper-bound dual variables may be taken zero (indeed their products with the strictly positive upper slacks vanish). This is exactly (180.6). Ignore zero-demand K. Every residual packet K'=K minus F_w is actual and nonempty for positive demand, still compatible with the original actual I_K; it has D_K^F<=w(K'). QED.

For each positive term in (180.6) attach a physical receipt at its exterior labels by
    Receipt_{K,z} = lambda_K D_K^F w_z/w(K'), z in K'.
Then sum_z Receipt_{K,z}=lambda_K D_K^F; at every exterior z, sum_K Receipt_{K,z}<=m_z because D_K^F<=w(K') and the exact clean dual constraints. F_w and all receipts of that sign are disjoint as physical labels. The actual old compatible packet K' and actual local packet I_K satisfy
    R_w t_w(I_K)+w(K')-1 = D_K^F>0.
In particular old original feasibility of I_K union K' implies
    sum_{x in I_K} (R_w t_w(x)-w_x)_+ >= D_K^F.
Thus this is a genuine obstruction to the PARTICULAR chosen local trial; it is not just a small singleton headroom.

There is a single simultaneous old-mass-capped exterior certificate: assign m_z on each F_w in its own sign and the displayed actual receipts on its complement, then combine the two signs at half weight. At each exterior z the total is <=m_z, including fully zeroed-price tags, so the two signs do not use separate unaccounted capacities. Its mass is exactly (L_u+L_v)/2. For a maximizing local pair from (180.1), this is at least
    (S r/2)(Z_W-1).                               (180.7)
In particular the exterior certificate mass has an exponential gain RELATIVE TO r for a measured balanced native-cold cut. Every charge has its old original exterior vertex and its actual packet constraint or fully zeroed price tag. No incompatible local measures or nominal quotient.

Optional actual local attachment. For any positive K term let g_x=(R_w t_w(x)-w_x)_+ on W and distribute its receipt mass also over x in actual I_K proportionally to g_x. This gives a true compatible-sign pair law (x,z) with z in K' and x in I_K, no virtual vertices. If R_w<1, its total source incidence at an x is <=[(1-r)/(1-R_w)] g_x. Indeed the row contribution <=lambda_K g_x; sum_K lambda_K w(K')<=1-r by (180.6), while positive demands imply w(K')>1-R_w. The exterior original ordinary mass cap is exactly as above. This source cap is in the actual TRIAL PRICE INCREMENT g, not the desired source m cap, and no eligibility for the originally required cut is asserted. It can be useful for subsequent actual splitter or price-rebate analysis.

## 4. Limits and audit

The exact R177 matched-clique P5-free fixture (W=A disjoint from a density-setting component) demonstrates why omitting full power invalidates this reasoning: W is a genuine module, so arbitrary normalized local trial prices R_w t_w already extend while keeping the exterior prices unchanged, giving L_u=L_v=0. Yet at an A label hat u hat v=1/(2k^2)=pi_z; the local singleton trial gives Z_W>=(2k^2)^(1/S-1)>1. Equation (180.4) fails there because the original full singleton comparison really fails, not because of an incorrect LP. Its old fixed-prior optima and fixed-H exclusion alone cannot replace full power. Conversely when r is tiny the positive certificate in (180.7) may still have very small absolute mass (even though large relative to r). The external receipt is compatible-sign and can attach to local labels outside the specified opposite bank; it is not the required-sign two-bank native law.

Analytic audit: (180.1) maximization on compact true price constraints, trial zeros handled by continuity; (180.2) exact auxiliary independent packet inclusions and true conflict flow; exterior compatible sets and local maxima precisely encode every global packet; primal caps and dual penalties retained until the exact saturated-label reduction; complementary slackness uses the selected residual strict upper slack, no false global optimum transfer; both signs repaired together only through the valid original power bound, exterior column budget combined at explicit half weight; actual local attachments verified by original compatibility and actual positive price increments. No new agents, Lean or full-optimizer existence experiment.

First OPEN implication: show that the full original optimizer and arbitrary fixed H do not admit the exponential-relative exterior receipt (180.7) on every remaining cold prescribed cofiber cut, or turn the same actual exterior receipt into a strict old-score payment/eligible native return. This is an exact collective rank-payment certificate from coldness, not a proof of absence of such certificates in the ancient-width regime. Narrow-role width and general EH remain OPEN.
