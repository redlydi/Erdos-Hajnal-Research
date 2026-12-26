# CP15. Effective-exponent atom bound and simultaneous copies on shared histories

**PARTIAL for general EH.** This continues [CP14](astra-cp14-energy-curvature.md), using its R219 source and parameters, not the max-row R35 optimizer. Let $s_0=s-2\tau>0$, $s,\xi,s/\xi\to0$, $p=1/d\to\infty$. All asymptotics below are uniform for the indicated fixed constants. Logs are natural. We allow $s_0/s$ to tend to zero arbitrarily fast.

## 1. Removing the relative atom condition in a larger window

For all sufficiently late R219 owners,
$$
 M^{s_0}\le 200\,p^{-1+\xi+\tau}\log(ep),\qquad M=\max_i m_i. \tag{15.1}
$$
In particular $M\le p^{-(1-o(1))/s_0}$. This conclusion is about every vertex, including those outside the good stock of R219 §6.

Fix a vertex $i$. Use $c=c_i^+$, $b=c_i^-$, $c+b=1+m_i$. For either closed mass $x=c,b$, let $w=u_i,v_i$ respectively. On the complement of that closed row one can append $i$ to an actual stable set or clique in the corresponding sign. In (219.6) partition by this row and its complement. For $x<1$,
$$
 (1-x)w\le(1-x)\log(1/(1-w))\le (s+2\xi) h(x),
$$
where $h$ is binary entropy. In particular for $x\le 2/3$, $w\le9\xi x\log(e/x)$ eventually. The exact stationarity (219.2) with the nonnegative reverse fields discarded yields
$$
 m_i^{s_0}\le e^{2\xi+2\tau} p^\xi\,
       u_i v_i (cb)^{-\tau}\exp(-2\xi pc).                 \tag{15.2}
$$
Here and below the base of an exponential is the natural base.

If $c\le2/3$, then $b\ge1/3$. Apply the bound for $u_i$ and $v_i\le1$. For $c\le1/p$, $c^{1-\tau}\log(e/c)$ increases on this interval eventually, giving at most $p^{-1+\tau}\log(ep)$. For $c>1/p$ use $\log(e/c)\le\log(ep)$ and
$$
 \xi c^{1-\tau} e^{-2\xi pc}
 =p^{-1+\tau}\xi^\tau(\xi pc)^{1-\tau} e^{-2\xi pc}\le p^{-1+\tau}.
$$
If $c>2/3$, then $b\le2/3$ eventually by $M=o(1)$ from (219.6). Use the bound for $v_i$, $u_i\le1$, $b^{1-\tau}\log(e/b)\le 2$ for $0<b\le1$, $\tau\le1/2$, and $\xi\exp(-2\xi pc)\le1/p$. In both cases the prefactors are covered by 200. This proof never assumes $\xi p$ large.

## 2. A local copy lemma

Fix $B,L\ge1$. Suppose a genuine probability $\nu$ on the labels satisfies
$$
 \nu\le Dm,\qquad D^{s_0/\xi}\le p^B,\qquad
 c_i^+,c_i^-\ge p^{-L}\quad(i\in\mathrm{supp}\,\nu).          \tag{15.3}
$$
The last condition concerns the two **old** rows. By (15.1), $\|\nu\|_\infty\le p^{-(1-o(1)-B\xi)/s_0}$. For any fixed $a>0$, any $U$ with $\nu(U)\ge p^{-3a}$, and $\rho=\nu_U$, both closed conditional energies satisfy
$$
 D_\sigma(\rho)\ge p^{-1}e^{-2-2\tau/\xi}(D p^{3a})^{-s_0/\xi}p^{-2L\tau/\xi}
 \ge p^{-(B+2)}.                                              \tag{15.4}
$$
Indeed use unchanged prices and either trial branch in (219.4). The KL cost is at most $\log(Dp^{3a})$, both new closed rows are at most one and all old linear fields are nonnegative. Use the full comparison when necessary. In particular each sign has a conditional closed row at least the last lower bound.

Suppose that omission of $F$ of order $f$ in the actual hereditary class guarantees a homogeneous set of size $c_F n^{\delta_F}$, $c_F,\delta_F>0$. Choose $a$ with $a>B+5$ and $a\delta_F>B+5$. Then
$$
 \Pr_{\nu^{\otimes f}}(\text{labelled induced }F)\ge \tfrac12 p^{-af}.   \tag{15.5}
