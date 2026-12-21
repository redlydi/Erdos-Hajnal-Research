# Round 37 · Strict overlap on the original planted law

**OPEN in general.** There are three results below. First, the sparse alternative of Round 36 becomes a literal anticomplete pair for a class of forbidden graphs, giving a signed solution in the two-income range for that class. Second, on a reciprocal cut one can charge only the *unpaid* information of a private arm, choose the cheaper orientation on each realization, and test the resulting obstruction against the actual cut maximum. Third, for a general absent graph a conditioned resampling experiment on any paid bridge forces another actual contact. The latter experiment has an information cost. Its contact is not automatically a third legal arm.

[Audit and finite checks](../notes/astra-round37-independent-audit.md) · [Revisions and handoff](../notes/astra-round37-handoff.md)

## 1. Scope and original prices

Use [Round 35, (1)–(5) and §4](astra-round35-strict-overlap-full-optimization.md) and [Round 36, §§1–5](astra-round36-strict-overlap-final.md). All logs are natural. On the fixed graph the positive open rows have original mass at most $1/p$, and $m_i=\mu(i)>0$, $M=\max m_i\le p^{-(1-o(1))/s}$. Write $t=s+\xi$, $\lambda=s/\xi$, $K=e^{-\xi}p^{-\xi}$, with $p\to\infty$ and $t,\lambda\to0$. The old stable and clique prices $u,v$ have budgets one. The positive original maximum is $\eta$. For a proper nonempty support $S$, the sum of the two optimal log gains over the original weights at prior $\pi$ is bounded above by
$$
 B_S(\pi)=sD(\pi\Vert\mu)+\xi\log(p y_S(\pi))
              +\xi(1-pE_\pi\theta)-\eta.                         \tag{37.1}
$$
Here $y$ includes atoms, and $\theta$ is the single original active mixture. On $V$ omit $-\eta$. In particular
$$
 u_i v_i\ge K m_i^s,\qquad
 \alpha_u(S)\omega_v(S)\ge e^{-\xi}\mu(S)^t,\qquad
 y_S(\pi)\ge (ep)^{-1}\exp[-\lambda D(\pi\Vert\mu)] .          \tag{37.2}
$$
For the last inequality use the two original prices restricted to the actual support in (37.1). For either sign, the exact old packet income $b_S=(1-t)e^{-\xi}\mu(S)^t$ against $\mu_S$ follows by integrating the quantile bound on every true substock and separating the downwards closed hull of witness vectors. Explicitly, if the best witness at extra price $f\ge0$ has value $D_f$, then $f^*(q)\le D_f e^\xi(\mu(S)q)^{-t}$ for decreasing quantiles. Integrate on $(0,1)$ and thin actual witnesses. A larger verified income on this very prior may be used.

The prescribed outside banks $A,B$, near-full $D$, eligible $D'$ and the law $R$ are fixed as in Round 35. The plant is drawn from $\mu_{D'}$ and the markers independently from their positive fibers there. The success quantity is
$$
 j_\sigma=E_R1_\sigma\sum_{x\in W_{00}}m_x
 \prod_{F=11,10,01}\min\left(1,\sum_{z\in W_F\cap N(x)}m_z/u_z\right).
$$
A sign on $ab$ can be specified with $R(\sigma)\ge p^{-g}$ as in Round 36. For the unsigned problem keep the actual sign. The sought records have one $x$, a common $q$ and two private leaves. There are no donor chord tests. A statement for every individually pinned $(a,b)$ would have a different quantifier, see [the obstruction in the Round 36 audit](../notes/astra-round36-strict-overlap-audit.md).

In the stabilized class, for the fixed absent $H_0$ assume the relative omission property of the indicated present types as in Round 35 §4. In particular every required proper induced type of a smallest absent graph has this property when the horizon contains these types. The class is chosen before the optimizer. We use its consequence that for a specified ordered such type $J$, every probability dominated by $p^C\mu$ for fixed $C$ gives ordered induced copy probability at least $p^{-d_J}$. The exponent $d_J$ is independent of fixed $C$, though how late the assertion holds can depend on $C$. A single vertex has $d_J=0$. No assertion about arbitrary different priors in different slots of one copy is implicit here.

## 2. A raw-density upgrade that deletes actual vertices

**Theorem 1.** Suppose the absent graph in the sparse orientation has a partition into two nonempty induced graphs $J_1,J_2$ with just one edge across, between specified roots. Assume the above copy bound for these two graphs. Let $X,Z$ be any disjoint stocks of polynomial original width with conditional probabilities $\nu,\rho$. Write $d=(\nu\otimes\rho)(+)$, $h=|H_0|$ and $\zeta_i=p^{-d_{J_i}}$. For each fixed $D_1>0$, all sufficiently late instances admit an actual vertex cover of the positive cross graph with **sum of conditional unary costs** at most
$$
 \max\left\{p^{-D_1},\,
       h\sqrt{\frac{d}{\zeta_1\zeta_2\max(\zeta_1,\zeta_2)}}\right\}.
                                                                    \tag{37.3}
$$
In particular this bounds the true maxflow even if all positive arc capacities are infinite.

**Proof.** By symmetry let $\zeta_1\ge\zeta_2$. Take any flow on actual positive arcs with unaries at most $\nu,\rho$ and mass $m\ge p^{-D_1}$. Normalize to $P$. Draw the pair of roots by $P$ and all other slots of $J_1$ iid from $P_X$ independently of this pair. Condition the **whole** experiment on the correct first ordered induced graph. The event has probability $r\ge\zeta_1$ because all first-shore slots were iid. Denote the retained second root marginal by $\rho'$. The first slots now have individual marginals bounded by $\nu/(mr)$ and $\rho'\le\rho/(mr)$.

