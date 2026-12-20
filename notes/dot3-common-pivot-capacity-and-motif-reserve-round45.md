# Common physical ports: capacity saturation and original mixed-motif reserves

**PARTIAL.** Two clauses of the arbitrary-pattern interface are now precise: joint positive contacts at one original port can be forced far beyond a single wedge, and the audited mixed-scope gate supplies true internal motifs on the same actual light donor. Neither clause factors the cross signs after those choices.

## 1. Saturating repeated positive contacts at the same actual port

Let \(I_1,\ldots,I_k\) be disjoint genuine stable packets in the original normalized graph, with old stable weights u and total \(U=\sum_{z\in\cup I_i}u_z\); the stable rank of the whole graph is ≤1. Use only these real labels and their true positive bits. For any positive integer R and \(0<\epsilon<1\), one can assign to all but at most
\[
           \frac{eR(R+1)}{2\epsilon}                         \tag{1}
\]
of u-weight a simultaneous list of R actual distinct positive neighbors in R DIFFERENT foreign packets. The center is the same actual vertex in all entries. No constraint is imposed on the edges among the R neighbors. If the packets are the failed-role packets at one old apex x in the diffuse-product atlas, all endpoints, centers included, miss this very x.

Here is a stronger flow statement and proof. Initially no physical label has any banned bank. At step i retain as auxiliary allowed positive pairs the true edges between vertices neither of which has banned the other's bank in a previous step. The bans never edit the graph on which any rank is evaluated. Every vertex names at most \(i-1\) banned foreign banks at this point. Let S be any stable set in that auxiliary graph; each actual positive pair in S is forbidden by at least one of its endpoints. Mark each bank independently with probability 1/i and retain a label of S only when its own bank is marked and all of its named forbidden banks are unmarked. This is a true stable set and each vertex is retained with probability at least \(1/(ei)\) (i=1 keep everything). Hence the auxiliary maximum stable weight is at most \(ei\).

Take a maximum fractional matching of the allowed edges with capacities \(u_z\) at real endpoints. Its dual is a true fractional vertex cover. Rounding prices ≥1/2 gives an auxiliary vertex cover of weight at most twice the flow mass; alternatively this follows directly by fractional matching LP duality. Hence the deficit of total endpoint incidence from U is at most \(ei\). In particular all but \(ei/\epsilon\) original u-weight has incident flow degree ≥\((1-\epsilon)u_z\). Choose for each vertex with nonzero incident allowed flow ONE positively supported neighbor and name that neighbor's bank as its new forbidden bank. These choices may be adaptive and asymmetric. It remains a genuine graph statement: adding a ban merely discards certain auxiliary edge candidates, and the new maximum flow is computed afresh on the original labels allowed then. Intersect the actual sets with high incidence over all steps; the sum of deficiencies is (1). List the chosen actual neighbor at each step. Earlier selected foreign banks remain forbidden, which proves simultaneous distinctness. This is not a product of marginal endpoint laws for an already specified motif.

In R44's p-wide comparable banks, exact packet laws have expected total \(k\,p^{-o(1)}\); fix a draw with at least that rank. For \(R\le c\sqrt U\) with c fixed sufficiently small and \(\epsilon=1/2\), the lemma gives true polynomially many foreign positive banks at most centers BY ORIGINAL u-WEIGHT. This exceeds a constant-degree wedge but cannot prescribe that the leaves are pairwise nonadjacent. Following the original row cap trimming in the induced-wedge proof, one may add any fixed number of negative leaves that are nonadjacent to all currently selected labels, choosing them from distinct fresh entire banks: each old selected row has summed cross-positive relative degree at most \(\sigma=o(1)\). This yields an actual mixed star with unconstrained POSITIVE-arm chords, rather than a full induced star theorem beyond the R44 prescribed wedge. In particular no array of local orientations is identified with a globally prescribed signed pattern.

## 2. A simultaneous mixed-motif reserve on the same donor

