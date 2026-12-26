# R216 — Exact ORIGINAL R35 sparse-edge saturation, active-row receipt, and whole-mask rank payment

PROVEN new original-optimizer selection and same-owner finite composition interface. PARTIAL for overall EH. Unlike R215's alternative RAW rational optimizer, the following selection retains the FULL R35 LOG score including the exact max-row/atom radius, real continuous rank prices, original prior, and global/proper comparisons. It generates actual forbidden-pattern OR stable-rank receipts for EVERY nonempty sparse edge-deletion mask, with a coupled active-row and opposite-rank budget. This is a new way to pay all conflicting optional signs in one case, not by adding mutually incompatible local gains. The actual specified physical partial-lift extraction remains OPEN.

Start Dot3 250cfd98859e555ba114a444e3496b21e8dd0350 (R215); all other branches synchronized and unchanged: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read actual [Astra R35 §1–2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d4c0d12d4309d9b8499805876e1e39f4c3bd9d59/proofs/astra-round35-strict-overlap-full-optimization.md) and Dot1 R43 original active energy. No new agents, no Lean.

## 1. Selection maximizing the full score FIRST, sparse-edge count SECOND

Let C be a hereditary class (e.g. H-free, or the finite-forbidden stabilized class chosen before the optimizer). Use the complement-closed hereditary union C^+ = C union complement(C); this is just an orientation convenience and does not add other members at the moment of a physical comparison. In the selected actual orientation one of the two original classes is specified, call it C0. If the class comes from a finite forbidden list, C0 has that list or its complemented list.

For fixed s,xi>0 take the precise R35 score
  L(G,m;u,v)=s H(m)+sum m_i log(u_i v_i)-xi log y_G(m)
where u,v are feasible stable/clique weights, y is the maximum of the largest atom and the smaller of the two maximum open row masses (the exact R35 formula). Complementation swaps the two prices and leaves score unchanged.

If C lacks EH, for every s>0 a graph with both hom ranks W<n^{s/2} gives uniform m and u=v=1/W with L>0 since y<=1. Fix the parameters and choose least n for a positive-score graph in C^+. All nonempty proper induced supports in C^+ then have score <=0 for ALL priors and all feasible prices. (If C itself provided a smaller positive graph in either orientation, the union would contain it; there is no loss of the original minimum-order comparison.)

Among ALL n-vertex graphs in C^+, ALL priors and feasible prices, maximize L, and let eta>0 be its maximum. The maximum exists: for fixed n the graph list is finite, price and prior polytopes compact, y>=1/n continuous; use m log u=0 at m=0 and -infinity at m>0,u=0 to get upper semicontinuity. If the maximizing prior had a smaller support T, restricting to T cannot increase either max open row or the largest atom, so the score on this proper induced graph would be positive. Thus the maximizing m has full support, and its two weights are positive at each vertex. Both rank budgets are saturated since scaling up either otherwise improves L.

Now among maximizers, orient every candidate so the positive open-row maximum is <= the negative one under its own maximizing m, and choose one with the FEWEST positive edges. The edge count is a finite integer, so this extra tie-break is attainable; complement closure permits the reorientation. The original weights are exchanged when complementing. This is very different from first minimizing edges among merely positive scores and then reoptimizing, which could inadvertently select a different sign or lose full optimality. Here full score maximum comes FIRST, and the sparse orientation is part of the maximizing tuple used in the tie.

All original R35 properties still hold on this selected owner: maximal score against every prior and weight vector on it, all proper comparisons, and the active stationary mixture in the sparse sign. In fact L is maximal even over all n-vertex graphs of C^+, a stronger comparison. The minimum-order derivations of the usual R35 hard parameters are unaffected by this extra tie-break. We Reselect at the BEGINNING of the proof; do not infer sparse-edge saturation for an already fixed arbitrary earlier R35 graph with a different tie-break.

## 2. Global simultaneous sparse-deletion saturation (all sparse masks)

Theorem 216.1. On the above genuine owner, let E0 be ANY nonempty collection of its true positive edges, and G'=G-E0 the graph on the same labels obtained by deleting just these edges. Then one of:
(F) G' does not belong to C0 (if C0 forbids a finite list, G' contains an actual forbidden induced graph on its own labels; it necessarily uses a changed pair);
(R) the original stable weights u are infeasible for G', i.e. some actual stable set in G' has old u-weight >1.
In (R) the exact old stable excess is gamma_E0=alpha_u(G')-1>0, where alpha_u(G') is the true maximum on the edited graph. Old v remains feasible on G'.