Complete the second shore with fresh iid $\rho'$ draws independent of everything retained. Its ordered slots including its root now have joint marginal $(\rho')^{\otimes |J_2|}$. Hence the chance of this second completion is at least $\zeta_2$. Both applications of the copy estimate are legitimate at fixed powers, including the cost $1/r$ in the second. An undesired cross edge to a **new** second-shore slot has probability at most $d/(m^2r^2)$ by independence. For an undesired cross edge to the **second root** from a first nonroot, return to the first experiment before conditioning. That pair was independent, so the cost after the conditioning is at most $d/(m^2r)$. These exhaust all unwanted cross edges. The required root edge holds identically. Thus $\zeta_2\le h^2d/(m^2r^2)$, since otherwise a literal induced $H_0$ occurs. The two ordered completions ensure distinctness within shores and the shores are disjoint. This proves the claimed bound on $m$. The genuine bipartite flow with infinite edge capacities has a minimum cut consisting of endpoint exclusions only, proving (37.3). $\square$

The sequential conditioning is important. High rooted completion probabilities on two separately chosen sets of roots need not coincide on the given edge law.

**Corollary 1.** Suppose the stabilized absent graph has the cut of Theorem 1 and
$$
 \limsup t\xi\log p<\log 2.                                    \tag{37.4}
$$
Then the prescribed-bank signed conclusion holds with the Round 36 full projection guarantees, even for arbitrarily small original source income relative to $t$.

Take the fixed $R_0>2+d_{J_1}+d_{J_2}+\min(d_{J_1},d_{J_2})$ in Round 36 Theorem 2 before preparation. Failure supplies disjoint true stocks of widths at least $c b/N^2$ and density at most $256p^{-R_0}$. Here $b=(1-s)Kp^{-Ls}$ with the actual fixed preparation exponent $L$, and $N=O_{R_0}(1+\log p)$. Their widths are $p^{-o(1)}$. Equation (37.3) with $D_1=1$ leaves two anticomplete actual substocks of relative widths $1-O(p^{-1})$. On each, $-\log b_S\le t\xi\log p+o(1)$ by $s/\xi\to0$ and $t\log(1+\log p)=o(1)$ under (37.4). The two stable witnesses can be united without loss. Their expected old weights sum to more than one, contradicting the original budget. Equivalently at least one substock has $\alpha_u(S)< e^{-\xi}\mu(S)^t$, which strictly violates (37.1) using the restricted old prices divided by their actual ranks. Thus the original success construction of Round 36 applies.

In this argument a genuine measured sum of stable incomes above one on the two surviving stocks suffices. For example $e^{-G^+(S,\mu_S)}\le\alpha_u(S)$ by testing $u/\alpha_u(S)$. The geometric bound of Dot-1 R55 (55.2) controls a paid trim. Even without (37.4), the conclusion on failure is a pair of **literally anticomplete** stocks of the stated order for this class. Neither the bridge in the absent graph nor the income margin is assumed for a general absent graph below.

## 3. What an arbitrary forbidden vertex forces on a paid edge

Now fix any vertex $v_0$ of $H_0$ with $k\ge1$ neighbors and $l\ge1$ nonneighbors in $F_0=H_0-v_0$. Order its neighbors first. Assume the relative omission bound for $F_0$, of order $r=k+l$. Take an actual positive bridge probability $P$ on the two disjoint shores $X,Z$ of §2. Write $\pi_x=P_{Z|x}$ and $\bar\rho=P_Z$. Choose an actual set of rows $G$ of $P_X$-probability $g>0$ where
$$
 \pi_x\le e^D\mu,\qquad \max_z\pi_x(z)\le b_0,\qquad
 \bar\rho(N(x))\le d_0.
$$
For the following experiment first condition $P$ on $G$, writing $\widehat P$ for this law and $\widehat\rho$ for its second marginal. Thus $\widehat\rho(N(x))\le d_0/g$. Use **only** this conditioned law for generating the panel and for the posterior below.

Draw $x$ and $r$ iid conditional neighbors $Z_1,\ldots,Z_r$ from $\pi_x$. Put $U=(Z_1,\ldots,Z_k)$ and $V=(Z_{k+1},\ldots,Z_r)$, local notation for this section. Redraw $x'$ from the actual posterior of the center given just $U$, independently of the rest given $U$. Let $E$ be the event of the ordered induced $F_0$ on this panel, and $\delta=\Pr(E)$.

