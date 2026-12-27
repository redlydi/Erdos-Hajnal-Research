# R292f — A true robust forcing theorem for inverse payer masks using actual mandatory exterior blockers

**PROVED, PARTIAL.** This attacks the activation hypothesis of R292b instead of adding it as a bare assumption. On actual prescribed banks the LP must activate each sufficiently over-demanded *mandatory* payer with high conditional probability, even when other payer vertices appear in the same actual blocker packets. The activation gives a full-AP law via R292b/d. Mandatory blockers have not been forced from general H-freeness or the weak law alone.

## 1. Literal compatible-set-removing edit with independent active prices

Use true original G, old w, banks X,Y, active weights d_x, inverse mask probabilities q_y. As a price comparison, make X pairwise w-INcompatible inside G' (join X if w=stable, delete all X-edges if w=clique), retaining all other original signs. This removes old compatible sets only. It is not asserted that G' itself is H-free; for the AP extraction only true original X–Y signs and old feasibility are needed. Every compatible packet of G' contains at most one active x. Thus the active prices optimize independently once all outside prices are fixed.

For each x in X set
    r_x=max{ w(J): J subset V minus X actual compatible, and J union {x} compatible },
    c_x=1-r_x >= w_x >0.
The empty packet is allowed. At the baseline X-only price optimum a_x^0=c_x, because the objective is strictly increasing in each active price and the constraints involving x are exactly these bounds. Let B_x be the finite nonempty family of actual compatible exterior packets attaining r_x. Let
    Y_x^* = Y intersect (intersection of ALL J in B_x).
These are the true mandatory physical payer labels for this one x among maximal exterior blockers, not all compatible neighbors. Equivalently y in Y_x^* iff deleting y strictly lowers the maximum r_x. Choose one actual J_x in B_x for each x before sampling. In particular J_x contains every member of Y_x^*. Define the exact aggregate demand on each y
    D_y^* = w_y sum_{x: y in Y_x^*} d_x/c_x.
The sum uses x labels, not virtual requests. A given x may require multiple y, but the proof below never uses a packet weight twice at ONE y, and the final extracted sublaw pays total actual packet incidence across all y at once.

## 2. Robust forced activation

Independently retain payer y with probability q_y as in R292b; optimize active prices and decrease-only prices on the retained true payer stock T. Define measured blocker-hit parameter
    eps = max_x sum_{z in J_x intersect Y} q_z
          <= max_{z in Y} q_z/w_z.
The last inequality uses actual old rank w(J_x)<=1 (empty sums zero). For any delta>0, put
    Y_good = {y in Y: D_y^* >= (1+delta)m_y/q_y }.
Then
    **Pr(y is strictly repaired | y retained) >=
       [1-(1+delta) eps/delta]_+  for y in Y_good.**     (292.14)
Consequently
    **E_T sum_{y strictly repaired} m_y/q_y
       >= [1-(1+delta) eps/delta]_+ m(Y_good).**          (292.15)
Nothing is assumed about the actual signs between other distinct active roles.

Proof. Fix y in Y_good and condition on y retained. Call an active x with y in Y_x^* clean if T contains no other actual label of J_x intersect Y. By the actual independent input masks, its chance to be unclean is at most eps, not depending on event of repair. Let unclean demand be w_y times the sum d_x/c_x over unclean assigned x. Its conditional expectation <=eps D_y^*. By Markov, except with probability at most eps(1+delta)/delta, this demand is strictly less than delta D_y^*/(1+delta), so clean demand > D_y^*/(1+delta) >= m_y/q_y.

On such a mask suppose y were NOT decreased at its actual optimum. For every clean assigned x, the packet J_x retains all its EXACT old exterior prices (y unchanged and all its other Y labels unretained), giving a_x<=c_x. All exterior prices elsewhere can only decrease, and since no two active labels can share a compatible packet, increasing a_x up to c_x is always feasible. Its positive log objective implies a_x=c_x. Any tight genuine constraint containing x must then have old exterior rank at least r_x and by definition at most r_x. It is therefore one of the ORIGINAL physical maximizers B_x; in particular it contains the SAME mandatory y. (It also uses no strictly decreased exterior label, though that is not needed.) Active KKT equality yields total multiplier d_x/c_x on those packets. Distinct clean x's cannot count the same multiplier because every such compatible packet contains at most one active label. Thus w_y times the total multiplier on packets containing y is at least the clean demand > m_y/q_y. But if y retained and unchanged its upper-cap KKT requires that demand be <=m_y/q_y. Contradiction. This proves (292.14); multiply by m_y and sum exact conditional probabilities to prove (292.15). All optimizers may vary with T, and no independence of their multipliers was invoked.

If for each relevant x a blocker in B_x contains y but no other Y label, then it is clean deterministically conditional on y retained; if all blockers include y the same proof gives certain repair on that y under the surplus inequality. The quantitative result above is stronger, needing only small total input retention on one true blocker.

## 3. Age-adaptive actual full AP corollary

Use the improved physically certified q_y of (292.9): let C_X=min_X m_x^(1-Bs)w_x/d_x and q_y=min(1,L C_X m_y^(1-Bs)). Keep the same real mandatory lists. Then R292b yields a genuine required-sign pair sublaw on EXACT X,Y, full cap L(m_x m_y)^(1-Bs), actual target unary <=m_y, and source unary <=d_x/w_x. Its mass is bounded below by the right side of (292.15). If d_x<=D m_x (D polynomial), eps<=delta/(2(1+delta)) and m(Y_good)>=p^-C, this is a genuine polynomial full-AP law with all old face caps, no age ratio constraint besides the measured numeric inequalities. In the equal-grade eligible window of R292d the bound eps<=max q_y/w_y can be superpolynomially small if q_y is still a genuine rare atom power. Thus the selection of one real exterior blocker per active x does not require exclusive matching or common ages.

This proof does NOT use the fact that the source edit is H-free: extraction counts only original X–Y signs. If one also wants a strict global optimizer contradiction from the edited score, allowedness must separately be proved. R292c/e limit this mechanism quantitatively in the comparable-age regime; (292.15) does not contradict those upper bounds (it rules out a broad actual mandatory surplus there under the same AP tariff).

## 4. Remaining implication and audit

Relative to R125, which excludes *bilateral* compulsory near-packet blocks by original tangent variation, this is an explicit width extraction from a ONE-WAY mandatory exterior-maximizer surplus. The maximizers here are through one physical x after excluding ALL X from the exterior, not global original saturated packets; conflation would be incorrect. Distinct source labels do not reuse compatible packet multipliers because the comparison removed their mutual compatibility. The original source price floor c_x>=w_x pays the KKT selection; all target repair budgets are compensated through actual masks.

First open implication: full positive original R35 with arbitrary fixed H and a weak required-sign law must force a broad one-way mandatory surplus as above (or another actual paid law/strict score). An original required-sign edge need not be contained in any maximizing exterior blocker through x, much less all; no such forcing follows from the weak law. So the theorem closes the activation gate for the measured mandatory subcase ONLY, not all-age NRW or general EH. This is an analytical proof, no Lean or newly simulated agents.
