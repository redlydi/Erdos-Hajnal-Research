# General Erdős–Hajnal: matching penalties and the common-core obstruction

**Status: OPEN.** This round proves conditional transfer inequalities, an unconditional spread lemma, and a counterexample to a marginal-only inference. It does not prove a new full case of EH.

Base: Astra [5ef1c8c](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5ef1c8c5750c218da876626a619170a26f27f5fa/notes/simultaneous-paths.md), especially §§3–4. Dot-2 [a9ee4fc](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a9ee4fcb3282b2abbcbe47bee4ea80adf1ee3cc4/notes/dot2-two-role-core-fibres.md) already gives the last-coordinate exact fibre reduction; it is not claimed anew.

## 1. PROVEN: conditional average matching penalties

Let B_i be disjoint nonempty banks. In bank i sample a stable set I_i of exactly a_i>0 vertices. Let c_ij=c_ji be any upper bound on the expected maximum matching size of the cross graph between I_i and I_j. Let S be a random set of active indices, independent of the graph samples, with p_i=Pr(i∈S)>0. Then, setting L_i=Σ_{j≠i} Pr(j∈S | i∈S)c_ij/a_i,
$$
\alpha(G)\ \ge\ \sum_i p_i a_i f(L_i),\qquad
f(t)=\begin{cases}1-t/2&0\le t\le1,\\1/(2t)&t>1.\end{cases}
\tag{1}
$$
In particular f(t)≥1/(1+2t). This works with overlapping banks if equality of two sampled physical vertices counts as a conflict in the cross graph; first work with labelled copies, then project injectively.

**Proof.** Independently thin active roles at rates θ_i=min(1,1/L_i), interpreted as 1 for L_i=0. For every active pair delete a minimum vertex cover of its cross graph; by König's theorem its size equals the matching size. Delete the union, which leaves a stable set. The expected number left is at least
$$
\sum_i p_i a_i\theta_i-\sum_{i<j}\Pr(i,j\in S)c_{ij}\theta_i\theta_j
\ge \sum_i p_i a_i(\theta_i-L_i\theta_i^2/2).
$$
The inequality uses 2θ_iθ_j≤θ_i²+θ_j²; the final expression is (1). The reversed test gives clique ranks b_i and loads R_i.

**Composition.** If the random sets are stable and clique transversals of a cograph template represented by a join/union tree, give each leaf a positive mass w_i with Σw_i=1. For the stable transversal, keep all children of a union and randomly one child of a join, with subtree-mass probabilities; reverse the decisions for the clique transversal. Along each path the product of selection probabilities is w_i. Applying (1) to the two signs and Cauchy–Schwarz gives
$$
P(G)=\alpha(G)\omega(G)\ \ge\
\left(\sum_i\sqrt{w_i a_i b_i f(L_i)f(R_i)}\right)^2.
\tag{2}
$$
The two transversal laws need not be coupled. More generally (2) holds if any two index laws have marginal products w_i, without a tree assumption. The useful question is how to obtain laws with large total relative weight and low conditional loads, not whether all transversals are good.

