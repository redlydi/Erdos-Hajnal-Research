# R196 — Exact labeled-root stationarity: balanced witnesses and a fixed-H obstruction to an unconditional upgrade

**PROVEN finite characterization and conditional exact same-history theorem. NRW OPEN.** R195 gives uniform-member stationarity for every certified motif, but does not permit a prescribed nontransitive graph-theoretic role as both source and target. Dot1 R98 CP01 gives exact designated source only, and Dot2 R83 CP04 gives all designated marginals simultaneously dominated by the old prior, with arbitrarily small mass loss, not exact equality. Here an explicitly checkable balanced-witness certificate yields exact simultaneous labeled marginals on ONE hard physical state, with all original projected caps. An explicit fixed-C4-free example proves that the abstract F-free tariff certificate of R195 alone cannot give this exact upgrade, even with arbitrarily diffuse atoms and the required sampler viability. It is not a full R64 optimizer counterexample.

Sync: Dot1 3f08f63cc7edf6249a8884557391825b952ca4a3, Dot2 c0678c43c2d61c7e9cc98277d20db2de8fa67ef6, Dot3 b23753fece1132a4cf540596b75f16ef49f0ff28, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot1 R98 CP01–02, Dot2 R83 CP04,07,13. CP04 independently improves R195's labeled-role limitation for a *sub-Markov* finite schedule. CP13's local-score obstruction excludes a naive reference-debt shortcut; no R35 score is transferred to R64.

## 1. Balanced labeled witness and exact obstruction

For actual finite F and J, a balanced F witness on J is a probability K on literal labeled induced F-copies in J, all f role marginals equal to one probability pi on V(J). We may demand full support pi>0: discard unused physical labels, giving an induced subgraph of J; any J-free tariff certificate remains valid for the smaller graph, since a smaller-witness-free stock is also J-free. No virtual roles and no repeated labels.

Existence is equivalent to the following finite separation test: for every real charge vector h_i(x) (i a labeled F-role) with sum_i h_i(x)=0 for each actual x in J, some literal copy satisfies sum_i h_i(x_i)<=0. Indeed take convex hull of all copy incidence vectors in the direct sum of role spaces; it must meet the affine subspace with equal role marginals (equivalently, the linear space of equal marginals since total mass is already 1). Project orthogonally to the complement of that subspace and separate zero from a compact convex hull if infeasible. Orthogonal complement exactly consists of the pointwise zero-sum charges. Strict positivity on every copy is a finite impossibility certificate. If there are no copies, feasibility of course fails. The characterization involves equality of all role marginals, not merely pair marginals or existence of multiple independently rooted copies.

If J is vertex-transitive and has a single literal induced F-copy, randomizing that copy by uniformly random graph automorphisms gives a balanced witness with pi uniform. More generally the witness can have nonuniform pi, with no automorphisms.

## 2. Exact hard-state theorem for arbitrary fixed balanced-witness menu

For each requested labeled F in a finite menu choose a FIXED finite J=J_F with a balanced witness K and min pi_x=kappa_F>0. Suppose on a physical candidate stock there is an actual tariff ell_J in (0,1] with sum_U ell_J<=1 on every induced J-free actual subset U. This is the R184/R195 certificate, obtained in particular from any proved EH property for J using the original u,v. Do NOT infer it from EH for F. Write j=|J|>=2, d_j=2^j-1; singleton cases are identities.

Let rho be the actual original candidate probability on this stock, and assume 2 rho_x/(epsilon ell_J(x))<=1 for every x and every J, with fixed 0<epsilon<1. Set
    b_J(S)=min_{x in S}ell_J(x) prod_{x in S} rho_x/ell_J(x),
    c_J=epsilon^(j-1)/(3^j-1),
    H_J=4 d_j/(kappa_F c_J).
The old b_J caps refer to aggregate incidences over actual physical subsets S, not graph-role indexing.

Then there is ONE literal retained stock U* of original mass at least
    1 - epsilon sum_F(1+2/kappa_F),                     (196.1)
on which, for every requested F, there exists a true labeled F-copy law Gamma_F of mass rho(U*) with EVERY graph-role marginal EXACTLY rho|U*, and
    sum_{copy containing S} Gamma_F(copy)<= H_J b_J(S)
for every nonempty actual subset S of size<=f.               (196.2)
The root can be any prescribed graph-theoretic role and the next root any other prescribed role, with exact stationary old marginal after common normalization. This is stronger than approximate simultaneous marginal dominance for a finite sequence, but requires the balanced J certificate.

