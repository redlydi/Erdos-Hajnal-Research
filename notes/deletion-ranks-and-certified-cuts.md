# Ranks with a deletion budget and simultaneous certified cuts

**General EH remains open.** We prove an unconditional structural implication for sequences with subpower homogeneous sets. It applies to actual two-sided repairs in the minimal-bad-target reduction. The bound is relative to the rank of the specific relation being charged. The final vertices representing different incidences of one role may differ.

## 1. Statement

Let $G$ run through graphs on $N\to\infty$ vertices omitting a fixed induced graph, with $P=\alpha(G)\omega(G)=N^{o(1)}$. Fix a finite nonempty list of graphs $J$ with the EH property, each with a specified unordered pair of distinct roles. Repetitions with different pairs are allowed. For $D\subseteq V(G)$ let $C_J(D)$ on $V(G)\setminus D$ join two vertices if some injective induced copy of $J$ in $G-D$ maps the specified pair onto them. Its edges have the actual bit of that pair. For a vertex set $U$ define
$$
 r_J(U,L)=\max_{|D|\le L}\alpha\big(C_J(D)[U\setminus D]\big).
$$
All cores are sought in the ambient graph. In particular removing labels can destroy certificates on surviving pairs. This is the reason for the budget.

There are an induced set $Z$ of size $z=N^{1-o(1)}$, an orientation (simultaneously complement all graphs if needed), and
$$
 p=z/(1+\Delta(Z))\to\infty,\qquad p=N^{o(1)},\qquad
 L=N^{1-o(1)},\qquad R_J=r_J(Z,L)=N^{o(1)}
$$
such that $L p^a=o(z)$ for every fixed $a$. The graphs $C_J$ are unchanged as pair relations by simultaneous complementation. The following holds for every fixed $B>0$, eventually, with an integer $s=p^{o(1)}$ tending to infinity and $M=\lfloor L/p^4\rfloor$.

Take **any** disjoint banks $B_i\subseteq Z$ with $|B_i|\ge zp^{-B}$. For each $J$ separately there is a graph $F_J$ on the same indices with $\alpha(F_J)<s$. Every edge $ij$ of $F_J$ satisfies
$$
 e_{C_J(T)}(B_i'\setminus T,B_j'\setminus T)
 \ \ge\ \left(1-\frac{10}{\log p}\right)\frac{|B_i||B_j|}{R_J} . \tag{1}
$$
This holds for **every** $|T|\le M$ and every $B_a'\subseteq B_a$ deleting at most $|B_a|/s^2$ labels for $a=i,j$. Deletions can depend on the pair. Thus any $s$ indices contain a cut passing this test. In fact the mean of the individually minimized densities on every $s$ indices reaches the same bound, as proved below. For a fixed $J$ even a matching of order $M/|J|$ of vertex-disjoint full frames is available on each passing cut by adding used labels to $T$. The passing cuts of distinct tests may differ.

In particular, at the rank scale $R_J$ a family of $p^\delta$ banks with a failure of (1) on every pair is impossible for every fixed $\delta>0$. This gives a strict rank contradiction with separately chosen exceptional sets and ambient core deletions. We have no upper bound of the form $R_J\le p^{1+o(1)}$ here.

## 2. Selecting the budgets before fixing the sparse set

Every set counted by $r_J$ is induced-$J$-free, since its own copy would provide a certificate surviving $D$. Thus $1\le r_J(U,L)\le P^{1/c_J}$ for nonempty $U$, where $c_J>0$ is an EH exponent. The ranks are nondecreasing both in $U$ and in $L$, and fixed ambient deletion witnesses are allowed. Put
$$
 A_L(U)=\alpha(U)\omega(U)\prod_J r_J(U,L),\quad
 h=\log_N(P^{1+\sum_J 1/c_J}),\quad c=h^{1/2},\quad
 \eta=h^{1/4},\quad \tau=h^{1/4}.
$$
Ignore finitely many initial terms. Let $y(U)$ be the smaller of the two maximum closed degrees divided by $|U|$. Define
$$
 f(L)=\min_{U\ne\varnothing} A_L(U)(N/|U|)^c y(U)^\eta .
$$
It is nondecreasing, $1\le f(L)\le N^h$, by the greedy bound $\alpha\omega\ge1/y$. At any minimizer $Z$ we have $z\ge N^{1-h/c}$ and $1/y(Z)\le P\le N^h$. Uniformly over budgets, $p=1/y(Z)\to\infty$. Indeed Rödl's theorem for the fixed forbidden graph, with degree trimming, gives for any fixed $b>0$ a subset of relative size $\delta(b)>0$ with $y\le b/2$ for large $z$. If $y(Z)\ge b$, monotonicity gives an objective ratio at most $\delta(b)^{-c}2^{-\eta}<1$. This uses the same standard input as [the earlier normalization](simultaneous-paths.md#2-application-to-arbitrary-forbidden-h).

