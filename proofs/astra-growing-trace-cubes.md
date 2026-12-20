# A forbidden one-sided lift forces growing real trace cubes

**PARTIAL · General Erdős–Hajnal.** This is an additional general-target consequence of the finite-age method and the relaxed lift input identified in [Dot-2 round 21, §4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/07864631af8f548312399616155698303eb0cc4d/notes/dot2-round21-signed-rich-pairs-and-weighted-prime.md). It works with actual rows of the sparse owner. It does not need a supply of weakly pure fine blocks, and it does not prove that such blocks exist.

The conclusions are a uniform exponent for index graphs admitting an actual lift of the indicated orientation, an upper bound on the number of replaceable positions in a panel of small ranks, and shattering of order $\Omega(1/t)$ with all word cells of width at least $p^{-\beta/t}$ relative to the tested set. In particular **the number of core vertices grows**. A final step would have to prescribe enough of the internal signs of the core. The last section gives a quantitative obstruction to the hard sequence and identifies its range.

## 1. Choosing the age before choosing the panels

Use [§1 of the main paper](astra-physical-packets.md). Write $R(Y)=\max(\alpha(Y),\omega(Y))$, $A=\alpha(Z)$ and $p=z/(1+\Delta(Z))$. In that particular tilt,
$$
 0<\lambda\le t=o(1),\qquad \frac{\log p}{t}=o(\log z).
$$
Indeed $\lambda=a$ and $t=b+a$ since $a=\sqrt b$. Also $p^{1-a}\le P(Z)y(Z)^a\le N^\rho$, $t\ge\rho^{1/4}$, and $\log z\sim\log N$. Thus even $zp^{-C/t}$ is $z^{1-o(1)}$ for fixed $C$. Every use of these two additional scale facts is on this original tilt.

For a graph $J$ call a negative lift an actual graph on $x$ and distinct labels $a_i,b_i$ for the indices of $J$, where $x$ misses every $a_i$ and sees every $b_i$, and for distinct indices
$$
 a_i a_j=a_i b_j=J_{ij}
$$
in adjacency-bit notation. Both orders are required. Pairs $b_i b_j$ and $a_i b_i$ are free. Its complement is a relaxed lift of $\overline J$.

