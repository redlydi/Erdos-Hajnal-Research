# R144 independent EH bypass — geometric-radius original-owner alternative

**PROVED variational identities on a distinct owner, not R35 transfer and not EH closure.** Bypass lane. The original EH failure would give a positive owner for this alternative by uniform weights (take s larger than the assumed exponent of αω and ξ>0). No original LOG or LOGCARD coefficient silently imported.

For a finite graph G with positive prior m, for each sign use its actual closed-neighborhood adjacency A (include diagonal). Put r=A m, geometric radius y_geo= min_sign exp(Σ m_x ln r_x). Objective L_geo=s H(m)+E_m ln(uv)-ξ ln y_geo for feasible actual stable and clique prices. t=s+ξ<1.

## 1. Substitution and minimal prime owner
If G=K[G_i] is an actual nontrivial module quotient with weights w_i and normalized local m_i, the actual closed row of any x in i is w_i r_i(x)+Σ_{j adjacent i}w_j >=r_K(i) r_i(x), since r_i≤1. For each sign this gives Σ m ln r>=Σw ln r_K +Σw E_{m_i} ln r_i. Minimizing over signs preserves the lower bound with each independent sign min. Old local stable and clique budgets a_i,b_i are feasible on actual quotient because any corresponding witness there lifts to union of local witnesses. Local normalized prices feasible on modules. Entropy decomposes exactly. Hence L_geo(G)<=L_geo(K,w;a,b)+Σw_i L_geo(G_i,m_i;u/a_i,v/b_i). A minimum-order positive smooth owner in the fixed hereditary class is prime (nontrivial genuine module would give smaller positive owner). No approximate module assumption.

## 2. Global all-order Bregman inequality
At a full smooth positive optimizer, choose one sign attaining original geometric minimum. Its smooth score has a maximum at m even with any feasible price trial because it never exceeds the global min-radius objective. Set K_{xy}=A_xy m_y/r_x, θ=A^T(m/r), E_m θ=1. For probability ρ put z=ρ/m, (Kz)_x=(Aρ)_x/r_x. Define D_gen(ρ||m Kz)=Σ m[z ln(z/(Kz))−z+Kz]≥0 with continuous zero conventions (closed diagonal ensures r(ρ)>0 on positive ρ). For F(m)=−Σm ln r, its actual gradient is −ln r−θ, and
 F(ρ)−F(m)−∇F(m)·(ρ−m)=−D(ρ||m)+D_gen(ρ||m Kz).
Indeed the left equals −Σρ ln(Kz)+Σm(Kz−1) using Σρ θ=Σm Kz. Entropy Bregman is −D; original stationarity cancels the tangent linear part of total score. Hence full smooth optimality at any actual feasible u',v' on G and any positive ρ yields
 **E_ρ ln(u'v'/uv) ≤ t D(ρ||m) − ξ D_gen(ρ||m Kz).**    (144.geo)
Dropping nonnegative D_gen and applying exact Gibbs variational formula gives Σ m_x (u'_x v'_x/(u_xv_x))^(1/t)≤1. This is a genuine full original comparison on the DIFFERENT smooth owner, valid even t→0; not derived for max-row R35.

For zero-mean z directional derivative h=m z, Hessian of F equals ||Kz−z||²_m−||z||²_m. Full second variation with fixed prices gives ||Kz−z||²_m<= (1+s/ξ)||z||²_m. If A rows are regular under m, K is self-adjoint and nontrivial eigenvalues bounded below by 1−sqrt(1+s/ξ). This is only o(1) spectral lower tail, not p^-O(1) mixing. If both prices vary in a two-sided feasible tangent with ratios U,V, first-order optimality gives E_m U=E_m V=0. m-direction (U+V)/t and Hessian lower bound imply ||U+V||²<=t(||U||²+||V||²). Taking V=0 implies no nonzero two-sided tangent for u, similarly v: both actual price optima are extreme. This still does not determine the rank magnitude.

For actual partition T_i widths w_i, local old rank normalization gains G_i (or actual local log optima), h_x=r_{T_i,unnormalized}(x)/r_x true within-phase closed-row retention. Exact entropy/score decomposition using the chosen global sign (local min radius is no larger) and proper supports gives
 Σw_i G_i <= t H(w)+ξ E_m ln h_x−η.
When geometric retention is exp(−H(w)), radius term cancels ξ H(w), leaving s H(w); highly assortative phases need not satisfy this. This is an independent promising way to reduce the radius debit.

## 3. Separate cardinal smooth comparison (not automatically same prior)
Uniform score s ln n−ln(αω)−ξ ln y_geo on a minimum-order positive owner uses actual uniform closed rows. For its proper T of width w, α(T)ω(T)≤α(G)ω(G) gives ln y_geo(T)≥ln y_geo(G)+(s/ξ)ln w. For deletion of one x with original closed row r_x and n>1, drop nonpositive numerator row changes: ln y_geo(T)−ln y_geo(G)≤[ln y_geo(G)−ln r_x]/(n−1)+ln(n/(n−1)) using global chosen sign (local min no larger). Hence r_x<=e^{1+s/ξ} y_geo(G) for every original row. Similarly T={r_x<=y_geo e^-a} gives w<=e^{-a/(1+s/ξ)} by bounding actual conditional rows by original rows divided by w. Genuine max-to-geometric comparability here uses UNIFORM cardinal minimality; cannot freely import to the nonuniform weighted optimizer in §2.

## Gap
Neither prime structure, strong moment inequality, nor spectral lower bound yet implies an arbitrary fixed-H polynomial homogeneous set. The smooth weighted and cardinal prior comparison must be reconciled or an independent structural argument established. Original R35 SO remains open; no claimed bypass theorem to EH. 
