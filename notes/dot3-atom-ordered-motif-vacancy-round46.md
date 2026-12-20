# Reassembling narrow true banks: atom-ordered motif trees

**PARTIAL.** This is an actual narrow-role assembly theorem with no reapplication of the universal scope gate to a conditioned thin fiber. It uses real signed contacts on the original broad banks and the fixed-age weighted omission norms. It is not a theorem about the missing arbitrary non-tree cross signs.

## 1. Quantitative vacancy lemma

Work on the original entropy owner and weights \(f_x=u_xv_x\ge K\mu_x^s\), \(K=e^{-\xi}p^{-\xi}\), largest atom \(M\le p^{-(1-o(1))/s}\). Every justified fixed present motif \(T_i\) has its own fixed true omission norm \(Q_i\): a true stock omitting it has \(\sum f_x^{Q_i}\le1\). Fix a finite rooted tree of pairwise disjoint actual banks \(B_i\) with such motif at each node, and a requested constant sign on each tree edge. At ordered parent-child pair i,j assume every actual atom in \(B_i\) is at least each atom in \(B_j\), and every physical x in \(B_i\) has the true desired sign into old relative mass at least \(\kappa_{ij} f_x\) of the WHOLE \(B_j\). Require \(\mu(B_j),\kappa_{ij}\ge M^{o(1)}\); here this means their negative logs are \(o(\log(1/M))\) for the fixed tree. Fixed inverse powers of p satisfy it. There is no lower requirement on the width of a subsequent signed neighbor stock.

Call a copy of \(T_i\) capable if, for every child j, the actual intersection in \(B_j\) of all its desired signed neighborhoods contains a capable copy of \(T_j\) (leaf copies automatically capable). For each i there is a fixed exponent \(Q'_i\) and a bound \(R_i=M^{-o(1)}\) such that **every** actual \(W\subset B_i\) omitting capable copies has
\[
                        \sum_{x\in W} f_x^{Q'_i}\le R_i.       \tag{1}
\]
The exponents depend only on the finite chosen tree and justified motifs. For a leaf take \(Q'_i=Q_i,\ R_i=1\).

For the induction, fix i and put \(\tau=\min_{x\in B_i}\mu_x\le M\), so there are at most \(1/\tau\) actual parent labels and all child atoms are ≤τ. For each child independently take \(L>|T_i|+2\) real IID samples from its original conditional bank prior. Keep parent labels of W having correct actual sign to every sample in every child. Then
\[
 {\mathbb E}\sum_{\text{surviving }x} f_x^{Q_i}
       \ge \left(\prod_j\kappa_{ij}^{\,L}\right)
                 \sum_{x\in W} f_x^{Q_i+L d(i)}
\]
where \(d(i)\) is its number of children. These are probabilities of tests against chosen actual samples; no assertion of conditional child-independence in a completed assignment is used.

For a fixed actual parent motif tuple to be bad in child j means its TRUE common signed stock there omits a capable motif. By induction and pointwise floor, such a stock has old mass at most
\( R_j K^{-Q'_j}\tau^{1-sQ'_j}\).
Its relative mass in \(B_j\) is \(\tau^{1-o(1)}\), since the width factors and \(R_j,K\) are \(\tau^{-o(1)}\), and exponents fixed with \(s\to0\). The chance the bad tuple survives is at most \(\tau^{L(1-o(1))}\). There are at most \(\tau^{-|T_i|}\) tuples per child, and total survivor norm at most \(1/\tau\) in any outcome; hence the entire contribution to the expected survivor norm on histories with ANY bad surviving tuple is \(o(1)\). If the displayed expected lower bound exceeds 2, some history has survivor norm >1 and no bad surviving tuple. It has a real copy of \(T_i\) by true omission norm; all of its actual signed common child stocks hold capable children, contradiction. Take \(Q'_i=Q_i+Ld(i)\) and \(R_i=2\prod_j\kappa_{ij}^{-L}\).

When the root stock has mass \(M^{o(1)}\) in the same sense, the old pointwise floor yields \(\sum f_x^{Q'_{\rm root}}\ge K^{Q'}\mu(\mathrm{root})M^{sQ'-1}\gg R_{\rm root}\). Select one capable root and recursively select actual capable children. Distinct bank labels and the required full signed join or antijoin on EVERY tree edge hold at once, with arbitrary true induced motifs on nodes. Non-tree pairs have not been tested.

## 2. Why this is available inside the audited universal scope

On [Dot-2's exact 2s-local universal support](https://github.com/redlydi/Erdos-Hajnal-Research/blob/92c2824eaadc2249b3af197fc6927b046e6e0edc/notes/dot2-round27-audited-universal-mixed-scope.md) of old width \(\ge p^{-O(\xi/s)}=M^{o(1)}\) in the sense above (the upper atom ceiling suffices), partition by actual old atom order into a fixed number of comparable nonempty banks. Order parents before children, so each path uses decreasing atoms. Prepare children FIRST, then trim each parent from the finitely many bad-source rows for its already fixed child banks. The audited all-disjoint property with \(k=e^{c/s}\) costs at most old support mass/k per parent, and every bank keeps a fixed fraction. Targets meet its wide-probe floor at this initial step. Desired per-row contact fractions ≥\(\eta/k^2\) times the locally normalized rank imply ≥that constant times the ORIGINAL \(f_x\), since the local stable/clique scales are ≤1 before normalization and original singleton weights≤1. Thus (1) can now assemble true motifs down to superpower-thin CONDITIONED physical fibers. No universal criterion is reapplied to one of these fibers.

## 3. A restricted mixed-role extension and its exact obstruction

For a single parent with multiple children, one can assign heterogeneous signs within the source in the following case. Let the active motif \(T_+\) be chosen in one atom-heavy source, whose per-target signs may differ among targets but are uniform over its own vertices. Provide a disjoint atom-heavy reserve \(A_-\) of old mass \(\gg (L\,d+|T_+|)y\) for a second present motif \(T_-\), asking it to be anticomplete both to \(T_+\) and to ALL chosen target motifs. In the DRC sample test, delete from the reserve the TRUE closed neighborhoods of all sampled target labels (cost≤\(L\,d(y+M)\)) and after choosing \(T_+\) delete its true closed neighborhoods as well. A broad surviving reserve contains the desired \(T_-\) by omission norm. When union-bounding bad source tuples, test combined tuples of \(T_+\) and \(T_-\) with their DIFFERENT required signs; there are at most \(\tau^{-(|T_+|+|T_-|)}\) with \(\tau\) the minimum atom of both sources, and the same proof works with L above that total plus two. On a correct sample history, every selected source label (both active and reserve) passes the actual sample signs; every final child motif is found in the true mixed common neighborhood of this SAME combined source. This does not equate independently chosen source tuples.

The central limit remains: requiring TWO active source subfamilies with different positive-role profiles no longer gives the single-survivor norm expectation from per-row contacts. In a true Cartesian transversal, \({\mathbb E}\prod_i\sum_{x\in A_i'}f_x^{Q_i}\) involves the actual common signed intersections of several source rows against the SAME samples, not a product of the separate survivor expectations. Replacing it by that product is precisely the unproved strict-overlap step. Also a non-tree negative guard may remove \(O(y)\), whereas a signed common child fiber can be much smaller than y; pruning the old broad bank is legitimate but says nothing about a particular already conditioned fiber. Thus narrow-role reassembly is solved for this actual tree/mixed-reserve class, not for arbitrary \(H\), arbitrary non-tree signs or cyclic compatibility. No Lean compilation.

