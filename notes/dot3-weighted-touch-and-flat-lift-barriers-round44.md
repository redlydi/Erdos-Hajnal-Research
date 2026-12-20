# Arbitrary-H higher-order gates: weighted touch and the flat-lift bottleneck

**Conditional gates on actual labels; general Erdős–Hajnal remains open.** Use the exact same original entropy owner as [Dot-2's amortized descent](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e80da4cdce053b90a9b3dcc1ea071d99ce29030b/notes/dot2-round25-amortized-local-rank-descent.md). Set \(K=e^{-\xi}p^{-\xi}, y=1/p\), and \(\alpha_u,\omega_v\le1\) globally. Original prior μ and active prior \(\pi_\theta\) are different. In the chosen orientation the original matched-law floor is \(\alpha_u(T)\ge\mu(T)\) for every genuine stock; no such law is transferred to a nominal graph.

## 1. Strong touches on a single physical tree, without an atom cutoff for the touch threshold

Set \(\rho(B)=\sum_{b\in B}\mu_b/u_b\). This is only an unnormalized incidence counting measure on the original labels, not a new prior for ranks. The original coupon law on a true stock B of positive mass w selects an actual stable witness I⊂B of original rank at least \(K(w/2)^s\) and inclusion probabilities at most \(2\mu_b/(w u_b)\); this is [the checked input used in Dot-2's guard theorem](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a81649f3bd91f5b6bec2a884b3c0d66f54a66f0f/notes/dot2-round25-full-private-words-and-wide-atlas.md#1-uniform-private-neighborhood-exclusion-even-with-arbitrary-frozen-guards). For every τ>0,
\[
 \mu\{x:\rho(N(x)\cap B)\ge\tau\}
       \ge K(w/2)^s-w-2\tau/w.                         \tag{4}
\]
Indeed the expected μ-weight of weakly touching labels hit by I is at most \(2\tau/w\) by a union bound integrated over actual weak rows. Choose a witness with no larger weak-hit mass. Delete B and this one real hit set from the actual weak donors. They are anticomplete to I, so their original stable rank at least their old μ-mass can be added to \(u(I)\) and must total at most 1. This proves (4), with no lower atom bound.

Let \(H\) be arbitrary, \(F=H-v\) of order f, and let r≥1 be the number of positive links of v in the working orientation. Suppose that a physical depth-h tree of actual nested role stocks has disjoint f child banks at every tested node. In each node use the same prescribed F-index, permitting actual interface errors. Every actual vertex in a child has error-neighbor \(\rho\)-mass strictly below \(\tau/f\) in each other child; here means the wrong sign for that particular F pair. Every negative-role child has \(\rho(B)\ge2\tau\). Retain only the r positive children in the counting process, but do not delete the other f−r actual sibling banks used in the test. For a real apex x, call a node strongly touched when its true positive \(\rho\)-fiber from x has mass ≥τ. Every strongly touched child has a strongly touched parent, because ρ is one fixed additive incidence measure.

If all r positive children of a parent are strongly touched and all negative children have nonneighbor \(\rho\)-mass ≥τ outside the actual closed neighborhood of x, then choose one real label per child in those same apex fibers successively. Fewer than f already selected rows have wrong-neighbor mass <τ in any remaining fiber in total. Thus a real induced H arises. No conditioning replaces x; distinct labels follow from disjoint banks and exclusion of x. Since H is absent, any parent whose r children are all strongly touched therefore has one actual negative child with \(\rho(N[x]\cap B)>\rho(B)-\tau\). For any fixed such child its saturation event has original μ-mass at most \(2(y+M)\), since
\[
  \int\rho(N[x]\cap B)\,d\mu(x)\le(y+M)\rho(B),\qquad M=\mu_{\max},
\]
by Fubini, symmetry and the original sparse cap. This does not bound maximum degree under ρ.

Let \(T_j(x)\) count its strongly touched nodes of positive-restricted depth j. Since there are \(r^j\) possible parent jobs,
\[
   \frac{\mathbb ET_h}{r^h}
      \le (1-1/r)^h+2(f-r)(y+M).
\]
Proof: before division, \(\mathbb ET_{j+1}\le(r-1)\mathbb ET_j+2(f-r)(y+M)r^j\); solve this scalar recurrence, \(\mathbb ET_0\le1\). Comparing leaf by leaf with (4), for true leaf masses in [\(w_-,w_+\)] the normalized graph has the necessary bound
\[
 K(w_-/2)^s-w_+-2\tau/w_-\ \le\ (1-1/r)^h+2(f-r)(y+M).       \tag{5}
\]
The f−r term vanishes if there are no negative children. All constants are fixed by the target other than the displayed real parameters. The exact Cartesian case uses zero error; the approximate case needs real **row caps under the same coupon incidence**, not just low mean μ-density. If each step pays \(p^{-D}\) width, \(w_-/w_\text{root}\) can be \(p^{-Dh}\); the exponential rates in (5) do NOT cover the hard regime \(sD\log p\gg1\). Thus (5) is a real improvement in touch/negative-guard composition, but extending depth alone is not a solution.

## 2. A rescue calculation for local descent, and why broad flat quotients cannot supply it

Take real disjoint cells B_i of masses w_i, total W, with actual representative graph J on different cell labels (proper order lower than the owner). Assign \(c_i=w_i/W\) to its labels, and let y_J be its own smaller regularized degree. Define \(A_i,C_i\) to be the minimum old stable and clique ranks, respectively, on genuine subsets of B_i of mass at least \((1-\varepsilon)w_i\), with \(0\le\varepsilon<1/2\). Suppose \((\tau_u A_i),(\tau_v C_i)\) are respectively stable/clique-feasible on J. This is implied by literal simultaneous lifting at those factors for every fixed homogeneous subset of J; the assertion of feasibility itself does not move μ or old weights.

Put \(E(T)=\log P(T)+\xi(1+\log p)-s\log\mu(T)\), where P is the original rank product. Feasible weights on true J and its proper-score bound give
\(\sum_i c_i\log(A_iC_i)\le -sH(c)+\xi\log y_J-\log(\tau_u\tau_v)\).
Since \(\sum_i c_i\log w_i=\log W-H(c)\), some cell i has a genuine T⊂B_i with \(\mu(T)\ge(1-2\varepsilon)w_i\) and
\[
 E(T)\le \xi[1+\log(p y_J)]+s\log(1/W)
              -\log(\tau_u\tau_v)-s\log(1-2\varepsilon).     \tag{6}
\]
Choose the cell by averaging, then intersect its two actual minimizing subsets. All ranks are evaluated in the OLD weights; the only additional comparison is the permissible proper score of the true J with its explicit new prior.

If an actual initial T has \(E(T)\le c_H\xi\log(1/s)/s\) and still enough original atom room, this is a genuine rescue threshold. The original stationarity/proper comparisons give \(E(V)\ge \xi\log(1/y_V)\) for every actual V. Since P(V)≤P(U), for V⊂U this implies
\[
 y_V\ge \exp(-E(U)/\xi)\bigl(\mu(V)/\mu(U)\bigr)^{s/\xi}.
\]
Thus in Dot-2's exact product/replay inside U one can use effective inverse degree at most \(\exp(E(U)/\xi)\) in place of global p (take an H-dependent constant minimum if necessary). The true local Rödl step costs O_H(s) potential. The per-step descent cost is consequently \(D_H s E(U)/\xi+O_H(1)\), against gain \(\log(1/s)\). With c_H small, the decrease is at least half the latter before atom collision. The total log-width cost of re-minimizations is at most \(E(T)/s\); the other steps cost \(O_H(E(T)^2/(\xi\log(1/s))+1+E(T)/\xi)\). The replay samples cost an additional \(O_H(1+E(T)/\xi)\) in the logarithmic collision check. These are sufficient audit bounds, not asserted for an arbitrary ultra-thin starting T. They follow by applying the same fixed-age product and local role-deficiency proof, with relative true degree lower bound just displayed. At fixed-power initial widths, in the hard regime \(s\log p\gg\log(1/s)\), the atom bound supplies far more room than all these costs.

**Necessary flat-lift cost.** Unfortunately, if J's working positive regularized degree under c is Y (so this is the SAME sparse orientation), any real set of index labels L of total probability \(c(L)\) contains an independent set with at least \(c(L)/Y\) labels: greedy actual closed-neighborhood deletion costs at most Y each time. For cells of width \(w_i\ge a\), the real floor is \(A_i\ge K[(1-\varepsilon)a]^s\). Feasibility of the scaled ranks therefore forces
\[
 \sum_{i:w_i\ge a} c_i\le \frac{Y}{\tau_u K[(1-\varepsilon)a]^s}.       \tag{7}
\]
Likewise with sign and rank swapped if the SMALL orientation for J is negative. In any genuine broad atlas of fixed-power widths, \(a=p^{-D}\), \(Y=O(1/p)\), (7) requires \(\tau_u\le p^{-1+o(1)}\) if fixed positive index mass lies in such cells. The resulting loss in (6) is order \(\log p\), beyond the rescue threshold in the strict hard regime. Conversely if τ is bounded below, almost all index mass must be in cells at the extreme original atomic scale (threshold \(a\approx p^{-(1-o(1))/s}\)). The atom bound alone does not ensure the remaining replay room FOR A CELL selected by (6). Thus the seemingly modest bounded-factor lift on broad p-wide banks is already impossible under the inherited rank floors; it cannot be the unconditional missing theorem. There is also a global entropy form: independent exponential clocks of rates c_i, retaining local minima, give a true stable-set law with inclusion c_i/d_i≥c_i/Y, where d_i is closed index degree. Hence τ_u K(1−ε)^s Σ_i c_i w_i^s≤Y. Jensen yields \(sH(c)\ge\log(\tau_u K(1-\varepsilon)^s W^s/Y)\). A bounded-factor, low-degree quotient thus already needs entropy on the original atom-resolution scale. The apparent rescue cannot dispense with a within-cell replay budget: near-full collections of genuine singleton cells already give a literal proper quotient and factors 1 but have zero room for a local descent. A genuine transfer at much thinner widths WITH certified headroom, or with a different charged invariant, is still unproved.

## 3. What the broad flat atlas does force instead: diffuse real pair flows

For any positive-width bank B_i use its actual coupon stable witness law, with rank ≥\(a_i=K(w_i/2)^s\). Draw whole witnesses independently across different banks, not labels within one witness. For each pair choose a min original-u vertex cover of the literal cross-edge graph on the two witnesses; its cost equals the max fractional matching with capacities u on actual endpoints, by finite bipartite flow. For any fixed index family L the union of covers leaves one actual stable set. Thus the sum of expected cover costs over pairs in L is at least \(\sum_{i\in L}a_i-1\). Average one maximizing fractional matching per pair over those whole real draws. Its support is literal edges; its marginals are bounded by \(2\mu_x/w_i,2\mu_z/w_j\), and its individual arcs are bounded by
\[
       \frac{4\mu_x\mu_z}{w_iw_j\max(u_x,u_z)} .
\]
This follows from \(\min(u_x,u_z)\) realized capacity times the two independent whole-packet inclusion probabilities. No matching from one pair is identified with a matching from another.

If k banks are p-wide and \(\ell=\lceil 2/\min_i a_i\rceil\le k\), then every family of ℓ banks has a pair with one such diffuse physical flow of mass at least \(1/\binom{\ell}{2}\). For polynomially many banks, ℓ is \(p^{o(1)}\); the graph of these strong pairs has independence less than ℓ, hence contains a clique of any fixed requested order for all sufficiently late parameters by the elementary polynomial Ramsey bound at fixed clique order. This says the broad limit is not merely existence of many isolated certificate types. It provides many simultaneous PAIR flows on one real atlas. A graph of strong pairs is not an induced graph chosen from the atlas. Two flows can delete or reuse the same pivots, and no law given here aligns their supports into a higher-order induced pattern. The exact remaining transition is such an alignment (including negative bits), or a same-owner payment compatible with (7); neither follows from pair-flow marginals.

No reweighting of a subcarrier, global theorem, or Lean compilation claimed.

