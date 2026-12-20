# Round 28 — actual strict-overlap rank bounds

Status: PROVEN finite lemmas below; general EH remains OPEN. No nominal edit or change of ownership. These results concern a specific missing local pattern, not an unconditional closure theorem.

## 1. Physical setup and precise obstruction

Let D,A,B be disjoint actual vertex sets of a finite simple graph G, with positive atom measure mu and stable weights u. Write alpha(T)=alpha_u(G[T]). The forbidden *corner* in this note consists of x,y_1,y_2,y_3 in D, a in A, b in B, all distinct, satisfying
- x is adjacent to all three y_i, and misses a,b;
- the (a,b) edge bits at y_1,y_2,y_3 are respectively (1,0),(1,1),(0,1).
No y_i-y_j bit and no a-b bit is asserted. In the actual independent-missed-role 110/011 relaxed lift, the three y_i are replacement vertices whose mutual bits are free. The application additionally requires the other old/default roles and all foreign signs from the same exact Cartesian record; the results below assume the corner is absent in that eligible physical stock. They do not prove that every H-free graph has such a stock. Distinct signed demands must not be conflated.

For every x in D and a,b missing x, the two real subsets N(a) cap N(x) cap D and N(b) cap N(x) cap D are cross-laminar: if they intersect, one contains the other. Indeed a witness from the intersection and each of the two differences gives the corner.

## 2. Probe-free rank inequality (arbitrary marker distributions)

PROVEN. For arbitrary probability distributions pi on A, rho on B put a*=max_{x in D} pi(N(x)), b*=max_{x in D} rho(N(x)), C_ab=D cap N(a) cap N(b). If the corner is absent, then

    sum_{a,b} pi(a)rho(b) alpha(C_ab) <= 24 alpha(D)(a*+b*).                 (R28.1)

Proof. Set h=a*+b*. The h=0 case is immediate. For fixed x in D, the product prior mass of pairs whose cell C_ab contains a neighbor of x is at most 2h: pairs with a or b seeing x contribute <=h. For all remaining pairs, set U=N(x) cap D. If their two supports in U intersect, they are nested. For those with nonempty A-support contained in B-support, fix a witness vertex y for each such a; all admissible b see y, giving prior <=b*. The reverse inclusion costs <=a*. The prior mass of cells containing x is <=a*b*<=h. Thus the product prior mass of cells touching or containing x is <=3h.

For each nonempty actual cell choose a maximum u-stable set I_ab in it. Independently activate its label with probability pi(a)rho(b)/(6h). This is at most 1: nonempty cell implies pi(a)<=a* and rho(b)<=b*. In an activated packet keep x only if no OTHER activated cell contains x or touches x by a real edge. The resulting union is a stable set with no repeated physical vertex. Conditional on the packet being active, the union bound gives survival >=1/2. Hence alpha(D)>=sum pi rho alpha(C)/(12h), which even improves (R28.1). No independence between the incidences of a donor and the two guard stocks is used. No atom size, minimum overlap, or disjointness of C_ab is needed.

If alpha(C)>=alpha(D) (mu(C)/mu(D))^theta holds for all C subset D, (R28.1) yields E W^theta<=24(a*+b*) for W=mu(C_ab)/mu(D). In particular true product-like overlap is impossible whenever (ab)^theta dominates a+b, with a,b the typical hit probabilities. This is a rank statement on actual vertices, unlike a comparison of separate donor marginals.

## 3. Global weighted arboricity of real exact-one codes

Choose arbitrary actual lists a_1,...,a_l and b_1,...,b_r. Let D_ij consist of real donors in D hitting exactly one A-slot (i) and exactly one B-slot (j). The nonempty cells are disjoint, even if the lists have repeated vertices. A repeated marker cannot be the unique hit. Form their simple bipartite code graph.

PROVEN. For any family E of occupied cells with endpoint count V (only endpoints used in E count),

    sum_{ij in E} alpha(D_ij) <= e(2V+1).                                 (R28.2)

Proof. For x in any selected cell, consider the selected cells genuinely touched by x. Delete its own row and column (at most V selected cells). The remaining touched cells form a star forest in the bipartite code graph: a simple 3-edge path would yield precisely the three required witnesses for markers at the two internal path vertices. Those markers both miss x. Distinct code cells give distinct actual witnesses; actual marker repetitions do not change this. A bipartite graph with no simple 3-edge path is a star forest, hence at most V edges. Consequently x touches at most 2V foreign selected cells. Independently activate each selected cell at probability 1/(2V+1), place a fixed maximum stable packet in it, and keep a packet vertex only if no other touched cell is active. The surviving packets form a real stable set of expected rank >= sum alpha(D_ij)/(e(2V+1)) since (1-1/(2V+1))^(2V)>=exp(-1). If the global cap alpha(V(G))<=1, this proves (R28.2); in arbitrary graph the RHS is multiplied by alpha(D). All subsequent normalized statements use alpha(V(G))<=1. No cell-width cutoff occurs in this inequality.

