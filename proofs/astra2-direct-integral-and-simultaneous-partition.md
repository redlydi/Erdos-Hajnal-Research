# Direct estimate for the planted integral and a necessary partition at all parameter depths

**PARTIAL for Strict Overlap.** This proof uses [R35 §§1,4](astra-round35-strict-overlap-full-optimization.md) and the rectangle and original source allocation of [CP39 §§1,5](astra-cp39-directed-three-bank-deliveries.md). All prices, packets, masses and signs below are on the given owner. The new point is a lower bound for the fraction of usable markers at almost every visible center, independent of the two-packet rank surplus. On failure it gives simultaneous restrictions for the whole root allocation. The exceptional set has polynomially small original mass. We do not select one pair of donor stocks.

## Statement

Fix any constant $d\ge50$. Use the CP39 rectangle $A_0,B_0,U$ at precision $\varepsilon=p^{-100d}$ in both directions for every specified bit. The copy input is used only here. Write $\tau_A,\tau_B,\sigma$ for the three conditional original priors. Keep a required sign of polynomial planted probability, or omit its test. Write $c_0=m_A(A_0)m_B(B_0)m_{D'}(U)$, $Y=D\setminus U$, $d_i(x)=\tau_i(N(x))$ and
$$
 n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y .
$$
Here $m_A,m_B,m_{D'}$ are the original conditional probabilities before passing to the rectangle. The widths have fixed polynomial lower bounds which can depend on $d$.

Use the actual CP39 allocations at rate $\rho=p^{-4d}$ on $Y$, giving completed sets $H_Q,H_A,H_B$. Only the root allocation is needed in the positive estimate. Its rows have $|Q_x|=\rho$, $Q_x(q)\le\sigma_q/u_q$ on $xq+$ and $\sum m_x Q_x(q)\le\sigma_q$. The marker allocations have $|P_y^i|=\rho$, $P_y^i(a)\le\tau_i(a)/u_y$ on $ay+$ and $\sum m_yP_y^i(a)\le\tau_i(a)$. These are the directed tariffs.

The following alternative holds eventually. Either
$$
 \mathbb E_R[{\bf1}_{\rm sign}J]\ \ge\
 \tfrac14 c_0 m(U)\, p^{-84d-1},                                      \tag{1}
$$
with an actual six-label sublaw as proved below, or the following partition exists. Apart from a subset of $Y$ of mass at most $p^{-1/5}$,
$$
 Y=E_Q\ \dot\cup\ E_A\ \dot\cup\ E_B,\qquad
 E_Q=Y\setminus H_Q,\quad E_i\subset H_Q\setminus H_i .
$$
There are fixed trims $U',A',B'$ losing at most $p^{-3d}$ of each prior. With $S_A=A',S_B=B'$ one has
$$
 \sum_{q\sim x,\ q\in U'}\sigma_q/u_q<2\rho\quad(x\in E_Q),\qquad
 \tau_i(S_i\cap N(x))<2\rho u_x\quad(x\in E_i).                    \tag{2}
$$
For each marker side there is **also** the reverse bound
$$
 n(a,E_i)\le p^{-29d}\qquad(a\in S_i).                            \tag{3}
$$
The following more extensive restriction holds on the same partition. The sets $E_i$ are unions of $O_d((1+\log p)^2)$ pieces $T$. On each, $d_i(x)<p^{-8d}$. Denote the other side by $j$. For a constant $r_j$ on this piece, either $d_j(x)\in[r_j,2r_j]$ or $d_j(x)<r_j=p^{-8d}$. Define
$$
 Y_j(T)=\{y\in Y:d_j(y)\le p^{1/32}r_j\},\qquad
 Z(T)=\{y\in Y_j(T):m(N(y)\cap T)\ge p^{-2d}\}.
$$
Every $x\in T$ satisfies, with the **original untrimmed** marker prior,
$$
 \tau_i\{a:n(x,N(a)\cap Y_j(T))\ge p^{-32d}\}<p^{-8d+1/16}.       \tag{4}
$$
Every $a\in S_i$ satisfies $n(a,\bigcup_{T\subset E_i} Z(T))\le p^{-29d}$, where the union uses the pieces above. We may choose $T\subset Z(T)$ by pruning. No restriction on $d_i(y)$ is imposed on the eligible donors in (4).

In particular (1) follows if the root-completed centers with **both** $d_A,d_B\ge p^{-8d}$ have mass greater than $p^{-1/5}$. This conclusion has no income or price-age hypothesis. Compare [CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md), where a visible obstruction could still use a sparse cut between different stocks. Here visibility refers specifically to the centers.

## Direct evaluation at one physical center

Remove from $H_Q$ the labels with either $d_i>p^{-1/3}$ at cost at most $2p^{-2/3}$ by the original sparse cap and averaging. Group the remainder by both incidence bands. On each coordinate use $[0,p^{-8d})$ and dyadic bands starting at $p^{-8d}$. Write $r_i=p^{-8d}$ on the first band and take the lower endpoint otherwise. The first band is called dark. Use $Y_j=\{y\in Y:d_j(y)\le p^{1/32}r_j\}$ throughout the band pair. In particular every center in the pair belongs to both eligible sets.

At $x$ put $h=p^{-32d}$, $L_i=p^{1/16}r_i$ and
$$
 B_i(x)=\{a:n(x,N(a)\cap Y_j)\ge h\}.
$$
Call $i$ successful if $\tau_i(B_i(x))\ge L_i$. Whenever both sides succeed, on each side take a submeasure of $\tau_i$ supported on $B_i(x)$ of mass $L_i$. Given its marker $a$, use the native row on $N(x)\cap N(a)\cap Y_j$ scaled down to mass $h$. Multiply the two measures with $m_x Q_x(q)$ at this same $x$ before any further filtering.

In the normalized product, a side-$i$ marker hits $x$ with probability at most $2r_i/L_i$. It hits the foreign donor with probability at most $p^{1/32}r_i/L_i$, since that donor was restricted using coordinate $i$. It misses $q$ with probability at most $\varepsilon/L_i$ by the per-$q$ bound. A wrong marker sign costs at most $\varepsilon/L_A$ by conditioning on the second marker. These bounds sum to $o(1)$ uniformly. The surviving law $F$ has mass at least
$$
 \tfrac12\rho h^2 p^{-16d} m(\text{doubly successful centers}).
$$
All required bits now hold. The distinct words and the disjoint banks force distinct labels. No sign between donors is used.

For fixed $a,b,q,x$ sum the two arms, relaxing each to its actual private word. Their factors are at most the respective marker priors times $\min(1,n(x,P_{ab}))$ and $\min(1,n(x,R_{ab}))$, by the entry caps and row masses. This leaves $m_x Q_x(q)$. The integrated cap and the original planting denominators give $F_{abq}\le\Pi/c_0$. Summing $Q_x$ on the actual common spoke gives at most $\min(1,n(x,Q_{ab}))/m(U)$. Also $R(a,b)\ge(1-2\varepsilon)c_0\tau_A(a)\tau_B(b)$ on the rectangle by the two per-marker root bounds. Hence
$$
 \mathbb E_R[{\bf1}_{\rm sign}J]\ge(1-2\varepsilon)c_0 m(U)|F|.
$$
This proves (1) if the doubly successful centers have mass at least $p^{-1}$. In particular the argument estimates the numerical integral, including the clip at fixed markers. It does not infer that estimate from an atom-power marginal.

## Why a visible coordinate succeeds on almost all of its band

Fix a band pair and one nondark coordinate $i$. Suppose the set $S$ of failures for this coordinate in this pair has $w=m(S)\ge p^{-1/4}$. Set $r=r_i$ and draw
$$
 k=\lfloor p^{1/16}\rfloor\quad\text{independent batches of}\quad
 b=\lfloor p^{-3/16}/r\rfloor
$$
independent markers of law $\tau_i$. Here $r\le p^{-1/3}$ so rounding loses at most a factor two. In batch $l$ retain each $x\in S$ seeing a marker in this batch if no marker in any other batch belongs to $N(x)\cup B_i(x)$. Call the result $W_l$. They are pairwise disjoint. A hit has probability at least $1-(1-r)^b\ge p^{-3/16}/4$ eventually. Independent of that batch, the exclusion probability from all other batches is at most
$$
 kb(2r+p^{1/16}r)=O(p^{-1/16}).
$$

For precision, let $X_l$ be the mass hit before exclusions. Replacing one marker can change this mass by at most $2/p$ and the expected absolute change is at most $4rw$, by averaging the old and new trace masses on $S$. The independent-coordinate variance inequality gives
$$
 \operatorname{Var}X_l\le 4brw/p .
$$
Indeed, successively reveal the entries and sum variances of the martingale increments. Each is bounded by half the expected squared change upon independent replacement, by conditional Jensen. Dividing by the squared expectation gives $O(p^{3/16}/(pw))=o(1)$. The expected excluded mass is $o(\mathbb E X_l)$ by independence and the uniform exclusion estimate. Chebyshev and Markov therefore imply that each batch retains at least $wp^{-3/16}/16$ with probability $1-o(1)$. By expectation some outcome has at least $k/2$ such batches. No independence of their final sets is assumed.

Each retained set has mass at least $p^{-1/2}$ eventually. For different retained batches and $x\in W_l$,
$$
 n(x,W_f)\le b h\le p^{-24d}\qquad(f\ne l).
$$
Indeed $W_f$ is covered by the neighborhoods of its sampled markers inside $Y_j$, and every one of these markers lies outside $B_i(x)$. The exclusion was made at the actual center, before choosing any stable set.

For completeness a real stable packet on each such $W$ can have weighted incidence $\gamma_W m_W$ with $\gamma_W=(1-s)K m(W)^s=p^{-o(1)}$. In fact for a nonnegative test $f$ let $M_f=\max_I\sum_{x\in I\subset W}u_x f_x$ over stable sets. R35 (3) and $\omega\le1$ give $M_f\ge zK m(W)^s m_W(f\ge z)^s$ for $z>0$. Integrate the minimum of one and $(M_f/(zK m(W)^s))^{1/s}$ to get $M_f\ge\gamma_W\int f\,dm_W$. Separation of the downward closed convex hull gives the packet.

Take these packets independently. For each cross edge of sampled labels delete its endpoint in the earlier batch. At $x$ the probability of conflict with a later batch $f$ is at most $\gamma_{W_f}p^{-24d}/m(W_f)$. Thus the total expected deleted weight is at most $k^2p^{-24d+1/2}=o(1)$. The remaining stable union has expected weight at least $(k/2)p^{-o(1)}-o(1)>1$, impossible. This many-set argument is why no inequality of the form $\gamma_T+\gamma_W>1$ is needed here.

## The simultaneous partition and extension to neighboring vertices

Assume (1) fails. Discard the doubly successful centers and the failures of any nondark coordinate in each band pair. The preceding argument bounds the latter total by $O_d((1+\log p)^2 p^{-1/4})$. Assign each remaining center to one failed dark coordinate, breaking ties in a fixed order. This proves (4) on each resulting piece, and gives
$$
 \int \min(1,n(x,N(a)\cap Y_j))\,d\tau_i(a)
 \le p^{-8d+1/16}+h \le p^{-7d}.                               \tag{5}
$$
In a piece assigned to $i$, let $V_0$ be the subset also in $H_i$. The original row and integrated caps give for each $x$ in this piece
$$
 \rho\,m(N(x)\cap V_0)
 =\sum_a\sum_{y\in N(x)\cap V_0}m_y P_y^i(a)\le p^{-7d}.
$$
Indeed for a fixed $a$ the sum is at most $\tau_i(a)$ and at most $\tau_i(a)n(x,N(a)\cap Y_j)$, since $V_0\subset Y_j$. If $m(V_0)\ge p^{-d}$, R35 (3) on $V_0$ supplies an open row of mass at least $m(V_0)^{1+s/\xi}/(ep)>p^{-3d}$, impossible. Discard $V_0$.

Within each remaining piece remove vertices with current internal open mass below $p^{-2d}$ until none remain. The removed set has mass less than $p^{-d}$. Indeed if its mass is $w\ge p^{-d}$, the removal order bounds its unordered edge mass by $wp^{-2d}$. In contrast, removing maximum open rows in that set until half its mass is gone gives at least $(w/2)^{2+s/\xi}/(ep)$ by R35 (3), a contradiction. Both arguments use the stipulated tiny-atom bound. The surviving pieces $T$ satisfy $T\subset Z(T)$. All discarded mass, including the initial high-incidence discard, is at most $p^{-1/5}$ eventually.

For each $T$ trim side $i$ markers for which
$$
 m\{x\in T:n(x,N(a)\cap Y_j)\ge h\}>p^{-4d}.
$$
By (4) their $\tau_i$-mass is at most $p^{-4d+1/16}m(T)$. For a surviving marker integrate $n(x,N(a)\cap Y_j)$ over the nonexceptional $x\in T$. The result is at most $h$. Each $y\in N(a)\cap Z(T)$ contributes at least $(p^{-2d}-p^{-4d})m_y/u_y$ to that integral. Thus
$$
 n(a,Z(T))\le 2p^{-30d}.
$$
Sum over pieces for the desired union bound. Finally intersect the trims with the CP39 final residual trims, losing at most $2\rho$ more per bank. Each cold row at termination has residual tariff below $\rho$, subsequent residuals only decrease, and the final trim keeps at least half the original density pointwise. This proves (2) and the total trim costs, and completes (3).

## Full original ranks after one more trim

There is a stronger way to charge the reverse bound than testing flat packets. Set $\delta=p^{-d}$. For a marker side put $Z_i=\bigcup_T Z(T)$ over the pieces of $E_i$. Choose **one true maximizing stable set** $I_i$ in $S_i$ of weight $a_i=\alpha_u(S_i)$. Put $f_y=u(I_i\cap N(y))$. By interchanging the two sums in the reverse estimate,
$$
 \sum_{y\in Z_i}m_y f_y/u_y
 =\sum_{a\in I_i}u_a n(a,Z_i)\le p^{-29d}a_i.
$$
Remove from $Z_i$ the labels with $f_y>\delta u_y$, losing mass at most $p^{-28d}$. Call the result $V_i$. For **every** stable $J\subseteq V_i$, the actual union $J\cup(I_i\setminus N(J))$ is stable and has weight at least $(1-\delta)u(J)+a_i$. Consequently
$$
                 (1-\delta)\alpha_u(V_i)+a_i\le1.               \tag{6}
$$
This uses the fixed maximizer on the source, so no union over maximizers is needed. It gives a bound for all stable sets of the enlarged receiving region at once.

For the root direction set $V_Q=E_Q$. Use a maximum stable $I$ in $V_Q$ and put $g_q=u(I\cap N(q))$. Now (2) gives
$$
 \sum_{q\in U'}\sigma_q g_q/u_q\le 2\rho u(I).
$$
Remove from $U'$ those $q$ with $g_q>\delta u_q$, losing at most $2p^{-3d}$ of $\sigma$. Write $S_Q$ for what remains and $a_Q=\alpha_u(S_Q)$. Appending the part of $I$ compatible with each stable set on $S_Q$ gives
$$
                  \alpha_u(V_Q)+(1-\delta)a_Q\le1.              \tag{7}
$$
Thus the three actual sets $V_i$ cover all but $O(p^{-1/5}+p^{-c}+p^{-1})$ original mass. They may overlap. All three source ranks satisfy $a_i\ge K m(S_i)^s=p^{-o(1)}$. In particular **each** saturated stable packet $J$ spends at least $1-\alpha_u(V_i)$ of its weight outside $V_i$ for every $i$. These are simultaneous inequalities on the very same packet. The three expenses need not be disjoint.

## Optimizing the LOG comparison over the actual cover

Ignore empty $V_i$. For each nonempty one use
$$
 L_i^*=-\log[\alpha_u(V_i)\omega_v(V_i)],\qquad
 L_i^*\ge
 \begin{cases}
 -\log((1-a_i)/(1-\delta))-\log\omega_v(V_i) & i=A,B,\\
 -\log(1-(1-\delta)a_Q)-\log\omega_v(V_Q) & i=Q .
 \end{cases}                                                       \tag{8}
$$
For every nonempty $V_i$ the two restrictions of the original prices divided by the respective ranks are feasible. Use the actual Euler mixture $\theta$ of R35 (1). For every probability $\nu$ on $V_i$, including ones on smaller supports, the original proper-support comparison requires
$$
 \eta+L_i^*+\xi(p\mathbb E_\nu\theta-1)
 \ \le\ sD(\nu\Vert m)+\xi\log(p y_{\operatorname{supp}\nu}(\nu)).
                                                                    \tag{9}
$$
Indeed evaluate the score with these divided prices, including the $sH(\nu)$ term. The support is proper since it lies in $Y$. In particular no width assumption on $\nu$ has been used in (9).

Two ways of testing the same comparison are useful. First, for each $b>0$ there must exist a single convex mixture $R_i$ of the actual sparse open rows centered in $V_i$ and the singleton rows there such that
$$
 \sum_{y\in V_i} m_y
 \exp\left(\frac{\eta+L_i^*-\xi\log b+
                 \xi p(\theta_y-R_i(y)/b)}{s}\right)\le1 .        \tag{10}
$$
For the proof use $z=p\max_R\mathbb E_\nu R$, an upper bound for $p y_{\operatorname{supp}\nu}(\nu)$, and $\log z\le\log b+z/b-1$ in (9). The resulting maximum over $\nu$ of the minimum over row mixtures of
$$
 \eta+L_i^*-\xi\log b+\xi p\mathbb E_\nu(\theta-R/b)-sD(\nu\Vert m)
$$
is nonpositive. Both simplexes are compact, the expression is continuous, concave in $\nu$ and affine in $R$. Finite-dimensional minimax interchanges the extrema. Maximizing over $\nu$ now gives $s$ times the logarithm in (10), by normalizing the displayed summands. In particular failure of (10) at one $b$ gives a strictly profitable proper-support LOG test. The mixture may depend on $i,b$.

Second, put $V_* = V\setminus\bigcup_i V_i$. Split the original mass by any fractions $\lambda_i(y)$ summing to one at each label and supported on its available sets, including $*$ on the remainder. Put $w_i=\int\lambda_i\,dm$, $\nu_i(y)=m_y\lambda_i(y)/w_i$, omitting zero weights. Use $L_*^*=0$. Summing (9) with these weights cancels the activity term exactly. If there is a remainder, it is proper because the cover has mass $1-o(1)$. We obtain the simultaneous restriction
$$
 \eta+\sum_i w_iL_i^*
 \le s\left[H(w)-\sum_y m_y H(\lambda(y))\right]
    +\xi\sum_i w_i\log\!\left(p y_{\operatorname{supp}\nu_i}(\nu_i)\right).
                                                                    \tag{11}
$$
This holds for every splitting, with both prices and all radius costs. For example $p y_i\le1/w_i$ gives the weaker upper bound $tH(w)$. The entropy rebate and the actual radii can improve that bound. The proof uses a weighted average of actual proper-support scores. Strict violation guarantees a profitable support, without claiming that separately normalized prices on overlapping regions can be pasted together on $V$.

## Audit of the remaining inference

For a fixed actual stable set $I\subset E_i$, (2) also gives $\tau_i(S_i\cap N(I))\le2\rho u(I)$. This is a prior bound. One cannot charge an arbitrary maximizing set on the marker bank at this prior without a further argument. Equations (6) and (7) instead use the opposite orientation of each available bound and one actual trim.

The numerical sizes alone do not contradict (10) and (11). To check the sign and scale, take just the scalar data $\xi=1/n$, $s=1/n^2$, $\log p=n^4$, $\eta=K$, $a_i=2K$, $\alpha_u(V_i)=1-2K$, $\omega_v(V_i)=1$. Take three disjoint equal masses $w=(1-p^{-1/2})/3$ and remainder $p^{-1/2}$. Put $p\theta=1$, $pR_i=1/w$ throughout each corresponding cell, and $p y_i=1/w_i$ for each conditional distribution. These numbers meet (6) and (7). For (10) the tightest right side of
$$
 \eta+L_i^*\le s\log(1/w)+\xi(\log b+1/(wb)-1)
$$
occurs at $b=1/w$ and equals $t\log(1/w)$. This exceeds $K-\log(1-2K)$ for large $n$. The only splitting in (11) gives upper bound $tH(w_A,w_B,w_Q,w_*)$, again sufficient. This checks only scalar inequalities. It supplies neither an actual row mixture nor an R35 graph, and cannot disprove the theorem.

One can make $d$ as large as any fixed constant before choosing the rectangle. The rectangle and the partition can change with $d$. In (4) the donor must see at most $p^{1/32}r_j$ of the other prior. The restriction is essential to the cross-sign calculation. A vertex outside this region may carry the entire available return. Also, even a very small ordinary return into $T$ need not control a native return there. The hypotheses do not give a polynomial lower bound for $u_y$.

A sufficient missing implication for full closure is that the original proper-support comparisons for all priors and both prices exclude this simultaneous partition for at least one such rectangle and a fixed $d$ on every putative failure sequence. Alternatively one could use the donors omitted from (4) to obtain the numerical bound. The remaining issue is to use the physical incidences, beyond the scalar sizes, to force a violation of the original optimizer or a successful law at low income. The proof therefore closes the two-visible-center case at arbitrary depth and constrains all remaining centers, but leaves the general theorem open.
