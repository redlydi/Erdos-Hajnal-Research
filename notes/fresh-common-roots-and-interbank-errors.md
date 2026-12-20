# Fresh common roots on one lane and a lower bound on interbank errors

**PARTIAL — GENERAL ERDŐS–HAJNAL REMAINS OPEN.** The new argument is in §§1–4. A single bank per index suffices. The common root is chosen *after* the banks and their pairwise exceptional sets. The price for residual error density is linear in the actual rank cap, even on a pair of positive slices. Neither a preassigned mixed root nor a lower bound on the total mass of the banks is required. Section 5 gives a separate obstruction to deriving the needed system just from hereditary ordinary products and both normalization floors.

Inputs at the start of this calculation: [Dot-1 5190889](https://github.com/redlydi/Erdos-Hajnal-Research/blob/519088925499d6ae7d4f4ec5e9d7ac7e30d5d3a0/notes/dot1-global-crown-mixed-root-gate-and-flat-obstruction.md), [Dot-2 61b9f18](https://github.com/redlydi/Erdos-Hajnal-Research/blob/61b9f18c62f59e465edb9f2d013dac7ae112386c/notes/dot2-exact-same-owner-and-marked-crowns.md), [Dot-3 c378635](https://github.com/redlydi/Erdos-Hajnal-Research/blob/c378635d3d2daaacdce41e00f844024fc1cc5fa8/notes/dot3-global-edit-entropy-and-spectral-transfer-round25.md), [Astra 1e9b51e](recurrent-products-and-pivot-cuts.md).

## 1. Finite statement

Write $Z$ for a graph on $z$ vertices, $A=\alpha(Z)$, $W=\omega(Z)$, $R=\max(A,W)$, and $p=z/(\Delta(Z)+1)$. Fix a graph $H$ and a vertex $v$ with at least one neighbor and one nonneighbor and suppose $F=H-v$ has EH exponent $0<c\le1$. Assume $Z$ excludes induced $H$. Take disjoint banks $B_i$ of orders $b_i\ge uz$ for $1\le i\le k$. Suppose $0<q\le1$ and

* every set of size at least $uz/4$ has both ranks at least $q$ times the respective ranks of $Z$,
* every set of relative size $s\ge1-q/2$ has stability number at least $sA$,
* $p\ge64/q$ and $\min b_i\ge64R/q^2$.

Put $L=\lceil4/q\rceil$ and $M=\lceil L^{1/c}\rceil$. For the pair $i,j$ minimize over a bit $e$ and two exceptional sets $D_i\subseteq B_i,D_j\subseteq B_j$ specific to this pair. Let $m_e$ count pairs of the wrong bit outside these two sets. Define
$$
 d_{ij}=\min\left[ q^{-1}\left(\frac{|D_i|}{b_i}+\frac{|D_j|}{b_j}\right)
                 + R\frac{m_e}{b_i b_j}\right].
$$
The denominator always uses the original banks. Put $\tau=1/256$.

**Theorem.** If $k\ge8M/q$, then
$$
 \boxed{\quad \frac1{k^2}\sum_{i<j}\min(\tau,d_{ij})
                   \ \ge\ \frac{q^2}{16384M}.\quad} \tag{1}
$$
In particular this applies separately to *every* sufficiently large subfamily at the same width. Only one physical cut per pair enters the minimum. Signs, deletions and residual errors can vary arbitrarily with the partner.

### Balanced choices of actual neighbors

For a single bank $B$ of order $b$, assign exactly $m=\lceil qz/4\rceil$ distinct roots $w$ a list of $\ell=\lceil qb/(8A)\rceil$ distinct neighbors in $B$. Each assigned row will have at least $b/2$ labels of $B$ outside its closed neighborhood. Each label will occur in at most $C=\lceil4m\ell/b\rceil$ lists.

Indeed forbid rows with more than $b/2$ closed neighbors in $B$. Their number is at most $2z/p$ by summing closed degrees over $B$. Greedily assign any remaining unused row with $\ell$ neighbors in the unsaturated labels. Before $m$ assignments at most $b/4$ labels are saturated. If stuck, the eligible unused rows $Y$ have size at least $(1-q/4-2/p)z$. Take a maximum stable set $I$ in $Y$. Delete from the unsaturated part of $B$ the closed neighborhoods of $I$. Each row there costs at most $\ell$ labels, since it has fewer than $\ell$ neighbors there. The remainder has size at least $3b/4-A\ell\ge b/2$. It adds at least $qA$ stable labels to $I$, which already has size at least $(1-q/2)A$. This is impossible. A root can itself be in the bank, and its own label has explicitly been excluded on both signs.

Choose $w$ uniformly in $Z$. If assigned, mark a uniform list entry $x^+$ and a uniform label $x^-$ outside its closed neighborhood in $B$. Write $P_w^s(x)$ for these conditional probabilities, set to zero on unassigned rows. Then
$$
 \max_{w,x,s}P_w^s(x)\le 8A/(qb),\qquad
 \max_{x,s}{\mathbb E}_w P_w^s(x)\le 2q/b. \tag{2}
$$
For the positive marginal multiply by $b$ and use $Cb/(\ell z)\le4m/z+b/(\ell z)\le q+(4+8A/q)/z\le2q$. For the negative one use $2m/z\le2q$. The second estimate is unnormalized. Conditioning on success before this calculation would lose a factor. The list argument is independent for each bank.

## 2. Simultaneous lifting and actual rank payment

Use the **same random root** for all banks. Conditional on it, sample the marks independently in the assigned banks. Let $S$ be the assigned indices. Fix minimizing data for every pair in advance. On $S$ declare a pair bad if

1. $d_{ij}\ge\tau$, or
2. either of its banks has either mark in its corresponding exceptional set, or
3. a pair of marks across the two banks has the wrong bit.

In item 3 it suffices to check pairs outside the exceptional sets. The probability of a bad pair (including membership in $S$) is at most $256\min(\tau,d_{ij})$. For $d_{ij}<\tau$, item 2 costs at most $4q(|D_i|/b_i+|D_j|/b_j)$. For any one of the four sign choices use the pointwise estimate of (2) on one side and its averaged estimate on the other. The sum over all four choices costs at most $64 A m_e/(b_i b_j)$. Conditional independence is used only given the root. This is where squaring the reciprocal positive slice width is avoided.

Every independent set in this bad-pair graph has order less than $M$. Otherwise on $M$ indices the minimizing bits define an ordinary quotient $J$. Every one of its four mark pairs per index pair has that bit. An induced $F$ in $J$ lifts by choosing the mark specified by $H(v,i)$ at the image of each role $i$ of $F$. All labels lie in different banks, differ from the root, and have all specified cross bits. This would give induced $H$. Hence $J$ has $L$ homogeneous indices by the assumed exponent.

Here is the payment for those indices. Use the original banks again. In each of the $L$ banks remove the union of its exceptional sets against the other indices, costing at most $Lq\tau\le5\tau$ of its labels. Order the banks. For each label left in bank $i$ sum its wrong degrees into the remaining later banks, dividing each degree by that later bank's **original** size. Discard labels with sum above $4L\tau/R$. By the definition of $d_{ij}$ this costs at most another quarter of each original bank. If the total error is zero the same conclusion holds.

Process in order. Delete from future banks the disagreements with each actually selected witness. Skip a bank if these last deletions have already cost it at least a quarter of its original size. Otherwise more than a quarter remains, so take a maximum homogeneous set of the common sign in the remainder. The union of the chosen sets is homogeneous and has size at most $R$. Thus the sum of all additional deletion fractions over all banks is at most $4L\tau$. At most $16L\tau$ banks were skipped. The witnesses in more than $L/2$ banks each have size at least $q$ times the ambient rank of the chosen sign, contradicting $Lq\ge4$. In particular no assumption about the rank of the small lists in (2) occurs here.

Finally $X=|S|$ has mean $\mu=mk/z\ge qk/4\ge2M$. By Turán's bound the expected number of bad pairs is at least
$$
 \tfrac12 {\mathbb E}(X^2/M-X)\ \ge\ \mu^2/(4M)\ \ge\ q^2 k^2/64M.
$$
The upper estimate proves (1).

## 3. A stronger simultaneous root property and the unavoidable mixed cuts

On the asymptotic scales of §4 take $k=p^{a+o(1)}$, $a>0$ fixed and $q=p^{-o(1)}$. Fix any positive integer $r$ and $\delta>0$. There is a common subfamily of size $p^{a-o(1)}$ on which **every** nonempty tuple of at most $r$ distinct indices has at least $zp^{-\delta}$ common assigned roots. To see this, intersect the assigned index sets of $d$ independent uniform rows, with $d\delta>ar+2$. The expected size is $k(m/z)^d=p^{a-o(1)}$, and the expected number of deficient surviving subsets is at most $\sum_{j=1}^r k^j p^{-d\delta}=o(1)$. Delete one index per deficiency. A slow diagonal even allows $r\to\infty$ and $\delta\to0$: at stage $j$ impose $r=j$, $\delta=1/j$ and retained size at least $p^{a-1/j}$ from a sufficiently late term on. This does not claim that all tuples use one predetermined root.

On such a tuple, even if the exceptional sets and the bit requirements are chosen *after the subfamily*, one can simultaneously avoid those deletions and errors on all four mark pairs whenever the total of the corresponding displayed costs in §1 (before minimizing) is below $p^{-\delta}/256$. Indeed the bad-event bound for the specified tests is then smaller than the joint assignment probability. One can omit untested pairs. No bits are inferred for them.

**One-sided variant for embedding.** For a putative labelled $F$ on distinct indices of this subfamily, specify just the mark sign $H(v,i)$ of each role. Pairs with at least one negative role have a cheaper test than the positive-positive estimate from (2). Write $\epsilon_{ij}$ for the fraction of wrong bits on the original bank pair for this labelled $F$. A sufficient contradiction is
$$
 16 A\sum_{\substack{i<j\\ i,j\in N_H(v)}}\epsilon_{ij}
 +4q\sum_{\substack{i<j\\ \{i,j\}\not\subseteq N_H(v)}}\epsilon_{ij}<p^{-\delta}.
$$
Indeed when at least one mark is negative its pointwise mass is at most $2/b_i$ and the other mark has unnormalized marginal at most $2q/b_j$. On positive pairs use (2). The union bound leaves a common row and actual representatives with every bit correct. This argument tests an actual tuple without having to obtain a scalar quotient or to pay rank on the marks. It leaves the positive-positive interfaces as the most expensive ones.

**Arbitrary fixed negative anchors, even outside the stock.** Here is a stronger form for the satellite question. Write $D=N_H(v)$, $E=V(F)\setminus D$. Use only $|D|$ distinct banks of the common subfamily, indexed by $D$. After choosing them, take *any* distinct actual labels $a_j$ for $j\in E$ inducing $F[E]$ anywhere in $Z$, even in these banks. Let $\sigma_i$ be the fraction of $B_i$ consisting of anchors or labels having any wrong bit to those anchors. For $0<\delta<1$ and $r\ge |D|$, necessarily
$$
 \boxed{\quad |E|/p+2q\sum_{i\in D}\sigma_i
           +16A\sum_{\substack{i<j\\i,j\in D}}\epsilon_{ij}
           \ \ge\ p^{-\delta}.\quad} \tag{3}
$$
Here the positive pair errors can be counted only on pairs of labels good to the anchors, still divided by the original sizes. In fact one can include any additional discarded labels in $\sigma_i$. A uniform root hits the closed neighborhood of any anchor with probability at most $|E|/p$ in total. The unnormalized probability of a positive mark in a discarded set is at most $2q\sigma_i$, and the remaining cross errors are treated by (2). Violating (3) therefore leaves a genuine common row with all the required marks. The anchors need no random sampling, root marks are distinct from them, and no auxiliary assignments have to agree across different tests.

In particular form the hypergraph on the $k$ original banks whose edges are the $|D|$-sets that can serve, in some order, as whole positive banks of an exact $F$ product with **some** correct negative anchors. It has an independent set of order $p^{a-o(1)}$, also for near-products violating the proposed bound in (3). Thus an alternative finish is to force this hypergraph to have independence number $\le p^{a-\zeta}$ for fixed $\zeta>0$. If we use all positive roles of disjoint old packets, those packets alone only give disjoint candidate edges in this hypergraph. Exact products in the union of surviving banks can use narrow fragments of many banks, which does not suffice for (3).

**Mixed pairs.** Put $\xi=q^2/(32768M)$. Join $i,j$ when $d_{ij}\ge\xi$. By (1) every subfamily of size $s\ge8M/q$ has at least $\xi s^2$ such pairs (in fact more, by truncation). Thus there are $k^{2-o(1)}$ of them. On each, even after deleting a total of $q\xi/2$ in relative vertex fractions, **both** bits still occur on at least $\xi b_i b_j/(2R)$ pairs each. Each bit also has a matching of size at least $q\xi\min(b_i,b_j)/4$ on the original banks, by taking the endpoint cover of a maximal matching. The graph of these pairs has independence number $<\lceil8M/q\rceil=p^{o(1)}$, so it contains every fixed clique size eventually by the elementary Ramsey bound. This conclusion also holds inside the common-root subfamily.

This supplies a large family of real conflicts with both signs and large matchings. The endpoints for different partners can still be different.

## 4. Inserting the result in the attempted proof

Assume a minimum-order EH failure, write $P=\alpha\omega$, and take the orientation after normalization. Every proper induced target, in particular $F$, has a fixed EH exponent. Here is the normalization used, to specify the quantifiers. On a bad sequence of orders $N$, $\rho=\log_N P\to0$, set $c_0=\sqrt\rho$, $\eta=\sqrt{c_0}$, $t=c_0+\eta$, $\lambda=c_0/\eta$. Minimize
$$
 P(U)y(U)^\eta |U|^{-c_0},\qquad
 y(U)=\frac{1+\min(\Delta(U),\Delta(\overline U))}{|U|}
$$
over nonempty induced subgraphs. Since greedy gives $P(U)y(U)\ge1$, the minimizer $Z$ has $z\ge N^{1-\rho/c_0}$. Complement both graph and target on a subsequence if needed, so $1/p=y(Z)=(\Delta(Z)+1)/z$. For relative width $s$ the objective comparison, $y(U)\le y(Z)/s$, and rank monotonicity give
$$
 P(U)\ge P(Z)s^t,\qquad y(U)\ge p^{-1}s^\lambda .
$$
Each rank separately inherits $s^t$. Qualitative Rödl with trimming at fixed tolerance forces $p\to\infty$ by the second floor. Also $R=z^{o(1)}$ and $\log_p z\to\infty$. No upper rank estimate from a probe is used.

For any $u=p^{-B}$ with $Bt=o(1)$ and $B=o(\log_p z)$, put $q=(u/4)^t=p^{-o(1)}$. All hypotheses of §1 hold eventually, including the near-full-set condition since $t\le1$. For any fixed $a>0$, $k\ge p^a$ disjoint banks of this width satisfy (1) with right side $p^{-o(1)}$. In particular **even a family of arbitrarily small total mass cannot have polynomially small average truncated cost**. This is stronger at small total mass than the exact-quotient degree test in Dot-2 §3. It need not improve that test at every scale.

For the literal Dot-2 stock use the full finite age minimization before this tilt and its exact product theorem, then its §2 exhaustion. The bank size parameter there is $b=\lfloor m p^{-D}\rfloor$, $m\ge zp^{-B_0}$, $B_0<1$, $D\to\infty$, $Dt=o(1)$ and $D=o(\log_p z)$. Use just one lane of the neutral subbanks, each of size at least $b/2$, and any $p^a$ indices for fixed $a$. Taking $u=b/(2z)$ is valid. Even if every old root is now constant, §§1–3 apply to these very banks. The fresh root can lie anywhere in $Z$. Neither its membership in a prescribed old row class nor any link to an old satellite is needed. The same proof works with arbitrary choices of one wide subbank per packet in this range. It does not work automatically on the absolute-cap marks of size $z^{o(1)}$.

| Input | Legitimate use | Missing implication |
|---|---|---|
| Dot-1 plateau and signed crowns | Mixed-root quotient gate on its own domain | Old sparse degree on the plateau |
| Dot-2 full age and tilt | Exact bounded products and both floors on $Z$ | Simultaneous cleanliness between different products |
| Dot-2 literal and wide-hit constructions | Two separate sources of actual banks | Exact matching misses together with every wide hit |
| Astra pivot histories | Fixed histories and exact products after the stated age or sample step | A uniform cost for a polynomial number of new roles |
| Dot-3 global edit entropy | One price on an actual tree of cuts | A forced net credit for such a tree |
| §§1–3 above | Arbitrary polynomial stocks and simultaneous bounded tests on $Z$ | Rich cuts on all smaller conditional label sets |

**Exact open sufficient step.** Force on this sequence, for some fixed $a,\epsilon>0$, a family of at least $p^a$ disjoint banks in the stated width range with
$$
 k^{-2}\sum_{i<j}\min(\tau,d_{ij})\le p^{-\epsilon}.
$$
Only this upper bound is missing on this route. One may discard a polynomially small fraction of pairs altogether, and the remaining cuts may have independent signs. For example, exceptional vertex fractions $p^{-\epsilon}$ and residual densities $p^{-\epsilon}/R$ suffice with exponent slack. Replacing $R$ by $p$ here is unjustified. The lower bound (1) rules out that output under failure, so this is a target for a contradiction, not an asserted construction.

**Attempt to continue from the opposite outcome.** On an $h=|H|$ clique of the mixed-pair graph set $\gamma=\xi/(2R)$. If, on every pair, each sign had density at least $\gamma$ on *all* subrectangles of relative side widths at least $\beta=(\gamma/2)^h/(2h)$, we could embed any labelled $H$ greedily. At each step a future role rules out fewer than $\beta$ of the original current bank for having desired fraction below $\gamma/2$ in its present pool. The surviving pool has relative size at least $(\gamma/2)^h$, so all these exclusions can be avoided at once. The banks guarantee distinctness. Consequently every such clique actually has a pair with a deficient smaller rectangle. The obtained robustness covers deletions of size $q\xi/2$ only. Retaining $\beta$ is a much stronger test. Repeated restriction at this cost also risks $t\log_p(1/\beta)$ being large. A concrete next question is whether these deficient rectangles can be chosen for many pairs with common surviving labels on each incident bank. A positive result has to pay their absolute widths or re-establish the hypotheses on another domain.

The three-color four-bank obstruction in Dot-2 has both signs at positive densities and extends every compatible pair to a third role, yet the four required roles demand four distinct colors. The fifteen-word shell and the arbitrary blocker cut in Dot-1 supply no simultaneous choices on different jobs either. The diluted marks example is consistent with (2): a root hitting only a vanishing special set cannot simply be declared an assigned root with the proved capacity. The all-scopes flat example lacks the required sparse normalization on its inheriting carrier. Four old role bits may disagree freely here, since the argument takes one bank before making *new* marks. No global selection of old bits is concluded.

## 5. A separating example with both floors and recurrent exact ordinary products

Here is a test of the attempted upper bound above. For any **fixed finite** list of ordinary templates there are graphs with the sparse normalization, actual two-rank inheritance and two-sign degree floor as in §4 with exponents tending to zero, and exact products of every listed template at inverse-power widths in every fixed-power-wide subset, yet with **no** polynomial family of wide banks having the required small average cost. These graphs contain $H$. This isolates the need to use exclusion or stronger negative tests in *constructing* the banks as well as in (1).

Take a fixed graph $T$ of order $r\ge3$ containing the list, for instance their disjoint union with padding. Let $s$ tend to infinity through integers, $n=s^8$. On $n$ letters take an $r$-uniform hypergraph of maximum degree $O_r(s)$, independence number below $\lceil n s^{-1/(2r)}\rceil$, linear and with no Berge triangle. To verify existence sample edges independently with probability $s/n^{r-1}$. A union bound with Chernoff gives the maximum degree. Each subset at the stated threshold has expected edge count $\Omega_r(ns^{1/2})$, and the lower tail beats $2^n$. The expected number of pairs of edges sharing at least two letters is $O_r(s^2)$ by choosing their shared pair first. Three distinct edges cyclically sharing three distinct letters have expected count $O_r(s^3)$ by choosing these letters first. Delete one edge for each such obstruction, at most $s^4$ deletions with high probability. The independence bound survives. In the graph $D$ of pairs covered by hyperedges every clique has size at most $r$: every triangle lies in one edge by linearity and absence of Berge triangles, then fix one pair in a clique.

Use words of length $d=\lfloor(\log s)^{1/3}\rfloor$ on the letters, $N=n^d$. For distinct words inspect the first differing coordinate. If the two letters are a pair of $D$, prescribe the bit given by $T$ on the two positions of the unique ordered hyperedge (fix any ordering per hyperedge). These pairs form a support graph $D^{\circ d}$ of maximum degree $O_r(Ns^{-7})$ and clique number at most $r^d$. Give every other pair an independent bit of probability $1/s$ for one.

**Exact recurrence.** Starting with $Y$ of size at least $Ns^{-B}$, call a child prefix heavy when it has at least $1/(2n)$ of the current mass. Heavy children contain at least half the mass. If there are at least $\lceil n s^{-1/(2r)}\rceil$ of them their letters contain a hyperedge, yielding an exact $T$ product. Otherwise the heaviest child multiplies the relative density in its prefix by at least $s^{1/(2r)}/2$. Thus for fixed $B$ we finish within $O_r(B+1)$ levels, retaining width at least $s^{-O_r(B+1)}$ relative to $Y$. This argument works simultaneously in every such $Y$.

**Actual ranks and normalization.** With high probability the ambient maximum degree is $O(N/s)$ and $P\le s^{1+O_r(d^{-2})}$. For the latter, any $m\ge 2r^d$ words have at least $m^2/(4r^d)$ random pairs by Turán. Union bound over at most $N^m$ sets gives $\alpha=O(s r^d\log N)$ and $\omega=O(r^d\log N)$ using respective probabilities $\exp(-m^2/(4sr^d))$ and $2^{-m^2/(4r^d)}$. Also, on every set of size at least $s^{4d}$ the number of random ones is at most twice its total pair count divided by $s$, by Chernoff and a union bound.

Every $U$ of width at least $s^{-2d}$ has $\alpha(U)\ge c_r s$. Descend while a child contains more than $s^{-3}$ of the current mass, increasing prefix density by a factor $>s^5$. There are at most $2d/5$ descents. The current mass is still at least $s^{4d}$. Every word there has at most $O_r(s)s^{-3}+s^{-3}$ fraction of supported partners, using the shadow degree between children and counting its own child in full. The random ones bound and the average-degree stability bound prove the claim.

Minimize the objective of §4 with $\eta=d^{-1/3}, c_0=d^{-2/3}$ on this graph. First the minimizer has width at least $s^{-2d}$ by $P y^\eta\ge1$ and comparison to the whole graph. On that range $P y^\eta\ge(c_r s)^{1-\eta}$ whereas the whole graph has $P y^\eta\le s^{1-\eta+O_r(d^{-2})+O_r(1/\log s)}$. Hence the minimizing width is $s^{-o(1)}$. The two floors hold by the same comparison, and the sparse orientation is the original one with $p=s^{1+o(1)}$ by the ambient degree bound and greedy. Exact recurrence is preserved. These estimates do not require ranks to be inherited by a random restriction.

**No cheap simultaneous system.** Uniformly for disjoint $X,Y$ of sizes at least $s^{4d}$ with random fraction $\theta\ge1/s$ among their pairs, both bits have density at least $\theta/(2s)$ with high probability. The Chernoff tail $\exp(-\Omega(|X||Y|/s^2))$ beats the union bound by sizes. Fix disjoint banks of sizes at least $2s^{4d}$ in the minimizer and write $\theta_{ij}$ for the fraction of unsupported pairs. When $\theta_{ij}\ge 2/s$, either the two exceptional fractions sum to at least $\theta_{ij}/2$, or the remaining rectangle still has at least $\theta_{ij} b_i b_j/2$ random entries and both sides of size at least $s^{4d}$. In the second case each bit has at least $\theta_{ij} b_i b_j/(4s)$ entries there. Since $R\ge c_r s$, either case gives $\min(\tau,d_{ij})\ge c'_r\theta_{ij}$ with a fixed positive constant.

Choose a uniform independent representative in every bank. Each outcome on $k\ge2r^d$ indices has at least $k^2/(4r^d)$ unsupported pairs by Turán. Taking expectations gives the same lower bound on $\sum_{i<j}\theta_{ij}$. Terms below $2/s$ contribute at most $k^2/s$. Thus the mean truncated cost is $\Omega_r(r^{-d})=p^{-o(1)}$ for **every** such family, excluding the proposed polynomial saving even though all prescribed fixed ordinary products recur. Fixed inverse-power widths in the minimizer comfortably meet the size threshold.

Finally every set of size at least $N/s$ contains the fixed target $H$ with high probability. The support maximum degree leaves a $1-o(1)$ fraction of its ordered $h$-tuples entirely random. Greedy packing gives $\Omega_h(|Y|^2)$ tuples sharing no pair, since a chosen tuple rules out $O_h(|Y|^{h-2})$. Their independent chances of realizing $H$ are at least $(2s)^{-\binom h2}$, enough to union bound over the sets. Thus even the minimizer contains $H$. This example has no claim of a common negative extension table or of genuine global exclusion.

## 6. Next test on the actual stock

There is a useful scale check for the anchor route (3). In $Z$ take a uniform sample of $\lceil p^K\rceil$ labels, for fixed $K>2/c$ sufficiently large. By the two-sign degree replay of Dot-2 §1 the sample has both ranks $\le p^{1+o(1)}$ for some outcome. Make a hyperedge out of the positive positions of every labelled $F$ in this sample. Its independence number is at most $p^{(1+o(1))/c}$, since any independent subset omits $F$. This meets the desired hypergraph threshold at the level of singletons. To transfer it, it would suffice to replace each sample position by a single disjoint bank of width $p^{-O(1)}$ and preserve on a subhypergraph of independence at most $p^{K-\zeta}$ the tests of (3) with left side $<p^{-\delta}$ for a fixed $0<\delta<1$. Negative anchors may change per edge. Each positive bank must be shared across its incident edges. No claim is made that such an inflation exists.

Bounded-degree thinning alone fails this test when $|D|\ge2$. A hypergraph of maximum degree $\Delta_*$ admits a greedy proper coloring with $\Delta_*+1$ colors, since each incident edge forbids at most one color. Thus retaining the independence bound requires maximum degree at least $p^\zeta-1$. A separate width charge of even one fixed power per incident edge would not justify the fixed-width conclusion. The issue is simultaneous reuse of the positive positions. The singleton sample and the full-width banks are not interchangeable.

**Verification scope.** The finite constants and the three-color test were checked separately. The arguments above are paper proofs. There is no Lean verification, no general exponent, and no assertion of literature priority.
