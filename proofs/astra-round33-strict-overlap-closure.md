# Round 33 · Proper supports, changes of vertex weights and strict overlap

**OBSTRUCTION.** Even checking every proper support at **every prior**, with the original weights divided by the two actual ranks, is insufficient. Theorem 1 constructs a single regular prime graph sequence passing all those tests with zero joint capacity. A change of clique weights on just one bank violates full optimality. Theorem 2 gives the resulting compulsory extension by an actual clique or stable set on the true optimizer. Theorem 3 proves a quantitative six-label law for arbitrary private widths when the income exceeds one half by a fixed margin. For two thin wings on a constant fraction of histories it works down to income $1-3^{-t}+t/\log p$, with $t=s+\xi$. Theorem 4 gives a triangle lower bound in the remaining one-thin case at income at least $64t$. Full strict overlap is open.

## 1. Precise comparison

Use the [minimum-support entropy objective of Dot-2, §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md). All graphs are finite, simple and in one chosen sparse orientation. Write $m_i=\mu(i)>0$, $M=\max m_i$, and $\alpha(T),\omega(T)$ for the maximum stable $u$-weight and clique $v$-weight in the physical set $T$. Both full ranks are one. Write $P(T)=\alpha(T)\omega(T)$. For a probability $\rho$ on $T$, $y_T(\rho)$ is the larger of its largest atom and the smaller of the two maximum open degrees on $T$ in the two signs. Zero-prior labels can be removed without increasing the regularizer. Write $y_V(\mu)=1/p$, and put
$$
\mathscr L(T,\rho;a,b)=sH(\rho)+\sum_{i\in T}\rho_i\log(a_i b_i)
                       -\xi\log y_T(\rho).
$$
Here $a,b$ are positive stable- and clique-feasible vectors. Zero weights are allowed by limits on zero-prior labels. The original log score divided by $q$ is $\eta=\mathscr L(V,\mu;u,v)>0$. Parameters satisfy $p\to\infty$, $s,\xi\to0^+$, $\lambda=s/\xi\to0$, $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$. The original objective has coefficients $qs,q\xi$ and $q$.

The full optimizer maximizes on the initial support, and on every proper nonempty $T$ has $\mathscr L(T,\rho;a,b)\le0$ for every $\rho,a,b$. Use its exact matched stable and clique laws at $\mu$ and its active row mixture $\theta_i$ with $\sum m_i\theta_i=1/p$. With $\pi_i=p m_i\theta_i$, stationarity reads
$$
s\log(1/m_i)+\log(u_i v_i)=\eta-\xi\log p+\xi(p\theta_i-1).
$$
Indeed at the fixed sparse branch the penalty uses the maximum over finitely many linear open-degree and atom rows. If their active score gradients projected to the probability tangent space had convex hull missing zero, strict separation would give an improving direction. Averaging the resulting identity fixes its constant. The fixed-prior logarithmic weight optima similarly give the matched laws by expressing the gradient as a positive combination of saturated inequalities and dotting with the weight vector.

For any proper support and probability on it put $D(\rho\Vert\mu)=\sum\rho_i\log(\rho_i/m_i)$ and define
$$
B_T(\rho)=sD(\rho\Vert\mu)+\xi\log(p y_T(\rho))
              +\xi(1-p\mathbb E_\rho\theta)-\eta .
$$
Substitution gives the full comparison
$$
\mathbb E_\rho\log\frac{a_i b_i}{u_i v_i}\le B_T(\rho)
                \qquad\text{for all feasible }a,b.                \tag{1}
$$
In particular testing $a=u/\alpha(T)$ and $b=v/\omega(T)$ gives
$$
-\log P(T)\le B_T(\rho)\qquad\text{for every }\rho.                \tag{2}
$$
For $\rho=\mu_T$ and $y_T\le1/(p\mu(T))$ this implies [Round 32 (18)](../notes/astra-round32-rank-contradiction.md). With $W=V\setminus T$ and $\Lambda=s\mu+\xi\pi$ it gives
$$
1-P(T)\le-\log P(T)\le B_T(\mu_T)
       \le\frac{\Lambda(W)}{\mu(T)}-\eta .                       \tag{3}
$$
The last inequality uses $-\log(1-a)\le a/(1-a)$ at $a=\mu(W)$. For any posterior construction using only (3) and actual stable deletions, (2) already suffices. The question is whether (2) excludes zero common mass.

## 2. A counterexample to the all-priors test with the two inherited ranks

**Theorem 1.** There are regular prime graphs of order $n$ and degree $n/p$ with uniform $\mu$, positive constant $u,v$ and the above parameter limits, satisfying all of the following simultaneously.

