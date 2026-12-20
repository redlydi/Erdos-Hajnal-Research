# Exact threshold-miss closure for grouped overlapping ports

**PARTIAL for arbitrary fixed index type.** This extends [Dot-2's separated missed-role probe](https://github.com/redlydi/Erdos-Hajnal-Research/blob/31f0541ec2bb1b19d8888ac51ed076667b6d009b/notes/dot2-round26-probe-closure-and-rank-capped-donors.md#1-main-exact-closure-a-broad-separated-missed-role-class-is-impossible): genuinely overlapping positive requirements CAN be served by one actual default, provided their complete positive role profiles agree. The proof pays every remaining bad edge by deletion of genuine vertices. It neither supposes that independently requested donors coincide nor assumes that overlapping nonidentical profiles agree.

## Hypotheses, all on original labels

Work in an original normalized entropy owner in its sparse orientation \(y=1/p\), largest original atom \(M\le p^{-(1-o(1))/s}\), original u,v, rank caps 1 and \(f_z=u_zv_z\ge K\mu_z^s\), \(K=e^{-\xi}p^{-\xi}\). Let J be any justified fixed index of order f for which the negative relaxed lift is absent in this physical owner; this is precisely the fixed-index finite-age input of Dot-2. Let \(B_1,\ldots,B_f\) be a true exact disjoint Cartesian J-product and let D be a true exterior scope of old mass \(\mu(D)\ge p^{-\beta}\), fixed \(\beta<1\). Suppose a fixed nonempty independent set S of roles has the following properties.

1. For each x∈D and j∈S, its true positive fraction in \(B_j\) is at most \(\varepsilon<1/(|S|+1)\). This need not be zero. Every x hits every role outside S.
2. Partition S by identical outside-S neighbor profiles into \(S_1,\ldots,S_g\). The DISTINCT profiles are pairwise DISJOINT. Empty profiles are allowed (one group). Every \(j\in N_J(S)\) has true hit fraction at least \(p^{-A}\) from every x∈D, fixed A. Thus each positive default j is demanded by exactly one whole group \(S_i\), not by one donor per edge.
3. For each j outside \(S\cup N_J(S)\), every list of at most \(|S|+1\) actual D rows has a genuine common nonneighbor in \(B_j\). As in Dot-2, this holds after losing original D mass \(O_f(y)\) if each pertinent row's true positive fraction is trimmed to <\(1/(|S|+1)\), by Fubini/Markov. The removal is an actual one from D, not a row or atom transplant.
4. Optionally require specific fixed justified PRESENT motifs \(T_i\) of order \(|S_i|\) on the replacements of each group. They have their fixed inherited omission norm exponents \(b_i\) for true actual stocks. The relaxed lift itself does not demand those intra-group bits. Without the option one may instead ask merely for \(|S_i|\) distinct actual neighbors, using the simpler neighbor-count estimate.

**Theorem.** Under these conditions either a genuine negative relaxed lift occurs, or there is a strict rank contradiction on G. In particular these broad weak-miss classes do not exist on an unliftable normalized owner.

## Exact selection and quantitative proof

If \(N_J(S)\ne\varnothing\), do the actual dyadic fraction binning and real IID marking of Dot-2 §1 in every relevant bank. Briefly, a fixed dyadic bin per coordinate loses at most \(\mathrm{poly}(\log p)\) in \(\mu(D)\); choose \(O_f(1/a_j)\) independent markers from its physical \(B_j\) where \(a_j\) is the bin lower fraction. Empty success and more than a fixed L successes have total failure probability at most \(1/4\) by choosing the constants. Fix one actual marker system, keep its successful donors, and form cells by their exact binary words. The number of cells is fixed-power in p. Discard cells below \(p^{-D_0}\) with \(D_0\) fixed sufficiently large, and select cells with pairwise disjoint positive marker supports in EVERY watched coordinate. Each greedy step removes at most \(f L y\) original mass as each positive support marker has actual open degree ≤y. There are thus \(m\ge p^{1-\beta-o(1)}\) selected real cells, each of actual width ≥\(p^{-D_0}\). Marker occurrences may repeat within a list; disjoint INDEX supports still imply opposite true bits to any chosen actual marker of one cell.

Fix actual x in one selected cell. An OTHER cell is strong for x if \(N(x)\) inside it contains all the finitely many requested motifs, or ≥\(|S|\) distinct labels in the simpler version. If x has g distinct strong foreign cells, assign one to each group, and choose actual neighbors \(y_i\) within its exact requested motif, indexed by i∈S. For each default \(j\in N_J(S)\), choose ANY positive marker from the cell serving its unique group. EVERY replacement of that group sees the actual same marker, all other group replacements and x miss it. For each \(j\in S\), the \(|S|+1\) true \(\varepsilon\)-neighbor fractions have union <1, so choose one actual common nonneighbor in \(B_j\). This is sufficient precisely because J[S] has no positive edges. For the other defaults use hypothesis 3. For each \(j\notin S\) choose a genuine neighbor \(b_j\in B_j\) of x, distinct from its negative default; for \(i\in S\) use \(b_i=y_i\). All original Cartesian bits between bank replacements/defaults are already exact, and all donor replacement/default bits are checked above. A genuine relaxed lift is obtained with the SAME real apex and the SAME defaults for everyone; cross-group replacement bits remain free. Therefore each x has at most g−1 strong FOREIGN cells.

Use the true equalized stable packet law in each selected cell C, with independently drawn whole packets of expected rank \(b_C=(1-s)K\mu(C)^s\) and weighted inclusions \(b_C\mu_z/\mu(C)\). Independently activate each cell with probability 1/g, retaining packet vertices only if no truly strong foreign cell of that vertex is active. The survival probability conditional just on this fixed vertex's activation is at least \((1-1/g)^{g-1}\) (for g=1 keep all). An edge surviving activation must be weak between its real cells, in at least one direction (indeed both). For the simpler version, weak \(x\to C\) gives fewer than \(|S|\) actual neighbors in C, and
\[
  \sum_{z\in N(x)\cap C}\mu_z/u_z\le |S|K^{-1}M^{1-s}.
\]
In the motif version the actual fiber W omits some \(T_i\); using \(u_z\ge f_z\) and the true omitted-type norm,
\[
   \sum_{z\in W}\mu_z/u_z
       \le K^{-(b_i+1)}M^{1-s(b_i+1)}
          \sum_{z\in W} f_z^{b_i}
       \le K^{-(b_i+1)}M^{1-s(b_i+1)}=p^{-\omega(1)} .
\]
This is a fixed finite list; it is uniform in x and C. For each surviving weak cross edge delete its cheaper OLD u endpoint. For a fixed ordered cell pair C,C', using their two original independent whole packet laws (drop activation factors in an upper bound), the expected total bill is at most
\[
 \frac{b_C b_{C'}}{\mu(C)\mu(C')}
     \sum_{x\in C}\mu_x
        \sum_{z\in N(x)\cap C'\ {\rm weak}}\frac{\mu_z}{\max(u_x,u_z)}
   \le \frac{b_C b_{C'}}{\mu(C')}\,p^{-\omega(1)}.
\]
There are only polynomially many physical cells, all widths fixed-power, so the real union of deletions costs o(1). The expected remaining actual stable rank is at least \(m\min b_C/(eg)-o(1)>1\), contradiction. This uses no density-to-cover shortcut.

If \(N_J(S)=\varnothing\), there is one group and no probes are needed. Actual induced D cannot have every row's true positive D-fiber omit a specified motif: the omitted-type bound gives its actual \(\mu\)-mass ≤\(K^{-b}M^{1-sb}=p^{-\omega(1)}\), contrary to true local regularized-degree floor \(y_D\ge e^{-1}y\mu(D)^\lambda\) when the atom is also tiny. In the distinct-neighbor version use bounded neighbor count and the maximum atom instead. One real row and its motif in D now give the lift using the same actual common-nonneighbor choices.

## Precise limitation

The new clause genuinely serves multiple donors at one shared positive default without ever pretending that separate positive witnesses imply intersection. It works because a class is deliberately supplied from ONE actual marker cell. If two demands overlap without being identical—for instance defaults demand \(T_1=\{1,2\}\) and \(T_2=\{2,3\}\)—this grouping can neither keep the shared demand and separate the forbidden bits, nor repair an edge internal to S. Alternately assigning one of the classes loses at least one truly required bit. Neither the global mixed scope nor a collection of separate pair flows makes these profiles equal or disjoint. Thus this closes a larger conditional missed-role family, not the general arbitrary-H gate. No Lean compilation.


## First nonidentical overlap reduces to a true local corner, not merely two nonempty words

There is a precise alternate normalization of the probes that exposes the first unresolved pattern. In each relevant coordinate, after dyadic binning with neighbor fraction in \([a_j,2a_j]\), use one marker if \(a_j\ge1/4\) and \(\max(1,\lfloor 1/(2a_j)\rfloor)\) otherwise. For any fixed actual donor the probability of EXACTLY ONE hit in that coordinate is bounded below by an absolute positive constant: in the second case the mean is bounded away from zero and is at most 1, with individual probability ≤1/2; the one-marker case is immediate. Marking is independent across watched coordinates conditional on the actual donor. Fix one actual marker system that retains a constant fraction of the binned D where every coordinate has EXACTLY ONE hit. Each retained row has an actual code whose j-th value is the occurrence index of its unique true positive marker in \(B_j\). Every single-coordinate fiber has old mass at most y. The cells may be thinned as before; no product assumption is imposed on the code law.

For independent S, a sufficient true local test at an actual apex x is now the following finite colored incidence pattern. For every watched j choose a marker index \(\ell_j\ne\mathrm{code}_j(x)\). Choose distinct actual \(y_i\in N(x)\cap D\) such that
\[
  \mathrm{code}_j(y_i)=\ell_j
             \quad\Longleftrightarrow\quad i\in N_J(j)\cap S .
\]
Then choose those SAME real markers as defaults. The missing-role weak bounds, other guards and Cartesian bits give the actual relaxed lift exactly as above. If several choices use the same code cell, genuinely distinct neighbors must be supplied in that cell; a name is not a label.

For the first partial overlap, \(S=\{1,2,3\}\), with exactly two watched coordinates a,b satisfying \(N_J(a)\cap S=\{1,2\}\) and \(N_J(b)\cap S=\{2,3\}\), there is an exact target template in ONE local code graph. Take the bipartite graph of the two code coordinates of ACTUAL neighbors \(N(x)\cap D\), discarding edges whose left or right coordinate equals x's corresponding code. A three-edge path in this graph can be written
\[
        (A,b'),\quad(A,B),\quad(a',B),\qquad a'\ne A,\ b'\ne B .
\]
Its three edges are distinct realized code cells of true neighbors of the SAME x. Select one real neighbor for each replacement. Markers A and B have exactly the required overlapping presence vectors and miss x. Thus the relaxed lift occurs. Conversely for the purpose of this test, if the index is unliftable, this local code graph has no ordinary three-edge path, so every nonempty component is a star (an edge with both endpoints of degree≥2 would already yield the path). The test cannot be bypassed by claiming that two touched code coordinates are independent. Globally, arbitrarily many tiny code cells may lie on a matching, with both coordinate max atom masses as small as desired, and give no corner at any level. The missing next inference must use original rank/graph constraints to defeat such local star or matching structure; it does not follow from the number of codes or the per-marker degree cap.

For more than two overlapping default coordinates the corresponding exact target is a fixed incidence pattern in the actual hypergraph of NEIGHBOR codes of one x—not in the union of separately available code words. This exposes the higher-order compatibility obligation without asserting it follows from the present entropy theorem.