Start at $L=\lfloor N^{1-\tau}\rfloor$. At the current minimizer compute its own $p$ and set $l=\lfloor L/p^4\rfloor$. Stop if
$$
 f(L)\le p^\tau f(l). \tag{2}
$$
Otherwise replace $L$ by $l$ and repeat. Each failed step decreases $\log f$ by more than $\tau\log p$, at a cost $\log(L/l)\le5\log p$ while $L\ge N^{1-2\tau}$. Crossing below that boundary by failures would spend at least $(\tau/5)(\tau\log N-O(1))>h\log N$, impossible. Here $h\to0$ and $h\log N$ is bounded below. This backward choice allows $p$ to vary arbitrarily with the budget. At the stopping step $l=M$ and $L p^a/z\le N^{-\tau+ah+h/c}=o(1)$ for fixed $a$.

For $W\subseteq Z$ nonempty, use the lower-budget objective at $W$, (2), and $y(W)\le y(Z)z/|W|$. All other rank factors at $(W,M)$ are at most their respective values at $(Z,L)$. Consequently, for each test,
$$
 r_J(W,M)\ge R_J p^{-\tau}(|W|/z)^{c+\eta}. \tag{3}
$$
The same inequality holds for the ordinary ranks with no deletion parameter. No degree bound has been transferred to a sample or to a smaller minimizer.

## 3. Proof of the cut bound

Write $g=\log p$, $u=p^{-\tau-(B+1)(c+\eta)}$ and $s=\lceil g/u\rceil=p^{o(1)}$. For a fixed test abbreviate $R=R_J$, $t=\lceil Ru\rceil\le R$. In particular $st\ge gR$. Fix any $s$ banks. For each pair independently of the other minimizations, choose trims and a deletion set $T_{ij}$ minimizing the left side of (1). Write $d_{ij}$ for this minimum divided by $|B_i||B_j|$. Take the union of the indicated trims in each bank and remove $T_0=\bigcup_{i<j}T_{ij}$ everywhere. This costs at most $1/s$ of each bank plus $s^2 M=o(zp^{-B}/s)$ labels.

In each bank greedily pack disjoint $t$-sets until the available remainder has size below $|B_i|/s$. Before each step the remainder has size at least $zp^{-B-1}$. By (3) each new set can be furnished with a deletion witness of size at most $M$, disjoint from it, making it independent in the corresponding relation. At least $(1-3/s)|B_i|$ labels are packed. Choose one such packet $I_i$ uniformly per bank independently, retaining its witness $D_i$. Each label has inclusion probability at most $t/((1-3/s)|B_i|)$. With probability at least $1-1/g$ no chosen witness meets a foreign chosen packet. Indeed condition on the witness in its bank and bound the total failure probability by $2s^2 M t/(zp^{-B})=o(1/g)$, since $t\le N^h$ and the slack in $L/z$ dominates $h$.

Count cross edges on each pair in its own graph $C_J(T_{ij})$, and let $X$ be their total. Independence between separately sampled packets gives
$$
 \mathbb E X\le \frac{t^2}{(1-3/s)^2}\sum_{i<j}d_{ij}.
$$
On the no-hit event put $D=T_0\cup\bigcup_i D_i$, of size at most $(s^2+s)M\le L$. All packets survive. On their union $C_J(D)$ has no internal packet edges, and each cross edge was counted since deleting more labels cannot create an induced copy on surviving labels. Its independence number is at most the **upper** budget rank $R$. By the greedy random-order bound $\alpha\ge v^2/(v+2e)$ (retain vertices preceding all their neighbors and apply Cauchy–Schwarz),
$$
 X\ge\frac{(st)^2}{2R}\left(1-\frac{R}{st}\right).
$$
Combining these bounds, without conditioning the upper expectation on success, yields
$$
 \frac{1}{\binom{s}{2}}\sum_{i<j}d_{ij}\ge
 \frac{s}{s-1}\,(1-3/s)^2(1-1/g)^2\frac1R
 \ge (1-8/g)/R.
$$
Hence taking all pairs satisfying (1) gives $\alpha(F_J)<s$. In particular the loss in the density threshold tends to zero even when the ratio of upper to local packet rank tends to infinity.

## 4. A simultaneous realization in the ordinary graph

