# R292c — Exact payer activation dual and a rigorous all-mask obstruction in the comparable-age regime

**PROVED, PARTIAL.** Audits the actual forcing step of R292b, instead of mistaking the new AP extraction criterion for closure. A rare payer mask is usually invisible to a single baseline dual of moderate mass. We obtain a sharp quantitative restriction and an exact LP certificate for whether a particular mask can activate any payer. This obstruction uses original rank feasibility, not any finite fixture or conjectural independence.

## 1. Baseline dual before sampling

Retain R292b's actual disjoint X,Y, feasible old w, active weights d_x, compatible-packet-removing G', and possible source edit confined inside X. Optimize the SAME active log objective with all exterior prices frozen at old w, obtaining the actual vector a^0 on X. Let Lambda be the nonempty set of nonnegative rank multipliers for this baseline problem, satisfying
    lambda_C>0 only on actual constraints tight at (a^0,w outside X),
    sum_{C contains x} lambda_C=d_x/a_x^0 for every x in X.
We can omit constraints containing no active label. Define L(lambda)=sum_C lambda_C and old payer demand D_y(lambda)=w_y sum_{C contains y} lambda_C. Since C is original compatible and old w feasible,
    sum_{y in Y} D_y(lambda)<=L(lambda).

The exact KKT characterization of R292b's repaired mask is
    **P_T is empty iff there is lambda in Lambda such that
              D_y(lambda)<= m_y/q_y for all y in T.**      (292.6)
If these inequalities hold, use the same baseline vector and multipliers for the masked program, with upper-cap multipliers kappa_y=(m_y/q_y-D_y(lambda))/w_y. These satisfy stationarity and complementarity. Strict concavity on the variables proves this is its unique optimum, hence no strict payer decreases. Conversely, if no payer decreases, the active optimum is exactly a^0, and the masked KKT yields such a baseline lambda. Constraints on frozen vertices alone can be omitted from this converse: they have zero active incidence; dropping their multipliers only lowers payer demands. Thus the obstruction is an actual finite feasibility LP over the baseline dual face, not a rowwise informal statement. All cross signs remain literal.

## 2. Bound on activation for an arbitrary one baseline dual

Fix any lambda in Lambda before sampling. Set Bad={y in Y: D_y(lambda)>m_y/q_y}. If T avoids Bad, (292.6) proves P_T empty. Independently sample each y with probability q_y (or condition on a fixed active experiment that has this distribution). Therefore
    Pr(P_T nonempty)<=sum_{y in Bad} q_y
       <= L(lambda) max_{y in Y} q_y^2/m_y,
    m(Bad)<= L(lambda) max_{y in Y} q_y.
Indeed on Bad, q_y < (q_y^2/m_y)D_y and m_y<q_y D_y; sum the actual old demands. The compensated mass of **all** repaired labels, including good labels if some bad label happens to activate the optimizer, satisfies
    **E_T sum_{y in P_T} m_y/q_y
       <= m(Bad)+m(Y) Pr(T intersects Bad)
       <= L(lambda)[ max q_y + m(Y) max(q_y^2/m_y) ].**    (292.7)
For a bad y charge its entire expected inverse-probability mass m_y. A good y's retention is independent of the event that at least one bad label is retained; charge m_y times that event probability. Neither P_T's dependence on all of T nor any optimization-dependent masks are declared independent. This is an upper bound from a single deterministic baseline dual and independent *input* masks. It holds a fortiori with the best lambda in Lambda (use the infimum of the right side).

For q_y<=L0 m_y^(1-Bs) and 2Bs<1, put M_Y=max_{y in Y}m_y. The right side in (292.7) is at most
    L(lambda) [ L0 M_Y^(1-Bs)+ m(Y) L0^2 M_Y^(1-2Bs) ].
This is superpolynomially small if L(lambda) is polynomial in p at the hard M_Y<=p^-omega(1) scale. A masked activation lower bound of polynomial mass therefore requires a genuinely huge baseline dual burden. Merely making the masks nonempty or showing many separate ordinary rank repair receipts cannot force it.

More generally if conditional on the active experiment the payer retention satisfies Pr(y in T)<=C q_y and Pr(y,z in T)<=C q_y q_z for distinct y,z, instead of independence, union bound on the actual bad event yields the same (292.7) multiplied by C. No product estimate for outputs is inferred.

## 3. Age threshold without assuming a small dual mass

There is a universal bound on the baseline dual mass using the original feasible price w as a legal line-segment competitor for the active optimization. At its optimum a^0, concavity and first-order optimality give
    sum_X d_x(w_x/a_x^0 - 1)<=0.
Every retained dual packet contains at least one active label, so
    L(lambda)<=sum_X d_x/a_x^0
              <= (sum_X d_x)/min_X w_x
              <= K^-1 (sum_X d_x) (min_X m_x)^(-s).
The same bound holds for every baseline dual after omitting frozen-only constraints. Thus if d_x<=D m_x, L0>=1 and q as in R292b,
    **E_T sum_{y in P_T} m_y/q_y
       <= 2 D K^-1 L0^2 m(X)
          (min_X m_x)^(-s) M_Y^(1-2Bs).**                 (292.8)
In the hard regime where D,K^-1,L0 polynomial and all M_Y superpolynomially small, this is p^-omega whenever
    ln(1/min_X m_x) <= C0 ln(1/M_Y)
for any fixed C0 (eventually (2B+C0)s<1/2). Indeed the power is at least M_Y^(1-(2B+C0)s). This defeats the proposed **rare-mask activation route itself** on comparable-age banks, independent of fixed H or how plentiful the weak required-sign pairs are. It is not a counterexample to NRW: other physical laws can have full AP, and the rare-mask route is only one possible extraction mechanism. No argument about mere local price maxima is promoted to a full hard-owner counterexample.

For the actual unchanged graph, uniform active tilt d_x=c m_x leaves the baseline active optimum exactly old w by original fixed-prior optimality. Multipliers c times any original saturated witness law (omit frozen-only packets) give D_y<=c m_y. Thus whenever q_y<=1/c, Bad empty and **no mask activates at all**, regardless of atom age. Nonuniform tilt or actual internal compatible-set-removing edits are essential even to attempt this mechanism. Source weights allowed at AP scale d_x<=D m_x^(1-B0s) likewise cannot overcome the comparable-grade threshold with fixed B0 if X is one actual comparable atom grade: substitute sum d_x<=D m(X)(min_X m_x)^(-B0s) in the preceding formula. No silent polynomial interpretation of an age-dependent cost.

## 4. Consequence for the hard gate

R292b proves activation -> polynomial actual full AP, but (292.8) gives a direct rigorous limitation on trying to force activation by these inverse masks everywhere. In particular a universal forced-activation claim for both comparable-age and ultraancient regimes cannot be justified from original optimality alone by this route. One may still try it when the active bank has labels far older than the payer bank (log age ratio of order 1/s or more), with a truly large measured dual burden and nonuniform or edited activation. The LP (292.6) describes exactly the required simultaneous failure of all baseline duals on a random physical mask. A single high demand from an arbitrarily selected dual does not certify activation.

The first open implication remains original full positive global optimizer + actual weak prescribed sign -> actual polynomial full-AP law or strict original comparison. New narrow target in the asymmetrically ancient regime: force a positive polynomial probability-weighted failure of (292.6) for one genuine rank-compatible-set-removing edit/tilt, with all original costs paid. Need a different mechanism in comparable age. No Lean/new agent audit; analytic proof above. No EH or NRW closure claimed.
