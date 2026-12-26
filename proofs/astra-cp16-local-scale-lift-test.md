# CP16. A one-cut test at the local rank scale

**PARTIAL for EH.** On either of two separately selected optimizers this gives a restriction at *every* sufficiently diffuse stock. It reduces the many-block calculation of Dot-2 R87 CP16 to one minimization and one literal failed lift. The small parameter for the energy version is $s_0=s-2\tau$.

## 1. Combinatorial input fixed before optimization

Suppose general EH fails. Take a minimum-order bad target $H$ and $F=H-v$. Then $F$ has an EH exponent. So do fixed lexicographic powers of $F$, by substitution, as in [the trace argument §1](astra-growing-trace-cubes.md). We use [Cinna Davis's finite relaxed-lift theorem](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/), following [Huang, Zhou and Zhou](https://arxiv.org/abs/2611.01963). Its conclusion is finite forcing from a fixed power of $F$, with both the second-child pairs and same-index pairs free. Apply it also to the complemented target. These two applications give finite horizons for each desired sign, by complementing back as required.

In detail, in sign $\sigma$ the lift required below uses distinct $x,a_i,b_i$. Vertex $x$ misses all $a_i$ and sees all $b_i$ in that sign. For $i\ne j$ the $a_i a_j$ and $a_i b_j$ bits are those of the index graph in that sign. This is the complement of the relaxed lift of the complemented index graph. Fix a horizon large enough to include **every** shape at every step in the two finite sequences. Among subclasses of the original $H$-free class given by excluding lists of types through this horizon and still failing EH choose one with inclusion-minimal set of present types. Removing any further present type gives EH by minimality. The initial powers are present since otherwise this class already has EH. In either orientation, some present type $T_\sigma$ has no present lift of the stated kind. Otherwise successive choices of present lifts, without any requirement of common host graphs at intermediate steps, contradict finite forcing. A lift containing the prohibited type as index subgraph restricts to a prohibited lift. Complement the entire selected class and all types if the owner is reoriented. Fix this class **before** selecting an optimizer. A post hoc imposition of the absences on another graph is invalid.

Write $k$ for the larger order, and $c,\delta>0$ for common lower bounds on the two omission constants, with $\delta\le1$. In the selected class any $n$-vertex graph missing the corresponding $T_\sigma$ has homogeneous number at least $c n^\delta$. All constants below may depend on these fixed data.

We use only the qualitative [Rödl restricted-set theorem](https://people.maths.ox.ac.uk/scott/Papers/rodl.pdf). There exist $b,\epsilon_0>0$ such that a set with conditional maximum atom at most $\epsilon_0$ contains an actual substock of relative mass at least $b$ with all relative closed rows in one sign at most $1/(8k)$. To see this, approximate the conditional measure by rational masses and blow up into independent clones. These graphs exclude a fixed graph containing the forbidden target and having no nonadjacent twins. One example adjoins to each original vertex a distinct private leaf and joins all the leaves to each other (target order at least three). Two nonadjacent vertices of this extension have distinct open neighborhoods, so its occurrence would project injectively. Apply Rödl at accuracy $\epsilon$ and pass to a subsequence of clone proportions. The limiting fractional substock has mass $a\ge a_0>0$ and ordered **off-diagonal** sign mass at most $\epsilon a^2$. Select actual labels independently with their retained fractions. Total mass has variance at most the maximum atom, and expected ordered sign mass is at most $\epsilon a^2$. For sufficiently small maximum atom there is a selection of mass at least $a/2$ with ordered sign mass at most $4\epsilon a^2$. Delete labels of selected sign-degree greater than $a/(64k)$. The deleted mass is at most $256k\epsilon a$. Take $\epsilon<1/(1024k)$, $b=a_0/4$ and reduce $\epsilon_0$ to at most $a_0/(64k)$ to include the diagonal.

## 2. Common deterministic hypothesis with two independent derivations

Keep the original prices on the selected graph, $P(U)=\alpha_u(U)\omega_v(U)$. For all nonempty subsets of an allowed region assume
$$
 P(U)\ge K m(U)^q Y(U)^{-\xi},                               \tag{16.1}
$$
where $0<Y\le1$ and each sign has a closed row of conditional mass at least $Y(U)$. The parameters have $q/\xi\to0$, $q\to0$.

* On R35 use the whole graph, $Y=y_U(m_U)$, $K=e^{-\xi}p^{-\xi}$, $q=s$. This is precisely [R35 (3)](astra-round35-strict-overlap-full-optimization.md).
* On R219 use $A=\{c_i^+,c_i^-\ge p^{-L}\}$ for any fixed $L>2$. Its mass tends to one by (219.7). Take $Y=\min_\sigma D_\sigma(m_U)$, $K=e^{-2\xi-2\tau}p^{-\xi-2L\tau}$, $q=s_0$. Apply (219.4) to the original normalized ranks on $U$, using the minimizing trial sign, original linear fields nonnegative and new closed rows at most one. For full support use comparison with $\eta$ and for proper support drop the favorable $\eta$. This is an independent proof of (16.1).

Fix an actual $U$ in the respective region. Define
$$
 Z=\max\{Z_*,[P(U)/(K m(U)^q)]^{1/\xi}\},\qquad M_U=\max_{i\in U}m_i,
$$
where $Z_*$ is a sufficiently large constant depending only on the fixed data. Let $a$ be any integer with $a\delta>6$ and $a>6$, and take $D=ak+5$, $C_0=2a+ak+10$. For every $q<r<1$ we claim
$$
 \boxed{\quad
 \frac{M_U}{m(U)}\le Z^{-C_0-\xi/(r-q)}
 \quad\Longrightarrow\quad
 Z^{-Dr}\le 1-(b/(2k))^r\le r\log(2k/b).
 \quad}                                                       \tag{16.2}
$$

## 3. Proof of the test

Choose a nonempty actual $S\subseteq U$ minimizing $P(S)/m(S)^r$. This is a selection of a support, with no change of either price or optimizer. Comparison with $U$ and (16.1) give
$$
 m(S)/m(U)\ge Z^{-\xi/(r-q)},\quad
 P(S)/(K m(S)^q)\le Z^\xi,\quad
 P(T)/P(S)\ge[m(T)/m(S)]^r\quad(\emptyset\ne T\subseteq S).
$$
Hence $M_S/m(S)\le Z^{-C_0}$, and for every such $T$,
$$
 Y(T)\ge Z^{-1}[m(T)/m(S)]^{q/\xi}
$$
by $P(T)\le P(S)$ and (16.1). Apply §1 to get $S'\subseteq S$ of mass at least $b m(S)$ and sign $\sigma$ of relative closed degree at most $1/(8k)$. On any restriction retaining more than $Z^{-3a}$ of $S'$, each sign has a conditional closed row at least $Z^{-2}$ eventually, since $q/\xi\to0$.

Take $\lfloor Z^a\rfloor$ independent labels in $S'$ according to $m_{S'}$. The maximum atom there is at most $b^{-1} Z^{-C_0}$. The closed-row encoding in [CP15 §2](astra-cp15-energy-atoms-and-shared-histories.md) now records at most $1+3aZ^2\log Z<Z^3$ positions and leaves fewer than $\lceil Z^4\rceil$ further members of any homogeneous subset with probability at least $3/4$, for $Z_*$ sufficiently large. Explicitly the two-sign union error is at most $2(1+Z^a)^{\lceil Z^3\rceil+1}Z^{-2a\lceil Z^4\rceil}$ plus $b^{-1} Z^{2a-C_0}$ for collisions. Thus $T_\sigma$ has labelled product probability at least $Z^{-ak}/2$ by omission and counting placements. This argument is uniform even if $Z$ stays bounded above, by the choice of $Z_*$.

For an anchor tuple of this type let $W_i\subseteq S'$ be all replacements for position $i$ with the required bits to the other anchors, excluding those other anchors. Conditional on the other positions, the probability of a successful tuple with $m_{S'}(W_i)<\theta=Z^{-ak}/(4k)$ is at most $\theta$. Summing gives an actual tuple with all replacement widths at least $\theta$. Remove all anchors and greedily choose disjoint $B_i\subseteq W_i$ of relative masses between $\theta/(4k)$ and $\theta/(2k)$. The atom bound pays the rounding and the removed anchors. Outside these banks and the closed anchor rows at least half the mass of $S'$ remains. Any such $x$ seeing all $B_i$ would give the forbidden lift by selecting one neighbor from each bank. Thus some $B_i=B$ is missed by a real stock $E$ of mass at least $b m(S)/(2k)$, and $m(B)\ge Z^{-D}m(S)$ by increasing $Z_*$.

