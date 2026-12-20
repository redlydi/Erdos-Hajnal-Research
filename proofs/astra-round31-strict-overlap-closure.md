# Round 31 · Strict overlap on one weighted graph

**PARTIAL.** The new step is a collective rank test with no factor for the number of failed wings. It works even when the markers certifying failure vary with both the apex and the donor. A second result forces a dense incidence relation for this test on a single retained marker. Its two projections alone do not imply the simultaneous support condition in Theorem 3.

## 1. Input and goal

We work in the sparse sign of [the minimum-support entropy optimizer, §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md). All sets consist of vertices of this one finite simple graph. Write $m_z=\mu(\{z\})>0$, $M=\max m_z$, $\alpha=\alpha_u$, $\omega=\omega_v$, $p\to\infty$, $t=s+\xi$, $s,\xi\to0^+$. The inputs used below are

$$
\begin{gathered}
\alpha(G)=\omega(G)=1,\quad \mu(N(z))\le 1/p,\quad
M\le p^{-(1-o(1))/s},\quad K=e^{-\xi}p^{-\xi},\\
u_zv_z\ge K m_z^s,\qquad
\alpha(U)\omega(U)\ge g(\mu(U)),\qquad
g(w)=e^{-\xi}w^s\max(w,1/p)^\xi,\\
u_z\Pr(z\in I)=m_z
\end{gathered}                                                    \tag{1}
$$

for a law of genuine weight-one stable sets $I$. Each individual rank inherits $g$. No lower atom bound is used. In particular $K=p^{-o(1)}$ need not approach one. Neither $t\log p$ nor $t^2\log p$ is treated as small.

Use disjoint marker banks $A,B$ of old mass at least $p^{-D_*}$ outside the eligible donor and apex set $D$, with $\mu(D^c)\le p^{-c}$ for fixed $c>0$. There is a planted donor stock $D'\subset D$ of width at least $p^{-\beta}$ with hit fractions at least $p^{-h}$ into **both** banks under their conditional original priors. All capital or lower-case power budgets here are fixed independently of the sequence unless stated otherwise. The near-full hypothesis concerns $D$, not $D'$. The deterministic tests below need no planted law.

For $a\in A,b\in B$, put $X_{ab}=D\setminus(N(a)\cup N(b))$. Write $Q_{ab},P_{ab},R_{ab}$ for the three cells in $D$ with actual bits $11,10,01$ in that order. The apex $x$ must belong to $X_{ab}$ and see all three cells. No edge between the three chosen replacements is prescribed. For the lift application retain all the other hypotheses in [Round 28 §5](astra-round28-narrow-role-width.md), including the exact Cartesian product, independent misses, actual outside hits, and common negative defaults for the four chosen rows. This article addresses the six labels only. It never uses an arbitrary conditional subset as a new near-full owner.

Put $\nu_d(z)=m_z^{1-ds}$, $n_d(x,F)=\nu_d(N(x)\cap F)$ and

$$
J_d(a,b)=\int_{X_{ab}}\prod_{F=Q_{ab},P_{ab},R_{ab}}
                 \min(1,n_d(x,F))\,d\mu(x).
$$

We use $d=2$. If $J_2\ge p^{-L}$, a set of apex mass at least $p^{-L}/2$ has all three wings usable at every fixed exponent $H>L+4$ for large $p$. Usable means that for some $0<r\le M$, the mass on labels of atom at most $r$ is at least $r^{Hs}$. Indeed a failing set has $\nu_d$ mass at most $H M^{(H-d)s}/(H-d)$ for $H>d$, by integrating its atom distribution. This distinguishes polynomial apex width and atom-scale donor width. A polynomial lower bound on each *ordinary* final donor mass would need additional work.

### Rank packets and transport used in the proof

