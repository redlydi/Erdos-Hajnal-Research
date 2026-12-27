# R292g — Robust blocker-hypergraph LP, not merely individual mandatory payers

**PROVED, PARTIAL.** Generalizes R292f to arbitrary families of overlapping exterior maximizing blockers. Gives an explicit mask-by-mask lower bound on compensated payer mass without assuming any one mandatory donor. It preserves literal source bank, literal target bank and original old prices, and states exactly the remaining fixed-H forcing problem.

## 1. Robust certificate after an unknown genuine repair

Use the actual compatible-set-removing edit inside X of R292f, so any compatible packet contains at most one x. Keep its actual baseline prices c_x and real exterior maximizer family B_x, and all input mask weights e_y=m_y/q_y. For an actual mask T subset Y and any P subset T, put
    X_0(P) = {x in X: there exists J in B_x with J disjoint from P},
    B_x(P) = {J in B_x: J disjoint from P} (x in X_0(P)).
These depend solely on original signs, baseline ranks and the proposed actual decreased-label set P. Define the real finite blocker allocation LP, with variables t_{x,J}>=0:
    sum_{J in B_x(P)} t_{x,J} = d_x/c_x       for x in X_0(P);
    sum_{x,J: y in J} w_y t_{x,J} <= e_y      for y in T minus P.
No constraints for other vertices are needed for this necessary test. An empty X_0 is allowed. All J are original packets and all incidences literal. Let
    chi(T) = min { sum_{y in P} e_y : P subset T and this LP feasible }.
Well-defined because P=T removes all payer constraints. It need not be computationally efficient; the object is finite and exact.

**Theorem.** For the true R292b masked optimum with decreased label set P_T,
    **sum_{y in P_T} e_y >= chi(T).**                      (292.16)
Hence the construction of R292b with AP-tariff q_y of R292d supplies a genuine required-sign law between the identical banks of mass
    **|Q| >= E_T chi(T).**                                 (292.17)
Its explicit full and marginal AP caps are unchanged. In particular to force polynomial full AP it suffices to prove that these original maximizing-blocker hypergraphs have mean robust deletion cost polynomially large under one admitted source tilt and physical mask tariff. The LP accounts for cyclic/many-way demands on surviving actual payer labels; it does not replace them by pairwise marginals.

Proof. Fix the true masked optimum and P=P_T. For x in X_0(P), a baseline maximum blocker J avoiding P has all exterior prices unchanged, so a_x<=c_x. Since exterior prices can only decrease and no two active labels can share a compatible packet, increasing a_x up to c_x is always feasible. Its positive objective gives a_x=c_x. Any actual packet C tight in the masked optimum and containing x therefore has exterior (new and old) weight exactly r_x (new <= old <= r_x); it uses no decreased exterior label. Thus it is {x} union J for J in B_x(P). Assign t_{x,J} the actual multiplier lambda_C. Active KKT gives exactly the demanded sum d_x/c_x. For y in T minus P its cap KKT bounds w_y times total packet multiplier at y by e_y; removing packets associated with x outside X_0 can only reduce the bill. Since no packet contains two active labels, no constraint multiplier is charged twice in the sum for a single y. This is a genuine feasible allocation. By definition chi(T)<=sum_P e_y. Average and use R292b's exact output mass (292.4). QED.

## 2. Dual obstruction test, and how it subsumes many-role mandatory scarcity

The blocker LP for P is feasible iff for every nonnegative tariff h_y on T minus P,
    **sum_{x in X_0(P)} (d_x/c_x)
         min_{J in B_x(P)} sum_{y in J intersect (T minus P)} w_y h_y
       <= sum_{y in T minus P} e_y h_y.**                 (292.18)
Indeed the set of demand vectors is a Minkowski sum, over x, of scaled convex hulls of finite nonnegative actual incidence vectors. The feasible region asks whether this compact convex set intersects the downward box [0,e]. Strong separation of the two, if disjoint, uses a nonnegative vector h: equivalently separate its upward closure from e, whose separating vector must be nonnegative. Minimizing the linear functional on each hull chooses one actual blocker. Conversely, any feasible allocation proves every inequality. Thus (292.18) is a real multi-payer dual, not separate rowwise mincuts. For P empty this reduces to the exact baseline no-activation characterization (292.6); for nonempty P only the NECESSARY condition is proved, since prices of x outside X_0 may increase. We have not treated the relaxation as an exact optimum for general P.

A single y with all relevant maximizing blockers containing it is the simplest special case. More generally, to lower bound chi(T) one must certify a violating tariff for EVERY proposed P of small compensated mass; merely a positive total demand on T (possibly spread over different blocker choices) proves neither (292.16)'s quantitative bound nor any fixed-bank placement. This provides a single concrete robust higher-order LP target for R35. R292c–e upper bounds show the uniform mask-cap approach cannot force this cost at comparable ages under its announced tariff, even optimizing arbitrary active weights.

## 3. Numerical sanity audit of this round's analytic results

No new research agents were launched on this scheduled continuation; the previously requested six real agents already completed R282. No Lean. Independent finite arithmetic checks (JS, no Codex/paid solver): generated 2,500 actual disjoint-star bipartite compatible-cut instances with 1–5 literal payer labels and independently varying active/payer old feasible prices, masses, source weights and retention probabilities. Their masked price optimum is explicit: for payer y with total assigned active objective S_y, a_y=min(w_y,e_y/(e_y+S_y)); active labels take 1-a_y, giving the exact KKT repair iff w_y S_y/(1-w_y)>e_y. Tested 6,687 positive output pair caps, 2,500 baseline/activation budget cases, 2,768 actual positive repair scenarios: zero violations, max positive cap residual 0. Separately 700 real fixtures with X stable and every active label adjacent to all labels of a genuine Y clique, 2–6 payer labels, exhaustively averaged all input masks; solved their scalar exact optimum by bisection. Checked 1,856 mandatory-surplus conditional forcing instances against (292.14); zero violations (tolerance 1e-9). These are synthetic feasible-rank tests, NOT examples of a positive full least-support R35 optimizer or verification of the unsettled implication.

The analytic KKT, normal cone, mask averaging, convex separation and original-feasibility arguments establish the stated general finite results. A true compatible set in G' here is original-compatible because the X edit only removes compatible sets, so all physical output X–Y signs are exact. No graph edit is counted as original H, and no full optimizer is transferred. A payer path is not a direct arc, whereas (292.3) actually selects one original endpoint of each bank from a genuine compatible packet.

## 4. Status

The first open implication remains: actual fixed-H absence + full positive global least-support R35 + weak required-sign law on a fixed cut => polynomial genuine full AP law on that same cut, or strict original-score gain. The robust blocker LP gives a new exact sufficient lower bound in an eligible unequal-age regime; neither H-freeness nor the weak sign law has been proved to force (292.17) there. No universal narrow-role width closure, no Strict Overlap or Cyclic Consistency closure, no full EH proof.
