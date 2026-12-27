# R293e — All interpolated payer objectives: exact nonlinear repair budget and an optimized comparable-age obstruction

**PROVED, PARTIAL.** Audits R293c/d's new cheaper-payer route. The negative result is much stronger than the R292e inverse-objective limitation: even an arbitrary heterogeneous mixture of ordinary and inverse payer objectives, arbitrary source objective weights and any fixed bounded-recolouring source edit cannot force a polynomial law via the **uniform KKT/retention certificate** at comparable ancient ages. A genuinely mask-dependent active edit or sharper physical projection bound is not covered.

## 1. Exact nonlinear budget against one baseline active dual

Use R293c's actual capped repair program, arbitrary positive e_y on retained labels T, fixed edit inside X with actual recolouring R(C)<=r, source d_x>0. All edits, objective weights and probabilities are fixed before sampling. Let a^0 be the baseline optimum on X with all exterior prices at old w, and lambda^0 its actual tight-packet multipliers omitting packets without active labels. Define D_y^0=w_y sum_{C:y in C}lambda_C^0. Write P actual strictly decreased payer stock, ell_y=1-a_y/w_y (zero for unchanged), z_x=a_x/a_x^0. At any actual masked optimum,

    **sum_{y in T} e_y (w_y/a_y - 1)
      + sum_X d_x (z_x+1/z_x-2)
       <= sum_{y in T} D_y^0 ell_y.**                    (293.17)

Proof: old baseline vector (a^0,w outside) is feasible for every masked program. Directional first-order optimality at the new positive optimum gives
    sum_X d_x(1/z_x-1)+sum_{T}e_y(w_y/a_y-1)<=0.
Separately for each actual baseline saturated packet, feasibility at the new vector bounds its active price increase by the actual exterior decrease. Multiply by lambda_C^0 and sum, using active baseline stationarity:
    sum_X d_x(z_x-1)<=sum_{T}D_y^0 ell_y.
Add. No derivative of the multivariate optimum, no independence of actual repair events, and no price transfer. The nonnegative source term is an exact curvature charge, not just a logarithmic gain estimate.

Let W_* = min_X w_x, d_X=sum_X d_x, and L_*=r d_X/W_*. Comparing baseline active optimum with feasible w/r as in R293 bounds sum lambda_C^0 <= L_*. Since every exterior packet is old compatible, sum_Y D_y^0<=L_*.

If the actual root extraction uses b_T(y)=min(m_y/q_y,e_y w_y/a_y) on strictly repaired labels (R293c), then the total paid root mass on ANY subset Y_0 is at most sum_{y in T∩Y_0} e_y + sum_{T}D_y^0 ell_y by (293.17). In expectation it is <=sum_{Y_0}q_y e_y + q_max L_*. Any 1/R(C) retention only reduces this bound. This in particular rules out polynomial *ordinary-objective* deep-collapse amplification when q_max L_* and q_max m(Y) are both p^-omega.

## 2. Arbitrary heterogeneous interpolation: cheap variables do not secretly activate expensive ones

Set theta_y=e_y q_y/m_y (can be arbitrarily large or small), choose threshold theta0>0, split fixed Y into Low={theta_y<=theta0}, High=complement. Let M=m(X), N=m(Y). First condition on the true independently sampled Low mask. Optimize the same source and Low-payer variables, keeping ALL high payer labels frozen. This actual conditional baseline may depend on the Low mask but not the High mask. Its KKT can be chosen to keep only packet multipliers containing an active x. Why: a tight packet with no active x is a genuine old exterior packet; if any variable Low payer is decreased its weight is strictly below old feasible rank 1, so it cannot be tight. For a tight packet with no active label all variable payer labels in it are unchanged at old cap; remove its multiplier and compensate by increasing their nonnegative upper-cap multipliers. Unchanged active stationarity, true complementary slackness preserved. Constraints with no variables discarded.

The feasible comparison (w/r on active X, w elsewhere) against this conditional optimizer gives
    sum_X d_x(w_x/(r a_x^0)-1)
       + sum_{retained Low} e_y(w_y/a_y^0-1)<=0.