1. Both weights are exact fixed-prior entropy optima with saturated matched laws. All sparse rows are active, $\theta_i=1/p$ and $\eta=n^{-2}$. The stationarity identity holds. At the original weights no prior on the full support improves the score.
2. On **every nonempty proper induced support and every prior** the exact inequality (2) holds with the actual regularizer. In particular both (18) and the posterior necessity (21) of Round 32 hold in their stated domains. The inherited atom, rank and degree estimates also hold.
3. There are disjoint real banks $A,B$ outside $D$, and $D'\subset D$ with $\mu(D^c)\le p^{-1}$ and each of $\mu(A),\mu(B),\mu(D')\ge p^{-12}$. Every planted label sees the whole of both banks. For every $a\in A,b\in B$, the three cells in $D$ with literal bits $11,10,01$ have mass at least $p^{-12}$ each. No vertex of $D$ with bits $00$ touches all three. No signs between replacement labels are needed.
4. There is a specific $T$ and a feasible change in just the clique weights with
$$
\mathscr L(T,\mu_T;u,v')\ \ge\ \eta+t\log(1-2/m)
                              +\frac{\log(1.02)}{m-2}>0,           \tag{4}
$$
where $m$ is the number of equal cells. Thus (1) fails.

This is a limitation of a proposed intermediate implication. The examples lack full minimum-support optimality and do not omit a fixed induced graph. They give no counterexample to Erdős–Hajnal.

### Construction and quantitative guarantees

Here are the parameters. The [construction audit, §§1–7](../notes/astra-round33-independent-audit.md) proves the simultaneous combinatorial guarantees used below. Throughout, $p$ runs through sufficiently large integers. Set
$$
\begin{gathered}
L=\log p,\qquad l=\log L,\qquad Z=L l^{1/10},\qquad \xi=l^{-1/20},\\
r=6\lfloor L^{1/6}/6\rfloor,\quad m=3rp^{10},\quad
b=\lceil l^{1/25}\rceil,\quad
a=\lceil 2(1+100l^{-1/10})pZ\rceil,\quad
k=\lceil1000bZ/L\rceil .
\end{gathered}
$$
In this construction $a,b$ are integers, distinct from the test vectors in (1). Take the smallest multiple $n_0$ of $6pabk$ at least $e^Z/m$, put $n=mn_0$, and choose
$$
 u_i=1/(ra),\qquad v_i=1/(3k),\qquad
 s=(\log(3rak)-\xi L+n^{-2})/\log n,\qquad q=\xi^{-1/2}.
$$
Then $\log n=Z+o(1)$, $s\sim l^{-1/10}$, $qs,q\xi\to0$, $\lambda\sim l^{-1/20}$. In particular the hard range $\lambda L/\log L\to\infty$ is allowed.

Partition the labels into $m$ cells of size $n_0$. Three are $A,B,Q$, joined completely to each other. Ordinary cells are in types $X,W,F$. Among ordinary cells $A$ has edges only to $W$, $Q$ only to $X$, and $B$ has no edges to $W$. Every $X,W$ pair is anticomplete. Types $X,W$ occupy fractions of order $r^{-1/2}$ each. The rest of the edges are prescribed in the audit. Write $\alpha_0,\omega_0$ for cardinality ranks. We use these facts proved there.

* The graph is regular of degree $n/p$ and prime. It has partitions into maximum stable sets of size $ra$ and into maximum cliques of size $3k$. Every clique meeting both $A$ and $W$ and contained in $A\cup W$ has size less than $2.9k$.
* For every $T$ with $w=|T|/n\ge e^{-l^2}$, $P(T)\ge w^{s/2}$. For $n^{-1/2}\le w<e^{-l^2}$, $P(T)\ge1/(11rk)$.
* For $j=|T|\le n^{1/2}$ and every $\rho$ on $T$, $\alpha_0(T)\omega_0(T)\ge j^s y_T(\rho)^{-\xi}$.
* For every $\rho$ on its actual support,
$$
 sD(\rho\Vert\mu)+\xi\log(p y_T(\rho))\ge (3s/4)D(\rho\Vert\mu).       \tag{5}
$$
These statements include arbitrarily small deletions. In particular there is no additive error of order $\xi$ in (5).

### Verification of the comparison

Picking a uniformly random class from each partition gives the two matched laws. For every feasible $u'$ one has $\mathbb E_\mu(u'/u)\le1$ by summing on these stable classes. Jensen gives optimality and the clique proof is identical. Regularity gives the constant active mixture by taking the uniform law on rows. The parameter choice gives the asserted $\eta$ and (5) handles the full support with unchanged weights.

For $w\ge e^{-l^2}$ use $D\ge\log(1/w)$, so (5) leaves at least $(s/4)\log(1/w)\ge s/(4n)>n^{-2}$ beyond the price $-\log P(T)$ of a proper set. For the middle range $(3s/4)l^2\gg\log(11rk)$, again leaving the required margin. For $j\le n^{1/2}$, (2) follows exactly by substituting the weights, using $H(\rho)\le\log j$ and the third guarantee. This last calculation handles singleton equality. These arguments apply also to zero priors by restriction and monotonicity of both ranks and the regularizer.

In particular $\mu_i^{s}\le u_iv_i/K$ and $M=p^{-(1-o(1))/s}$. Taking conditional priors gives the inherited product bound $P(T)\ge e^{-\xi}w^s\max(w,1/p)^\xi$ and degree bound $y_T\ge e^{-1}p^{-1}w^\lambda$ from (2) and $P(T)\le1$. For the full set these two bounds are immediate.

### The signs and the precise escape from the test

Set $D=V\setminus(A\cup B)$ and $D'=Q$. For any planted pair the common wing is exactly $Q$, the first private wing lies in $W$, and the second avoids $W$. Each private wing has mass at least $1/p-3/m$ by regularity. An eligible apex touching $Q$ must belong to $X$ and misses the entire first private wing. Thus for **every** triple of physical signed kernels,
$$
\mathcal M=\mathbb E_{Y_0,a,b}\sum_x\min_i k_i(x)=0.
$$
This remains true after removing all capacity ceilings. Consequently no proof using just (2), the stated graph properties and universal consequences of these inputs can force the strict reverse of Round 32 (21) in general.