In the normalized owner with K=e^(-xi)p^(-xi), alpha(T)>=K mu(T)^s, each p-wide cell (mu>=p^(-D0) for fixed D0, s,xi=o(1)) has capacity at least p^(-o(1)). Thus every subgraph on these cells has |E|<=p^(o(1)) V. In particular its degeneracy is p^(o(1)). The conclusion concerns the GLOBAL code graph despite an obstruction checked only inside each N(x).

For every occupied edge e put b_e=alpha(D_e). Since V>=2 for nonempty E, (R28.2) implies sum_E b_e<=3e V. A finite bipartite max-flow (edge nodes carrying demand b_e to their two incident coordinate nodes, coordinate capacities 3e) therefore splits b_e into nonnegative b_{e,v} at its endpoints, with sum_e b_{e,v}<=3e. This applies also to arbitrarily small cells.

Let w=sum mu(D_e)>0, and let E be the random actual cell of a donor drawn according to mu on this stock, normalized by w. Given E=e, choose endpoint V with P(V=v|e)=b_{e,v}/b_e; include which side it belongs to in V. Comparing each conditional E|V to subprobability b_{e,V}/(3e) by Gibbs' inequality gives

    H(E|V) <= log(3e)+E log(1/b_E)+H(V|E)
           <= s H(E)+s log(1/w)+xi log p+xi+log(6e).                       (R28.3)

The last step uses b_e>=K mu(D_e)^s and H(V|E)<=log 2. Natural logarithms. This is a weighted compression of actual donor codes, not a reconstruction of actual donor edges from abstract labels.

## 4. Consequences for real marker scans

Suppose all x in D satisfy a<=pi(N(x))<=min(2a,1), and b<=rho(N(x))<=min(2b,1). Take independent probe lists of lengths max(1,floor(1/(2a))) and max(1,floor(1/(2b))). For each x the exact-one probability is bounded below by an absolute positive constant in each list. Conditional on a nominated slot containing a real neighbor of x, all other slots miss with probability bounded below by an absolute constant (use one slot if a>=1/4 or b>=1/4). Hence a realization retains a constant proportion of mu(D). The laws on A,B remain actual probability distributions.

Fix ANY first list with its unique-hit fibers D_i. Randomize just the second list of length r. For each nominated B-slot conditioned to b0, restrict a maximum stable witness of D_i cap N(b0) to donors missing all other B-slots; its expected rank is at least c alpha(D_i cap N(b0)). Summing (R28.2) over the random second list yields

    integral_B sum_i alpha(D_i cap N(b0)) d rho(b0) <= C(1+l/r).          (R28.4)

This is a simultaneous scan across all primary cells of a FIXED first list. If all large intersections have alpha>=p^(-o(1)), typical b0 has at most p^(o(1))(1+l/r) large primary intersections on average. The small list can depend on b0; treating it as common would be a false extra step.

For an exact local theta-rank scope, set W=mu(D cap N(a0) cap N(b0))/mu(D). Then E W>=ab and E W^theta<=C(a+b). For 0<theta<1, put h0=(ab/(4C(a+b)))^(1/(1-theta)). The contribution from W<h0 to E W is <=ab/4. Sample actual x from D with density proportional to pi(N(x))rho(N(x)), then choose a0,b0 independently from its actual neighbors in the marker stocks. This is precisely the W-size-biased pair law, so for some actual x the conditional pair law has W>=h0 with probability bounded below by a constant. For A0=N(x) cap A, B0=N(x) cap B the conditioned marker laws then have E W>=c h0. If the original global maximum weighted degree is y and the marker laws are the original normalized measures, each of these new marker hit functions on D has mean <=Y=min(1,y/mu(D)). The set on which BOTH new hits are >=c' h0/Y has conditional donor mass >=c'' h0: outside it the expectation of the product is at most 2c'h0. This boosts simultaneous genuine contacts, but may narrow D to scale y. The local sparse bound then disappears; there is no justified unlimited iteration.

## 5. Exact open gate, not a counterexample to EH

The forest, fractional compression and scan conclusions all permit matching-like codes. No-corner is cross-laminar on each actual N(x), not on D itself. The normalization does not yet show that the small per-marker lists, their true neighborhoods, or the owner endpoint flags admit a common mass-preserving global alignment. In particular (R28.3) bounds conditional code entropy, not the entropy of an actual near-pure quotient. One cannot charge it as a rank gain without a physical construction. Round 27's constant-mass normalization may not be iterated inside a p^-D-thin code cell with the original error thresholds.

Proved by independent stable-packet activation and same-owner counting; independent workers checked the star-forest path, activated-packet survival, global orientation and probe-free rank bound. These are finite arguments, not numerical evidence for general EH.