For any probability $\tau\le\mu/w$ on real labels define
$$
B(w)=\max\{(1-s)K w^s,\ (1-t)e^{-\xi}w^t\}.
$$
There is a stable packet with $u_z\Pr(z\ \text{selected})=B(w)\tau_z$, and a clique packet with the analogous $v$ formula. For either term $B=(1-r)Cw^r$ the rank on every true subset $T$ is at least $Cw^r\tau(T)^r$ by (1). For a nonnegative price, threshold its decreasing rearrangement under $\tau$ and integrate $q^{-r}$ on $(0,1]$. This proves support-function domination in the downward closed convex hull of real weighted packet vectors. Its separation argument and the transport dual are in the [audit](../notes/astra-round31-joint-rank-audit.md).

In particular for a source probability $\tau\le\mu/w$ disjoint from a target $L$ of deficit $\Delta=1-\mu(L)$ one has a positive-edge sublaw $\pi$ of mass at least $1-\Delta/B(w)$ with

$$
\pi_1\le\tau,\qquad \pi_2\le\mu|_L/B(w),\qquad
\pi(i,z)\le\tau_i\, m_z/\max(u_i,u_z).                            \tag{2}
$$

Here $\mu|_L$ is unnormalized. This is [Round 28 (16)](astra-round28-narrow-role-width.md) with the better of the two inherited powers. All changes of prior below carry explicit domination factors.

## 2. A signed law and a fixed-marker consequence of its failure