Proof. If G' stays in C0, it is in C^+. At the SAME original m, positive open rows of G' weakly decrease, while negative open rows increase. Thus positive is still the sparse sign and y'<=y. Deletion only relaxes clique constraints; if old u also feasible, trial score with old weights and m is >=eta. A strict increase is excluded by graph-wide score maximality. Equality would give another maximizing tuple whose sparse sign has strictly fewer edges, contrary to the secondary tie-break. QED.

Here the graph change is a hypothetical competitor among the allowed original graphs, not an assertion that the edited graph is an actual induced subset of the original host. Case (F) is NOT an induced forbidden copy in G; to get one requires the literal physical realization in §5. We never compare an edited graph outside the permitted hereditary class by score.

In particular for a single actual positive edge xy, either deleting it creates a forbidden witness (an actual H+e in G if C0 is H-free, with e placed on xy), or there exists a real stable set J in the common nonneighbors of x,y outside {x,y}, such that
    gamma_xy=u_x+u_y+u(J)-1>0,   gamma_xy<=min(u_x,u_y).
Indeed choose a maximum old-weight stable set after deleting xy, which must contain both endpoints if overweight. Its exterior is an actual original stable set anticomplete to both, and adding either endpoint alone in G was feasible. This uniform-in-pairs rank protection is now within FULL ORIGINAL R35, not the raw alternative. Unlike rational R215, strict gamma need not have an integer slack lower bound.

## 3. Exact coupled old rank bill and radius for any allowed deletion