Proof: on each actual J-set E fix a genuine isomorphism J -> G[E] and its transported pi_E,K_E. R195 section 1 gives, on every residual with original rho-mass r>=epsilon, a genuine J-set packing mass>=c_J r obeying ALL fixed b_J subset caps (normalize the original rho, apply R184 LP witness, multiply by r^j). Seek exact weighted root-incidence equalities
    sum_{E containing x} X(E) pi_E(x)=rho_x
on current stock, with sum_{E containing S} X(E)<=H_J b_J(S). A failed LP gives real f_x and nonnegative t_S such that
    sum_{x in E}pi_E(x)f_x<=sum_{empty !=S subset E}t_S,
    sum rho_x f_x>H_J sum b_J(S)t_S.
For u>0, let I={f>u}, R={f<-kappa_F u/2}. Every J-set touching I and avoiding R has weighted average >kappa_F u/2, since each weight>=kappa_F. It hits a marked subset t_S>kappa_F u/(2d_j). Denote total original marked budget B(u). Layer cake gives
    int [rho(I) - (kappa_F/2)rho(R)]du = sum rho f,
    int B(u)du = (2d_j/kappa_F)sum b_J t.
Some threshold satisfies rho(I)-(kappa_F/2)rho(R)>H_J kappa_F B(u)/(2d_j). Remove actual I union R; charge I to this fixed layer and marks. Loss<(1+2/kappa_F)rho(I), B(u)<2d_j rho(I)/(H_J kappa_F). All I are disjoint, including across interleaved layers. If the union C of charged I for a layer has rho(C)>=epsilon, every literal J-set in C hits a recorded mark at its earliest touched deletion (all its labels survive until then, and no label lies in an R removed there or earlier/later). R195 residual witness on C with ALL original caps would have mass >=c_J rho(C), yet the union bound on marks is <=c_J rho(C)/2. Contradiction. Thus each layer charges <epsilon mass; sum gives (196.1). Finite termination yields all exact weighted root incidences on same U*. The exact total mass is rho(U*) since pi_E sums to 1.

Set Gamma_F=sum_E X(E) K_E on actual labeled F-copies. K_E has every role marginal pi_E, so the exact weighted incidence is the common labeled marginal rho|U*. Occurrence of an actual subset S in an emitted F-copy requires S subset E; the original projected bound follows from the J-layer cap. No multiplication of unrelated per-role probabilities.

The proof interleaves arbitrary other credited hard peels, exactly as R195, with fixed original bases. For a genuine history law P and k specified viable coordinates, use for each fixed actual frozen history its ORIGINAL candidate conditional rho. Peeling across coordinates incurs at most
    k epsilon sum_F(1+2/kappa_F) P(total)
on one literal shared retained record stock; original bad history visits are charged separately. Candidate condition (including actual J tariff) must hold on original good histories. On every attained good history, for prescribed labeled root i, divide Gamma_F at x_i=x by the exact row rho_x. This is a true probability kernel; for any additional distinct actual subset S its conditional occurrence is <=H_J b_J(S union {x})/rho_x<=H_J prod_S rho_y/ell_J(y). These are all partial and full introduced subset caps. ANY fixed specified next role j has exactly the same state marginal on the retained history. Thus successive prescribed labeled roles, not just uniform-member roots, are genuinely stationary for fixed finite schedules. All cross signs to the frozen original labels remain literal because all J labels lie in the same actual eligible stock. As before, separate branch chords still require actual tests. No 1/r penalty from the small surviving fiber, no assumption all F roles automorphic.

On actual R64 with rho<=D m and W from R188, certified J tariff ell_J=(uv)^k/C with fixed k gives min ell>=C^-1 W^(-2k), so viability follows from 2 D M C W^(2k)<=epsilon. Fixed menu, D and epsilon^-1 age-power imply late R64 viability by M=a^(1/s0). The conditional introduced caps are fixed age-power times prod m. The theorem supplies exact nontransitive role refresh whenever an honestly certified balanced witness J is known.

## 3. Concrete certificate beyond transitivity: F=P3

J=C4 has uniform balanced P3 law by taking consecutive triples around the four-cycle, uniformly rotating, with either fixed orientation (middle is the P3 center). C4 has an elementary EH bound, included here to make the nontransitive example self-contained.

In an induced-C4-free graph on n vertices let k=max(alpha,omega). Nonadjacent x,y have a clique as common neighborhood (otherwise two nonadjacent common neighbors complete an induced C4), hence at most k common neighbors. For vertex v of degree d_v, induced G[N(v)] has clique number<=k, so by weighted/unweighted Turan the number of ordered distinct nonadjacent pairs there is >=d_v^2/k-d_v. Summing over v counts each ordered nonedge at most k times:
    sum_v d_v^2/k <= k n^2 + sum_v d_v <= (k+1)n^2.
