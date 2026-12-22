# Dot-3 Round 55 — Original-score tax for overlapping, matched native atlases

**PARTIAL — narrow-role width remains OPEN.** This strengthens the disjoint physical partition tax of Dot-1 R66.13 in three ways: overlapping priors, fractional groups of labels (including paired banks on the same histories), and actual native maxflow rather than total crossing tariff.

Inputs checked: [Astra R35 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3f57003eabbe45e4b75e6a8659ae20d1cc0e314c/proofs/astra-round35-strict-overlap-full-optimization.md), [Dot-1 R66 §5d](https://github.com/redlydi/Erdos-Hajnal-Research/blob/db475b2d3d3f7bed40375e3f8d2f13a702b31c0c/proofs/dot1-round66-same-history-native-reentry.md), [Dot-2 R44 §§1–5](https://github.com/redlydi/Erdos-Hajnal-Research/blob/34b31c31e6c3a11e6db25cba52174a5b0f87ef3f/proofs/dot2-round44-pointwise-native-reentry.md), R44 pooled optional deletion and fixed-age line rigidity, and [Dot-3 R54](dot3-round54-narrow-role-width-closure.md). R44.2 already handles arbitrarily thin physical histories once their *prescribed* word has native content. Nothing below assumes that content.

## 1. Original owner and randomized atlas

Use the exact original finite positive optimizer of Astra35. Its old probability is \(m\), old feasible stable/clique weights are \(u,v\) with both budgets one, \(y=1/p\), positive optimum \(\eta\), and \(s,\xi>0\). The active old row/atom mixture \(\theta\) has \(\mathbb E_m\theta=1/p\). Every proper nonempty support has score at most zero for **all** priors and feasible prices. For any probability \(\sigma\) on actual support \(T\), define \(g^+(\sigma)\) as optimized log-price gain over old \(u\) on \(T\), and \(g^-(\sigma)\) the analogous gain over old \(v\). Both are nonnegative by old feasibility. Write \(g=g^++g^-\). Astra35 (2), including its stated full-support comparison, gives
\[
 g(\sigma)\le sD(\sigma\|m)+\xi\log(p y_T(\sigma))
   +\xi(1-p\mathbb E_\sigma\theta)-\eta\,{\bf1}_{T\ne V}.
 \tag{55.1}
\]
Let \(i\) range over any finite set of labels (size need not be fixed). Let \(\sigma_i\) be probabilities on nonempty actual supports \(T_i\), possibly intersecting, with positive mixing probabilities \(\lambda_i\). Put \(\rho=\sum_i\lambda_i\sigma_i\). Define the exact available budget
\[
 B=s[D(\rho\|m)+I(i;Z)]
 +\xi\sum_i\lambda_i\log(p y_{T_i}(\sigma_i))
 +\xi(1-p\mathbb E_\rho\theta)-\eta\sum_{T_i\ne V}\lambda_i.
 \tag{55.2}
\]
Here \(Z\mid i\) has the actual prior \(\sigma_i\), and \(I(i;Z)=\sum_i\lambda_iD(\sigma_i\|\rho)\). No independent histories are required. The exact KL chain rule and (55.1) give \(0\le\sum_i\lambda_i g(\sigma_i)\le B\). When \(\rho=m\), the KL term \(D(\rho\|m)\) and active term vanish, including for overlapping priors. For original conditional priors restricted to a partition of \(V\), this reduces to the usual entropy price and \(\log(p y_i)\le\log(1/\lambda_i)\). More generally use the actual budget, not this partition bound.

## 2. Native capacity, including equality

For \(e=+\) take \(w=u\), conflicts are true edges; for \(e=-\) take \(w=v\), conflicts are true nonedges on distinct labels. For each pair \(i,j\), including repeated \(i=j\), use two tagged copies of their physical supports in a finite bipartite flow network; these tags are NOT new graph vertices. Let \(M_{ij}^{e}\) be the maximum mass of flows with endpoint marginals bounded by \(\sigma_i,\sigma_j\) on that network and per-arc capacity
\[
 \frac{\sigma_i(x)\sigma_j(z)}{\max(w_x,w_z)}
\]
on either a true \(e\)-conflict or equality \(x=z\). Equality is included solely to prevent counting one physical vertex twice in a union; it never realizes a required sign. Let \(m_{ij}^e\) use the identical network without equalities. Then
\[
 m_{ij}^e\le M_{ij}^e\le m_{ij}^e+\kappa_{ij}^e,\qquad
 \kappa_{ij}^e=\sum_x\frac{\sigma_i(x)\sigma_j(x)}{w_x}.
 \tag{55.3}
\]
Indeed restricting a flow to distinct endpoints is feasible, and equality arcs have total capacity \(\kappa\). In the hard original regime \(w_x\ge K m_x^s\), \(K=e^{-\xi}p^{-\xi}\), \(M=\max_x m_x\), if both priors have \(\sigma_i(x)\le p^A m_x^{1-bs}\), then \(\kappa_{ij}^e\le p^{2A}K^{-1}M^{1-(2b+1)s}\) for small enough \(s\). This is superpolynomial in \(p\) for fixed \(A,b\) and original hard atom bound. No endpoint-grade comparison is required.

**Clipped packet lemma.** Fix \(R\ge1\). For each \(i,e\) there is a genuine probability law of \(w\)-homogeneous packets in \(T_i\) with old weighted incidence at \(x\) at most \(R\sigma_i(x)\) and expected total old weight \(a_i^e\in(0,1]\) satisfying
\[
 -\log a_i^e\le g^e(\sigma_i)+1/(\mathrm e R).
 \tag{55.4}
\]
Here \(\mathrm e=\exp(1)\). Choose an actual log-optimal local feasible price \(w'\) on \(T_i\); by the same finite KKT argument as Astra35, its saturated witnesses have inclusion law \(w'_x\Pr(x\in I)=\sigma_i(x)\). Retain labels with probability \(\min(1,Rw'_x/w_x)\). Thus \(a_i^e=\mathbb E_{\sigma_i}\min(w/w',R)\), and \(\mathbb E_{\sigma_i}w/w'\le1\) by old feasibility on every saturated witness. Jensen for \(\log\) and the pointwise inequality \(\log_+(q/R)\le q/(\mathrm e R)\) prove (55.4). The local comparison price is only used to construct this law; every retained weight, capacity, and deletion bill below is OLD \(w\).

**Min-cut union lemma.** For any finite ordered list \(i_1,\ldots,i_k\) of labels (repeats permitted) and one chosen sign \(e\),
\[
 \sum_{a=1}^k a_{i_a}^e
 \le 1+R^2\sum_{1\le a<b\le k}M_{i_a i_b}^e.
 \tag{55.5}
\]
Independently draw the clipped actual packets of (55.4) for the slots of this list; this independence is a proof experiment, not a claim about the existing physical history law. For each unordered pair of slots take one genuine mincut of its augmented native flow. It has endpoint deletion sets \(D_a,D_b\) and surviving crossing arc sum \(c\), with exact cost \(\sigma_{i_a}(D_a)+\sigma_{i_b}(D_b)+c=M_{i_ai_b}^e\). Delete the specified endpoint occurrences from the sampled packets, and for each remaining crossing conflict or equality delete the cheaper old-weight occurrence. Expected endpoint deletion cost is at most \(R[\sigma_{i_a}(D_a)+\sigma_{i_b}(D_b)]\). The expected crossing charge is at most \(R^2 c\): by product sampling, weighted inclusion caps and the identity \(\min(w_x,w_z)/(w_xw_z)=1/\max(w_x,w_z)\), also for equality. Perform all these deletions simultaneously as a union of occurrence deletions, using the original sets of sampled packets for every debit. A deleted occurrence is paid at most the sum of its individual prospective bills; this is a rigorous upper bound, not a disjointness claim. The actual surviving occurrences are pairwise distinct and jointly \(w\)-homogeneous, so their original summed weight is at most one. Taking expectations gives (55.5). No deletion of actual edges, no rank transfer, no replacement of the physical supports. This argument also handles a common label occurring in three or more sampled packets.

## 3. Fractional atlas tax

Choose any finite family of groups \(J=(i_1,\ldots,i_k;e_J)\), \(k\ge2\), with a single sign per group and nonnegative masses \(q_J\). Multiple groups may reuse labels, histories and physical supports. Assume the **slot-uniform** label marginal of these groups is dominated by \(\lambda\):
\[
 \sum_Jq_J\frac{\#\{a:i_a=i\}}{k_J}\le\lambda_i\quad\text{for each }i.
\]
Write \(Q=\sum_J q_J\le1\), \(L=\sum_Jq_J\log k_J\), and
\[
 C=\sum_Jq_J\sum_{a<b}M_{i_ai_b}^{e_J}.
\]
Then every original optimizer as specified above satisfies, for every \(R\ge1\),
\[
 \boxed{ L-B \le \frac{Q}{\mathrm e R}+
 \sum_Jq_J\log\left(1+R^2\sum_{a<b}M_{i_ai_b}^{e_J}\right)
 \le \frac{Q}{\mathrm e R}+R^2 C. }\tag{55.6}
\]

Proof: AM-GM in (55.5) gives
\[
 -k_J^{-1}\sum_{a=1}^{k_J}\log a_{i_a}^{e_J}\ge
 \log k_J-\log(1+R^2\sum_{a<b}M_{i_ai_b}^{e_J}).
\]
Using (55.4), averaging with \(q_J\), and using each \(g_i\ge g_i^e\ge0\), the claimed upper budget follows from the one slot marginal inequality and (55.2). This only adds numerical **valid comparisons** for actual packets; it never claims that adding overlapping price improvements produces jointly feasible prices. A label used in many groups does not spend the original available gain more than its prescribed \(\lambda_i\) share. QED.

If \(d=L-B>0\), necessarily \(Q>0\). Set \(R=\max(1,2Q/(\mathrm e d))\). Then
\[
 C\ge d/(2R^2). \tag{55.7}
\]
In particular when \(0<d\le2Q/\mathrm e\), \(C\ge \mathrm e^2 d^3/(8Q^2)\). The logarithmic inequality (55.6) is generally stronger than the linear bound. It is valid without a bound on the number of row profiles and without a homogeneous decomposition of the atlas quotient.

For pairs only, an arbitrary subprobability coupling \(\gamma_{ij}\) may be used, with averaged left/right marginals dominated by \(\lambda\); choose either actual sign separately on each nominated pair. Then \(L=Q\log2\), and \(0<d\le Q\log2<2Q/\mathrm e\). Consequently
\[
 \sum_{ij}\gamma_{ij}m_{ij}^{e_{ij}}
 \ge \frac{\mathrm e^2}{8Q^2}(Q\log2-B)^3
       -\sum_{ij}\gamma_{ij}\kappa_{ij}^{e_{ij}}\quad (B<Q\log2).
 \tag{55.8}
\]
An actual fractional matching of cold interfaces suffices: not every pair of labels has to be cold. One may find the largest such \(Q\) by finite bipartite maxflow on the *label* graph of specified interfaces, but the costs \(m_{ij}\) in (55.8) are always computed on the real physical vertices. The label flow does not itself constitute a physical record law. No lift of an index edge is asserted.

## 4. Direct interface with same-history re-entry

Let an arbitrary finite genuine old history law \(P(h)\) have on each history two actual disjoint required banks and priors \(\sigma_h,\tau_h\) there. Use two labels \((h,X),(h,Y)\), with weights \(P(h)/2\), and \(\gamma_{(h,X),(h,Y)}=P(h)\). Choose the literal required sign \(e_h\) for each pair. The atlas budget (55.2) is computed on exactly these priors, and their barycenter is the actual receiver mixture, not presumed to be \(m\). Equality cost is zero because the banks on each history are disjoint. Equation (55.8) implies
\[
 \mathbb E_{h\sim P} m_h^{e_h}\ge
 \frac{\mathrm e^2}{8}(\log2-B)^3 \quad\text{if }B<\log2 .
 \tag{55.9}
\]
If \(\log2-B\ge p^{-D}\) with fixed \(D\), choosing a maxflow separately on each actual h and weighting it by \(P(h)\) gives a single genuine sublaw of mass at least \(\mathrm e^2p^{-3D}/8\), on the correct banks and correct sign; the history marginal is dominated by \(P\), both endpoint conditional marginal ceilings and the original conditional native pair cap are exactly retained. Moreover, since \(m_h^{e_h}\le1\), a history set of probability at least half the RHS has \(m_h^{e_h}\) at least half the RHS. Dividing by those masses incurs at most fixed p-power losses. This follows by \(\mathbb E m\le a+\Pr(m\ge a)\) with \(a\) half the RHS. Conversion to full powered pair caps must use the actual grade reduction in R54 or a measured proper cap, not simply identify the native denominator with the desired atom power.

Equation (55.9) is a same-history test over arbitrary overlapping histories. It does NOT prove \(B<\log 2\). The budget contains true \(I(i;Z)\), true conditional radii, actual active drift and KL to the old owner. R44.5 provides a useful *different* conditional information test for avoiding small physical masks. It does not bound (55.2) for the prescribed cofibers. The two estimates can be used together only on jointly measured histories.

Multiple proposed same-history banks with a common required sign can likewise be taken as one group of length \(k\) on each history; the tax becomes \(\log k\), but the forced sum of receipts may be located on any of its nominated pairs. It cannot certify one preassigned pair unless that pair is the only one with unresolved measured costs (subtract actual upper bounds on all other pairs). Every statement remains on the original graph and prices; no H-dependent finite quotient assumption has been introduced.

## 5. Boundaries and precise next gate

- This strengthens Dot-1 R66.13 even on genuine disjoint partitions: a sparse *set of nominated cold pairs with fractional matching coverage* can force the same \(\log 2\) tax, and its cost is true maxflow, not the raw sum. Intersecting atlas stocks are also allowed; the equality term is essential unless a bound such as (55.3) is verified.
- A large ratio of total edge tariff to native maxflow is possible: a single rare physical receiver of mass \(\varepsilon\) with \(w_x=w_z=\varepsilon^2\) and unit source prior on a distinct label can carry raw tariff \(\varepsilon^{-1}\) but has native receiving cap \(\varepsilon\) (the receiver prior also puts \(1-\varepsilon\) on an isolated allowed label). For positive sign take the only relevant edge to be source-receiver. This is a feasible-price illustration, not a matched full optimizer; no hard-optimizer counterexample is claimed. In the actual normalized owner the clipping and mincut proof is valid without relying on this illustration.
- There is no claim of low \(B\) for narrow prescribed stocks. As a basic check, a disjoint atlas of \(N\) equal old conditional stocks has \(I=\log N\); even without a large radius debit, \(s\log N\) need not be small in the hard regime. R54's zero *local* optimized-sign escape is compatible with a large global comparison bill. Replacing the receiver mixture by \(m\), dropping the radius term or bounding all conditional information by separate unaries is invalid.
- Full original optimum plus fixed \(H\)-freeness still has not been shown to force a polynomial budget slack \(\log2-B\) on actual nominated pair histories, or an alternative native certificate. **First remaining implication:** on the specific reached cofibers, force a paid prescribed-sign native/atom-power law or a strict original comparison; for this approach that means proving sufficient same-history budget slack or deriving a genuinely different original invoice. Dot-2 R44.2 handles re-entry once the true prescribed word is funded. The total arbitrary-H narrow-role-width theorem remains OPEN.

All logarithms are natural. No Lean compilation or unconditional closure claimed.