**External input.** Use the [finite relaxed-lift theorem](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/) credited to [Cinna Davis](https://itsdavis.com/), following the lift method of [Huang, Zhou and Zhou](https://arxiv.org/abs/2611.01963). Applied to $\overline H$ and then complemented, it provides a fixed lexicographic power $J_0$ of $H-v$ and a fixed $N_0$ such that $N_0$ successive negative lifts starting at $J_0$ force $H$. This is a finite combinatorial theorem, not an assumption of general EH. Its proof tracks the pairs on which a change remains possible along an infinite branch. Replaying a change with first children at the other positions leaves their bits fixed. A clique of flexible pairs permits all desired changes, while an induced copy of the deleted graph on fixed pairs can use the next apex. The starting lexicographic power ensures this alternative. Finite branching gives the uniform bound. We use only this theorem, without the purity equivalence.

The starting power has EH by substitution. For completeness, if the skeleton and the module graphs have EH then the substitution also has it. For one replaced vertex in a host with both ranks $\le n^\epsilon$, count skeleton copies by sampling $s=\lceil n^{2\epsilon/c_0}\rceil$ vertices, where $c_0$ is an exponent for the skeleton of order $f_0$. Every sample contains a copy. There are at least $(n/s)^{f_0}$ labelled copies. Freezing the other $f_0-1$ positions gives at least $n/s^{f_0}$ substitutes in one fiber. For small enough fixed $\epsilon$ their module exponent forces the module graph, completing the substitution. Decrease the exponent to handle bounded orders. Iterate only a fixed number of times.

Choose the horizon to include all lift shapes through $N_0$ steps (orders iterate by $u\mapsto2u+1$), in both orientations, and any fixed-product histories required elsewhere. Minimize the stabilized age by inclusion among failing sequences for the original target before tilting, as in [A.21 §1](astra-unified-general-eh-proof-attempt.md#1-inputs-and-quantifiers). A finite list of present types and absent types results. For every present type $T$ the class omitting the target, all absent types and $T$ has an EH exponent $c_T>0$. Otherwise a sequence in that class with subpower ranks, stabilized at the same horizon, contradicts minimality. The tilt has order $N^{1-o(1)}$ and subpower ranks, so it cannot lose such a $T$. After orienting, complement the entire list if necessary. No minimization over the later random panels is involved.

**Lemma 1 (lifted index graphs).** There is $e>0$ such that for every sufficiently late $Z$ and every index graph $J$ having a negative lift in $Z$,
$$
 R(J)\ge |J|^e .
$$

Indeed $J_0$ is present by its EH exponent. Some present type $T_*$ of order at most the penultimate lift size has **no present negative lift**. Otherwise starting at $J_0$ one could choose present lifts through all the levels, contrary to exclusion of $H$. The negative lift of any induced subgraph of $J$ is obtained by restriction. Thus $J$ omits $T_*$, since the finite list contains every possible lift of $T_*$. It also omits $H$ and all absent types because the first children induce $J$ in $Z$. Apply $c_{T_*}$, decreased to be at most one. $\square$

The crucial point is that the exponent is for the class simultaneously omitting the stabilized absences. No EH exponent for $T_*$ in isolation is asserted.

## 2. A deterministic budget on a physical panel

Let $Y=(y_1,\ldots,y_m)$ be distinct actual labels, $m\le p^K$ for a fixed $K$. Write
$$
 C_i(Y)=\{w\in Z\setminus Y:\ \forall j\ne i,\ wy_j=y_i y_j\}.
$$
Fix $0<\kappa<1$. Then
$$
 \#\{i: |C_i(Y)|\ge z p^{-\kappa/t}\}
 \ \le\ p^{\kappa+o(1)} R(Y)^{1/e}.                               \tag{1}
$$
The little-oh is uniform over such panels for fixed parameters.

**Proof.** Denote the number on the left by $l$. If positive, choose disjoint subsets of the designated $C_i$, each of size $\lfloor zp^{-\kappa/t}/(2m)\rfloor$, greedily. Even fully overlapping cells permit this. The scale bound of §1 makes rounding negligible. In each subset choose a real stable set $S_i$ of size at least $A p^{-\kappa-o(1)}$ by the floor. A uniform physical $x$ has an actual neighbor in $S_i$, avoids $N[y_i]$, and lies outside $Y$ with probability at least
$$
 |S_i|/A-A/z-1/p-m/z\ \ge\ p^{-\kappa-o(1)} .
$$
Here the closed-neighborhood inequality is [Theorem 1's stable addition](astra-physical-packets.md). Since $\kappa<1$ the subtracted terms are smaller. Some one $x$ therefore works for $lp^{-\kappa-o(1)}$ indices. Choose any one touched neighbor $b_i$ at each such index and let $a_i=y_i$. The cells guarantee both cross orders and disjointness. No $b_i b_j$ test is required. Lemma 1 bounds the number of working indices by $R(Y)^{1/e}$. This proves (1).

**Variant.** Equation (1) is still true if each counted position offers a set of size $2zp^{-\kappa/t}$ of replacement labels which may each disagree on at most $d$ other panel coordinates, for a fixed $d$, with a constant factor $2d+1$ on the right. After picking the actual neighbors, direct an arc to each disagreement and restrict to an independent set in the underlying graph, of size at least the number of indices divided by $2d+1$. The disjoint thinning is done before choosing the common apex. The same proof gives the factor $2d+1$ for variable $d$.

## 3. Random panels and trace entropy

Fix constants
$$
 0\le \theta<\kappa<1,\qquad K>\kappa+(1+\theta)/e+2.
$$
For an arbitrary actual $U\subseteq Z$ with $|U|\ge zp^{-\theta/t}$ choose a uniform ordered sample $Y$ of $m=\lfloor p^K\rfloor$ distinct labels of $U$. For $w\in U\setminus Y$ use its binary adjacency word on $Y$. A heavy word has at least $2zp^{-\kappa/t}$ realizations in $Z\setminus Y$, including possible vertices outside $U$.

**Lemma 2.** With probability $1-o(1)$ over $Y$, $R(Y)\le p^{1+\theta+o(1)}$ and only an $o(1)$ fraction of $U\setminus Y$ has a heavy word. Both statements are uniform in the choice of $U$ at the indicated scale, with a separate random draw in that $U$.

**Proof of the sample rank.** For the replay on $m+1$ positions put $s=m+1$ and stop when the residual has size at most $|U|/s^2$. While it is larger, in either sign the maximum closed degree as a fraction of that residual is at least
$$
 d_0=p^{-1}(p^{-\theta/t}/s^2)^\lambda\ge p^{-1-\theta-o(1)}
$$
since $\lambda\le t$. At most $L=\lceil 2\log(s)/d_0\rceil+1\le p^{1+\theta+o(1)}$ selected maximum-degree queries suffice to reach the cutoff. To bound a stable subset of the sample, repeatedly query a canonical maximum closed degree vertex. If in that subset, record its sample position and delete its closed neighborhood. Otherwise delete just the vertex. Unrecorded members of the stable subset survive. A proposed list of positions determines the residual after exposing only those positions, by deleting single vertices until encountering the next recorded vertex, and proceeding by single deletions after the last. Invalid lists are discarded. Given those labels the other positions are uniform without replacement. The chance of some list and $3L$ further positions in the final residual is at most
$$
 2(L+1)s^{4L}(2/s^2)^{3L}=o(1)
$$
including both signs. The leftover pool for the probability bound has size at least $|U|/2$ by §1. Thus the rank on the sample is at most $4L$ with high probability. The same bound holds on its first $m$ positions.

**Proof of the mass assertion.** Draw $w$ as the last of the $m+1$ positions. If its word on the first $m$ positions is heavy, its replacement set in the enlarged panel has size at least $zp^{-\kappa/t}$ after deleting $w$. By exchangeability the chance of this, on the permutation-invariant good rank event, is at most
$$
 p^{\kappa+(1+\theta)/e+o(1)}/(m+1)=o(1)
$$
by (1). The complementary rank event costs $o(1)$. Now average first over $Y$ and use Markov's inequality. This proves Lemma 2. $\square$

For such a panel the Shannon entropy of the word of a uniform $w\in U\setminus Y$ is at least
$$
 (1-o(1))\,\frac{\kappa-\theta}{t}\log p .
$$
This follows by bounding each light atom by $2zp^{-\kappa/t}/(|U|-m)$. More generally the same mass proof applies to Hamming balls of radius $\lfloor p^\tau\rfloor$ if $K>\kappa+(1+\theta)/e+\tau+2$, using the variant of (1) with a harmless change of threshold (use $3zp^{-\kappa/t}$). Hence the lower bound is not merely counting neighbors separated by a single coordinate.

## 4. A growing core with a lower bound on every true cell

**Theorem 3.** In addition to the preceding constants choose
$$
 0<\alpha<\min(\beta,\kappa-\theta),\qquad \theta+\beta<1 .
$$
For every such $U$ there are
$$
 q=\left\lfloor\frac{\alpha}{Kt}\right\rfloor
$$
distinct roots in $U$ which realize every one of the $2^q$ words on at least $|U|p^{-\beta/t}$ other labels in $U$ per word. The roots can be taken from a common panel $Y$ satisfying Lemma 2. Thus each cell has at least $p^{-(\theta+\beta)}$ of **each global rank**, by the original floor. This statement concerns actual word cells. It does not impose their intercell signs.

**Proof.** Fix a good panel from Lemma 2. At least $(1-o(1))|U|$ labels outside it have light words. Their distinct signatures number at least $(1-o(1))p^{(\kappa-\theta)/t}/2$ by the heavy cutoff. In particular $2^m$ is at least this large, implying $1/t=O(m/\log p)$ and $1\le q\le m$ eventually.

Discard every label whose restriction to some $q$-subset of $Y$ realizes a word of multiplicity less than $|U|p^{-\beta/t}$ in $U\setminus Y$. Even after counting all such subsets and words the discarded fraction is at most
$$
 (2m)^q p^{-\beta/t}\le p^{-(\beta-\alpha-o(1))/t}=o(1).
$$
Hence we still have at least $p^{(\kappa-\theta)/t}/3$ distinct light signatures. If no $q$ positions were shattered, the Sauer–Shelah bound would give at most $\sum_{j<q}\binom mj\le (2m)^q\le p^{(\alpha+o(1))/t}$ signatures, a contradiction. Each word on the resulting positions occurs at least once on a retained label. The rare-word deletion therefore guarantees its stated multiplicity in the original $U\setminus Y$. No product of conditional probabilities is being used. $\square$

**A further test of the internal signs.** Let $c$ be the exponent for $F=H-v$ in the main paper. No shattered core can induce $F$ on any subset, since the missing role's prescribed word would complete $H$. Thus
$$
 q^c\le R(Y)\le p^{1+\theta+o(1)} .
$$
In particular at $\theta=0$ a failure in this normalization must satisfy
$$
 \frac1t\le p^{1/c+o(1)}.                                             \tag{2}
$$
This is necessary, not contradictory for every $p,t$. A power of $p$ may dominate $1/t$. Taking larger fixed panel exponents does not reverse (2). The number of root roles here grows as $1/t$, so the fixed-horizon extraction may be applied to a **fixed** subtuple but cannot be invoked for the entire growing cube.

## 5. Direct consequence for approximate signed tables

Let $k\ge p^\gamma$ disjoint banks of width at least $p^{-D}$ have arbitrary nominal signs $J$ with mean wrong density $\le p^{-\xi}$, with $\gamma,D,\xi>0$ fixed. For every $0<d<\min(\gamma,\xi/4)$ the nominal graph has maximum rank at least $p^{de-o(1)}$ on this sequence.

Indeed, deleting index pairs of density above $p^{-\xi/2}$ leaves an available clique of size $\lfloor p^d\rfloor$ by Turán in the exceptional graph. In each bank discard rows with wrong fraction above $p^{-\xi/4}$ to any retained partner, losing $o(1)$ of its size. Use a true stable witness in each remainder. Stable addition gives open touch probability $p^{-o(1)}$ per bank. A uniform root has more than half the original bank in its closed neighborhood with probability at most $2/p$ by averaging the closed degrees of its labels. Hence a single apex touches $p^{d-o(1)}$ trimmed banks while leaving at least one third of each of those original banks available as nonneighbors in the trimmed set. Choose one minority neighbor $b_i$ at each such bank. Then choose the nonneighbors $a_i$ greedily to obey the nominal bits to all foreign $b_j$ and earlier $a_j$. The loss per choice is at most $2p^d p^{-\xi/4}=o(1)$ as a fraction of the original bank. The $a_i$ avoid the apex by closed nonadjacency. Lemma 1 applies to the actual negative lift on these indices. This proves the claimed nominal rank lower bound.

In contrast to an exact quotient, a polynomial nominal homogeneous set here still has wrong pairs. If $de>1$ and $\xi/4>1$, take equally sized original banks from the homogeneous subset, controlling errors as follows. If sizes differ, first equalize the initial $k$ banks by random subsets of the common minimum size and retain an outcome with no increase of the mean wrong density. Then perform the entire preceding argument on this equal stock. The final trimmed sizes differ by a factor $1+o(1)$. Their union has wrong-sign maximum closed degree fraction at most $O(p^{-de+o(1)}+p^{-\xi/4})$, contradicting the original two-sign degree floor $p^{-1-o(1)}$ there. This is a sufficient fine-table criterion. On the stock of the main paper the available number of jobs and error exponent fall short. In particular the all-zero nominal graph there already has a large stable set, so no contradiction follows simply from the new nominal rank bound.

## 6. Applicability and remaining problem

This argument first fixes a **finite** unliftable type, then applies its uniform exponent to arbitrary actual panels by hereditary restriction. It never asserts the recurrence of a pattern whose size varies with the sequence. Every large-alphabet count in §§3–4 is performed directly on the original labels. The negative orientation of the apex is essential in (1). The freely varying second-label bits are what allow thinning intersecting cells without demanding their product to be homogeneous.

What is still missing is a mechanism turning the growth of the number of well-populated words into a required **colored** core, or making many of the conditioned role interactions simultaneously cheap. For comparison, in a split graph take a stable set of $q$ vertices and a clique with a vertex for each subset, with exactly those cross-neighbors and as many duplicates as desired. All words occur, even though no four of the stable roots induce a path. This finite example illustrates the internal-sign issue only. It has none of the hard rank normalization of the hypothetical failure. Neither it nor the normalized local model refutes the global conjecture.