Let \(U=P\sqcup L\), \(\mu(U)=w\), be an actual good mixed scope from the [R45 entropy audit](dot3-universal-mixed-scope-audit-round45.md). Allow general parameters \(\eta,\omega>0\): for any family of at most k true light probes of mass at least \(\omega w\), all but at most \(\eta w\) mass of P simultaneously has both true sign degrees into them at least \(\kappa w u_x\) or \(\kappa w v_x\), according to sign. This parameterization follows from the same proof: a largest assigned cold class has mass at least \(\eta w/(2k)\); choose balanced trimmed shores of width \(\asymp w/X\) with \(X=\max(k/\eta,1/\omega)\), the gain/entropy ratio is at least \((1/5)/(1+\log(CX))\), and \(\kappa=p^{-2K}/(C X)\). The original branch-atom check requires \(M=o(\tau/X)\). In particular \(X\le e^{c/\xi}\), c fixed small, gives a p-wide good scope from a fixed-width root in the hard regime (and can make both η and ω small compared to a constant). This is still not η or ω polynomially small in p with p-wide cutoff when \(\xi\log p\to\infty\).

Take finitely many actual source stocks \(S_j\subseteq P\), each of mass at least \(\eta w+p^{-D}\) with D fixed, and choose a sign and a fixed justified present motif \(T_j\) for each. Let \(f_x=u_xv_x\); by fixed-age relative omission the true subsets that omit \(T_j\) have \(\sum f_x^{b_j}\le1\) for a fixed finite exponent \(b_j\). Write \(V_j(y)=\{x\in S_j:xy\text{ has the required actual sign}\}\). For every fixed B>0, the actual bad light stock
\[
  L^0_j=\{y\in L:\sum_{x\in V_j(y)} f_x^{b_j}\le p^B\}
\]
has mass <\(\omega w\), provided \(w\) is p-wide and \(\kappa\ge p^{-D'}\) for fixed D'. If its mass were at least \(\omega w\), use it as one true probe. The successful heavy rows in \(S_j\) have true mass ≥\(p^{-D}\). Integrating the actual indicator of incidence gives
\[
 p^B\mu(L^0_j)
    \ge\sum_{x\in S_j \cap\mathrm{good}} f_x^{b_j}
                    \mu(N_\pm(x)\cap L^0_j)
    \ge\kappa w\sum_{x\in S_j\cap\mathrm{good}} f_x^{b_j+1}
    \ge\kappa w K_0^{b_j+1}p^{-D} M^{(b_j+1)s-1}.
\]
The right side exceeds every fixed power of p by the original atom cap, contradiction. Here \(u_x,v_x\ge f_x\) by feasibility at singletons; all sums use original labels, and \(L^0_j\) is not edited.

Thus except for the sum of these old light exceptional masses, the SAME actual donor has a true full-age stock for each prescribed sign & source and a polynomially large moment reserve. Deleting ≤\(p^B-1\) actual vertices leaves that motif present, so one can greedily pack polynomially many actual disjoint copies around the same donor. The sources need not be disjoint for this bounded-label removal. However one old vertex's entire neighborhood may remove an unbounded number of potential labels, even if its old mass is small; the reserve is NOT a certificate that prescribed foreign nonedges survive deleting neighborhoods. Nor does the lemma place a source inside a p-narrow exact role bank: the condition \(\mu(S_j)>\eta w\) is essential in this proof. In particular the unweighted counterfixture with all donor positive neighborhoods true cliques in the heavy shore cannot pass the original normalized gate, but ruling it out still does not prescribe arbitrary cross signs.

## 3. Exact remaining condition

The first proof gives simultaneous repeated positive port capacity, even with no favorable independence of the roles. The second gives significant control of INTERNAL signs within each one-sign fiber at a shared true donor. Neither gives a lower bound for a prescribed mixed tuple across those fibers, or a signed profile of the several positively chosen partners once their real identities have been synchronized. Forcing that additional signed compatibility or paying its actual failure remains the arbitrary-H gap. No Lean compilation or full proof claimed.

