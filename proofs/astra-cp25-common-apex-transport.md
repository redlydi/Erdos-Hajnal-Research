# CP25. Actual stars with a diffuse anchor law and a necessary trace error

**PARTIAL for EH.** Use the stabilized class and forbidden relaxed lifts of [CP16](astra-cp16-local-scale-lift-test.md) §1, fixed before optimization. The conclusion below applies to arbitrary overlapping banks, including balls too small for a polynomial mass bound. It concerns a single common apex. It makes no assertion about any preassigned list of k banks.

Use R219, positive sparse sign, $q=s-2\tau$, $p=1/d$. Fix $L>2$, $A=\{c_i^+,c_i^-\ge p^{-L}\}$, $K=e^{-2\xi-2\tau}p^{-\xi-2L\tau}$. Alternatively use R35 alone with $q=s$, $A=V$, $K=e^{-\xi}p^{-\xi}$, $p$ its row parameter. In each proof $w$ is its own stable price, $N$ open positive adjacency. Both derivations use
$$
 \alpha_w(B)\ge K m(B)^q \quad(\varnothing\ne B\subseteq A),\qquad
 M=\max m_i\le p^{-(1-o(1))/q},\qquad \Pr_{m\otimes m}(x\in N[a])\le 2/p.
$$
Here the first follows from (16.1) and opposite rank at most one. For R219 use (15.1) and the definition of $d$. For R35 use its atom and row bounds. All asymptotics are along the CP16 hard sequence. Write $T$ for the present unliftable index in this orientation and $\delta>0$ for its omission exponent. Fix an integer $h>8$ with $h\delta>8$.

## 1. A conditional Hall kernel with two native caps

Let $\pi(a,y)$ be any law on $A^2$ with both marginals at most $2m$ and $\pi(y\mid a)\le D m_y$. Put $e=(1-q)K D^{-q}$. For each anchor $a$ there is an actual random stable packet $I_a$ with weighted inclusion $w_y\Pr(y\in I_a)=e\pi(y\mid a)$. Indeed for nonnegative $f$ with stable budget $R$ at prices $wf$, the rank bound on $\{f\ge t\}\cap A$ gives
$\pi(f\ge t\mid a)\le\min(1,D(R/(Kt))^{1/q})$. Integrating gives $e E[f\mid a]\le R$. Separation of the downward-closed convex hull of weighted packet indicators proves the assertion.

Independently draw a tight old packet $J$, $w(J)=1$ and $w_x\Pr(x\in J)=m_x$. Match the entire weight of $I_a$ into capacities $w_x$ on $J$ along **closed** positive contacts. Indeed for any $U\subseteq I_a$, the union of $U$ with $J\setminus N[U]$ is stable, so $w(U)\le w(J\cap N[U])$. Capacitated Hall applies. Average the flows to get $F_a(x,y)$ with
$$
 \sum_x F_a(x,y)=e\pi(y\mid a),\qquad \sum_y F_a(x,y)\le m_x,\qquad
 F_a(x,y)\le\frac{m_x e\pi(y\mid a)}{\max(w_x,w_y)}.           \tag{25.1}
$$
The last inequality uses independence before matching and the bound $\min(w_x,w_y)$ when the two labels occur.

Choose $x$ with its old law **once**. At that $x$ form the subprobability
$$
 P_x(a,y)=\pi_1(a)F_a(x,y)/m_x
$$
and erase $x\in N[a]$ and $y=x$. The resulting measure is denoted by $P'_x$, of mass $t_x$. There is just one unit of capacity, since the anchor coefficients sum to one. In particular every retained pair has $xa-$ and $xy+$ and has three distinct labels. Its anchor marginal is bounded by $2m$, its helper marginal pointwise by $2e m_y/w_y$, and
$$
 \sum_x m_x P'_x(a,y)\le e\pi(a,y),\qquad
 E_m t_x\ge e-4/p-2e K^{-1}M^{1-q}.                         \tag{25.2}