**General template and entropy.** Suppose F has Astra's q-weight property: Σ(A_i B_i)^q≤1 for every nonnegative pair with A-sums at most one on stable sets and B-sums at most one on cliques. For any positive probability vector w, independently maximize Σw_i log p_i on STAB(F) and Σw_i log t_i on STAB(complement F), the polytopes of actual stable/clique selection marginals. Maxima exist, are positive on all coordinates, and their tangent inequalities imply that w_i/p_i and w_i/t_i meet the respective weight constraints. Weighted AM–GM applied to Σ(w_i²/(p_i t_i))^q≤1 gives Σ w_i log(p_i t_i)≥(2−1/q)Σw_i log w_i. Apply (1) with laws having these marginals and take weighted AM–GM on both sides to obtain
$
\log P(G)\ge\sum_i w_i\log[a_i b_i f(L_i)f(R_i)]+H(w)/q .
$
For q=1 the stronger pointwise identity p_i t_i=w_i follows: any stable set and clique intersect in at most one role, so independent draws give Σp_i t_i≤1, and Cauchy–Schwarz applied to Σ w_i²/(p_i t_i)≤1 forces equality. Every perfect template has the q=1 weight property by replication: for rational B, replicate each vertex into a clique of d B_i twins for a common denominator d. Clique number ≤d, hence d color classes (empty ones allowed), each with A-sum ≤1, proving Σ A_i B_i≤1. Pass to reals by downward rational approximation. On a finite tree of actual nested induced sets, choose a legal transition w at each node, with child sets obtained by intersecting the robust stable- and clique-minimizers. The logarithmic estimate telescopes at any stopping line: add the per-step credits H(w)/q, subtract log load penalties, and charge c log(parent order/child order) in a putative c-minimal counterexample. Expected net gain ≥0 contradicts minimality when every leaf is proper. This is a certificate, not a way to find the required tree.

A separation from maximum-over-transversals: the banks of a k-by-k rook graph are singletons; the template is the disjoint union of the k row-cliques. Choose one uniform column per row independently in the stable transversal, and one uniform row for the clique transversal. The stable conditional matching load is (k−1)/k, and the clique load is zero. Then (2) gives (k²+k)/2, whereas the maximum row load on template stable sets is k−1. Choosing a uniform permutation of columns instead yields zero loads and recovers k² exactly.

## 2. PROVEN: sharp aggregate bound and matching-weighted tests

If all k banks are eligible at once, put T=Σ a_i and β=(Σ_{i<j}c_ij)/T. Then
$$
\alpha(G)\ge T\,\frac{\beta^\beta}{(1+\beta)^{1+\beta}},
\tag{3}
$$
where the factor at β=0 is one. To see this, before activating banks fix each pairwise minimum cover. A sampled vertex receives a tag j if it belongs to its cover against bank j. Keep banks independently with probability p; keep a sampled vertex only if its bank is active and none of its tagged banks is active. The survivor set is stable. Uniformly averaging over the T sampled vertices and sample outcomes, the mean tag count is at most β. Jensen for d↦(1−p)^d gives lower bound Tp(1−p)^β. Optimize over p (or take p→1 for β=0).

The asymptotic factor 1/(eβ) for β→∞ is sharp. For k banks each consisting of the t^(k−1) words on [t] indexed by the other banks, put a cross edge iff either word has symbol 1 in the coordinate of the opposite bank. With a=t^(k−1) and t≥2, each pair has a cover of 2a/t vertices (the special vertices) and a matching of that size by matching the specials on either side to distinct opposite normals. Thus β=(k−1)/t. A stable set using ℓ banks has at most aℓ(1−1/t)^(ℓ−1) vertices, attained by excluding the special coordinates against those ℓ banks. As t→∞ and k/t→∞, the maximum is asymptotic to at/e, agreeing with (3). In particular one cannot in general replace f(L_i) by 1/(1+L_i) in (1), even for equal banks and all indices eligible: L_i=2β and the proposed stronger lower bound would exceed the true rank by an asymptotic factor e/2.

Here is a way to bound the costs c_ij without charging every edge and without a pointwise guarantee on every edge. Fix stable shores with e cross edges and a maximum matching M of size m. A test marks each actual edge f with probability p_f. Assume each test marks at most b edges of any induced matching, for fixed b>0. Form the conflict graph C on M by joining two matched edges that have any additional cross edge, with D_f the conflict degree. Every independent weight sum of p_f is at most b by averaging tests. The local minima of a random permutation of C are independent, hence Σ p_f/(1+D_f)≤b. Cauchy–Schwarz and Σ(1+D_f)≤2e−m give
$$
\left(\sum_{f\in M}\sqrt{p_f}\right)^2+b m \le 2b e.
\tag{4}
$$
This remains true on random stable shores. Normalize the expected counting measure of M by E m>0 to obtain its edge law ν; include the sample in the edge address if tests depend on it. Put γ=E_ν sqrt(p_f). Taking expectations and using Jensen gives γ²(E m)²+b E m≤2b E e. With disjoint banks of density d_ij and independent packed stable samples having inclusion probabilities at most a_i/(r|B_i|), E e≤r^(−2)a_i a_j d_ij. Thus one may take
$$
c_{ij}=\min\{a_i,a_j,r^{-2}a_i a_jd_{ij},r^{-1}\sqrt{2b a_i a_jd_{ij}}/\gamma_{ij}\}.
\tag{5}
$$
Ignore the last term if γ_ij=0. The stable sample exists if every subset of ≥(1−r) of its bank has stability number ≥a_i: pack disjoint a_i-sets until at least an r-fraction is covered. Dual construction for cliques.