**Theorem 2.** On $E$, *every* such $x'$ sees a member of $V$. In particular, writing $Q$ for the panel law conditioned on $E$ when $\delta>0$,
$$
 \begin{split}
 \Pr[x'\sim Z_{k+1}]&\ge\delta/l,\\
 E_{Q_U}D(Q_{V|U}\Vert\widehat\rho^{\otimes l})
        &\ge\log\frac{g}{l d_0},\\
 E_{\widehat P_X}D(\pi_x\Vert\widehat\rho)
        &\ge \frac{\delta}{l}\log\frac{g}{d_0}-\log 2
          \quad (d_0<g).                                      \tag{37.5}
 \end{split}
$$
The first probability uses the unfiltered panel. A more informative consequence is that the **predictive distribution** of a single further observation $Z_{k+1}$ given $U$ has
$$
 I(U;Z_{k+1})\ge D_{\rm Ber}^-(\delta/l\,\Vert\,d_0/g),         \tag{37.6}
$$
where the right hand side is binary divergence if its first argument exceeds its second and zero otherwise.

Indeed the resampled center sees every position of $U$. Missing all the remaining positions would complete the forbidden induced graph. The unfiltered last positions are exchangeable given $U$, proving the first bound. Under $Q_U$ followed by $l$ independent $\widehat\rho$ draws and the **same unfiltered** posterior kernel for $x'$, the event of at least one hit has probability at most $ld_0/g$. Grouping this event gives the second bound by log-sum. For $d_0\ge g$ interpret (37.6) as the zero lower bound. For one further observation compare its joint law with $U$ to the product, attaching the same kernel for $x'$. Its hit probability under the product is at most $d_0/g$. Binary data processing gives (37.6). Finally $U-x-Z_{k+1}$ is Markov before the filter and $I(x;Z_{k+1})=E D(\pi_x\Vert\widehat\rho)$, giving the last bound. No claim is made that the filtered $Q$ has conditionally independent last slots.

**Quantitative size of the event.** There is a fixed $C_0$ depending only on the relative omission constants and $r$ such that with $n=\lceil\exp[C_0(1+\log p+\lambda D)]\rceil$, if $n^2b_0=o(1)$ then
$$
 \delta\ge (2n^r)^{-1}.                                       \tag{37.7}
$$
To see this take a panel of $n$ iid $\pi_x$ labels. In a residual set of $\pi_x$-mass above $n^{-1}$ the conditional probability has density at most $\exp(D)n$ against $\mu$. By (37.2) both maximum open signed rows have relative mass at least $n^{-\gamma}$ for a fixed $\gamma>0$ below one fifth of the omission exponent (taken at most one), after enlarging $C_0$ and taking $\lambda$ small. The residual maximal atom is at most $n b_0=o(n^{-1})$. In each sign test maximum open rows in a deterministic order, recording an index of a homogeneous sample member when selected and deleting its closed row, otherwise deleting just the tested label. There are at most $1+n^\gamma\log n$ records. With a fixed list of those indices exposed, replay determines the residual from their values alone. The chance of at least $\lceil n^{3\gamma}\rceil$ further slots there is at most $(e/\lceil n^{3\gamma}\rceil)^{\lceil n^{3\gamma}\rceil}$. The list count $\exp(O(n^\gamma\log^2 n))$, the two signs and the repetition probability $O(n^2b_0)$ leave probability at least $1/2$ that the sample contains the required induced type, by relative omission. A union bound over ordered slots proves (37.7).

For a normalized true native flow of polynomial mass on polynomial-width shores with fixed polynomial multiplier, discard rows below half the original flow mass times their reference unary. At least half the normalized mass remains. Each retained row obeys $\pi_x(z)\le p^C m_z/\max(u_x,u_z)$ for fixed $C$. Thus one can use $b_0=p^C K^{-1}M^{1-s}$ and $D=C\log p+\sup_{G}\log(1/u_x)$. The additional bound on $d_0$ can be obtained by trimming the actual ordinary high rows at their Markov cost. Equations (37.5)–(37.6) are valid for every such choice, while (37.7) requires the displayed collision check. On a broad price scale $D=O(\log p)$ the event is polynomial. The experiment also works at much larger $D$ when the check passes. Its second bound locates the cost on the *continuation* at the same observed positive tuple. Forgetting this conditioning would erase the obstruction.

**Removing the collision premise on actual native rows.** On $G$ satisfying the last native row envelope, let $J=E_{\widehat P_X}D(\pi_x\Vert\mu)$. There is a fixed $C_1$ such that
$$
 \boxed{\delta\ \ge\
 \exp\{-C_1[1+\log p+\lambda J+\log(2+J)]\}.}                 \tag{37.8}
$$
In the regime $\lambda\log p\ge1$ the last logarithm can be absorbed into the first three terms. This estimate concerns the **original** panel and posterior experiment, with no price lower cutoff.

For one retained $x$ put $j_x=D(\pi_x\Vert\mu)$ and $T(z)=\log(\pi_x(z)/m_z)$. Since $E_{\pi_x}T_-\le1/e$, mass at least $1/2$ has $T\le 2(j_x+1)$. Choose $B=(4C+12)\log p$ with $C\ge0$ as in the envelope. Divide this retained range into a bottom band $T\le B$ and bands $2^{j-1}B<T\le 2^j B$, $j\ge1$. There is a band of mass $q\ge 2^{-j-3}$, numbering the bottom band zero, since the sum of those thresholds is $1/4$. Put $L=2^jB$. Then $L\le B+4(j_x+1)$ and the conditional density is at most $e^L/q$. In the bottom band its largest atom is at most $8p^C K^{-1}M^{1-s}$. In a higher band, $e^{L/2}\le p^C/(K m_z^s)$ on every used label gives $m_z\le e^{-L/(4s)}$ eventually. Thus its largest conditional atom is at most $p^C K^{-1}q^{-1}e^{-(1-s)L/(4s)}$.

Use the panel proof of (37.7) at $D=L+\log(1/q)$. Here $\log(1/q)=O(1+\log(2+L))$, so in every band $\log n=O(1+\log p+\lambda L)$ and $n^2b_0=o(1)$ uniformly, including arbitrarily high bands. The original iid panel lies in this band with probability $q^r$. Multiplying (37.7) by $q^r$ gives (37.8) with $j_x$ for this row. Average, using Jensen for the exponential and concavity of the logarithm. When $\lambda\log p\ge1$, use $\log(2+J)\le \log(2+1/\lambda)+\lambda J$. This proves the claimed uniform estimate.

In particular the conditional copy penalty is sublinear in $J$ when $J/\log p\to\infty$. This does **not** make its probability polynomial in $p$. For a concrete sufficient test, if $\lambda J=O(\log p)$ and $\lambda\log p\ge1$, the event is polynomial. When also $I(U;Z_{k+1})=o(\delta\log p)$, (37.6) forces $d_0/g\ge p^{-O(1)}$: use $D_{\rm Ber}(a\Vert b)\ge a\log(1/b)-h(a)$ for $a>b$ and $h(a)\le a\log(e/a)$. No such upper bound on the predictive information is assumed in (37.5)–(37.8).

### 3.1 A second, distinct, price-paid endpoint at the same donor

There is a useful stronger consequence of the posterior test. Assume the normalized law $\widehat P$ has unaries $\le p^C\mu$ and
$
 \pi_x(z)\le p^C m_z/\max(u_x,u_z)
$
on the selected rows, as after the row trim above when $g$ is polynomial. Let $T(x,x')$ be the transition of drawing $U$ given $x$ and redrawing $x'$ given $U$. It is reversible for $\widehat P_X$, since conditional on $U$ the two centers are iid. The following subflow on **the original positive arcs** has mass at least $\delta^2/(2l)-p^{-\omega(1)}$:
$
 F'(x',z)=1_{x'z+}\sum_{x\ne x':\,u_{x'}\le u_x}
       \widehat P_X(x)T(x,x')\pi_x(z).
                                                                    \tag{37.8a}
$
Its unaries are at most $\widehat P_X,\widehat\rho$, and
$
 F'(x',z)\le p^C\widehat P_X(x')m_z/\max(u_{x'},u_z).
$
Thus the upper price uses the **new** actual endpoint. The shadow of this same sublaw on $(x,z)$ is bounded by the initial $\widehat P$. There is no old pair claim for $(x,x')$.

To prove the mass assertion, generate an independent extra $l$-tuple also at $x'$ given the first $k$ slots. The probability both panels induce $F_0$ is $E[\Pr(E\mid U)^2]\ge\delta^2$. By exchangeability at least half has $u_{x'}\le u_x$. Every such record has an actual hit from $x'$ into the last $l$ slots of the first panel. Select one of these slots uniformly **before** imposing any event. Dropping the two copy filters leaves at least $\delta^2/(2l)$ with the price order and this hit. A repeated center has probability at most
$
 \sum_{\mathbf z}\max_x \widehat P_X(x)\prod_{i=1}^k\pi_x(z_i)
 \le p^{C(k+1)}K^{-k}M^{1-ks}.
$
The first bound is the average posterior collision probability bounded by the average posterior maximum. The second follows by charging all $k$ factors to $u_x$. This is superpolynomially small. Finally the last single slot is independent of the transition given $x$ before filters, giving (37.8a). Stationarity gives both marginals and the price order gives the claimed pair bound.

For perspective, even a row-specific form of the predictive test holds. On a given $x$ let $J_x=D(\pi_x\Vert\mu)$ and $W_x=\{z:T(x,N(z))<a\}$. If $\pi_x(W_x)\ge1/2$, the restricted law $\pi_x|W_x$ normalized has divergence at most $2(J_x+1/e)+\log 2$ and retains the native row upper envelope with factor two. Applying the band proof to its $r$ iid slots gives copy probability at least $\delta_x'=\exp[-C'(1+\log p+\lambda J_x+\log(2+J_x))]$. Under the original slots the event with all slots in $W_x$ has probability at least $2^{-r}\delta_x'$. Yet its mandatory hit by $x'$ costs at most $l a$ by summing the unconditioned last slots in $W_x$, independently of the transition given $x$. Hence $a<2^{-r}\delta_x'/l$ forces $\pi_x(W_x)<1/2$. This uses the very same posterior kernel for every row and restriction.

If $\lambda J=O(\log p)$ and $\lambda\log p\ge1$, (37.8a) is a polynomial second return without any raw-density assumption. The donor still has its original tag kernel. In particular (37.16) applies also to the new flow after restoring the true stock unaries and unit cap by polynomial scaling. The center changed within its designated stock. No result here permits attaching the old center's common $q$ to the new one, or dropping the new history charge.

## 4. Paying one orientation of an actual reciprocal bridge

This section uses the reciprocal singleton stocks of Dot-1 R56 §4a. Everything is conditional on one original plant and its prepared product $\tau_A\tau_B$ as in Round 36. Let $X,Z\subset D\setminus U$ be disjoint, $X$ carrying the common and B first receipts, $Z$ carrying the common and A first receipts. Both stocks are invisible to both priors at level $p^{-H}$. Each marker misses at most $p^{-E}$ of $\mu_U$ and the optional wrong guard sign has product mass at most $p^{-E}$. The priors and $\mu_U$ have fixed polynomial density against $\mu$. Write $\nu=\mu_X,\rho=\mu_Z$, and $Q_i,K^B_x,K^A_z$ for the three actual first kernels, with $Q_i$ defined on both stocks. On each relevant stock a kernel $K_i$ with source $\tau$ and load $\ell$ satisfies
$$
 \sum_i m_i K_i(c)\le\tau(c)/\ell,\qquad
 K_i(c)\le\tau(c)/(\ell\max(u_c,u_i)),                        \tag{37.9}
$$
and is supported on actual edges. The common source uses $\tau=\mu_U$. Separate common receipts on the two stocks suffice since the proof ultimately uses only one of them.

Fix $D_2,R_2\ge1$ with stock widths and loads at least $p^{-D_2}$, and $H,E\ge100(D_2+R_2+1)$ chosen compatibly in advance. These constants do not bound the density exponent of $\mu_U$ against $\mu$ and need not do so. Let $F$ be any real positive flow of mass $m\ge p^{-D_2}$ with unaries at most $\nu,\rho$ and arc ceiling $p^{D_2}\nu_x\rho_z/\max(u_x,u_z)$. Write
$$
 P(x,z,a,b)=F(x,z)K^A_z(a)K^B_x(b)/m.
$$
This is the one **unfiltered** Markov law $A-Z-X-B$. In formulas for its projections the capital letters denote random labels. The following two scores are computed **before** selecting an orientation:
$$
 C_A=\log^+\max\left\{
       \frac{P_{AX}(a,x)}{\tau_A(a)\nu_x},
       \frac{P_{AXZ}(a,x,z)u_z}{\tau_A(a)\nu_x\rho_z}\right\},
\quad C_B=\log^+\max\left\{
       \frac{P_{BZ}(b,z)}{\tau_B(b)\rho_z},
       \frac{P_{BZX}(b,z,x)u_x}{\tau_B(b)\rho_z\nu_x}\right\}.
                                                                    \tag{37.10}
$$
Set $C_A^*=+\infty$ on $ax+$ and $C_A^*=C_A$ otherwise. Set $C_B^*=+\infty$ on $bz+$ and $C_B^*=C_B$ otherwise. The starred costs cover the indicated endpoint tests only.

**Theorem 3.** If
$$
 P\{\min(C_A^*,C_B^*)\le R_2\log p\}\ge p^{-R_2},              \tag{37.11}
$$
there is a polynomial signed joint sublaw on this same prepared history satisfying (36.5), all the required original symmetric pair caps and unaries up to a single polynomial factor. No small ordinary bridge divergence is needed. The criterion even permits the affordable direction to depend on both actual tags.

**Proof.** Split (37.11) by a passing direction, breaking ties arbitrarily. Keep a direction of mass at least $p^{-R_2}/2$, say A. Project away the auxiliary B tag. This leaves an actual submeasure $L_{xza}\le P_{XZA}$, on real $xz+,az+,ax-$, with
$$
 L_{xa}\le p^{R_2}\nu_x\tau_A(a),\qquad
 L_{xza}\le p^{R_2}\nu_x\tau_A(a)\rho_z/u_z .                 \tag{37.12}
$$
The originally attached B tag hits $x$, so using it as the final B would give the wrong word. Instead append a fresh private leaf **inside the same $X$** by the subkernel $m_y1_{xy+}K^B_y(b')$ and the common leaf by $Q_x(q)$, independently given $x$ before further tests. The resulting output is $(a,b',x,q,z,y)$. The auxiliary tag was integrated out, and $b'$ is sampled through the original B receipt on its specified bank.

Put $J=2D_2+R_2+3$ and $f=2J+2$. The set of $x\in X$ with $\mu(X\cap N(x))<p^{-f}$ has mass less than $p^{-J}$, since otherwise on that very set (37.2) gives an original open row of mass at least $(ep)^{-1}p^{-(1+\lambda)J}>p^{-f}$, with the atom alternative negligible. Removing it costs at most $p^{2D_2-J}$ by the true $P_X$ ceiling. Thus before the remaining filters the mass is at least $p^{-R_2-f}/3$.

The A tag hitting $y$ costs at most $p^{R_2-H}$ by summing $z$ first in (37.12) and dropping $xy+$. The B tag hitting $x$ or $z$ costs at most $2p^{D_2-H}$ by (37.9) on the ordinary $y$ sum. The cost of $a$ missing $q$ is at most $p^{R_2+2D_2-E}$ by the $xa$ bound and $\sum \nu_x Q_x\le p^{2D_2}\mu_U$. For $b'$ missing $q$ the bound is $p^{4D_2-E}$ by the true $P_X\le p^{D_2}\nu$, the $y$ sum and that same common unary. The optional marker sign costs at most $p^{R_2+D_2-E}$. These losses are negligible. Now $x,q,z,y$ have words $00,11,10,01$ and all three spokes are positive. All roles are distinct by the domains and words.

Here are the projection checks, with fixed polynomial factors suppressed. The $xa$ bound and the integrated B unary give $\tau_A\tau_B m_x$. Keeping $z$ uses the second inequality of (37.12), keeping $y$ uses (37.9) for B with the first inequality of (37.12), and keeping $q$ uses (37.9) on the common receipt. These give exactly the three full arm bounds. For the separate symmetric requirements:

| Projection | Bound before polynomial scaling |
|---|---|
| $xz$, $az$ | Original last arc cap divided by $m$, and the $z$ unary of that flow times $K^A_z$ divided by $m$ |
| $xy$, $b'y$, $xq$ | Ordinary product for the new spoke, actual B first edge, actual common first edge |
| $b'z$, $ay$ | Integrated B unary times the old $z$ unary, and the $xa$ bound times ordinary $m_y$ |
| $aq$, $b'q$ | The $xa$ or $x$ bound followed by the common source unary and, for $b'$, the ordinary B sum |
| $ab'$, $ax$, $b'x$ | Ordinary products from (37.12) and (37.9) |

All role unaries follow from the same estimates. Ordinary domination pays either original symmetric sign since both prices are at most one. Reversing the construction exchanges $(X,B)$ with $(Z,A)$, including the location of the common receipt. Nothing asserts that a fixed pair of previously sampled auxiliary tags was already successful. For the required averaged law, restore the original product-restriction mass and plant probability as in Round 36 §4. If the retained histories have polynomial mass with uniform exponents, the law is polynomial there. A coincident plant label can be discarded by its fixed-history conditional unary bound times $M$. By (36.5) the core density is bounded by a fixed power times the smallest capped arm volume. Cubing and applying Jensen against the original probability gives the required product integral. $\square$

**A stronger finite clipping test.** On the A projection with $ax-$ keep
$$
 T(x,z,a)=\min(P_{XZA}(x,z,a),\,\nu_x\tau_A(a)\rho_z/u_z).
$$
For each $x,a$ scale the entire $z$ fiber down only when its sum exceeds $\nu_x\tau_A(a)$. The exact maximum mass below that legal projection under these two unit ceilings is
$$
 \Psi_A=\sum_{x,a}\min\big(\nu_x\tau_A(a),\sum_z T(x,z,a)\big). \tag{37.13}
$$
Set $T=0$ on illegal entries. Each ceiling separately gives the corresponding upper bound and the stated scaling attains it. In particular $\Psi_A\ge E_P e^{-C_A^*}$, as thinning each triple by that factor is feasible. A polynomial $\Psi_A$ or its reverse suffices with compatible exponents by the proof above. This treats the high-density tail *after* the arm truncation. It can be strictly better than evaluating the marker projection before clipping.

## 5. Residual information on this one law

Write $\imath$ for pointwise information with the actual marginals of $P$. On the support define
$$
 S_A=\log\frac{\rho_z P_A(a)}{u_zP_{AZ}(a,z)},\qquad
 e_A=[\imath(X;Z\mid A)-S_A]_+ .
$$
Here $S_A=\log[\rho_z/(u_zP_{Z|A}(z|a))]$ is the unused conditional logarithmic density allowance at the actual first edge and may be negative. Its numerator in the joint formula uses $P_A$, since the drift to $\tau_A$ is already in the first term of (37.14). Define $S_B,e_B$ by reversal. Then
$$
 C_A=\left[\log\frac{P_{AX}}{\tau_A\nu}+e_A\right]_+,\qquad
 C_B=\left[\log\frac{P_{BZ}}{\tau_B\rho}+e_B\right]_+.         \tag{37.14}
$$
Indeed the ratio of the second density to the first in (37.10) is $\exp(\imath(X;Z\mid A)-S_A)$. Thus a large conditional information can be paid out of the first-edge allowance, with the actual $u_z$ and no surrogate price.

For $P_0=P\{ax-,bz-\}$, put $P_{\rm pass}=P\{\min(C_A^*,C_B^*)\le R_2\log p\}$. A necessary inequality is
$$
\begin{split}
 2R_2\log p\,(P_0-P_{\rm pass})\ \le\
 & I(X;Z)+I(A;B)-I(X;Z\mid A,B)\\
 &+\mathcal D+E(e_A+e_B)+2/e,                                \tag{37.15}\\
 \mathcal D={}&D(P_X\Vert\nu)+D(P_Z\Vert\rho)
       +D(P_A\Vert\tau_A)+D(P_B\Vert\tau_B).
\end{split}
$$
In fact the left side is at most $E(C_A+C_B)$. In (37.14) the expectation of the discarded negative part is at most $1/e$ per direction by $r\log(1/r)\le1/e$ against the reference product. The two untruncated log means give $I(A;X)+I(B;Z)+\mathcal D$. On the unfiltered Markov law these two mutual informations sum to $I(X;Z)+I(A;B)-I(X;Z\mid A,B)$ by the chain rule. No term from an independently refitted flow occurs. Each drift is bounded by the log of its actual domination factor from the unaries and (37.9).

If wrong positives have substantial mass, Dot-1 R56 §4 can instead earn the missing genuine receipt on a singleton stock. For example let the raw $ax+$ mass in $F K^A$ be $\kappa$. Its projection is bounded by
$$
 \frac{p^{D_2}\nu_x\tau_A(a)}
           {\ell_A\mu(Z)\max(u_x,u_a)}.
$$
Use the last arc and first unary for $u_x$, the last unary and first arc for $u_a$. Multiplication by $p^{-D_2}\mu(X)\ell_A\mu(Z)$ pays the true pair cap and source unary. On rows with raw density at least $\kappa/2$ against $\nu$ (relative width at least $\kappa/2$) thin to an exactly flat new A receipt. The two unchanged common and B receipts are still there. For $\kappa\ge p^{-R_2}$ the common stock has width $\ge p^{-D_2-R_2}/2$ and all three loads are at least $p^{-3D_2-R_2}/2$. On this doubly invisible stock choose ordinary independent private leaves, keeping both spokes. The same low-row estimate as §4 with $J=D_2+R_2+3$ gives raw star mass at least $(p^{-D_2-R_2}/4)p^{-2(2J+2)}$. Wrong foreign positives cost at most four times $2p^{3D_2+R_2-H}$ using the two first unaries. Common misses and the optional guard sign cost at most $12p^{6D_2+2R_2-E}$. The projections use only one first inverse per arm as in Dot-1 R53 §1. The reverse orientation works identically. Thus in a failure test one may bound $1-P_0$ by $2p^{-R_2}/m$ without assuming the two signs independent. This is useful for $R_2>D_2$.

Equations (37.11) and (37.15) show precisely how a low tag-to-tag correlation and a large *remaining* conditional bridge information can help: the latter appears with a minus sign, and the conditional costs are reduced only by the actual first-edge allowances. A large raw KL alone proves no rank gain.

## 6. One pair of masks for every flow and both tags

There is a simultaneous, flow-independent alternative. Keep the stocks of §4 and the original first kernels. Here take the unit ceiling $c_{xz}=\nu_x\rho_z1_{xz+}/\max(u_x,u_z)$ for the last flow. For each subflow $F$ evaluate (37.13) using the **unnormalized** $FK^A$ and $FK^B$ on their legal endpoint triples. Define
$$
 V_*=\max_{F_X\le\nu,F_Z\le\rho,\,0\le F\le c}
           [\Psi_A(F)+\Psi_B(F)] .
$$
Each direction is a separate possible output. We will use the larger one, never sum the two as if the same last edge had twice its capacity. For $R_2>D_2$, a value $\ge 2p^{-R_2}$ gives the conclusion of §4 directly: the retained mass is at least $p^{-R_2}$, the $x$ unary is now at most $\nu$ before the low-row trim, and both ceilings in (37.12) hold with multiplier one.

**Theorem 4.** There are sets $E_x\subseteq A$, $J_{xz}\subseteq A$ and their reverse analogues $E'_z,J'_{xz}\subseteq B$ on these same stocks with
$$
 \sum_x\nu_x\tau_A(E_x)+\sum_{xz}\nu_x\rho_z\frac{\tau_A(J_{xz})}{u_z}
 +\sum_z\rho_z\tau_B(E'_z)+\sum_{xz}\nu_x\rho_z\frac{\tau_B(J'_{xz})}{u_x}
 \le 3V_*.                                                     \tag{37.16}