Now take $T=V\setminus(B\cup Q)$ and increase $v$ by a factor $1.02$ throughout $A$. Every clique of $T$ meeting $A$ lies in $A\cup W$. Those contained in $A$ have size at most $k$ by its blue partition and the global cap (the other two special cells each contain a clique of size $k$). The others have size less than $2.9k$. Since $1.02\cdot2.9<3$, the changed weights are feasible. Use $y_T(\mu_T)\le1/(p\mu(T))$ and the original constant log products. This gives (4), strictly positive since $t\to0$. The proper restriction that exposes the failure now uses a nonconstant change of prices.

The [Round 32 graph](astra-round32-strict-overlap-final.md) already failed the weaker test (2) at the conditional prior on deleting its $X$ and three special cells. Its residual rank product was at most $w=1-1/r$ while (2) required at least $e^\eta w^t$. The new example removes that defect at every width, including the near-full scale.


## 3. What changing the weights forces on the actual optimizer

**Theorem 2 (extension through specified labels).** Assume full proper-support optimality as in §1. On a nonempty proper $T$, write
$$
 d_i=\max_{i\in I\subseteq T,\ I\ {\rm stable}}u(I),\qquad
 e_i=\max_{i\in C\subseteq T,\ C\ {\rm clique}}v(C).
$$
For all priors on $T$,
$$
 \sum_{i\in T}\rho_i\log\frac1{d_i e_i}\le B_T(\rho).             \tag{6}
$$
In particular for $W=V\setminus T$ and $0<\epsilon<1$, outside a set of original mass at most
$$
 \frac{\Lambda(W)-\eta\mu(T)}{-\log(1-\epsilon)}
$$
in $T$, **each** label belongs to a stable set and to a clique in $T$ whose respective original weights exceed $1-\epsilon$. They have exactly this label in common. If a stock $S\subset T$ exceeds that exceptional mass, the conclusion applies to at least one label in $S$.

Indeed $a_i=u_i/d_i$, $b_i=v_i/e_i$ are simultaneously feasible. On any nonempty stable $I$ all denominators $d_i$ are at least $u(I)$, and likewise on a clique. Apply (1), then (3) at $\mu_T$. The two witnesses cannot share two distinct labels. For the model in §2 one may take $S=A$, $W=B\cup Q$, $\epsilon=1/40$ and $\pi=\mu$. The demanded clique is impossible. This identifies a precise condition violated by the new graph, even though its unrooted ranks satisfy every test (2).

**A simultaneous distributional consequence.** For positive $\rho$ on $T$ there are actual laws of stable sets and cliques whose original weighted inclusion vectors $r^s,r^c$ satisfy
$$
 D(\rho\Vert r^s)+D(\rho\Vert r^c)\le B_T(\rho).                 \tag{7}
$$
Here divergence uses the formula of §1 even for subprobabilities. Take feasible maximizers $a,b$ for the log weights at this prior, solely to construct test laws. The saturated-constraint calculation in §1 gives $r^s_i=\rho_i u_i/a_i$ and $r^c_i=\rho_i v_i/b_i$. Thus (7) follows by (1). Each divergence is nonnegative by log-sum and bounds $1-\sum r_i$. For either law and **every** $S\subseteq T$, the weighted inclusion on $S$ contributed by witnesses of original weight at least $1-\epsilon$ is at least
$$
 \rho(S)-\sqrt{2B_T(\rho)\rho(S)}-B_T(\rho)/\epsilon .
$$
Indeed when $r(S)<\rho(S)$, grouping on $S$ and its complement bounds the divergence below by $\rho(S)\log(\rho(S)/r(S))-\rho(S)+r(S)$, at least $(\rho(S)-r(S))^2/(2\rho(S))$ by the log series. The last loss is Markov on the actual weight deficit. No reoptimized weight is used in measuring any witness.

**All-priors form of the test.** Fix feasible positive $a,b$ on $T$ and set $h_i=a_i b_i/(u_i v_i)$. For each of the two signs let $\mathcal R$ be the convex hull of its open rows and all singleton rows on $T$. Then (1) for every prior is equivalent to the following requirement for **each** sign and **every** $c>0$. There is $\phi\in\mathcal R$ with
$$
 \sum_{i\in T}m_i h_i^{1/s}
   \exp\left[\frac{\xi}{s}(p\theta_i-cp\phi_i)\right]
       \le e^{-\eta/s}c^{-\xi/s}.                                \tag{8}
$$
To check the signs, replace $\log(p y)$ by $\inf_{c>0}(cp y-1-\log c)$ for the chosen branch. Taking the smaller branch amounts to testing both. Move the linear row maximum to the left with negative coefficient. For a fixed row mixture, optimizing the resulting entropy expression over priors gives $s$ times the log of the sum in (8), plus $\eta+\xi\log c$, by log-sum. At a minimizing mixture the prior proportional to the displayed summands maximizes that mixture's row value among all rows, by the one-sided derivative toward each row. This prior realizes the bound with the actual row maximum. Thus both implications hold without any common active mixture assumption on different restrictions.