The second term nonnegative, so the baseline dual obeys the SAME uniform bound sum lambda_C<=L_* regardless of the Low mask. Its high payer demands sum<=L_* by actual exterior rank feasibility. If the High mask avoids labels whose baseline demand exceeds e_y, extend the KKT with nonnegative high cap multipliers: no high payer repair. The exact R292c bad-retention bound, now CONDITIONAL on each Low mask, gives

    E sum_{high strictly decreased} m_y/q_y
       <= L_* [ max_High(q_y/theta_y)
                   + N max_High(q_y²/(theta_y m_y)) ].

All masks used for high expectation are independent of the conditioned Low mask; no assertion of independence of their OPTIMIZED repairs. Sum with section 1's bound on paid Low mass:
    **|Q| <= theta0 N + q_max L_*
                      + (L_*/theta0)[ q_max
                                  + N max_Y(q_y²/m_y) ].** (293.18)
Also exact source cap |Q|<=sum_X d_x/w_x. This handles arbitrarily heterogeneous positive e_y, including cheap catalysts fixed and sampled independently before expensive payers. No cap on actual log-age or repair ratio entered the argument. If Low labels had been chosen after seeing the high mask, the conditional baseline bound on retention would no longer follow; do not extend it silently.

## 3. Optimize over arbitrary weights/retention on comparable actual grades

Suppose m_x=a throughout X and m_y=b throughout Y; write A_age=ln(1/a), T_age=ln(1/b). Assume the chosen AP cap is certified via the actual uniform bound (d_x/w_x)q_y <= L (ab)^(1-Bs) for ALL x,y, as in R293c. No bound d_x<=D m_x is required for the following method limitation. Let
    q=max q_y,
    S=L M a^(-Bs) b^(1-Bs),
    A0=r K^-1 a^-s S.
Then by the same uniform tariff bound as R292e, |Q|<=S/q, d_X<=S/q and q L_*<=A0. Equation (293.18) yields
    |Q|<=A0+theta0 N+(A0/theta0)(1+N q/b).
Choose theta0=sqrt(A0(1+N q/b)/N), obtaining
    |Q|<=A0+2sqrt(A0 N)+2N sqrt(A0 q/b).
Taking min with S/q and optimizing q (or use elementary min(U/q,V sqrt(q))<= (U V²)^(1/3)) gives the explicit universal bound

    **|Q| <= A0 + 2 sqrt(A0 N) + (4 N² A0 S / b)^(1/3).**  (293.19)

No special source tilt, actual payer price ratio, or choice of common/heterogeneous interpolation coefficients can defeat this upper bound while the active edit is fixed before sampling and its recolouring bounded by r. For r,K^-1,L polynomial in p and actual a,b comparable in log-age by fixed constants, each term is p^-omega at hard superancient atoms: the cube term has age factor a^(-(2B+1)s/3)b^((1-2Bs)/3), the square root term a^(-(B+1)s/2)b^((1-Bs)/2), and A0 itself a^(-(B+1)s)b^(1-Bs). All have a positive fixed atom exponent when s→0 and age ratio fixed. If a and b are not equal within banks, one can retain measured sums and extrema in (293.18); no arbitrary age transfer.

## 4. Corrected next direction

This is a rigorous method obstruction, **NOT** a counterexample to NRW or to the full hard optimizer. It excludes a broad class of masked rank-repair mechanisms at comparable ages, more than R292e: arbitrary cheaper/interpolated payer objectives, simultaneous fixed cheap catalysts, arbitrary source d and a compatible-set-creating edit with polynomial old recolouring ratio. It does not exclude:
- selecting a genuine active edit or catalyst stock **after** seeing the physical mask, with a uniform original source marginal cap;
- sharper actual dual projection geometry than (d_x/w_x)q_y;
- using a different full original score comparison entirely.

In the adaptive case the extraction R293c is still valid per-mask (provided untouched cross signs, uniform old source budget and actual recolouring), whereas the baseline demand's independence of the payer mask is lost. This is the meaningful remaining opportunity. The hard optimization/fixed-H forcing and allowedness of comparisons have not been proved. No NRW/EH closure or simulated independent verification.
