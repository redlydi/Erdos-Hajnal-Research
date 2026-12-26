# CP02. Two simultaneous private paths at the planted root and the cost of clipping

**PARTIAL.** We separate three issues by a single test on actual physical paths. The old rank surplus supplies both paths simultaneously, even with no ordinary visibility. A failure to keep the signs and the planted triple budget forces every such transport to charge one fixed small relation. There is no family of independently chosen exceptional donor stocks indexed by the root. The remaining passage to the numerical integral has its own two explicit losses. They can occur even for a law with the right triple projection.

Use [R35](astra-round35-strict-overlap-full-optimization.md), [CP39](astra-cp39-directed-three-bank-deliveries.md), [CP40](astra-cp40-fractional-cold-cover-pressure.md) and [CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md). Compare [Dot-1 R117 CP01](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d9020acb9cc18325752666d537246d716a94271f/proofs/dot1-round117-checkpoint01-double-native-guarded-qx-allocation.md). Here both private sides may be native simultaneously. The incidence condition is a measured old-rank sum, automatic in the window proved in §2. There is no conditional reoptimization of the owner.

## 1. Physical edge transport with exact old prices

Write $\mu_S=m|S/m(S)$ and let $b_S$ be any available flat stable income on $S$, i.e. a law of actual stable sets has weighted inclusion $b_S\mu_S$ using $u$. One can take the CP01 bound or maximize this income. For disjoint $T,W$ let $a_{TW}=\alpha_u(T\cup W)$. There is an actual positive edge measure $g$ with
$$
 g_X\le b_T\mu_T,\quad g_Y\le b_W\mu_W,\qquad
 g(x,y)\le b_T b_W\frac{\mu_T(x)\mu_W(y)}{\max(u_x,u_y)},
 \qquad |g|\ge b_T+b_W-a_{TW}.
 \tag{4}
$$
Indeed sample the two stable sets independently. In the actual bipartite graph between them, the minimum old-weight vertex cover costs at least the sum of the sampled ranks less $a_{TW}$, since its complement is stable. A flow with capacities $u$ on both vertex classes and unrestricted physical edges realizes that cost by the bipartite cut theorem. Average. Each edge has flow at most the lesser endpoint price and requires both sampled endpoints, giving (4). The same proof allows nonflat incidence subprobabilities, replacing $b_S\mu_S$ throughout by the actual weighted incidences and $b_S$ by their totals.

## 2. A simultaneous unfiltered law

Use the CP01 rectangle, with root allocation unchanged. Use symmetric marker deliveries for both marker hot sets, i.e. edge tariff $\tau_i(a)m_y/\max(u_a,u_y)$, with the CP39 integrated cap. To construct them use the CP39 time allocation with this denominator. On its failed set after source trimming, the conditional residual tariff sum is at most $4\ell$. For a maximum stable witness there, merge a flat packet on the trimmed marker bank and delete cheaper endpoints. The expected debit is at most $4\ell$ times the witness weight, giving the same hot width lower bound as CP01. This changes only which actual legal rows we choose for (5). One does not assume the previous directed rows have this stronger cap. The rank window and disjoint selection are for these newly chosen hot sets.

Choose disjoint $T\subset H_Q,W_A\subset H_A,W_B\subset H_B$, each retaining a constant fraction of its mass. This is possible even for coincident sets by independent physical three-coloring, since the variance of each retained mass is at most $M$ times its original mass. Put $w_0=m(T),w_i=m(W_i)$, and write
$$
 \Delta=b_T+b_{W_A}+b_{W_B}-a_{TW_A}-a_{TW_B}.
$$
Allow **all** choices of actual edge measures $g_i$ satisfying (4) on the two pairs. Let $k_{ix}(y)=g_i(x,y)/(b_T\mu_T(x))$, of mass at most one. Let $r_x(q)=Q_x(q)/\ell$ and $l_{iy}(a)=P_y^i(a)/\ell$ be the original completed hot kernels. Define
$$
 h_{ix}(a,y)=k_{ix}(y)l_{iy}(a),\qquad
 L=b_T\mu_T(x)\,r_x(q)\,h_{Ax}(a,y)h_{Bx}(b,z).
 \tag{5}
$$
Every $L$ has mass at least $\Delta$, by $rs\ge r+s-1$ on $[0,1]$ applied to the two row totals. In fact one may use $|g_A|+|g_B|-b_T$ as lower bound. The five positive edges $qx,xy,xz,ay,bz$ are physical, with the same $x$ and $q$. The two planted positives $qa,qb$, marker sign and four private negatives await testing.

