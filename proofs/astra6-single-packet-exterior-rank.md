# Exterior rank for a single packet of common donors

**PARTIAL for Strict Overlap.** All prices, vertices and measures below refer to [R35 §1](astra-round35-strict-overlap-full-optimization.md). The result concerns one actual stable packet through the original donor. Even when its weight is below the cost of the forbidden region, the entire packet can send its old weight to exterior centers other than the original center. The assignments share the old vertex capacities. They use actual incidences on a single retained submeasure. The recipient set for each individual donor is stable. Stability across different donors is a separate issue.

## Retaining both ends at once

Use a nonnegative law $H(a,b,q,x)$ on the original histories with $q$ the planted donor, $x\in X_{ab}$ and $qx$ positive. Suppose

$$
 H(a,b,q,x)\le D_0 R(a,b)\frac{m_q m_x}{\max(u_q,u_x)}.
 \tag{1}
$$

No conditional independence given an endpoint is needed. The input of [Astra-5 §1](astra5-exterior-pairs-on-one-saturated-stable-set.md) after averaging over its reference set has (1) with polynomial $D_0$ on its good pairs. The measure on the actual planted triples is only thinned. Extra labels are kept by disintegration. In particular nothing here imposes a new choice of the two markers.

Write $U=1/p+M$ and partition the edges at fixed markers by
$w/2<\max(u_q,u_x)\le w$, $w=2U\,2^{-j}$ for $j\ge0$. Fix any inverse power $\epsilon=p^{-E}$ and set
$$
 B_w=K(\epsilon w^2)^s,\qquad L_w=B_w/8 .
$$
For large $p$, $B_w/w\ge p^{1-o(1)}$ uniformly since $2s<1$ and $U=(1+o(1))/p$.

There is a single submeasure $W\le H$, losing at most $32D_0\epsilon U$, with the following simultaneous properties at every retained marker pair and scale.

* At each fixed $x$, the masses $W(a,b,q,x)$ as $q$ varies are a nonnegative linear combination of vectors $u\,{\bf1}_C$, for genuine stable packets $C$ of common donors in $D'\cap N(x)$ with $u(C)\ge L_w$.
* At each fixed $q$, the masses $W(a,b,q,x)$ as $x$ varies are a nonnegative linear combination of vectors $u\,{\bf1}_A$, for genuine stable packets $A$ in $X_{ab}\cap N(q)$ with $u(A)\ge L_w$.

Only positive entries of the same $W$ occur in either representation. Both statements also hold with additional fixed conditioning labels if (1) holds with $R$ replaced by a probability on the fixed labels and markers. When the added labels represent actual extra guards, all restrictions already imposed on $H$ remain literal.

### Proof

First pack one coordinate at a time on the original edge masses. For example, at fixed $a,b,x,w$ take any stable set of positive residual donors of old weight at least $B_w$, subtract the largest possible multiple of its $u$ vector and keep this multiple as a packet. Repeat until impossible. The residual support has old stable rank less than $B_w$, so its original mass is less than $\epsilon w^2$ by R35 (3). By (1) its residual edge mass is at most $2D_0 R(a,b)m_x\epsilon w$. Repeat at fixed $q$ for the other coordinate, starting with the same $H$. This is the weighted packing estimate of [R110 CP04 §1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40) used directly on the measures. Summing $\sum_j w=4U$ gives a total of at most $16D_0\epsilon U$ for the two residues. The number of occupied scales can be arbitrary.

The issue is to make the two packings valid on exactly the same edges with exactly the same masses. Split each edge into records by giving it its two packet names, independently **conditional on the edge**, in the proportions of the two decompositions. Use a null name for a residue. Remove records with either name null. Repeatedly deactivate a packet name if less than $1/4$ of its initial mass remains, deleting every remaining record bearing that name. All sets are finite.

If the final deleted mass is $r$ and the initial deletion is $e$, then $r\le e+2r/4$. In fact each deactivated packet is charged at most a quarter of its initial mass, and all its initial records belong to the final deletion. Each record has just two names. Hence $r\le 2e$. Project the surviving records back onto the actual edges to obtain $W$.

Within any surviving packet $S$ of initial incidence $\lambda u\,{\bf1}_S$, the remaining incidence is $\lambda u_i h_i$ with $0\le h_i\le1$ and $\sum_S u_i h_i\ge B_w/4$. Decompose $h$ into extreme points of
$$
 [0,1]^S\ \cap\ \{z:\ \sum_S u_i z_i=\sum_S u_i h_i\}.
$$
Each extreme point has at most one fractional entry by a two-coordinate perturbation. Round that entry randomly to zero or one preserving its mean. Every resulting subset has weight at least $B_w/4-w\ge L_w$. It stays stable, and the convex combination gives the exact remaining incidence. Applying this independently to the two lists of packet names changes neither edge mass. This proves both representations.

## What this buys at an actual fixed packet

Fix a positive edge $(a,b,q,x)$ of $W$. Choose one donor packet $C$ through $q$ at $x$. For **each** $c\in C$ there is a stable exterior packet $A_c$ through $x$ at $c$ of weight at least $L_w$. In particular this holds on the same realization of $C$, without summing over possible first donors to enlarge the set of contacts. Every $z\in A_c$ has $W(a,b,c,z)>0$.

Take any $C_0\subseteq C$ containing $q$ with $L_w/8\le u(C_0)\le L_w/4$. Such a subset exists by starting with $q$ and stopping at the lower threshold, since all prices are at most $w=o(L_w)$. After seeing all the packets choose any forbidden set $F$ of old weight at most $L_w/4$, even depending on the entire record. Put $T_c=A_c\setminus(F\cup\{x\})$. Then $u(T_c)\ge L_w/2$. Consequently
$$
 f(c,z)=u_c\,\frac{u_z{\bf1}_{z\in T_c}}{u(T_c)}
 \quad(c\in C_0)
$$
has row sums exactly $u_c$ and column sums at most $2u(C_0)u_z/L_w\le u_z/2$. All recipients are real $00$ labels inside $D$. The entire charge is at least $B_w/64$, exceeding either root price by a factor $p^{1-o(1)}$. There is no subtraction of $m(V\setminus D)$ or $m(N(a)\cup N(b))$ from this possibly very small weight.

An individual exterior packet can also be chosen with its exact probabilistic cost. At a positive edge choose its packet with probability proportional to the contribution of that packet to the edge, then sample the variable endpoint with law $u/u(S)$ in that packet. The old and new endpoints are exchangeable given the fixed endpoint and the packet under $W$. The new edge has exactly law $W$, including the two markers and scale. The reverse operation uses the other representation. Any finite sequence of these operations specified in advance preserves $W$ at every step. The original record may be kept throughout. This equality of measures does not apply to adaptively chosen successful steps, and the deterministic flow $f$ above is a local old-rank statement only.

## Scope of the conclusion

The argument pays the exterior charge for one common packet that was missing from [the pair estimate](astra5-exterior-pairs-on-one-saturated-stable-set.md). It uses separate stable $A_c$ for distinct $c$. Their union need not be stable or lie in one saturated reference set. The shared column bound alone cannot be used as if it were the incidence of such a set. Every member of $C_0$ is still common to both markers and every $T_c$ still misses both. The argument does not assert a private donor or a lower bound for $J$.
