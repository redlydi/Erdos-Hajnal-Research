# Round 35 · Full weight optimization and the three physical wings

**PARTIAL.** We give an exact dual for a common change of prices on overlapping restrictions, a two-source consequence of a failed construction, and a way to handle arbitrary trace complexity on the stabilized hereditary class. In that class the three-wing problem has a polynomial solution whenever the income at an explicit fixed, graph-dependent exponent is at least $2t$. With $b_H\ge64t$, any remaining failure is confined to $\xi\log p\sim\log\log p$ and forces two large relative subsets of small stable rank, each with high internal degrees in both signs at every fixed power scale. There is also a finite full optimizer with actual overlapping triangle tests of zero additional price. The asymptotic low-income case, part of the one-thin case and the general composition remain open.

[Audit and finite certificates](../notes/astra-round35-independent-audit.md) · [Handoff](../notes/astra-round35-handoff.md)

## 1. Quantifiers and original graph

The starting point is [Round 34 §§1–2,5–7](astra-round34-strict-overlap-final-attempt.md), [Round 33 §§1,3–5](astra-round33-strict-overlap-closure.md) and [the entropy optimizer §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md). All logarithms are natural. Work in one sparse sign of a finite simple graph on $V$. Write $m_i=\mu(i)>0$ for the original probability, $M=\max m_i$, $\mu_T$ for its conditional probability on $T$, and
$$
 \alpha(T)=\max_{I\subseteq T\ \mathrm{stable}}u(I),\qquad
 \omega(T)=\max_{C\subseteq T\ \mathrm{clique}}v(C).
$$
The original positive weights have $\alpha(V)=\omega(V)=1$. For a probability $\rho$ on $T$, $y_T(\rho)$ is the larger of the largest atom and the smaller of the two maximum open row masses in the two signs on $T$. A feasible pair $a',b'$ on $T$ has stable and clique budgets one, respectively. Define
$$
 {\cal L}(T,\rho;a',b')=sH(\rho)+\mathbb E_\rho\log(a'b')-\xi\log y_T(\rho).
$$
The optimum on $V$ is $\eta={\cal L}(V,\mu;u,v)>0$. Every nonempty proper induced support has score at most zero for **all** priors and feasible prices. These are the minimum-order comparisons in the given proper hereditary class. Write $1/p=y_V(\mu)$, with $\mu(N(i))\le1/p$. Except in the finite tests assume
$$
 p\to\infty,\quad s,\xi>0,\quad s,\xi,\lambda=s/\xi\to0,\quad
 t=s+\xi,\qquad K=e^{-\xi}p^{-\xi},\qquad M\le p^{-(1-o(1))/s}.
$$
The finite-age recurrence used in §4 is stated separately. No recurrence is required in §§2–3 or §6.

At the fixed prior the two log optima give laws of actual saturated witnesses with $u_i\Pr(i\in I)=m_i=v_i\Pr(i\in C)$. Indeed the gradient of each log sum belongs to the cone of tight constraint normals. Dotting with the maximizing vector makes the coefficients sum to one. In particular $m_i\le u_i,v_i$. In the fixed sparse branch choose a mixture $\theta$ of the active atom and open rows, so that $\mathbb E_\mu\theta=1/p$ and
$$
 s\log(1/m_i)+\log(u_i v_i)=\eta-\xi\log p+\xi(p\theta_i-1).
 \tag{1}
$$
Separation of the active score gradients on the probability tangent space gives the mixture, since otherwise one direction improves every active branch. The constant follows by averaging. A tie between sparse signs allows this test in either branch. Thus $u_i v_i\ge K m_i^s$. Write $\pi_i=p m_i\theta_i$.

On a proper $T$, let
$$
 B_T(\rho)=sD(\rho\Vert\mu)+\xi\log(p y_T(\rho))+\xi(1-p\mathbb E_\rho\theta)-\eta.
$$
Write $A_T(f)=\max_I\sum_{i\in I}u_i e^{f_i}$ and $C_T(g)=\max_C\sum_{i\in C}v_i e^{g_i}$ on $T$. Substitution of (1) gives the equivalence
$$
 \mathbb E_\rho(f+g)-\log A_T(f)-\log C_T(g)\le B_T(\rho)
 \quad\text{for all finite } f,g.
 \tag{2}
$$
The two divisions give feasible weights on the same induced support. Conversely one can take the logs of the ratios of any positive feasible weights to the old weights. For $T=V$ omit $-\eta$ in $B$. In particular for $w=\mu(T)>0$, with $y_T=y_T(\mu_T)$,
$$
 \alpha(T)\omega(T)\ge e^{-\xi} w^s(p y_T)^{-\xi}\ge K w^s,\qquad
 y_T\ge (ep)^{-1}w^\lambda .
 \tag{3}
$$
The first bound uses $f=g=0$ and drops favorable terms. The second uses both budgets. For any fixed power lower bound on $w$, atoms are too small to supply this last bound, so **each** sign has an open row of at least the indicated conditional mass.

### Planting and successful mass

Take disjoint marker banks $A,B$ of masses at least $p^{-D_*}$ outside $D$, where $\mu(V\setminus D)\le p^{-c}$ with fixed $c>0$. On $D'\subseteq D$ of mass at least $p^{-\beta}$ each label sees fractions at least $p^{-h}$ of both bank priors. Draw $Y_0$ by $\mu_{D'}$, then $a,b$ independently given $Y_0$ from those two positive fibers. Their pair law $R$ satisfies
$$
 R(a,b)\le p^{\beta+2h}\mu_A(a)\mu_B(b)\mu(Q_{ab}).
 \tag{4}
$$
Indeed the two hit denominators cost at most $p^{2h}$ and the planted label belongs to the common cell. The actual words $11,10,01,00$ inside $D$ are $Q_{ab},P_{ab},R_{ab},X_{ab}$ in that order. Use exactly
$$
 n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y,\qquad
 J(a,b)=\sum_{x\in X_{ab}}m_x\prod_{F\in\{Q_{ab},P_{ab},R_{ab}\}}\min(1,n(x,F)).
 \tag{5}
$$
In asymptotic statements a polynomial lower bound means a fixed inverse power of $p$. The positive target is $\mathbb E_R J\ge p^{-J_0}$ for some fixed $J_0$. An explicit sublaw below gives the same lower bound on the optimized common mass in the Round 34 interface. Three prescribed marker-blind kernels may have a different capacity. The bits between donors are free here. Keep the actual marker sign.

Use the original width exponents
$$
 q_0=\beta+2h+6,\quad d=q_0+6,\quad C=D_*+\beta+2h+4,\quad
 H=20+\max(20,d,C+8),\qquad b_L=(1-s)Kp^{-Ls}.
$$
Thin means mass below $p^{-d}$ for a private wing. The letter $L$ in $b_L$ denotes a fixed width exponent.

## 2. Simultaneous changes on overlapping restrictions

For each label in $T$, let $d_i(T),e_i(T)$ be the largest original weights of a stable set and a clique in $T$ containing it. The two rooted price vectors $u_i/d_i(T),v_i/e_i(T)$ are feasible since every denominator on a given witness dominates that witness's weight. Put
$$
 L_T=\mathbb E_{\mu_T}[-\log(d_i(T)e_i(T))],\quad
 G_T=\max_{f,g}\big[\mathbb E_{\mu_T}(f+g)-\log A_T(f)-\log C_T(g)\big],
 \quad \Delta_T=G_T-L_T.
$$
In particular $G_T\ge L_T\ge-\log(\alpha(T)\omega(T))\ge0$. The finite-dimensional maxima exist by compactness of the normalized weight polytopes and positivity of the prior.

