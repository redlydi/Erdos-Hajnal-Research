# R293g — Original-score refund dichotomy for adaptive legal trials: restore the true payer or extract full AP

**PROVED, PARTIAL.** Connects R293f's adaptive physical cut-influence estimate directly to the full original R35 objective, using an actual H-free comparison and its exact radius/reference score slack. Unlike a naked conditional edge law, this makes every compensated restoration refund pay either an old score bill or a true same-cut AP law. It does not prove that the necessary family of nearly saturated legal comparisons exists for arbitrary fixed H.

## 1. Exact original score bound on the actual edited proper support

Use full positive least-support original R35 with original probability m, weights u,v, eta>0, p, s,xi, and old active field theta (pi_i=p m_i theta_i). Fix disjoint actual banks X,Y; requested sign corresponds to w=u (blue) or w=v (red). Let T be a random actual subset of Y with specified inclusion probabilities q_y in (0,1]. For each realization one may choose an actual label subset U_T of original V, and actual comparison graph G'_T on precisely U_T, editing signs ONLY inside X∩U_T. Require G'_T is genuinely H-free (or otherwise in the actual original allowed comparison class); no need it be a fixed graph independent of the mask. If it is proper fewer-vertex support, original minimality gives score <=0; if same order full global maximum gives score <=eta. All retained labels carry old original u,v and m as the reference; new trial prices may differ.

Let d_i(T)>0 be finite weights on U_T, W_T=sum d_i, rho_T=d/W_T. These may be arbitrary measured priors, including inverse-probability weights on actual sampled payers; no inheritance of original optimization is asserted. Require a common deterministic source cap d_x(T)<=d_x^max on X. Let y'_T denote ACTUAL optimized radius of G'_T under rho_T. For any positive rank-feasible trial (a,b) on G'_T, the actual original Euler and proper comparison give
    L_T := sum_{i in U_T} d_i ln(a_i b_i/(u_i v_i))
       <= B_T := W_T[s D(rho_T||m)+xi ln(p y'_T)
                       +xi(1-p E_{rho_T}theta)-eta 1_{proper}].   (293.24)
Here old field theta remains on the original labels. Derivation: substitute s ln(1/m_i)+ln(u_i v_i)=eta−xi ln p+xi(p theta_i−1) into the new score and use score<=0 proper or <=eta full. Every radius term belongs to that actual edited graph and actual reference prior, not to an independently selected subcarrier. Any purported edit violating the original comparison because H appears must not be used in (293.24).

Define actual nonnegative comparison slack S_T=B_T−L_T. For the requested rank w, assume the trial's exterior prices (outside X) are <=old w, and all comparison compatible packets have original measured weighted recolouring ratio <=r on X as in R293. The other rank obeys its own true feasibility, but may be arbitrary; no transfer between the two or independence is needed.

## 2. Restore true previously decreased payer prices, paid by actual gain or AP

For each retained y in T∩U_T let t_y be its actual current requested-rank price in (a,b). Choose restoration increments
    0<=delta_y<=min(w_y-t_y, m_y/(q_y D_y^max)),
    D_y^max=sum_{x in X: xy true required sign} d_x^max/w_x.
Zero if missing/unmodified. If D_y^max=0 second bound infinite, harmless. Increase only those exterior prices from t_y to t_y+delta_y, then reoptimize source prices on X∩U_T for this same rank with objective d_x(T). All other exterior prices and the other rank trial stay fixed. These positive feasible source optimizers exist by R293's old-rank recolouring feasibility. The edited graph itself stays EXACTLY the same allowed G'_T, hence y'_T, reference d and B_T stay exactly the same.

Define the ACTUAL payer refund
    R_T=sum_{y in T∩U_T} d_y(T) ln(1+delta_y/t_y).
Let F_T(low),F_T(high) be the actual source optimal log objectives before and after restoring payer prices, with all other requested-rank exterior prices unchanged. Set C_T=F_T(low)−F_T(high)>=0. The trial's initial active prices are merely feasible, so its original L_T increases by at least R_T−C_T on restoration and reoptimization. Since BOTH trials are on the same allowed comparison, (293.24) implies
    **C_T >= [R_T-S_T]_+.**                             (293.25)

Now apply R293f starting from restored prices (high) and decreasing by the same delta (low). It gives a true expected AP law on ORIGINAL specified X,Y, each face explicit:
    Q_X(x)<=d_x^max/w_x; Q_Y(y)<=m_y;
    Q(x,y)<=(d_x^max/w_x)q_y,
    **|Q| >= (1/r) E_T [R_T-S_T]_+.**                    (293.26)
R293f works on U_T without price inheritance: old range/rank constraints hold on every actual induced exterior, and source/target marginals use the same common original cap. Bank subsets must still belong to ORIGINAL X,Y, and only untouched original cross signs enter. If comparison is claimed with a verified actual refund provoking payoff above original bound, either (293.26) supplies polynomial full AP or there is a genuine strict old-score violation (invalid optimizer hypothesis); one cannot keep the refund and simultaneously assert zero source response on a cold cut.

For q_y<=L min_X(m_x^(1-Bs) w_x/d_x^max) m_y^(1-Bs) with d_x^max<=D m_x, this is literal original full AP (all proper and full caps) with coefficients polynomial when L,D,K^-1,r polynomial. If cut's physical cap-packing optimum U_AP is superpoly small then **every such family of true allowed comparisons satisfies E[R_T-S_T]_+<=r U_AP**, even mask-dependent choices of U, edit, source trial, priors and restorable prices. This is a joint physical cut/score restriction, not a local optimization gap.

## 3. Why this is useful and what is not automatic

Unlike R292's strict-payer activation, the criterion measures actual logarithmic refund minus actual proper-score slack. A very old atom can have a large log-price refund even from a small permitted absolute price increase; (293.26) accounts for it without replacing the log cost by a linear one. Conversely rounding or thinning a true legal edited trial may create large S_T, or its target prior may be rare-mask-insensitive; these must be calculated. Choosing inverse-probability target d_y may improve expectation but also changes D(rho||m), active-field and radius terms in (293.24). The theorem refuses to cancel them without proof. It can apply to a comparison whose graph is a true proper induced original graph (no edit), or a verified H-free edit confined to the source stock; does NOT assert arbitrary joins/other edits allowed.

The first open implication remains fixed H + full original positive R35 + weak law on prescribed banks => a family of actual admissible comparisons with polynomial excess restoration refund, or some different genuine original-score/direct AP argument. A mask alone or existence of expensive *unallowed* graph repairs does not supply such a family. No full NRW/EH closure or simulated independent audit.
