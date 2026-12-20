# Round 32 · Strict overlap and the limits of inherited rank

**OBSTRUCTION.** There is an obstruction to deriving the requested conclusion from the numerical and matched-law hypotheses of [Round 31 §1](astra-round31-strict-overlap-closure.md) alone. It occurs on a single regular prime graph with both matched laws, the full product floor on **every** subset, the two-sign degree floor and the original stationarity equation. Even the supremum of the common mass over all choices of physical kernels is zero. The example fails a specific comparison with a proper induced support. The strict-overlap question for the actual minimum-support optimizer remains open.

Two positive results on the actual optimizer accompany the obstruction. The [common-mass argument](../notes/astra-round32-common-apex-mass.md) gives a joint six-label law in a specified rank range when at least one private wing has ordinary width on enough histories. The [rank argument](../notes/astra-round32-rank-contradiction.md) settles **literal existence** throughout that rank range, including the case of two thin private wings. Its last step uses a single clique and a sequence of nested restrictions of actual marker traces. Literal existence alone gives no uniform polynomial mass.

## 1. Questions with different quantifiers

Use a finite simple graph, a positive probability $\mu$, $m_z=\mu(z)$, $M=\max m_z$ and positive vertex weights $u,v$. Let $\alpha(U)$ be maximum $u$-weight of a stable set in $U$, $\omega(U)$ maximum $v$-weight of a clique and $P(U)=\alpha(U)\omega(U)$. The sparse sign is fixed. Write
$$
t=s+\xi,\qquad \lambda=s/\xi,\qquad K=e^{-\xi}p^{-\xi},\qquad
g(w)=e^{-\xi}w^s\max(w,1/p)^\xi .
$$
Here $p\to\infty$, $s,\xi,\lambda\to0^+$. The inherited hypotheses used in the two positive results are
$$
\begin{gathered}
\alpha(V)=\omega(V)=1,\quad \mu(N(z))\le1/p,\quad
M\le p^{-(1-o(1))/s},\quad u_zv_z\ge K m_z^s,\\
P(U)\ge g(\mu(U)),\qquad
y_U\ge e^{-1}p^{-1}\mu(U)^\lambda\quad(\varnothing\ne U\subseteq V),\\
u_z\Pr(z\in I)=m_z=v_z\Pr(z\in C).
\end{gathered} \tag{1}
$$
Here $I,C$ are drawn from laws on actual saturated stable sets and cliques. The regularizer $y_U$ is the maximum of the largest conditional atom and the smaller of the two maximum conditional open degrees in $U$. These are consequences of the [entropy optimizer, §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md). A separate property of that optimizer is comparison against **all priors on all proper induced supports** for the score
$$
\Psi(G,\mu)=\exp\{q(sH(\mu)-D_s(G,\mu)-D_c(G,\mu))\}/y_V^{q\xi}.
\tag{2}
$$
$D_s,D_c$ are the minimum negative mean log weights under their respective unit budgets. The optimizer has $\Psi>1$, maximizes its score at this support and has proper-support scores at most one. The [rank note](../notes/astra-round32-rank-contradiction.md) derives the additional test used below. In the companion notes $H$ is a fixed width exponent, distinct from a forbidden graph.

