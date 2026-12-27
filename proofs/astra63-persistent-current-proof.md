# Astra 6.3 | Original-price transport on fixed saturated sets

**PARTIAL.** The target is [R35 §1, (5)](astra-round35-strict-overlap-full-optimization.md). All prices, atoms and active rows below are those of that optimizer. We use the two fixed-set estimates [exterior](astra62-one-exterior-for-all-private-transports.md) and [reachability §2](astra62-exact-marginals-and-reachable-markers.md). The entropy argument below does not require the source minimization in §1 of the latter. It uses full input priors, at unit edge multiplier, even for arbitrarily small atoms.

## 1. A conditional LOG estimate on any fixed original witness

For each sign let $w=u,v$ respectively and call a red edge or a blue pair, respectively, a conflict. Fix **any** original saturated conflict-free set $I_w$ in each sign. Write $c_w(z)=w_z$ on this set, a probability. Allow equality as well as conflicts when transporting into it. Take a law of $(J,Y)$ on any finite tag space and the original labels, with tag law $q$, conditionals $d_j$ and mean $d$. For each positive tag let $b^w_j$ be the log-optimal price on the actual support of $d_j$ in this sign. Put
$$
 G^w_j=E_{d_j}\log(b^w_j/w).
$$
There are two kernels $K^w_j(z|y)$, supported on actual allowed contacts, with
$$
 K^w_j(z|y)\le \frac{w_z}{\max(w_y,w_z)},\quad
 \sum_y d_j(y)\frac{w_y}{b^w_j(y)}K^w_j(z|y)\le c_w(z).            \tag{1}
$$
In particular all rows of $d_j$ are sent in full. Write $P^w_j=d_j K^w_j$ for the **joint** law, $r^w_j$ for its output, $r^w$ for the mean output. The same kernels satisfy
$$
 \sum_w \big[I(J;Z_w)+D(r^w\Vert c_w)\big]
 \le \sum_{w,j}q_jG^w_j
 \le s\{I(J;Y)+D(d\Vert m)\}
 +\xi\{1-p E_d\theta+\sum_j q_j\log(p y_j)\}-\eta Q.           \tag{2}
$$
Here $Q$ is the probability that the conditional support is proper and $y_j$ its actual R35 radius. For $d=m$ this is at most $sI(J;Y)+\xi H(q)-\eta Q$.

**Proof.** At fixed $j,w$, draw a genuine locally saturated packet $S$ with inclusion probabilities $d_j(y)/b^w_j(y)$ by the log optimum gradient certificate of R35 §1. Match the **old** weights on $S$ to $I_w$ with capacities $c_w$. For every $F\subset S$, replacing all its closed conflicts in $I_w$ by $F$ is feasible, so its neighborhood has capacity at least $w(F)$. Weighted Hall sends everything. Condition an averaged row on inclusion of $y$ and divide its matched amounts by $w_y$. This yields (1), since every matched amount is at most either endpoint weight. No distribution on the target witness was used.

Multiply $P^w_j(y,z)$ by $w_y/b^w_j(y)$ to get a subprobability $B$. Its second marginal is at most $c_w$ by (1). Log-sum gives
$$
 G^w_j=D(P^w_j\Vert B)\ge D(r^w_j\Vert c_w).
$$
The exact gap is the mean over $r^w_j$ of the relative entropy of the posterior of $Y$ given $z$ against the subprobability $B(\cdot,z)/c_w(z)$. Average and apply the KL chain rule. The last inequality of (2) is R35 (2) at the actual conditional optima, using $\sum q_j D(d_j\Vert m)=I(J;Y)+D(d\Vert m)$. At $d=m$, $q_j d_j\le m$ gives $p y_j\le1/q_j$ and the active term cancels. This proves (2). The kernels may depend on the tag, which is essential to the quantifiers.

## 2. A joint path test with a single loss for columns and dependence