**Conditional scale consequence.** In an all-stable k-bank packing, suppose Σ_(i<j)d_ij/γ_ij² = o(1) with r bounded below and b bounded above. From (5) and Cauchy–Schwarz across pairs,
Σ c_ij ≤ r^(−1)√(2b) (Σ d_ij/γ_ij²)^(1/2)(Σ a_i a_j)^(1/2) = o(T).
Then α(G)≥(1−o(1))Σ a_i. In particular with mean pair density O(y), k comparable to y^(−a), γ_ij≥y^c and a+c<1/2, the budget holds. If banks have widths at least y^D z and hereditary stable rank exponent s, the robust sizes have a_i≥constant·y^(Ds)α(G); this contradicts the preceding bound when a>Ds (for fixed parameters). No bound furnishing γ_ij for arbitrary H is proved here.

## 3. PROVEN: a simultaneous spread law on actual cores

Let Q have q≥1 vertices. Suppose every subset of a bank U of order >R contains an induced Q, and m=|U|≥2(R+1). There is a law on induced Q-copies with, for every j≥1 and every fixed set S of j vertices,
$$
\Pr(S\subseteq\operatorname{image}(Q))
 \le 2^j q(R+1)^{j-1}/m^j .
$$
Choose a uniform 2R+2-subset T of U, then greedily pack vertex-disjoint induced Q copies in T until at most R unused vertices remain. The pack contains at least (R+2)/q copies. Conditional on T, a given nonempty S is in at most one copy; unconditionally S⊆T with probability at most ((2R+2)/m)^j. Multiply. The factor R^(j−1) has the right order for Q a clique of fixed size q and U a disjoint union of equal large cliques: any image is confined to one component, so double-counting j-subsets inside those components forces this order for some j-pin (j≤q). If H were a least-order failure of EH and Q proper, one may take R=floor(P(G)^(1/δ_Q)) for a product exponent δ_Q for Q. This gives many true cores, not the required trace compatibility.

## 4. REFUTED: good per-role marginals imply a shared core for private banks

Let H be the graph formed by a triangle and a square sharing just a vertex p. As in Astra §4, use an oriented core pq (a square edge at p). The first role is an edge whose both ends see p but not q. The second role is an edge with opposite singleton traces to p,q. Construct a connected H-free host as follows. There are k stable banks, each of 2t labelled vertices, with k≥64 and t=k^8.
- Part A contains the first k−2 banks. Across them join only equal labels (each label makes a clique). Give each bank its own private root whose sole bank-neighbours are all members of that bank. Add adjacent markers a,a′. Let a also see precisely the first two banks and their private roots, and let a′ have no other A-neighbour.
- Part B contains the other two banks, joined by the same-label perfect matching, and their two private roots. Add adjacent b,b′, of which b sees the entire first B-bank and b′ the entire second B-bank. Add the single bridge a′b′ between A and B.