When $t^2\log p=o(1)$ we have $\Delta\ge1-o(1)$ with the indicated flat incomes. Indeed each hot width is at least a constant times $K p^{-Cs}$ for fixed $C$ by the trimmed-source comparison of CP01. Hence $t\log(1/w_j)=O(t+t^2\log p)=o(1)$, giving $b_j=1-o(1)$. No claim that this window is universal. In the general range one may instead maximize the common mass of (5) over edge measures with the stated uppers. The exact test below works for any nonempty family of trials; its quantitative force depends on their actual masses.

**Projection audit.** Each of the six roles has an ordinary polynomial unary cap. In particular $L_{xy}\le g_A$, $L_y\le b_{W_A}\mu_{W_A}$, $L_a\le b_{W_A}\tau_A/(\ell w_A)$ and $L_q\le b_T\sigma/(\ell w_0)$. Also every face is bounded by a fixed power of $p$ times the product of $m_j^{1-s}$ on its labels. 

Now $l_{iy}(a)\le\tau_i(a)/(\ell u_a)$ uniformly in $y$, so every retained marker costs this factor and an omitted marker costs at most one. Every retained donor costs $m_y/(w_i u_y)$ and an omitted donor costs at most one after the marker bound. A retained $q$ costs $\sigma_q/(\ell u_q)$. All bounds are uniform at the *same* $x$, so one can finally keep $b_T\mu_T(x)$ or sum it out. Use $u_j\ge K m_j^s$. No division by the mass of an externally pinned history occurs. Convex mixtures of these laws retain the bounds.

## 3. One common obstruction to the full planted triple, independent of the transport

Fix the domains and kernels just chosen. Let $P_*=\tau_A\otimes\tau_B\otimes\sigma$, $M_*>1$ a fixed power of $p$. Let $\mathcal B$ be the set of histories $(a,b,q)$ failing $qa+,qb+$ or the requested marker sign, so $P_*(\mathcal B)\le3\varepsilon$. Let $\mathcal N$ be the union of the four events $ax+,bx+,az+,by+$ on the full records. Each of these has probability at most $1/(p\min_j w_j)$ under the corresponding independent marker and normalized physical vertex priors. This last assertion is only about the reference, not about (5).

Either there is a sublaw of a convex mixture of trials, with all signs and triple marginal at most $M_*P_*$, of mass at least $\gamma$, or there is a **single** relation $B\supset\mathcal B$ with
$$
 P_*(B)\le 3\varepsilon+2\gamma/M_*,
 \qquad L(\mathcal N\cup\{(a,b,q)\in B\})\ge |L|-2\gamma
 \quad\text{for every trial }L.
 \tag{6}
$$
Proof. Push each $L$ outside $\mathcal N$ and $\mathcal B$ onto its actual history, obtaining $U_L$. The best trimmed mass for a mixture is the sum of the pointwise minima of its averaged $U_L$ and $M_*P_*$. This equals the minimum over fields $0\le f\le1$ of
$$
 \langle 1-f,U\rangle+M_*\langle f,P_*\rangle.
$$
The convex hull is compact in finite dimension by compactness of the flow polytopes and continuity of (5). Exchange maximum over the convex hull and minimum over the field by finite-dimensional minimax. If the optimum is less than $\gamma$, take one minimizing field and include $\{f\ge1/2\}$ in $B$. Each estimate follows by Markov or the pointwise lower bound on $1-f$ off $B$. Trimming a projected measure is implemented proportionally on its true physical fibers. On eligible histories $P_*\le\Pi/c_0$, so polynomial downscaling gives the original planted domination. The physical signs enforce injectivity.

There is a useful exact estimate on $\mathcal N$ when a role is cold at the other endpoints. For a marker $i$ suppose the hot row used only a subprior $\lambda_i\le\tau_i$ and its integrated and entry bounds use that subprior. If $\lambda_i(N(x))\le\zeta u_x$ on $T$, then
$$
 L(a_i x+)\le b_{W_i}\zeta/(\ell w_i).
$$
Indeed $h_{ix}(a_i)\le b_{W_i}\lambda_i(a_i)/(\ell w_i u_x)$ by integrating the hot cap. If $\lambda_i(N(z))\le\zeta u_z$ on the opposite donor stock $W_j$, then
$$
 L(a_i z+)\le b_{W_i}b_{W_j}\zeta/(\ell w_i w_j).
