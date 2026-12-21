# Round 34 · Strict overlap and simultaneous changes of rank weights

**OBSTRUCTION. Universal strict overlap remains open.** We separate the proposed rooted comparison from full reoptimization, even with vanishing parameters and all three wings of polynomial mass. We also obtain a transport criterion with different prices for different wings, a one-thin-wing alternative in terms of actual marker traces, and a finite minimum-order example. The asymptotic separation fails full reoptimization. The finite example has full optimality but lies outside the asymptotic regime. Neither is a counterexample to the conjecture.

## 1. Owner, comparisons and target

Use [Dot-2 Round 23 §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md), [Round 31 §1](astra-round31-strict-overlap-closure.md), [Round 32 §1](astra-round32-strict-overlap-final.md), and [Round 33 §§1,3–5](astra-round33-strict-overlap-closure.md). All logs are natural. Work on one finite simple graph, in the chosen sparse sign. Write $m_i=\mu(i)>0$, $M=\max_i m_i$, $\alpha(T)=\max_{I\subseteq T\ \mathrm{stable}}u(I)$ and $\omega(T)=\max_{C\subseteq T\ \mathrm{clique}}v(C)$. These are original weights with both full ranks one. At fixed prior they optimize the two weighted log sums. In particular there are laws of actual saturated witnesses with $u_i\Pr(i\in I)=m_i=v_i\Pr(i\in C)$. This follows by representing the gradient of each log sum by saturated constraint normals and dotting with its weight vector.

For any probability $\rho$ on nonempty $T$, $y_T(\rho)$ is the larger of the largest atom and the smaller of the two maximum open degrees under $\rho$ on $T$. Feasible positive $a',b'$ have stable and clique budgets one, respectively, on that same $T$. Set
$$
\mathscr L(T,\rho;a',b')=sH(\rho)+\mathbb E_\rho\log(a'_i b'_i)-\xi\log y_T(\rho),
\quad y_V(\mu)=1/p,\quad\mathscr L(V,\mu;u,v)=\eta>0 .
$$
The true optimizer maximizes on the full support and has score at most zero on **every** nonempty proper induced support at every prior and choice of prices. It arises in a proper hereditary class. Except for §4, $p\to\infty$, $s,\xi>0$, $s,\xi,s/\xi\to0$, $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$, with open degrees at most $1/p$, $M\le p^{-(1-o(1))/s}$. As in Round 33, stationarity gives a convex mixture $\theta$ of active rows in the sparse branch with $\mathbb E_\mu\theta=1/p$ and
$$
s\log(1/m_i)+\log(u_i v_i)=\eta-\xi\log p+\xi(p\theta_i-1).
$$
Indeed, strict separation from zero of the active projected gradients would improve all active branches. Averaging the stationary equation gives its constant. Thus $u_iv_i\ge K m_i^s$. Write $\pi_i=p m_i\theta_i$.

On $T$ put
$$
\begin{aligned}
d_i(T)&=\max_{i\in I\subseteq T,\ I\ \mathrm{stable}}u(I),&
e_i(T)&=\max_{i\in C\subseteq T,\ C\ \mathrm{clique}}v(C),\\
B_T(\rho)&=sD(\rho\Vert\mu)+\xi\log(p y_T(\rho))
                 +\xi(1-p\mathbb E_\rho\theta)-\eta .
\end{aligned}
$$
Here $D(\rho\Vert\mu)=\sum_{i\in T}\rho_i\log(\rho_i/m_i)$. Allow zero-prior labels by restriction or continuity. Direct substitution yields the full test on proper supports
$$
 \mathbb E_\rho\log\frac{a'_i b'_i}{u_i v_i}\le B_T(\rho).                 \tag{1}
$$
Taking $a'_i=u_i/d_i$, $b'_i=v_i/e_i$ is feasible since each denominator dominates the original weight of every corresponding witness through its label. This gives
$$
 \mathbb E_\rho\log\frac1{d_i e_i}\le B_T(\rho).                         \tag{2}
$$
This is Round 33 **(6)**. Its **(19)** averages (2) over a random code of the physical label, with the $-\eta$ omitted for any full-support term. The row correction cancels only with the correct barycenter. Replacing the left side in (2) by $-\log(\alpha(T)\omega(T))$ gives the weaker comparison separated in Round 33.

Use disjoint banks $A,B$ of masses at least $p^{-D_*}$ outside $D$, $\mu(D^c)\le p^{-c}$, $c>0$, and $D'\subseteq D$ of mass at least $p^{-\beta}$. At $Y_0\sim\mu_{D'}$ draw $a,b$ independently from $\mu_A,\mu_B$ restricted to neighbors of $Y_0$, each hit fraction at least $p^{-h}$. Subscripts on measures denote normalization. Let $R$ be the resulting pair law. In $D$ write $Q_{ab},P_{ab},R_{ab},X_{ab}$ for words $11,10,01,00$ on $(a,b)$. Define
$$
\begin{gathered}
 n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y,\qquad
 J(a,b)=\sum_{x\in X_{ab}}m_x\prod_{F=Q_{ab},P_{ab},R_{ab}}\min(1,n(x,F)),\\
 q_0=\beta+2h+6,\quad d=q_0+6,\quad C=D_*+\beta+2h+4,\\
 H=20+\max(20,d,C+8),\qquad b_H=(1-s)Kp^{-Hs}.
