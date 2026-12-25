# R68 checkpoint 08 — arbitrary correlated histories, not product replanting
PARTIAL. Splitter worker, root proof and verification. Builds on CP06 parity classification, Astra d4c0d12 §§5,7 and actual correlated common trim interface. Removes independent-rectangle assumption in exchange for an explicit unavoidable information/rank bill.

## 1. Theorem
Let f be any genuine law on tuples of h>=3 disjoint original actual banks with unaries sigma_i, preserving all old history conditions. As in CP06 split consecutive interface into chosen red literal and its opposite blue. Assume for every actual red-empty physical rectangle A_i x B_{i+1}, its two-role **f** probability is <kappa. This follows for unmarked desired signs from Astra §7 termination under actual common history tests at threshold kappa, because a positive-mass restriction on that pair's memberships would have zero native flow. Assume kappa->0 with h fixed.

If neither red nor blue actual transversal ring exists (no unspecified chord constraints), then
 (a) every strongly connected component of the real red layered directed graph has sigma_i mass <=4h kappa in every role;
 (b) there is one literal common selector C on actual labels, taking K~1/(kappa log^2(1/kappa)) consecutive component bins, with probability 1-o(1) ALL roles have same selector, and each unary bin probability <=1/K+6h kappa. Consequently for every i!=j,
 I_f(X_i;X_j)>=(1-o(1))log(1/kappa),
 and total correlation TC(f)>= (h-1)(1-o(1))log(1/kappa).
 (c) for every edge e, if inherited actual same-owner rank floors R_i^w(T)>=R_i^w(B_i) sigma_i(T)^d hold on each involved bank (as in Astra §5), then
 R^w(B_i union B_{i+1}) >= (1/2-O(h kappa))^d [R_i^w(B_i)+R_{i+1}^w(B_{i+1})],
where w=u for red edge, v for red nonedge. No estimates are transferred between owners. This is real near-addition of original compatible ranks on every cyclic edge, not automatic strict contradiction.

## 2. Proof
Topologically order actual red SCCs, and let P be any prefix union. If a tuple straddles P and its complement then some consecutive directed role pair goes from suffix to prefix, hence falls in an actual red-empty rectangle. Union bound gives f(straddle)<=h kappa. For a single SCC C, condition all roles lie in C. If C is acyclic singleton this event is empty. Otherwise CP06 classification in absence of both rings gives binary lifted token classes on C in each bank, preserved along red arcs and exchanged at wrap. Every tuple with all roles in C must violate one of these h matching requirements, so it lies in one of 2h actual red-empty rectangles (the two wrong token combinations at each interface). Thus f(all roles in C)<=2h kappa. An event X_i in C but not all in C straddles one of the two bounding prefixes, cost <=2h kappa. This proves (a).

Choose K=floor(1/(kappa log^2(1/kappa))) for small kappa. Consecutive quantile bins of SCCs under sigma_1 have masses <=1/K+4h kappa; ties may be kept entire since component masses <=4h kappa. There are at most K bins (empty ignored), obtained via first prefix at each j/K. Relative to role 1, each other role's bin membership probability differs by <=2h kappa (its two bounding prefixes). The chance of any disagreement among roles across any bin cut is <=(K-1)h kappa=o(1). Thus entropy of each selector >=log[1/(1/K+6h kappa)]. Fano's elementary entropy bound H(C_i|C_j)<=h_bin(e)+e log K with e<=hKkappa yields I(C_i;C_j)>=log K-o(log K), then data processing. Entropy chain TC>=sum_{i>1}I(X_i;X_1) proves (b). No product density or independent endpoint conditional law used.

At a prefix with sigma_1 mass within 4h kappa of half, every sigma_i prefix and suffix has mass >=1/2-O(h kappa). Actual red is absent from suffix_i x prefix_{i+1}. Stable or clique packets in those two actual sets concatenate for the chosen conflict sign w; supremum of genuine old packet rank on B_i union B_{i+1} is at least sum of their actual ranks. Apply the hypothesized same-bank relative floors. This proves (c).

## 3. Quantitative physical packing under old history tests
Greedily pack actual red or blue transversal tuples using unary budgets sigma_i, no arc cap claim. Let beta be maximal such packed mass and R_i residual physical supports. The OLD f event E=all labels in R_i has eta>=1-h beta by union bound on saturated vertices (each role lost support mass <= total debit beta). If eta>0 and no ring remains, apply same theorem to f|E, whose zero-rectangle threshold is kappa/eta. At its median, each of the two needed ORIGINAL sigma masses >=eta/2-O(h kappa). Thus (assuming original relative rank floors on whole banks)
 beta >= [1-2 min_e rho_e^(1/d)-O(h kappa)]_+/h,
 rho_e=R^w(B_i union B_j)/(R_i^w+R_j^w).
If a single actual union rank has fixed strict discount relative to sum and d->0, output mass bounded below. For information, the exact KL chain rule against the old product unaries gives
 TC(f)>=eta TC(f|E)-h_bin(eta),
because extra conditional marginal divergences relative to old unaries are nonnegative. Combined with (b), low enough TC(f) compared with (h-1)log(1/kappa) also forces positive packed mass. This retains original real unary budgets. If the opposite signing is independently excluded by the actual induced forbidden type (ALL chords must be checked), output entirely the requested signing.

## 4. Limits and actual next step
Astra's original common-event robustness is **not** independent rectangle robustness. CP08 identifies exactly the escape: a diffuse common SCC-order selector with high correlation, plus nearly additive original rank on every involved union. Neither full original R35 nor fixed-H has yet excluded such correlated histories. The hard varying-age countermodel uses exactly a diffuse synchronized label (CP07). A rank contradiction now requires a bound on this true selector's conditional price exposure or a fixed-H structural restriction on incompatible SCC-ordered banks, not further pairwise Hall. Need pay all projected native caps; unary packing alone insufficient. General EH OPEN.
