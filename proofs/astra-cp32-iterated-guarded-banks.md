# CP32. Iterating guarded banks to growing depth and a lower bound on the number of apices

**PARTIAL for EH.** On either hypothetical [CP16](astra-cp16-local-scale-lift-test.md) owner separately, there is a family of actual banks on which a guarded covering set must have unbounded size. There is also a growing family of exactly anticomplete stocks. All assertions are consequences under hypothetical failure. No actual EH counterexample is asserted.

Keep the fixed unliftable positive index $T$ of order $k$, and omission constants $c,\delta>0$ selected before optimization. We may take $k\ge2$ since the one-index lift is realized by a positive edge with an additional vertex missing one specified endpoint, available by the copy and sparse-row bounds below. Use $q=s$ on R35 and $q=s-2\tau$ on R219. In both cases $\lambda=q/\xi\to0$. Use the region in (16.1), further restricted to labels of positive closed mass at most $p^{-1/2}$ in the **global** prior. Call this $G_0$. Its mass tends to one by the global row bound or energy Markov. All descendants use the original graph and prior.

## 1. Uniform children even when the exponent of the parent grows

Fix an integer $a_0>10$ with $a_0\delta>10$. Put $C=ka_0+6$. For a stock $U\subset G_0$ of mass at least $p^{-b}$, $1\le b\le1/(4q)$, write $R=1+\lambda b$, $a=a_0 R$. There are $k$ distinct anchors in $U$ inducing $T$ and disjoint actual replacement banks in $U$ excluding those anchors, each of global mass at least
$$
 p^{-b-C R}.                                                 \tag{32.1}
$$
This is uniform in $b$, which need not be bounded.

Indeed for any residual of relative mass at least $p^{-3a}$, (16.1) with $P\le1$ gives in each sign a conditional closed row at least
$$
 p^{-1-\lambda(b+3a)-o(1)}\ge p^{-2R}.
$$
For R219 the extra exponent is $2L\tau/\xi+(2+2\tau/\xi)/\log p=o(1)$ and the two energies are used separately. For R35 use its own radius. Also $M/m(U)\le p^{-(3/4-o(1))/q}$ and $qR\le q+q/(4\xi)=o(1)$. Thus collisions in $\lfloor p^a\rfloor$ draws from $m_U$ cost $o(1)$ and the maximum relative atom is $o(p^{-C R})$.

The closed-row replay of CP15 records at most $1+3a p^{2R}\log p<p^{3R}$ positions before the cutoff. The two-sign union error for $\lceil p^{4R}\rceil$ further positions is bounded by
$$
 2(1+p^a)^{\lceil p^{3R}\rceil+1}p^{-2a\lceil p^{4R}\rceil}=o(1)
$$
uniformly for $R\ge1$. Both homogeneous numbers are smaller than $3p^{4R}$ with high probability. The omission bound forces a copy of $T$, giving labelled probability at least $p^{-ak}/2$. Delete tuples for which some replacement fiber has relative width below $p^{-ak}/(4k)$, losing at most $p^{-ak}/4$ by conditioning on the other positions. Disjoint selection after removing anchors, rounding by the relative atom bound, gives (32.1). All signs to the other anchors are actual.

Outside the union of the $k$ closed positive anchor rows, **each** vertex misses at least one of these banks entirely. Otherwise its chosen neighbors, distinct by disjointness, give the forbidden relaxed lift. In particular it cannot itself lie in a chosen helper position, since contacts are open. This holds for every node, not only on average.

## 2. A simultaneous exceptional set and a covering lower bound

Start with any $U\subset G_0$ of mass at least $p^{-1}$. Put $b_0=1$, $b_{i+1}=b_i+C(1+\lambda b_i)$ and
$$
 h=\left\lfloor \frac{\log(1/\xi)}{2C\lambda}\right\rfloor.
$$
Since $1+\lambda b_i=(1+\lambda)(1+C\lambda)^i$, for $i\le h$ we have $q b_i\le(1+\lambda)\sqrt{\xi}=o(1)$. Thus §1 applies recursively through all levels, building the entire $k$-ary tree with its $k^h$ disjoint leaves of mass at least $p^{-b_h}$. By (16.3),
$$
 h\to\infty,\qquad h/\log p=O_H(\xi\log(1/\xi)/\log(1/q))=o(1).
$$
All adaptive width costs are inside $b_h$. All anchors together have closed rows of union mass at most $k^{h+1}p^{-1/2}=p^{-1/2+o(1)}$. Denote this one exceptional set by $E$.

For every physical $x\notin E$, the number of leaves touched by $x$ is at most $(k-1)^h$. Indeed a miss at a node's child is inherited by every descendant of that child. Consequently any set of apices outside $E$ touching all the leaves has size at least
$$
 \boxed{ (k/(k-1))^h . }                                    \tag{32.2}
$$
This counts a shared apex once, however many leaves it touches. For any **fixed** depth the same statement holds with a fixed polynomial width exponent for every leaf. Thus under the hard hypotheses no uniform constant number of guarded apices works across all fixed depth and width parameters. This is not a lower bound for a single prescribed list of $k$ roles.

## 3. Exact anticomplete family and a rank check

Average over the leaves. Some leaf $B$ has global open neighborhood union of mass at most
$$
 \rho=(1-1/k)^h+k^{h+1}p^{-1/2}.
$$
One can use a subbank with $p^{-b_h}\le m(B)\le 2p^{-b_h}$ by the global atom bound. Remove $B\cup N(B)$ from the current stock, rebuild the tree in the remainder, and repeat starting from $G_0$. Each iteration costs at most $\rho+2p^{-b_h}$. For all sufficiently late owners this gives
$$
 l=\left\lfloor\frac{1}{4(\rho+2p^{-b_h})}\right\rfloor
$$
disjoint banks of mass at least $p^{-b_h}$ that are pairwise **exactly** anticomplete. Every starting stock still has mass above $1/2$. In particular $\log l=\Omega_H((\xi/q)\log(1/\xi))$. No independence between the exceptional sets at different iterations is used.

Stable witnesses taken one per bank do unite, so the precise available rank payment is
$$
 1\ge\sum_i\alpha_u(B_i)\ge l K p^{-q b_h}
$$
by (16.1). This check does not yield a contradiction. The growth of $\log l$ is $O_H(h)$ whereas even $\xi\log p$ can be much larger, and the term $q b_h\log p$ must also be paid. The first missing step here is to improve the width cost per generation or obtain a stronger rank payment on the same banks. A path connecting all banks to one root as in CP29 does not conflict with (32.2).