The k private roots are stable. Removing common neighbours of roots leaves precisely their designated banks (the only shared extra neighbour is a). Part A has no induced square: without a,a′, a putative square through a private root would need two separate labels in one bank and a common non-root neighbour, which is impossible; an induced square containing two roots would require a common neighbour of those roots, also impossible there. An induced square through a would have an opposite non-neighbour of a with two nonadjacent neighbours in N(a); outside the first two A-banks the only possible common neighbours are the two adjacent vertices of one label. Part B is bipartite, so has no triangle. H is connected and bridgeless, so cannot straddle the bridge, proving H-freeness.

A uniform half-sample in each bank has size t. The expected matching between any two banks with same-label links is t/2, and the normalized averaged matching law is uniform over the 2t links by symmetry. Thus the support graph is a disjoint union of two cliques and the maximum bank density is 1/(2t). Also α(G)≤4t+k+4, so k≥8α(G)/t. Use the first two A-banks for the first job and the two B-banks for the second; the two designated root cores (a,a′) and (b,b′) pass their respective job with conditional mass one. Each job has marginal success 1/2 under their uniform mixture, yet no ordered core can pass both: if it did the two jobs have zero cross conflicts and would form H. This does **not** meet the all-subset hereditary condition at small s (a label clique has rank 1 and relative size on the order of 1/t), nor does the unpadded example meet the small k^6x requirement of the path construction. It refutes a marginal inference on real banks, not EH or the use of further hereditary hypotheses. More strongly, take t=k^10 and attach k^7 extra cliques of size 2t by single bridges in a chain, using distinct bridge endpoints within each intermediate clique. Nothing creates H (a bridgeless nonclique graph). Now n=Θ(t k^7), maximum degree O(t), and the cliques cover more than half the vertices, with ordinary degrees 2t−1 or 2t; in particular k^6(1+Δ)/n→0 and the high-degree requirement of Astra B holds. The original chosen banks, laws and marginal obstruction are unchanged, and α increases by at most k^7. But the universal definition of t in Astra B fails: a filler clique has size ≥(1+Δ)/32 and stability number one. Thus even the degree and sparsity scales alone do not repair the inference.

For a separate strengthened construction satisfying the true finite path parameters, see [the common-core obstruction note](dot1-general-eh-core-obstruction.md).

## 5. PROVEN: project common-core failure down to one vertex signature

Let U contain at least δN^q true labelled injections of Q, where N=|U| and q≥1. For each of r jobs fix an edge law before choosing the core; passing means that each core coordinate has its required two-bit adjacency signature to the oriented edge, with equality disallowed. Fix 0<θ<1 and β=θ^(1/q). Then either there is a real Q-injection passing all jobs with mass at least θ each, or there are a single job, coordinate, a set A of at least δN/(2^q r) distinct vertices, and an event E in that job of mass ≥β^(q−1), such that every vertex of A has conditional mass <β for the specified signature on E.

Maintain one fixed prefix of t labels with at least (δ/2^t)N^(q−t) actual completions and all job laws restricted to prefix-compatible edges of mass ≥β^t. Since one next vertex has at most N^(q−t−1) completions, at least (δ/2^(t+1))N next vertices preserve the completion threshold for the following step. If one passes every restricted law with mass ≥β, pin it and continue. If none does, pigeonhole those actual vertices by a job they fail, and use that job's prefix event, of mass at least β^t≥β^(q−1). Completion of all q steps gives the first outcome. No independence of different role tests is used. **Limit:** suppressed 2-bit signatures on large vertex-edge rectangles need not yet give low matching costs in (5).

Another exact bridge applies on one true stable-bank sample W whose induced graph has maximum degree ≤D, after removing any vertices of a fixed labelled core. Take two roles and their actual edge sets defined by full trace cells. If both edge sets have matching size >2(D+1), one can fix an edge in the first set and choose an edge in the second matching avoiding both closed endpoint-neighbourhoods; this realizes H. In an H-free graph at least one trace-edge graph thus has a matching of size ≤2(D+1), and the endpoints of a maximal matching give a vertex deletion certificate of size ≤4(D+1). The corresponding distinct trace cells are then anticomplete, or a repeated trace cell is stable. This is only useful for rank transfer if suitable trace cells are large; that is not guaranteed by the sample argument.