Use the red witness $I$ and exterior $T$ of the reachability estimate. Take the two input priors $d_A,d_X$ there **before** the minimizer trim, conditioned off $I$ and with the exceptional centers removed. For fixed $0<r<1$, their supports have polynomial original width and
$$
 d_A(H_I(x))\le e=3p^{-r}/\tau(I^c)
$$
for every retained $x$. These conclusions follow from (3) of the reachability note. Apply (1) without a tag to each input, writing $K_A,K_X$ and $r_A,r_X$ for the resulting kernels and column probabilities. Each $D(r_i\Vert c_u)\le G_i^u=o(\log p)$ by (2), since both input densities are polynomial against $m$. Blue gains are nonnegative by original feasibility. Even the discarded column masses $r_i(I\setminus T)$ are $o(1)$ by binary divergence since the discarded original rank is polynomially small.

Define for each $x$ a subprobability on $I$ by
$$
 R_x(z)={\bf1}_{z\in T}\min(r_A(z),r_X(z))\,K_X(z|x)/r_X(z)
$$
with zero at zero denominators. Write $f_x=\sum_z R_x(z)$ and $f=E_{d_X} f_x$. Send these amounts back through the **actual** posterior $L_z(a)=d_A(a)K_A(z|a)/r_A(z)$ at positive columns. Define $B_x=\sum_z R_x(z)L_z$. Then $d_X(x)R_x(z)L_z(a)$ is one physical sublaw on $a,z,x$ of mass $f$ dominated on each edge projection by its original plan. Its endpoint sublaws satisfy $B_x(H_I(x))=f_x$ and $E_{d_X}B_x\le d_A$. In particular
$$
 \boxed{\quad
 \log(1/e)\le
   E_{x\sim d_X f_x/f}D(B_x/f_x\Vert d_A)\quad}                  \tag{3}
$$
for $f>0$. This follows by support. The right side equals the mutual information under the normalized joint law plus the divergence of its marker marginal from $d_A$. This latter divergence is at most $\log(1/f)$ by domination, so the mutual information is at least $\log(f/e)$. No mixing over $I$ occurs.

A useful test which also covers $f=0$ is obtained by letting
$$
 C=\sum_{x,a}d_X(x) B_x(a)^2/d_A(a),\qquad
 f^2\le E_{d_X} f_x^2\le e C.                                  \tag{4}
$$
The last step is Cauchy on the actual reached set in each row. This is a second moment **after** averaging over possible middle labels. It can be evaluated without any path enumeration. With
$$
 W_i(z,z')=\sum_y d_i(y)K_i(z|y)K_i(z'|y),\qquad
 h_z={\bf1}_{z\in T}/\max(r_A(z),r_X(z))
$$
(set $0/0=0$ and $h_z=0$ if both masses vanish), expansion gives
$$
 C=\sum_{z,z'}h_zh_{z'}W_A(z,z') W_X(z,z').
$$
Thus the same two choices of kernels have both the LOG estimates (1)–(2) and the joined obstruction (4). A bound $C/f^2=p^{o(1)}$ for some positive overlap would contradict any fixed $r>0$, even for small $f$. Neither that bound nor positivity of $f$ follows here. The conditional entropy in (2) concerns disclosure of an input tag at the receiving column. It does not bound disclosure of the other endpoint after reversing its kernel. A physical control of the two repeated-column matrices, or an alternative without that reversal, is still needed.

## 3. A single cut certifying insufficient overlap against all reroutings

In (2) we can instead use the following canonical column laws. Retain the unit edge cap of (1) and the allowed contacts. Minimize $D(r\Vert c_w)$ over all row-stochastic kernels with that cap for source $d_j$, without the second constraint of (1). The feasible set is compact and nonempty by §1. The column vector is unique by strict convexity. These laws still obey (2) by comparison to §1. The second constraint of (1) is only needed for the comparison kernel. The formulae and support tests of §2 hold verbatim for the new kernels.

Write $c=c_w$, $\lambda(z)=r(z)/c(z)$ and
$$
 k_y(C)=\sum_{z\in C\text{ allowed at } y}
         w_z/\max(w_y,w_z).
