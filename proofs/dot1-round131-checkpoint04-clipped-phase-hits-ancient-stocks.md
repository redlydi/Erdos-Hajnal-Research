# R131 CP04 — clipped same-packet phase hits, arbitrary-age flow, conditional separator

**PROVED, PARTIAL.** Parent b59a8821bda3e4eee89fb8f4d93471f03ffeeeb4; R35 original LOG, R131 CP01–03. Dot3 R278a/b/c 921bfd63, Dot2 R113 CP04 c20112ea. Joint and rank lanes checked. This replaces edgewise sum by actual bounded per-vertex hit, so a massive native row cannot overpay a phase.

## 1. Clipped hit debit and joint physical phase contact

Use CP02's actual local old packet laws S_j giving r_j (or clipped real S'_j retaining r'_j). For x outside T_j define H_j(x)=Pr(S_j hits N(x)), with clipped law if used. Instead of deleting cheaper endpoint per conflict, delete EVERY x in I minus T_j that actually has a red neighbor in sampled S_j. Actual surviving union stable. Thus R_j<=u(I intersect T_j)+epsilon+sum_{x in I minus T_j}u_x H_j(x). Independently of all old age values,
 H_j(x)<=min(1,sum_{y in T_j intersect N(x)}r_j(y)/u_y).
The same reasoning as CP02 yields
 **sum_{x in I}u_x sum_{j:x notin T_j} H_j(x)+(k−1)epsilon
 >= exp((1−t)H(w)+eta+sum w_j G_j^v)−1 =: B.**             (131.8)
With ordinary clip L use CP02 (131.4)'s exponential lower bound B_L instead; H_j<=min(1,L sum_{neighbor y}m_y/(w_j u_y)). All old priors are physical, the ONE packet I fixed. These hit debits bounded by 1 per named row are stronger for joint geometry than unbounded D_j, though neither general bound pointwise dominates the other.

In particular for almost-balanced k=3 phases with H(w)=ln3−o(1), t→0, polynomial clip L→infinity, B_L=2−o(1) (or larger, which would itself violate feasibility). For any nearunit actual I the sum of omitted phase-hit probabilities obeys
 sum_{x in I}u_x sum_{j:x notin T_j}(1−H_j(x)) <= (k−1)−B_L.
Therefore almost its entire original u-rank has nearunit actual hit probability in BOTH other phase laws. Draw these two local packets independently conditional on this same x: their hit product is >=1−sum missing, and all chosen physical contacts occur at the same x. For general k, the same statement holds if t ln k=o(1) and the entropy deficit is o(1), interpreted as mean fraction of missing labels/phase hits; to force ALL k−1 hits needs total missing sum o(1), not just relative.

For k=3 and I wholly inside E_i rank1−epsilon, the two distinct other-phase hit functions obey H_j H_l>=H_j+H_l−1, so weighted joint mass >= B_L−1−epsilon. Any partition entropy H(w)>ln2+c (constant c>0) forces a positive joint PHASE hit in this setting provided epsilon=o(1). No use of arbitrary independent conditional endpoint marginals. A history may still lack required marker-private words: phase labels are not interchangeable with Q,P,R from the original marker tuple.

## 2. Simultaneous genuinely ancient supports without a common minimum age

Let T_1,...,T_k be actual stocks with w_i=m(T_i)<=p^-c for fixed c>0, not required comparable and allowed to be superancient. Use actual flat stable-packet law on each T_i with old weighted inclusion gamma_i mu_i, mu_i=m|T_i/w_i, gamma_i=(1−s)K w_i^s. Existence follows from hereditary alpha(U)>=K m(U)^s and the layer-cake stable-incidence separation (as in R35 Thm2 / R112 CP05). For an original random saturated I, E u(I intersect T_i)=w_i. Set eta_i=sqrt(w_i/gamma_i); then Pr[u(I intersect T_i)>eta_i gamma_i]<=eta_i. Here eta_i<=p^-c/2+o uniformly even when ages differ arbitrarily (K=p^-o,s→0). Thus with probability >=1−sum eta_i, the SAME actual I satisfies every inequality.