\end{gathered}
$$
All input exponents are fixed. $H$ here measures width. The six-role target has one $x$ adjacent to the three donors. The marker pair keeps its actual sign. Signs between donors are free in the cited six-role problem. Additional prescribed signs must be checked separately. For chosen kernels the common mass is the integral of the pointwise minimum of their three apex submarginals. Write $\mathcal M^*$ for the supremum for the stated interface. Literal absence gives zero even with all caps removed.

## 2. A test of joint changes on overlapping physical classes

**Theorem 1.** On a nonempty proper $T$, give each original label two arbitrary finite real prices $f_i,g_i$. Define
$$
 A_f=\max_{I\subseteq T\ \mathrm{stable}}\sum_{i\in I}u_i e^{f_i},
 \qquad C_g=\max_{C'\subseteq T\ \mathrm{clique}}\sum_{i\in C'}v_i e^{g_i}.
$$
Then the full proper-support test is equivalent to
$$
 \mathbb E_\rho(f+g)-\log A_f-\log C_g\le B_T(\rho)
                \qquad(\text{all }T,\rho,f,g).                         \tag{3}
$$
In particular for arbitrary overlapping sets $S_j\subseteq T$ and nonnegative numbers $l_j$, there is **one** stable witness $I$ in $T$ with
$$
 u(I)+\sum_j l_j u(I\cap S_j)
 \ \ge\ \exp\left(\mathbb E_\rho\log\!\left(1+\sum_j l_j{\bf1}_{S_j}\right)
                              -B_T(\rho)\right)/\omega(T).             \tag{4}