Original alpha<=k gives average degree>=n/k-1 by the same complement Turan. If n>=2k, sum d_v²>=n³/(4k²), giving n<=4k³(k+1)<=8k^4. If n<2k the last bound trivial. For n>=64, k>=(n/8)^(1/4)>=n^(1/8); for 2<=n<64 use k>=2; n=1 trivial. This proves an EH certificate for C4 with fixed exponent 1/8. Turan follows by the same weighted collapsing argument as R194 section 1.

Thus an actual viable R64 fiber does admit common exact P3 labeled-role stationarity under the measured C4 tariff. This uses a stronger actual forbidden-stock moment than the P3 tariff alone. A general F with a balanced J that is EH-certified, for instance an independently certified vertex-transitive supergraph, is treated by exactly the same theorem. No universal existence of such a J is asserted for arbitrary F; adding such an assumption without proof would be another unjustified gate.

## 4. Explicit impossibility of exact labeled marginals from the F tariff alone

Take an actual rooted full binary tree of L levels, numbered d=0,...,L-1. Replace each node at depth d by an actual clique of N 2^(L-d) distinct vertices (integer N>=1), join cliques completely when their nodes are comparable in the ancestor order, and leave all other pairs anticomplete. This is the comparability graph of a rooted-tree order with clique expansion, and is induced-C4-free: if x,y are nonadjacent their nodes are incomparable, so all common neighbors are in the chain of their common ancestor nodes, a clique. No induced C4. In any actual induced P3, both leaves have incomparable nodes, and the central node must be a strict common ancestor. If one leaf had the same node as center it would be adjacent to the other leaf; comparable leaves also impossible. Thus EVERY induced P3 has center depth strictly smaller than each leaf depth.

Let rho be uniform on all L N 2^L vertices; each depth has probability 1/L and each depth-d node clique has mass 2^-d/L. An induced-P3-free actual subset is a disjoint union of cliques (a shortest path between nonadjacent vertices in a connected graph would exhibit P3). Each connected component then lies along a tree chain. Its top node d is incomparable to top nodes of other components, and aggregate rho mass along that chain <=sum_{t>=d}2^-t/L<=2^(1-d)/L. Sum over the top-node antichain, whose dyadic cylinder masses 2^-d sum<=1, to conclude every P3-free subset has rho-mass<=2/L. Set ell=(L/2)rho. Then ell<=1, its sum on every actual P3-free subset <=1, and
    2 rho_x/(epsilon ell_x)=4/(epsilon L)<=1
for any L>=4/epsilon. These are precisely the abstract F=P3 certificate and viability assumptions of R195. Original maximum atom can be made arbitrarily small by increasing N. H=C4 is FIXED throughout. Nevertheless there is NO positive law on labeled P3 copies with equal center and leaf marginals on any nonempty retained substock: center depth is strictly smaller than leaf depth on every actual record. This refutes the exact labeled-marginal upgrade from the F tariff and diffuse input alone. It does NOT refute R195 uniform-member stationarity (which retains the actual motif labeling), Dot2 CP04 approximate dominance, or the full original R64 optimizer. Here ell is a certified abstract tariff, not asserted to be the R64 Gibbs price power.

Sharper: any actual law of mass g with both center and one leaf marginal dominated by rho has g<=1-1/L. Indeed actual expected leaf depth minus center depth is >=g. The two missing marginals from rho each have mass 1-g and depths in [0,L-1], so their difference in mean depth is <=(L-1)(1-g). Conclude g<=1-1/L. Equality possible without projection caps: for each d=0,...,L-2, mass 1/L, choose a uniform node at depth d and uniform actual center within it, choose one uniform actual leaf in each of its two child cliques with random orientation. Both leaf marginals are uniform at level d+1, center uniform at level d, so all role marginals <=rho. This exactly explains why an approximate sub-Markov law can exist with loss of order 1/L while exact labeled stationarity is impossible. It is not an EH counterexample.

## 5. Audit and first remaining gap

Full original ranks not reoptimized anywhere. All incidence LPs use real induced J and F copies on the same candidate stock. Weighted root separation uses min support pi and the correct negative layer-cake factor kappa/2. Old subset capacities never reset after peels. The witness condition is a concrete independent premise, not assumed for arbitrary F, and the fixed-H example verifies why dropping it from the generic tariff formulation fails. No new workers, Codex or Lean; analytic proofs and partner independent audits of R195/CP04 read directly.

The exact general NRW gap of R188 is unchanged. Need force age-power ORDINARY required-sign conditional product density on arbitrary two distinct realized pinned cofibers from the full old R64 comparisons and the genuine weak pair law (or obtain strict original score improvement). R196 handles exact labeled replay once viable fibers and balanced witness certificates are supplied. It neither creates the initial full-width pair nor changes a prescribed bank.
