# CP35. A single partition for the literal three spokes, with an expanded cut for every thin arm

**PARTIAL for Strict Overlap.** This is on [R35 LOG §§1,4](astra-round35-strict-overlap-full-optimization.md) with its original planting, sparse sign, asymptotics and ordinary copy hypothesis. No additional lift horizon or change of optimizer is needed. The argument works with the signs of the original graph even for marker pairs with two vanishingly thin private cells. It uses [CP30 §3](astra-cp30-guarded-induced-grids.md) and the original fixed-price packet comparison.

The new step is to test private donor capacity **at each actual apex before taking any source cut**. A failed thin arm then excludes a first edge to the entire ordinary neighborhood of its failed class, up to measured errors. The cut is simultaneous over all first-edge routings, even ones selected after seeing the partition. In the success alternative there is no mixed order-charge hypothesis. The stronger alternative below is still a possible obstruction, so this is not a proof of universal success.

## 1. Setting up three sources

Suppose along a sequence that $E_{R_{\rm orig}}J$ is smaller than every fixed inverse power of $p$. This is the negation to test, passing to a diagonal sequence if necessary. Fix any constant $L\ge 4$ **first**. All widths called polynomial have some fixed exponent, which may depend on $L$ and the original data. Write $\epsilon=p^{-60L}$ and $\ell=p^{-12L}$.

There are polynomial subbanks of the original two marker banks, with their conditional original priors $\alpha,\beta$, a polynomial common source $Q\subseteq D'$, and a choice for each private arm of one of two forms.

