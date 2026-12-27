# R293d — Force deep postrepair price collapse from robust near-irreplaceable actual blockers

**PROVED, PARTIAL.** Provides an affirmative forcing theorem for R293c's new ordinary-objective gate. The source bank and target payer bank are exact old physical labels, and the competing blocker maximum excludes the SAME physical y. The missing general step is to force this near-irreplaceability surplus from full positive R35 and a given weak sign law.

## 1. Quantitative exterior blocker deficit

Use R292f's compatible-set-removing edit making X mutually incompatible for the requested compatible sign w. Thus a compatible packet has at most one x in X. For x in X let r_x=max old rank of actual compatible exterior packets through x, c_x=1-r_x>=w_x>0, and choose one original maximizing exterior packet J_x (not containing x). For y in Y define r_x^{(-y)} as the same maximum with exterior y excluded, and

    Delta_x(y)=r_x-r_x^{(-y)} in [0,w_y].

The upper bound follows by deleting y from an actual maximizing packet; the lower is inclusion monotonicity. A positive deficit forces y to belong to EVERY actual maximizing blocker, including J_x. The relevant stronger demand will be nearly the full old price w_y, not simply positive.

Independently retain actual payer mask T with given q_y. Optimize as R293c with arbitrary positive payer weights e_y on retained labels, active d_x, old exterior frozen or payer prices only decreased. For each y choose a desired upper price threshold 0<t_y<w_y. Define the actual pressure

    **H_y(t_y)=t_y sum_{x: Delta_x(y)>w_y-t_y}
                     d_x/(c_x+w_y-t_y).**               (293.15)

Define eps=max_x sum_{z in J_x intersect Y} q_z, bounded by max z in Y q_z/w_z using old rank feasibility of J_x. Let Y_*={y:H_y(t_y)>=(1+delta)e_y} for fixed delta>0. Then

    **Pr(a_y<t_y | y retained) >=
            [1-(1+delta)eps/delta]_+  for y in Y_*.**     (293.16)

This is a deep shrink test, not just strict decrease. It is valid uniformly in all actual atom ages and without replacing a_y by the old price.

## 2. Proof by actual clean blocker and exact KKT demand

Fix y in Y_* conditional on its inclusion in T. For relevant x with Delta_x(y)>w_y-t_y>0, call x clean when the chosen real J_x contains no OTHER retained payer label. Its conditional probability of being unclean is <=eps. In the sum (293.15) unclean pressure thus has expected value <=eps H_y(t_y). By Markov, except with probability at most eps(1+delta)/delta, clean pressure >H_y(t_y)/(1+delta)>=e_y.

On such a mask suppose the actual optimizing a_y>=t_y. Each clean x has its actual maximizing blocker J_x (containing y) unchanged except the single reduction of y. Hence
    a_x <= c_x + w_y-a_y <= c_x+w_y-t_y.
Since active prices are uncoupled when at most one x in a compatible packet, the positive active objective makes a_x equal the actual maximal feasible residual at x. Any actual tight compatible packet containing this x MUST contain y: otherwise its old exterior part has rank <=r_x^{(-y)}<r_x-(w_y-t_y)<=r_x-(w_y-a_y), while the surviving J_x has new exterior rank exactly r_x-(w_y-a_y). It cannot be maximizing at x. This is a true blocker comparison, not inference from pair marginals.

Thus every tight multiplier packet through a clean x contains the SAME y. Distinct clean x's cannot share a packet multiplier. Active KKT equality and cap/strict payer stationarity imply
    e_y >= a_y sum_{C:y in C}lambda_C
        >= a_y sum_{clean x} d_x/a_x
        >= t_y sum_{clean x} d_x/(c_x+w_y-t_y)
        > e_y,
contradiction. The inequality for payer KKT holds whether a_y is capped at w_y or strictly below it. This proves (293.16) using only independence of the *input* masks, not independence of repairs or actual source choices.

## 3. Full-AP corollary with ordinary payer cost

In particular take e_y=m_y and t_y=min(w_y/2, q_y w_y D0), D0>=1. If all relevant H_y(t_y)>=(1+delta)m_y, eps<=delta/(2(1+delta)) and m(Y_*)>=p^-C, then with probability at least 1/2 conditional on retention each y in Y_* shrinks below t_y<=D0 q_y w_y. Section 2 of R293c, with R(C)=1 (source edit only removes compatible packets), supplies on the SAME exact X,Y a genuine required-sign law of mass >=m(Y_*)/(2D0), all original AP faces if the source-subsidized AP tariff is verified. For d_x<=D m_x, D,D0,L polynomial, this is a real polynomial gate. No inverse-probability payer objective is needed and the KKT selection does not require active price rank above a fixed threshold.

The same proof works with arbitrary payer weight and t_y chosen so e_y w_y q_y/(m_y t_y)>=a fixed positive polynomial factor. For multiple actual arms and common T, apply (293.16) at each arm's threshold and use a union bound conditional on the SAME retained physical y; then R293b/c's all-face fan law applies with those shrink success factors. One-way near-irreplaceability suffices; no second packet family rooted independently at a different y.

## 4. Explicit numeric meaning

When q_y small and t_y=D0 q_y w_y, the eligible source x must have Delta_x(y) within D0 q_y w_y of the entire old price w_y. The pressure condition, even if every eligible source has c_x negligible, demands weighted source mass comparable to m_y/q_y; indeed H_y(t_y)<=(t_y/(w_y-t_y)) sum_eligible d_x. Thus merely a weak compatible law or a positive mandatory gap does NOT yield the extreme shrink assumption. Exact threshold may be much stronger than the mandatory activation condition of R292f, which only forces a_y<w_y. This explicitly identifies the new obstruction rather than hiding it in a denominator.

For a singleton payer mask T={y}, the proof needs no exceptional cleanup (eps term set zero), and the independent active optimum is exact:
    a_x(t)=1-max(r_x^{(-y)}, max rank of exterior blockers containing y -(w_y-t))
with the second maximum omitted if there is no compatible blocker containing y. The pressure is just the left-sided log objective derivative at the chosen threshold, ignoring possible equality ties safely by strict Delta. The cube argument above makes it robust to arbitrary retained other payers.

Full original positive R35 has not been shown to force a polynomial ordinary mass of such near-irreplaceable payers on a given weak required-sign cut; no fixed-H edit allowedness or direct general EH asserted. NRW OPEN. No Lean/new agents.
