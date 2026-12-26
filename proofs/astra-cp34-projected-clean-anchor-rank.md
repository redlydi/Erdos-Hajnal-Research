# CP34. Removing the helper-age condition for ordinary relaxed records

**PARTIAL for EH.** This strengthens [Dot-3 R229 (229.2)–(229.5)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/2fa55367f62cb3d5772c3548fad429f3eae39fc8/proofs/dot3-round229-native-star-clean-record-matching-and-two-sign-obstruction.md). No helper-helper sign, matching assumption on the records, or bound on the helper marginal is needed. The output is a bound on the entire projected anchor set, including when many records use one helper.

After CP33 the other branches were rechecked. The revisions read were Dot-3 R228–229 at 2fa55367f62cb3d5772c3548fad429f3eae39fc8, Dot-2 R88 CP01–06 at 65c8246bae74af7a090360387f20fc9274493cf7 (including the corrected replay cutoff), Dot-1 R106 CP04 at 94e396286afa0f507d3a7b4e790cef273c380003, Grok unchanged. The result below uses the physical forbidden-lift input underlying R229. It does not import an entropy coefficient from R228 into the R35 root test.

## 1. The projection theorem

Use the unliftable index $T$ of [CP16](astra-cp16-local-scale-lift-test.md) for the chosen orientation. Let $x$ be one actual apex and $\mathcal R$ a set of records $(a,y)$ with $xa-$ and $xy+$ and all three labels distinct. Require, for any two records with distinct anchors,
$$
 ya'=aa',\qquad y'a=aa'
$$
in adjacency bits, including the case $y=y'$. These are exactly the ordinary cross tests of R229. Let $P$ be the set of all represented anchors. For arbitrary nonnegative prices $u,v$ with stable and clique budgets one, respectively, on the actual graph,
$$
 \boxed{\quad\sum_{a\in P}(u_a v_a)^b\le1.\quad}             \tag{34.1}
$$
Here $b=2/\delta'+2$ as in R229, where $n^{\delta'}$ is the homogeneous bound for actual $T$-free stocks in the stabilized class, decreasing the omission exponent to absorb its fixed constant.

**Proof.** Choose **one** represented helper $f(a)$ for each anchor. Partition $P$ by the fibers $P_y=f^{-1}(y)$. For different fibers, if $a\in P_y$ and $a'\in P_{y'}$, then $aa'=ya'=y'a$. The first equality makes this bit independent of the choice of $a$, and the second makes it independent of $a'$. Thus every inter-fiber cut is uniform. Inside a fiber, distinct $a,a'$ have $aa'=ya'=ya$, so each nonsingleton fiber is complete or stable. Singletons cause no problem.

Take one representative from each fiber. This actual induced quotient $Q$ is $T$-free. A $T$ among its representatives would use their distinct chosen helpers, disjoint from all anchors by the apex signs, to give the prohibited relaxed lift. Helper-helper bits are free. We have made no claim that $P$ itself is $T$-free.

Give each quotient vertex the prices $U_y=\alpha_u(P_y)$ and $V_y=\omega_v(P_y)$. They are feasible on $Q$ since witnesses unite across the uniform cuts of a compatible packet. On a stable fiber $U_y=\sum u_a,\ V_y=\max v_a$, and on a complete one the operations reverse. In either case
$$
 \sum_{a\in P_y}(u_a v_a)^b\le(U_y V_y)^b.
$$
Summing and applying the weighted omission bound on the real $Q$ proves (34.1).

For completeness, set $d=1/\delta'$ and let $z_i=U_iV_i$, $z=\max z_i$. For $0<t\le1$, labels with $z_i\ge t$ have each price at least $t$, so there are at most $t^{-d}$ by the omission bound and the two budgets. If $z\le1/2$, integration gives $\sum z_i^b\le b z^{b-d}/(b-d)\le1$. If $z>1/2$, every other product is at most $1-z$ by the pair budget in the applicable sign. Their sum of powers is at most $b(1-z)^{b-d}/(b-d)\le 1-z$. Add $z^b\le z$. The empty quotient is trivial.

## 2. A one-sided near-atomic bound and actual conflict packing

Let $\mu$ be any subprobability on genuine records at this $x$, $\rho_a=\sum_y\mu(a,y)$. For every cross-clean subfamily $\mathcal R$ of its support,
$$
 \sum_{(a,y)\in\mathcal R}\mu(a,y)\frac{(u_av_a)^b}{\rho_a}\le1.   \tag{34.2}
$$
Each represented anchor pays at most its own summand in (34.1). The helper may be a single atom. In particular on either owner separately, for anchors in its allowed region, if $\rho_a\le C m_a^{1-\gamma}$ and $\gamma+bq<1$, then
$$
 \mu(\mathcal R)\le C K^{-b} M^{1-\gamma-bq}.                \tag{34.3}
$$
This uses only $u_av_a\ge K m_a^q$ at the anchors. In [CP25](astra-cp25-common-apex-transport.md) one can take $C=2,\gamma=0$, uniformly in the apex before dividing by its actual success mass. For a fixed number of native losses in the anchor cap, $\gamma=O(q)$ and polynomial $C$, the bound is still smaller than every inverse polynomial. The severe helper-age alternative of R229 §3 has thus been removed for the ordinary cross tests.

There is a simultaneous packing conclusion. Put an edge on records with distinct anchors when either required foreign bit fails. While a positive-mass edge remains, pair its endpoints with mass the lesser of the two remaining record masses and subtract it from both. This terminates since one record is exhausted each time. The remaining support is cross-clean, so at most the right side of (34.3) remains. The paired law has total mass at least half the difference between the starting mass and that bound. Its two endpoint marginals **together** cost at most $\mu$ at every record. Equal helpers on a bad pair are possible, and are not presented as two distinct witnesses. If the subfamily has one distinct helper per anchor to start with, the paired records keep that property. This is a packing of disagreements, not of induced lifts.

## 3. What the stronger bound pays in the two-sign test

In the two independent coverage laws of R229 §4 write $\nu$ for the normalized record law, $\rho$ now for its anchor marginal and $\beta^+,\beta^-$ for the two inclusion probabilities. Their intersection is cross-clean. Taking expectation in (34.2) for $\mu=\nu$ gives
$$
 E_\nu\left[\frac{(u_av_a)^b}{\rho_a}\beta^+\beta^-\right]\le1,\qquad
 E_\nu\log\frac1{\beta^+\beta^-}\ge H(\rho)+b E_\rho\log(u_av_a).
$$
There is no helper entropy term or age ratio. Combining with the Nash aggregation (229.6) yields a lower bound $-H(\rho)+b E_\rho\log(u_av_a)$ for the mean log product of the two aggregated prices. Adding $q H(\rho)$ still leaves a nonpositive guaranteed expression. Even the stronger projected bound therefore does not force the original positive-score contradiction by this calculation. A direct physical use of the packed disagreements, or a stronger price receipt, is still missing.
