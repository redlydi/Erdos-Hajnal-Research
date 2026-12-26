# Pinned Strict Overlap. Transposing the four-word configuration at a real planting

**PARTIAL for [R35 §1, (4)–(5)](astra-round35-strict-overlap-full-optimization.md).** This note gives a quantitative transfer directly on the prescribed law and proves a necessary ordered containment statement with two simultaneous native error bounds. The unresolved issue is the existence of enough violations of that containment. The labels of the two supplied banks are never redrawn from saturated packets.

Inputs are [Dot-2 R103](https://github.com/redlydi/Erdos-Hajnal-Research/commit/d2339172f03225ef9954982320416f1739f6231f), [Dot-3 R245 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5bcf6c68f1e630b9ef90ea638882961dc115b860/proofs/dot3-round245-four-word-panels-with-arbitrary-ancient-ages.md), [Dot-1 R120 CP06 §2](https://github.com/redlydi/Erdos-Hajnal-Research/commit/074cead1df0bd5d444b07e41fd13ce20537c579c) at [R120 final](https://github.com/redlydi/Erdos-Hajnal-Research/commit/568d536cae84ff15563d900547df07962a6e1a1a) and [Astra-3 III](astra3-conditional-third-spoke.md) at ed0ba782.

## 1. An ordered one-sided test under the full joint planting

Write $\nu=m_{D'}$, $\lambda_q,\kappa_q$ for the original conditional positive marker priors at $q$, $\Pi(q,a,b)=\nu_q\lambda_q(a)\kappa_q(b)$ and $R=\Pi_{ab}$. Use $m_A,m_B$ for the two original bank priors. Keep $n(x,F)$ and $J$ exactly as in R35. In the following test one may insert an indicator $s(a,b)$ of a requested marker sign, or use $s=1$.

The six used roles in a four-word witness can be transposed. Put the planted $q$ at the free apex, put the two private donors at the free markers, and use $x,a,b$ at the positions $11,10,01$. The resulting requirements on $q$ are $qa+,qb+,qx+$. The original zeros $ax-,bx-$ must be separately required. The free construction by itself does not impose these two donor chords. The optional fourth donor of R245 may be forgotten. We allow either sign from $q$ to the private donors, so the test also accepts configurations outside the transpose.

For every $x\in D$, give $D\cap N(x)$ the finite measure $\zeta_x(y)=m_y/u_y$. Write $V_i=D\cap N(x)\cap N(i)$ for any marker $i$. Order all markers by the **unclipped** quantity $\zeta_x(V_i)$, breaking ties by one fixed order. With $i\le_x j$ the two markers in this order define
$$
 d_x(a,b)=\min(1,\zeta_x(V_i\setminus V_j)),\qquad
 f(q,x)=\mathbb E_{\lambda_q\otimes\kappa_q}
       [s(a,b){\bf1}_{ax-,bx-}d_x(a,b)] .
$$
Indeed subtracting the common intersection shows that $d_x$ is the smaller of the two actual private clips. In particular either order of the marker banks is handled by the same test. Restrict $f$ to physical edges $qx+$ with $x\in D$.

For arbitrary subprobability rows $g_q(x)$ on these edges assume only
$$
 g_q(x)\le Lm_x/u_q,\qquad
 \sum_q\nu_q g_q(x)\le Lm_x,\qquad L\ge1 .
$$
Then, with $F=\sum_{q,x}\nu_q g_q(x) f(q,x)$,
$$
 \boxed{\quad \mathbb E_R[sJ]\ \ge\ F^2/(L p^{\beta+2h}).\quad}              \tag{1}
$$
In particular there is no need to discard rare marker pairs or choose a product rectangle in this transfer.

**Proof.** Put $G_{abx}=\sum_q\Pi(q,a,b)g_q(x)$ and $v_{abx}=\min(1,n(x,Q_{ab}))$. We have $\sum_x G_{abx}\le R(a,b)$. By the integrated cap and the two true fiber denominators, $G_{abx}\le Lp^{2h}m_A(a)m_B(b)m_x$. By the entry cap and the actual support of $\Pi$, also $G_{abx}\le Lp^{\beta+2h}m_A(a)m_B(b)m_x n(x,Q_{ab})$. Taking the better bound and cancelling one copy of $G$ yields
$$
 \sum_{a,b,x}\frac{G_{abx}^2}{R(a,b)m_xv_{abx}}
 \le Lp^{\beta+2h}\sum_{a,b:R(a,b)>0}m_A(a)m_B(b)
                   \frac{\sum_x G_{abx}}{R(a,b)}\le Lp^{\beta+2h}.
$$
Zero numerators contribute zero. Apply Cauchy to $F$ with these denominators. The remaining factor is at most the desired integral since $d_x^2$ is at most the product of the private clips. This proves (1).

The transport constraints admit large mass **before** the $f$ test for polynomial $L$. For example take a flat old stable packet on $D'$ of weighted inclusion $b\nu$ with $b=(1-s)K m(D')^s$, by R35 (3) and separation. Independently take an old matched saturated packet. Match the first into the second along closed contacts with capacities $u$ by appending every source subset to the unhit portion of the saturated packet. Averaging gives first marginal $b\nu$, second marginal at most $m$, entries at most $b\nu_qm_x/\max(u_q,u_x)$. Divide by $b$ and disintegrate. Removing $x\notin D$ costs at most $p^{-c}/b$ and removing $x=q$ costs at most $\max_x m_x/u_x\le M^{1-s}/K$. Here $L=1/b=p^{o(1)}$. This verifies that any failure in (1) is about the value of the ordered test on the accessible edges.

## 2. A simultaneous exceptional-set conclusion at the native scale

Let $j=\mathbb E_R[sJ]$ and $0<\theta<1$. Put $B=p^{(\beta+2h)/2}\sqrt{j}/\theta$. There are **one** root deletion $U\subseteq D'$ and **one** apex deletion $Z\subseteq D$ with
$$
 \nu(U)+m(Z)+
 \sum_{\substack{q\notin U,\ x\notin Z\\qx+,\ f(q,x)>\theta}}
                   \nu_q m_x/u_q\le B.                                \tag{2}
$$
Indeed take a network from original root supplies $\nu_q$ to apex capacities $m_x$, with edge capacities $\nu_qm_x/u_q$ only on the indicated high-test edges. A flow of mass $H$ gives $F\ge\theta H$ in (1) with $L=1$. The cut theorem gives (2). In particular when $0<B<1$ we may enlarge $U$ by at most $\sqrt B$ in prior mass so **every** remaining root satisfies
$$
 m\{x\in D\setminus Z:qx+,\ f(q,x)>\theta\}\le\sqrt B\,u_q .             \tag{3}
$$
For $B=0$ the exceptional edges are absent. One can at the same time enlarge $Z$ by at most $\sqrt B$ in original mass to ensure the reverse exceptional sum $\sum_{q\notin U:qx+,\, f(q,x)>\theta}\nu_q/u_q\le\sqrt B$ at every remaining $x$.

This restriction holds for the entire physical relation, including edges never used by a particular matching. In the superpolynomial failure regime the deletions and native errors can all be made smaller than any fixed power while $\theta$ is an arbitrarily small fixed inverse power. The orders of the quantifiers in (2)–(3) allow all later pair choices on the retained relation.

## 3. Simultaneous ordered sandwiches on the original conditional priors

Take any remaining edge with $f(q,x)\le\theta$. Work first with unrestricted marker sign. At this edge remove the markers adjacent to $x$ from each conditional measure, **without normalizing**. For $0<d,r<1$, put $e=\theta/d$. The product measure of pairs for which the earlier set has $\zeta_x$-mass greater than $d$ outside the later one is at most $e$. This uses the order on the original sets, prior to deleting any donor.

In either color, remove as candidate pivots rows having opposite bad degree greater than $\sqrt e$. This loses at most $\sqrt e$ of that color. Choose at most $2/r+2$ pivots of each color from the remainder so that the mass of remaining rows of this color in every open gap between successive own pivots, including end gaps, is at most $r$. This follows by scanning in order and taking a pivot whenever accumulated mass including the new row would exceed $r$, then starting a fresh count. Large atoms themselves become pivots. Select both lists before removing any further rows.

From each color remove also the bad partners of all the opposite pivots, an additional cost at most $(2/r+2)\sqrt e$ per color. Every retained row $i$ now satisfies both
$$
 \zeta_x(V_l\setminus V_i)\le d,\qquad
 \zeta_x(V_i\setminus V_h)\le d                                       \tag{4}
$$
for **every** opposite pivot $l$ below and $h$ above it, respectively. A pivot remains a physical reference even if removed at the second step. In particular on any stock outside the trace of an upper pivot the whole lower row has native mass at most $d$. No union over the number of atoms was taken. For specified sign the same proof treats a wrong sign as another bad pair, increasing $e$ by the actual conditional wrong-sign mass. There is no assertion of small wrong-sign mass on an arbitrary row.

## 4. Critical check

The conclusions are on the original $q$-conditionals. They do not require a change of optimizer or a change from the native measure to ordinary degree. For each fixed $a,b,x$ the test uses the true private words even when the common donor is not unique. Formula (1) is a sufficient transfer. Its converse need not follow from the construction, because the successful common donor in R35 can lie outside $D'$.

The two-packet theorem gives some crossing pair in prescribed saturated packets. Its quantifier does not put those labels in the original two banks or impose a lower bound on $f(q,x)$ for a positive mass of edges satisfying the caps. Even on a fixed pinned edge the conditional measures in (4) can have very small trace variation after the common part is removed. R245's additional $00$ donor and its induced panels do not give independent draws from $\lambda_q,\kappa_q$ at this same edge. Astra-3 III pays a third spoke when the required trace variation is available. It cannot be used to assume that variation. The remaining issue is to contradict (2)–(4) on the original optimizer or produce paid common donors elsewhere. This note does not prove that step.
