# CP39. From three separate deliveries to the original planted law

**PARTIAL for Strict Overlap, original R35 LOG.** A common *vertex stock* for three separate one-edge deliveries from the two actual marker banks and the planted root suffices. The two marker deliveries may have arbitrary concentration at each vertex subject to the **middle-label** tariff below. They need no pair cap, even a native one. They will be used at different physical vertices. We obtain a submeasure of the original triple law with the very same $q$ supplying the common spoke. In particular failure has a three-way cut on the two marker banks themselves and the actual root bank, regardless of the widths of the private arms. The tariff directions in this cut matter.

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md) throughout. The only copy input is for obtaining the initial rectangles, via [CP30 §3](astra-cp30-guarded-induced-grids.md). The implication on given rectangles uses no copy hypothesis. Compare [R36 §§2–3](astra-round36-strict-overlap-final.md), where the two list case was proved and the transported arms required further transfers. Here we include the mixed case on one stock, allow directed tariffs, and keep the joint planted reference. The stronger common-corner result of Dot-2 R97 CP04 (121c2b0) alone repeats the original positive bits. The changes of bits below use physical cells.

## 1. Statement

Fix $L\ge10$, $\ell=p^{-L}$, $\varepsilon=p^{-10000L}$. Use polynomial-width $A_0\subseteq A,B_0\subseteq B,U\subseteq D'$ with conditional original probabilities $\alpha,\beta,\sigma$. The required bits $aq+,bq+$ and optionally $ab=\tau$ have error at most $\varepsilon$ at **every label in either direction** between these banks. Under the copy input this follows from CP30 for any specified marker sign of polynomial planted probability, since the original triple has polynomial density against $m^3$. Without a sign request one can take a more frequent sign. No positive lower bound for either private width is assumed.

Suppose $W\subseteq D\setminus U$, $m(W)\ge p^{-1/8}$. At $x\in W$ there is an actual positive row $Q_x(q)$ of mass $\ell$ on $U$ with
$$
 Q_x(q)\le \sigma_q/u_q,\qquad \sum_{x\in W}m_x Q_x(q)\le\sigma_q.
$$
For each marker side $i$ with prior $\tau_i=\alpha,\beta$, respectively, at $y\in W$ there is an actual positive row $P^i_y(a)$ of mass $\ell$ to its assigned bank, satisfying
$$
 P^i_y(a)\le \tau_i(a)/u_y,\qquad \sum_{y\in W}m_y P^i_y(a)\le\tau_i(a). \tag{39.1}
$$
In (39.1) the symbol $a$ stands for that side's marker. There is **no** pair compatibility assumption on these three rows. One may thin larger loads to equality.

Then $\mathbb E_R 1_{ab=\tau}J(a,b)\ge p^{-O(1)}$ with the sign indicator omitted when unspecified. More precisely write $\Pi$ for the original joint law of $(a,b,q)$. We construct a measure of inverse-power mass on the seven positive and four negative bits of the six actual roles, with the specified marker sign if requested. After polynomial downscaling its triple projection is at most $\Pi$. The apex and both private donors obey the bounds in §4. In particular no new planting from a selected marker coloring is used.

## 2. Selecting cells and forcing foreign contacts

Write $d_i(x)=\tau_i(N(x))$. Remove from $W$ vertices with either $d_i>p^{-1/2}$ at total cost at most $2p^{-1/2}$ by the original sparse rows. Use one of the following regimes on a subset of width at least $p^{-1/6}$.

* Both $d_i\ge p^{-100L}$. Use two lists.
* Both $d_i\le p^{-10L}$. Use no lists.
* One $d_i>p^{-10L}$ and the other $<p^{-100L}$. Use a list on the former side only.

These cover, including ties. On list coordinates select dyadic bands $r_i\le d_i\le 2r_i$ at a total loss of at most $O_L((1+\log p)^2)$, with $r_i$ at least half the respective lower threshold. Denote the resulting set by $T$, $m(T)\ge p^{-1/5}$. Draw independent iid lists of $\lceil1/r_i\rceil$ labels from the corresponding priors. Keep a vertex if it sees exactly one position of each list, recording those positions as its color. A vertex passes with probability bounded below by an absolute positive constant, by the binomial formula. With probability bounded below a constant fraction of $m(T)$ passes (divide the expectation by the upper bound $m(T)$). Discard outcomes with any wrong cross-list sign, and discard vertices where more than half of $Q_x$ misses some listed marker. Indeed the expected $m$-mass of the latter is at most $2\varepsilon$ times total list length, using the per-$q$ error. Wrong list-pair probability is at most $\varepsilon$ times the product of lengths. Thus with probability bounded below there remains width $\ge p^{-1/4}$. Always take zero on unsuccessful outcomes. With no lists keep $T$.