For each local stable S_i remove S_i intersect I (to avoid equality), then actual Hall from S_i minus I to I has full old row mass u(S_i minus I): for every A subset S_i minus I, insert A after removing its literal red neighborhood in I; saturation implies u(A)<=u(N_I(A)). Hence averaging local law gives real positive subflow to this SAME I with row mass >=gamma_i−u(I intersect T_i)>=(1−eta_i)gamma_i, target capacity u_x, pair <=gamma_i mu_i(y) u_x/max(u_y,u_x) for y in T_i, x in I. The local law can depend on physical stock T_i but I is selected just once. On averaging original I and keeping the common good event, target marginals <=m, pair cap gamma_i mu_i(y)m_x/max prices. This pays arbitrarily different ages without using a common exterior loss that could exceed the smallest gamma_i. The stocks must be fixed before sampling I, or conditional I must have a proven original domination and multiply the actual overlap expectation by that factor. No claim for stocks chosen from later labels of I. All columns are on one packet, but positive common column still requires overlap: when masses gamma_i tiny, they may occupy disjoint parts of I. This is not numerical J.

## 3. Fixed hit packet across all no-hit supports, exact conditional entropy

Let P be original stationary law, E event of probability theta<=p^-D for fixed D>0; B=union of physical supports of non-event packets. Fix ANY actual event packet I. On I union B retain literal red edges from I to B (common physical labels not copied). Every label of B outside I sees I by saturation. Components C have t_C=u(I intersect C)>0; for every nohit J balanced pair components lie within these C, hence u(J intersect C)=t_C. Thus the conditional ordinary prior rho_0(i)=u_i Pr(i in J|not E) has component masses exactly t_C. Stable S subset B intersect C can join I outside C, so alpha(B intersect C)<=t_C. Also m(B intersect C)>=(1−theta)t_C, forcing t_C>=[K(1−theta)^s]^(1/(1−s))=p^-o via hereditary (3).

If more than one component, split rho_0 by component, weight each by (1−theta)t_C, and include conditional event prior rho_1 with weight theta. This is an EXACT barycentric family m. On the non-event cells proper comparisons apply, local stable gains >=−ln t_C; on event support use proper comparison if proper, otherwise full comparison (omit −eta). Each prior density <= inverse of its mixture weight, hence p y_j <=inverse weight in original sparse branch, and averaged D(rho||m)<=tag entropy. Tag entropy is h_bin(theta)+(1−theta)H(t_C). Summing original inequalities and dropping nonnegative clique/event gains yields
 **(1−theta)(1−t)H(t_C)+(1−theta)eta <= t h_bin(theta).**  (131.9)
If event support proper, replace eta term by eta. Two or more positive components have entropy p^-o by their individual mass floors, contrary to RHS p^-D+o. Therefore the incident-red graph of EACH individual event packet I against all actual nohit supports is connected, even if pairwise conflict graphs are disconnected. No support transfer between owners.

The same barycentric argument for a fixed I after deleting rank epsilon0, retain edges incident to I' = I minus removed labels on I' union B. For any union U of components (on B) versus complement B, actual insertion gives alpha(B_U)+alpha(B\B_U)<=1+epsilon0. Splitting rho_0 on the two true parts with conditional masses v,1−v gives (via Gibbs lower and above tag cost)
 (1−theta)[(1−t)h(v)−ln(1+epsilon0)+eta] <= t h(theta)
when both parts nonempty. This bounds permitted separators in true conditional nohit mass with no minimum age; eta omitted only on the separately handled full event prior. It does not convert an individual two-packet thin bridge into a global paid separator: different nohit packets may bridge the cut via entirely different actual labels.

## Remaining implication
NoSO does not guarantee phase entropy >ln2 or the original q-root attachment to two actual marker-private contacts. Aggregate common apex on PHASE laws is now paid in the high-entropy case; arbitrary-age source flows on one packet are also paid. Their columns may still be disjoint or have wrong marker words, and no global rank violation from that alternative has been established. Strict Overlap OPEN. EH OPEN.