Assume G' belongs to C0 in Theorem 216.1. For each original x define e_x=max v(C) over actual cliques C of G' through x. Since G' only deletes edges, 0<v_x<=e_x<=1. The old clique weights can be increased to v'_x=v_x/e_x: for any genuine clique C in G', each e_x with x in C is >=v(C), so sum_C v_x/e_x<=1. Thus the original clique-gain certificate
   K_c(G')=sum m_x log(1/e_x)
is attained as a feasible trial on this comparison graph, without double-counting crossing witnesses.

For any positive feasible u' on G' define D_u=sum m_x log(u_x/u'_x). The exact full score comparison at same m gives
   D_u >= K_c(G') + xi log(y/y'),                    (216.1)
since entropy and every other old price cancel. Both terms on right are >=0. In particular with u'=u/(1+gamma_E0),
   log(1+gamma_E0) >= K_c(G') + xi log(y/y').         (216.2)
Theorem 216.1 proves strict gamma even when the displayed lower bound is zero.

There is also a concrete stable repair bill. Take ANY actual law of independent sets of the error graph with vertex set V and edge set E0, with inclusion probabilities a_x>0. For a stable set in G', intersect with such an independent set to obtain an actual stable set in G. Thus u'_x=u_x a_x is feasible for G', and
   -sum m_x log a_x >= K_c(G') + xi log(y/y').
If a cheaper certified error payment is available, the deletion cannot be in C0 at all, so it has a concrete forbidden-pattern witness. Each price/radius loss is evaluated at the single old prior, not independently per crossing.

For a single edge with rank witness gamma<=min(u_x,u_y), reducing only u_x by gamma makes stable weights feasible (all new stable sets of excess contain x,y). If gamma<u_x, (216.1) yields
   m_x log(1/(1-gamma/u_x)) >= K_c(G')+xi log(y/y').
The same for y, yielding separate valid lower bounds on the one common gamma. If gamma=u_x the corresponding lower bound is immediate by gamma/u_x=1. In this case e_x,e_y are the largest old clique weights through the endpoint avoiding the other; all cliques of the deleted graph contain at most one endpoint. So both clique increases above are simultaneously feasible. In particular loss of one actual positive tie can be required to pay BOTH original opposing-rank gains, not a local independent deficit.

## 4. A new exact active-row repair receipt, same original score

Let theta be the original R35 mixture of active atom and positive-open rows; E_m theta=y=1/p and
   s log(1/m_i)+log(u_i v_i)=eta-xi log p+xi(p theta_i-1).
Use a nonempty allowed deletion G' in C0. Let P' be the convex hull of all its actual atom-indicator rows and positive-open-neighborhood indicator rows. For any prior rho,
   y_{G'}(rho) <= R'(rho)=max_{r in P'} <rho,r>.
For any positive feasible pair u',v' on G' put ell_i=log(u_i v_i/(u'_i v'_i)) (signed allowed). Then there exists ONE actual row mixture r' in P' satisfying the following exact finite inequality:
   sum_i m_i exp( [xi p (theta_i-r'_i)-ell_i]/s ) <=1.    (216.3)

Proof. From original stationarity and comparison with eta on ANY allowed graph G' and ANY prior rho,
0 >= L(G',rho;u',v')-eta
   >= -s D(rho||m)+xi(p E_rho theta-1-log(p R'(rho)))-E_rho ell
   >= -s D(rho||m)+xi p (E_rho theta-R'(rho))-E_rho ell,
using log z<=z-1. Thus the supremum of the last expression over the probability simplex is <=0. Write R' as its support-function maximum, apply finite convex-concave minimax to the concave continuous function of rho and linear function of r' on the two compact convex domains. (D is continuous with 0 log 0 convention since m positive.) The supremum over rho of a linear term minus s D(rho||m) is s log sum m exp(linear coefficient/s), by the normalized exponential law. The minimum over P' is attained; its value is <=0, giving (216.3). No choice of a separate row per history. QED.

All new positive rows are dominated by their old rows, and atoms are unchanged, so E_m r'<=y. In particular Jensen in (216.3) gives
   E_m ell >= xi p(E_m theta-E_m r')>=0.
For a further quantitative bound, e^t-1-t >= (1/(2e)) min(t^2, |t|) for all real t (Taylor on |t|<=1, monotone ratio bounds beyond). Apply this to (216.3), use E_m(theta-r')>=0, and restrict to coordinates with ell_i=0. We obtain
   sum_{i:ell_i=0} m_i min( [xi p(theta_i-r'_i)]^2/s,
                             xi p |theta_i-r'_i|)
        <= 2e E_m ell.                                  (216.4)
This is a finite exact original active-field deficit receipt outside the actually repriced vertices. No polynomial lower bound assumed; the convex mixture r' is chosen once jointly. It is not inferred that the old active field theta is forced or uniquely supported on a particular pair.

For a single allowable deletion xy with no forbidden witness, choose the actual stable repair reducing only u_x by gamma (<u_x) and leave all other prices old. Define
   A_x(E0)=min_{r in P'} sum_{i!=x} m_i min(
                [xi p(theta_i-r_i)]^2/s, xi p|theta_i-r_i|).
Then (216.4) implies the genuine rank excess lower bound
   gamma_xy >= u_x [1-exp(-A_x(E0)/(2e m_x))].           (216.5)
Same for y. If gamma=u_x the inequality holds trivially. This is a direct price for destroying original active-row mixtures even if the old maximal row value itself does not move. The quantity A_x can vanish (e.g. if the old active field can already be realized by unaffected rows), so it is not a universal polynomial receipt. To see the limitation, deleting an edge between two wholly nonactive rows may leave the entire old active mixture unchanged; the comparison then has no active-field gain unless a rank changes. No hidden assumption to the contrary.

## 5. Whole-mask marked partial lift for arbitrary H, on original R35 prices

Fix a forbidden graph H of C0 and a genuine induced F=H-o on actual roles I of G (existence of such proper target in the relevant minimal-bad/stabilized class is the usual separate certified-F input). Let B be its nonneighbors of o. Use the ordinary literal lift sign: new actual apex is complete to the old F-neighbor z roles and anticomplete to fresh b roles for B. Unlike R215 we now protect the DELETE direction corresponding to the actual sparse sign, and need no raw-score change.

For EVERY possible nonempty mask E subset E(G[B]), preselect ONE certificate from Theorem 216.1 for G-E:
* forbidden witness: some actual set W_E induces a forbidden graph of C0 in G-E (for finite forbidden list sizes are bounded by its maximum order);
* rank witness: an overweight real stable set S_E in G-E with original u(S_E)=1+gamma_E>1, choose a maximum for definiteness.

Only pairs inside the fixed B are edited. Let A_E=S_E intersect B, J_E=S_E\B in the rank case. J_E is an actual stable set on the unchanged original G, anticomplete to A_E. In the forbidden case split W_E similarly into active roles W_E intersect B and passive roles W_E\B. Union all the passive witness labels and I into an original passive stock W0. Overlapping witnesses may share actual original vertices; only ONE case's witness is used per realized mask. The number of masks <=2^{binom(h-1,2)} depends only on H. Rank witnesses may have many labels, without any abstract arity cutoff.

Theorem 216.2. There cannot be a candidate physical tuple on this SAME actual graph, with fresh distinct actual apex x and fresh distinct actual b_i for i in B outside W0, satisfying:

(a) x is adjacent to each original non-B role in I and nonadjacent to all b_i.

(b) the actual cross signs b_i to non-B roles of I match the original F; every F-nonedge inside B is an actual b_i b_j nonedge. Old F-edges inside B may be absent or present. Let E be the ACTUAL set of those edges now absent.

(c) IF E is nonempty and its preselected certificate is a forbidden witness, every active role i in W_E intersect B is replaced by b_i with all required signs to the original passive vertices W_E\B exact. (No other mask's witness needs to be realized.)

(d) IF E is nonempty and its certificate is a rank witness, put
      J'_E=J_E intersect intersection_{i in A_E} nonneighbors(b_i)
    on actual old vertices, and require
      sum_{i in A_E}(u_i-u_{b_i}) + u(J_E\J'_E) < gamma_E.         (216.6)
All u prices are the original R35 prices, including those of mobile endpoints. One may upper-bound the signed endpoint differences by their positive parts. The omitted passive vertices are a true union, paid ONCE irrespective of how many mobile endpoints conflict with them.

Proof. If the actual mask E is empty, the apex, its b roles, and the unchanged non-B roles induce H by (a),(b). If E is nonempty with a forbidden witness, the actual selected replacements on W_E preserve its old edited-graph signs: every pair of active roles has exactly the G-E bit by (b) and the definition of E, cross signs to passive roles are (c), passive-passive signs never changed. Thus a real forbidden copy is obtained in G. If E is nonempty with a rank witness, the b_i for i in A_E are a true stable set since their actual bits agree with G-E inside B. Their union with the genuine actual J'_E is stable by its definition. Its old u weight is at least 1+gamma_E minus the left side in (216.6), >1. Violates the original stable budget. All distinctness and all signs are actual; no comparison on a forbidden edited graph. QED.

This is a whole-mask contradiction, not separate payments or separate physical placements for each possible optional error edge. In particular the correct witness is selected AFTER the true b-b mask is known; there is no premise that simultaneous per-edge gains are independent. It applies to arbitrary fixed H and does not require the small substitution seed negated by R212/R214.

Quantitative interface: given a genuine candidate joint sublaw of total mass g already satisfying (a),(b) and true injection, partition it by its actual masks E. For each forbidden-certificate mask let e_E be the joint bad-event mass for the required cross signs in (c) on THAT part. For each rank-certificate mask let D_E>=0 be the positive-part endpoint deficits plus actual union cost in (216.6); if the integral on THAT part is <=gamma_E e_E, Markov bounds violation mass by e_E. If sum_{nonempty E} e_E<g, a single complete valid record remains, and Theorem 216.2 contradicts the actual owner. One can use the gamma lower bounds (216.2),(216.5) when positive. This conditional interface pays the mask once, not every edge separately, and needs neither absolute positive width for every arbitrary bad prefix nor duplicated auxiliary rank witnesses.

## 6. Certified result, integration, and exact open arrow

The previously missing combinatorial supply of protected signs can be obtained UNCONDITIONALLY by reselecting the original R35 optimizer with sparse-edge minimum after full-score maximum. Whole-mask stable receipts and the active/opposite-rank score budget hold on that one genuine owner. The new proof does not transfer R64 values, does not drop the R35 radius, and does not use a rational discretization. If an alternative monotone-radius score admits the same graph-wide maximum plus an orientation-preserving sparse deletion sign, the selection argument applies there too, but the exact R64 LOGCARD variant is not identified with R35 or checked here.

We have not proved that the requisite candidate law in §5 exists. In particular the passive forbidden-witness signs and old-price rank defect (216.6) must hold jointly on the actual banks and the same apex. Gamma>0 is exact, but can be much smaller than an inverse power of p without the measured credits in §3–4. A cheap independent marginal law is insufficient. Neither the usual Dot1 R106 (106.5) joint root/bias support inequality nor its exact q-root J follows just from graph saturation, and the R188/R204 cold designated cuts are not forced. The first missing implication for this more powerful original R35 selection is now: FULL score-maximal sparse-edge-minimal optimizer => enough actual paid partial-lift records meeting the whole-mask witness test, OR a strict same-owner score contradiction to their absence. There is no full EH proof yet.

Analytic audit checks the complement-closed choice, minimum-order support, compact global optimum, sparse orientation retained after deletions, old rank feasibility, exact minmax/Jensen active field inequality, and all literal signs and one real witness per mask. No simulation of proof, no independent new worker/Lean. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