$$
On every actual arc put
$$
 h_{xz}=K^A_z(\{a:ax-\}\setminus(E_x\cup J_{xz}))
       +K^B_x(\{b:bz-\}\setminus(E'_z\cup J'_{xz})).
$$
For each $\epsilon>0$ the **true maximum flow** on $h_{xz}\ge\epsilon$ is at most $3V_*/\epsilon$ with the original unaries and unit arc ceilings. Outside one mincut of this cost, both surviving legal tag fractions are below $\epsilon$.

**Proof.** Introduce numbers $f_{xa},g_{xza}$ in $[0,1]$ for the history and arm ceilings, and $f',g'$ in the reverse direction. At fixed $F$ the A objective equals the minimum of
$$
 \sum\nu_x\tau_A(a) f_{xa}+
 \sum \nu_x\rho_z\tau_A(a)g_{xza}/u_z+
 \sum_{ax-}F_{xz}K^A_z(a)(1-f_{xa}-g_{xza})_+ .
$$
This follows by finite packing duality with the third ceiling $F_{xz}K^A_z(a)$, eliminating its multiplier. Equivalently minimize first over $g$ and then over $f$ in each fiber to recover (37.13). Add the reverse expression. Interchange the maximum and minimum by finite minimax, since the objective is convex in the four arrays and linear in $F$ on compact convex sets. One can equivalently retain the two third multipliers in the compact dual polytopes. At a minimizer select all entries of the four arrays of value at least $1/3$. This proves (37.16). Unselected legal tags have third multiplier at least $1/3$, so **every** $F$ satisfies $\sum F_{xz} h_{xz}\le3V_*$. Restrict to the stated actual arcs and use the genuine optimal flow there. Its mincut removes real vertices and pays the residual arcs, without changing any graph signs. $\square$