$$
The dual conclusion holds for cliques. The full product version uses two independent lists of prices and the product of the two true maxima. In particular if a random code $J'$ on $X\sim\mu$ has used laws $(w_j,\rho_j,T_j)$ as in Round 33 (19), the left side of (3) averaged with weights $w_j$, plus $\eta\Pr(T_{J'}\ne V)$, is at most
$$
 sI(X;J')+\xi\sum_j w_j\log(p y_{T_j}(\rho_j)).                         \tag{5}
$$
Prices may depend on the code. No disjointness of failure sets is required.

**Proof.** Divide $u e^f,v e^g$ by the two true maxima. Conversely any feasible positive vectors arise before division and division can only improve them. Take $e^f=1+\sum l_j{\bf1}_{S_j}$ and $g=0$ for (4). For (5) use the full-support optimum where appropriate and $\sum_jw_j\rho_j=\mu$. Theorem 2 gives one prior and one nonconstant change violating (3) even though (2) holds at every prior.

For an exact first- and second-order check, take a linear path $\mu+\epsilon h,u+\epsilon k,v+\epsilon l$ on the full support with $\sum h_i=0$, respecting both rank budgets for small positive $\epsilon$. In the fixed sparse branch the right derivative of $y$ is $a=\max_{r\ \mathrm{active}}r\cdot h$ and that branch is linear in $\epsilon$ on a short right interval. Stationarity gives the first score derivative
$$
 \xi p(\theta\cdot h-a)+\sum_i m_i(k_i/u_i+l_i/v_i)\le0.
$$
Each of the three contributions is nonpositive by the row maximum and the two matched laws. If the sum vanishes, the second derivative must be nonpositive, with exact expression
$$
 -s\sum_i h_i^2/m_i+2\sum_i h_i(k_i/u_i+l_i/v_i)
 -\sum_i m_i[(k_i/u_i)^2+(l_i/v_i)^2]+\xi p^2 a^2.                    \tag{6}
$$
This follows by differentiating each summand. A tie between sparse signs permits testing either active branch. A change of weights at fixed prior has no positive second derivative. Finite changes on actual restrictions can detect failures invisible to the first-order test at $\mu$. $\square$

**A consequence for physical deletion sets.** Let $T=V\setminus Z$ have mass $w\in(0,1)$, let $S\subseteq T$ have conditional mass $q'$, and put $\Lambda=s\mu+\xi\pi$. For any $0<\delta<1$ and $0\le e\le1$, if
$$
 q'\log(1/(1-\delta))>
 \frac{\Lambda(Z)}w-\eta+\log\!\left(1+\frac{\delta e}{1-\delta}\right)
                    +\log\omega(T),
$$
there is one original stable set in $T$ of weight above $1-\delta$ with more than $e$ of its weight in $S$ (absolute $u$-weight). Indeed use (4) with the single multiplier $\delta/(1-\delta)$, and $B_T(\mu_T)\le\Lambda(Z)/w-\eta$ by $p y_T(\mu_T)\le1/w$ and $-\log w\le(1-w)/w$. A witness failing either test has modified weight at most $1+\delta e/(1-\delta)$. The same statement holds on interchanging the ranks. This is a joint requirement on a single witness even when every individual label of $S$ already has a good extension.

## 3. Asymptotic obstruction to the rooted implication

**Theorem 2.** There is a sequence of regular prime graphs at the scales in §1, with exact matched witnesses, stationarity, the original fixed-weight optimum over priors on $V$, all inherited floors, and (2) on **every** nonempty proper support at **every** prior. It therefore also passes the whole rooted random-code comparison of Round 33 (19). Both banks and all three actual wings have mass at least $p^{-12}$. For every planted pair there is no apex, even without any donor-donor exclusions. In particular the implication
$$
 \mathcal M^*=0\ \Longrightarrow\
 \exists\, T,\rho\text{ with }\mathbb E_\rho[-\log(d_i e_i)]>B_T(\rho)
                                                                         \tag{7}
$$
fails for these numerical and stationarity hypotheses. In contrast, (3) fails on a specific proper support with a **stable** price change by the factor $41/40$ on one type. Thus the examples do not satisfy the full optimizer hypotheses. They also contain every fixed graph eventually. This is a separation of methods in target A, not a disproof of (7) on the true owner.

**Proof.** Use the parameters of [Round 33 Theorem 1](astra-round33-strict-overlap-closure.md), including the rounding there. To distinguish the cell count $m$ from atoms and the tile dimensions $a,b$ from markers, use these letters only in their construction sense through this proof. Put
$$
\begin{gathered}
 L=\log p,\quad l=\log L,\quad Z=L l^{1/10},\quad \xi=l^{-1/20},
 \quad r=6\lfloor L^{1/6}/6\rfloor,\quad m=3rp^{10},\\
 b=\lceil l^{1/25}\rceil,\quad a=\lceil2(1+100l^{-1/10})pZ\rceil,\quad
 k=\lceil1000bZ/L\rceil,\quad n=mn_0,\quad R_*=3rak,\\
 n_0=6pabk\left\lceil e^Z/(6mpabk)\right\rceil,\quad
 s=(\log R_*-\xi L+n^{-2})/\log n,\quad \eta=n^{-2}.
\end{gathered}
$$
Thus $s\sim l^{-1/10}$, $s/\xi\to0$, $\log n=Z+o(1)$ and $b_H=o(t)$ for every fixed $H$. Use the uniform law, $u_i=1/(ra),v_i=1/(3k)$. Use the construction and the added redundancy in [the construction audit §§1–3](../notes/astra-round34-independent-audit.md). The audit proves the following inputs, including the changes to the earlier random construction.

* Cardinality maxima are $ra,3k$ with partitions into maxima. The degree is $n/p$. For every prior on its support,
$$
 sD(\rho\Vert\mu)+\xi\log(p y_T(\rho))\ge (3s/4)D(\rho\Vert\mu).        \tag{8}
$$
* With $j$ labels, for $k^{30}\le j\le Z^{20}$ there is a stable set of size at least $c_0 j^{1/6}/(1+20k)$. For $Z^{20}\le j\le p^{12}$ the lower bound is $c_0\min(p f/(bJ_1),j^{1/6}/(b Z))$, where $J_1=\lceil l^{9/20}\rceil$, $f\sim1/(2\sqrt r)$ is the fraction of cells of each type $X,W$, and $c_0>0$ is absolute.
* For $w=|T|/n\ge e^{-l^2}$ and $\delta=1-w$, put $h_i=1/(d_i e_i)$. Then
$$
 \frac1n\sum_{i\in T} h_i^{2/s}\le 1-\delta/2.                         \tag{9}
$$

The uniform mixture of rows has $\theta_i=1/p$. Partitions give exact matching and the two fixed-prior optima by Jensen. The parameter choice gives the stationary equation and (8) gives the full-support fixed-weight prior comparison. The inherited conclusions follow from (2) as in Round 33 §2. To check (2) for $w\ge e^{-l^2}$, log-sum and (9) give
$$
 \mathbb E_\rho\log h_i\le \tfrac s2[D(\rho\Vert\mu)+\log(1-\delta/2)]
            \le (3s/4)D(\rho\Vert\mu)-\eta
$$
on proper supports since $s/(4n)>n^{-2}$ eventually. Apply (8).

For smaller supports the tilt in (9) could overcharge one exceptional root. Instead let $R_i=R_*d_i e_i$ be the product of the two integer rooted maxima and sort these in increasing order as $R_{(j)}$. We must prove
$$
 \mathbb E_\rho\log R_i\ge sH(\rho)+\xi\log(1/y_T(\rho)).              \tag{10}
$$
This follows by direct substitution for (2). Singletons give equality. Otherwise every product is at least two by considering any other label. Also $R_{(j)}$ is at least the independence number of the first $j$ labels, by taking a member of their maximum stable set. The bounds above give $R_{(j)}\ge j^{1/20}$ for $k^{30}\le j\le p^{12}$. Indeed $k^{30(1/6-1/20)}\gg k$, $(Z^{20})^{1/6-1/20}\gg bZ$, and $p^{12/20}\ll pf/(bJ_1)$. For $j>p^{12}$ the bound is $R_{(j)}\ge c_0pf/(bJ_1)$.

Split the prior at $p^{12}$, giving the first part probability $q'$. For any conditional distribution $\sigma$ on that first part,
$$
 \mathbb E_\sigma\log R_i-tH(\sigma)
 \ge -t\log\sum_{j\le p^{12}} R_{(j)}^{-1/t}\ge \tfrac14\log 2 .
$$
Use $k^{30}2^{-1/t}$ for the initial sum and the integral bound for $\sum_{j\ge k^{30}}j^{-1/(20t)}$ thereafter, since $t\log k=o(1)$. On this part $\log(1/y_T)\le H(\sigma)+\log(1/q')$ by the atom bound. On the other part $\log(1/y_T)\le\log(2ra)$ since a maximal independent set in either sign covers the support by closed neighborhoods and has size at most $ra$. For its conditional distribution $\sigma'$ the surplus is at least
$$
 \log(c_0pf/(bJ_1))-s\log|T|-\xi\log(2ra)
 \ \ge\ s l^2-O(l)-n^{-2}\ \longrightarrow\ \infty .
$$
Here $\log R_*=\log p+O(l)$. Combining the two conditional estimates costs at most $tH_{\rm bin}(q')\le t\log2$, proving (10). Empty parts are omitted.

The special cells $A,B,Q$ still form a complete triangle of cells. Put $D=V\setminus(A\cup B)$ and $D'=Q$. A marker in $A$ has ordinary neighbors only in $W$, one in $B$ none in $W$, and a label of $Q$ only in $X$. The word $11$ in $D$ is exactly $Q$. An eligible vertex touching $Q$ belongs to $X$, anticomplete to $W$. Both private widths are at least $1/p-3/m$ by regularity. This gives literal failure.

Finally take $T=F\cup W$ (ordinary types) of mass $w=1-f-3/m$. On $T$ multiply $u$ on $W$ by $41/40$ and keep $v$. The audit proves feasibility, using actual stable sets with labels of both types. The conditional score is at least
$$
 \eta+t\log w+(f/w)\log(41/40)>0,                                     \tag{11}
$$
since $y_T(\mu_T)\le1/(pw)$ and $t=o(1)$. This proves the claimed separation. $\square$


## 4. A smallest finite full-optimizer obstruction when the limiting assumptions are dropped

**Theorem 3.** At $s=47/50,\ \xi=1/100$ the seven-cycle with the uniform prior is a full optimizer of minimum order in the hereditary class of its induced subgraphs, with score strictly positive and every proper-support score nonpositive. There is a planted instance with all three wings present and no common apex. Among all graphs at these parameters, seven is the minimum order for the positive-score and proper-support properties together with two markers, three nonempty wings and a nonempty eligible cell. This finite statement does not give a sequence for either asymptotic target.

**Proof.** Call a graph compatible for this paragraph if every feasible pair of weights satisfies $\sum u_i v_i\le1$. This property is symmetric under complementation. A bipartite graph has the property since clique-feasible $v$ is an inclusion vector of stable sets. With a uniform point in $[0,1]$ use left intervals of length $v_i$ starting at zero on one side, and right intervals ending at one on the other. Endpoints of each edge have disjoint intervals up to null sets. In general the property is equivalent to every clique-feasible vector being in the downward closed convex hull of stable indicators, by nonnegative separation and normalization of the separating price. Hence it extends when one adds a simplicial vertex. Its neighbors form a clique, so the existing random stable set avoids them with probability at least the new coordinate. Insert the vertex on that much probability.

Every graph of order at most six with no induced $C_5$ has this property. If either sign is triangle-free it is bipartite, since a shortest odd cycle would be induced. Otherwise take a triangle and an independent triple. If disjoint they partition the graph and each vertex of the independent triple is simplicial. If they meet at one vertex, that vertex has two neighbors forming a clique and two nonneighbors forming a stable pair, with at most one label undecided. It is simplicial in one of the two signs. Apply induction. On a compatible graph log-sum gives $\mathscr L\le(t-1)H(\rho)\le0$ since $\log(1/y)\le H(\rho)$. A $C_5$ itself has positive score at uniform prior and prices $1/2,1/2$. Consequently no graph of order six can obey the two requirements. The order-five exception $C_5$ has only five labels and cannot realize two markers, three nonempty wings and a nonempty eligible cell. Thus the minimum **with the nonvacuous six-role setup** is seven.

For $C_7$ the uniform prices are $u=1/3,v=1/2$ and the regularizer is $2/7$. Its score is
$$
 (47/50)\log7-\log6+(1/100)\log(7/2)>0 .
$$
For a prior with full support the maximum open degree in each sign is at least the average over the seven rows, so $y\ge2/7$. The maximum over feasible vectors of $\sum_i (u_i v_i)^{1/s}$ occurs at a pair of vertices of the two polytopes by separate convexity. If either has any zero, the common support lies in a forest and the sum is at most one by compatibility. A strictly positive vertex for $v$ requires all seven edge constraints tight, giving $1/2$. A strictly positive vertex for $u$ requires all seven stable triples tight. Every independent pair extends to a triple and the triples are $\{i,i+2,i+4\}$ modulo seven. Subtracting the equation at $i+2$ from the one at $i$ forces all coordinates equal to $1/3$. The all-tight systems give feasible vectors, so the maximum is $7\cdot6^{-1/s}>1$. Log-sum proves full optimality of the displayed prior and prices. All proper supports are forests, and cyclic rotations give the two matched laws.

Use marker banks $\{0\},\{2\}$, $D=V\setminus\{0,2\}$ and $D'=\{1\}$. The donors are $1,6,3$ and the eligible labels $4,5$. Neither sees $1$. For example $D_*=\beta=2,h=0,c=1/2$ work for the finite mass bounds. The example has $p=7/2$ and $s/\xi=94$. It only disallows removing the asymptotic assumptions altogether. $\square$

## 5. Different incomes for different arms

**Theorem 4 (simultaneous target with unequal costs).** Return to the true asymptotic hypotheses. Write $L=\log p$,
$$
 v_0=1/(10L),\quad r_0=(100L)^{-2}.
$$
Take a fixed finite number of source probabilities $\tau_j$, disjoint from a target $L_0$ with $\mu(L_0^c)\le r_0/2$. Sources may overlap. Suppose every normalized remainder $\sigma_j$ of a submeasure of $\tau_j$ of mass at least $1-v_0/2$ admits a random actual stable set with weighted inclusion $c_j\sigma_j$, $0<c_j\le1$. It suffices that
$$
 \sum_j [1-(1-v_0)c_j]^{1/t}\le \exp(-1/(4L)).                      \tag{12}
$$
Then some $W\subseteq L_0$ has mass at least $r_0/2$, and the positive edge sublaws $\gamma_j$ obey
$$
 (\gamma_j)_1\le\tau_j,\qquad
 (\gamma_j)_2(x)=(v_0/2)m_x{\bf1}_W(x),\qquad
 \gamma_j(i,x)\le\tau_j(i)m_x/\max(u_i,u_x).                         \tag{13}
$$

The incomes can be certified without any overlap information. If $\tau_j\le p^{H-1}\mu$, take $c_j=b_H$. For $\tau_j=\mu_{F_j}$, $w_j=\mu(F_j)$, let $Y_j$ be the maximum of the largest conditional atom and the maximum **sparse-sign** conditional open degree on $F_j$. Another valid choice is
$$
 c_j=(1-t)e^{-\xi}\frac{(w_j/2)^s(2pY_j)^{-\xi}}{\omega(F_j)}.         \tag{14}
$$
Take the larger certified income when both apply. In particular (12) can work at $b_H=o(t)$ when the actual wing degrees or clique ranks improve the cost. There is no guarantee that (14) does so.

**Proof.** The conditional comparison gives for nonempty actual $S$
$$
 \alpha(S)\omega(S)\ge e^{-\xi}\mu(S)^s(p y_S(\mu_S))^{-\xi}.
$$
For a remainder $\sigma$ and $q=\sigma(S)>0$ we may intersect $S$ with its source. In the first case $\mu(S)\ge p^{-H}q$ and $y_S\le1$. In the second $\mu(S)\ge w_j q/2$, $y_S\le 2Y_j/q$ and $\omega(S)\le\omega(F_j)$. These yield stable floors $C q^s$ or $C q^t$. For a nonnegative price with decreasing $\sigma$-quantile $f^*(q)$ the best weighted stable price is at least $C\sup q^\nu f^*(q)$ for $\nu=s$ or $t$. Integrating $q^{-\nu}$ proves support-function domination of $(1-\nu)C\sigma$. Nonnegative separation and independent deletion give the required packet. This proves both formulas.

Use the residual allocation of Round 33 (12c), recalled here to verify the change of income. At an unused $x$ put
$$
 d_j(x)=\sum_{i\in N(x)}\sigma_j(i)/\max(u_i,u_x).
$$
If every $d_j(x)\ge v_0$, assign along edge $ix$ the amount
$$
 \frac{v_0m_x}{2d_j(x)}\frac{\sigma_j(i)}{\max(u_i,u_x)}
$$
in arm $j$, subtract the amounts from the unnormalized supplies and reserve $x$ permanently. Each residual supply before normalization has mass at least $1-v_0/2$, so the multiplier on the unnormalized measure is at most one before the factor $m_x/\max(u_i,u_x)\le1$. Thus all caps hold. At the end partition unused targets by any failing arm. On its part $E_j$ take a maximum stable set and the final packet for that arm independently. Delete the cheaper endpoint on every conflict. The expected cost at a fixed stable endpoint $x$ is at most $c_j u_x d_j(x)$, since the packet inclusion is $c_j\sigma_j(i)/u_i$. Hence
$$
 \alpha(E_j)\le(1-c_j)/(1-v_0 c_j)\le 1-(1-v_0)c_j .
$$
Let $r'=\mu(W\cup L_0^c)$, $q_j=\mu(E_j)/(1-r')$ if $r'<1$. Sum (2) at the conditional priors of **every** part including the remainder, with the original masses. The active-row terms cancel, $p y_T(\mu_T)\le1/\mu(T)$, and an empty part costs zero. For $D_j=-\log(1-(1-v_0)c_j)$,
$$
 \sum_j q_j D_j-tH(q)\le t H_{\rm bin}(r')/(1-r').
$$
The left side is at least $-t\log\sum_j e^{-D_j/t}$ by log-sum. If $r'\le r_0$, $H_{\rm bin}(r')\le3\sqrt{r'}$ makes the right side strictly below $t/(4L)$. This contradicts (12), proving (13). The same proof can retain any certified additional price from (3) on each part. $\square$

**Broad words at one fixed history.** For $k_0$ different requested words with actual disjoint cells $F_j$ outside the eligible zero-word set, apply (13) with $\mu_{F_j}$. The edge bound gives for each $x\in W$,
$$
 \min(1,n(x,F_j))\ge (v_0/2)w_j.
$$
Thus the joint integral is at least $(r_0/2)(v_0/2)^{k_0}\prod_j w_j$. This uses different conditional donor laws at the very same $x$. It applies to arbitrary fixed intersecting profiles with these source tests and polynomial widths. For repeated words one may draw repeatedly at the same $x$. When the displayed lower bounds are polynomial, each conditional atom is at most a polynomial times $K^{-1}M^{1-s}$, so deleting collisions costs $o(1)$ relative mass at fixed arity. No bound on extra donor signs follows. A zero-word request inside the apex pool needs separate handling.

**Corollary 4.1 (an individual thin-wing threshold).** Suppose $b_H\ge64t$, the common and one private cell have mass at least $p^{-d}$, and the remaining private cell has mass $w>0$. Put
$$
 D_0=16\exp[-b_H/(2t)]+2/L,\qquad
 w_{\rm cut}=2p^{-H}(tD_0/b_H)^{1/s}.
$$
If $w\ge w_{\rm cut}$ then $J(a,b)\ge(r_0/2)(v_0/2)^3 w p^{-2d}$. In particular literal failure forces $w<w_{\rm cut}$, including the case $w=0$. A polynomial joint mass follows here if $w$ and the planting probability of such cases are polynomially bounded below. For an arbitrarily small $w$ this gives a literal conclusion only.

Indeed the small cell can use income $(1-s)K(w/2)^s$ by the quantile proof above, at least $tD_0$. With $a_0=\exp(-b_H/(2t))$, the two broad summands in (12) total at most $2a_0$ eventually. The third is at most $\exp(-(1-v_0)D_0)\le 1-D_0/4$ since $D_0=o(1)+16a_0<1$ and $v_0\le1/2$. Thus the total is at most $1-1/(2L)\le\exp(-1/(4L))$. Apply the broad-word calculation, which did not need any width bound for the actual inequality. The small term comes from paying the two expensive failed classes in the same entropy sum.

## 6. One thin private wing forces high complexity of literal marker traces

Put $k_*=H-C-1\ge27$. Denote by $B_j$ the event of exactly $j$ thin private cells (mass below $p^{-d}$). The following result uses a single oriented slice. Its only profile input is an average on marker-to-donor bits. It has no premise about a positive edge to an apex.

**Theorem 5.** Suppose $b_H\ge64t$. Orient so that $P_{ab}$ is thin, $\mu(R_{ab})\ge p^{-d}$ and $\mu(Q_{ab})\ge p^{-q_0}$ on the selected event $E$. Fix $b$ with $R(E,b)\ge p^{-4}\mu_B(b)>0$ and let $\tau$ be the conditional marker law there. Write $U=D\cap N(b)$. Take any marker class $S$ of $\tau$-mass at least $p^{-k_*}$. If there are disjoint $F_+,F_-\subseteq U$ of individual mass at least $p^{-(H-1)}$ with
$$
 \mathbb E_{a\sim\tau_S}\left[
    \frac{\mu(F_+\setminus N(a))}{\mu(F_+)}
   +\frac{\mu(F_-\cap N(a))}{\mu(F_-)}
                         \right]\le p^{-4},                           \tag{15}
$$
then $\mathbb E_{\tau_S}J(a,b)\ge p^{-2H}$. No ordinary lower bound on $P_{ab}$ is assumed.

Consequently, if $\mathbb E_R J<p^{-(3H+3)}$, one orientation has selected slices of total original event mass at least $1/5$ and, except on slices of total event mass at most $p^{-H-3+k_*}$, **no** such class exists. In particular on each of these remaining slices every ball
$$
 \{a:\ \mu((N(a)\cap U)\triangle V_0)\le \tfrac12 p^{-(d+4)}\},
          \qquad V_0\subseteq U,                                    \tag{16}
$$
has $\tau$-mass below $p^{-k_*}$ for sufficiently large $p$. There are at least $p^{k_*}$ pairwise separated traces at that radius. Any deterministic finite encoding of the marker predicting its trace to this accuracy with probability $1-\varepsilon$ has entropy at least $(1-\varepsilon)k_*\log p-\log 2$.

**Proof.** The actual planting gives
$$
 R(a,b)\le p^{\beta+2h}\mu_A(a)\mu_B(b)\mu(Q_{ab}),
$$
so $\tau\le p^C\mu$ and $\tau_S\le p^{H-1}\mu$. Apply Theorem 4 to $\tau_S,\mu_{F_+},\mu_{F_-}$ with $L_0=D\setminus N(b)$. All three have income $b_H$. The excluded mass is at most $p^{-c}+1/p$, and $3e^{-(1-v_0)64}$ satisfies (12) eventually. Let the three flows be $\gamma_A,\gamma_+,\gamma_-$. Write $w=\mu(W)$, $v'=v_0/2$. Use the following joint measure on actual records, initially with $z,x\in W$ and $y_\pm\in F_\pm$,
$$
 \gamma_A(a,z){\bf1}_{zx\in E(G)}\,m_x\,
       \frac{\gamma_+(y_+,x)}{m_x}\frac{\gamma_-(y_-,x)}{m_x}.           \tag{17}
$$
This defines a new coupling. Its total is $(v')^3\sum_{x\in W}m_x\mu(N(x)\cap W)$. In each remaining part of $W$ of mass at least $w/2$, the conditional degree floor $y_T\ge e^{-1}p^{-1}\mu(T)^{s/\xi}$ and the tiny atom bound give a sparse open row of original mass at least $(w/2)^{1+s/\xi}/(ep)$. Delete such rows until mass $w/2$ has been removed. Counting each edge at its first deletion gives total in (17) at least
$$
 (v')^3(w/2)^{2+s/\xi}/(ep)>2p^{-3/2}
$$
eventually, since $w\ge r_0/2$ and $s/\xi\le1$.

Here $az,zx,xy_+,xy_-$ are true edges, $bz,bx$ are absent, and $by_+,by_-$ are present. Discard $ax$ at cost at most $p^{-d}$ since $x\in L_0$ and the $a$ marginal of $\gamma_A$ is capped. Discard missing $ay_+$ and present $ay_-$ at combined cost at most $p^{-4}$. Indeed drop the $zx$ test, sum the other $x$-conditional factor at cost at most one and apply the source caps to (15). The remaining four words are $10$ at $z$, $00$ at $x$, $11$ at $y_+$ and $01$ at $y_-$. Distinctness follows from the words and bank locations.

For each $a,x$, the surviving sum over $z$ is at most $\tau_S(a)\min(1,n(x,P_{ab}))$ from the source and edge caps. The two remaining conditional sums are at most $\min(1,n(x,Q_{ab}))/\mu(F_+)$ and $\min(1,n(x,R_{ab}))/\mu(F_-)$. Hence $p^{-3/2}\le p^{2H-2}\mathbb E_{\tau_S}J$, as claimed.

Under the small-integral hypothesis Round 33 Theorem 3 gives $R(B_1)>3/4$ since $64t$ exceeds its threshold eventually. Pairs with $\mu(Q_{ab})<p^{-q_0}$ cost at most $p^{-6}$ by planting. Choose the more frequent orientation and discard slices below the stated minimum at cost at most $p^{-4}$. Every slice with a qualifying class contributes at least $p^{-k_*-2H}$ times its original event mass to the integral. This proves the total exceptional bound. For (16) take the center $V_0$ and its complement in $U$. On a nonempty ball both have mass at least $(1-p^{-4}/2)p^{-d}$. More precisely the **sum of the error numerators** in (15) is bounded by the radius, so (15) holds. A maximal separated set covers by these balls. For the coding assertion, given successful prediction each symbol has probability at most $p^{-k_*}/(1-\varepsilon)$. Use conditional entropy on success and $(1-\varepsilon)\log(1-\varepsilon)\ge-\log2$. $\square$

**What the complexity bound buys.** For instance, if the traces on such a slice have VC dimension $v$, on a separated family of size $N\ge p^{k_*}$ sample $\lceil 8p^{d+4}\log N\rceil$ times from $\mu_U$. With positive probability all traces differ on the sample by a union bound. The number of traces on $m'$ sampled positions is at most $\sum_{i=0}^v\binom{m'}i$ by induction on positions, since the traces realized both ways on the last position lose one unit of dimension. Taking just $\lceil p^{k_*}\rceil$ separated traces gives $k_*\le (d+4)v+o(1)$ for fixed $v$. Thus bounded dimension below this threshold rules out the stated failure. No such dimension bound on the bank interface is assumed by the program.

### An extra price in the triangle test

The weighted triangle lower bound admits a simultaneous-price correction, including when there is no class as in (15). Use the small-integral hypotheses of Theorem 5. On each $z$ and $S_z$ in [Round 33 Theorem 4](astra-round33-strict-overlap-closure.md) let
$$
 B_0=-\log(1-b_H(1-p^{d-H})),\qquad
 L_T=\mathbb E_{\mu_T}[-\log(d_i(T)e_i(T))].
$$
For each $T\subseteq S_z$ of mass $w\ge10^{-4}/p$, define
$$
 G_T=\max_{f,g}\big[\mathbb E_{\mu_T}(f+g)-\log A_f-\log C_g\big],
 \quad
 \Delta_T=G_T-L_T,\quad
 D_T=L_T-B_0+\log(1-v_z).
$$
All three quantities $G_T,\Delta_T,D_T$ are nonnegative. The maximum exists by the two compact log-price problems with strictly positive prior. Formula (2)'s price vectors give $\Delta_T\ge0$. Every stable set in $T$ pays the cold broad wing by the conflict calculation of Round 33 §4, and every clique there can be extended by $z$. This gives $D_T\ge0$.

For clarity, the required physical stocks come from one retained slice with $\mathbb E_\tau J\le5p^{-(3H+3)}$. The mass-$0.90$ flow of Round 33 (11) from $\tau$ to $D\setminus N(b)$ uses $b_H\ge64t$ and source density at most $p^{H-1}$. On the target stock with load at least $\mu/2$, of mass at least $0.8$, the internal scan gives pre-filter mass at least $0.4^3/(2ep)>0.011/p$ on $(a,z,x)$ with $az,zx$ edges. Discard $ax$ and $n(x,P_{ab})<p^{-H}$ for cost at most $p^{-d}+p^{-H}$. Both broad tests can pass on mass at most $5p^{-3}$, by the source cap. One fixed broad test therefore fails on mass at least $0.004/p$. Project the pairs $(a,z)$ with at least $10^{-3}/p$ such $x$ mass. The neighborhood cap $1/p$ gives a set $Z'$ of original $z$-mass at least $10^{-3}$. Choose one such $a$ per $z$ and the corresponding actual failed neighborhood $S_z$. This last choice has no diffuse marker guarantee.

Put $g_z=\inf_T [\Delta_T+D_T-\log(1-v_z)]$ over the stated subsets of this $S_z$. For the ordered triangle mass $\mathcal T$ of Round 33 one has
$$
 \mathcal T\ \ge\
 \frac{(0.0005)^{2+s/\xi}}{e}\,p^{-3-s/\xi}
 \exp((\eta+B_0)/\xi)\sum_{z\in Z'}m_z e^{g_z/\xi}.                       \tag{18}
$$
In fact (3) at $\mu_T$ gives $G_T\le B_T(\mu_T)$, so an internal sparse row has original mass at least
$$
 \frac{w^{1+s/\xi}}{ep}
 \exp\left[\frac{\eta+B_0+D_T-\log(1-v_z)+\Delta_T}{\xi}
                         +\frac{\pi(T)}w\right].
$$
The atom cap precludes the atom term even in the weakened estimate with no exponential multiplier. Scan until half of each $S_z$ is removed, retaining $w\ge0.0005/p$ before every removal. Count each internal edge at first deletion and multiply by $m_z$ to get (18). The infimum prevents using an improvement on one convenient substock at every stage of a scan. The extra term $\Delta_T$ can be lower bounded by any pair of price lists in (3). Merely knowing the triangle count does not give a lower bound for this extra term. In particular (18) and $\mathcal T\le p^{-2}$ can both hold when the gains are small. A forced violation for every possible choice of the physical stocks remains missing.

## 7. Physical projections and scope of composition

Whenever the six-role integral has expectation at least $p^{-J_0}$, use the actual pair law and give each eligible $x$ mass $m_x\prod_F\min(1,n(x,F))$. At that history and $x$ draw each donor independently from weights $m_y/u_y$ on its own actual neighbor cell, normalized there. There is no draw on a zero factor. For each single arm this is dominated by the subkernel with entries $m_x m_y/[u_y\max(1,n(x,F))]$ on the signed edge. These are allowable kernels in the Round 33 interface. The full planted base law can be retained by marking unused mass as failure. Every nonempty projection is bounded by
$$
 p^{A_*}\prod_{i\in S}m_i^{1-s},\qquad A_*=\beta+2h+2D_*+3 .
$$
Indeed omitted donors integrate with their factors at cost at most one, a retained donor costs at most $K^{-1}m_y^{1-s}$, and the apex costs $m_x$ or integrates to one. Use the planting bound before summing omitted markers. No conditioning on an arbitrarily unlikely success is needed.

For $B>J_0+A_*+8$ sort by decreasing atom size with deterministic ties. Delete unusable next fibers backwards in each order. If the preceding smallest atom is $a$ (initially $M$), a failing fiber has $\sum m_i^{1-s}\le B a^{(B-1)s}/(B-1)$ by integrating its cutoff bound $\mu\{i\text{ in fiber}:m_i\le r\}<r^{Bs}$. The density cost for $j$ earlier positions is at most $a^{-js}$ against their original product. Thus total loss is at most $6!\,6p^{A_*}B M^{(B-6)s}/(B-1)=o(p^{-J_0})$. The surviving order of largest mass retains at least $p^{-J_0}/(2\cdot6!)$ with each allowed choice extendible at the required atom cutoff. This gives no flat-width guarantee in every order.

Theorem 4 handles multiple actual broad cells simultaneously under (12). Theorem 5 resolves the case of one thin wing when the two other signs have the stated common stocks. The rooted obstruction of Theorem 2 makes a proof from (2) and its coded averages alone impossible in general. It does not show whether actual absence forces a violation of (3) on a proper hereditary optimizer. The high-complexity alternative in §6, the unrestricted low-income case, additional prescribed signs and the general composition step remain open.