Take disjoint banks $A,B\subseteq V\setminus D$ of masses at least $p^{-D_*}$, $\mu(D^c)\le p^{-c}$, and $D'\subseteq D$ of mass at least $p^{-\beta}$. Each $Y_0\in D'$ sees fractions at least $p^{-h}$ in both conditional bank priors. All four exponents are fixed, with $c>0$ and $D_*,\beta,h\ge0$. Plant $Y_0$ with law $\mu_{D'}$ and draw $a,b$ independently given $Y_0$ from the positive bank fibers. Write $Q_{ab},P_{ab},R_{ab},X_{ab}$ for the cells of $D$ with literal bits $11,10,01,00$ on these two labels. This use of $P_{ab}$ is separate from the rank product $P(U)$.

A successful record uses one $x\in X_{ab}$ and one neighbor of $x$ in each of $Q_{ab},P_{ab},R_{ab}$. The three donors need no pairwise signs. The marked pair keeps its original sign. No other default or replacement is asserted. For given signed arm kernels the maximum amount that can be coupled on an identical apex over the same base histories is
$$
\mathcal M=\mathbb E_{Y_0,a,b}\sum_x\min_{i=+,1,2} k_i(x).
$$
Indeed, each joint mass is bounded by the three submarginals. Conversely take their pointwise minimum and multiply the three conditional donor laws there. This uses only histories with positive minimum. Write $\mathcal M^*$ for the supremum over admissible kernels. Vanishing for a chosen triple need not imply vanishing of the supremum. In the example below every physical record fails before imposing any capacity ceilings.

## 2. Separation theorem

**Theorem 1.** There is a sequence satisfying (1) and the planted hypotheses with $D_*=\beta=12$, $h=0$, $c=1$. The graphs are regular, prime, have uniform prior, and the original weights solve both fixed-prior entropy problems exactly. They satisfy (2) with score greater than one and the first-order stationarity identity with a single active-row mixture. They even satisfy $\lambda\log p/\log\log p\to\infty$.

For **every** planted pair the common and both private wings have ordinary mass at least $p^{-12}$. There is no corner. Consequently $\mathcal M^*=0$ and all the three-wing integrals $J_d$ vanish identically, for every fixed $d$. No strict original-weight contradiction follows from these assumptions. In particular any universal proof using only (1), the planting assumptions and consequences of those hypotheses, including any number of correct packet or flow operations, would give a false implication.

The sequence violates minimum support. A specific proper induced set with its conditional prior has score strictly higher than the whole graph. The construction also has no fixed forbidden induced graph. It gives no counterexample to the full optimizer or to Erdős–Hajnal.

### Parameters

Use integer $p\to\infty$ and put
$$
L=\log p,\quad Z=L^{3/2},\quad d=1/p,\quad
r=6\lfloor L^{1/6}/6\rfloor,\quad \delta=r^{-1/2},\quad
\epsilon=1/\log L,\quad \xi=1/\sqrt{\log L}.
$$
Ignore finitely many initial terms. Let
$$
m=3rp^{10},\qquad \ell=\lceil 2(1+\epsilon)Z/d\rceil,\qquad
k=\lceil 2(1+\epsilon)Z/L\rceil .
$$
There are $m$ equal cells of size $n_0$, the smallest multiple of $6p\ell k$ at least $e^Z/m$. Put $n=mn_0$, so $\log n=Z+o(1)$. Choose
$$
s=\frac{\log(3r\ell k)-\xi L+1/\log n}{\log n},
\qquad q=\xi^{-1/2}.
\tag{3}
$$
Then $s\sim L^{-1/2}$, $\lambda\sim\sqrt{\log L/L}$ and $q\to\infty$ while $qs,q\xi\to0$. In particular $s\log n=(1-o(1))L$. Here $r$ counts cells. The entropy coefficient is $qs$.

### The three kinds of cell pairs

Red cell pairs have all edges absent. Blue cell pairs have all edges present. All other pairs are called gray. Three individual cells $A,B,Q$ form a blue triangle. The ordinary cells have types $X,W,F$. First partition all cells into $3p^{10}$ red cliques of size $r$ as follows.

* Three groups contain one of $A,B,Q$ and $r-1$ distinct $F$ cells apiece.
* Each other group contains one $X$, one $W$ and $r-2$ cells of type $F$.

Thus $|X|=|W|=3p^{10}-3$ in cell counts. Color every $X,W$ pair red. Among ordinary cells $A$ can have edges only to type $W$, $Q$ only to type $X$, and $B$ has no edges to type $W$. Color these exclusions red. Retain the three original red groups. All $A,W$ and $Q,X$ pairs are gray.

Within each ordinary type make a partition into blue triples avoiding previous red pairs. This is feasible directly. For $X,W$ there are no internal red pairs yet. For $F$, list cells consecutively by red group and form triples at offsets $0,|F|/3,2|F|/3$ from each position of the first third. No group spans such a distance.

Add red cliques of size $r-2$ inside $F$, size $r/3$ inside each of $X,W$, and blue triangles within each type. Choose them so that **every** subset of any one type of size at least
$$
m\exp(-(\log L)^2) \tag{4}
$$
contains an added clique of each indicated color. They may be chosen so that no extra monochromatic triangles arise outside a single planted group within a type, with added degree at most $p^{1/3}$ per cell. The [independent audit, §1](../notes/astra-round32-independent-audit.md) proves these assertions. No other pairs are colored.

The largest blue clique has size three. The largest red clique has size $r$. To verify the latter, a red clique using $F$ and $X$ or $W$ lies, on its ordinary cells, in a single original group since these cross-type red pairs are only the assigned ones. One using only ordinary cells from $X,W$ has size at most $2r/3$. Within $F$ the bound is $r-1$. At most one special cell can be added. An ordinary clique of size $r$ must contain both $X$ and $W$ in a nonspecial original group. It cannot be enlarged by $A$ or $Q$, or by $B$. On deleting all $X$ and the three special cells, the remaining red clique number is at most $r-1$.

### Edges on the actual labels

Within each cell tile its labels into rectangular arrays of $k$ rows of length $\ell$. Plant each row independent and each column a clique. Two different labels cannot share both. Other within-cell pairs are gray. Independently give each gray pair a uniform random number in $[0,1]$. Its reference probability $d_e$ is $d$ except on $A,W$ and $Q,X$, where it is $dm/|W|$ and $dm/|X|$ respectively. Here $|X|,|W|$ count cells. Force the edge below $(1-\delta)d_e$, forbid it above $(1+\delta)d_e$ and allow either decision in between.

The [audit, §§2–5](../notes/astra-round32-independent-audit.md) proves that a single realization can be completed to degree exactly $n/p$ on all labels with the following simultaneous properties. Denote ordinary cardinality ranks by $\alpha_0,\omega_0$.

1. $\alpha_0(G)=r\ell$, $\omega_0(G)=3k$, with partitions of the entire graph into maxima of each kind. On the restriction obtained by deleting $X,A,B,Q$ one has $\alpha_0\le(r-1)\ell$.
2. In any one cell every subset of size at least $n^{0.4}$ has both cardinality ranks at least $0.3\ell,0.3k$ respectively. For size at least $n_0\exp(-(\log L)^2)$ the bounds improve to $(1-O(\epsilon))\ell,(1-O(\epsilon))k$.
3. Every subset of size $j\ge Z^{20}$ has independence number at least $c_1\min(p/r,j^{1/6}/\log n)$ for an absolute $c_1>0$. Every subset of mass at least $p^{-1/10}$ has mean internal degree at least $0.44/p$ times its size.
4. The graph is prime. For any fixed finite list of induced graphs all its members occur for sufficiently large choices, and the sequence may be chosen by diagonalization.

All coloring and completion decisions concern actual graph edges. The following calculations use a single completed graph.

## 3. Checking every inherited inequality on the example

Use $\mu_i=1/n$, $u_i=1/(r\ell)$, $v_i=1/(3k)$. Pick a uniformly random class from each of the two maximum partitions. Its inclusion probabilities are $r\ell/n$ or $3k/n$. This proves both matched laws exactly. For any feasible competing stable weights $u'$, averaging over this law gives $\mathbb E_\mu(u'/u)\le1$. Jensen proves optimality of $u$ at the fixed prior. The clique proof is identical. The regularizer is $1/p$, and all sparse rows are active. Their uniform mixture has $\theta_i=1/p$ for every label by regularity. Thus (3) gives
$$
q(s\log(1/m_i)+\log(u_i v_i))
=\log\Psi+q\xi\log(1/p)-q\xi+q\xi p\theta_i,
\qquad \log\Psi=q/\log n>0.
$$
This is first-order stationarity including the degree term. No sufficiency of this condition for joint optimization is assumed.