**The original rank test.** On $X,Z$ let $a_X,a_Z$ be any available exact flat stable incomes. Independent old packets and the minimum weighted cover of their positive conflicts give a real flow of mass at least $[a_X+a_Z-1]_+$, with the original unaries and unit cap. Indeed deleting a cover leaves an old stable set. The dual bipartite matching has arc load bounded by the smaller endpoint weight, and the two inclusion identities give exactly $a_Xa_Z c_{xz}$ after averaging. The same holds on actual surviving subsets after rechecking the conditional factors. It follows that every original flow of mass $m$ pays at least
$$
 [m-3V_*/\epsilon]_+
$$
on the complementary arcs $h_{xz}<\epsilon$. If $a_X+a_Z>1$ the rank test supplies a specific lower bound for $m$. In particular a small maximum on the affordable arcs does not imply a small maximum on all positive arcs.

There is also a geometric version. For $i=X,Z$ let $\beta_i=e^{-G^+(i,\mu_i)}$ as in R55. Draw a saturated local stable witness with price $w'_y$ on this exact prior and put $r_y=u_y/w'_y$. Old feasibility gives $E_{\mu_i} r_y\le1$ and $E_{\mu_i}\log r_y=\log\beta_i$. Thin that witness to weighted inclusions $\mu_i(y)\min(r_y,L)$ for $L\ge1$. Jensen and $\log_+(r/L)\le r/(eL)$ give income at least $\beta_i e^{-1/(eL)}$. The same matching proof, divided by $L^2$, supplies
$$
 m\ \ge\ L^{-2}[(\beta_X+\beta_Z)e^{-1/(eL)}-1]_+.           \tag{37.17}
