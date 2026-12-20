# Variable restoration trees: one cumulative entropy bill on the original labels

**General EH OPEN.** This is a genuine extension of the repeated single-template threshold in [R41](dot3-recursive-rank-and-restoration-round41.md): arbitrary actual unequal children, varying quotient types and depths, only some levels paid, a true deleted stock, and global mixed discrepancies. It does not assert existence of a tree with positive balance for arbitrary H.

## 1. Physical inputs; no fictitious disjointness

Let G be the actual entropy-prime normalized owner, with original prior μ, rank weights u,v, Ψ(G)>1, parameters r,ζ,q, \(s=r/q\), \(\xi=\zeta/q\), old degree y=1/p and active law \(\pi_\theta(x)=\mu_x\theta_x/y\). Let X be an actual discarded subset, mass d<1, with T=V\X, w=1−d and conditional prior ν=μ|T/w. Partition T by a real rooted tree: each parent U is partitioned into its disjoint actual children, and each leaf is a nonempty actual subset. No other vertices are implied by a node. Each nonterminal node U has a nominal simple graph J_U on its children and a conditional child prior \(c_i=\nu(\text{child }i)/\nu(U)\). Define one nominal graph \(G^*\) on the SAME T: keep the actual graph on each leaf, and give any pair in different leaves the bit prescribed at its unique lowest common ancestor. This is only an entropy comparison graph; it is not assumed H-free or used to transport actual degree or rank floors.

Let E_+,E_- be the two actual sign-discrepancy graphs of G[T] vs. G^*. Define \(h(E,\nu)\) as the infimum of \(-\sum_x\nu_x\log a_x\) over actual independent-set inclusion laws on E. Let \(h=h(E_+,\nu)+h(E_-,\nu)\). If one instead pays individual node bills, all E edges have unique lowest common ancestor, no duplicated charge as an edge, although a LABEL may face many bills. For each sign,
\[
h(E,\nu)\le \sum_{U\text{ internal}}\nu(U)\,h(E|_{\text{cross-children of }U},\nu|U).
\]
Proof: sample an actual independent set separately for each node's edge field, including all labels outside U, then intersect. A true tested pair is protected by its own field and all inclusion probabilities multiply for this specifically independent construction. It does not assert independence for accepted physical configurations or allowed reuse of a vertex as two selected distinct roles. Alternatively use **one** actual global error law (separator or cover) and pay h only once; this can be smaller than the sum. All terms refer to the same old prior on T.

## 2. Exact cumulative inequality

Write D for Dot-2's fixed-prior rank entropy, with stable and clique budgets normalized to one, and \(\mathcal E(F,\rho)=D(F,\rho)-sH(\rho)\). The original u,v restricted to T are feasible and their pointwise stationarity gives
\[
\mathcal E(G[T],\nu)
\le \xi\log p-\frac{\log\Psi(G)}q
   +s\log(1/w)+\xi\frac{\pi_\theta(X)-d}{w}.
\]
Indeed \(r H(\nu)+q\mathbb E_\nu\log(u_xv_x)\) equals \(r\log w+\mathbb E_\nu R_x\), and \(\mathbb E_\nu R_x=\log\Psi(G)+\zeta\log y+\zeta(d-\pi_\theta(X))/w\). This comparison uses the true restricted weights, not a purported optimal prior or an inherited rank cap on an edited graph.

The sign-correct intersection argument (multiply original feasible weights by actual discrepancy independent-set inclusion probabilities) gives \(\mathcal E(G^*,\nu)\le\mathcal E(G[T],\nu)+h\). Exact substitution entropy on the **nominal** tree gives the identity
\[
\mathcal E(G^*,\nu)
=\sum_{U\ {\rm internal}}\nu(U)\mathcal E(J_U,c_U)
 +\sum_{C\ {\rm leaf}}\nu(C)\mathcal E(G[C],\nu|C).
\]
For a true proper leaf C, minimality of the original score gives \(\mathcal E(G[C],\nu|C)\ge \xi\log(1/y_C)\), with \(y_C\) measured on that actual local prior and chosen sign (singleton term zero). Thus every real tree of the stipulated kind must satisfy
\[
\begin{aligned}
 &\sum_{U\ {\rm internal}}\nu(U)\,[D(J_U,c_U)-sH(c_U)]
   +\xi\sum_{C\ {\rm leaf}}\nu(C)\log(1/y_C)\\
 &\qquad\le
 \xi\log p+s\log(1/w)+\xi\frac{\pi_\theta(X)-d}{w}
      + h-\frac{\log\Psi(G)}q.                         \tag{T}
\end{aligned}
\]
The term \(\log\Psi(G)/q\) is strictly positive. Equality with the expense bound omitting it is already a contradiction; no presupposed fixed margin. For arbitrary actual X the active-debt theorem gives \(\pi_\theta(X)-d\le (1+\lambda)d\log(1/d)\). For a specific sampled repair use its actual active mass if smaller. A deleted label cannot be charged at multiple depths merely because it was used in several histories: cumulative deletion here is the true set X; the formula uses its ONE mass and active impression.

## 3. Paid levels, variable widths and quantitative limitation

Let \(\mathcal P\) be any designated paid internal nodes. Suppose each such graph J_U is either literally in a fixed EH class (e.g. one carrying a genuine relaxed lift with the required finite-age conditions), or has a separate verified \(D(J_U,c_U)\ge c_0 H(c_U)\), where c_0>0 is fixed. Other nodes need only have \(D\ge0\). Put \(H_{\rm paid}=\sum_{\mathcal P}\nu(U)H(c_U)\), and let \(H_L\) be the actual entropy of the leaf index under ν. The entropy identity \(\sum_U\nu(U)H(c_U)=H_L\) is exact even at varying depths. A sufficient condition for contradiction is
\[
c_0 H_{\rm paid}-s H_L+\xi\,\mathbb E_{\rm leaf}\log(1/y_C)
\ \ge\
 \xi\log p+s\log(1/w)+\xi(1+\lambda)d\log(1/d)/w+h.
\]
This needs only an entropy contribution from some levels, no common arity, uniform depth or compatible selected representatives at others. For example, on a p-wide retained stock, if \(H_L\ge\gamma\log p\), a fixed fraction \(\eta>0\) of this entropy is paid, \(h=o(\log p)\), and the real deletion's active term is \(o(\log p)\), the paid contribution is a genuine strict rank contradiction for sufficiently late parameters. The active term condition follows, for instance, if all retained mass w is bounded below; when w is thin, use the actual \(\pi_\theta(X)\) instead (or the local restriction comparison below). It is not legal to charge unverified nominal signs at every level as if paid.

For thin retention one can remove the artificial blow-up \(1/w\) in the ACTIVE term directly: \(\pi_\theta(X)-d=w-\pi_\theta(T)\le w\), since \(\pi_\theta\) is a true positive probability. Hence the right side of (T) always admits the simpler upper bound \(\xi\log p+s\log(1/w)+\xi+h\) omitting the strict score margin. Thus even a genuinely p-wide thin total stock is enough in the preceding fixed-positive-fraction-of-paid-entropy example. Neither conditional rank inheritance nor transfer from a reoptimized subcarrier is needed.

This locates the remaining recursive question precisely: can arbitrary H-freeness force a physical decision tree with enough paid child ENTROPY and low actual discrepancy, even if most levels are not liftable? Fixed small exact quotient histories alone can still spend \(sD\log p\) per physical refinement; summing their depths does not improve the slope. The tree inequality is a conditional global payment and an exact obstruction to ineffective adaptive scheduling, not such an extraction. No Lean compilation.