* A direct arm has a polynomial donor bank $B_i\subseteq D$ with its required marker bits.
* An indirect arm uses its own marker bank as source. There is a common $Y\subseteq D$ with $m(V\setminus Y)\le p^{-c'}$ for some fixed $c'>0$ such that **each** retained indirect marker $a$ satisfies $m(N(a)\cap Y)\le\epsilon$.

All donor-bank bits to markers, including both positive bits of $Q$, have error at most $\epsilon$ **per vertex in either direction** in the respective conditional priors. We may prescribe a marker sign with polynomial planted probability, with the same error. All named source and marker banks are disjoint. We use $Q$ as the third, always direct, source. The direct/indirect distinction specifies a proof construction, not a change to the cells in $J$.

Here are details on the quantifiers. Start with the actual event $qa+,qb+$ on $D'\times A\times B$ in $m^3$, with the marker sign if requested. This has polynomial mass by the planting lower bounds. Among subsets of private positions choose one of maximum size for which adjoining actual donors with their required two bits in $D$ gives polynomial product mass on a subsequence. Pass to that subsequence. For every omitted position, the integral of its actual private width on the current tuple event is smaller than every inverse power, by maximality (otherwise pass to another subsequence). Hence we can require every omitted width $\le\epsilon$ at negligible loss. Fix one full induced pattern of the retained tuple of polynomial mass, including all still free bits by finite pigeonhole.

For an omitted A position choose a reference $b_*$, requiring $m(D\cap N(a)\setminus N(b_*))\le\epsilon$ for every retained $a$, and symmetrically for B. To justify retaining polynomial mass, let $d$ be the event mass and $r(a)$ its section mass in the other original coordinates. Except at cost $d/4$, $r(a)\ge d/4$. On those $a$ a fresh reference drawn from $m$ passes the displayed test with probability at least $d/4$, since its label can be the B coordinate of a successful section. Use independent references for the two tests and average on the portion good for both. Fix successful references, restrict the marker domains by their unary tests, and put $Y$ inside $D$ outside their positive rows. The unary tests persist upon further restriction. Now apply CP30 §3 to the fixed induced pattern of polynomial mass in the restricted domains, with precision $\epsilon$. It is immaterial if the pairwise thin conditions on a new transversal no longer hold. The reference tests alone are used. Disjoint role domains can first be selected by random coloring of injective tuples.

Delete from $Y$ the direct source banks, each of mass at most $1/[p(1-\epsilon)]$ by its positive marker bit. For each marker bank belonging to a direct private arm delete also vertices seeing more than $1/32$ of its marker prior. Each deletion costs at most $32/p$ by averaging the original sparse rows. Thus the complement bound persists, for example with $c'=\min(c/2,1/2)$ eventually. Both indirect donors and apices will lie in this one $Y$. Direct donors are drawn outside it.

## 2. Three tests on the same labels

For a direct source $B$ (including $Q$) put $\sigma=m_B$. Process $x\in Y$ in any fixed order with residual source $\lambda$, initially $\sigma$. Mark $x$ hot if
$$
 d(x)=\sum_{y\in B\cap N(x)}\lambda_y/\max(u_y,u_x)\ \ge\ \ell .
$$
If hot, assign to $x$ the row $P_x(y)=\ell\lambda_y 1_{yx+}/(d(x)\max(u_y,u_x))$ and subtract $m_xP_x$ from $\lambda$. Otherwise set $P_x=0$. Each subtraction is allowed since $m_x\le u_x$. We have
$$
 |P_x|=\ell\text{ on hot labels},\quad
 \sum_x m_x P_x(y)\le\sigma_y,\quad
 P_x(y)\le \sigma_y/u_y .
$$
The final residual loses at most $\ell$ and **every cold label** has final rate below $\ell$.

For an indirect A arm let $\mathcal F_A$ be all real positive-edge submeasures $F(a,y)$ from its marker bank into $Y$ with
$$
 F_1\le\alpha,\qquad F_2\le m,\qquad
 F(a,y)\le\alpha_a m_y/\max(u_a,u_y).
$$
Mark $x\in Y$ hot if
$$
 \max_{F\in\mathcal F_A}F\{y\in N(x)\}\ge\ell.                 \tag{35.1}
$$
On hot labels choose a maximizing flow, restrict to $y\in N(x)$ and trim to mass $\ell$, denoting this row by $P_x(a,y)$. There is **no** charge of a fresh unit of source mass per apex. The rows are integrated against $m_x$, with each conditional row dominated on its marker by $\alpha$. The B version uses $\beta$. A direct private position uses its own marker independently with the original restricted prior, in addition to the direct donor row.

Let $W$ be the intersection of the three hot sets. Then
$$
 m(W)<p^{-L}                                                   \tag{35.2}
$$
eventually on the assumed failure sequence.

**Proof.** Otherwise take $x$ once with measure $m|_W$ and multiply the three assigned rows at that $x$, including any free marker draws. The mass is $m(W)\ell^3\ge p^{-37L}$. Check all signs prior to normalization.

* Each marker-to-direct-donor error costs at most $\epsilon$. Drop all other tests, bound each relevant conditional marker marginal by its prior, and use the integrated direct source cap. For the direct arm's own marker the independent draw has the same bound. The marker-pair error also costs at most $\epsilon$.
* For an indirect marker $a$, the error $ax+$ costs at most $\epsilon$ by its unary bound on $Y$ and the pointwise marker cap at each $x$. An indirect donor $y$ meeting a foreign indirect marker costs at most $\epsilon$ by the conditional $y$ cap $m_y$, the independent foreign marker cap and the same unary bound.
* A free direct marker must miss $x$ and at most one foreign indirect donor. Each failure costs at most $1/32$ of the starting mass by the deletions defining $Y$ and independence of this marker. These bounds use the unfiltered product.

At least half the starting mass survives. The three distinct words enforce distinct donors, each distinct from $x$ by its actual edge. All signs $qa,qb,qx,ay,xy,bz,xz$ are actual positive edges, $ax,bx,az,by$ are absent.

For fixed $a,b,x$, summing a private donor in its true cell costs at most its marker-prior factor times $\min(1,n(x,F))$ on an indirect arm by the row and arc bounds. For a direct private arm the same holds with an extra $1/m(B_i)$, and for $Q$ with $1/m(Q)$. These three bounds multiply because the unfiltered rows at $x$ were independent and the remaining cross tests are now just the true cell tests. For every retained pair at least $(1-2\epsilon)m(Q)$ of common roots in $D'$ remain. Hence $R_{\rm orig}(a,b)$ dominates
$$
 (1-2\epsilon)m(Q)\,m_A(A_0)m_B(B_0)\,\alpha_a\beta_b
$$
where $A_0,B_0$ are the restricted marker banks inside the original $A,B$. This follows directly by dropping the planting denominators bounded above by one. We obtain a polynomial lower bound for the original (5), a contradiction. This is a direct scalar proof, with no passage through a smoothed bias or any replacement of the planted prior. $\square$

## 3. What is excluded by an indirect failure

Partition $Y\setminus W$ arbitrarily into three classes $E_i$ by assigning each label to **any** one of its cold tests. Define
$$
 Z_i=E_i\quad\text{for a direct source},\qquad
 Z_i=\{y\in Y:m(N(y)\cap E_i)\ge p^{-4L}\}\quad\text{for an indirect source}.
$$
For an indirect arm $m(E_i\setminus Z_i)<p^{-2L}$ eventually. Otherwise that difference has induced conditional positive maximum at most $p^{-2L}$ and negligible maximum atom, contrary to (3) at width $p^{-2L}$, since $\lambda_{\rm R35}=s/\xi\to0$.

For **every** $F\in\mathcal F_i$ simultaneously,
$$
 p^{-4L}F_2(Z_i)\le\sum_{x\in E_i}m_x F\{y\in N(x)\}
 \le \ell\,m(E_i).                                           \tag{35.3}
$$
This is where using the maximum in (35.1) matters. The capacity into the entire expanded stock is at most $p^{-8L}$, even though its labels need not be cold for the original test. This excludes movement to the full stock by any alternative first-edge transport, including the old packet matchings of R230 and R107 whenever they obey the indicated caps.

For both types, writing $\sigma_i$ for the original restricted source prior, there are a submeasure $\lambda_i\le\sigma_i$ of mass at least $1-p^{-8L}$ and $T_i\subseteq Z_i$ with $m(Z_i\setminus T_i)\le 2p^{-4L}$ such that
$$
 \sum_{a\sim z}\frac{\lambda_i(a)}{\max(u_a,u_z)}\le p^{-4L}
 \qquad(z\in T_i).                                          \tag{35.4}
$$
For direct sources take the final residual and the entire class. Otherwise apply a minimum cut in (35.3), with row capacity $\sigma_i$, arc capacity $\sigma_i(a)m_z/\max(u_a,u_z)$ on true edges and column capacity $m_z$ on $Z_i$. Omitted rows and source-side columns each cost at most $p^{-8L}$. Use the restricted prior on retained rows. On remaining columns the $m$-integral of the displayed rate is at most $p^{-8L}$. Markov gives the assertion.

## 4. One old stable-rank comparison on each entire expanded stock

There is a subset $S_i$ of the actual source with $\sigma_i(S_i)\ge1-3p^{-L}$ such that
$$
 (1-p^{-L})\alpha_u(S_i)+(1-p^{-2L})\alpha_u(T_i)\le1 .     \tag{35.5}
$$
To verify this, use R35 (14) with the normalized residual $\rho=\lambda_i/|\lambda_i|$ and cap $p^{2L}\rho$ on weighted stable inclusion. At a dual minimizer $f$, $\rho\{f<1-p^{-L}\}\le p^{-L}$ since the optimum is at most one. Inside the residual support the high set $S_i$ has the required mass. The primal random stable packet has expected old weight at least $(1-p^{-L})\alpha_u(S_i)$. Combine with any maximum old stable packet in $T_i$, deleting the cheaper endpoint on each actual edge, counting each deletion once. The domains are disjoint. By (35.4) the expected cost at each $z$ is at most $2p^{-2L}u_z$ using the literal cap above. To get exactly the displayed coefficient, use cap $p^{2L}/2$ instead throughout this argument. Then the discarded $\rho$-mass is at most $2p^{-L}$, within the stated source loss, and the per-label cost is at most $p^{-2L}u_z$. This proves (35.5).

In particular, for an indirect arm, even the **union of all ordinary high-degree neighborhoods into the failed class** must admit that one rank deficit, with the same $S_i$. It is not permissible to swap in a new source for each receiving point. Each $S_i$ has rank $p^{-o(1)}$ or larger by (3). At least two classes must have mass $\ge p^{-\gamma}$ for $\gamma=\min(c'/2,1/4)$. If only one did, its $T_i$ would have mass $1-O(p^{-\gamma})$. For $w=m(T_i)<1$, (2) gives $w(1-\alpha_u(T_i))\le t h(w)$ by adding the complementary comparison and cancelling active terms, with $h$ binary entropy. This is $o(\alpha_u(S_i))$, contrary to (35.5).

**First remaining implication.** The argument has not excluded the simultaneous partition (35.2)–(35.5) when several classes have appreciable mass. In particular $p^{-o(1)}$ can be much smaller than $t=s+\xi$. For direct arms the expansion step is absent. A proof must rule out the partition or find additional successful records outside these tests. No statement about R219 is used.

Initial revisions checked were Astra 04841135, Dot-1 c5d8d4e8 (then through a88e56c3), Dot-2 8014622c and correction 5fbfd399, Dot-3 9f86e741, Grok 02608ab3. The fixed-prior joint receipt of R230 follows by thinning an original saturated witness conditioned at the payer as in R107 CP01. There is no contradiction from its mere existence.
