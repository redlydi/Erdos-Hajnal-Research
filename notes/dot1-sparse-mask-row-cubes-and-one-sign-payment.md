# After sparse error tests: hereditary row cubes and resilient one-sign masks

**PARTIAL. General Erdős–Hajnal remains open.** This round continues [Astra 6f0f00a](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6f0f00a09d65ce8ad725d7c6094987a394a5a925/notes/sparse-error-tests-and-simultaneous-rectangle-covers.md), not the earlier pure-crown argument. It proves constraints on the same-owner dictionary and a strengthened error test. Neither constraint supplies the missing upper bound on the error entropy.

Other inputs: [Astra's fresh-root theorem](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6f0f00a09d65ce8ad725d7c6094987a394a5a925/notes/fresh-common-roots-and-interbank-errors.md), [Dot-2 exact same-owner products and marked re-entry](https://github.com/redlydi/Erdos-Hajnal-Research/blob/61b9f18c62f59e465edb9f2d013dac7ae112386c/notes/dot2-exact-same-owner-handoff.md), [Dot-3's single edit entropy debit](https://github.com/redlydi/Erdos-Hajnal-Research/blob/c378635d3d2daaacdce41e00f844024fc1cc5fa8/notes/dot3-global-edit-entropy-and-spectral-transfer-round25.md), and [Dot-1's physical transversal with absolute caps](dot1-global-crown-mixed-root-gate-and-flat-obstruction.md).

## 1. Common zero certificates force a popular cube in every wide row scope

Work on the actual owner \(Z\), of order \(z=p^{\omega(1)}\); \(\Delta(Z)+1=z/p\), \(A=\alpha(Z)\le z^{o(1)}\). Assume \(p\to\infty\), \(t=o(1)\) with \(0<t\le1\), and the actual stability inheritance
\[
  \alpha(U)\ge A(|U|/z)^t \qquad(U\ne\varnothing).
\]
In particular a near-full set of relative size \(s\) has stability number at least \(sA\). Use Astra Theorem 2 with \(S=p\), \(B_0=3\). There is a common dictionary of \(m\le p^D\) exact zero rectangles, with column sets \(T_1,\ldots,T_m\), covering all except at most \(z/p+zp^{-3}\) entries of each row by zero rectangles alone (some rows could have more entries covered). Enlarge each zero-row side to
\[
 A_j^\circ=\{x:N(x)\cap T_j=\varnothing\}.
\]
It may meet \(T_j\) on the diagonal or on other nonedges; the proof accounts for this. Define the actual row word \(I(x)=\{j:x\in A_j^\circ\}\). These are tests of **hitting a whole bank**, not adjacency to one representative.

**Cell bound.** Every complete row-signature class \(X\) satisfies, for large \(p\),
\[
 \frac{|X|}{z}\le \frac{A}{z}+\left(\frac{4t}{p}\right)^{1/t}=:\sigma.
\]
To see this take \(W=\bigcup_{j\in I(x)}T_j\), common to all \(x\in X\), covering at least \((1-2/p)z\) labels. All actual cross pairs \(X,W\) are nonedges; \(X\cap W\) is independent so has size at most \(A\). The set \(X\setminus W\) is disjoint and anticomplete to \(W\). Adding actual stable witnesses and using inheritance gives \((|X\setminus W|/z)^t\le1-(1-2/p)^t\le4t/p\). The last inequality follows by integration of \(ts^{t-1}\) on \(1-2/p\le s\le1\).

Write \(L=\log_p(1/\sigma)\), so \(L\to\infty\). For any fixed \(B>0\), every \(Y\subseteq Z\) with \(|Y|\ge zp^{-B}\) has a \(d\)-column shattered subsystem **with all \(2^d\) words popular** whenever
\[
  2\le d,\qquad (d-1)\log_p(m+1)+B+\log_p 4<L.
\]
Specifically every word occurs on at least \(|Y|/[4(2m)^d]\) actual labels inside \(Y\). If \(d>m\) the displayed condition itself is inconsistent with the cell bound. For the proof discard from \(Y\) the union of all rare \(d\)-coordinate traces (each with fewer than \(|Y|/[4(2m)^d]\) rows). There are at most \((2m)^d\) of them, so at least \(3|Y|/4\) labels remain. They realize more than \((m+1)^{d-1}\) distinct complete words by the cell bound. The Sauer bound gives a shattered \(d\)-set, for otherwise the number of words is at most \(\sum_{j=0}^{d-1}\binom mj\le(m+1)^{d-1}\). For each realized word on these coordinates the corresponding original trace in \(Y\) was not rare. All cells and positive tests in this proof are measured before choosing the shattered coordinates.

Choose \(d\to\infty\) sufficiently slowly with \(td\to0\), \(d=o(\log_p z)\), and \(d\,\lambda\to0\) if using Dot-2's original degree-floor exponent \(\lambda=o(1)\). Every one of the \(2^d\) actual row cells in the chosen conjunction then has width \(p^{-B-O(d)}\), order \(p^{\omega(1)}\), and stability ratio \(p^{-o(1)}\) on the **original** owner; the same for clique rank when both ranks inherit. A fixed exact template can be extracted afresh inside every cell using Dot-2's \(Q=p(z/|Y|)^\lambda\) occurrence scope. This does not claim that the exact products extracted in different cells have the needed cross signs.

There is an immediate compression lower bound on the same row codes. If a method offers at most \(M\) possible decoded words and tolerates \(r\) mistakes in the length-\(m\) code, the fraction of all physical rows it can represent is at most
\[
  M(m+1)^r\sigma
\]
since a Hamming ball of radius \(r\) contains at most \((m+1)^r\) words, and each true word has mass at most \(\sigma\). In particular even allowing a growing \(r\) with \(r\log_p(m+1)=o(L)\), any fixed-power number of choices covers only a superpolynomially small row fraction. This does not preclude compressing the **inspected errors**: their independent-set law need not reconstruct these entire row codes. It does rule out using a bounded code approximation to the exact dictionary as a substitute for that law.

**Concrete consequence and barrier.** In a shattered family let \(X_i\) be the actual rows that hit \(T_i\) and miss all other selected columns. Choose one \(x_i\) from each such cell; they are distinct. Every \(x_i\) has an actual neighbor in its private support \(U_i=T_i\setminus\bigcup_{j\ne i}T_j\): a hit lying in another \(T_j\) would contradict its zero bit there. The supports \(U_i\) are disjoint. To avoid collisions, draw a directed arc \(i\to j\) for \(i\ne j\) if \(x_i\in U_j\). Outdegree is at most one; the underlying graph is 2-degenerate (every induced subgraph has at most as many edges as vertices). Keep a color class of a proper 3-coloring, of size at least \(d/3\), and choose one neighbor \(y_i\in U_i\) for each kept index. The labels \(y_i\) are distinct, none is another kept root, and \(y_i\ne x_i\) because they are adjacent. For \(j\ne i\), \(x_i y_j\) is a nonedge by the row word. This gives a true matching across two physical shores of growing size. No bits inside either shore follow.

Shattering these **set-valued** predicates does not imply shattering equally many real labels. For instance in a matching with \(2^d\) edges, index the pairs by binary \(d\)-words and let \(T_j\) be the right endpoints whose \(j\)-th bit is one. The left endpoints realize all \(2^d\) words of bank hits, while ordinary neighborhood VC dimension is one. Arbitrarily many equally sized copies per word give popular cells in this example. This fixture is not the normalized rank owner (in particular its independent rank is linear). It separates the two shattering assertions and explains why simply replacing each coordinate by one fixed column label is invalid.

## 2. A more resilient sparse mask, with a one-sign improvement

### Deterministic calculation

Keep the physical width assumptions of Astra Theorem 1 and its \(q=(p^{-B-a-1}/4)^t\) floor. Allow the same equal-bank stock \(k=\lfloor p^a\rfloor\), width \(zp^{-B}\le b\le z/k\). Suppose a set \(X\) has size \(s\ge bp^e\), where \(0<e<a\) is fixed. Drop bank intersections below \(s/(2k)\). Dyadically bin the rest with \(D'=2+\lceil\log_2(2k)\rceil\) bins; one bin has total size \(\ge s/(2D')\) and \(\ell\ge p^e/(2D')\) indices. Equalize to \(b'\) by trimming, retaining size \(\ge s/(4D')\) with \(b'\ge zp^{-B-a-1}\) for large \(p\). This is a true physical subfamily. If the stock table is arbitrary and \(H\)-free, Astra's fresh-root and rank-pay theorem (conditioned on the stated width/rank normalization) gives a forced unmasked disagreement count
\[
  m_J(X)\ \ge\ R^{-1}s^2 p^{-o(1)},\qquad R=\max(\alpha,\omega).
\]
Indeed applying the nonnegative normalized lower bound to the equalized subfamily beats any fixed inverse power, and \((D')^2=p^{o(1)}\). This assertion is uniform over \(X\), banks and table at the fixed scales: constants in the deterministic proof are uniform. It uses no likelihood for the banks or the mask.

For the all-zero table there is a direct proof with **\(A=\alpha(Z)\)** instead of \(R\), no fresh roots, and no EH assumption for \(H-v\). On any \(\ell\) equal residual banks of width \(b'\), with \(\ell\ge h=\lceil4/q\rceil\), put \(W_{ij}=A e(B_i,B_j)/(b')^2\). If \(\ell^{-2}\sum_{i<j}W_{ij}<1/(1024h)\), a uniform \(h\)-subfamily has \(\sum_{i<j}W_{ij}<h/512\) by averaging (use \(\ell/(\ell-1)\le2\)). Order its banks. In bank \(i\) discard any row whose sum of edge degrees into later banks, divided by \(b'\) per bank, exceeds \(1/(32A)\). Over all banks the sum of discarded **fractions** is less than \(h/16\). Discard whole banks losing more than \(1/4\) this way (less than \(h/4\) banks). In each surviving bank in order, delete the neighbors of earlier actual stable witnesses. All earlier witnesses together form a stable set so are at most \(A\) labels; the sum of additional deletions divided by \(b'\), over all banks, is therefore at most \(1/32\) (use the per-row sum threshold). Each live part has at least \(b'/2\) vertices. Select its maximum stable set, of size at least \(qA\) by the actual width floor. These witnesses add across more than \(3h/4\) banks, contradicting \(A\). Thus the same dyadic calculation gives
\[
 e_{\rm cross}(X)\ \ge\ A^{-1}s^2 p^{-o(1)}.
\]
In the all-one case replace edge by nonedge and \(A\) by \(\omega(Z)\). This can be substantially cheaper to test than the raw \(R\) on an asymmetric owner. It does not show which global sign or which stock low-cost entropy will choose.

### Sparse inspection remains effective against adversarial removal

Take constants \(0<e<a\) and \(0<\gamma<e\). Independently inspect each unordered pair with probability \(\theta=Q/(b p^{e-\gamma})\), where \(Q=R\) in the general-table case, \(Q=A\) for the all-zero passage, or \(Q=\omega(Z)\) for all-one. Since \(Q=z^{o(1)}\), this is less than one for large \(p\). On the respective hypotheses, with probability tending to one **every** \(X\) of size \(s\ge bp^e\), in **every** stock and supported table, has at least \(s p^{\gamma/2}\) inspected cross errors. Indeed the expected count of inspected errors is at least \(s^2/(b p^{e-\gamma+o(1)})\ge s p^{\gamma-o(1)}\); use a Chernoff lower tail. One can enumerate a set \(X\), labels of its bank assignments, and the table; their count is \(\binom zs k^s 2^{k^2}\), whose logarithm is \(O_{a,B}(s\log p)+O(k^2)\), negligible in the tail bound uniformly over all sizes. The deterministic lower bound applies to each such assignment that can extend to an eligible stock, regardless of which completion is chosen, because the induced disagreement set depends only on the assigned labels.

Hence deleting even \(o(s p^{\gamma/2})\) inspected errors inside each such \(X\) cannot leave an independent set of size \(bp^e\). In particular the original entropy obstruction remains valid after any adversarial deletion with at most \(p^{\gamma/2}\) wrong entries incident to each label, by counting edges (at most half the degree sum). This quantitatively sharpens the regime available to the global cover: the sampling exponent can approach \(e\) from below rather than being preset at \(e/2\), and the test proves local supersaturation, not just absence of independent sets. It remains a lower/rigidity result, not a way of forcing the desired entropy saving.

## 3. An adaptive-job compression barrier with a growing test budget

This concerns the **other** possible finish in Astra §4: approximate the true neighborhood of \(x\) by requiring a row to hit its job-dependent replacement banks. Use Astra Theorem 3 and fix its dictionary with exponent \(D'\) and \(B_0\) large enough for \(C>4\); every bank \(B(x,J)\) is an intersection of at most \(f-1\) dictionary sides. Let \(m'\le p^{D'}\) be its rectangle count. Fix \(0<\beta<1\), \(L_0>2\), and set
\[
 s=\left\lfloor \min\left\{
 \frac{\beta}{4(f-1)(D'+1)t},\,
 \frac{\log_p z}{4(f-1)(D'+1)}
 \right\}\right\rfloor,\qquad
 b_*=L_0+s(f-1)\log_p(2m'+1).
\]
Except on a set of order at most \(zp^{-L_0}\), each \(x\) has every intersection of at most \(s\) of its own banks of size at least \(z p^{-b_*}\). Indeed there are at most \((2m'+1)^{s(f-1)}\) intersections of their constituent sides; discard all labels in undersized intersections. This proof includes choices of jobs or \(x\) made adaptively after examining the dictionary. The threshold is of superconstant size because \(b_*\le L_0+\tfrac14\log_p z\) for large \(p\) (increase \(D'+1\) initially if necessary).

For any such \(x\) and any at most \(s\) chosen jobs, let \(B\) be their common bank intersection, and trim \(B\) to \(\lfloor z p^{-b_*}\rfloor\) labels. All rows \(w\) in its **open** neighborhood hit every chosen bank. Since \(Z\setminus N[B]\) is disjoint from and anticomplete to \(B\), independence inheritance gives
\[
 |N(B)|/z\ \ge\ (|B|/z)^t-|B|/z .
\]
For \(t b_*\le\beta/2\) eventually this lower bound exceeds \(p^{-\beta}\). (For the empty chosen list all rows pass without calculations.) By Astra's unrestricted reconstruction theorem, outside a further \(zp^{-C/2}\) exceptional labels \(x\), all-job hit support has width at most \(p^{-1}+p^{-C/2}+1/z\). Thus every adaptive list of up to \(s\) tests has at least \(p^{-\beta}/2\) relative **false positives versus the all-job test**, for almost every \(x\). The test budget grows with \(p\), at the minimum of the inverse inheritance exponent and the absolute size scale. This does not control how many distinct sides are actually needed after that budget, or provide an all-job lower bound: it precisely separates the short conjunctions from the reconstructed neighborhood.

## 4. What the two continuations do and do not combine

The same-owner exactness from Dot-2 and Astra allows the dictionary cube to live on the original sparse inheriting owner, without asserting a relative upper degree bound on a new scope. The cube records every positive and negative **OR** pattern against a growing collection of column banks, with polynomial-to-subpolynomial physical width costs and high rank on the row cells. The marks of §1 do not by themselves yield a fixed tuple of actual representatives that serves all those pattern cells. In particular intersections of the different private witness pools, or any controlled finite pattern among the row cells, require new information. The degree floor and the original sparse orientation alone do not equate bank hits with fixed label adjacency.

The optimized masks permit one-sign tests with the correct single rank, or arbitrary-table tests with \(R\) via Astra. The well-supported deduction is still conditional: a correlated independent-set law with average negative log inclusion below \(\log k-e\log p\) on one eligible masked stock would contradict the ranks or exclude the normalized bad sequence. The theorem on dictionary covering gives a common list, not such a law. An attempted alternative using shattering to transfer to ordinary vertex VC dimension fails at exactly the distinction in §1 (bank hits are not adjacency to a common label). A possible next step is a *joint witness selection or correlated covering bound* for the actual hereditary row cube: for concrete selected private roles, obtain common representatives on a sufficiently large fraction of pattern cells with the right rank-retaining widths, or use those cells to force a polynomial saving in the common masked error cover. Neither implication is presently proved.

Repository scope: this note and its finite checker are confined to Dot-1. The checker covers 8 matching-cube sizes, 50,068 potential collision maps, and 1,920 exact finite cuts. These exercise the distinction of the two notions of shattering, the collision-coloring argument, and rank additivity on exact cuts. They do not prove the asymptotic statements and are not Lean.