**Theorem 1 (one price on many physical restrictions).** Take any finite family of nonempty sets $T_j$, positive probabilities $\rho_j$ there, and positive mixing weights $w_j$ summing to one. They may overlap or repeat. Let $\bar\rho=\sum w_j\rho_j$ and extend vectors by zero outside their supports. For each sign $r$ use feasible positive baseline weights $a_{ji}^r$ on $T_j$. A witness $I$ in that sign means a stable set or a clique as appropriate. Define
$$
 {\cal P}_j^r=\operatorname{conv}\{(a_{ji}^r{\bf1}_{i\in I})_i:I\text{ an actual witness in }T_j\},\quad
 H_j^r(f)=\log\max_{r'\in{\cal P}_j^r}\langle r',e^f\rangle .
$$
For each sign the exact extra value of a common multiplicative change is
$$
 \begin{split}
 \Gamma_r(w)&=\max_f\left[\bar\rho\cdot f-\sum_jw_j H_j^r(f)\right]\\
 &=\min_{\substack{\sigma_j\ {\rm probabilities\ on}\ T_j,\ \sum w_j\sigma_j=\bar\rho\\r_j\in{\cal P}_j^r}}
       \sum_j w_j D(\sigma_j\Vert r_j).
 \end{split} \tag{6}
$$
Here $D(\sigma\Vert r)=\sum_i\sigma_i\log(\sigma_i/r_i)$ for a subprobability $r$, with the usual infinite cost at positive mass over zero. In particular
$$
 \Gamma_r(w)\ \ge\ \tfrac12\operatorname{dist}_1^2
       \left(\bar\rho,\sum_j w_j{\cal P}_j^r\right).
 \tag{7}
$$
It vanishes exactly when $\bar\rho$ belongs to that weighted Minkowski sum, necessarily using saturated witnesses in every contributing restriction. The two gains add. Using the old $u,v$ gives a single joint change of the original weights. Using the rooted baselines and $\rho_j=\mu_{T_j}$ gives a common change *after* the specified rooted normalizations, with
$$
 \Gamma_s(w)+\Gamma_c(w)\le \sum_jw_j\Delta_{T_j}.
 \tag{8}
$$
Subscripts $s,c$ on $\Gamma$ refer to stable sets and cliques.

**Proof.** The log-sum inequality gives $H_j^r(f)\ge\sigma_j\cdot f-D(\sigma_j\Vert r_j)$, proving one inequality in (6). A maximizer exists. Ignore unused coordinates and connect labels that occur together in some $T_j$. Shift $f$ by a constant per connected component to have component maximum zero. Since singletons are witnesses,
$$
 H_j^r(f)-\rho_j\cdot f\ge\log\min_{i\in T_j}a_{ji}^r+
 \min_{i\in T_j}\rho_j(i)\,(\max_{T_j}f-\min_{T_j}f).
$$
An unbounded sequence in this gauge has an unbounded local range along a subsequence and hence cannot be maximizing. At a maximizer, $\bar\rho$ is a weighted sum of convex combinations of gradients of maximizing log-sums. Otherwise a separating direction strictly improves the objective. All active witnesses for $j$ have the same denominator. Taking $r_j$ to be the corresponding convex combination yields
$\sigma_{ji}=r_{ji}e^{f_i-H_j^r(f)}$ with the required barycenter and equality in log-sum.

For (7), complete $r_j$ by a cemetery coordinate and give $\sigma_j$ zero there. Group the coordinates where the difference is positive versus the others. The resulting binary divergence is at least twice the squared difference of the first masses by the second derivative $1/[x(1-x)]\ge4$. Hence divergence dominates half the squared original $\ell^1$ distance. Average and use convexity. Membership gives zero by setting $\sigma_j=r_j$ since their mean mass is one. Finally individual optimization includes every common choice, proving (8). $\square$

A concrete separation test uses one signed vector $h$ with $\|h\|_\infty\le1$. A positive value of
$\bar\rho\cdot h-\sum_j w_j\max_I\sum_{i\in I}a_{ji}^r h_i$
gives a lower bound equal to half its square in (7). Each maximum uses one real witness, even if $h$ is a sum of many overlapping indicators. If the combined gain plus the average baseline log ratio exceeds $\sum w_j B_{T_j}(\rho_j)$ on proper supports, at least one actual comparison (2) fails strictly. This last check is essential. Positive gain alone need not suffice.

### A consequence of the full second variation

Use the inner product in $L^2(\mu)$. Let $L_0$ be the space of $z$ with $\mathbb E_\mu z=0$ and $\sum m_i z_i r_i=0$ for every active row $r$ of the sparse branch. Let $k,l$ be one-sided feasible linear directions in $u,v$ with $A_i=k_i/u_i,\ B_i=l_i/v_i$ and $\mathbb E_\mu A=\mathbb E_\mu B=0$. Then
$$
 \|\operatorname{proj}_{L_0}(A+B)\|_2^2\le s(\|A\|_2^2+\|B\|_2^2).
 \tag{9}
$$
Indeed for a prior direction $h$ of sum zero the branch has right slope $a=\max_{r\ {\rm active}}r\cdot h$ in $y$. Its score derivative is $\xi p(\theta\cdot h-a)+\mathbb E_\mu(A+B)$, and its second derivative is
$$
 -s\sum h_i^2/m_i+2\sum h_i(A_i+B_i)-\mathbb E_\mu(A^2+B^2)+\xi p^2 a^2 .
$$
These are the derivatives on a short right interval with all original rank constraints enforced. Take $h_i=m_i z_i$, $z\in L_0$, so the first derivative and $a$ vanish. Maximize the second derivative over $z$ to get (9). In particular when $s<1$, the dimension of either two-sided price tangent space is at most the rank of the active rows on the mean-zero space. A nonzero tangent orthogonal to them would violate (9) with the other direction zero. Two-sided directions are centered by the matched law. The test can be vacuous when the active rows span the tangent space. The finite comparisons (2) and (6) still apply.

## 3. What a failed common target costs on the sources themselves

The following argument dispenses with a uniform lower bound on packet incomes over all remainders. It produces actual large pieces of at least two of the **original** sources on failure. In this section $L$ is any fixed exponent, $k\ge2$ fixed, and $\tau_j\le p^{L-1}\mu$ are probabilities supported off a common target $D_0$ with $\mu(D_0^c)\le p^{-c}+2/p$. The sources may overlap. Set
$$
 \gamma=\min(c/2,1/32),\quad v_*=p^{-1/8},\quad l_*=v_*/2,\quad
 R_*=p^{1/16},\quad e_*=p^{-1/32}.
$$

**Theorem 2.** Either there exist $W\subseteq D_0$ of mass at least $p^{-\gamma}$ and actual positive edge measures $\gamma_j$ satisfying
$$
 (\gamma_j)_1\le\tau_j,\qquad
 (\gamma_j)_2(x)=l_* m_x{\bf1}_W(x),\qquad
 \gamma_j(i,x)\le \tau_j(i)m_x/\max(u_i,u_x),
 \tag{10}
$$
or there is a partition of the remaining targets into failed classes $E_j$ with complementary mass $z\le 2p^{-\gamma}$. Ignore empty classes. For each used index there is a genuine subset $S_j$ of its source with
$$
 \tau_j(S_j)\ge1-l_*-e_*,\quad \mu(S_j)\ge p^{-L},\qquad
 (1-e_*)\alpha(S_j)\le 1-e^{-G_{E_j}}+e_*^2 .
 \tag{11}
$$
The *same* classes satisfy
$$
 \sum_{j:E_j\ne\varnothing}\exp(-G_{E_j}/t)\ \ge\
 \exp[-H_{\rm bin}(z)/(1-z)].
 \tag{12}
$$
Thus in the failure case every used $G_{E_j}\ge (1-o(1))b_L$. Ordering these costs increasingly, at least two occur and
$$
 G_{(1)}\le t(\log k+o(1)),\qquad
 G_{(2)}\le t\log\frac{8k}{\min(1,b_L/t)} .
 \tag{13}
$$
In particular (10) holds if $b_L\ge2t$ for $k\le3$, or more generally if $\liminf b_L/t>\log k$. For arbitrary incomes the true ranks in (11) and the two full price optima in (12) can be used directly.

**Proof.** Maintain unused supplies $\lambda_j\le\tau_j$ and normalize each to $\sigma_j$ before a step. Initially $\lambda_j=\tau_j$. At an unused $x\in D_0$ put
$$
 d_j(x)=\sum_{i\in N(x)}\frac{\sigma_j(i)}{\max(u_i,u_x)}.
$$
If every $d_j(x)\ge v_*$, assign $l_*m_x\sigma_j(i)/[d_j(x)\max(u_i,u_x)]$ on each relevant edge in arm $j$, subtract the amounts and permanently reserve $x$. Each unnormalized supply has mass at least $1-l_*$. Thus the multiplier before $m_x/\max(u_i,u_x)$ on that supply is at most $1/[2(1-l_*)]\le1$. Also $m_x\le u_x$. This proves all caps and preserves nonnegativity. Stop at exhaustion of usable targets. If the reserved set is too small, assign every unused target to a failing arm under the **final** normalized supplies, obtaining the asserted partition and $z$.

For each used arm maximize expected stable weight $\kappa$ of a random actual stable set on the residual source, subject to weighted inclusion at most $R_*\sigma_j(i)$ at each label. This finite program has exact dual
$$
 \kappa=\min_{0\le f_i\le1}\left[\max_{I\ {\rm stable}}\sum_{i\in I}u_i f_i+
                                    R_*\mathbb E_{\sigma_j}(1-f)\right].
 \tag{14}
$$
Indeed the primal has one variable per stable set, total probability one including the empty set, and the indicated coordinate ceilings. Giving those ceilings nonnegative multipliers $h_i$ leaves the maximum of $\sum_{i\in I}u_i(1-h_i)$ plus $R_*\mathbb E_{\sigma_j}h$. Coordinates $h_i>1$ can be cut to one by downward closure, giving (14) by finite linear programming duality. Equivalently separate the downward closed stable incidence polytope from the capped vectors of total weight greater than the optimum.

At the minimizing $f$, use $S_j=\{f\ge1-e_*\}$ within the residual support. Since $\kappa\le1$, $\sigma_j(S_j^c)\le1/(R_* e_*)=e_*$. This gives the two mass bounds and $(1-e_*)\alpha(S_j)\le\kappa$. Independently combine the primal packet with **one** original maximum stable set in $E_j$, deleting the cheaper endpoint on every actual conflict. At a fixed endpoint $x$ of the latter set, the expected deletion bill before deduplication is bounded by
$$
 R_*\sum_{i\in N(x)}\sigma_j(i)\min(u_i,u_x)/u_i
 =R_*u_x d_j(x)<e_*^2 u_x .
$$
The sets occupy disjoint domains. The surviving union is stable, so $1\ge\kappa+(1-e_*^2)\alpha(E_j)$. Since $\alpha(E_j)\ge e^{-G_{E_j}}$, this proves (11).

Now use the **joint** maximum in (2) separately on each part of the target partition and on its entire complement, with conditional original probabilities. A part of mass $w$ has $p y_T\le1/w$ by the sparse row and atom bounds. Thus
$$
 wG_T\le tw\log(1/w)+\xi(w-\pi(T))-\eta w
$$
on proper parts. If the only part is $V$, omit the last term. Sum before dropping the nonnegative complementary gain. The active terms cancel. With $q_j=\mu(E_j)/(1-z)$ this gives
$\sum q_jG_{E_j}-tH(q)\le tH_{\rm bin}(z)/(1-z)$.
Log-sum proves (12). A strict reverse forces a strictly profitable change on at least one proper part, using the true normalized maximizers there. The single-part case $E_j=V$ is impossible since a source is disjoint from $D_0$.

By (3) and (11), $G_{E_j}\ge(1-e_*)Kp^{-Ls}-e_*^2\ge(1-o(1))b_L$. The right side of (12) is $1-O(p^{-\gamma}\log p)$, proving the first estimate in (13). Even the largest summand misses one by at least $\min(1,b_L/t)/4$ eventually, by $1-e^{-x}\ge\min(1,x)/2$ for $x\ge0$. This dominates the error since $b_L=p^{-o(1)}$. The remaining summands must therefore total at least $\min(1,b_L/t)/8$, proving the second estimate. $\square$

**Simultaneous price certificate.** The entropy inequality before (12) retains the full gains. More explicitly, on the nonempty parts including the remainder take the masses as weights in (6). The necessary inequality for the rooted baselines is
$$
 \sum_T \mu(T)L_T+\Gamma_s+\Gamma_c+
 \eta\sum_{T\ne V}\mu(T)\le tH((\mu(T))_T).
 \tag{15}
$$
For a partition the common change can implement every local price by pasting them. For a family of overlapping partitions one can average (15) with any probability on partitions, using (6) on the combined list of sets and the averaged entropy on the right. The common-price constraint now has content. With original baselines use the same test with the $L_T$ term removed and recompute both $\Gamma$'s. This is a quantitative obstruction using actual witness convex hulls on the physical restrictions. It avoids independent charges for individual failure indicators that overlap inside a restriction.

**Income from local rows.** For every nonempty $U\subseteq S_j$, (3) and (11) force
$$
 y_U\ge\frac{\mu(U)^\lambda}{ep}
 \left(\frac{1-e_*}{1-e^{-G_{E_j}}+e_*^2}\right)^{1/\xi}.
 \tag{16}
$$
Keeping $1/\omega(U)$ in the stable lower bound (3) improves (16) by $\omega(U)^{-1/\xi}$. Equivalently an observed upper bound on the conditional row maximum and on the clique rank gives an individual lower bound on the required cost. There is no assumption of uniform density across all subsets of a bank. In particular failure for three broad cells forces one nearly entire source to have stable rank at most $(\log3+o(1))t$, since failure itself implies $t\ge p^{-o(1)}$. The second source has the more precise bound (11),(13), which may be weak far below threshold.

## 4. Forcing approximate marker signs without a bound on VC dimension

Here is the specific hereditary input. Fix a forbidden graph $H_0$ in the working orientation and $v\in V(H_0)$, and put $F=H_0-v$ of order $r\ge1$. Suppose the $F$-free members of the hereditary class under consideration have a homogeneous set of size at least $c_0 n^{\delta_0}$, $c_0,\delta_0>0$. This is available in the stabilized finite-age setup of [Dot-2 §3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md) when the horizon includes a forbidden graph and its induced subgraphs. Indeed among subclasses obtained by adding finitely many forbidden types up to that order and still failing EH choose a minimal list of present types. For a smallest absent $H_0$, every vertex deletion is present and forbidding that deletion must give EH. Complement the class and types together when necessary. This choice is made **before** choosing the minimum-order optimizer. No new class is imposed on an already selected arbitrary owner. The next argument also works directly with just the copy lower bound below.

Fix an integer $a_0>\max(5,5/\delta_0)$ and $P_0=a_0 r+2$. Under any prior $\nu\le p^B\mu$ for any fixed $B$, an ordered tuple of $r$ independent $\nu$ draws induces the specified labeling of $F$ with probability at least $p^{-P_0}$, eventually uniformly in that prior.

**Proof of the copy bound.** Take $m=\lfloor p^{a_0}\rfloor$ independent samples. Repetitions cost at most $m^2p^B M=o(1)$. In each sign encode a stable subset of the sample as follows. In the remaining actual graph, while its mass exceeds $p^{-B-3a_0}$, test a maximum open-degree vertex under conditional original mass, breaking ties deterministically. If it is in the subset record its sample position and delete its closed neighborhood. Otherwise delete just the tested vertex. The remaining members of the subset survive. By (3) and the atom bound, each recorded deletion removes at least a $p^{-1-o(1)}$ fraction of the current mass. There are fewer than $p^2$ recorded positions eventually. The final set is determined by the recorded labels alone, by replaying the rule using membership in that list. Its $\nu$-mass is at most $p^{-3a_0}$. For a fixed list of sample positions expose those values first. The probability that at least $\lceil p^3\rceil$ other draws belong to that final set is at most $(m p^{-3a_0})^{\lceil p^3\rceil}$. Summing over at most $(m+1)^{\lceil p^2\rceil+1}$ lists and both signs gives $o(1)$. Thus the sample has both homogeneous numbers below $2p^3$ with high probability. If it omitted $F$, the stated EH lower bound would exceed this. A union bound over the ordered placements gives the assertion. This argument uses the two **original** conditional degree bounds. $\square$

**Theorem 3 (one-sided extraction with the other sign preserved for reuse).** Let $U$ be disjoint from the support of a probability $\tau\le p^B\mu$ on markers. Each marker realizes one specified bit $\sigma\in\{0,1\}$ on at least $p^{-d}$ original mass in $U$. For any fixed $e\ge1$ put
$$
 M_0=d+P_0+6,\qquad
 B_0=dr+P_0+5,\qquad
 B(e)=B_0+r e+1 .
$$
There exist a class $S$ of $\tau$-mass at least $p^{-M_0}$ and $Y\subseteq U$ of mass at least $p^{-B(e)}$ on which **each** marker in $S$ has wrong fraction at most $p^{-e}$. The marker loss is independent of the requested precision. The other bit can subsequently be treated on this same class when it has its own per-marker supply in $U$.

**Proof.** Write $U_i$ for the $\sigma$-part of the trace of $i$ in $U$. Draw $y$ with the original law (the marker class is empty outside $U$) and form $A_y=\{i:y\in U_i\}$. The probability that $\tau(A_y)\ge p^{-d}/2$ is at least $p^{-d}/2$. Reorder the labels of $F$ so that the first $h_0$ have bit $\sigma$ to $v$ in $H_0$ and the remaining ones have the opposite bit. Under $\tau^r$ the expected mass of tuples entirely in $A_y$ whose first $h_0$ traces have intersection of mass below $p^{-B_0}$ is at most $p^{-B_0}$. Indeed all $r$ traces have to contain $y$. For $h_0=0$ take the initial intersection to be $U$.

Write $a_y=\tau(A_y)$. On $a_y\ge p^{-d}/2$, the integral of $a_y$ is at least $p^{-d}/2$. By Jensen or Hölder the integral of $a_y^r$ there is at least $(p^{-d}/2)^r$. Hence there is a $y$ in this range with bad probability under $\tau_{A_y}^r$ at most $2^r p^{dr-B_0}$. Fix this choice.

Suppose no asserted $S,Y$ exist. Draw the ordered tuple from $\tau_{A_y}^r$. After intersecting the first $h_0$ positive-in-the-chosen-bit requirements, retain the current set of donors. At each subsequent label intersect it with the opposite bit. Provided the previous steps retained at least $p^{-e}$ of the current mass at each opposite test and the initial width passed, the current mass is at least $p^{-B_0-re}$. The set of markers that retain less than $p^{-e}$ there has $\tau$-mass less than $p^{-M_0}$, since otherwise these markers and the current set are the desired rectangle. Its conditional probability at this next independent draw is at most $2p^{d-M_0}$. The total probability of any failure is bounded by
$$
 2^r p^{dr-B_0}+2r p^{d-M_0}<p^{-P_0}.
$$
But the conditional prior is bounded by $2p^{B+d}\mu$ and so the ordered tuple induces $F$ with probability at least $p^{-P_0}$. Some induced $F$ passes all the tests. A remaining donor realizes exactly the bits of $v$ and lies outside the marker bank, giving an induced $H_0$. This proves the theorem. $\square$

Apply this twice with $e=6$, first for 1, then for 0 restricted to the first marker class. If each marker has both widths at least $p^{-d}$, the final class has probability at least $p^{-2M_0}$. Each of its markers makes error at most $p^{-6}$ **on each** of two stocks $Y_+,Y_-$ of mass at least $p^{-B(6)}$. If they overlap, their intersection has mass at most $p^{-6}(\mu(Y_+)+\mu(Y_-))$, by using one final marker. Remove the intersection from the larger stock only. The resulting disjoint $F_+,F_-$ have masses at least $p^{-B(6)}/2$ and combined error at most $3p^{-6}$ per marker. No prediction of the whole trace was used.

The same proof by induction works for a fixed list of required bits of **one variable marker** on separately specified domains with the corresponding per-marker lower widths, losing $p^{-M_0}$ in class probability at each step. Domains already disjoint stay disjoint. Opposite signs on a common domain can be separated as above. The product case with several variable markers is proved separately in §8.

## 5. A joint law and the residual parameter range

**Theorem 4.** Under §1 and the copy hypothesis of §4 take
$$
 L=\max(H,C+2M_0+2,B(6)+3),\qquad J_0=3L+2M_0+10.
$$
For all sufficiently late members with $b_L\ge2t$,
$$
                         \mathbb E_R J\ge p^{-J_0}.              \tag{17}
$$
Neither private wing needs a supplied width. In the zero-thin and two-thin arguments $L=H$ suffices for the source costs and no copy hypothesis is used. More generally on members with $b_H\ge64t$ and $\mathbb E_R J<p^{-J_0}$, the following statements hold under the same copy hypothesis.

* One orientation of the one-thin event has retained slices of total event mass at least $1/5$. On all but $o(1)$ total event mass of those slices, there are two different sources among the selected marker class and the two disjoint literal trace stocks with trims as in (11). Each trim has mass at least $p^{-L}$ and satisfies
$$
 \alpha(S_j)\le O_L(t(1+s\log p)).
 \tag{18}
$$
One of them has $\alpha(S_j)\le(\log 3+o(1))t$. On every subset of either trim of mass $\ge p^{-A}$ for fixed $A$, both signs have a conditional open row of mass at least $p^{-o(1)}$. This is a lower bound for maxima on **all** such subsets.
* Along any infinite sequence of such failures,
$$
 b_L<2t,\qquad
 (L-H)s\log p>\log32,\qquad
 \xi\log p\sim\log(1/t)\sim\log\log p .
 \tag{19}
$$
When $L=H$ failure in this range is impossible. In particular for $s\log p=o(1)$ the entire $b_H\ge64t$ case is covered, as is part of the range below $64t$. The additional window in (19) is not excluded by the original parameter assumptions.

**Proof.** By (4) the mass of pairs with $\mu(Q_{ab})<p^{-q_0}$ is at most $p^{-6}$. Call other pairs good. We use repeatedly that for $W$ of mass $w\ge p^{-\gamma}$,
$$
 \sum_{x\in W}m_x\mu(N(x)\cap W)\ge (w/2)^{2+\lambda}/(\exp(1)p).
 \tag{20}
$$
Remove a maximum conditional open row in the sparse sign until at least $w/2$ mass has been removed. At each step (3) and the tiny atoms give an original row of mass at least $(w/2)^{1+\lambda}/(ep)$. Each edge at first deletion is counted only once, which suffices for (20).

**No thin private cell.** For any good pair of this kind take the three conditional original wing probabilities and target $X_{ab}$. Theorem 2 at $H$ gives (10) if $b_H\ge2t$. At each $x\in W$, $n(x,F)\ge l_*\mu(F)$ by the edge and target caps. Hence $J\ge p^{-\gamma}l_*^3p^{-3d}\ge p^{-3d-1}$. This suffices if this event has probability at least $1/9$.

**Two thin private cells.** Suppose good pairs of this kind have probability at least $1/9$. A set of plantings of probability at least $1/32$ has conditional good two-thin probability at least $1/16$, by averaging. At each such $Y_0$ the two marker laws form a product. Rows of selected column fraction at least $1/32$ have probability at least $1/32$. Some column $b_0$ has probability at least $1/1024$ of selected rows among these, measured under the original conditional row prior. Let $A_0$ be those rows and $B_0'$ the selected columns of any fixed $a_0\in A_0$. Under the restricted product the density cost is at most $32768$. Put $U=N(b_0)\cap D$. Then
$$
 \mu(U)\ge p^{-q_0},\qquad \mu((N(i)\cap D)\triangle U)\le4p^{-d}
                     \quad(i\in A_0\cup B_0').
$$
For each row compare with $b_0$. For a column compare through $a_0$. The cross pairs remain in the planted support even if their two-thin bit changed.

Apply Theorem 2 at $H$ to the two restricted marker priors and $\mu_U$, with target $D\setminus U$. The priors have densities at most $1024p^{D_*+h},1024p^{D_*+h},p^{q_0}$ respectively. If (10) holds write the three measures as $\gamma_A(a,z),\gamma_B(b,z'),\gamma_U(y,x)$. Take their product at this fixed planting and require $xz,xz'$ to be edges. All three target labels are in $W$. Its mass is
$$
 l_*^3\sum_{x\in W}m_x\mu(N(x)\cap W)^2
 \ge \frac{l_*^3}{w \exp(2)p^2}(w/2)^{4+2\lambda}>2p^{-3}
$$
eventually by (20), Cauchy and $\gamma\le1/32$, $\lambda\le1$. Drop $bz,az',ax,bx$ when present for cost at most $16p^{-d}$. For example discard both return indicators, use the $z$-marginal on $D\setminus U$ against each fixed $b$, and integrate the remaining factors. Drop missing $ay,by$ for cost at most $8p^{-d}/\mu(U)\le8p^{-6}$ by the $y$ cap. At least $p^{-3}$ remains. For fixed $a,b,x$ the surviving sum over $z$ is at most the restricted $a$ prior times $\min(1,n(x,P_{ab}))$, by the first and edge caps. The other private sum has the analogous bound. The common sum is bounded by $m_x\min(1,n(x,Q_{ab}))/\mu(U)$. Thus under the restricted product the mean $J$ is at least $p^{-3-q_0}$. Restore the two constant costs above. If $b_H\ge2t$ all these constructions succeed. This also establishes the zero- and two-thin step independently of trace extraction.

**Exactly one thin private cell.** Otherwise the good one-thin pairs have probability greater than $3/4$ eventually. Exchange the banks if necessary so that $P_{ab}$ is thin on the more frequent orientation. Disintegrate this selected event by $b$ and discard slices of unnormalized probability below $p^{-4}\mu_B(b)$. The discarded probability is at most $p^{-4}$. The remaining total event mass exceeds $1/5$. Let $\tau$ be the conditional marker law on a retained slice. By (4), $\tau\le p^C\mu$. In $U=D\cap N(b)$, every such $a$ has positive and negative widths at least $p^{-q_0}$ and $p^{-d}$ respectively. Theorem 3 gives a class $S$ of conditional probability at least $p^{-2M_0}$ and disjoint $F_+,F_-\subseteq U$ with the two per-marker errors just proved.

Apply Theorem 2 at $L$ to $\tau_S,\mu_{F_+},\mu_{F_-}$ and $D_0=D\setminus N(b)$. Their densities are at most $p^{L-1}$. For (10) write the corresponding measures as $\gamma_A,\gamma_+,\gamma_-$. For $z,x\in W$ use the actual record mass
$$
 \gamma_A(a,z){\bf1}_{zx\in E(G)}m_x
 \frac{\gamma_+(y_+,x)}{m_x}\frac{\gamma_-(y_-,x)}{m_x}.
 \tag{21}
$$
Its total is at least $l_*^3(w/2)^{2+\lambda}/(\exp(1)p)>2p^{-2}$ by (20). The edges $az,zx,xy_+,xy_-$ are present, $bz,bx$ absent and $by_+,by_-$ present. Remove $ax$ at cost at most $p^{-d}$, since $x$ is outside $N(b)$ and the source marginal at $a$ is capped. Remove missing $ay_+$ and present $ay_-$ at total cost at most $3p^{-6}$. To check the latter, drop $zx$, sum the other conditional arm at cost at most one, then use the two original source caps. A single $x$ now has neighbors with the three required words. Distinctness follows from their words and the disjoint marker banks.

For each $a,x$, the surviving sum over $z$ is at most $\tau_S(a)\min(1,n(x,P_{ab}))$. The two conditional sums are at most $\min(1,n(x,Q_{ab}))/\mu(F_+)$ and $\min(1,n(x,R_{ab}))/\mu(F_-)$. Consequently
$$
 \mathbb E_{\tau_S}J(a,b)\ge p^{-2}\mu(F_+)\mu(F_-)\ge p^{-2L}.
$$
Undo the class restriction with its actual probability. Every successful slice contributes at least $p^{-2L-2M_0}$ times its original event mass. This proves (17) and shows that under the small integral hypothesis the total event mass of successful retained slices is at most $p^{-J_0+2L+2M_0}$.

**What failure forces.** When $b_H\ge64t$, the first two cases would already suffice. On the failing retained slices (11)–(13) apply. Since $b_L=b_H\exp[-(L-H)s\log p]$, the second price is at most
$t[\log24+(L-H)s\log p]$. Both claims for stable ranks follow. Moreover $b_L<2t$ and the middle inequality of (19) follows by division. Put $D_p=\log p$. The two bounds on the incomes give
$$
 (\xi+Hs)D_p\le\log(1/t)+O(1),\qquad
 (\xi+Ls)D_p\ge\log(1/t)-O(1).
$$
Since $s/\xi\to0$, $\xi D_p\sim\log(1/t)$. Writing $t=(1+\lambda)\xi$ gives $\log(1/t)=\log D_p-\log(\xi D_p)-\log(1+\lambda)\sim\log D_p$. This proves (19). Finally for $\mu(U')\ge p^{-A}$ inside either trim, (3) gives
$$
 \log(1/y_{U'})\le 1+D_p+A\lambda D_p+
 \xi^{-1}\log\big(O_L(t(1+sD_p))\big)=o(D_p)
$$
as an upper bound, since $sD_p=o(\log(1/t))$ and $\xi D_p\sim\log(1/t)$. Atoms cannot furnish this maximum. This gives the two-sign assertion. $\square$

**Extra consequence in the residual window.** For every fixed graph $F'$ whose omission in the class has an EH exponent, either trim in (18), and any conditional probability there of polynomial density against $\mu$, the ordered induced $F'$ probability is at least $p^{-o(1)}$. Indeed for any fixed $\varepsilon>0$ take $\lfloor p^\varepsilon\rfloor$ samples and repeat the encoding of §4 inside that trim. Stop at original mass $p^{-B-3\varepsilon}$ for a prior bounded by $p^B\mu$. The two-sign row lower bounds just proved make the list size $p^{o(1)}$ for each fixed $\varepsilon,B$. For omission exponent $\delta'>0$ taken at most one, the union bound against $\lceil p^{\varepsilon\delta'/2}\rceil$ further draws in the residual set tends to zero, since each draw costs at most $p^{-3\varepsilon}$ and the recorded list is shorter than $p^{\varepsilon\delta'/4}$ eventually. Thus an induced copy occurs with high probability on the sample. Let $\varepsilon$ be arbitrarily small in the bound from counting placements. In particular if a marker trim and a trace-stock trim are both among the two sources, fixed such copies can be chosen in them with all cross bits equal to the prescribed trace bit. Draw the two tuples independently from the trimmed priors. Their joint success has probability $p^{-o(1)}$, while any wrong cross bit costs $O(p^{-6})$ by the pointwise trace bound and the retained prior masses. This conclusion requires the stated two types of trim. Two donor trims alone have no prescribed mutual bit.

The result replaces a trace packing assumption by an induced-copy argument on its stated hereditary domain. It does not bound VC dimension. In particular, changing $H$ to the larger fixed $L$ at no income cost would lose the entire remaining case (19).

## 6. Full prices across a whole triangle scan

Here we keep every step of the scan, including those after the first deletion. We first specify enough physical input to use this result independently of §4. Assume $b_H\ge64t$ and $\mathbb E_R J<p^{-J_0}$ with $J_0\ge 3H+3$. By the zero- and two-thin arguments there is a retained oriented slice as in §5 with $\mathbb E_\tau J\le5p^{-J_0}$. There is an actual edge sublaw $\gamma_A(a,z)$ from this $\tau$ to $D\setminus N(b)$ of mass at least $0.9$, with marginals at most $\tau,\mu$ and edge cap $\tau(a)m_z/\max(u_a,u_z)$.

Here is a verification of [Round 33 (11)](astra-round33-strict-overlap-closure.md) for this use. A cut with source set of $\tau$-mass $a'>0.1$ has normalized source law $\sigma\le p^H\mu$. There is a stable packet with exact weighted inclusion $b_H\sigma$. Indeed (3) gives $\alpha(S)\ge Kp^{-Hs}\sigma(S)^s$. For nonnegative prices with decreasing $\sigma$-quantile $f^*(q)$ the best priced weight dominates $Kp^{-Hs}\sup_q q^s f^*(q)$. Integrate $q^{-s}$ and separate in the downward closed convex hull. For $0<v<1$ the targets with $\sum_{i\sim z}\sigma_i/\max(u_i,u_z)<v$ have stable deficit at least $b_H(1-v)$ by the cheaper-endpoint argument. A nonempty proper set $E$ has
$$
 \mu(E)(1-\alpha(E))\le \mu(E)G_E\le s\mu(E^c)+\xi\pi(E^c)\le t
$$
by the part estimate in §3 and $w\log(1/w)\le1-w$. Thus the fraction of these deficient targets is at most $\min(1,t/(b_H(1-v)))$. Integrating over $v$ gives lost mass at most $(1+\log64)/64$, in addition to the excluded $o(1)$ mass. The minimum of the target and incident cut capacities, summed over targets, is at least $0.9 a'$ because $\min(1,a' d)\ge a'\min(1,d)$. Adding $1-a'$ covers the cut. For $a'\le0.1$ that term suffices. Finite max-flow min-cut proves the sublaw.

Let $W$ have received load at least $m_z/2$, so $\mu(W)\ge0.8$. On $z,x\in W$ count $\gamma_A(a,z)m_x{\bf1}_{zx\in E(G)}$. By (20) the total exceeds $0.011/p$. Drop $ax$ at cost $p^{-d}$ and $n(x,P_{ab})<p^{-H}$ at cost $p^{-H}$ by the edge cap. Both broad tests can pass at level $p^{-H}$ on mass at most $5p^{-3}$, by the source cap and (5). A fixed broad test therefore fails on mass at least $0.004/p$. Project the $(a,z)$ with at least $10^{-3}/p$ such $x$ mass. Each neighborhood has mass at most $1/p$, so their projected set $Z'$ of donors has original mass at least $10^{-3}$. For each such $z$ choose one qualifying $a$ and let $S_z$ consist of its offending $x$ in $W$. No diffuse law is claimed after this choice. Every $T\subseteq S_z$ has $\omega(T)\le1-v_z$ by appending $z$ and $\alpha(T)\le1-b_H(1-p^{d-H})$ by using the indicated broad wing packet. In fact the deletion probability at a given member of a maximum stable set is at most $b_H p^{-H}/\mu(\text{wing})$. Thus $L_T\ge -\log[(1-v_z)(1-b_H(1-p^{d-H}))]$.

Write $\mathcal T=\sum_z m_z\sum_{x,x'\in N(z)}m_xm_{x'}{\bf1}_{xx'\in E(G)}$. Run the maximum sparse open-row scan in each $S_z$ down to half of its initial mass. For step $j$ write $z_j$ for the center, $i_j$ for the deleted label, $T_j$ for the set just before deletion and $w'_j=\mu(T_j)$. Use
$$
 b_j'=m_{z_j}m_{i_j}(w'_j)^{1+\lambda}
  \exp\left[(\eta+L_{T_j})/\xi+\pi(T_j)/w'_j\right],\quad
 Z=\sum_j b_j',\quad w_j=b_j'/Z .
$$

**Theorem 5.** With the rooted baselines in (6) and $\rho_j=\mu_{T_j}$,
$$
 \frac{ep\,\mathcal T}{2Z}
 \ \ge\ \sum_j w_j e^{\Delta_{T_j}/\xi}
 \ \ge\ \exp\left(\sup_\nu
 \left\{\frac{\Gamma_s(\nu)+\Gamma_c(\nu)}{\xi}-D(\nu\Vert w)\right\}\right).
 \tag{22}
$$
The supremum is over probabilities on the actual scan, omitting zero weights. In particular with $\nu=w$ the exponent is at least the sum of the two squared distances in (7) divided by $2\xi$. One can also use a single change of the **original** prices throughout by replacing $L_{T_j}$ by zero in $b_j'$ and $\Delta_{T_j}$ by $G_{T_j}$ and recomputing $Z,w,\Gamma$ with the original baselines.

**Proof.** From (2) at the conditional prior the original open row mass in $T_j$ is at least
$$
 \frac{(w'_j)^{1+\lambda}}{ep}
 \exp\left[(\eta+G_{T_j})/\xi+\pi(T_j)/w'_j\right].
$$
Indeed $w'_j\ge0.0005/p$, so the atom bound excludes the atom branch even without the exponential. Each undirected edge charged at first deletion occurs in two orders in $\mathcal T$ at that center. Reuse at another center counts another ordered triple. Multiplying by $2m_{z_j}m_{i_j}$ and adding proves the first inequality. Apply log-sum at $\nu$, then (8), for the second. The calculation with the old baselines is identical. $\square$

Since $\mathcal T\le p^{-2}$, a right side above $e/(2pZ)$ in (22) would force a violation of the full price condition on at least one proper support. A common optimizing price gives a sufficient test by the same scan with its actual local scores in place of the local optima. Formula (22) keeps the joint price without an infimum over substocks. It does not force the inequality to be strict enough. The finite example below has two intersecting triangle neighborhoods with zero extra price even separately.

## 7. A finite optimizer with incompatible pairwise successes

**Theorem 6.** On $\mathbb Z/13$ join differences in $\{1,3,4,9,10,12\}$. With
$$
 s=6/7-1/10000,\quad \xi=1/10000,\quad
 m_i=1/13,\quad u_i=v_i=1/3,\quad p=13/6
$$
this is a full minimum-order positive optimizer in its induced hereditary class. With $a=0,b=1$ the following two actual choices are possible. Use singleton banks and $D$ equal to the union of the four listed cells, with $D'=Q$.

| Experiment | $Q$ | $P$ | $R$ | $X$ | Contacts in order $Q,P,R$ at $6,7,8$ |
|---|---|---|---|---|---|
| Pairwise contacts | $\{10\}$ | $\{9,12\}$ | $\{11\}$ | $\{6,7,8\}$ | $110,\ 101,\ 011$ |
| Overlapping cold sets | $\{4,10\}$ | $\{12\}$ | $\{2\}$ | $\{6,7,8\}$ | $101,\ 100,\ 110$ |

In the first experiment every two arms can be joined on a true eligible vertex, with both marker nonedges, yet $J=0$. In the second the cold sets for $P,R$ are $\{6,7\},\{7,8\}$, respectively. They are the actual neighborhoods in $X$ of $10,4$, respectively, and each spans an edge. On all their nonempty subrestrictions $\Delta_T=0$. Thus no common change after rooted normalization has positive extra value there. The centers are common donors in this example. The example tests the inference from overlap of triangle restrictions and full optimality alone, without the asymptotic or private-center assumptions of §6.

**Proof.** The listed bits follow by subtraction. Each two-label restriction just described is an edge. Its stable optimum is one on each vertex and its clique optimum at the conditional uniform law is $1/2$ on each vertex. Both are exactly the rooted vectors. A singleton has both prices one. Full optimality and the proper-support checks are proved in [the finite certificate](../notes/astra-round35-independent-audit.md#2-exact-thirteen-vertex-certificate). For example $D_*=\beta=4$, $h=0,c=1/2$ satisfy the finite bank and mass tests. The orders, $s/\xi$ and $p$ lie outside the limiting problem. $\square$

## 8. Several variable markers and several thin cells

A useful improvement over iterating §4 on individual variables is to expose the next marker of an induced copy only in the coordinate that currently blocks the desired rectangle. A preliminary repeated sampling step makes this work simultaneously for different words even when the favorable marker tuples do not contain a large product.

**Theorem 7 (simultaneous signed rectangles).** Use the copy bound of §4 with exponent $P_0$. Let there be $m$ fixed disjoint variable marker banks with product prior $\rho=\bigotimes_i\rho_i$, where $\rho_i\le p^{B_*}\mu$. Let $k$ fixed donor domains $U_j$ lie outside those banks. Specify bits $\epsilon_{ij}$ for each marker and each domain. They may disagree between columns. For a tuple $a$ let
$$
 V_j(a)=\{y\in U_j:{\bf1}_{a_i y\in E(G)}=\epsilon_{ij}\text{ for every }i\}.
$$
Assume $\rho\{\min_j\mu(V_j(a))\ge p^{-d'}\}\ge p^{-d'}$, $d'\ge1$ fixed. For any fixed $e\ge1$ there is a product of marker classes, of polynomial original product probability, and there are polynomial-mass $Y_j\subseteq U_j$ such that **every** retained marker in coordinate $i$ has wrong fraction $\le p^{-e}$ on $Y_j$ for every $j$.

One explicit choice is
$$
 D_1=(k+1)d',\quad D_2=D_1+2,\quad P_1=D_2+mP_0+6,\quad
 B_1=rD_2+mP_0+5,\quad n=\lceil mkP_1+3\rceil .
$$
The product probability is at least $p^{-nD_1-mkP_1-1}$, and the donor widths are at least $p^{-B_1-mre}$. Here $n$ counts auxiliary samples.

**Proof, simultaneous preparation.** Sample $n$ independent original labels for each domain, with all samples independent. Retain all tuples that realize every sampled column with its required bits, also requiring membership in the indicated domains. For fixed sampled labels the surviving tuples form a product or are empty. Their expected mass is
$\mathbb E_\rho\prod_j\mu(V_j(a))^n\ge p^{-nD_1}$.
The expected surviving mass of tuples with even one original width below $p^{-D_2}$ is at most $p^{-nD_2}$. There is an outcome with surviving mass at least $p^{-nD_1}/2$ and relative bad mass at most $4p^{-2n}$. Indeed the outcomes above this mass threshold contribute at least half the lower bound on expected mass, so average the bad ratio with that mass as weight. Condition on this product. Even after $k$ further product restrictions each costing a factor at most $p^{mP_1}$, the conditional bad probability is still at most $4p^{-2n+mkP_1}=o(1)$. Thus for the next column the mean current width is at least $p^{-D_2}/2$. Repeated sampling here decouples the cost of the initial restriction from the exponent required for subsequent widths.

**Proof, one column.** Denote the current product by $\nu=\bigotimes\nu_i$, and abbreviate its column and domain by $\epsilon_i,U$. For $y\in U$ let $A_i(y)$ be the set of markers realizing bit $\epsilon_i$ there and let $a_y=\prod_i\nu_i(A_i(y))$. Put $a_y=0$ outside $U$. On $a_y\ge p^{-D_2}/4$ the integral of $a_y^r$ is at least $(p^{-D_2}/4)^r$. Draw $r$ independent tuples from $\nu$. For a panel whose intersection of all $r$ column stocks has mass below $p^{-B_1}$, the probability in $y\sim\mu$ of accepting the whole panel is at most $p^{-B_1}$. As in §4 choose a $y$ above the threshold so that under the product conditioned on the $A_i(y)$ this bad panel probability is at most $4^r p^{rD_2-B_1}$. Each conditional marker law still has polynomial density. Regard the panel as $m$ mutually independent lists of $r$ iid markers. With probability at least $p^{-mP_0}$ every list induces $F$ in its own prescribed labeling.

In list $i$ order $F$ by putting first the vertices whose bit to $v$ in $H_0$ equals $\epsilon_i$. Expose these initial prefixes in every list. The set $Y\subseteq U$ matching the prefixes has mass at least $p^{-B_1}$ except on the bad panel event, since the full intersection is contained in it. Thereafter, when an additional vertex in list $i$ is exposed, intersect $Y$ with the labels having bit $1-\epsilon_i$ to that vertex. Stop successfully for the rectangle if in every coordinate at least $p^{-P_1}$ of the current prior $\nu_i$ has wrong fraction at most $p^{-e}$ on $Y$. These sets define the next product restriction, of probability at least $p^{-mP_1}$ in total.

Otherwise choose the first deficient coordinate. If a list has already been completed and induces $F$, a nonempty $Y$ extends it to $H_0$. So on the event that all lists induce $F$, with no rectangle yet, advance a deficient list by one label. A step that fails to retain at least $p^{-e}$ of the current $Y$ has probability at most $4p^{D_2-P_1}$ at any specified vector of prefix lengths. Indeed $Y$ and the deficient coordinate are determined by those prefixes, and the next draw in that coordinate has the fixed conditional law on $A_i(y)$, which costs at most $4p^{D_2}$ against $\nu_i$. For this estimate do **not** condition on inducing $F$, on later labels or on passing the full intersection test. The opposite intersections commute, so each vector of prefix lengths specifies a unique tested set. The union bound for all failures is
$$
 4^r p^{rD_2-B_1}+(r+1)^m 4p^{D_2-P_1}<p^{-mP_0}.
$$
Hence some panel induces all copies and passes the width tests. After at most $mr$ steps, completion would give the forbidden graph. A rectangle must have been obtained at width at least $p^{-B_1-mre}$.

The total product loss across the columns is at most $p^{mkP_1}$. All earlier column guarantees hold pointwise on the later subclasses. This proves the simultaneous assertion. $\square$

**Theorem 8 (a multiple-thin application).** Keep the product planting above, allowing it conditional on a fixed earlier history. In addition to $k$ distinct broad nonzero words on $D$, take $l$ distinct further words having a single 1 at different variable markers. Let the broad domains encode any frozen guard bits, and require zero at all frozen guards on the $l$ singleton words and on the apex. These guards are fixed physical labels outside $D$ and there are a fixed number of them. Use a near-full $D$ as in §1. Suppose
$\mu(N(a_i)\cap D_0)\le p^{-e}$ for each variable marker in the prior support, where $D_0$ is $D$ minus all fixed guard neighborhoods and $e=10(k+l+m+1)$. For clarity this sufficient version imposes the bound on **every** variable marker, including one with no singleton request. The broad words here are full words on variable and frozen guards. Assume their widths satisfy Theorem 7 under the product law and all $k+l$ words are distinct. If a broad word is zero on all frozen guards, its domain may intersect $D_0$. Use the adjustment below. We require $k+l\ge2$.

Use the constants of Theorem 7 and set $L'=\max(H,B_*+nD_1+mkP_1+4,B_1+mre+4)$. Under $b_{L'}\ge (2+\log(k+l))t$ there is polynomial joint mass for all these words and the zero-word apex. The same holds upon integrating over a polynomial-probability event of conditional product plantings with uniform constants. No width is supplied for the singleton words.

**Proof.** Apply Theorem 7. Use as sources the $l$ restricted marker priors and the $k$ actual $\mu_{Y_j}$. Remove all $Y_j$ from $D_0$ for the common target. Each $Y_j$ has width at most $2/p$ because its word is nonzero and the indicated positive bit is either actual throughout or has relative error at most $p^{-e}$. Hence the additional exclusion is $O_{k,l,m}(1/p)$, harmless in Theorem 2, whose proof uses only the bound $z\le2p^{-\gamma}$ eventually. All source densities are at most $p^{L'-1}$, so (10) holds. The other marker variables retain their restricted priors independently.

For each singleton use its marker edge measure on $(a_i,z_i)$ and require $xz_i$ to be an edge. At the one $x\in W$ use mass $m_x$ and each broad measure divided by $m_x$, exactly as in (21). For $l\ge1$ the mass before filtering is
$$
 l_*^{k+l}\sum_{x\in W}m_x\mu(N(x)\cap W)^l
 \ \ge\ l_*^{k+l} w^{1-l}
 \left(\frac{(w/2)^{2+\lambda}}{\exp(1)p}\right)^l
 > 2p^{-e/2}
$$
eventually by Jensen and (20). At $l=0$ the sum factor is $w$. The frozen negative signs follow from the target and domains. Drop all return indicators for an upper bound on errors. For each wrong broad bit the product of the marker marginal bound and the corresponding donor source bound costs at most $p^{-e}$. For a forbidden $a_i z_j$ with $i$ different from the positive marker of $z_j$, the target marginal at $z_j$ and the restricted prior at $a_i$ give the same bound. The $a_i x$ costs are at most $p^{-e}$ each. All other integrated factors cost at most one. These bounds use independence of whole marker arms before filtering. The remaining mass is at least $p^{-e/2}$. The words enforce distinctness. Sum over each singleton donor using its first and edge caps, and over each broad donor using its target and edge caps. As in (21), the mean product integral under the original marker product is at least
$$
 p^{-nD_1-mkP_1-1-e/2}\prod_j\mu(Y_j).
$$
The formula is for one history. Integrate over the promised event if applicable. This proof never identifies independently sampled apices. $\square$

### Removing the per-marker restriction for arbitrary singleton requests

**Corollary 8.1.** Suppose a fixed list of $q\ge2$ distinct nonzero words on $m_0$ disjoint guard banks is requested, under a product prior with marginal densities at most $p^{B}$ against $\mu$. All roles are physical and the banks are outside the near-full $D$. Suppose that on product probability at least $p^{-D'}$, every requested word having **at least two** positive coordinates has actual width at least $p^{-D'}$ in $D$, with $D'\ge1$ fixed. There is no width hypothesis for any requested singleton word. Under the copy hypothesis of §4, there is a fixed $L''$ depending only on these constants and the copy parameters such that $b_{L''}\ge(2+\log q)t$ suffices for a polynomial joint law. A product conditional on an earlier planting works on any event of polynomial probability with uniform constants. The output uses all required guard bits and apex edges.

**Proof.** Set $e=10(q+m_0+1)$. Partition the good event by which requested singleton cells have width below $p^{-e}$. A part has probability at least $p^{-D'-1}$ eventually. All other words now have width at least $p^{-\max(D',e)}$. The $l$ markers whose singleton words are thin will be the variable ones. Disintegrate over the other markers, retaining fixed histories of total probability at least $p^{-D'-1}/2$ where the remaining good-event probability $a$ is at least $p^{-D'-1}/2$. Their labels give the frozen bits. When $l=0$ simply use (10) on the true word cells with target the zero cell of each good tuple.

Fix a retained history with $l>0$, denote its remaining event by $E$, and use the original conditional product. For each variable coordinate let $r_i(x)$ be the chance of $E$ when that label is fixed to $x$ and all other variable coordinates are freshly sampled. Outside a portion of $E$ of probability at most $a/2$, every $r_i(a_i)\ge a/(2l)$, by the union bound. Now sample, independently for each $i$, a reference tuple of **the other** coordinates. Keep a marker in coordinate $i$ if it forms an element of $E$ with that reference tuple. These tests give a product of classes. The expected original probability of $E$ retained in this product is at least
$$
                       (a/2)(a/(2l))^l .
$$
This follows by integrating the product of those conditional probabilities on the indicated portion of $E$. Fix reference tuples attaining the bound. On deleting from the common target the neighborhoods of every reference label and frozen guard, **each** retained variable label has positive mass at most $p^{-e}$ there. Indeed any remaining neighbor in $D$ realizes its thin singleton word against that coordinate's own reference tuple and the frozen guards. The references only restrict the target and the prospective singleton donors. They impose no additional bits on the broad words and are not new roles.

Each retained class has marginal probability at least $p^{-D_3}$, where $D_3=(D'+3)(m_0+2)$ suffices. In the restricted product the originally good tuples still have probability at least $p^{-D_3}$. Thus use Theorem 7 with $m=l$, $k=q-l$, $B_*=B+D_3$, $d'=\max(D_3,e)$ and the larger precision exponent $e$ just chosen. The domains for broad words are the literal cells of the frozen bits inside $D$. Theorem 8 applies since the extra target exclusion is at most $l(l-1)/p$. If $k=0$ omit the rectangle step and use (10) directly on the marker priors, then the $l$-edge count of Theorem 8. The initial classification event need not hold on every eventual cross tuple. All generated tuples are in the original product and all asserted signs are tested anew. Every restriction was paid for by a fixed power before averaging the histories. Taking the maximum of the $L'$ in Theorem 8 over the finitely many $l$ and $H+B+D_3+e+5$ gives a valid $L''$. $\square$

**Corollary 8.2 (a common donor and arbitrary singleton words).** For any fixed $m_0\ge2$ use the planting of §1 with $m_0$ disjoint banks, each hit fraction at least $p^{-h}$ on $D'$, and conditionally independent marker draws. Request the all-ones word and any nonempty collection of distinct singleton words. Under the copy hypothesis there is a fixed $L''$ such that $b_{L''}\ge(2+\log q)t$ gives the joint law without **any** input width bound for the requested words. In fact (4) generalizes with factor $p^{\beta+m_0 h}$ and the mass of the all-ones cell. This cell has width at least $p^{-\beta-m_0 h-3}$ except with probability $p^{-3}$. Thus on plantings of probability at least $1-2p^{-3}$, its conditional probability of passing that width test is at least $1/2$. Apply Corollary 8.1 there with $B=D_*+h$ and $D'_{\rm exp}=\beta+m_0 h+3$ for the width exponent, and integrate. The singleton words may simultaneously have arbitrarily small initial widths. The status of a thin nonsingleton word with further required zeros is different.

**Additional signs among the $l$ thin donors.** In this corollary any fixed set of prohibited edges among those $l$ actual donors can be imposed by requiring them all to be independent. More generally one can prescribe an induced graph $F'$ there if the class omitting $F'$ has an EH exponent as in §4. Increase $e$ by $4P'$ before classification, with $P'$ the copy exponent of §4 for $F'$ (only the copy bound is needed). For independent donors this exponent exists in all graphs. Indeed $\binom{a+b-2}{a-1}$ vertices force a stable $a$-set or clique $b$-set by splitting into the neighbors and nonneighbors of a vertex and inducting on $a+b$. This gives a polynomial clique in every graph omitting a fixed independent set.

To check the count, for $l\ge1$ put $d_x=\mu(N(x)\cap W)$, $D_w=(w/2)^{2+\lambda}/(\exp(1)p)$. The set of $x$ with $d_x\ge D_w/(2w)$ contributes at least $D_w/2$ to the first moment in (20). At each such $x$ the $l$ singleton donors in the pre-filter measure, after summing their marker coordinates, are iid under the original probability on $N(x)\cap W$, of polynomial density. Require the labeled induced copy there. Its pre-filter mass is at least
$$
 l_*^q p^{-P'} w^{1-l}(D_w/2)^l .
$$
Use Jensen on the restricted sum padded by zeros. The loss is still smaller by a power by the enlarged choice of $e$. All filtering upper bounds hold after dropping the copy requirement. For $l=1$ the extra condition is vacuous. This argument does not prescribe edges between a singleton donor and a broad donor, nor between two broad donors.

## 9. Projection and continuation audit

For (17) use mass $R(a,b)m_x\prod_F\min(1,n(x,F))$ on the eligible label $x$, and draw each donor there with conditional probability proportional to $m_y/u_y$ on its actual neighboring wing. Ignore zero factors. These are simultaneous arms under one $x$. Each arm is dominated at fixed markers by the signed subkernel
$$
 \frac{m_xm_y}{u_y\max(1,n(x,F))}.
$$
For any nonempty projection the mass at a fixed tuple of its labels is at most
$$
             p^{A_0}\prod_{i\in S}m_i^{1-s},\qquad
             A_0=\beta+2h+2D_*+3 .
$$
An omitted donor integrates with its factor to at most one. A retained one costs at most $K^{-1}m_y^{1-s}$ by (1). The apex uses one $m_x$, and (4) pays for markers before any summation over them. Thus the optimized physical common mass is positive with the asserted power. No independent product of three unconditional success probabilities enters.

For Theorem 8 and Corollary 8.1 the same calculation works for any fixed number $q$ of arms with a polynomially dominated marker law. If extra donor signs were imposed, retain the constructed sublaw. After summing the donors not in the projection, a retained singleton costs at most its marker prior times $m_z/u_z$ by (10), and a retained broad donor costs at most $m_y/[u_y\mu(Y_j)]$ in its conditional factor. An omitted donor costs at most one or its retained marker prior, as appropriate. These bounds depend only on the fixed power ceilings, so one can average the conditional histories. For omitted frozen markers one first bounds the full marker law by its given product ceiling. For a fixed pinned history no diffuse projection of the pins themselves is asserted.

With $b$ total positions and bound $p^A$ against products of $m^{1-s}$, suppose success mass is at least $p^{-J}$. Sort the positions by decreasing original atom with deterministic ties. In each order prune prefixes backwards when the surviving next fiber contains no cutoff $0<r\le M$ with at least $r^{Bs}$ mass of labels of atom at most $r$. If the previous smallest atom is $a$ (initially $M$), the failing fiber has $\sum m_i^{1-s}\le B a^{(B-1)s}/(B-1)$ by integrating its cutoff bound against $r^{-s}$. At a prefix of length $j$ the earlier density costs at most $a^{-js}$ against ordinary product probability. Summing yields total loss at most $b!\,b\,p^A B M^{(B-b)s}/(B-1)=o(p^{-J})$ for $B>A+J+b+2$. Some order retains mass at least $p^{-J}/(2b!)$ with each allowed choice extendible at this cutoff. This is the ordered conclusion of [Round 28 §§1–2](astra-round28-narrow-role-width.md). It does not give flat conditional widths after arbitrary pinning.

### Remaining mathematical obligations

1. Below the income threshold, exclude the actual source trims (11) together with the compatible witness distributions (6), or construct another common law. The least expensive failed part must have a nearly full source of stable rank $O(t)$. No universal contradiction to this conclusion is known here.
2. In (19), rule out the two small-rank sources with high two-sign rows, or obtain a joint law without using the lower income of the refined sources. The common triangle gain in (22) can be tested without replacing it by a neighborhood infimum. Its compulsory size is unknown.
3. For general systems, control thin words with several positive markers, arbitrary extra induced signs, changes of the marker law lacking the product or density interface, and subsequent pinning and rank payment. Theorem 7 concerns ordinary widths. It does not inflate atom-usable sets to those widths. No general strict-overlap theorem or general Erdős–Hajnal exponent follows.