One admissible variable change directly tests posterior deletion. Draw any true stable packet $I$ in the original graph of expected weight $b_0<1$. Set $\gamma_i=\Pr(i\notin N[I])$, using the closed neighborhood. Then $a_i=u_i\gamma_i/(1-b_0)$ is feasible on $T$. For every stable $J\subseteq T$, the actual union $I\cup(J\setminus N[I])$ is stable and has no duplicates. Take expectations. One may use $b_i=v_i/e_i$ at the same time and (1) gives
$$
 -\log(1-b_0)+\mathbb E_\rho\log(\gamma_i/e_i)\le B_T(\rho).     \tag{9}
$$
For zero survival use a limit or restrict to positive survival. In particular for the restricted donor packet of [Round 32 (21)](../notes/astra-round32-rank-contradiction.md) take $b_0=b_*\sigma(S)$ on a donor subset $S$. With that note's notation the union bound gives $\gamma_x\ge[1-b_*(c_S(x)+e')]_+$ including the diagonal. Formula (9) prices the actual survival profile, including any clique deficit. A uniform positive excess from this profile is not automatic.

## 4. A quantitative joint theorem, including two thin private wings

Return to [Round 31 §1](astra-round31-strict-overlap-closure.md) on the true owner. For clarity assume the parameters and (1) of §1 here, $M\le p^{-(1-o(1))/s}$, open degrees at most $1/p$, and $u_i v_i\ge K m_i^s$. The latter also follows by stationarity. Use disjoint banks $A,B$ of masses at least $p^{-D_*}$ outside $D$, $\mu(D^c)\le p^{-c}$, and $D'\subseteq D$ of mass at least $p^{-\beta}$. Each $Y_0$ in $D'$ sees fractions at least $p^{-h}$ of both bank priors. Draw $Y_0$ by $\mu_{D'}$ and draw the two markers independently given it from the two positive fibers under the original priors. Write $R$ for their pair law. All $D_*,\beta,h\ge0,c>0$ are fixed. The four physical cells in $D$ are $Q_{ab},P_{ab},R_{ab},X_{ab}$ in word order $11,10,01,00$ on these markers. Define
$$
\begin{gathered}
 q_0=\beta+2h+6,\quad d=q_0+6,\quad
 H=20+\max(20,d,D_*+\beta+2h+12),\\
 b_H=(1-s)K p^{-Hs},\quad \epsilon=p^{-H},\quad
 n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y,\qquad
 J(a,b)=\sum_{x\in X_{ab}}m_x\prod_{F=Q_{ab},P_{ab},R_{ab}}
                                      \min(1,n(x,F)).
\end{gathered}
$$
Here $H$ is a width exponent. Say that a private wing is thin when its mass is below $p^{-d}$. Put $B_j$ equal to the event that **exactly** $j$ private wings are thin.

**Theorem 3.** For all sufficiently late members, suppose either

* $b_H\ge 1-3^{-t}+t/\log p$ and $R(B_0\cup B_2)\ge1/4$, or
* $b_H\ge1/2+\zeta$ for a fixed $\zeta>0$, with **no** condition on private widths.

Then $\mathbb E_R J\ge p^{-(3H+3)}$. More precisely, if $b_H\ge1-3^{-t}+t/\log p$ and $R(B_2)\ge1/8$, then $\mathbb E_R J\ge p^{-(q_0+3)}$. One can choose three physical kernels on the original histories with common mass at least the indicated bound. The resulting six-label law has all nonempty projections dominated by
$$
 p^{\beta+2h+2D_*+3}\prod_{i\in S}\nu_1(z_i),\qquad
 \nu_1(z)=m_z^{1-s}.                                             \tag{10}
$$
The choices may use both markers. No separate stricter arm ceilings or marker-blindness of an individual private kernel are asserted.

### An edge transport using proper supports

For any probability $\tau\le p^H\mu$ the inherited rank bound supplies a stable packet with weighted inclusion $b_H\tau$. Here is a check. On a set of $\tau$-mass $w$ the rank is at least $Kp^{-Hs}w^s$. A nonnegative price with decreasing quantile $f^*(w)$ thus has maximum weighted stable price at least $Kp^{-Hs}\sup_w w^s f^*(w)$. Integrate $w^{-s}$ on $(0,1)$ to dominate $b_H\mathbb E_\tau f$. Separation proves membership of the desired weighted incidence vector in the convex hull, since deletion of individual labels makes that hull downward closed.

Let $\tau\le p^{H-1}\mu$ on a stock disjoint from $L_0$ with $\mu(L_0^c)=o(1)$. If $b_H\ge64t$ there is an actual edge sublaw $\gamma$ into $L_0$ with
$$
 \|\gamma\|\ge0.90,\quad \gamma_1\le\tau,\quad\gamma_2\le\mu,\qquad
 \gamma(i,z)\le \tau_i m_z/\max(u_i,u_z).                         \tag{11}
$$
In a source cut $S$ of mass $a=\tau(S)>0.1$ take the packet at $\tau_S$, allowed since $10\le p$. Define
$$
 c_S(z)=\sum_{i\in S\cap N(z)}\frac{\tau_i}{\max(u_i,u_z)},\qquad
 E_v=\{z\in L_0:c_S(z)<a v\},\quad 0<v<1.
$$
Combine an actual maximum stable set in $E_v$ with the packet, discarding the cheaper endpoint on every conflict. The expected bill at a fixed $z$ in this set before deduplication is
$$
 \sum_{i\in S\cap N(z)}\frac{b_H\tau_i}{a u_i}\min(u_i,u_z)
 = b_H u_z c_S(z)/a.
$$
Thus $1\ge\alpha(E_v)+b_H-b_H v\alpha(E_v)$ and $1-\alpha(E_v)\ge b_H(1-v)$. By (3), $\mu(E_v)\le\min(1,t/(b_H(1-v)))$, also valid for empty $E_v$. Integrating over the thresholds gives
$$
 \sum_{z\in L_0}m_z\min(1,c_S(z))
 \ge a\left[\mu(L_0)-\frac{t}{b_H}(1+\log(b_H/t))\right]
 \ge0.90a.                                                       \tag{12}
$$
In the last step $(1+\log 64)/64<0.081$. The cost of any target cut plus crossing edges dominates the left side, while $1-a$ is already paid on the source side. For $a\le0.1$ that source cost suffices. Max-flow min-cut proves (11), also for real capacities by approximation from below. This proves near-full target coverage with the original $\mu$ ceiling, even for income tending to zero in the specified range.

### Simultaneous targets by summing the active-row comparisons

Here is a stronger device for a fixed number $k_0$ of sources. Put $L=\log p$ in this section and $v_0=1/(10L)$, $r_0=1/(100L)^2$. If disjoint classes $E_1,\ldots,E_{k_0}$ have $\alpha(E_i)\le1-b_H(1-v_0)$ and their complement has mass $r'$, then
$$
 (1-r')[-\log(1-b_H(1-v_0))]
   \le t[(1-r')\log k_0+H_{\rm bin}(r')].                       \tag{12a}
$$
In fact for each nonempty part $T$ of the partition, **including the complement**, the exact comparison gives
$$
 \mu(T)[-\log P(T)]\le t\mu(T)\log(1/\mu(T))
                    +\xi(\mu(T)-\pi(T))-\eta\mu(T).
$$
If the only nonempty part is the whole support, use the same formula without the last term. Sum, cancel the entire row contribution since $\pi(V)=\mu(V)=1$, and bound the partition entropy at fixed $r'$. On the full optimizer one can even replace $-\log P(T)$ on the left by the conditional mean of $-\log(d_i e_i)$ using (6). In particular when $k_0\le3$ and
$$
 b_H\ge b_{\rm crit}:=1-3^{-t}+t/\log p,                         \tag{12b}
$$
we must have $r'>r_0$. Indeed monotonicity and $1-3^{-t}\le t\log3$ give $b_H(1-v_0)\ge1-3^{-t}+t/(2L)$ for large $p$. Thus the left price per unit mass is at least $t\log3+t/(2L)$. But $H_{\rm bin}(r')\le3\sqrt{r'}$ and $H_{\rm bin}(r')/(1-r')<1/(2L)$ for $r'\le r_0$.

For $1\le k_0\le3$ let $\tau_j\le p^{H-1}\mu$ be source probabilities, all outside a common $L_0$ with $\mu(L_0^c)\le r_0/2$. They need not be mutually disjoint. Under (12b) there is **one** $W\subseteq L_0$ of mass at least $r_0/2$ and real positive edge laws satisfying
$$
 (\gamma_j)_1\le\tau_j,\qquad
 (\gamma_j)_2(z)=(v_0/2)m_z{\bf1}_{W}(z),\qquad
 \gamma_j(i,z)\le\tau_j(i)m_z/\max(u_i,u_z).                    \tag{12c}
$$
To prove it, start with empty $W$ and subtract the mass already assigned from each source probability. Write $\lambda_j$ for this remaining measure and $\tau'_j$ for its normalization. Its total before normalization is at least $1-v_0/2>1/2$. For each unused $z\in L_0$ compute
$$
 c_j(z)=\sum_{i\in N(z)}\tau'_j(i)/\max(u_i,u_z).
$$
If every $c_j(z)\ge v_0$ at the same $z$, assign to $z$ in arm $j$ the amounts
$$
 \frac{v_0 m_z}{2c_j(z)}
 \frac{\tau'_j(i){\bf1}_{iz\in E(G)}}{\max(u_i,u_z)} .
$$
They are bounded by $\lambda_j(i)m_z/\max(u_i,u_z)$, hence by the edge caps and by the unspent amounts since $u_z\ge m_z$ by matching. Add $z$ to $W$. At termination, partition all unused targets by the first failing $j$. For each resulting class use the conflict argument preceding (12) with the final $\tau'_j\le2p^{H-1}\mu$, $a=1$ and threshold $v_0$. This gives the rank bound in (12a). The complement is $W\cup L_0^c$, so $\mu(W)>r_0/2$. This greedy construction is finite, and the agreements on target masses are exact. No simultaneous saturation of separately optimized flows has been assumed.

### Two thin wings

Assume $R(B_2)\ge1/8$. The planting formula gives
$$
 R(a,b)\le p^{\beta+2h}\mu_A(a)\mu_B(b)\mu(Q_{ab}).               \tag{13}
$$
Thus pairs with $\mu(Q_{ab})<p^{-q_0}$ cost at most $p^{-6}$. Call the remaining pairs of $B_2$ good. On a set of $Y_0$ of probability at least $1/32$, the conditional product prior gives good pairs probability at least $1/16$, by averaging. Work at each such planting.

Rows with good fraction at least $1/32$ have mass at least $1/32$. Some column $b_0$ has good neighbors among those rows of mass at least $1/1024$ by integrating over columns. Take this set of rows as $A_0$, fix one of them $a_0$, and let $B_0'$ be the good columns of $a_0$. Write $\tau_A,\tau_B$ for the restricted normalized priors. Their product costs at most $32768$ against the original conditional product. Put $U=D\cap N(b_0)$ and $U_i=D\cap N(i)$. Comparison via the two good pairs gives
$$
 p^{-q_0}\le\mu(U)\le1/p,\qquad
 \mu(U_i\triangle U)\le4p^{-d}\quad(i\in A_0\cup B_0').           \tag{14}
$$
All cross pairs are supported at this $Y_0$, regardless of whether they are good.

Use (12c) simultaneously from $\tau_A,\tau_B,\mu_U$ to $L_0=D\setminus U$. The source density bounds are at most $1024p^{D_*+h},1024p^{D_*+h},p^{q_0}$ respectively. The excluded mass is at most $p^{-c}+1/p<r_0/2$. Write the three edge sublaws as $\gamma_A(a,z),\gamma_B(b,w),\gamma_+(y,x)$ and the target marginals as $\sigma_i$. They all have target marginal $(v_0/2)\mu$ restricted to the same $W$, with $w_0=\mu(W)\ge r_0/2$.

Count the following physical records, before sign filtering, with $x,z,w\in W$:
$$
 \gamma_+(y,x)\ \gamma_A(a,z)\ \gamma_B(b,w)\
             {\bf1}_{xz\in E(G)}{\bf1}_{xw\in E(G)} .             \tag{15}
$$
The variable $y$ ranges over $U$. It can differ from the planted $Y_0$. This is an explicit new measure. Summing its terms gives at least
$$
 \frac{v_0^3}{8}\sum_{x\in W}m_x\mu(N(x)\cap W)^2
 \ \ge\ \frac{v_0^3}{8w_0}
          \left[e^{-1}p^{-1}(w_0/2)^{2+\lambda}\right]^2.        \tag{16}
$$
Indeed in every remaining part of mass at least $w_0/2$ the conditional degree floor from §2 forces an open row of mass at least $e^{-1}p^{-1}(w_0/2)^{1+\lambda}$ in original units, since atoms are smaller. Remove such labels until removed mass reaches $w_0/2$. Count each edge at its first deletion, then use Cauchy. The two edges in (15) have **the same** $x$. There is no inference from the marginal success probabilities of two independent returns.

Now $az,bw,xy,xz,xw$ are present. Discard $bz,aw,ax,bx$ when present, for loss at most $16p^{-d}$ by (14). For example drop both indicators in (15), use $\sigma_A\le\mu$ outside $U$ against each fixed $b$, and integrate the two remaining sublaws. The same argument with $\sigma_+$ works for $x$. Discard missing $ay$ or $by$ for loss at most $8p^{-d}/\mu(U)\le8p^{-6}$ by the source cap on $y$. Since $\lambda\le1$ eventually, (16) is at least $v_0^3 w_0^5/(512 e^2p^2)$. This leaves at least $p^{-2}(\log p)^{-14}$ eventually. The final words at $x,y,z,w$ are $00,11,10,01$ respectively, so even the potential diagonal $z=w$ has disappeared. All labels are physical, the markers are distinct and outside $D$, and no mutual donor signs were requested.

For fixed $a,b,x$, summing the surviving $z$ factor is bounded by $\tau_A(a)\min(1,n(x,P_{ab}))$ from the source and edge caps in (12c). The $w$ factor satisfies the corresponding bound. The $y$ factor is at most
$$
 m_x\min(1,n(x,Q_{ab})/\mu(U))
 \le p^{q_0}m_x\min(1,n(x,Q_{ab})).
$$
Thus (15) implies $\mathbb E_{\tau_A\otimes\tau_B}J\ge p^{-q_0-2}(\log p)^{-14}$. Undo the restriction at a cost at most $32768$, and integrate over the good plantings at cost at most $32$. This proves the claimed $p^{-q_0-3}$ bound eventually. In particular no point mass of a chosen planting is used as a lower bound.

### Other widths

On $B_0$ outside the exception of (13) use a packet of income $b_H$ with prior $\mu_F$ for each wing $F$. For the eligible set $E$ on which $n(x,F)<\epsilon$, conflict deletion from a maximum stable witness gives
$$
 1\ge \alpha(E)(1-b_H\epsilon/\mu(F))+b_H.
$$
Partition the union of the three exceptional sets by the first failing wing. Since $\epsilon/\mu(F)\le p^{d-H}<v_0$, each part satisfies the rank premise of (12a). Thus at (12b) the complement has mass greater than $r_0$. Subtract at most $p^{-c}+2/p<r_0/2$ for the ineligible vertices. Hence $J\ge r_0\epsilon^3/2$. This proves the first alternative since either $B_0$ or $B_2$ has probability at least $1/8$.

For the second alternative it remains to handle $R(B_1)>3/4$. Choose an orientation of the two banks so $P_{ab}$ is thin, $R_{ab}$ is broad and $\mu(Q_{ab})\ge p^{-q_0}$ on probability at least $1/4$. On this event disintegrate by $b$ and discard slices of unnormalized mass less than $p^{-4}\mu_B(b)$, at cost at most $p^{-4}$. The normalized row prior $\tau$ on each remaining slice is dominated by $p^{\beta+2h+D_*+4}\mu$ by (13). Here $b_H\ge64t$ eventually. Apply (11) to $L_0=D\setminus N(b)$. The assigned $z$ are in $P_{ab}$. The set $W$ where the target marginal is at least $\mu/2$ has mass at least $0.8$. Count $\gamma(a,z)m_x$ with $x,z\in W$ and $xz$ an edge. The scan in (16) gives total at least $e^{-1}p^{-1}(0.4)^{2+\lambda}/2$.

Remove $ax$ edges for cost at most $p^{-d}$ since $x\in L_0$. For each of the two broad wings the exceptional set in the previous paragraph has mass less than $p^{-H}$, because otherwise $\alpha(E)\ge Kp^{-Hs}\ge b_H$ and $2b_H-b_H p^{d-H}>1$ eventually. Remove both exceptions for cost at most $2p^{-H}$ by the source cap. Finally if $n(x,P_{ab})<\epsilon$, the contributing $\gamma$ row costs at most $\tau_a\epsilon$ by the edge cap. Thus mass at least $p^{-3/2}$ remains at every selected slice, dominated on $a,x$ by $\tau_a m_x$. This proves $\mathbb E_R J\ge p^{-(3H+3)}$ after multiplying by $\epsilon^3$ and integrating. The use of $b_H>1/2$ in this last step is substantive.

### Kernel and width audit

For each wing take the signed subkernel at $x,y$ with mass
$$
 {\bf1}_{x\in X_{ab},\,y\in N(x)\cap F}
 \frac{m_x m_y}{u_y\max(1,n(x,F))}.
$$
Its successful apex submarginal is $m_x\min(1,n(x,F))$ on eligible labels. Their pointwise minimum dominates the product in $J$ with one $m_x$. Use exactly that product mass there and the three conditional donor laws. For each omitted donor its factor integrates to at most one. A retained donor costs at most $K^{-1}\nu_1$ and the apex costs $\mu$ or integrates to one. The joint marker law has density at most $p^{\beta+2h+2D_*}$ against $\mu\otimes\mu$ by (13). This proves (10) since $K^{-3}\le p^3$ eventually. The signs follow from the four words and the three required edges. These are quantitative bounds for an explicit choice of kernels, with no assertion about every preselected triple.

Write $J_0=3H+3$, $A_*= \beta+2h+2D_*+3$. For example viability in decreasing atom order holds at exponent $B>J_0+A_*+8$. Here usable means some cutoff $r\le M$ captures mass at least $r^{Bs}$ on labels of atom at most $r$. To verify, partition records by decreasing atom order with deterministic ties. From the last role backwards remove prefixes whose surviving next fiber is unusable. At a prefix of $j$ labels with smallest atom $a$ (use $M$ for the empty prefix), a failing fiber costs at most $B a^{(B-1)s}/(B-1)$ in $\nu_1$, by integrating its cutoff bound against $r^{-s}$. The earlier labels cost at most $a^{-js}$ against their original product law. Sum (10) over such prefixes using $a\le M$. At most $6!\,6p^{A_*}B M^{(B-6)s}/(B-1)=o(p^{-J_0})$ is lost. A surviving order has mass at least $p^{-J_0}/(2\cdot6!)$ and each admitted next choice extends. This is the ordered conclusion of [Round 28](astra-round28-narrow-role-width.md), without a claim of flat conditional width after arbitrary pinning.

## 5. A further necessary condition in the one-thin case

There is a quantitative obstruction to concentrating the exceptions of §4 on the neighbors of the assigned donors. Write
$$
 \mathcal T=\sum_z m_z\sum_{x,x'\in N(z)}m_xm_{x'}{\bf1}_{xx'\in E(G)},
 \qquad B=-\log(1-b_H(1-p^{d-H})).
$$
The sum counts ordered triangles with their original masses.

**Theorem 4.** If $b_H\ge64t$ but $\mathbb E_R J<p^{-(3H+3)}$, then for all sufficiently late members
$$
 \mathcal T\ \ge\ 10^{-12}\ p^{-3-\lambda}\exp(B/\xi).           \tag{17}
$$
In fact a mass at least $10^{-3}$ of actual labels $z$ has the following property. There is a planted pair, an assigned private edge at $z$, and a set $S_z\subseteq N(z)\cap X_{ab}$ of mass at least $10^{-3}/p$ cold to the same broad wing throughout that set. On **every** $T\subseteq S_z$ of mass $w\ge10^{-4}/p$, the original maximum open row mass in $T$ is at least
$$
 \frac{w^{1+\lambda}}{ep}
 \exp\left[\frac{\eta+B-\log(1-v_z)+D_T}{\xi}+
                  \frac{\pi(T)}{w}\right],\qquad
 D_T=\mathbb E_{\mu_T}\log\frac{(1-b_H(1-p^{d-H}))(1-v_z)}
                                       {d_i e_i}\ge0 .          \tag{18}
$$
Here $d_i,e_i$ are computed in $T$ as in (6). In particular $D_T$ includes the cost of failure of extension **at each label**, even when both maximum ranks on $T$ are attained somewhere else. Either a row of this size exists or the explicit variable-weight test (6) fails at this very $T$.

**Proof.** By the first part of Theorem 3, $R(B_1)>3/4$. Use the orientation and the retained slices of the one-thin argument in §4. The retained slices have mass at least $1/5$. Some one slice has $\mathbb E_\tau J\le5p^{-(3H+3)}$. Use the same $\gamma(a,z)m_x$ count there. The pre-filter mass is at least $0.4^3/(2ep)>0.011/p$ for $\lambda\le1$. Delete the $ax$ edges and the weak private contacts at cost $p^{-d}+\epsilon$. Among the remaining rows, the mass on which both broad contacts pass is at most $\epsilon^{-3}\mathbb E_\tau J\le5p^{-3}$ by the source cap. Thus one of the two failed broad tests accounts for at least $0.004/p$.

For this fixed choice of broad wing let $E_a$ be the set of eligible labels in $W$ failing its test $n(x,F)\ge\epsilon$ at the fixed $b$. We obtain
$$
 \sum_{a,z}\gamma(a,z)\mu(N(z)\cap E_a)\ge0.004/p .
$$
Each summand's neighborhood factor is at most $1/p$, and the total $\gamma$ mass is at most one. Hence pairs for which this factor is at least $10^{-3}/p$ have mass at least $0.003$. Their projection onto $z$ has this much original measure by (11). Choose one actual such $a$ per projected $z$ and take $S_z=N(z)\cap E_a$. No marginal estimate is asserted for the chosen $a$ after this choice.

For every indicated $T$, the packet conflict calculation of §4 gives $\alpha(T)\le1-b_H(1-p^{d-H})$. Appending the actual $z$ gives $\omega(T)\le1-v_z$. This proves $D_T\ge0$. Put the two rooted prices into (6) at $\mu_T$. Since $p\mathbb E_{\mu_T}\theta=\pi(T)/w$, rearrangement yields (18) for $w y_T$. The atom cap excludes the atom branch even at the weakened right side $w^{1+\lambda}/(ep)$, so an actual sparse-sign open row achieves at least the displayed value.

Scan inside each $S_z$ until removed mass reaches $\mu(S_z)/2$. The ordered internal edge mass is at least
$$
 e^{B/\xi}(ep)^{-1}(\mu(S_z)/2)^{2+\lambda}.
$$
Multiply by $m_z$ and sum on the projected $z$. Since $10^{-3}(0.0005)^{5/2}/e>10^{-12}$, the stated constant works once $\lambda\le1/2$. This proves the claim.

The gain can be large. For example when $s\le\xi^3$ and $b_H\ge64t$, one has $\lambda\log p\le\xi\log(1/(64t))=o(1)$ and $B/\xi\ge64-o(1)$. Nevertheless $\mathcal T\le p^{-2}$ from degree alone. That upper bound allows (17) in part of the specified range. A large triangle count need not provide the missing simultaneous contacts at the original markers.


### An exact budget for overlapping failure sets

The partition calculation can also use nondeterministic assignments, retaining both rooted ranks. Let a label $X\sim\mu$ be given a finite code $C$ by any conditional law on the actual graph. For every used $j$ write $w_j=\Pr(C=j)$, $\rho_j=\mathcal L(X\mid C=j)$, $T_j=\operatorname{supp}\rho_j$ and compute $d_i^{(j)},e_i^{(j)}$ as in (6) on $T_j$. Put $h_j=\max_i\Pr(C=j\mid X=i)$. Then
$$
\begin{aligned}
 \mathbb E\log\frac1{d_X^{(C)}e_X^{(C)}}
 +\eta\Pr(T_C\ne V)
 &\le s I(X;C)+\xi\sum_j w_j\log(p y_{T_j}(\rho_j))\\
 &\le t\sum_j w_j\log(h_j/w_j)
 \le t\log\sum_j h_j .                                        \tag{19}
\end{aligned}
$$
Indeed use (6) on proper supports and the same inequality without the $-\eta$ in $B_T$ on the full support by global optimality. The conditional divergences average to the mutual information. The active-row terms sum to zero. Since $\rho_j\le(h_j/w_j)\mu$, both the atom and the sparse open row bounds scale by that factor. Apply Jensen in the last step. No rank from a union of different supports is used.

In particular if every label of a set of mass $1-\delta$ belongs to failure sets of total prior at least $r>0$ under a common probability on their indices, assign an index from that probability conditioned on membership. Give the other labels a separate symbol. Suppose each failure set has stable rank at most $1-b$ by an actual conflict test. Then
$$
 (1-\delta)[-\log(1-b)]
 \le t\left[(1-\delta)\log(1/r)+H_{\rm bin}(\delta)\right].       \tag{20}
$$
For the ordinary symbols $\sum h_j\le1/r$, so apply Jensen there with normalized weights $w_j/(1-\delta)$, and bound the extra symbol by $h_j\le1$. The endpoints follow by omission of empty categories. In contrast to summing individual payments, (20) has no factor counting how many marker histories produced these sets. To make it decisive for $b\ll t$ and tiny $\delta$ requires coverage very close to one in this test, or a stronger left side from (19). Failure of a triple does not imply failure of most single arms.

## 6. Boundary of the result

Theorem 1 separates (2) from the full requirement (1). Theorems 2 and 4 retain the ability to change each weight, including at a very small stock. Theorem 3 gives an actual common apex law in the stated regimes. Unconditionally, the estimate $b_H=p^{-o(1)}$ need not imply (12b). The construction shows why the latter issue cannot be settled with (2) alone. Even in the intermediate range, (18) is a necessary density increment, with no universal contradiction proved here. Strict overlap under all original hypotheses, extensions to arbitrary overlapping words and a general Erdős–Hajnal exponent remain open.