With lists put $H=100L$ for two and $H=10L$ for one. Discard colors of width below $h=p^{-(2H+4)}$, losing $O(p^{-4})$. Greedily choose $k=\lfloor p^{1/4}\rfloor$ cells $C_j$ of distinct positions in **each** list. Each step excludes mass at most $2/p$ by the sparse rows of the listed labels. Repeated labels cannot give different unique positions on retained cells.

We give a directed form of the foreign-contact argument. Put $\delta=p^{-500L}$. In the single-list case mark $x\in C_j$ eligible if
$$
 m(N(x)\cap C_j)\ \ge\ p^{-40L}
$$
and, in the two-list case, mark every $x$ eligible. In the first case fewer than half of any cell fail, by applying R35 (3) on the failing set if it has half the cell mass. Its open row would have original mass at least $(h/2)^{1+s/\xi}/(ep)>p^{-40L}$ and the atom alternative is negligible.

On eligible vertices of total original mass at least $h/8$, there is at least one foreign cell in the single-list case, or at least two different foreign cells in the two-list case, with
$$
 \sum_{y\in C_l\cap N(x)}m_y/u_y\ \ge\ \delta.                 \tag{39.2}
$$
Otherwise remove those vertices, retaining at least $3/8$ of each cell. Every remaining vertex has at most one foreign cell passing (39.2). Select indices independently with probability $1/2$, retaining a remaining vertex if its own index is selected and its possible passing foreign index is not. Each survives with probability at least $1/4$. Thus the sum of retained fractions of the original cells can be at least $3k/32$, so at least $k/32$ cells retain fraction at least $1/32$. Call the retained sets $T_j$. Between different such sets every surviving vertex has directed inventory $<\delta$ into the other.

Take independent actual stable packets there with weighted incidences $b_j m_{T_j}$, where $b_j=(1-t)e^{-\xi}m(T_j)^t$ by R35 (3) and descending-quantile separation as in [CP37 §3](astra-cp37-original-root-packet-rematching.md). Delete the cheaper endpoint on every cross conflict. The expected bill per pair is at most
$$
 b_j b_l \sum_{x\in T_j,y\in T_l:xy+}
 \frac{m_{T_j}(x)m_{T_l}(y)}{\max(u_x,u_y)}
 \le 32\delta/h .
$$
Thus total bill is $o(1)$ and the expected retained stable weight is at least $(k/32)p^{-o(1)}-o(1)>1$, impossible. This is the original budget. For no lists use $x\in T$ with $m(N(x)\cap T)\ge p^{-3}$, of total width at least $m(T)/2$ by the same row argument.

## 3. One actual rooted law

Use $m_x$ on the qualified centers and $Q_x$ trimmed only to those $q$ hitting every listed marker (mass at least $\ell/2$). For each list side choose a passing foreign cell at $x$, different for the two sides. Use the marker at its unique position and the donor row of mass $\delta$ proportional to $m_y/u_y$ on its neighbors of $x$ in that cell. This row is bounded by $m_y/u_y$ by (39.2). All listed markers chosen this way miss $x$ and the other donor, provided the latter, in the mixed case, is taken in the center's own cell.

For an unlisted side take the actual joint arm
$$
 1_{xz+}m_z P^i_z(b)
$$
on the center's own cell for a single list, and on $T$ for no lists. Its mass is at least $\ell p^{-40L}$ in the mixed case and $\ell p^{-3}$ with no list. Its marker marginal at each fixed $x$ is at most $\tau_i$ by (39.1). Its entry is at most $\tau_i(b)m_z/u_z$. This uses the prior at the *integrated donor*, with no pointwise ordinary bound on the marker conditional on the donor.

