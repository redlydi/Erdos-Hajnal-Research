# Sparse checks of interbank errors and a simultaneous rectangle cover

**PARTIAL.** General Erdős–Hajnal remains open. On the hypothetical normalized sequence the error graph for **every** scalar quotient has essentially maximum graph entropy, even after independent thinning at a rate below $R/b$. The test pairs can be fixed before choosing the banks or the quotient. A fixed entropy saving gives a polynomial rank ratio or an induced copy. A second result uses exact pivot products to cover both bits of every row with one list of rectangles. These conclusions leave a specific cost of combining the rectangles unresolved.

Inputs checked on GitHub (commit prefixes) are [Astra f1d257ca8a](fresh-common-roots-and-interbank-errors.md), [pivot histories](recurrent-products-and-pivot-cuts.md), [Dot-1 5190889](https://github.com/redlydi/Erdos-Hajnal-Research/blob/519088925499d6ae7d4f4ec5e9d7ac7e30d5d3a0/notes/dot1-global-crown-mixed-root-gate-and-flat-obstruction.md) and its [macroscopic branching note](https://github.com/redlydi/Erdos-Hajnal-Research/blob/519088925499d6ae7d4f4ec5e9d7ac7e30d5d3a0/notes/dot1-macroscopic-branching-and-global-crown.md), [Dot-2 61b9f18](https://github.com/redlydi/Erdos-Hajnal-Research/blob/61b9f18c62f59e465edb9f2d013dac7ae112386c/notes/dot2-exact-same-owner-and-marked-crowns.md) and the [connected-age precursor](https://github.com/redlydi/Erdos-Hajnal-Research/blob/61b9f18c62f59e465edb9f2d013dac7ae112386c/notes/dot2-connected-age-and-quotient-localization.md), [Dot-3 c378635](https://github.com/redlydi/Erdos-Hajnal-Research/blob/c378635d3d2daaacdce41e00f844024fc1cc5fa8/notes/dot3-global-edit-entropy-and-spectral-transfer-round25.md).

## 1. An error-to-rank alternative with a single entropy cost

Let $Z$ have order $z$, $p=z/(1+\Delta)$, $R=\max(\alpha,\omega)(Z)$. Let $p\to\infty$, $z=p^{\omega(1)}$, $R=z^{o(1)}$. Suppose for $s=|U|/z\ge 1/2$ that $\alpha(U)\ge s\alpha(Z)$. Fix a mixed vertex $v$ of $H$ such that $F=H-v$ has EH exponent $0<c\le1$. All logarithms are natural. Fix constants $B>a>0$, $0<e<\min(a,1)$, and sizes
$$
 k=\lfloor p^a\rfloor,\qquad z p^{-B}\le b\le z/k,\qquad
 g=ce/100,\quad q=p^{-g},\quad u=p^{-B-a-1}.
$$
Independently inspect each unordered pair of $Z$ with probability
$$
 \theta=R/(b p^{e/2}).
$$
The inspection graph is only a mask on the original labels. For **any** disjoint banks $B_i$ of size $b$ and **any** symmetric bit table $J$ on distinct indices, put $V_*=\bigcup B_i$, $n_*=kb$. Define $E$ on $V_*$ by keeping the inspected cross pairs disagreeing with $J$. No within-bank pairs enter. Put
$$
 K(E)=\inf_{\mathcal I}\frac1{n_*}\sum_{x\in V_*}\log\frac1{\Pr(x\in\mathcal I)}
$$
over laws of independent sets of $E$. Each bank is independent in $E$, so $K(E)\le\log k$.

**Theorem 1.** With probability tending to one the following implication holds simultaneously for all the choices above of banks and table at the given scales. If
$$
 K(E)\le\log k-e\log p
 \quad\text{or even just}\quad \alpha(E)\ge bp^e ,
$$
then $Z$ contains an induced $H$, or there is a subset $U$ of relative size at least $u/4$ and a rank $r\in\{\alpha,\omega\}$ for which
$$
 r(Z)>p^g r(U).
$$
The subset can be taken inside a single bank. Thus under the inherited floor with exponent $t=o(1)$ both conclusions are impossible for an $H$-free graph. Equivalently, on that sequence even these sparse tests force $K(E)>\log k-e\log p$. The exponent $g$ is fixed once $H,c,e$ are fixed. The rank ratio is relative to an actual large surviving set. It is not a new unconditional exponent relative to $z$.

**Proof.** Jensen gives $K(E)\ge\log(n_*/\alpha(E))$. For the uniform statement consider any $s\ge bp^e$ labels with assignments to the $k$ indices, and a table. Write $m$ for the number of unmasked cross disagreements on them, meaning the count in the original graph before inspection. If $Rm\ge p^{-e/4}s^2$, the probability none are inspected is at most
$$
 \exp(-p^{-3e/4}s^2/b)\le\exp(-s p^{e/4}).
$$
There are at most $\binom zs k^s 2^{k^2}$ possibilities, with logarithm $O_{a,B}(s\log p)+O(k^2)$. Since $s\ge z p^{-B}=p^{\omega(1)}$, summing over $s$ gives $o(1)$. Unused labels do not cost $k^z$. Thus for any such independent set $X$, $Rm<p^{-e/4}s^2$, simultaneously even for a table selected using the mask.

Drop intersections $X\cap B_i$ of size less than $s/(2k)$. Bin the others by powers of two up to $b$. There are at most $D=2+\lceil\log_2(2k)\rceil$ bins. One bin has total size at least $s/(2D)$, uses $l\ge p^e/(2D)$ indices and has minimum size $b'\ge s/(2k)\ge uz$. Trim to equal size $b'$, preserving at least $s/(4D)$ labels. On these actual sets the mean over unordered pairs divided by $l^2$ of $R$ times the fraction of disagreements is below $16D^2 p^{-e/4}$.

If every subset of every selected bank of order at least $uz/4$ has both ranks at least $q$ times the respective ambient ranks, apply the [fresh-root theorem, §§1–2](fresh-common-roots-and-interbank-errors.md). Its proof uses the width floor only in residual subsets of these banks (in the list assignment and the final payment). The near-full floor is needed in the ambient graph. Here $p\ge64/q$, $b'\ge64R/q^2$, and with $L=\lceil4/q\rceil$, $M=\lceil L^{1/c}\rceil$ we have $l\ge8M/q$. Choosing the displayed table and no exceptions upper-bounds the minimized truncated mean by $16D^2p^{-e/4}$. The theorem gives a lower bound
$$
 q^2/(16384M)\ \gg_c\ p^{-(2+1/c)g},
 \qquad (2+1/c)g\le 3e/100<e/4.
$$
This is impossible if $H$ is absent. Thus some actual bank subset fails its rank floor, as asserted. This uses all four physical mark pairs on a single common root before applying EH for $F$. One never adds ranks across unrelated independent sets of $E$. In particular the cost estimate is used in the direction in which it was proved.

**A usable sufficient condition with overlapping errors.** On the *inspected* errors take any list of disjoint-sided pairs $(A_j,D_j)$ covering some of the errors across their sides. Different pairs may overlap arbitrarily, and their rectangles may include correct entries. Let $E'$ be the union of errors still uncovered, $h$ binary entropy, and $a_j,d_j$ the two cardinalities. Then
$$
 K(E)\le
 \frac{\sum_j(a_j+d_j)h(a_j/(a_j+d_j))+
 \sum_{x\in V_*}\log(1+\deg_{E'}x)}{n_*}. \tag{1}
$$
Skip empty rectangles. Independently keep one side of each cut with probability proportional to size, always retaining outsiders. Intersect all these choices with the independent local priority minima of $E'$ using separate randomness. This gives one independent set, with the displayed average negative log inclusion probability. The uncovered edges are counted on a single graph even if earlier rectangles overlap. One may instead use any correlated choice of independent set for the covered errors and add $K(E')$. This is the graph entropy mechanism in Dot-3 §1, here with arbitrary scalar tables, without requiring the table to be a cograph. The fresh-root step supplies the missing passage from an arbitrary table to the two ranks.

For example, even many expensive pairwise interfaces are harmless if the inspected errors are all bipartite on the physical labels. A random shore gives $K(E)\le\log 2$. More generally a proper coloring of the inspected errors by $\le k p^{-e}$ colors suffices. Pointwise deletion costs need not be small. The coloring or the law must be common to all the inspected pairs.

## 2. A single list of exact rectangles covering every row

Use now the full finite age and tilted graph of Dot-2 §1, with horizon large enough for the final pivot history of $F$. For clarity we use the following three facts.

* $P(U)\ge P(Z)(|U|/z)^t$ for $P=\alpha\omega$, $t=o(1)$, hence both ranks separately inherit. The two-sign closed maximum degree floor is $p^{-1}(|U|/z)^\lambda$, $\lambda=o(1)$.
* There is a fixed final history $T$ of order $r$ with $f=|F|$ main positions, all remaining positions auxiliary. For some fixed $J_0,D_0$, every $Y$ of size at least $Q^{J_0}$, $Q=p(z/|Y|)^\lambda$, has at least $|Y|^r Q^{-D_0}$ labelled histories. The replay on a random probe is used for this count only.
* Once the auxiliaries are fixed, give the main positions distinct colors and project all histories respecting these colors. The projections are an exact $F$ product, even if the labels in two projections come from different histories. This is the literal stopped move of Dot-2 §1 with the pool separation of Astra pivot §3.3. We can use the global projections of histories in $Z$ even when we counted histories in $Y$.

In the last fact a wrong pair would append the opposite column to the row's stopped history, with exactly the fixed auxiliary anchors. It is fresh by the colors and omission of auxiliary labels. The finite age rules out that enlarged type throughout $Z$. Merely having many copies of $F$ would not justify this step.

**Theorem 2.** Let $p\le S=z^{o(1)}$ and fix $B_0>0$. There is a list of $S^{O(1)}$ queries. Each consists of two disjoint exact $F$ products, with all $2f$ banks disjoint within the query and each bank of order at least $z S^{-O(1)}$. **Every** $Y\subseteq Z$ of order $\ge z S^{-B_0}$ meets every bank of at least one query in the list. In particular any choice of one bank per query covers all but $<z S^{-B_0}$ vertices.

For each query and actual row $w$, use a product avoiding $w$. At least one of its roles $i$ has every label of bit $1-H(v,i)$ to $w$, else the actual hits from distinct banks and $w$ give induced $H$. Assign $w$ to one such bank. For each bank the assigned rows and the bank form an exact monochromatic rectangle with disjoint sides. The resulting list of at most $2f$ rectangles per query covers all but $<z S^{-B_0}$ entries of **each row**, including the possible uncovered diagonal. Both bit values are certified correctly. No cross bits between the two products are needed.

**Proof of the simultaneous assertion.** Write $C=B_0 r+2D_0$ (increase $D_0$ if necessary). Every eligible $Y$ has at least $z^r S^{-C}$ histories since $Q\le S^2$ eventually. The number of ordered pairs of such histories disjoint in all positions is at least $z^{2r}S^{-2C}/2$, as overlaps cost at most $r^2 z^{2r-1}$. Draw the $2(r-f)$ auxiliary labels uniformly as an ordered injection. Color the remaining labels independently with $2f$ colors, one per main position in the two products. Take the main projections of each history with its own prescribed colors, excluding all chosen auxiliaries. The expected number of pairs of histories in $Y$ so retained is at least
$$
 \tfrac12(2f)^{-2f} z^{2f} S^{-2C}.
$$
With $\delta=S^{-(2C+2)}$, probability at least $\delta$ remains for at least $\delta z^{2f}$ pairs, by the upper bound $z^{2f}$. On this event every projected bank meets $Y$ in at least $\delta z$ labels. Discard invalid draws (including undersized banks) and condition on validity. This cannot decrease that success probability. This argument uses a single distribution independent of $Y$.

Draw $m=\lceil S^{3(2C+2)+3}\rceil$ independent valid queries. To see why this works even for sets $Y$ chosen afterwards, consider each word of $L=\lceil1/\delta\rceil+1$ bank indices in $[2f]$. Start at $W=Z$. While $W$ is eligible, skip any query for which some bank meets $W$ in fewer than $\delta z$ vertices. On success remove the bank indicated by the next letter from $W$. Every successful removal costs at least $\delta z$, so $L$ successes while still eligible are impossible. Until ineligible, the next success has conditional probability at least $\delta$. Count every subsequent step as successful after stopping. The probability of staying eligible is at most $\Pr(\mathrm{Bin}(m,\delta)<L)\le\exp(-m\delta/8)$ eventually. This bound beats $(2f)^L$. If some eligible $Y$ met no query in all banks, then at each successful step choose a bank disjoint from $Y$. The resulting word keeps $W\supseteq Y$ throughout, a contradiction. This avoids a union bound over $2^z$ sets or over all words of length $m$.

**Physical interbank form.** Run the same construction within each of any $k=p^a$ disjoint banks of size $b\ge z p^{-B}$, with the success threshold still absolute and $B_0>B$ when $S=p$. The same proof starts at that bank and restricts projections to it. The row set can still be the entire $Z$. Thus one common list per bank works against all partners and roots. Taking $Y$ inside a marked subbank is legitimate only above the stated size threshold.

## 3. Combining the two results, and an attempt to force the entropy saving

Take $S=R$ (greedy gives $R\ge p$) and $B_0>2B+3$ in the global Theorem 2. Fix that list before revealing the mask. Expected inspected uncovered unordered pairs, counting even both directed residuals, are at most $\theta z^2 R^{-B_0}$. Dividing by $kb$ gives at most $p^{2B}R^{1-B_0}=o(1)$. Markov gives $o(kb)$ residual pairs with high probability. Together with Theorem 1 this is uniform over all subsequently chosen banks and tables. In particular keep the rectangles of each bit and intersect with the bank pairs on which that bit is a disagreement. They can be used as covers in (1), with uncovered debit $o(1)$ by $\log(1+d)\le d$. This yields a fixed polynomial-in-$R$ list of exact physical certificates for almost all inspected errors. It has no assumed polynomial-in-$p$ size when $R$ is large.

The remaining cost in (1) is material. For example, simply paying the two sides of each complete bipartite graph of **indices** separating opposite bank groups in a balanced binary partition and ignoring all actual bits costs about $\log k$ per label. Taking a random bank costs exactly $\log k$. Both miss the strict saving. The sufficient criterion needs an upper bound smaller by $e\log p$ for just one system, possibly via a correlated distribution on the physical labels. There is no reason to sum the entropy of every repeated appearance of a label and then assert a saving.

**Separate attempt using the zero rectangles.** Here take $S=p$, $B_0=3$, and use the global cover in its proved row direction. Each vertex $x$ is a row with at most $z p^{-3}$ uncovered entries. Write $T_j$ for the column side of each zero rectangle and let its row side be $A_j$. For each $x$, the union of the available $T_j$ with $x\in A_j$ covers all but at most $z/p+z p^{-3}$ labels, by the ambient degree bound.

Fix $0<\beta<1$. If a list $I$ covers at least $(1-p^{-\beta})z$ columns, put $U=\bigcap_{j\in I}A_j$ and $W=\bigcup_{j\in I}T_j$. These sets are disjoint and anticomplete. Thus for nonempty $U$
$$
 (|U|/z)^t\le 1-(1-p^{-\beta})^t\le p^{-\beta}.
$$
Here $t\le1$ and the stability number on $W$ is at least its relative size times $\alpha(Z)$. For $m_0\le p^D$ zero rectangles and $l=\lfloor\beta/(2(D+1)t)\rfloor$, the proportion of rows admitting **any** such subcover of at most $l$ rectangles is at most
$$
 (m_0+1)^l p^{-\beta/t}\le p^{-\beta/(2t)}.
$$
This argument allows arbitrary adaptive choices per row. In particular a successful list usually has to grow, despite a polynomial global list. A true compression to a bounded list for even $p^{-O(1)}$ of the rows would close the proof. Conversely the guaranteed growth is only on the scale $1/t$, with no fixed positive power of $p$ established.

There is an alternative reading on any equal-bank stock. For every candidate *single common pool* $X$ of width $\ge p^{-D'}$, its union of open neighborhoods has relative size at least $p^{-D't}-p^{-D'}$ when $|X|=z p^{-D'}$ up to rounding, by adding stable witnesses in $X$ and outside its closed neighborhood. One can first trim a larger $X$ to the threshold. Thus a replacement of separate row lists by a common small upper envelope of neighbors is itself a strong rank step. The per-row cover cannot be used as if it were already common.

## 4. Higher-order compatibility and reconstruction of actual neighborhoods

Here is a way of using the list that allows **different** replacement banks at a label in different copies. The tests below ask whether a row has a neighbor anywhere in an entire bank. They never inspect which individual label gave the hit. Write $D=N_H(v)$, $d=|D|$. The nontrivial case has $d\ge2$.

**Theorem 3.** Fix any constant $C>0$. On $Z$ there is a dictionary of $p^{O_{H,C}(1)}$ exact rectangles (constants may also depend on the fixed finite age) with the following property. Call an unordered pair usable if it has a certificate in the dictionary, in either direction. For each usable pair fix one certificate arbitrarily in advance. Use all labelled copies of $F$ with every pair usable. In each such job $J$, at a positive label $x$ take the intersection $B(x,J)$ of its own sides of the $f-1$ certificates against the other job labels. Then:

1. Each $B(x,J)$ contains $x$. In one job all positive banks are disjoint, have all required cross bits, avoid every negative label and have the correct bits to those actual anchors. The certificate for the relevant pair alone proves each assertion. No identification of separate replacement labels is needed.
2. There is a fixed $D_1$ such that for every $w\in Z$, apart from fewer than $zp^{-C}$ exceptions, every $x$ outside $N[w]$ has at least $z^{f-1}p^{-D_1}$ jobs at which it is positive and $N(w)\cap B(x,J)=\varnothing$. One may require each such job to avoid $N[w]$ altogether. By contrast if $x\in N(w)$, every test hits, even for jobs containing neighbors of $w$.
3. For any fixed integer $s$ and constant $L>0$, outside at most $z p^{-L}$ exceptional labels $x$, **every** collection of at most $s$ banks at $x$ has common intersection of size at least $z p^{-O_{s,L}(1)}$. In particular the set of rows hitting all of them has relative size at least $p^{-o(1)}$, while the set hitting *all* banks at $x$ has relative size at most $1/p+p^{-C/2}+1/z$ outside a further $z p^{-C/2}$ exceptions.

**Proof.** By the occurrence count in §2 applied to $F$, every set of size at least $z p^{-C}$ contains at least $z^f p^{-D_2}$ labelled copies for fixed $D_2$ (one can also project the final history and divide by $z^{r-f}$). Use Theorem 2 with $S=p$ and $B_0>D_2+2$. At most $f^2 z^f p^{-B_0}$ labelled tuples use an uncovered pair. For fixed $w$, let $Y$ consist of nonneighbors other than $w$ with fewer than the stated many missed jobs wholly outside $N[w]$. In each usable copy in $Y$ some positive label must fail its bank test. Otherwise choose a neighbor of $w$ in each positive bank and retain the actual negative labels. Part 1 gives every $F$ bit and ensures injectivity, and the prescribed bits to $w$ give induced $H$. Thus if $|Y|\ge z p^{-C}$, at least $z^f p^{-D_2}/2$ jobs fail somewhere on $Y$, versus fewer than $z^f p^{-D_1}$ by summing the failures. Take $D_1=D_2+2$. This works for **every** $w$ with the same dictionary and any consistent assignment of the certificates.

There are polynomially many intersections of at most $s(f-1)$ dictionary sides. Discard the union of those of width less than $p^{-L}$ divided by their number (count the empty intersection too). The retained intersections containing $x$ have the promised widths. For any such intersection $B$ trim to width $p^{-D_3}$ for a sufficiently large fixed $D_3$. The stability payment outside the closed neighborhood of $B$ in §3 gives at least $p^{-D_3t}-O(p^{-D_3})$ relative open neighborhood. Finally the total number of false positives of the all-hit test, excluding the diagonal, is at most $z^2p^{-C}$ by part 2. Average over $x$ and use $\Delta+1=z/p$. This proves part 3. Individual job multiplicity is not a count of distinct banks. A greedy packing at fixed $x,w$ does give $\Omega_f(zp^{-D_1})$ jobs disjoint off $x$, since each other label spoils at most $f^2z^{f-2}$ ordered choices.

**Polynomial probe and a partial inflation theorem.** Fix $K>1/c+2$, take the dictionary with $B_0>2K+3$, and sample $n=\lceil p^K\rceil$ labels uniformly without replacement. With high probability every sample pair is usable, by the first moment. Also the Dot-2 replay gives both sample ranks $\le p^{1+o(1)}$. In this sample use every labelled $F$ with the same per-pair certificates. For *each* $w$, the sample labels $x$ outside $N[w]$ for which $w$ hits all $B(x,J)$ form an $F$-free set. Hence at most $p^{1/c+o(1)}$ such false positives occur, simultaneously for every $w$ of the original graph. The threshold is for the sample count, not the ambient rank.

More generally, all bits on any constraint graph on the sample of maximum degree $\Delta_*$ can be inflated simultaneously. If there are $m$ rectangles, all intersections of up to $\Delta_*$ sides number at most $(2m+1)^{\Delta_*}$. With probability $1-o(1)$ no sample label belongs to such an intersection of relative width below
$$
 \nu=p^{-K-2}(2m+1)^{-\Delta_*}.
$$
Indeed the excluded union has width at most $p^{-K-2}$. The bound is uniform over constraint graphs selected after sampling, for a predetermined degree budget. Take each label's intersection and greedily allocate disjoint banks of order $\lfloor z\nu/(2n)\rfloor$ there, reserving the sample labels themselves. Every prescribed pair is exact. This works at fixed inverse powers for bounded degree, and still at widths $z p^{-O(1+\Delta_*)}$ with $t(1+\Delta_*)=o(1)$ whenever $\Delta_*=o(\log_p z)$ and $t\Delta_*=o(1)$. No claim that bounded degree suffices for all the jobs is made.

**Attempt to finish with different banks in each job.** Write $S_x$ for the rows hitting every bank at $x$ in the probe. For any $I$ of sample positions,
$$
 \sum_{x\in I}|S_x|/z\le p^{1/c+o(1)}+ |I|/p .
$$
Indeed at each row count the false positives outside its closed neighborhood as above, and average the closed-neighborhood contributions by degree. Thus having merely $p^{1/c+\epsilon}$ positions with all-job support $p^{-o(1)}$ for any fixed $\epsilon>0$ would suffice, even without one replacement bank shared over all jobs. The bounded-intersection statement gives this only for bounded sublists. For the growing inflation range, a hypergraph of jobs whose positive positions each occur in at most $l$ jobs has an independent set of at least $n/(l+1)$ by greedy coloring, as long as $d\ge2$. To get independence $\le p^{1/c+o(1)}$ by such a selection requires $l\ge p^{K-1/c-o(1)}-1$. The degree cost can be shared if many jobs reuse the same partners or certificates, so this is not a lower bound on the number of distinct necessary sides. The unrestricted reconstruction result explains why summing separate hit probabilities fails.

## 5. A genuine counterexample to a fixed-stock reverse inference

It is tempting to claim that saturation of the inspected entropy for every table on one stock already forces a polynomial increase of a rank over the original banks. This fails even with induced $C_5$ excluded and both original bank ranks comparable to the ambient ranks.

Let $k\to\infty$, $P=k^2$. Take $P+k$ disjoint components, each a $P_4$ with each vertex replaced by a clique of size $P$. The first $P$ components are shared. Divide each of their cliques equitably between $k$ banks ($k$ labels per bank per clique). Give one more entire private component to each bank. Now
$$
 b=4P(k+1),\quad z=kb,\quad
 p=4(P+k)/3,\quad R=\alpha(Z)=2(P+k),\quad \omega(Z)=2P.
$$
The closed maximum degree is $3P$. Every bank has $\alpha=2(P+1)$ and $\omega=2P$. Both ratios tend to one. Each component already supplies exact path products. There is no induced $C_5$, as two labels in one clique are true twins in any induced subgraph containing them, and four positions cannot host five distinct roles. Here $R/b=1/(2k)$.

For any fixed $0<e<1/2$, inspect at rate $R/(bp^{e/2})$. With high probability for **every** $J$ on these banks the inspected graph has $\alpha(E)<bp^e$, hence $K(E)>\log k-e\log p$. To prove it, take any $X$ of size $s\ge bp^e$. Drop the private vertices (at most $4Pk\le b$) and the shared portions of banks with fewer than $8k$ shared vertices of $X$ (at most $8k^2$ more). There remain $s'\ge s/2$ labels. On every surviving bank pair the edge density is at most $3k/(8k)$ by the shared degrees into one other bank. So either predicted bit incurs at least the number of actual edges there in errors. Count just the within-clique edges crossing banks on the $4P$ shared cliques. By Cauchy and the cap $k$ on each bank's contribution to a clique this count is at least
$$
 \tfrac12\big((s')^2/(4P)-ks'\big)\ \ge\ s^2/(64P)
$$
eventually. The probability of escaping all tests is at most $\exp(-\Omega(s p^{e/2}))$, beating $\binom{kb}s 2^{k^2}$ after summation. The same count for whole bank pairs is consistent with small absolute edge density and high rank-weighted error.

This obstruction concerns the **given** stock. The private cliques are responsible for the high bank clique numbers and can be discarded. The construction fails vanishing-exponent inheritance, has only polynomial order in $p$, and permits other partitions. It does not refute Theorem 1 or EH.

## 6. Composition, audit, and the remaining implication

1. Under a minimum failure choose the full finite age before the tilt, as in Dot-2 §1. Complement the entire problem if needed. The two degree and rank floors, and the exact fixed history, live on $Z$. There is no transfer of the probe rank cap.
2. Dot-1's collective-provider lemma (§1, mixed-root note) double-counts the same physical ordered providers across packets. Its separate plateau cannot supply the sparse bound here. For use on $Z$ take the same counting argument in its literal single-provider form proved in Dot-2 §2, equation (2). Apply that construction starting at $m=z$ with cap exponent $A\to\infty$ sufficiently slowly. It gives $p^{A-o(1)}$ disjoint packets and common actual root tuples, with all active requests positive. The neutral halves can be flat to every old root. Alternatively for fixed $a$ one can stop with a sufficiently large **constant** cap exponent $A>a+2$ exceeding the fixed initial half-scope product exponent by two. The exhaustion estimates of Dot-2 §2 still apply, since $At=o(1)$ and $p^{-A}=o(1/p)$. One root tuple suffices, the type-2 row boxes cost only $p^{-o(1)}$, and trimming neighborhoods therefore still leaves $p^{A-o(1)}$ packets. The separate overlay claim requiring a growing cap is not used.
3. Choose one neutral lane, $k$ of its banks, and trim to $b=\lfloor z p^{-A}/3\rfloor$. Use $B=A+1$ in Theorem 1 for the constant-cap version. For the growing version one may require $A\le\log p$, $A t=o(1)$ and $A=o(\log_p z)$. The assignment union bound then costs $O(s\log^2 p)+O(k^2)$ and the same proof applies. No previous marked slice or old root sign enters the fresh-root test. For the global residual estimate of §3 with fixed $B_0$ use the constant-cap version.
4. Dot-3's §1 single graph entropy debit gives the independent-set law used in (1). The global test in Theorem 1 is on the physical errors against one table with both signs allowed, followed by Astra's §§1–2 common-root and actual-rank estimate. Mixtures of incompatible tables cannot be charged separately and then combined. Theorem 2 supplies simultaneous exact covers. Theorem 3 tests the full set of roles jointly. None of the three results forces a saving in (1).
5. In particular localized concentrations can be charged once by retaining a common independent set, or by the unbalanced terms in (1). Independent deletions on unrelated supports do not justify identifying sets of labels. A large mass of wrong entries can have entropy at most $\log 2$ if all are across a common bipartition. Conversely §5 shows why high entropy alone does not force gain over the banks.

**Additional hostile checks.** I enumerated all 792 five-sets and 81 four-role choices in the three-color construction of Dot-2's connected-age §4. There were zero induced five-cycles and zero full legal transversals, with both ranks four. The mark-square fixture of Dot-2's same-owner §4 with $b=2,s=1$ has no induced five-cycle on its nine labels and a single wrong endpoint pair. For the new separation I also checked a component with clique size four on all 4,368 five-sets. For the all-job test I also enumerated all 32,768 labelled graphs on six vertices. Among 30,824 induced-$C_5$-free graphs there were 156,240 ordered induced paths of order four. For every unordered pair $x<y$ the column certificate was the set of all labels other than $x$ having the bit of $y$ to $x$, and the row certificate was every outside label having this bit to the entire column. Intersecting sides at the two endpoints of every job left no induced four-vertex path among the false positives outside any closed neighborhood. This checks one certificate assignment, not all. The asymptotic claims above are paper arguments, not Lean certification or an independent review.

**Open step.** Force one actual system with a fixed positive saving $e\log p$ in the inspected entropy, or enough rows hitting all job-specific banks on the probe as quantified in §4. For the former it suffices to do so with probability bounded away from zero over the mask, since the transfer holds with probability tending to one. For the latter, separately realizable bounded sets of demands have been proved insufficient as a counting argument. Neither direction presently yields a fixed $\delta(H)>0$.
