# CP26. A diffuse obstruction on almost the whole energy owner

**PARTIAL for EH.** This uses R219 alone. It distinguishes an exact minimax optimizer from a feasible separating witness for a specified coverage threshold. The latter suffices to rule out the strategy of eliminating only large multipliers. Inputs are [R224](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5b1de7d4c2a9a4aef73f31faaf0f97c9bb946ed9/proofs/dot3-round224-collective-hall-contraction-variable-rank-tariffs.md) §2, [R226b](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5b1de7d4c2a9a4aef73f31faaf0f97c9bb946ed9/proofs/dot3-round226b-fractional-independent-conflict-covers-and-exact-dual.md) and [R227](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5b1de7d4c2a9a4aef73f31faaf0f97c9bb946ed9/proofs/dot3-round227-flexible-coverage-dual-original-rank-tail-and-atomic-compressibility.md).

Assume the hypothetical stabilized sequence of [CP16](astra-cp16-local-scale-lift-test.md). Keep $A,K,q$ of CP25, choose any constant $0<\beta<1/2$, and put $k=\lfloor p^\beta\rfloor$. We prove an **upper** bound $p^{-\beta+o(1)}$ on flexible coverage for a family of actual subgames of macroscopic original mass. It is necessary under the full original score. There is a dual witness to that upper bound whose probability on each physical label is at most a constant times its original mass. Even its field at the certified threshold is uniformly smaller than every inverse polynomial.

## 1. Balanced homogeneous cells with no age cutoff

Discard from $A$ the labels with $p c_x^+$ or either reverse field $r_x^\sigma$ above $\sqrt{\log p}$. The retained region has mass $1-o(1)$ by (219.7) and the three mean-one identities. Also $\eta=O(s+\xi)$ by (219.6) on a two-part partition. By (219.2) the smaller price $w_x=\min(u_x,v_x)$ satisfies there
$$
 K m_x^q\le w_x\le p^{o(1)}m_x^{q/2}.                         \tag{26.1}
$$
The lower bound uses the singleton of (16.1) and the other price at most one. For the upper bound drop the nonpositive row logs, bound the positive fields as above, and take a square root.

Bin by $2^{-j-1}<m_x\le2^{-j}$, by which price is smaller (break ties consistently), and by dyadic intervals for that price. There are $O(1+j+\log p)$ bins at level $j$ by (26.1), and $j\log2\ge(1-o(1))\log p/q$ by CP15. Fix $0<\epsilon<1/2-\beta$. Within a bin take disjoint compatible packets of size $k$ for the smaller price as long as residual mass is at least $2^{-\epsilon j}$. Indeed (16.1) forces that rank at least $K2^{-\epsilon jq}$. A maximizing packet has at least
$$
 Kp^{-o(1)}2^{(1/2-\epsilon)jq}> k
$$
members eventually, uniformly in $j$. Truncate to exactly $k$. The sum of the residual mass bounds is $o(1)$ by geometric summation over all levels, with no bound on their number. This produces cells $C_i$, masses $c_i$, with $c_{\max}\le k M$. Within each cell both masses and summing prices separately have ratio at most two. The exterior consists of all discarded labels. This step works irrespective of the age distribution.

## 2. A logarithmic choice of actual coverage law

For each assignment of representatives $r$ drawn as in R224, consider each sign separately and only its summing cells. Use $U_i=C_i\setminus\{r_i\}$, $g_i=w(U_i)$ and the flexible graph $F_r$ of R226b. Over laws on its actual independent sets $J$ choose one maximizing
$$
 \sum_i c_i\log(1+a_i/w_{r_i}),\qquad a_i=E w(J\cap U_i).
$$
Empty sums are zero. With the two separately chosen laws on the same representatives,
$$
 E_r\sum_{i\text{ in both lists}} c_i\log(1+a_i/w_{r_i})
 \le 2\log 2+(s-\tau+\xi p k M)\log k-\eta.                 \tag{26.2}