For a nonempty actual subset $U$ let $w=j/n$, $j=|U|$. When $w\le1/p$, the desired product bound in cardinality units is exactly
$$
\alpha_0(U)\omega_0(U)\ge e^{-\xi-1/\log n}j^s.                 \tag{5}
$$
For $j\le Z^{20}$ the right side is at most one since $20s\log Z=o(\xi)$. This also proves the individual atom inequality. For $Z^{20}\le j\le n^{1/2}$ property 3 alone suffices. Indeed $j^{1/6-s}/\log n\to\infty$ uniformly there, and $n^{s/2}=p^{1/2+o(1)}=o(p/r)$.

For $j\ge n^{1/2}$ some cell has at least $j/m\ge n^{0.4}$ of the labels. Hence $P(U)\ge0.09/(3r)$. This pays $g(w)$ up to $w_0=\exp(-(\log L)^2/2)$, since $w_0>1/p$ and $t(\log L)^2/2\gg\log r$. Above $w_0$, take a type contributing at least $w/4$ of the whole graph to $U$ among $F,X,W$ (the specials have mass $3/m$). At least $wm/8$ cells of that type have at least $wn_0/8$ labels in $U$. This meets (4) and the large size condition of property 2. On the red clique of such cells take all their stable witnesses. On the blue triangle take all three clique witnesses. We need the two maxima on the same $U$, and their witnesses may differ. If $F$ contributes at least $w/4$, this gives
$$
P(U)\ge(1-2/r)(1-O(\epsilon))^2\ge e^{-\xi}
$$
eventually, as $1/r+\epsilon=o(\xi)$. Otherwise $w\le 4/r$ for large $p$ and a type among $X,W$ gives $P(U)\ge(1-O(\epsilon))^2/3$, whereas $g(w)\le(4/r)^t=o(1)$. This checks the entire product floor, including masses between the atom and polynomial scales.