Sample $Y_0$ from $\mu_{D'}$ and draw the two actual positive markers independently given $Y_0$ using the hit fibers. Call their law $R$. Relative to the product of the original conditional bank priors its density is at most $p^{\beta+2h}\mu(Q_{ab})$. Choose $q>\beta+2h+3$. Pairs with $\mu(Q_{ab})<p^{-q}$ have total mass at most $p^{-3}$. For each retained pair apply (2) to $\mu_{Q_{ab}}$ and $X_{ab}$. Use the resulting **new** common donor $Y$ and its actual neighbor $x$, keeping failures outside the sublaw. Set
$$
b_0=B(p^{-q}),\quad \Delta_0=p^{-c}+2/p.
$$
The resulting four-label sublaw $P$ has mass at least $1-p^{-3}-\Delta_0/b_0$, and for each retained pair its conditional subkernel obeys
$$
P_{x|ab}\le\mu/b_0,\qquad
P_{Y,x|ab}(y,x)\le p^q m_y m_x/\max(u_y,u_x).
                                                               \tag{3}
$$
The notation after the bar means division by the planted pair mass, before any normalization for success.

**Exact posterior test.** Normalize $P$ once. Draw $Y_1$ from its $Y\mid a,x$ posterior and $Y_2$ from its $Y\mid b,x$ posterior, independently conditional on this same record. With $r_1,r_2$ the respective probabilities of missing $b,a$, the success probability is exactly $\mathbb E(r_1r_2)$. This is [MC2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-marked-cell-hall-and-signed-erasure.md). The common law is essential. The [audit](../notes/astra-round31-joint-rank-audit.md) checks all projections and gives a direct $J_2$ alternative which does not require the private labels to be in the support of a planted common donor.

**Theorem 1 (dense relation at one retained marker).** Fix $l>q+2$, $\delta=p^{-l}$ and $L>3l+3$. Suppose $J_2(a,b)<p^{-L}$ for every pair in the planted support. Up to exchanging the two banks there exist one actual $b$, a probability $\rho$ on its opposite bank with $\rho\le p^{C}\mu$ for fixed $C$, and sets $E_a\subset X_{ab}$ satisfying
$$
\begin{gathered}
\mu(Q_{ab})\ge p^{-q},\qquad
n_2(x,Q_{ab})\ge\delta,\qquad n_2(x,P_{ab})<\delta
\quad (x\in E_a),\\
\mu(E_a)\ge b_0/8\quad (a\in\operatorname{supp}\rho).
\end{gathered}                                                     \tag{4}
$$
The pair at every such $a$ is from the original support. In the exact absence of a corner one may require $N(x)\cap P_{ab}=\varnothing$.

**Proof.** The subkernel mass at $x$ in (3) is at most $p^q m_x n_2(x,Q_{ab})/K$, using $1/u_y\le m_y^{-s}/K$. The common-cold cost is then at most $p^q\delta/K=o(1)$. The cost of all three norms being at least $\delta$ is at most $p^{-L}/(b_0\delta^3)=o(1)$. Thus on mass $1-o(1)$ one of the two private norms is small with the common norm large. In exact absence there is a literally empty private contact. Choose a direction carrying at least $1/2-o(1)$ of the mass, resolving ties deterministically. On a set of pairs of $R$-mass at least $1/4$ this direction has subkernel mass at least $1/8$, so (3) gives the claimed apex width.

Write $\rho_A,\rho_B$ for the original bank priors. The density of $R$ is at most $p^{\beta+2h}$ against $\rho_A\otimes\rho_B$. Choose $b$ with mass of selected pairs over it at least $\rho_B(b)/4$. Normalize that selected slice to obtain $\rho\le4p^{\beta+2h+D_*}\mu$. All tests defining $E_a$ are on the same pair and apex. $\square$

The sets $L_x=\{a:x\in E_a\}$ therefore satisfy
$$
\int\rho(L_x)\,d\mu(x)\ge b_0/8.
$$
In particular $\mu\{x:\rho(L_x)\ge b_0/16\}\ge b_0/16$. This conclusion can coexist with large variation of the sets $L_x$.

## 3. Paying a union of arbitrarily many private wings

Fix $b$, and any probability $\tau\le \mu/w$ on $A$. Take $L_b=D\setminus N(b)$, $\Delta_b=1-\mu(L_b)$, $b_1=B(w)>\Delta_b$. Apply (2) to $\tau,L_b$, obtaining a sublaw of actual edges of mass $m\ge 1-\Delta_b/b_1$. Denote its normalization by $\gamma(a,z)$ and its second marginal by $\sigma$. Thus
$$
z\in P_{ab},\qquad \sigma\le\mu/(mb_1),\qquad
\gamma(a,z)\le \tau_a m_z/(m u_z).                                \tag{5}
$$
This is one real choice of a private label given the mark, before choosing any source vertex to be charged. Here $m$ denotes a total mass and $m_z$ still denotes an atom. Its support $U$ on donors has width at least $mb_1$. All ensuing rank tests use the original $u$. Put $b_2=B(mb_1)$.

**Theorem 2 (one common cold source).** Suppose $E$ is a set of actual apices in $X_{ab}$ for every $a$ of positive $\tau$-mass, and
$$
\sup_{x\in E}\sum_a\tau_a\,n_2(x,P_{ab})\le\varepsilon.
$$
Then the old stable rank satisfies
$$
1\ \ge\ \alpha(E\cup U)
\ \ge\ \alpha(E)+b_2-\frac{\alpha(E)b_2\varepsilon}{mK^2}.
                                                                    \tag{6}
$$
When every tested intersection $N(x)\cap P_{ab}$ is empty, replace $b_2$ by $\alpha(U)\ge g(mb_1)$ and omit the error. In particular for $w\ge p^{-C}$ fixed, one genuine private union has mass at least $b_1-\Delta_b=p^{-o(1)}$ and the packet income obeys
$$
b_2\ge(1-t)e^{-\xi}(b_1-\Delta_b)^t.
$$
Thus the exponent cost of this second packet is at most
$-\log(1-t)+\xi+t\log(1/(b_1-\Delta_b))$, even if every separate wing has superpolynomially small ordinary width.

**Proof.** By (5), for every $x\in E$,
$$
\sum_{z\in N(x)}\frac{\sigma_z}{u_z}
\le \frac1m\sum_a\tau_a\sum_{z\in P_{ab}\cap N(x)}\frac{m_z}{u_z^2}
\le \frac{\varepsilon}{mK^2}.
$$
The second power of $1/u_z$ pays both transport and packet inclusion. This is why the test uses $d=2$. Keep an actual maximum stable set in $E$. Draw one stable packet with weighted inclusion $b_2\sigma_z$ on $U$. Delete a source vertex once if it has any positive contact with the packet. Its deletion probability is at most $b_2\varepsilon/(mK^2)$. There are no diagonal collisions since the source misses every used marker. The remainder is stable, proving (6). In this empty-intersection case $E$ and $U$ are anticomplete, so both true maxima can be used. $\square$

For example if $\varepsilon\le mK^2/4$ and $\alpha(E)\ge1-b_2/2$, the certified gain over the unit budget is at least $b_2/4$. The same statement with $g(\mu(E))$ in place of $\alpha(E)$ is sufficient. There is no sum of errors over the cardinality of a family. This extends the [integral rank charge J3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-three-wing-integral-rank-payment.md) for this marker-indexed family.

**Application to actual intersections.** Under (4) take any nonempty finite $S\subset D$ with $r_S=\rho(\bigcap_{x\in S}L_x)>0$. Set $\tau$ equal to $\rho$ on that intersection, normalized. Whenever $B(r_Sp^{-C})>\Delta_b$, formula (6) applies with $w=r_Sp^{-C}$, $\varepsilon=\delta$, and with *every* apex in
$$
E=\bigcap_{a\in\operatorname{supp}\tau} E_a\supset S .
$$
For each fixed $k$, the $\mu^k$-mean of $r_{\{x_1,\ldots,x_k\}}$ is at least $(b_0/8)^k$, by integrating $\mu(E_a)^k$ over $\rho$. The chance of a repeated apex is at most $\binom k2 M$. Thus for a set of distinct $k$-tuples of mass at least $(b_0/8)^k/3$ one has $r_S\ge (b_0/8)^k/2$. This gives one common private union at width $p^{-o(1)}$ simultaneously against these $k$ literal apices, for each such tuple. The stable rank of the tuple alone is at most $k(1/p+M)$ by matched exchange. In particular this application proves width of the **union**, without inflating the rank of the **source**.

## 4. A single certificate with varying witnesses

Keep (4) and take (5) with $\tau=\rho$. In all sums weighted by $\sigma$ use its positive support. Define
$$
h_x(z)=\Pr_\gamma(a\in L_x\mid z),\qquad
D_\theta(x)=\sum_{\substack{z\in N[x]\\h_x(z)<\theta}}
                          \frac{\sigma_z}{u_z},\quad 0<\theta\le1 .
$$
Use closed neighborhoods, since apices and transported donor labels can now overlap. The following two estimates hold simultaneously:
$$
\int h_x(z)\,d\mu(x)\ge b_0/8\quad(\sigma_z>0),\qquad
\sum_{z\in N[x]}\frac{\sigma_z}{u_z}h_x(z)\le\frac{\delta}{mK^2}
\quad(x\in V).                                                    \tag{7}
$$
The first is the posterior average of (4). In the second, expand $\gamma$, restrict to $a\in L_x$, and apply (5) as in (6). The diagonal term is zero since $a\in L_x$ misses $x$ and its transported label sees $a$. The qualifier “for every $z$” in the first estimate does not give a single common set of $x$'s.

**Theorem 3 (posterior test and forced residual flow).** For every real stable set $I$ in the original graph and every $T$ of $\sigma$-mass $r>0$, set $b_T=B(rmb_1)$ and
$$
d_T(x)=\sum_{\substack{z\in T\cap N[x]\\ h_x(z)<\theta}}
                       \frac{\sigma_z}{r u_z}.
$$
Then
$$
1\ \ge\ b_T+\sum_{x\in I}u_x
  \left[1-b_T\left(d_T(x)+\frac{\delta}{r mK^2\theta}\right)\right]_+ .
                                                                   \tag{8}
$$
Moreover, let $V_0$ be any allowed apex stock, $\Delta=1-\mu(V_0)$, and fix $0<r_*\le1$. Put
$$
b_*=B(r_*mb_1),\qquad
e_*=\frac{\Delta}{b_*}+\frac{\delta}{r_*mK^2\theta}+\max_z m_z/u_z.
$$
If $e_*\le1/2$, there is a **single** sublaw on real, distinct adjacent $z,x$ with $x\in V_0$, $h_x(z)<\theta$, total mass at least $1-r_*$, donor marginal at most $\sigma$, apex marginal at most $2\mu|_{V_0}/b_*$, and edge ceiling
$$
2\sigma_z m_x/\max(u_z,u_x).                                      \tag{9}
$$
All choices $\theta=p^{-j}$ and $r_*=p^{-i}$ work for fixed $i,j>0$ with $i+j<l$, if $\Delta$ is fixed-power small.

**Proof of (8).** A single stable packet on $\sigma|_T/r$ has income $b_T$. Delete from $I$ each label in the closed neighborhood of that packet. The probability of deletion is bounded by the expected number of conflicts, capped at one. Use (7) divided by $r\theta$ for the part with large posterior and charge the other part exactly by $d_T$. This proves (8) even with overlapping roles and nonconstant costs. In particular if a true $I$ has $u(I)\ge1-b_T/4$ and $\sum_I u_x d_T(x)+\delta/(r mK^2\theta)\le1/2$, the lower bound is at least $1+b_T/4$. Such an $I$ is a contradiction.

**Proof of (9).** Fix a cut with left side $T$ of mass $r\ge r_*$ and right side $C\subset V_0$. If $\mu(C)\ge b_*/2$, its target capacity covers the cut. Otherwise draw independently the preceding packet and a matched global stable packet restricted to $V_0\setminus C$. The second has expected weight $1-\Delta-\mu(C)$. Handle repeated labels by deleting one copy, with expected loss at most $b_T\max_z m_z/u_z$. For high-posterior conflicts delete the matched endpoint, at expected cost at most $b_T\delta/(r mK^2\theta)$ by (7). For low-posterior edges pay the cheaper endpoint. Define
$$
W=\sum_{\substack{z\in T,\ x\in V_0\setminus C,\ zx\in E(G)\\h_x(z)<\theta}}
           \frac{\sigma_z m_x}{\max(u_z,u_x)}.
$$
The last cost is at most $b_T W/r$. The stable cap gives
$$
W/r\ge 1-\mu(C)/b_T-\Delta/b_T-\delta/(r mK^2\theta)-\max_z m_z/u_z .
$$
Adding the target and edge capacities gives
$$
2W+2\mu(C)/b_*\ge 2r(1-e_*)\ge r
$$
since $b_T\ge b_*$ and $r\le1$. For $r<r_*$ the cut deficiency is at most $r_*$. The finite flow dual in the audit now proves (9). $\square$

**Interpretation.** Disintegrate the successful flow at its donor and attach $a$ from $\gamma(\cdot\mid z)$. The resulting real path $a-z-x$ carries the private bit $zb=0$, and $x$ can be required to miss $b$ by choosing $V_0=L_b$. Its probability of using $a\in L_x$ is below $\theta$ in the successful normalized law. In exact absence $h_x(z)=0$ on every edge for the literal choice of $E_a$, since even a single supporting cold marker forbids it. The statement does not assert $ax=0$ on this particular path or any positive common-wing contact there. A second coupling providing these omitted bits must have a checked joint support.


## 5. A joint law for the two private returns and the common return

There is a way to impose *both* missing marker bits on the return to a private donor while retaining a nearly prescribed marker law, a diffuse apex and all finite projection bounds. It uses a prefix of one physical stable set. The apex bound below involves the power $t$ of an already expanded mass.

**Theorem 4 (two signed steps with a prescribed source).** Fix $b$ (or omit the fixed exclusion, putting $L_b=D$ and using $N(a)\cap D$), a prior $\tau\le p^C\mu$ on $A$, and $\eta=p^{-j}$ for fixed $j>0$. Put
$$
d=B(\eta p^{-C}),\qquad h_0=\tfrac1{32}\min(d,1/\log p),\qquad
f=B(h_0),\qquad f_0=f(1-4/p)-\Delta_b-3h_0-2/p.
$$
For large $p$ there is a sublaw on $(a,z,x)$ of mass at least $1-\eta$, first marginal at most $\tau$, with
$$
z\in P_{ab},\quad x\in X_{ab},\quad zx\in E(G),\qquad
P_z\le \mu/h_0,\quad P_x\le \mu/f_0.
                                                                    \tag{10}
$$
All its projections are at most a fixed power of $p$ times the corresponding product of $\nu_1$ measures. More precisely, with all caps simultaneous,
$$
\begin{gathered}
P(a,z,x)\le p^2\tau_a\,\frac{m_z m_x}{u_a\max(u_z,u_x)},\qquad
P(a,z)\le p\tau_a m_z/u_a,\\
P(a,x)\le p\tau_a m_x/\max(u_a,u_x),\qquad
P(z,x)\le p m_z m_x/(h_0\max(u_z,u_x)).
\end{gathered}                                                     \tag{11}
$$
Here $h_0=p^{-o(1)}$, $h_0\to0$, $f\ge(1-t)e^{-\xi}h_0^t$, $h_0/f=o(1)$ and $f_0=(1-o(1))f$. In particular the loss in log apex density is at most
$$
-\log(1-t)+\xi+t\log(1/h_0)+o(1).
$$

**Proof.** Pack actual signed triples greedily subject to (10)–(11) and the first marginal cap. At each step add the maximum possible mass to one allowable triple with all projections slack. Each addition saturates a previously slack constraint. The finite procedure ends with a maximal packing. Suppose the unsaturated source labels $S$ have $\tau(S)\ge\eta$. Then $\mu(S)\ge\eta p^{-C}$. Choose a genuine maximum stable set $I\subset S$ of rank at least $d$.

Write $Z_0,X_0$ for the sets saturated in the $z,x$ marginals. They have masses at most $h_0,f_0$. For each $a\in I$ let $F_a$ be the labels saturated in the $a,z$ constraint and $G_a$ those saturated in the $a,x$ constraint with $u_a\ge u_x$. Summing the relevant caps and using the first marginal bound gives
$$
\mu(F_a)\le u_a/p,\qquad \mu(G_a)\le u_a/p.
$$
So the unions over this one stable set cost at most $2/p$ in total. Order $I$ and take a first prefix for which
$$
W=\left(\bigcup_{a\ \text{in prefix}}P_{ab}\right)
            \setminus\left(Z_0\cup\bigcup_{a\in I}F_a\right)
$$
has mass at least $h_0$. Such a prefix exists since the full private union has mass at least $d-\Delta_b$ by matched exchange. Increments are at most $1/p$, giving $\mu(W)\le2h_0$. For every $z\in W$ choose an actual $a(z)$ in the prefix seeing it. The $a,z$ cap is slack. The **entire** private union of the prefix is in $W\cup Z_0\cup\bigcup F_a$.

Apply (2) to $\mu_W$ and the target
$$
L=L_b\setminus\left(X_0\cup W\cup Z_0\cup\bigcup_{a\in I}(F_a\cup G_a)\right).
$$
Every target misses *all* prefix markers. Its complement has mass at most $\Delta_b+f_0+3h_0+2/p=f(1-4/p)$. Hence the flow has mass at least $4/p$. For each $z$ with assigned $a=a(z)$, discard targets still blocked by one of three remaining projections. Their costs in the row subkernel, divided by $\mu_W(z)$, are at most
$$
\begin{array}{ll}
(a,x),\ u_x>u_a & \displaystyle\sum_{\rm saturated} m_x/u_x\le 1/p,\\
(z,x) & \displaystyle\sum_{\rm saturated}m_x/\max(u_z,u_x)\le 1/p,\\
(a,z,x)&\displaystyle\sum_{\rm saturated}m_x/\max(u_z,u_x)\le 1/p .
\end{array}
$$
In order, sum the saturated capacities against the available $a$ marginal, $z$ marginal, and $a,z$ marginal. The row charge follows from (2). The remaining positive flow gives at least one triple with **every** cap slack, contradicting maximality. Thus $\tau(S)<\eta$ and the packed mass is at least $1-\eta$. In particular the physical assignment $a(z)$ is only a way to find an augmenting triple. Its distribution was never assumed to equal $\tau$. The projection assertion follows from $u_i\ge K m_i^s$. $\square$

### Both private signs in one experiment

There is a projection issue if two independent arm kernels both depend on the pair and both markers are subsequently dropped. The following construction avoids it.

**Corollary 5.** First expose the original planted label $Y_0$ and condition on it. Use Theorem 4 on the two marker hit priors, **without** the fixed opposite exclusion. Each prior is at most $p^{D_*+h}\mu$. Draw the two triples $(a,z_1,x_1)$ and $(b,z_2,x_2)$ independently at this stage, using failed branches too. The full marker marginals on completion of failures remain the prescribed conditionally independent priors. On successful branches $x_1$ misses $a$ and $x_2$ misses $b$. Now require $z_1,x_1$ to miss $b$ and $z_2,x_2$ to miss $a$. The four tests cost at most $2(h_0^{-1}+f_0^{-1})/p$ by (10), independence of the *whole triples given* $Y_0$ and the degree cap. No conditioning on the apex has occurred. The two arms have private words on this same guard pair.

Next use (3) given the realized pair to draw the common donor and its external apex. All three apex labels now miss both guards. Positions from different arms cannot coincide across donor and apex roles by the words. The three apices can even be required distinct here. The cost of $x_1=x_2$ is at most $M/f_0$ and a common apex collision costs at most $2M/b_0$. These optional inequalities are discarded when testing common-apex coupling. Total loss is at most
$$
2\eta+2(h_0^{-1}+f_0^{-1})/p+p^{-3}+\Delta_0/b_0+M/f_0+2M/b_0=o(1).
$$
Every projection of these eight positions has a polynomial ceiling against the corresponding product of $\nu_1$. Conditional on $Y_0$ use the projection *of each whole triple* from (10)–(11) and multiply by independence before filtering. The common arm conditioned on its two markers has uniform projection bounds by (3), including when one or both markers will be omitted. Apply the relevant common-arm bound first, then project the two triples, then integrate $Y_0$. The signed filters only decrease the measures. Round 28 (6) therefore gives a simultaneous viable record with three physical apices. This procedure never identifies these apices.

**Theorem 6 (exact overlap for the fixed kernels, including the projections).** Before imposing distinctness of the apices, fix $Y_0,a,b$. For each of the three arm subkernels impose its own required negative bits including the opposite marker. Denote the resulting successful apex submarginals by $k_i(x)$, taking zero on rejected common pairs for the common arm. Then the maximum common mass, with these three arm capacities and the planted base measure, is
$$
\mathcal M=\mathbb E_{Y_0,a,b}\sum_x\min\{k_+(x),k_1(x),k_2(x)\}.       \tag{12}
$$
In fact at each $x$ take this minimum and use each conditional donor law there, independently at that fixed history. Each coordinate arm is dominated by its original capacity. The reverse bound follows by projection. All signs are literal and the three donors are distinct by their words.

If $\mathcal M\ge p^{-J}$ for a fixed $J$, discard histories and apex values with any $k_i(x)<p^{-J-2}m_x$. This costs at most $3p^{-J-2}$. The resulting **six-label** successful law has every projected density bounded by a fixed power of $p$ against the corresponding product of $\nu_1$.

To check the last statement, first fix $Y_0$ and $x$. The mass factor in the minimum is at most $m_x/b_0$. An included common donor has conditional mass at most $p^{q+J+2}m_y/u_y$ by (3). An omitted one integrates to one. For each private arm retain its marker prior given $Y_0$. When the donor is retained, upper bound its conditional kernel by its unfiltered subkernel at that $x$ times $p^{J+2}/m_x$. When the donor is omitted, use one. If both marker and private donor remain this costs a polynomial times $\nu_1(a)\nu_1(z)$ by the triple cap in (11), using $\max(u_z,u_x)\ge u_z$. If only the private donor remains, **sum over that marker first** using the $z,x$ cap in (11), giving a polynomial times $\nu_1(z)$. If only the marker remains, use its planted prior. These majorants separate between arms given $Y_0,x$ since the unfiltered kernels omit the opposite exclusion. Thus they multiply even if neither marker remains. Finally sum the original $m_x$ factor if $x$ is omitted, or bound it by $\nu_1(x)$ if retained. Integrate $Y_0$. This verifies every projection without ever summing a bare $\nu_1$ over an omitted coordinate. Apply Round 28 (6) at arity six. This gives ordered, atom-usable viability. A flat mass bound for each donor after pinning all the other roles is stronger.

A zero value of (12) can depend on the choice of kernels. Large separate masses in (10) do not imply a lower bound in (12).

### A necessary escape bound on the same retained marker

Take the literal absence case of (4), fix its $b$ and use $\tau=\rho$ in Theorem 4. In (11) one may replace the multiplier $p$ everywhere by $L_0=1/h_0$ and $p^2$ by $L_0^2$, keeping the actual graph degree bound $1/p$. Use
$$
\widehat f_0=f(1-4/L_0)-\Delta_b-3h_0-2/L_0=(1-o(1))f
$$
in the apex cap. Indeed in the greedy proof each instead-saturated forbidden list costs at most $u_a/L_0$, the individual prefix increment stays at most $1/p$, and the available $4/L_0$ exceeds the three blocking costs.

For any actual $E\subset D$ with $\mu(E^c)\le\widehat f_0/4$ this gives
$$
\sum_a\rho_a
\sum_{\substack{x\in E\cap X_{ab}\\N(x)\cap P_{ab}\ne\varnothing\\
  N(x)\cap Q_{ab}=\varnothing\ \text{or}\ N(x)\cap R_{ab}=\varnothing}}
      \frac{m_x}{\max(u_a,u_x)}
\ \ge\ \frac{3/4-\eta}{L_0}.                                      \tag{13}
$$
Indeed at least $3/4-\eta$ of the actual signed paths end in $E$. Each such path has the private contact and must fail one of the other two signs. Sum the improved $a,x$ cap over exactly these pairs. This also applies after restricting to **any** polynomial-mass subfamily of the selected markers, using its conditioned domination exponent and recalculating the constants. The right side is $p^{-o(1)}$. In particular the physical escape from $E_a$ cannot be confined to a common small stock plus lists whose average displayed weight is strictly smaller. This concerns actual returned paths with both old guard nonedges, unlike the conditional path following (9). It does not assert a usable width for a single returned fiber in an arbitrary order.

## 6. What is still needed

Under (4) the posterior in (7) is large on a subpower fraction of targets in each donor column. For (8) the needed targets are those carrying **actual rank conflicts**. The residual law (9) makes the scale of that distinction explicit. One sufficient next implication is to force $T$ and $I$ meeting the numerical test below (8), using the fact that $L_x$ came from physical common-wing tests. Alternatively force the single six-label law of §2 with polynomial mass. No inference from positive unary marginals is used. Neither implication is proved here.