$$
Here is the sampling argument to specify the constants. Take $n'=\lfloor p^a\rfloor$ independent samples. Collisions have probability $o(1)$ by (15.1). On a distinct sample, encode a stable subset in either sign by querying a maximum closed row on the remaining labels with their conditional $\nu$ masses, using a fixed tie rule. If the queried label belongs to the subset, record its sample position and delete its entire closed row. Otherwise delete just this label. While the remaining mass exceeds $p^{-3a}$, (15.4) bounds the number recorded by $1+3a p^{B+2}\log p<p^{B+3}$. Replay from the recorded positions alone, testing membership in their revealed labels. This reproduces the residual set. For any proposed list, conditional on its values, the chance that at least $\lceil p^{B+4}\rceil$ other positions belong to the residual is at most $(n'p^{-3a})^{\lceil p^{B+4}\rceil}$. The union bound over both signs and at most $(n'+1)^{\lceil p^{B+3}\rceil+1}$ lists tends to zero. Thus both homogeneous numbers are below $3p^{B+4}$ with probability tending to one. The omission hypothesis forces $F$ on this sample. Summing over ordered placements proves (15.5).

For any fixed polynomial domination $D\le p^A$ one can dispense with the row condition by first removing the labels where either old row is smaller than $p^{-L}$, with $L>2A+5$. By (219.7) their total $\nu$ mass is $o(1)$. Renormalization costs at most a factor two, so $B=1$ suffices for every fixed $A$. In particular the $1/2$ width exponent in R219 §6 can be replaced by **any fixed exponent**, with an ordinary copy probability.

## 3. Simultaneous copies given a single history

Let $Z,X_1,\ldots,X_r$ have any actual joint law, $r$ fixed, with unconditional $X_j$ marginals $\le p^A m$. Allow arbitrary dependence and suppose
$$
 \sum_j E_Z D_{\rm KL}(\nu_{j,Z}\Vert m)\le C(\xi/s_0)\log p,
 \qquad \nu_{j,z}=\mathcal L(X_j\mid Z=z),                    \tag{15.6}
$$
for fixed $A,C\ge0$. This left side equals the sum of the mutual informations and the marginal KL divergences. For each role fix a possibly different certified $F_j$ as in §2. On a common event of histories of probability at least $1/2$, each posterior contains a substock of posterior mass at least $1/2$ whose normalized posterior satisfies (15.3) with the same $B=16(C+1)+1$ and $L=2A+6$.

In fact the mean positive part of $\log(\nu_{j,Z}(X_j)/m(X_j))$ is at most the corresponding mean KL plus $1/e$, since $x\log(1/x)\le1/e$ on $[0,1]$. Remove ratios above $p^{16(C+1)\xi/s_0}$. The expected sum of removed conditional masses is at most $1/16+o(1)$. Removing too-small old rows costs $o(1)$ in total by the unconditional marginal bound and (219.7). Markov gives the stated simultaneous event. Normalizing the surviving posterior costs at most two.

Thus there is a concrete experiment using one $Z$ and conditionally independent replicas from the original posteriors that produces all $F_j$ at once, on distinct labels, with probability at least $p^{-C'}$ for a fixed $C'$. For example take common $a$ as above for all $F_j$ and $C'=1+a\sum_j |F_j|$. Restrict the draws to the retained substocks, losing at most the constant factor $2^{-\sum |F_j|}$ in the lower bound. Multiply (15.5) conditionally. Even after summing over all replica pairs, collisions in that restricted experiment cost less than every fixed inverse power by (15.1). The event and constants prove the assertion. This preserves all restrictions expressed by membership in the conditional unary supports, including prescribed signs to labels fixed by $Z$. It does **not** preserve unspecified correlations of the original tuple.

## 4. Dependency and first missing step

The route from R219 §1 through (219.6), (15.1) and (15.4) to (15.5) uses no R35 or R64 transfer. The route from (219.7) and (15.6) to §3 uses no assumption of independence of the histories. A stable-clock posterior cannot itself contain a graph with an edge. Accordingly (15.6) cannot hold with bounded $C$ for the complete positive stable-clock channel and such a certified target. This identifies a genuine information expense despite log-energy neutrality. For arbitrary $H$ one still needs the required inter-role bits on the same samples or a contradiction to the cost of their failure. Neither (106.5) nor a universal cyclic law follows from producing the separate internal graphs, even at a common $Z$.
