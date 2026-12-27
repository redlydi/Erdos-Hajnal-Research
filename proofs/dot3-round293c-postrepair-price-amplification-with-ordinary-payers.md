# R293c — Pay rare-payer amplification by actual postrepair price collapse, not expensive inverse objectives

**PROVED, PARTIAL.** R292e's limitation concerns inverse-probability payer objective weights. There is a genuinely different allowed route: use much cheaper ordinary (or interpolated) actual payer objective weights and compensate the root sampling through the **measured repaired price ratio**. The compensation is paid once on each actual homogeneous packet by old feasible exterior rank. No age calibration or multiplicity of other payer labels is silently assumed.

## 1. General capped repair with arbitrary positive payer objective

Use R293's true G, X,Y, old w, arbitrary edits inside X only, actual recolouring ratio R(C), active d_x, independent physical payer mask T with q_y. Now use any positive objective coefficients e_y on retained payers (in particular e_y=m_y, NOT m_y/q_y). All other constraints are exactly R293: exterior prices only unchanged/decreased, freeze outside X union T, optimize active and retained payer log prices. The actual optimizer and KKT satisfy
    sum_{C contains x} lambda_C=d_x/a_x (active x),
    sum_{C contains y} lambda_C=e_y/a_y (strictly decreased y).
For repaired y define its paid root weight
    **b_T(y)=min(m_y/q_y, e_y w_y/a_y),**                 (293.11)
zero otherwise. The selected root measure can exceed the objective weight e_y, unlike R292b. This is safe because the actual repaired price a_y is small, not because a free inverse-probability normalization is allowed.

Draw y with mass b_T(y), choose a true tight C containing it by lambda_C a_y/e_y, choose one actual x with a_x>w_x/R(C) guaranteed by R293 (293.2), retain at probability 1/R(C). The marginal packet charge before this last retention is
    lambda_C sum_{y in C repaired} b_T(y) a_y/e_y
        <= lambda_C sum_{y in C intersect Y} w_y <= lambda_C.
The last inequality is the old rank feasibility of the **actual exterior piece** of the edited packet. This pays arbitrarily many overlapping payer labels simultaneously on precisely that packet. In particular no need to divide by an upper bound on the number of repaired roles, or to compute a new optimizer on a changed old measure.

Exactly the same source calculation as R293 now gives per-mask source cap d_x/w_x. Average actual masks:
    **Q(x,y)<=(d_x/w_x)q_y, Q_X(x)<=d_x/w_x, Q_Y(y)<=m_y.** (293.12)
The exact positive mass is
    **|Q|=E_T sum_{y strictly repaired}
             min(m_y/q_y,e_y w_y/a_y) E[1/R(C)|y,T].**    (293.13)
Every arc is the original required sign on the exact X,Y, not a path or edited cross arc. R293d-style source-subsidized tariff (292.9) gives full pair AP and old faces. The cost of the new method is fully exposed in the measurable capped price-ratio factor, not a silent assumption of nearfull root supply.

## 2. Interpolation and an ordinary-objective extreme-shrink gate

Write e_y=theta_y m_y/q_y with any theta_y>0. The contribution at retained repaired y relative to full compensated mass m_y/q_y is
    min(1, theta_y w_y/a_y) E[1/R(C)|y,T].
For fixed bounded r>=R(C) this yields mass at least 1/r times
    E_T sum_{repaired y} (m_y/q_y) min(1,theta_y w_y/a_y).

In particular for the ORDINARY objective e_y=m_y (theta_y=q_y), if conditional on y retained the probability its actual optimal price is a_y <= D q_y w_y is >=rho_y, with D>=1 fixed or polynomial, then
    **|Q| >= (rD)^-1 sum_{y in Y} m_y rho_y.**            (293.14)
Therefore the actual very-small-price event on the specified payer bank suffices for full atom-power width with the same original physical arcs, even though no inverse-probability payer penalties were used. This is a different measurable gate from the one ruled out using R292e's inverse-objective baseline certificate. It is not asserted that extreme price collapse is necessary for width by other mechanisms.

For arbitrary e_y, the exact interpolation offers an optimization tradeoff: lowering theta makes repair cheaper but requires a correspondingly smaller postrepair ratio for significant compensated mass. At theta=1 this recovers R293/R292b. At q_y=1 ordinary objectives any actual repaired root supplies ordinary mass, but the pair cap is generally too weak; the AP tariff must still be verified.

## 3. Simultaneous all-face fan with arbitrary payer objectives

Apply section 1 independently in each of the h distinct real source banks of R293b, with SAME payer mask T and possibly different e_{i,y}, prices, actual compatible-packet edits. Keep the same root denominator m_y/q_y in the conditional products of actual *subprobability* kernels: by (293.11) their y marginal never exceeds it. Thus (293.7)-(293.9) remain exactly valid, with no e_i transferred across programs. The actual success factors are now
    f_i(T,y)=1_{strict repair} min(1,e_{i,y}q_y w^i_y/(m_y a^i_y))
                                  E[1/R_i(C)|y,T].
The total true joint mass is E sum_{y in T} m_y/q_y prod_i f_i. In particular common extreme price collapse on a polynomial root stock (probability verified for SAME mask by union bound or genuine joint condition) suffices for all-face AP around a common real center. Separate unconditional price loss estimates are not such a condition.

## 4. Gap and audit

The new gate still requires an affirmative forcing argument from full positive least-support R35: even ordinary masked objective repairs can be absent, or be moderate rather than collapsed. A positive logarithmic repair cost alone does not force the price ratio a_y/w_y <= q_y; in the hard age regime that is a much stronger, exponentially small ratio. Conversely the full optimizer's old price floor applies to w_y, not to the comparison a_y, so it cannot be used to forbid such shrink by silently transferring the old singleton constraint to edited trial prices. The edited graph may not be H-free; if an original-score comparison is attempted, actual allowedness plus all radius costs remain necessary. We have proved the width extraction, not its forcing. General NRW OPEN. No Lean/new agents.
