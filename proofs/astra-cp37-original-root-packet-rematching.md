# CP37. An original planting with two private packets and a uniform obstruction to rematching

**PARTIAL for Strict Overlap, original R35 LOG.** We prove an obstruction for whole packets with arbitrary dependence between their private donors. It applies to *all* reassignments of an original root packet to a common saturated receiver after seeing those private packets. We also obtain a growing induced matching of actual planted roots respecting the resulting exclusions. No new optimizer or further forbidden type is used.

Initial remote revisions were Astra 297a984a35e51107dba501bb8eba1b10ed0bcddf, Dot-1 d2a8b586e8ca96b1a5094eb18f2bc28c902991cb, Dot-2 d088f82770b3d8bd278e73859cfbe3560fbcfae1, Dot-3 a4d1b6612f87a1fd50bc1b771377e50d2a527e2c and Grok 02608ab3b22116892de8d1c510f055d47477b3f9. The inputs are [R35 §§1,3](astra-round35-strict-overlap-full-optimization.md), the conditional planting of Dot-1 R107 CP03, its full-row representation CP06, and the same-packet observation of Dot-2 R90 CP13/18. The two private witnesses of R231 use a different pair law.

## 1. Correlated private choices at an original root

Write $i=(a,b)$, $R_i$ for the original pair law, $r_i=R_i/(m_A(a)m_B(b))$, and fix $d>0$. Keep $r_i\ge p^{-d}$ at cost at most $p^{-d}$ in $R$. On each retained pair the original conditional law is
$$
 \sigma_i(q)=\frac{m_q1_{q\in D'\cap N(a)\cap N(b)}}
 {m(D')m_A(N(q))m_B(N(q))r_i}\le Bm_q,\qquad B=p^{\beta+2h+d}.
$$
Here $m_A,m_B$ are conditional probabilities. Off the indicated support set the numerator is interpreted as giving value zero. Let $s_i(x),t_i(x),v_i(x)$ denote the clipped R35 inventories of the actual $10,01,11$ cells at $x$, respectively. Set them to zero outside $X_i=00$ in $D$. Put $J_*=\sum_iR_iJ(i)$ with the full original law.

For each retained pair use any subprobability $\Gamma_i(q,x)$ on the true planted $qx+$ with $x\in X_i$, rows at most $\sigma_i$, columns at most $m_x$, point cap $C\sigma_i(q)m_x/u_q$, $C\ge1$. Given the full $(i,q,x)$ draw any two random sets $U,V$ of private labels in the respective cells, with
$$
 \Pr(y\in U\mid i,q,x)\le L_A m_y/u_y,\qquad
 \Pr(z\in V\mid i,q,x)\le L_B m_z/u_z,\qquad L_A,L_B\ge1 .
$$
They may be formed from one actual stable packet, many packets, or a coupled selection. Let $g$ be the mass under $R\Gamma$ where $x$ hits both sets. Then
$$
 J_*\ \ge\ \frac{g^2}{CB L_A L_B}.                                      \tag{37.1}
$$
Indeed, the conditional success probability $h$ is at most each of $L_A s_i(x),L_B t_i(x)$ by the two union bounds, hence $h^2\le L_A L_B s_i(x)t_i(x)$. Cauchy with total mass at most one and $\Gamma_{i,X}(x)\le CBm_xv_i(x)$ proves (37.1). Only the two conditional inclusion bounds are needed. They can also be imposed after averaging over $q$ at fixed $i,x$. The conclusion would not follow from blanket unconditional donor unaries by this calculation.

## 2. A single physical exclusion holding against every rerouting

Take random private sets $U_i,V_i$ with the two inclusion bounds given $i$ alone. The following applies, in particular, to unions of $L$ saturated stable packets restricted to each actual wing, using the very same $L$ packets on both wings. Their joint law is retained. Even dependence among those packets is allowed with the stated individual marginals. Define
$$
 Z_i=\{x\in X_i:N(x)\cap U_i\ne\varnothing,\ N(x)\cap V_i\ne\varnothing\}.
$$
Independently of these sets given $i$, sample one old saturated stable receiver $K$ with $u_x\Pr(x\in K)=m_x$. Allow the choice of **all** assignments to depend on $i,U_i,V_i,K$. Put
$$
 d_i(x)=\sum_{q\sim x}\sigma_i(q)/u_q,\qquad
 D_i(K)=\sum_{x\in K\cap Z_i}u_x\min(1,d_i(x)).
$$
The following expectation is over retained pairs with their unnormalized original masses:
$$
 \mathbb E D_i(K)\le \sqrt{B L_A L_B J_*}.                               \tag{37.2}
$$
To prove it, $\Pr(x\in Z_i\mid i)^2\le L_A L_B s_i(x)t_i(x)$ and $\min(1,d_i(x))\le B v_i(x)$ on $X_i$. Integrate first in $K$, then apply Cauchy with weights $R_i m_x\min(1,d_i(x))$ of total at most one, keeping a single factor $B$.

For every fixed realization, the mass sent into $Z_i$ by **any** positive-edge assignment with columns at most $u_x1_{x\in K}$ and arc ceilings $\sigma_i(q)u_x1_{x\in K}/\max(u_q,u_x)$ is at most $D_i(K)$. Sum the ceilings at the column, then intersect with its capacity. Thus (37.2) controls the expectation of the *pointwise supremum* even if an adversary picks the best entire assignment after seeing the private draws. One does not multiply the unconditional laws of the chosen donors. For any $\epsilon>0$ the exceptional probability for $D_i(K)>\epsilon$ is at most $\sqrt{B L_A L_B J_*}/\epsilon$. The same $K$ and the same unrestricted private packet draws can serve every pair in this averaged assertion by Fubini, without a union bound over the number of pairs.

## 3. Large physical matchings with this uniform exclusion

Let $c=(1-t)e^{-\xi}B^{-t}=p^{-o(1)}$, with $t=s+\xi$ as in R35. There is a genuine stable packet $P$ drawn with weighted inclusion $c\sigma_i$. Indeed $\alpha(T)\ge e^{-\xi}m(T)^t\ge e^{-\xi}B^{-t}\sigma_i(T)^t$ on the source by R35 (3) and the original sparse radius. Against a nonnegative test function with decreasing $\sigma_i$-quantile $f^*$ the maximum weighted stable sum dominates $e^{-\xi} B^{-t}\sup_z z^t f^*(z)$. Integrate $z^{-t}$ and separate in the downward closed stable incidence hull.

At fixed $i,U_i,V_i,K$ average actual full Hall assignments $P\to K$ over this unchanged packet law. They may be selected using the entire environment. Hall follows by appending any source subset to $K$ minus its closed neighborhood. Dividing by $c$ gives a probability $G$ with rows exactly $\sigma_i$ for **every** environment, columns $\le u_x1_{x\in K}/c$, and point bound $\sigma_i(q)u_x1_{x\in K}/\max(u_q,u_x)$ (including equality). Here the column of $G$ has a factor $1/c$. Apply §2 to $cG$, not to $G$. No equality survives in $X_i$. Thus every such $G$ satisfies
$$
 G\{x\notin X_i\setminus Z_i\}\le [u(K\setminus X_i)+D_i(K)]/c .
$$
This is a simultaneous bound for full-row reassignments, not a division of several colors at a receiver.

For $k$ records use independent draws of $G$ conditional on this **same** environment. All receiver labels are in $K$. Reject any endpoint outside $X_i\setminus Z_i$ and any off-diagonal root-to-receiver positive edge. The original common $i$ and the joint root rows $\sigma_i^{\otimes k}$ before rejection have not been tilted by any receiver choice. For two positions the conditional source marginal is exactly $\sigma_i$, while the other column is at most $u_x1_{x\in K}/c$. Averaging over $K$ and using $m(N(q))\le1/p$ costs at most $1/(pc)$ per ordered off-diagonal bit. Diagonals are genuine positive edges. A repeated root or receiver would violate an off-diagonal bit, and the two shores are disjoint by the marker words. Receivers are mutually nonadjacent. **Root-root bits are free** at this stage. The resulting sublaw has mass at least
$$
 1-p^{-d}-\frac{k}{c}
 \left[p^{-c_D}+2/p+\sqrt{B L_A L_B J_*}\right]
 -\frac{k(k-1)}{pc},                                                     \tag{37.3}
$$
where $m(V\setminus D)\le p^{-c_D}$. Every receiver misses one of the two *entire* private sets. Equivalently at least $\lceil k/2\rceil$ miss the same complete set. Under superpolynomial failure this holds with mass $1-o(1)$ for polynomial $L_A,L_B$ and $k=\lfloor p^\gamma\rfloor$, $0<\gamma<\min(c_D,1/2)$.

To impose **also** all root-root nonedges, draw one $P$ with size-biased law $u(P)/c$ times its original law. Use that single actual matching divided by $u(P)$ independently $k$ times conditional on $P,K$ and the private sets. Each single-record marginal is still $G$, so all first-order losses above remain. Conditional on $P$, a pair of different positions has source distribution $u|_P/u(P)$ for one and receiver distribution bounded by $u|_K/u(P)$ for the other. The $K$ average costs $\le1/(p u(P))$, and size bias gives $\le1/(pc)$. Thus (37.3) also holds for a true induced matching on these $2k$ labels, with each root marginal exactly the planted $\sigma_i$ before filtering. The joint roots in this version use the size-biased **same-packet** law, not $\sigma_i^{\otimes k}$. The first pair $(i,q_1)$ retains the original planting as a sublaw in both versions.

## 4. Audit and first gap

This controls all rematchings even with polynomially many privately sampled packets. It still allows the case where every possible receiver misses a private set. In particular at the two Paley-13 pairs in CP36 and in both regular bipartite fixtures there, every literal $00$ label is missing an entire word neighborhood. Consequently (37.1) has $g=0$ and (37.2) has $D_i(K)=0$ whenever the common roots have the required bits. The asymptotic lower bound (37.3) is not asserted on a fixture lacking the hard floor.

The unresolved step is to force positive inverse-power mass of a true $qx+$ assignment into $Z_i$, or to contradict the original score using the simultaneous omissions in (37.3). The coupling of the private draws to one another is unrestricted, but the $K$ average in (37.2) requires its stated independence or a separate domination bound. No marginal bound in R231 supplies the conditional inclusions at an arbitrary imposed $(i,x)$. No claim of unconditional positivity follows.