**Finite regression.** The accompanying script checks the disjoint-bank rational lower bound from (1) across all labelled six-vertex graphs and all 8 templates on three two-vertex banks (262144 graph/template cases). It uses deterministic maximum homogeneous samples in each bank and explicit cross matching sizes. The bound using matching costs is strictly stronger than the same formula using raw edge counts in 158322 of those cases. This is not a Lean proof.

## 6. PROVEN: two-shore signed rectangles in a minimum-order failure

Take a least-order H failing EH, and the sparse tilted sequence used in [the pendant note](dot1-general-eh-private-leaves.md). Either H or its complement is absent in the chosen orientation; write F for that absent graph. All proper induced subpatterns have EH and are viral by [Bucić–Fox–Pham, Theorem 4](https://arxiv.org/html/2403.08303v2#S1.Thmtheorem4). Thus, on every shore of relative width at least y^D (D fixed), any fixed proper subpattern has labelled induced density ≥y^C for a constant C depending on F but not D, eventually for each fixed D. Indeed, otherwise viral sparsification at ε=y² and removal of high-degree vertices contradict the two-sign tilt lower bound y^(1+o(1)) on a polynomial-width set.

Split F into two nonempty proper induced subpatterns P,Q, with h0=|P||Q| cross bits. Given two disjoint polynomial-width shores, suppose each rectangle with both relative sides ≥ε has both sign densities ≥η≤1/2. Require the internal P and Q constraints first, giving product probability p0≥y^(2C). Insert cross bits one at a time. For the next bit fix all coordinates except its endpoints. All previously imposed constraints either do not involve these endpoints or restrict them separately: they give an admissible rectangle. Slices with a thin side contribute at most ε in total, so p_{j+1}≥η(p_j−ε). Therefore p_{h0}≥η^h0 p0−2ηε. Taking ε=y^(2C)η^(h0−1)/4 shows that for η=y^b there must be a rectangle with both widths at least ε and with one sign density <η, or else F is present. If the probability before the last bit is at least d>0, some fibre rectangle has both relative widths at least d and all crossings of the opposite sign, by exact F-freeness. This lemma guarantees one useful rectangle for each pair of shores, with any fixed error exponent b. It does not give a common multi-block choice; successive pairwise refinements can spend all the rank budget.

## 7. PROVEN: lower threshold on already trimmed pools

The §4 common-sample test in Astra can use the matchings fixed *after* the one global trim in Theorem B. Let the sampled/trimmed graph have maximum degree D, and fix that family of matchings before choosing the core. For a common core and s0 assigned jobs (repetitions allowed), remove core vertices and sort the numbers of qualifying edges as m_(1)≤...≤m_(s0). If
$
m_{(j)}>2(j-1)(D+1)\quad(1\le j\le s_0),
$
one may perform the jobs in this order. The two closed neighbourhoods of each previous edge block at most 2(D+1) edges of each later matching. Thus incompatible overlaps and inter-job edges are excluded and the common core realizes the whole forbidden graph. In particular with Theorem B's D=2^17 k³xt and pools of size at least 3t/(4k), relative mass ≥2^20 s0 k^4 x of the full pool **after excluding the core** suffices (D≥1). If r0 is fixed and k=x^(-o(1)) on the failure scale, the threshold is at most x^(1-o(1)). This does not imply analogous mass survives in a raw pool after trimming. If all role pools are nonempty but the test fails, at least two role counts are ≤2(s0−1)(D+1); one very small positive pool would be harmless.

For an actual global induced matching (no cross conflicts between any choices), the test is exact instead: partition edges not meeting the core by unordered pairs of their endpoint signatures on the labelled core. A role prescribes one class and may orient its chosen edge accordingly. Completion from the entire matching exists iff each signature type has at least as many available edges as roles of that type. If roles have separately specified pools, apply Hall within each type. In particular when target role signatures are all distinct, at every core one signature class is entirely absent in an H-free host, not merely low-mass. How criticality turns this exact absence into a useful large cut remains open.

## 8. PROVEN: almost all vertices touch many edges of one maximum induced matching

Let M be a maximum-cardinality induced matching of G, with A=α(G), W=ω(G), P=AW. For D⊆M of size d, the set U_D of vertices whose closed neighbourhoods miss the endpoints of M\D contains no induced (d+1)-edge matching; otherwise replace D and augment. A graph of clique number at most W with no induced (d+1)-edge matching has chromatic number at most W^(2d). For d=0 it is stable. For d≥1, take a maximum clique. External vertices missing exactly one clique vertex occupy a stable class with that vertex: two adjacent such vertices would enlarge the clique. Assign every other vertex a pair of missed clique vertices; the graph on that class has no induced d-edge matching because the missed pair adds one. Induction uses W+binom(W,2)W^(2d−2)≤W^(2d). Thus |U_D|≤AW^(2d).

As |M|≤A, for every integer d≥1 at most (d+1)P^(2d) vertices have closed neighbourhoods meeting at most d edges of M: sum the preceding bound over all D of size at most d. Along a hypothetical failure with P=n^o(1), choose d=floor(log n/(5 log P))→∞. Then all but n^(0.4+o(1)) vertices meet more than d matched edges in a single actual induced matching. One may also preserve an already chosen induced matching by using a maximum matching in the outside of its closed footprint and applying the argument there. The result controls contact multiplicity, not the signs of those contacts or their uniqueness among multiple roots.

## 9. PROVEN: broad-bank normal form without private-path pruning

Partition n vertices into k disjoint banks of size floor(n/k), dropping leftovers. Let T=floor(n/(4k²))≥1. Repeatedly inspect the current banks. If a pair is nonempty but has ordinary maximum cross matching <T, delete a minimum cross vertex cover from the two banks. This costs fewer than T vertices in each incident bank and makes the pair permanently anticomplete. There are at most k−1 such deletions per bank. Final widths are at least n/(2k), and each remaining nonempty pair has a fixed T-edge matching. If G has product inheritance with exponent s, the support graph of nonempty pairs has α≤(2k)^s: the ambient product dominates the sum of products on any anticomplete block family, each of relative width at least 1/(2k).

For one true labelled core and s0 assigned edge jobs, allowing repeated support pairs, exclude core vertices. If each role marks >2(s0−1)(Δ+1) edges of its fixed matching, sequential choice succeeds using two closed neighbourhoods per previously chosen edge. Thus, writing y=(1+Δ)/n and assuming n≥8k², mass >16s0 k²y on each broad matching is sufficient. There is also a cover statement without restricting to the chosen matchings: if greedily picking true marked edges across all passing-edge pools gets stuck, the entire passing-edge graph of the failed role has a vertex cover of size at most 2(s0−1)(Δ+1), consisting of the closed neighbourhoods of earlier selected endpoints. This creates a deletable hole for that one core and one role, not a simultaneous choice of a core where all pools pass. Unlike the private-root-bank construction, this reduction does not make any prior positive attachment to a root. **Crucial limit:** if a role requires adjacency to one fixed core vertex, at most Δ edges in any matching can pass that role, charging each passing matching edge to its distinct endpoint in the required neighbourhood (even if orientation can be chosen). Therefore the uniform threshold >2(s0−1)(Δ+1) is vacuous for two or more jobs when any role requires a positive attachment. The normal form and the failure-cover conclusion are valid; lower the cost by bounding *local* conflicts or by using the already-trimmed setup of §7, not by applying this global-degree threshold to general H.

## OPEN

Derive either inexpensive matching penalties as in (2)/(5), or joint trace mass for one true core, from H-freeness and hereditary rank information. The obstruction in §4 retains genuine neighbourhood banks and high separate marginals, and shows why additional structure is necessary. A large number of paths alone is not that structure. The proofs here are on paper; no Lean formalization of this round is claimed.