$$
Thus the residual obligation uses the **old** proper comparison (37.1) or better actual geometric gains, with its precise slack.

**Location on tagged rectangles.** For any such $F$ let $w$ be the unnormalized mass with $ax+$ or $bz+$ in $FK^A K^B$. The bound on $\sum F_{xz}h_{xz}$ and a union bound leave mass at least $m-w-3V_*$ with both legal cross bits and both tags in their respective unions of masks. Here "in the masks" means exactly $a\in E_x\cup J_{xz}$ and $b\in E'_z\cup J'_{xz}$. Resolve each overlap in favor of the first mask, producing four disjoint types. For a fixed $k_0$, the tagged decomposition of [Dot-1 R57 §3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/851c979ef7d226fcd3757bda4ac55cfbfeb5fcfe/proofs/dot1-round57-strict-overlap-paid-tagged-rectangles.md) applies **separately after these filters**. Apart from $p^{-\omega(1)}$ mass one obtains real $k_0$ by $k_0$ complete positive rectangles, with the same two tags and the same mask type on every arc of each rectangle.

For verification, freeze $a,b$ and use the genuine envelopes $\ell_B m_xK^B_x(b)/\tau_B(b)$ and $\ell_A m_zK^A_z(a)/\tau_A(a)$. Each has mass at most one, atom at most $M'=K^{-1}M^{1-s}$ and old price at least $K^{1/(1-s)}$ times its atom to power $s'=s/(1-s)$. The filtered law divided by $\tau_A(a)\tau_B(b)$ is bounded by the corresponding inverse-max product times a fixed polynomial. Subtract the smallest arc weight on each complete rectangle until none remains. For envelope atoms at most $r$ the remaining ordinary product edge mass is at most $(k_0-1)r+((k_0-1)r)^{1/k_0}$: count ordered distinct $k_0$-tuples of neighbors, lower bounding each step by the degree less $(k_0-1)r$ when positive, then apply Jensen. Integrating the inverse price by parts up to $M'$ gives remainder $p^{O(1)}(M')^{1/k_0-s'}$ for fixed $k_0\ge2$. Summing back with the original two tag probabilities proves the assertion. This verifies the actual hypotheses of the tagged extraction rather than using a rectangle from a different transport.

The two mask charges have different meanings. History masks use ordinary marker mass once at each endpoint. Arm masks pay inverse donor price on the full triple. Their small **global** bill permits large conditional probabilities on rare actual bridges. All rectangle endpoints are still private words with respect to the two frozen tags.

## 7. A simultaneous obstruction to inferring payment from two independent tag projections

Here is a test of the attempted last implication. It has a real plant, a stationary supported last flow, both first tags, both common receipts, arbitrarily many copies of each label, and almost full old ranks on the two whole receiver stocks. The old pointwise atom/price bound can hold too. **It fails a proper comparison** and is not a counterexample to the original problem.

Take $n\to\infty$ components on the receiver stocks and a prime power $q=2^{n^4}$. Each component has two shores $X_i,Z_i$ labelled by $(j,t)$ over $\mathbb F_q$. Within a shore join distinct first coordinates. Across its shores join $(j,t)$ to $(k,r)$ exactly when $t+r=jk$. No edges between different receiver components. Put $X=\bigcup X_i$, $Z=\bigcup Z_i$. The two outside banks consist of $a_k,b_j$ respectively. Make each a clique and put no edges between banks. Join $a_k$ exactly to the $Z$ pools with index $k$ among the receivers, and $b_j$ exactly to the $X$ pools with index $j$. Add a clique of common labels $c_i$, each adjacent to every marker and exactly the receivers in component $i$ among $X\cup Z$. Set $D'=U=\{c_i\}$, $D=U\cup X\cup Z$. Give each of $A,B,U$ mass $1/(4n)$, and each of $X,Z$ mass $c=(1-3/(4n))/2$, uniform within each set. At every plant the two marker laws are independent uniform. The sparse regularized $p$ is $\Theta(n)$ by the actual open rows.

Use stable prices
$
 u_X=u_Z=(q-1)/(nq^2),\qquad u_A=u_B=1/(2q),\qquad u_U=1/(2n).
$
A stable set in a receiver component uses at most one pool per shore, hence at most $q$ vertices since the cross relation on those pools is a perfect matching. The two markers together cost at most $1/q$. If a common label occurs the markers and one whole component are excluded. This proves stable feasibility. Use clique price $1/q^2$ on the $2q+n$ exterior and common labels and $(1-(2q+n)/q^2)/(q+1)$ on the receivers. The cross graph contains no $K_{2,2}$ since distinct affine equations agree at at most one first coordinate. A receiver clique has size at most $q+1$, proving feasibility. On either whole receiver stock both ranks tend to one, and choosing one uniform pool per component gives genuine flat stable income $(q-1)/q$.

On these stocks let $F$ be uniform on the $nq^3$ actual crossing edges. It has exact conditional unaries and unit native cap since its ordinary density ratio is $nq\le1/u_Z$. Use the actual own tags $a_k$ at $z$ and $b_j$ at $x$, and the common label in the corresponding component. They satisfy (37.9) with load one: the opposite priors of these deterministic choices are $1/q,1/q,1/n$ respectively and the relevant prices are at most these bounds. Marker invisibility holds to every fixed power, both opposite endpoint signs are correct, and the common label sees all markers.

For this **same** law
$
 P_{AX}=\tau_A\nu,\quad P_{BZ}=\tau_B\rho,\quad
 P_{AB}=\tau_A\tau_B,\quad
 C_A=C_B=\log(q-1).
$
Indeed at each $x$ there is exactly one adjacent $z$ per $k$, and conversely. Every legal triple in each direction has just one possible own tag. The sum of the reference arm ceilings on this support is $1/(q-1)$ per direction. The uniform flow attains both clipped values, so $V_*=2/(q-1)$ even after maximizing over all native subflows. This is a joint arm-mask obstruction with **empty history masks**: put the whole single eligible tag into each arc mask at its actual triple cost. Directly, the common volume for a $00$ label is $1/(2n)$, the private volume in its own shore is $cq/(q-1)$, and the other private volume is $c/(q-1)$. The eligible total mass is $2c(1-1/q)$. Hence the actual planted integral is $c^3/[n(q-1)]$. A small tag-to-apex KL or independent opposite tags do not suffice even with the stationary last flow.

To include the atom and pointwise bounds, replace every label by an equal-size copy of a graph on $N=\lceil e^{n^8}\rceil$ vertices with both homogeneous numbers $\alpha_0,\omega_0$ at most $4\log_2 N$, keeping all inter-copy bits and dividing each mass uniformly. Such a graph exists by the union bound $2N^k2^{-\binom{k}{2}}$ at $k=\lfloor4\log_2 N\rfloor$. Divide the old stable and clique prices by $\alpha_0,\omega_0$ respectively. Feasibility and the two whole-stock ranks follow by projecting witnesses onto their used labels and taking maxima in the copies. One may take a separate copy of the same graph for each old label. The displayed flat pool law above is asserted for the original finite table only. The new uniform crossing and tag laws choose copy indices independently and uniformly on all occupied coordinates, so the caps persist and all three independence identities persist. The new sum of the available arm ceilings in either direction is at most $\alpha_0/(q-1)$, and the actual $j$ is at most $\alpha_0^3 c^3/[n(q-1)]$ by the uncapped volume bound. At $s=n^{-2},\xi=n^{-1}$ the largest atom is at most $1/N$ and $p=\Theta(n)$ still. Every price product is at least $\exp(-O(n^4))$ while $m_x^s\le e^{-n^6}$. In particular the singleton lower bound and atom ceiling hold.

On a single true receiver component of mass $2c/n$ the old rank product is at most $1/n$, also after the replacement. Equation (37.2) requires at least $e^{-\xi}(2c/n)^t\to1$. This identifies a strict original-price failure in the test. The construction supplies neither full matched optimality nor the fixed forbidden-class input. It isolates exactly why the two low endpoint information costs and a stationary crossing cannot by themselves be the missing argument.

## 8. Exact outstanding implication

For general $H_0$ the posterior experiment of §3 can condition on several actual positive slots. It does not give the macroscopic vertex cover of §2. On reciprocal stocks one must rule out the simultaneous masks of §6 under the original proper inequalities, or prove that some admissible construction has sufficient clipped mass despite them. Their total cost in (37.16) is measured on the reference products, which may have tiny mass on the very arcs carrying the original matching. No proved upper bound on the conditional information closes this step. Outside the reciprocal case the first receipts need not even have the required joint supports or the surplus in (37.17). Thus these results do not prove the universal signed-apex alternative.