$$
For the diagonal use (25.1), $\pi_2(y)\le2m_y$ and $w_y\ge K m_y^q$. No contacts outside a prescribed set can be assumed available inside it. If a further indicator is required, its rejected measure must be subtracted from (25.2).

## 2. Simultaneous stars and cross signs

Suppose $e\ge 16/p$. Then $E t_x\ge 2e/3$ eventually. On $X=\{x:t_x\ge e/3\}$, of old mass at least $e/3$, sample $n=\lfloor p^h\rfloor$ independent pairs from $P'_x/t_x$ **with the same x**. The anchors have density at most $6/e\le p$ against $m$. The maximum helper atom is at most $6 K^{-1}M^{1-q}$. Repeated helpers therefore have probability $o(1)$ uniformly, and helpers cannot equal any anchor by the signs at $x$.

The anchor sample has distinct labels and homogeneous number at most $3p^5$ with probability $1-o(1)$ uniformly. On R219 this is the sample estimate in [CP15](astra-cp15-energy-atoms-and-shared-histories.md) §2 with $B=1$. On R35, any residual of conditional anchor mass $>p^{-3h}$ has prior density at most $p^{3h+1}$. On it (2) with unchanged prices gives $y\ge e_{\rm nat}^{-1}p^{-1-(3h+1)q/\xi}\ge p^{-3}$, where $e_{\rm nat}=\exp(1)$. Atoms cannot supply it. The same replay records at most $1+3hp^3\log p<p^4$ positions in either sign, with union error at most $2(n+1)^{\lceil p^4\rceil+1}p^{-2h\lceil p^5\rceil}$ plus collisions. Thus this conclusion needs no energy-owner transfer.

On that event form an error graph on the $n$ pairs by joining two indices if either directed bit $y_i a_j$ disagrees with $a_i a_j$. Every independent set of indices has $T$-free anchors. Otherwise those very pairs with $x$ are a forbidden relaxed lift, including all required cross signs. Hence each independent set has order at most $(3p^5/c)^{1/\delta}$ by the omission bound $c N^\delta$, in particular less than $n/2$. The error graph must have at least $n/2$ edges, since removing one endpoint per edge leaves an independent set.

For two independent pairs at this same $x$ let $d_x$ be the probability of the directed error $ya'\ne aa'$ in adjacency bits. The expected number of undirected errors is at most $n(n-1)d_x$. Consequently $d_x\ge1/(4n)$ uniformly on $X$. This is an actual joint conclusion, with arbitrarily many polynomially sampled spokes and all apex signs.

## 3. No cheap diffuse smoothing of the actual rows

Write $\Delta(a,y)=m(N(a)\triangle N(y))$. The unnormalized second anchor marginal is at most $2m$, so
$$
 \frac{1}{4n} E[1_X t_x^2]\ \le\ E[t_x^2d_x]\ \le\ 2e E_\pi\Delta(a,y).
$$
Take $d_x=0$ at zero mass. By (25.2), $E[1_X t_x]\ge e/3$. Thus
$$
 \boxed{ E_\pi\Delta(a,y)\ \ge\ e/(72p^h)\quad\text{if }e\ge16/p.}  \tag{25.3}
$$
For example a partition of a region of mass at least $1/2$ inside $A$ into cells of mass at least $p^{-\beta/q}$ for any fixed $0<\beta<1$ qualifies by sampling a random old label there followed by an independent conditional cell mate. One has $e\ge p^{-\beta-o(1)}$. Such a partition cannot have all within-cell trace diameters below $p^{-h-2}$. The allowed cell width is far below every fixed inverse polynomial. The argument also permits non-partition smoothing, with no bound on how many banks contain the same helper.

The first missing implication on this route is to construct a channel with smaller error, or repair enough of the directed disagreements on the same stars. Large error is consistent with all estimates made here. No preassigned rooted private-sign test (106.5) has been inferred. There is no global EH claim.