$$
For clarity the sign price that assigns $w(J\cap U_i)$ to each summing representative and zero elsewhere is itself feasible. In any compatible representative packet the corresponding retained labels together form an old compatible packet by the definition of $F_r$. Average, then mix equally with unchanged prices on the representative graph. These two prices have log gain at least the displayed sum minus $2\log 2$ relative to unchanged representative prices. Apply the score calculation of R224 (224.4), which uses only feasibility for this receipt. Explicitly, old log prices are recovered in expectation, entropy drops by $H_*$, the mean positive energy rises by $E_+\le c_{\max} H_*$, and Jensen conditional on each representative bounds the increase in the sum of mean log closed rows by $R_\Delta\le H_*$. The latter holds since only one sign can have missing internal mass in a homogeneous cell and its multiplicative row factor is at most $c_i/m_x$. With $H_*\le\log k$ this gives (26.2). All these trials are proper.

For every independent set $J$ in the given sign, differentiation towards its point mass gives
$$
 \sum_i\frac{c_i w(J\cap U_i)}{w_{r_i}+a_i}
 \le\sum_i\frac{c_i a_i}{w_{r_i}+a_i}\le1.                 \tag{26.3}
$$
Let $\zeta>0$ tend to zero so slowly that the right side of (26.2) without $-\eta$, divided by $\zeta\log p$, tends to zero. With probability $1-o(1)$ in $r$, the cells with $1+a_i/w_{r_i}>p^\zeta$ have total mass $o(1)$ by Markov twice. Retain all other cells. For **every** independent set in either resulting graph,
$$
 m(J)\le \sum_i 2c_i |J\cap U_i|/k\le 4p^\zeta/k.           \tag{26.4}
$$
Here $w(J\cap U_i)\ge |J\cap U_i| w_{r_i}/2$. The deleted cells and representatives together with the old exterior cost only $o(1)$ in original mass. The assertion holds for every balanced partition of the stated size covering $1-o(1)$, with the probability taken for that partition.

## 3. A dual obstruction insensitive to atomic peeling

Choose either retained sign list of total cell mass $C\ge1/3$, which exists. Use $\lambda_i=c_i/C$ in (226b.2) on this subgame, zero elsewhere. For each independent set the objective is at most
$$
 \sum_i \frac{c_i w(J\cap U_i)}{C g_i}
 \le\frac{2 p^\zeta}{C(k-1)}=:\theta_0                       \tag{26.5}
$$
by (26.3). The induced dual probability on each $x\in U_i$ is $\lambda_i w_x/g_i\le 8m_x/C$. It remains diffuse after any deletion of cells of total mass $o(1)$ and renormalization. In particular removing any polynomial number of physical labels and even their whole cells costs $o(1)$.

Use $R_i=\lambda_i/(\theta_0 g_i)$ for this **certified upper bound**. Then $\sum g_iR_i=1/\theta_0$, every flexible independent set has $Rw$-weight at most one, and
$$
 0\le R_i\le 8 M^{1-q}/(C K\theta_0)=p^{-\omega(1)}
$$
by (26.1). Consequently the original comparisons (227.2)–(227.4) apply to this field. In fact (227.3)–(227.4) already follow here by pointwise domination by the unchanged summing price, keeping the opposite normalization on $T$. In (227.5) the first lower bound with this $\lambda$ applies to $\theta_0$ by the same Gibbs argument. The large-field atomic alternative of R227 never activates at any polynomially large multiplier for this witness. This is **not** a claim that the exact minimizing dual at its own possibly much smaller $\theta$ has small multipliers. It proves that even a polynomial threshold can be obstructed without any such multipliers.

## Boundary

A contrary structural theorem would have to defeat (26.4) or produce a different gain. In particular one needs a genuine large independent subset of the flexible wrong pairs on a suitable assignment with enough probability, or a method using the conflicts themselves. These are masked graphs. A homogeneous set theorem on induced subgraphs of the original owner cannot simply be applied to them. No equality of R35 and R219 histories is used.
