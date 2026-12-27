# Exact marginals on one reference set and the cost of a return through its common columns

**PARTIAL for [R35 (5)](astra-round35-strict-overlap-full-optimization.md).**
The exponent in the native column construction of [R116 CP03](https://github.com/redlydi/Erdos-Hajnal-Research/commit/cc4cb9ede898c2f7c9335eb62e6612446752c767) can be balanced to pay both marginals exactly. The point is to use the *two branches* of the lower bound separately until after taking the minimum. We apply this on the very same saturated set to the marker and center populations of [the fixed exterior](astra62-one-exterior-for-all-private-transports.md). Small marker exceptions then cost information for **every** way of joining the two plans, even when no independence is imposed at their common label.

## 1. Exact normalization

Fix one actual saturated stable set $I$ and any probability $\sigma$ outside $I$ with $\sigma\le D_0 m$. Use only the original prices. Write
$$
 b=(1-t)e^{-\xi}D_0^{-t},\qquad t<d<1,\quad B>1 .
$$
For each nonempty subset $A$ of the support put $h=\sigma(A)$,
$$
 w_z(A)=u_z\min\left(1,B h^{d-1}\sum_{a\in A\cap N(z)}\sigma(a)/u_a\right),\qquad
 R(A)=\sum_{z\in I}w_z(A).
$$
Take $S$ minimizing $R(A)/h^d$ and write $h_0=\sigma(S), R_0=R(S)$. Then
$$
 h_0\ge b^{1/(d-t)},\qquad R_0\ge b h_0^t,\qquad
 \nu=\sigma|_S/h_0,\qquad \rho_z=w_z(S)/R_0.
 \tag{1}
$$
There is a probability plan on actual red edges to $I$, with **both exact marginals** $\nu,\rho$ and with
$$
 P(a,z)\le L\nu(a)u_z/\max(u_a,u_z),\qquad
       L=B h_0^d/R_0\ge B.                                      \tag{2}
$$
In particular for $D_0\le p^C$ and fixed $d$ the retained fraction and the total column rank $R_0$ are both at least $p^{-o(1)}$. There is no lower cutoff on $u_a$ or $u_z$.

**Proof.** The original floor $\alpha(F)\ge e^{-\xi}m(F)^t$ on all subsets of $A$ gives an actual stable packet with weighted inclusion $b h^t\sigma(a)/h$ there by the layer-cake separation argument in [Astra-3](astra3-balanced-receiving-laws.md). Its neighborhood on $I$ has at least its weight by saturation. Upper bound the expected neighborhood weight by summing the smaller of one and the sum of inclusion probabilities at each $z$. This gives
$$
 R(A)\ge\min(b h^t,B h^d).
$$
At the minimizer the ratio is at most one by testing the whole support. The second branch of this minimum divided by $h^d$ is **strictly larger than one**, so $b h_0^{t-d}\le1$ and the first branch applies. This proves (1).

Set arc capacities $L\nu(a)u_z/u_a$ on edges, source capacities $\nu$ and sink capacities $\rho$. For $A\subset S$ of $\nu$-mass $x>0$, both the incoming capacity from $A$ to $z$ and $\rho_z$ are at least $x^{1-d}w_z(A)/R_0$. Here $w_z(A)$ still uses the original $\sigma$. For $\rho_z$ use $\min(1,ct)\ge c\min(1,t)$ with $c=x^{1-d}$. Summing their minimum gives at least
$$
 x^{1-d}R(A)/R_0\ge x^{1-d}x^d=x.
$$
This is the full cut condition, including equality at the whole support. Flow of mass one saturates both lists of slots. Combining the actual arc bound with the source cap proves (2). In the trace-band formulation one may instead use any proved packet floor $b h^t$ and take $d=2t$; this gives $h_0\ge b^{1/t}$ with no $1/(1+t)$ loss.

## 2. Simultaneous application in the failed direction

Fix $0<r<1$, use the fixed exterior $T$, $X$, $\tau$, $L_x$ there at $K_0>5$, and put $\delta=p^{-r}$. Draw the original $I$ with $\Pr(z\in I)=m_z/u_z$. For each $x$ define the **whole set of reachable markers**
$$
 H_I(x)=\bigcup_{z\in I\cap T\cap N(x)}\big(N(z)\cap\operatorname{supp}\tau\big).
$$
The union bound and the fixed-exterior estimate (1) give
$$
 \mathbb E_I\tau(H_I(x)\cap L_x)\le p^{-K_0}.
$$
With probability $1-o(1)$ over $I$ both of the following hold:
$$
 u(I\setminus T)\le \sqrt{m(T^c)},\qquad
 m_X\{x:\tau(H_I(x))>3\delta\}\le p^{-(K_0-r)/2}.
 \tag{3}
$$
Indeed use Markov on the total excess over $L_x^c$ and on the deleted rank. When $m(T^c)=0$ the first assertion is automatic. This estimate pays the union of **all** real two-edge paths through $I\cap T$, without a factor for the number of labels in $I$.

Fix any such $I$. Let $\sigma_A$ be $\tau$ conditioned off $I$ (the index $A$ here denotes the chosen side). Let $\sigma_X$ be $m_X$ conditioned off $I$ and outside the exceptional rows of (3). These restrictions retain $1-o(1)$ since $m(I)\le K^{-1}M^{1-s}=p^{-\omega(1)}$ and both priors are polynomially dominated. Apply (1)–(2) separately to these two probabilities on the **same** $I$, with fixed $d=1/2$ and $B=2$. Use subscripts $A,X$ on the resulting quantities. In particular
$$
 \nu_A(H_I(x))\le \frac{3\delta}{h_A\tau(I^c)}
       =:e_0\le p^{-r+o(1)} \quad (x\in\operatorname{supp}\nu_X).
 \tag{4}
$$
The old $\nu_X$ support remains in the actual set carrying the original common delivery. Its width is $p^{-o(1)}$. The two normalized column probabilities can differ. Define the actual shared amount
$$
 \beta=\sum_{z\in I\cap T}\min(\rho_A(z),\rho_X(z)).
$$
The nondiscounted column weights $w_z$ of each plan are bounded by $u_z$, so
$$
 \beta\ge [R_A+R_X-1-u(I\setminus T)]_+ .                        \tag{5}
$$
This follows by summing minima on all of $I$, subtracting the discarded rank once. The use of a common reference set is essential.

If $\beta>0$, use the minimum column measure and any coupling at each column of the two actual conditional source laws there. More generally let $P$ be **any** joint sublaw of positive mass $f$ on paths $a,z,x$ through $I\cap T$ with those two edge projections dominated by the plans. With $\widehat P=P/f$ the two endpoint marginals are bounded by $\nu_A/f,\nu_X/f$. Then
$$
 I_{\widehat P}(a;x)\ \ge\ \log(f/e_0).
 \tag{6}
$$
Indeed the event $a\in H_I(x)$ has probability one in this coupling and at most $e_0/f$ under the product of its own two endpoint marginals by (4). Grouping relative entropy proves the assertion. This is a fixed-$I$ statement. Mixing out the reference set need not preserve this mutual information. The path retains the actual edges $az,zx$ but a negative $ax$ is not presumed for (6).

Consequently all constant-power failures force a single actual reference set on which either the shared mass is small or every substantial use of the shared columns has large endpoint information. For instance a common mass $f=p^{-o(1)}$ costs at least $(r-o(1))\log p$ for each fixed $r<1$. This conclusion concerns actual paths, not just paths admitted by an aggregated table of prices.

## 3. What the argument has yet to rule out

Neither (1) nor (5) forces $R_A+R_X>1$. Even if the plans share almost their whole columns, conditional concentration on sets of mass $p^{-r+o(1)}$ can pay (6). The original LOG upper bound on the information of this particular endpoint coupling needed to contradict (6) has not been established. Also the two marginal caps in (2) do not imply the three-label cap $\tau(a)m_x m_z/u_z$. Thus these are necessary costs of failure, not a proof of Strict Overlap.