For $w\ge p^{-1/10}$, property 3 gives relative open degree at least $0.44/p$ somewhere. The complement maximum closed degree is at least $1-1/(pw)$, and its maximum open degree loses at most $1/j$. For smaller $w$, in **either** sign the maximum conditional closed degree is at least $1/(r\ell)$ for large $p$. Indeed a maximal stable set in that sign covers the stock by its closed neighborhoods and has size at most $r\ell$ (also $3k\le r\ell$). The regularizer dominates half the smaller of the two maximum closed degrees. Finally
$$
\frac1{2r\ell}\gg p^{-1}\exp(-\lambda L/10)\ge p^{-1}w^\lambda
$$
because $\lambda L\gg\log L$. This proves the claimed two-sign floor. All constants in (1) use the original uniform measure throughout.

## 4. Physical failure and the proper-support test

Take $D=V\setminus(A\cup B)$ and $D'=Q$. Both marker banks see the entire common cell. For every $a,b$ the exact common wing is $Q$. The first private wing consists of the neighbors of $a$ in $W$, because $B$ misses $W$. Every $x$ outside $Q$ in $D$ touching $Q$ belongs to $X$. All $X,W$ pairs are red. An apex in $Q$ itself sees both markers. Thus no eligible apex can touch both $Q$ and the first private wing. The only possible signs of the third wing do not change this exclusion. Regularity gives each private wing mass at least $1/p-3/m$, since outside the three special cells a neighbor of $b$ cannot be a neighbor of $a$. Also $\mu(Q)=1/m\ge p^{-12}$, and $\mu(D^c)=2/m\le p^{-1}$. These are actual common and private contacts for **all** pairs. The auxiliary planting may be kept throughout the experiment.

There is an exact reason this construction cannot be the original minimum-support optimizer. Remove $X$ and the three special cells. The residual $T$ has $w=1-1/r$ and
$$
P(T)\le \alpha(T)\le 1-1/r=w.
$$
The original weights divided by the two actual ranks are feasible on $T$, and $y_T\le1/(pw)$. Since $s\log(1/m_i)+\log(u_i v_i)$ is constant here, the exact conditional score satisfies
$$
\frac1q\log\frac{\Psi(G[T],\mu_T)}{\Psi(G,\mu)}
\ge t\log w-\log P(T)\ge (t-1)\log(1-1/r)>0.                   \tag{6}
$$
This proves the separation. Equivalently, on this regular example the missing near-full constraint is $P(T)\ge\Psi^{1/q}w^t$, strictly stronger here than $e^{-\xi}w^t$. One must keep the actual active-row contribution before dropping it in the general optimizer. The [rank note, §3](../notes/astra-round32-rank-contradiction.md) works out the nonregular version and its posterior consequence.

## 5. What follows for the problem

The example forbids using any theorem derived from (1) alone to conclude a polynomial lower bound even for **optimized** physical kernels. It also rules out a universal integral rank contradiction based just on those hypotheses. The zero-mass obstruction survives arbitrarily large individual polynomial width, actual signed paths and the first-order entropy equations. In the example $g(p^{-C})\to0$ for every fixed positive $C$, so it is outside the positive rank range in the companion proofs.

For the full question the additional proper-support comparison, or other information specific to the forbidden class, must enter at a substantive step. We have no deduction that the absence of a common law always produces a set violating that comparison. For the six-role problem the auxiliary hypotheses about common negative defaults, actual outside hits and independent missed roles are needed only to apply [Round 28 §5](astra-round28-narrow-role-width.md) afterward. We do not claim that the example supplies such a lift instance. No conclusion for arbitrary overlapping profiles or general Erdős–Hajnal follows.