$$
Use $k_{jx}(z)\le b_{W_j}m_z/(w_j u_z)$ and integrate the entire other arm in $x$ using its true unary cap. This works at either price ordering. Such subpriors can be obtained by a colder allocation followed by a hotter allocation on its trim. There is no assertion of the required cold memberships in arbitrary overlapping sets.

## 4. Numerical cost, with no hidden inverse price at the center

For a fixed trial let $h_{ix}(a)=\sum_y h_{ix}(a,y)$. Define the following two nonnegative costs on used arm entries,
$$
 c_i(x,a,y)=\max\left(1,\frac{h_{ix}(a)}{\tau_i(a)},
               \frac{h_{ix}(a,y)u_y}{\tau_i(a)m_y}\right).
 \tag{7}
$$
The marker ratio measures concentration of a marker given the center. The entry ratio measures the excess over its individual donor allowance, even if the first ratio is benign. Dividing each arm by its own cost enforces **both** caps at every $x$. Restrict (5) to all signs and divide by $c_A c_B$, obtaining $L^\circ$. By the CP39 §4 comparison
$$
 \mathbb E_R[{\bf1}_{\rm sign}J]\ge
 (1-2\varepsilon)c_0 m(U)\frac{\ell w_0}{b_T}\, |L^\circ|.
 \tag{8}
$$
Indeed multiply $L^\circ$ by $\ell w_0/b_T$ to restore $m_x Q_x(q)$. The private sums are at most the marker priors times the two true clipped inventories. The integrated row gives the simultaneous triple cap $\Pi/c_0$ after this same scaling. These estimates apply trial by trial before mixing, even if the uncorrected histories were singular.

In particular on superpolynomial numerical failure, for **every** fixed $D>0$ the mass of actual all-sign records in every trial with both $c_i\le p^D$ is superpolynomially small, uniformly. More quantitatively it is at most $p^{2D}$ times the left side of (8) divided by the displayed coefficient. On a used arm,
$$
 c_i\le \max\left(1,\frac{b_{W_i}}{\ell w_i u_x},
 \frac{1}{\ell u_a}\right),
 \qquad
 \frac{h_{ix}(a,y)u_y}{\tau_i(a)m_y}
 \le\frac{b_{W_i}}{\ell w_i}
 \frac{u_y}{\max(u_x,u_y)\max(u_a,u_y)} .
$$
For the first bound on the maximum use $h_{ix}(a)\le\lambda_i(a)/(\ell u_a)$ with $\lambda_i=\tau_i$ if untrimmed. In fact both ratios are bounded by $1/(\ell w_i\max(u_x,u_a))$ since the product of the two maxima is at least $u_y\max(u_x,u_a)$. Consequently every surviving all-sign trial of polynomial mass on numerical failure must carry, except for a superpolynomially small mass for each fixed cutoff, a marker with **both that marker and its own center at superpolynomially low stable prices**. This is a joint statement. In particular it cannot be deduced just from a small minimum price somewhere else in the graph.

The test can also be evaluated on just one dark cut (3) of CP01, using symmetric deliveries in CP01 from the outset. That argument only needs hot widths and hot caps, plus disjointness of hot and cold in its last step. Its *direct* cold bound then uses the symmetric tariff instead of $\tau_i(S_i\cap N(x))\le 2\ell u_x$. On any such $T,W$ use (4) and the one arm $h_x$ of (5). For every $D>0$ the uncorrected mass of entries with $c_i\le p^D$ is at most $b_T p^{D-d}$ by the first inequality of (3) and division by (7). Moreover $g$ gives mass at most $p^{-d}/(\ell w_W h)$ to edges with $\max(u_x,u_y)\ge h$ by the ordinary part of (3), where $w_W=m(W)$. Thus when the old rank surplus is near one, a dark cut forces real transport through triples $a,y,x$ with **all three** prices small at once, not just small prices somewhere in separate banks.

## Scope of the reduction

Positive paths, an all-face atom-power upper bound, all guard signs, original triple domination and the numerical caps are distinct tests here. Formula (6) is a necessary common exceptional relation for failure of the guarded, history-capped atom-power construction. It need not follow from numerical failure alone. Even if that relation is eliminated, (7) must still be paid for (8). When the rank sum is small the transport lower bound can also be vacuous. These qualifications are essential to the original question.