For any fixed $0<\epsilon<1$ put $b=\epsilon/12$, $k=\lfloor p^b\rfloor$, $m=\lfloor p^{1-\epsilon}\rfloor$. There are independent roots $x_1,\ldots,x_k$ in the oriented $Z$ and disjoint banks $B_i$ of size at least $z/(16p)$ seeing just $x_i$ among the roots. On these banks take the graphs of (1) with $B=2$. For **every** test and **every** one of its support edges simultaneously, we can exhibit $m$ true $J$-copies with the two marked vertices in the corresponding banks. The full copies are mutually vertex-disjoint, miss all roots and can avoid any prescribed set of at most $M/2$ labels. Here the prescribed set concerns the copies; the roots are fixed first. Between marked vertices belonging to distinct banks the only edges are the designated pairs with bit one. Edges inside a bank and from cores to foreign copies are unrestricted.

To prove this, minimality at the upper budget gives $y(W)\ge p^{-1}(|W|/z)^{c/\eta}$ on $Z$. Thus at least half the vertices have ordinary degree $\ge z/(8p)$; otherwise take a low-degree half. Draw $k$ roots independently from those high-degree vertices. For any label the neighborhood inclusion probability is at most $2/p$. The expected total size of pairwise neighborhood intersections is $O(k^2 z/p^2)$, and the expected sum of ordered cross edge counts over distinct positions is $O(k^2 z^2/p^3)$, by summing over the actual edges. Repetitions or adjacent roots cost $O(k^2/p)$ in probability. Markov gives an outcome with intersections totaling at most $z/(16p)$ and cross edge sum at most $p^{3b}z^2/p^3$. Delete multiply covered labels to obtain the banks.

Discard from each bank vertices having more than $p^{-1+4b}$ fraction of neighbors in any one foreign bank. The sum of discarded fractions is $O(p^{-b})$, by the cross edge sum and minimum widths. Request the copies in any order. Ban all roots, prescribed labels and previously used vertices as $T$. Since the list is fixed this costs at most $M/2+O(k^2m+k)\le M$. From each endpoint bank also discard neighbors of previously used marked vertices from foreign banks. Together with the initial discard this costs at most
$$
 O(p^{-b}+k^2m p^{-1+4b})=O(p^{-b}+p^{-\epsilon/2})<1/s^2.
$$
Apply (1) to the current pair. The resulting actual edge of the certificate relation supplies a full copy in the ambient graph with the permitted endpoints. The core need not lie in $Z$. This argument uses the very same roots and banks for all requests, without an independence assumption on conflicts.

## 5. What the induced exclusion changes

For the minimal bad target use [Dot-1, §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/39fe0ea2eb6b4fa0333ef5209de395747c1110ea/notes/dot1-full-chain-and-local-completion-obstruction.md). In brief, minimize order, then edit distance to a labelled star. Substitution closure gives a prime target. There is a missing star edge and an extra nonstar edge; otherwise there is a universal vertex or a subgraph of a star, both excluded by minimality. Correcting either discrepancy gives an EH graph. Use these two repairs as the tests, remembering to swap the signs on complementation.

In this application every surviving core gives an entire pure rectangle in the original ambient graph. Indeed the two endpoint signatures to the fixed other roles differ by absence of twins, and any opposite bit across the two signatures produces an actual forbidden copy. Thus all the simultaneous marked pairs above have genuine whole-product witnesses. In particular for the sparse sign one gets matchings with no other cross edges between the two banks. Interior edges prevent calling these induced matchings.

For bit one, (1) uses $R_J\ge\alpha(Z)$, with no reverse comparison proved here. The product bound only gives $R_J\le P^{1/c_J}$. We have neither a comparison $R_J\le p^{1+o(1)}$ on this owner nor a way to make the different marked vertices at an index coincide. Even if both supports were complete, the latter issue would remain. See [the prism construction](prism-certificate-bank-obstruction.md) for a finite separation. The result strengthens the simultaneous cut test and its deletion tolerance; it leaves the general EH assertion unresolved.

## 6. Verification scope

Run `python3 experiments/check_deletion_ranks.py` from the repository root with assertions enabled. On all 1,024 labelled graphs of order five, marking the ends of a three-vertex path, the script checks the deletion shadows and 2,835,120 two-packet unions, including the quadratic independence inequality. In 430 graphs a single deletion strictly increases the maximum over deletion choices. The script also checks the separate prism example. Wolfram real quantifier elimination verified the final scalar estimate for $s\ge g\ge11$ and the exponent inequality in §4. These checks cover finite arithmetic and constructions. The asymptotic proof has not been checked by Lean.
