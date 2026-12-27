# R293b — One actual compensated payer, simultaneous full-face AP for arbitrary finite port families

**PROVED, PARTIAL.** Extends R292's pair gate to a real shared root, including all source-only projections. This is relevant to the downstream NRW policy: after an actual compensated common-payer event is forced, a finite family of opposite/same-sign ports can be paid on one physical root, not merely pair marginals. It does NOT prove that the event must exist in the full optimizer.

## 1. Independent optimization programs, SAME physical payer mask, one real root

Let Y and X_1,...,X_h be mutually disjoint actual vertex banks (h fixed). The desired sign from y to X_i is e_i, with corresponding old compatible price w^i=u or v. Allow each program its own actual comparison edit confined inside X_i, an active objective d_i(x)>0, and a common independently sampled payer mask T subset Y with given q_y in (0,1]. For every program use identical inverse-probability weights e_y=m_y/q_y on payer labels, freeze all other old prices, constrain payer prices only downward, and optimize as R293. Its actual selected payer/packet/source sublaw is obtained by R293's extraction, with b_T(y)=e_y on each strictly decreased payer, and retention 1/R_i(C) for new compatible sets. Define the finite nonnegative numbers Q_{i,T}(x,y); then

    Q_{i,T}^X(x)<= k_i(x):=d_i(x)/w^i_x,
    Q_{i,T}^Y(y) <= e_y 1_{y in T},
    Q_{i,T}(x,y)>0 => original actual sign e_i between x and y.
    Let f_i(T,y)=Q_{i,T}^Y(y)/e_y in [0,1], zero if not retained/decreased.

All these equations use the exact same actual mask T; the programs need not share price vectors or multipliers and none is transferred to a different owner. For each mask define one actual joint finite measure

    **P_T(y,x_1,...,x_h)=e_y prod_i [Q_{i,T}(x_i,y)/e_y]**  (293.5)

for y in T, zero otherwise. This is an ordinary conditional product of true subprobability kernels at the SAME physical y. Its support has h+1 distinct actual vertices and every prescribed center-port sign; no foreign x_i–x_j sign has been asserted. The expected law P=E_T P_T satisfies

    **|P|=E_T sum_{y in T} e_y prod_i f_i(T,y).**           (293.6)

Thus common-payer mass, not separate averaged repair masses, controls the true joint placement. The root marginal is <=m_y. If every recolouring R_i<=r_i, f_i>=1/r_i on every truly repaired payer; otherwise use their measured conditional inverse recolouring ratios. The output is a genuine subprobability in expectation because its total mass <=sum_Y m_y.

## 2. All faces, including those OMITTING the common root

Let F be any nonempty subset of source positions, k=|F|. Summing over the missing ports can only reduce the product because each missing subprobability kernel has mass <=1. For the face retaining the actual root y, each per-mask source entry is bounded by the same uniform k_i(x_i). Since e_y=m_y/q_y and this event requires y retained,

    **P_{y,F}(y,x_F) <=
               q_y^k / m_y^(k-1) prod_{i in F}k_i(x_i).** (293.7)

For the face without root, sum this exact bound over actual y:

    **P_F(x_F) <= M_k prod_{i in F}k_i(x_i),
       M_k=sum_{y in Y} q_y^k/m_y^(k-1).**                (293.8)

For single source faces one can alternatively use the sharper original integrated source marginal <=k_i(x_i) from R293, since summing other ports cannot increase its mass. Independence of different mask outcomes has NOT been multiplied; only the real conditional draws in (293.5) and original retention probability of y enter (293.7). The full law is the k=h face, every other nonempty face explicitly included.

In particular q_y<=L m_y (L polynomial in p) gives M_k<=L^k m(Y)<=L^k and q_y^k/m_y^(k-1)<=L^k m_y. If all d_i<=D m on their own banks and w_i>=K m^s, then k_i<=D K^-1 m^(1-s). Every original face therefore has AP cap with exponent 1-s and coefficient <=(L D/K)^h (or 1 for the root). No additional age ratio or arbitrary fixed-prefix assumption. Any polynomial mass in (293.6) yields one paid joint fan, not just a collection of separate native arms.

More general exact source-subsidized ALL-face tariffs: for desired exponent 1-Bs (B>=1, Bs<1) define C_i=min_{x in X_i} m_x^(1-Bs)/k_i(x)>0. It suffices that for every nonempty F, k=|F|,

    M_k <= L prod_{i in F} C_i,
    q_y^k/m_y^(k-1) <= L m_y^(1-Bs) prod_{i in F} C_i
                                  for every actual y in Y. (293.9)

Then every face cap is L times the corresponding product of actual atom powers, including each omitted-root face. For instance q_y<=rho m_y with a common constant rho satisfying rho^k m(Y)<=L prod C_i and rho^k<=L m_y^-Bs prod C_i for all F,y is admissible. A truly narrow payer bank with small m(Y) permits larger rho through the MOMENT condition; root-retaining conditions remain separate and may require real source atom-power subsidy. This is more precise than an unproved assumption that all proper face caps follow from the full cap.

## 3. Real simultaneous forcing from robust mandatory exterior blockers

For each arm separately use R292f's comparison making its own X_i mutually incompatible for its sign. Denote its actual baseline maximal exterior blockers, chosen J_x^i, mandatory sets, and demand D^*_{i,y}. Suppose there is one literal common subset Y_0 of Y on which EVERY arm has actual demand

    D^*_{i,y} >= (1+delta_i) e_y,
and measured eps_i = max_{x in X_i} sum_{z in J_x^i intersect Y}q_z.

Then, conditional on that SAME y retained, R292f proves repair in program i with failure probability <=eps_i(1+delta_i)/delta_i. All programs see the same mask; they need not have independent repair indicators. Union bound gives joint repair probability at least
    [1-sum_i eps_i(1+delta_i)/delta_i]_+.
Here R_i(C)=1 (the edit only removes compatible packets) so f_i is exactly the repair indicator. Consequently

    **|P| >= m(Y_0)
            [1-sum_i eps_i(1+delta_i)/delta_i]_+.**        (293.10)

This provides genuine simultaneous multi-bank activation with full all-face AP under the quantified mandatory-demand and tariff hypotheses. It is not the false inference from separate polynomial repaired stocks to common width. A physical donor label belonging to more than one specified bank would require distinctness repairs; we assume these banks mutually disjoint. Only the center-to-port signs are paid; a prescribed internal induced configuration on the port vertices remains another extraction problem, not an automatic consequence of (293.5).

## 4. Limits

At comparable ages R292e/R293 no-go for each arm applies when the uniform source/target cap is certified by the rare mask; so this is not a universal proof of narrow-role width. At extreme asymmetric ages the actual tariff can spend source subsidies, and mandatory surplus is a concrete test forcing a common old payer, but no proof forces the shared Y_0 in a full minimal-counterexample optimizer. Compensated repair stocks may be disjoint across ranks even at true fixed-prior KKT (R292 CP01 example). An atom-power sublaw conditional on a common root event is not a proof of the event. Likewise no numerical original Dot1 J is inferred from AP caps; its exact guard/history budget would need a further theorem. General NRW OPEN; no Lean/new agents.
