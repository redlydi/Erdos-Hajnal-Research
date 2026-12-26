# CP38. Three private traces of the actual planted triple and the obstruction between packets

**PARTIAL for Strict Overlap, R35 LOG.** We work directly on the full planting from [R35 §1](astra-round35-strict-overlap-full-optimization.md). In particular there is no thinning into a new product of marker banks, no requirement that either private cell have polynomial mass, and no need to change the marker sign. We prove that for almost the entire original triple law one common stable packet simultaneously provides almost full *individual original rank* in the three prescribed private traces below. This includes the two opposing wings and a third trace for the original root. It also works simultaneously for a growing list with exclusions across the list. We then compare two independent such packets at the very same triple.

We use the full row matching of Dot-1 R107 CP06 as stated in [CP37 §3](astra-cp37-original-root-packet-rematching.md). Dot-1 R108 CP07 (2456dca4) and Dot-2 R91 CP04 (ea75e398) motivate counting distinct contacts in addition to old weight. The new conclusions below concern the actual mixed 10/01/00 words for one unchanged planting and the comparison between packets.

## 1. Conditional original rank, including both other marker exclusions

Draw $H=(a,b,q)$ with the original joint law, so $q\sim m_{D'}$ and the markers are independently drawn from their hits at $q$. Write $c_D>0$ for the exponent of $m(V\setminus D)$. With $d>0$ fixed put
$$
 B=\max(p^{D_*+h},p^{\beta+2h+d}),\qquad
 b_0=(1-t)e^{-\xi}B^{-t}=p^{-o(1)} .
$$
For each of the three positions $j$ the true conditional law $\sigma$ of that position given the other two is bounded by $Bm$. For the root position this statement is restricted to $r_{ab}\ge p^{-d}$ as in CP37, which costs at most $p^{-d}$. For a marker position we always use the full unfiltered original law conditional on the other two. **Filters are applied only after the bounds**, so no posterior of a filtered law is treated as unchanged.

Take $n$ independent original triples and a single independent original saturated stable packet $K$. Index the $3n$ positions by $j$, let $h_j$ be their labels, and condition on all positions except $j$. For any such history define
$$
 T_j=K\cap D\cap N(h_j)\ \setminus\ \bigcup_{\ell\ne j}N[h_\ell].
$$
The three positions of any one triple have traces with words $10,01,00$ against its markers, in the order $a,b,q$. The first two also miss $q$. Distinct traces are disjoint, and the union of **all** traces is stable. For $n=1$ the third trace lies in the actual set of legal root recipients.

For any $0<\varepsilon<1$ we have
$$
 \Pr\big\{u(T_j)\ge(1-\varepsilon)u_{h_j}\ \text{for all }j\big\}
 \ \ge\ 1-np^{-d}-
 \frac{3n}{\varepsilon b_0}\left[p^{-c_D}+3n(1/p+M)\right].             \tag{38.1}
$$
This remains true if we require at the same time that at least $1-\varepsilon$ of each row distribution constructed next goes to its $T_j$.

Indeed in each admissible conditional law form the matching distribution $G^K$ of CP37 with $c=b_0$. Write $\lambda_j^K(y\mid h)=G^K(h,y)/\sigma(h)$ on its positive rows. The probability rows on closed contacts have
$$
 \lambda_j^K(y\mid h)\le\frac{u_y1_{y\in K}}{\max(u_h,u_y)},\qquad
 \sum_h\sigma(h)\lambda_j^K(y\mid h)\le u_y1_{y\in K}/b_0.
$$
The deleted set $D^c\cup\bigcup_{\ell\ne j}N[h_\ell]$ is fixed before sampling $h_j,K$. Its expected cost in the row is at most the bracket in (38.1) divided by $b_0$, since $E u(K\cap S)=m(S)$. Equality at $h_j$ is already deleted. A marker lies outside $D$, and the planted root sees both markers. Markov and the union bound give (38.1). On a surviving row, sum the first cap on $T_j$ to obtain the old weight inequality. This proves an individual bound for every selected source concurrently. If two labels coincide their corresponding traces are empty, hence such histories cannot survive.

All three roles can be drawn together from the retained rows given the **same** $K$ and actual list. Before any conditioning on survival, a single output given the full list and averaged over $K$ has cap $m_y/\max(u_{h_j},u_y)$. The multiple-output bound instead involves
$$
 \Pr_K(y_1,\ldots,y_r\in K)\prod_{j=1}^r
 \frac{u_{y_j}}{\max(u_{h_j},u_{y_j})}
$$
for conditionally independent row draws. There is no product of stationary inclusion probabilities here. The old charged weights $u_{h_j}\lambda_j^K(y\mid h_j)1_{y\in T_j}$ sum to at most $u_y$ at every actual label because the traces are disjoint. Thus this weight assertion needs no factor equal to the number of positions.

Taking $n=\lfloor p^\gamma\rfloor$ with $0<\gamma<\min(c_D,1/2)$ and $d>\gamma$, one can take $\varepsilon=p^{-\zeta}$ for any fixed $0<\zeta<\min(c_D-\gamma,1-2\gamma)$. The error tends to zero. This argument uses no lower bound on $t$.

## 2. Simultaneous multiplicity in the very same traces

There is a direct strengthening with a cardinality guarantee. For any fixed stable saturated $K$ and any $C\subseteq K$, all labels with $K\cap N[x]\subseteq C$ form a stock of stable rank at most $u(C)$, by appending $K\setminus C$. Hence its mass is at most $e^{\xi/t}u(C)^{1/t}$ by R35 (3). We apply this trace inequality with the guard deletions above.

Choose $\rho>0$ with $2\rho<1$ and $\rho<\min(c_D-\gamma,1-2\gamma)$ and put $\theta=p^{-\rho}$. Except with probability at most $3n[p^{-c_D}+3n(1/p+M)]/\theta=o(1)$ all guard deletions have $K$ weight at most $\theta$. Fix the other positions and a $K$ good for the deletion of position $j$. Keep the deleted portion of $K$ and independently retain the remaining labels with probability $\theta$. The selected weight has mean at most $2\theta$, and exceeds $3\theta$ with probability at most $\exp(-p\theta^2)$ by weighted Hoeffding, since $\sum_K u_y^2\le2/p$. The latter follows from $u_y\le m(N[y])$ by averaging the singleton Hall inequality against a saturated receiver.

Each eligible label with fewer than $k$ surviving contacts has conditional selection probability at least $\theta^k$ for its entire closed trace. Averaging the rank inequality and using the trivial mass bound one **on the tail** gives a conditional bad probability at most
$$
 B\theta^{-k}\left[e^{\xi/t}(3\theta)^{1/t}+\exp(-p\theta^2)\right].
$$
For fixed $0<\delta<1$ take
$$
 k=\left\lfloor\min\left((1-\delta)/t,\ p^{(1-2\rho)/2}\right)\right\rfloor .
$$
Multiplying by $3n$ still gives $o(1)$, since $\xi/t\le1$, $\delta\rho\log p-\log 3\to\infty$ and $t\to0$. This proof conditions only on the deletion for $j$, never on the good deletions of the other positions. Consequently $|T_j|\ge k\to\infty$ simultaneously with (38.1). In particular almost every actual planting has both opposed private witnesses, their mutual nonedge, their negative bits to the original root, and a distinct actual $qx+$ receiver missing both markers, all present together on one saturated packet. That receiver necessarily misses both witnesses by stability.

## 3. Cross-packet requirement with the very same original root

Set $n=1$. Take independent $K_0,K_1$ with the old saturated law, independent of the original triple. In $K_0$ use the root row of §1 restricted to $T_q^0$. In $K_1$ use the **entire** two traces $T_a^1,T_b^1$. Let $g$ be the resulting unnormalized mass where the chosen $x$ hits both traces, restricting to retained marker pairs. Then
$$
 g^2\le (B/b_0)J_* .                                                   \tag{38.2}
$$
Indeed at fixed pair the averaged root sublaw has rows at most $\sigma_i$, columns at most $m_x/b_0$, arc cap $\sigma_i(q)m_x/u_q$, and is supported on actual planted edges. The endpoint mass is at most $m_x\min(1/b_0,Bv_i(x))\le (B/b_0)m_xv_i(x)$. The two trace inclusion probabilities conditional on $i,q,x$ are bounded by $m_y/u_y$ because $K_1$ is fresh. Apply the square bound of CP37 §1 with this endpoint estimate and total mass at most one. For a union of $L$ fresh packets on both private sides the right side is multiplied by $L^2$. No assumption of independence between the private traces is used.

On superpolynomial failure, for every fixed polynomial number of fresh packets the **union** of all their A traces or the **union** of all their B traces must be entirely missed by the selected $x$, except on superpolynomially small submass. Thus one may require the omission to have a consistent side across all those packets. For a growing number of packets the separate rank and size assertions must still pay their actual union bounds. For example $L=\lfloor p^\lambda\rfloor$ with $\lambda$ smaller than the slack in (38.1) and the guard-deletion estimate suffices. For arbitrary polynomial $L$ one can instead keep a $1-o(1)$ fraction of good packets by Markov.

**Boundary.** The trace rank and size estimates remain true regardless of the assumed failure. The first open implication is to make the cross-packet mass in (38.2) inverse-polynomial, to force a different legal common contact, or to violate R35 on the simultaneous missing side. Restricting both private traces to nonneighbors of $q$ is a sufficient experiment only. Its failure alone would not imply failure of the original $J$. No claim about that converse is made.
