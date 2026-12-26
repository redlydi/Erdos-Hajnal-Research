# Strict Overlap. Exterior pairs on one original saturated stable set

**Partial.** We obtain a power gain in the joint price of two different centers on one actual reference set, while keeping their common donor and excluding both marker neighborhoods and the whole forbidden exterior. At one center the possible second centers have polynomially amplified total old rank relative to that center, even at arbitrarily small prices. There is also a version retaining a preassigned first-center sublaw.

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md). The reference-set argument refines [R126 CP03](https://github.com/redlydi/Erdos-Hajnal-Research/commit/b8d11335fce7b74446993b35758bbd1fbb0e2f04). It addresses the exterior cost in [R110 CP04](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40) for a law of actual incidences. The final distinction between a set of possible contacts and one packet's contacts is important.

## 1. Statement

Condition on actual $a,b$ and let $\kappa$ be the original conditional planting law of $q$ given these markers. Off an arbitrarily small fixed power of $R$ we have $\kappa\le p^B m$ for a fixed $B$. Indeed drop pairs with $R(a,b)<p^{-d}m_A(a)m_B(b)$ at cost at most $p^{-d}$ and use the exact planting formula with $B=d+\beta+2h$. Every $q$ considered lies in $D'\cap Q_{ab}$.

Draw an original saturated stable set $I$ independently of the planting, so $u(I)=1$ and $\Pr(x\in I)=m_x/u_x$. Put
$$
 E=(V\setminus D)\cup N(a)\cup N(b),\qquad J=I\setminus E .
$$
Except with probability at most $(p^{-c}+2/p)p^\nu$, where $\nu=\min(c,1)/2$, we have $u(I\cap E)\le p^{-\nu}$ by Markov. Fix any such $I$. In particular $q\notin J$.

Fix $0<g<1$, $0<e<1-g$, and an integer $r\ge2$ independent of $p$. There is an actual subprobability on $q$ and an unordered set $S$ of $r$ distinct members of $J\cap N(q)$, with the following properties. Write $L=p^e$.
$$
\begin{aligned}
 P_Q&\le\kappa,\qquad |P|\ge1-p^{-\omega(1)},\\
 P(x\in S)&\le L u_x,\\
 P(Q=q,\,x\in S)&\le L\kappa_q\min(1,u_x/u_q),\\
 P(x,z\in S)&\le p^{-g}\min(u_x,u_z)\quad(x\ne z).
\end{aligned}                                                       \tag{12}
$$
The negligible deficit in (12) is conditional on the fixed good pair and reference set. The two preliminary exclusions have only the explicit ordinary error bounds above.

Permute the centers uniformly. This gives exact exchangeability conditional on $a,b,q,I$. After averaging over $I$ the first center has mass at most $L m_x$, and each $(q,x)$ projection at fixed markers is bounded by $L\kappa_q m_x/\max(u_q,u_x)$. The triple marginal is a submeasure of the very same planting. No factor involving the number of near-zero prices occurs.

## 2. Simultaneous construction of all the slots

Greedily put mass on legal records until none with all slots slack remains, using as slots the four upper bounds in (12), including each individual pair. Each step fills at least one slot. Use positive $\kappa$ labels only.

The set $D_0\subseteq J$ of full single-center slots has $u(D_0)\le r/L$. For each donor $q$ let $D_q\subseteq J\cap N(q)$ be the set of its full donor-center slots. Then
$$
 \sum_{y\in D_q}\min(1,u_y/u_q)\le r/L,\qquad u(D_q)\le(r/L)u_q.
$$
The second conclusion uses $r/L<1$. Make a graph on $J$ joining two labels if their pair slot is full. For each $x$ put
$$
 B_x=\{x\}\cup\{z:xz\text{ is a full pair},\ u_z\le u_x\}.
$$
Each record through $x$ uses at most $r-1$ pair slots among these neighbors. Thus
$$
 u(B_x)\le (1+(r-1)p^g L)u_x.                                         \tag{13}
$$

For a donor whose own slot is slack, start with its neighbors in $J\setminus(D_0\cup D_q)$. Repeatedly take a remaining label $x$ of **maximum price** and delete $B_x$. The selected labels have no full pair between them. There are fewer than $r$ selections since otherwise the original record could be augmented. Thus all those neighbors lie in the union of at most $r-1$ of the sets (13).

To make this a bound for one physical source set, choose $g+e<f<1$. Partition $J$ into $O(p^f)$ bins each of weight at most $2p^{-f}$. This is possible by greedy filling since $u_{\max}\le 1/p+M$ by the saturated stable law. For one bin the union of its $B_x$ has weight $O_r(p^{g+e-f})$. Group the slack donors by the at most $r-1$ bin indices of the selected labels. There are only polynomially many groups. In one group $T$ every donor has all its conflicts with $I$ in a single fixed set $W\subseteq I$ together with its own $D_q$. Here $W$ consists of $I\cap E$, $D_0$ and the indicated bin unions. Equality with a member of $I$ is included in $I\cap E$. We have
$$
 u(W)\le p^{-\nu}+r/L+O_r(p^{g+e-f}).
$$
For any actual stable $A\subseteq T$, adjoining $A$ to $I$ after deleting all its conflicts gives
$$
 u(A)\le u(W)+\sum_{q\in A}u(D_q)\le u(W)+(r/L)u(A).
$$
The inherited floor $\alpha(T)\ge K m(T)^s$ now gives
$$
 m(T)\le\left(\frac{u(W)}{(1-r/L)K}\right)^{1/s}=p^{-\omega(1)} .
$$
The polynomial number of groups and $\kappa\le p^B m$ preserve this bound, proving (12). This step charges the forbidden part once per group. It never subtracts its absolute weight from a tiny individual donor packet.

## 3. Keeping an already funded center

There is a directed form on the same good $I$. Let $H(q,x)$ be a given submeasure supported on $x\in J\cap N(q)$ with $H_Q\le\kappa$ and $H_X(x)\le p^{e_0}u_x$, $0\le e_0<1-g$. For example, the Hall law of R126 CP03 §1 before averaging over the independent target packet has this property for any fixed $e_0>0$ eventually. Its source coefficient is the reciprocal of a flat packet weight $p^{-o(1)}$.

Except for $p^{-\omega(1)}$ of its mass this **same** law admits one other center $z\in J\cap N(q)$, $z\ne x$, satisfying
$$
 P_Z(z)\le L u_z,\quad P(q,z)\le L\kappa_q\min(1,u_z/u_q),\quad
 P(x,z)\le p^{-g}u_z .                                                 \tag{14}
$$
Indeed use slots $H(q,x)$ and the three ceilings in (14). The full $z$ and $q,z$ slots give $D_0$ and $D_q$ as before with $r=1$ in their bounds. For each $x$ the set $B_x$ consisting of $x$ and all $z$ with full directed slot has weight at most $(1+p^{g+e_0})u_x$. For a slack input $(q,x)$ every neighbor of $q$ in $I$ is in $I\cap E$, $D_0$, $D_q$ or $B_x$. Group by a bin of $x$ with $g+e_0<f<1$ and repeat the same rank bound. A donor can occur in several groups, but the union still has negligible $\kappa$-mass, and the original $H_Q$ cap suffices. Extra recorded labels are kept via the original conditional law given $(q,x)$.

## 4. Actual rank available at a center

Use either a uniformly ordered pair from (12) or the pair in (14). Write $w_x=P_X(x)$ for the first-center row and $P_{XZ}$ for its joint measure with the second. For every set $F_x\subseteq J$, allowed to depend on $a,b,I,x$,
$$
 P_{XZ}(x,F_x)\le p^{-g}u(F_x).
$$
For $0<d<g$ the total cost of discarding $w_x<p^{-d}u_x$ is at most $p^{-d}$. In any remaining row the set of possible second centers has weight at least $p^{g-d}u_x$. Even after excluding any such $F_x$ of weight at most $p^{g-2d}u_x$, the conditional loss is at most $p^{-d}$. Under (12) each second label also has conditional probability at most $p^{-g+d}$, since the pair ceiling uses the **smaller** price.

One can retain a witness to the common stable rank simultaneously. After averaging over $I$, the $(a,b,q,x)$ projection from (12) satisfies the original symmetric tariff bound. Apply the [smaller-trace packing](astra5-stable-packing-of-the-smaller-marker-trace.md) to that projection, retaining $I,z$ by disintegration. Equivalently for the larger-endpoint rank use [R110 CP04 §1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40). The donor $q$ used for the exterior edge is still the actual first donor in the retained common set. Upper bounds on projected submeasures persist under this thinning. The marker order is on all of $D\cap N(x)$ as corrected in [R127 CP01 §1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/c400126c55e288503d887fb9cdd28a1b79c0a72a), so it survives forgetting the donor.

The row bound in §4 is after summing over $q$. The set of possible second centers can depend on that summation. It need not occur as the neighborhood of a single common stable packet, and the excluded set $F_x$ cannot depend on the sampled $q$ for this estimate. In particular every new center still misses both markers. No private donor is certified by its presence. This leaves the numerical lower bound for Strict Overlap open.