$$
For any lower level set $C=\{\lambda\le h\}$,
$$
 r(C)=\sum_y d_j(y)\min(1,k_y(C)).                              \tag{5}
$$
In fact every single positive row fills this side as much as possible. Otherwise one can move some of it from a positive entry outside to an unsaturated allowed entry inside. The entropy objective decreases strictly by the density order (right derivative minus infinity at zero). The same proof works with strict lower levels. Thus for **any subplan** with row ceilings $d_j$ and the same edge ceilings, its receipt in $C$ is at most $r(C)$, even if it is allowed to discard other rows. A multiplier $L\ge1$ on the caps costs at most a factor $L$.

There is also a uniform upper density bound for this minimizer. If $d_j\le Dm$, put $b=(1-t)e^{-\xi}D^{-t}$. The R35 floor on every subset and layer-cake separation as in [the exact marginals note](astra62-exact-marginals-and-reachable-markers.md) give an actual packet of weighted inclusion $b d_j$. Specifically for $g\ge0$ and $R=\max_S\sum_{y\in S}w_y g_y$ over compatible packets, $d_j(g\ge a)\le\min(1,D(e^\xi R/a)^{1/t})$. Integration gives $b E_{d_j}g\le R$, the separating inequalities. Match this packet to the same $I_w$ by Hall as in §1 and divide the averaged plan by $b$. The resulting unit-cap kernel has receipt at most $c/b$. Since (5) minimizes the canonical receipt on the complementary upper levels among full plans, the set $\{\lambda>1/b\}$ must be empty.

Apply this construction to the two §2 priors on the fixed $I$. Let $B=\max_i 1/b_i=p^{o(1)}$, and $f$ their canonical overlap on $I\cap T$. For **any** joint path subplan on this exterior with projected row masses at most $Ld_i$, each projected edge bounded by $L d_i(y) k_y(\{z\})$, and joint column bounded by $L c(z)$, its mass $g$ satisfies
$$
                   g\le L(2h+f/h)\qquad(h>0).                  \tag{6}
$$
Indeed on $C_A=\{\lambda_A\le h\}$ all reroutings from $A$ together have the individual upper bound $Lh$ by (5), and likewise on $C_X$. On the rest of the exterior each column has minimum density greater than $h$, so their total original rank is at most $f/h$. For $f=0$ let $h$ tend to zero.

Conversely the canonical overlap itself has both edge ceilings with $L=1$ and column at most $Bc$. Dividing it by $B$ gives a feasible unit subplan. If $g_*$ is the maximum mass with unit row, edge and column ceilings, then
$$
                f/B\le g_*\le 2\sqrt{2 f}.                       \tag{7}
$$
Thus any $p^{-o(1)}$ overlap possible with $p^{o(1)}$ multipliers can be realized at the same asymptotic scale by the **two LOG-bounded plans**, without guessing their normalizations. This does not claim existence of such overlap.

More precisely, if $f\le p^{-a}$ for fixed $a>0$, set $h=p^{-a/2}$. Off discarded rank $p^{-a/2}+u(I\setminus T)$, partition $I$ into a side contained in $C_A$ and a side contained in $C_X$ (break ties arbitrarily). For each source $i$ remove rows of total $d_i$-mass at most $\sqrt h$ using (5). Every remaining row has *unclipped* native capacity at most $\sqrt h$ into its own forbidden side. In particular any stable packet $S$ of these remaining rows pays at most $\sqrt h\,u(S)$ there in any old Hall matching. Matching into $I$ shows that the two remaining source stocks have sum of stable ranks at most
$$
     (1+p^{-a/2}+u(I\setminus T))/(1-\sqrt h).
$$
The exceptional rank is charged twice, once in each separate matching. This is a fixed-witness necessary condition on actual trimmed sources. It neither contradicts their small allowed incomes nor controls the second moment (4) when overlap is substantial.