For a genuine pure cut, $P(B)+P(E)\le P(S)$: one original rank adds and the other dominates the maximum, in either sign. This is the combinatorial part of Dot-3 R203 CP02, independent of R64. Apply the minimality estimates to $B,E$ simultaneously to get (16.2). No coupling of different failures or extrapolation of two-point contacts is used.

## 4. Consequences and boundary

For $U=V$ on R35 or $U=A$ on R219, $\log Z\le(1+o(1))\log p$, and $M_U/m(U)\le p^{-(1-o(1))/q}$ by the R35 atom bound or CP15. With $r=q(1+\sqrt\xi)$ the premise of (16.2) holds. Consequently
$$
 \liminf\frac{q\log p}{\log(1/q)}\ge 1/D.                    \tag{16.3}
$$
In particular this rules out a fixed positive interval of limiting ratios beyond the little-oh regime of R87 CP16. On R219 the bound uses $s-2\tau$ with no lower comparison to $s$. For either optimizer (16.2) applies even at arbitrarily large global $q\log p$ to individual diffuse stocks with small local $Z$. 

The implication is one-way. No choice of the parameters above guarantees an upper bound on the resulting $p$. A remaining possible sequence has large $Z$ on every stock meeting the atom threshold. The test does not give a contradiction there. Nor does it prove the original-root LP, whose input histories are more specific than the free second-child lift.
