# R296f — Linear rank repair after deleting actual required conflicts gives an exact paid same-cut law

**PROVED, PARTIAL.** A new direct route not confined to edits inside the source bank: edit precisely the ORIGINAL desired-sign arcs, and extract those actual arcs from true rank-repair duals. Key is linear price shrink with redundant upper bounds (by hereditary packet constraints), so there is no inverse postrepair-price catastrophe or reference-price transfer. With inverse-probability payer masks, the true linear repair objective itself is bounded by the full AP packing capacity on the exact X,Y.

## 1. Actual masked conflict deletion, linear repair and dual

Let original w be the consumed rank price (stable u for desired red, clique v for desired blue), feasible on real G. Fix exact disjoint physical X,Y. Independently sample actual T subset Y with retention q_y. Change ONLY original desired-sign pairs between X and T to the opposite sign. Thus in the edited graph G_T every compatible packet C is a union of two actual old compatible pieces C\T and C∩T; all actual conflicts inside C occur ONLY on genuine removed desired pairs between X,T. The graph edit need not be allowed H-free to prove this extraction; original score comparisons require actual allowedness separately.

Choose objective weights d_i(T)>0, e.g.
    d_x=m_x (x outside T), d_y=m_y/q_y (y in T).
More generally require deterministic source d_x<=D m_x on X and exact payer bound d_y<=m_y/q_y. Consider the actual linear repair problem
    R_T = min sum_i (d_i/w_i) l_i
           over l_i>=0 with sum_{i in C} l_i >= w(C)-1
           for every actual G_T-compatible packet C.
Here l_i is old absolute price removed at that actual label. NO upper constraint l_i<=w_i is needed in this LP: capping at w_i preserves feasibility. Indeed for any C let J be its labels with l_i>w_i. The compatible SUBSET C\J has its own constraint; sum capped l on C is at least w(J)+w(C\J)-1=w(C)-1. This is a crucial hereditary packet property, not true for an arbitrary constraint matrix. Thus there is a minimizing repair with 0<=l_i<=w_i and true feasible new nonnegative rank prices w_i-l_i. Feasibility also by l_i=w_i/2 because each edited compatible packet is a union of two old compatible groups, w(C)<=2.

The exact finite LP dual is
    **R_T = max sum_C lambda_C (w(C)-1),
          lambda_C>=0, sum_{C contains i} lambda_C <=d_i/w_i.** (296.12)
Leave out nonpositive excess rows (multipliers zero), since they impose no obligation for nonnegative l. Strong LP duality holds for this finite feasible bounded optimum. Unlike a logarithmic shrink dual the endpoint cap is at the ORIGINAL price w_i, never at an arbitrarily collapsed repair price. All labels and constraints genuine; no transfer of optimum.

## 2. Extract actual desired arcs, not edited signs

For every edited compatible packet C with positive excess e_C=w(C)-1, form its ACTUAL conflict graph in G. It is bipartite between C∩X and C∩T. A vertex cover of these true removed edges, with weights w_i, deletes enough old conflict endpoints to leave a true original compatible set of rank<=1. Thus every such cover has weight >=e_C. By weighted bipartite cover/matching LP duality (or mincut), there is a fractional EDGE matching of mass >=e_C, with each endpoint load <=old w_i. Thin its mass to exactly e_C if desired. All edges are literal ORIGINAL requested sign between X and T, not any artificial edited edge. Average these per-packet flows with their actual dual coefficients lambda_C. Result Q_T has
    **|Q_T|=R_T, Q_T^X(x)<=d_x, Q_T^Y(y)<=d_y 1_{y in T}.** (296.13)
Each endpoint load uses the OLD capacity times the sum of actual packet multipliers, bounded by the LP dual. A source may occur in multiple packets, but all its uses simultaneously paid once by that bound.

Average Q_T over actual input masks (do not normalize separate outcomes). Its true pair and unary caps:
    **|Q|=E R_T, Q_X<=D m, Q_Y<=m,
       Q(x,y)<=D m_x q_y.**                             (296.14)
Indeed the per-mask source cap uniform and output zero unless this actual y retained. Set q_y<=L m_y^(1-Bs) with L polynomial to obtain FULL AP cap D L (m_x m_y)^(1-Bs) (and both actual faces), with polynomial mass whenever the expected true linear repair cost is polynomial. This extraction even allows a subset of the original X–T conflict pairs to be edited adaptively per mask; conflict graph still bipartite and literal. Other edits are not permitted in this proof.

Conversely if actual same-bank AP packing is superpoly cold this expected linear repair cost is superpoly-small, uniformly over such adaptive deletions and any allowed choice of d_i(T) on OTHER physical labels (their choices do affect cost but not output cap). No fixed baseline-dual independence assumption is needed.

## 3. From linear repair to genuine log-price feasibility with controlled bill

For an optimal capped linear repair l, the mixed trial
    a_i=(1-rho)(w_i-l_i)+rho w_i/2,       0<rho<1,
is strictly positive and genuinely feasible on G_T. It is <=w_i. The actual log loss at i, with t_i=l_i/w_i∈[0,1], is
    -ln(a_i/w_i)=-ln((1-rho)(1-t_i)+rho/2).
As a convex function of t_i it is at most its secant between 0 and 1, hence
    **sum_i d_i ln(w_i/a_i)
        <= W_T[-ln(1-rho/2)] + R_T ln((2-rho)/rho),**    (296.15)
where W_T=sum_i d_i. Thus if d_T uses ordinary weights off T and inverse weights on T, E W_T<=1 (exact 1 when d_i=m_i for non-Y and d_y=m_y/q_y on T, omit weights on Y outside T or take them ordinary then E W_T<=2). Choosing rho=p^-E gives negligible expected true log repair bill at any desired polynomial precision in the cold AP regime. The new upper price vector has all old signs feasible in consumed rank after the actual cross deletions; the OTHER rank's old price remains feasible because compatible packets in that opposite rank can only be removed by those changes.

This is direct rank-cost control of a potentially very concentrated edit family, no assumption of small raw native area. It is not a claim that the edited graph is allowed or its new score positive. For red deletion, actual chosen red degree cannot increase on same prior; comparison with compensated priors still pays exact D(d||m), active field and actual radius. For blue deletion analogous orientation must be checked. If one uses a family of REAL admissible edits and can force a polynomial opposite-rank gain or radius decrease exceeding all measured reference/deletion costs, (296.15) supplies the remaining consumed rank repair at negligible price OR (296.14) already yields the desired original AP law. That is a new strict original-score interface.

## 4. Gap

Tiny masked deletions may create only tiny opposite-rank/radius gains; no proof that an arbitrary weak prescribed sign law forces useful allowed edits. Nor does negligible expected masked linear repair imply that deleting ALL cross conflicts is harmless: a full-deletion new packet may need many payer labels simultaneously and not survive any given sparse mask. Actual local H witnesses of forbidden edits need a genuine paid removal argument. We have eliminated the troublesome upper-bound dual terms and price collapse in the extraction, not solved the global forcing step. No induced H is asserted from edited signs, no NRW/EH closure or simulated agents.