Multiply arms and root row at this one $x$. Check the remaining bits before renormalizing. For an unlisted marker, wrong incidence with $x$ or the foreign donor costs at most $p^{-100L}$ per test in the mixed case and $p^{-10L}$ without lists **in its own arm** with the other roles fixed. Indeed all those labels are in $T$. A missing root edge or a wrong specified marker sign costs at most $\varepsilon$ per such test by the same marker cap and pointwise rectangle errors. For two unlisted markers charge the pair test to just one. These errors are negligible relative to the indicated arm masses. Thus at least half the product mass survives. The distinct words, disjoint banks and open spokes give injectivity, without prescribing donor chords. Integrating successful lists gives mass at least $p^{-O(L)}$.

## 4. Restoring the original history and both clippings

Let $F$ denote this unnormalized law. At fixed $a,b,q,x$, the private sums are bounded jointly by
$$
 F(a,b,q,x)\le C\alpha_a\beta_b m_x Q_x(q)\, s_{ab}(x)t_{ab}(x),
 \qquad C\le (4p^{100L})^2,                                 \tag{39.3}
$$
where $s,t$ here are the original clipped private inventories. Indeed, holding list positions fixed, a listed donor has row mass at most one and individual cap $m_y/u_y$. For an unlisted arm the same two bounds carry its own marker prior. All cross tests, once the two markers are fixed, can be relaxed to membership in the two literal private cells. These bounds multiply before averaging. Bound the chance of the selected list labels by summing over **all** position choices in the original independent lists. This works even for cells and centers chosen using the entire list. A retained private label can instead use its individual bound in (39.3).

On eligible triples $\Pi(a,b,q)\ge c_0\alpha_a\beta_b\sigma_q$, where $c_0=m_A(A_0)m_B(B_0)m_{D'}(U)$, by the original planting denominators $\le1$. Integrating (39.3) in $x$ gives $F_{abq}\le(C/c_0)\Pi$, by the integrated root cap. At fixed $a,b,x$, summing the root row on the true common neighbors gives at most $\min(1,n(x,Q_{ab}))/m(U)$. Also $R(a,b)\ge(1-2\varepsilon)m(U)m_A(A_0)m_B(B_0)\alpha_a\beta_b$. Consequently
$$
 \mathbb E_R 1_{ab=\tau}J\ \ge\
 \frac{(1-2\varepsilon)m(U)^2 m_A(A_0)m_B(B_0)}{C}\ |F| .
$$
The pair cap here has no ancient inverse marker price. We have kept the same actual $q$ throughout. This is a successful sublaw, not equality after conditioning on success.

## 5. A single necessary cut

For each of the three sources process $D\setminus U$ with the residual allocation of [CP36 §1](astra-cp36-directed-donor-rows-and-common-receiver.md), now using price $u_x$ on the receiving label for both markers and $u_q$ for the root. For clarity, if the current residual is $\lambda$, rate $d=\sum_{i\sim x}\lambda_i/w_{ix}$ and $d\ge\ell$, spend time $h$ assigning $h\ell\lambda_i/(d w_{ix})$, stopping at the remaining $m_x$ time or first exhausted positive coordinate. Complete time gives the requisite row after division by $m_x$. Stop cold at $d<\ell$. Each final residual loses at most $\ell$. Thus on superpolynomial failure the common completed stock has mass below $p^{-1/8}$. Partition the other vertices by any failed source. After trimming source labels where the residual is below half the original prior (cost $\le2\ell$ per bank), the same three fixed sources satisfy
$$
 \alpha(A'\cap N(x))<2\ell u_x\ (x\in E_A),\quad
 \beta(B'\cap N(x))<2\ell u_x\ (x\in E_B),\quad
 \sum_{q\in U'\cap N(x)}\sigma_q/u_q<2\ell\ (x\in E_Q).
$$
Here primes mean the respective trims and $m(V\setminus U)\ge1-2/p$ by a positive marker bit. In particular every actual stable set $I\subseteq E_A$ has $\alpha(A'\cap N(I))\le2\ell u(I)$, and likewise on B. In the reverse direction, a random root packet with weighted inclusion bounded by $C'\sigma$ on $U'$ misses each $x\in E_Q$ with probability at least $1-2C'\ell$. These are simultaneous directed estimates, independent of which private cell was thin. The cut may partition a near-full set among different failed sources. Excluding that possibility or finding successful paths outside the immediate deliveries remains open.
