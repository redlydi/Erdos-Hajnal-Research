# Normalized ranks alone do not finance local clique toggles

**Scope.** This is an existence theorem for a local model. It has the two rank floors, the two relative degree floors, small ranks, row control, polynomially many narrow banks and a fixed prohibited transversal through a distinguished bank. It contains the prohibited graph elsewhere. In particular it is **not** a counterexample to Erdős–Hajnal, to the full-age input, or to a statement assuming global induced exclusion.

We address the question left by [the previous local example, §5](../notes/astra-joint-switch-entropy-closure.md). Its disjoint components violate the rank floors. Here one can impose those floors, including on all conditioned vertex subsets, and still have expensive descriptions at a designated narrow stock. We test clique toggles with reselected labels as in that paper. We make no Seidel-switch or private-tag claim.

## 1. Statement

There are graphs $Z$ of order $z$ with $p=z/(1+\Delta(Z))\to\infty$, $p=z^{o(1)}$, $\alpha(Z)\omega(Z)=z^{o(1)}$, and $t,\lambda\to0$ positive such that for every nonempty $U\subseteq Z$ of width $u$,
$$
 R(U)\ge R(Z)u^t\quad (R=\alpha,\omega),\qquad
 y(U)\ge p^{-1}u^\lambda,\qquad
 y(U)=\frac{\min(1+\Delta(U),1+\Delta(\overline{Z[U]}))}{|U|}.
$$
There are equal disjoint banks $B_0,B_1,\ldots,B_k$, $k=p^{1+o(1)}$, each of width $p^{-801+o(1)}$. They have the following properties.

* Every physical row into any other listed bank has positive fraction at most $p^{-1+o(1)}$. In every transversal through $B_0$ the neighbors of the pivot form a clique. Thus no five-site transversal through it induces $C_5$ in any labelling.
* For **every** four distinct followers, every graph obtained from the empty five-site baseline by toggling the clique on any subset is available on these five banks with actual representatives. Independent uniform labels fail the test of *all* clique toggles on those sites with probability at most $p^{-1+o(1)}$. Different tests may choose different representatives. One can pre-store the finite list of witnesses.
* For every fixed $0<\beta<1/2$ and **every** set of $l=\lfloor p^\beta\rfloor$ listed banks, the stable event has probability $1-o(1)$. Under ordinary conditioning on this event, any jointly randomized shared-pair rectangle certificate of the zero bits has
$$
 \frac1l\sum_i H(T_i\mid X_i)
 \ge \frac{\log l}{t}-(801+o(1))\log p-o(1)
 =\omega(\log p).
$$
A rectangle certificate has a fixed dictionary of anticomplete pairs of sides, one shared name per pair, and contains the observed labels on those sides. The randomness and overlap of admissible names are unrestricted.
* A copy of $C_5$ survives inside a single occupied cell of the construction. Thus the missing global hypothesis can be pointed to explicitly.

Here the local exclusion is stronger than banning just one labelled transversal. It is weaker than excluding the graph on arbitrary physical labels. The constants are chosen for separation of scales.

## 2. A sparse graph of cell pairs

Let $s$ run through sufficiently large integers. Use
$$
 r=4,\quad B=200,\quad n=s^{4B},\quad g=s^4,\quad
 N=s^{\lceil\log s\rceil},\quad M=N/n .
$$
There are $n$ cells, each of size $M$. In particular $M$ eventually dominates every fixed power of $s$ and $\log N=O((\log s)^2)$.

On the cell indices take a triangle-free graph $D$ of maximum degree at most $2s^B$ such that every set $I$ of at least $n/s$ indices spans at least $ns^{B-2}/8$ edges. To see existence, first include pairs independently with probability $s^B/n$. Chernoff bounds and a union over all $2^n$ sets give at least $ns^{B-2}/4$ edges on every such set with high probability. The maximum degree bound follows from the same bounds on single vertices. The expected number of triangles is at most $s^{3B}/6=o(n)$. Delete one edge for each triangle still present. All the lower bounds with denominator eight survive.

Orient each remaining edge in one direction. For each center cell partition the outgoing neighbors into groups of $g$ cells and discard the final incomplete group from use, leaving all its pairs with that center reserved. Two followers in one group cannot be adjacent in $D$.

## 3. Random physical edges

For every unordered pair of distinct physical vertices whose cells do not form an edge of $D$ (including pairs in the same cell), put an independent edge with probability $1/s$. Call these the background pairs. On pairs reserved by $D$ start with no edges.

Conditional on the entire background, for each center label $x$ and each of its center cell's complete groups independently do the following. Choose a uniform $r$-subset of its $g$ follower cells, and one uniform label in each chosen cell independently. If the proposed labels form a clique in the background join $x$ to all four. Otherwise add no edges. An oriented cell pair has just one owner, so these instructions cannot overwrite one another. The neighborhood of any fixed $x$ in any one of its groups is a clique or is empty.

The following events hold simultaneously with probability tending to one.

1. **Small global ranks.** In any $l$-set of vertices at most $l^2/4$ pairs are reserved, by Mantel applied to the triangle-free blow-up of $D$. For $l$ large there are at least $l^2/5$ independent background trials. A union bound over at most $N^l$ sets, requiring absence or presence of all these trials respectively, gives $\alpha\le C s\log N$ and $\omega\le C\log N$ for an absolute $C$. The bounds hold for every completion of the reserved pairs.
2. **Large-set lower rank.** Every subset of size $l\ge\sqrt N$ has at most $l^2/s$ background edges. The tail is at most $\exp(-\Omega(l^2/s))$ for each such subset by domination by the binomial with $\binom l2$ trials, which beats $N^l$ and summation over $l$. Added edges inside it number at most $2r l s^B$, charged to their centers. Thus average degree is $O(l/s)$ and $\alpha\ge c_1 s$ there for an absolute $c_1>0$, by the average-degree bound on the independence number.
3. **Row bounds.** Every physical label has at most $3M/s$ neighbors in every cell. For the background use a binomial tail and union over $Nn$ choices. Outgoing reserved rows into a fixed cell have at most one neighbor. For incoming reserved rows at a fixed label, conditional on the background each of the $M$ possible centers in the other cell proposes this label with probability at most $1/M$ independently. A binomial upper tail at $3M/s$ permits the same union. In particular maximum degree is at most $3N/s$.
4. **Internal copies.** Every subset of size at least $M/s$ in any cell contains $C_5$. In a fixed subset of size $l$ greedily choose $\Omega(l^2)$ five-sets with no shared unordered pair. Indeed each selection excludes at most $10\binom{l-2}{3}$ candidates. Each trial of one specified labelled cycle has probability $s^{-5}(1-1/s)^5$, independently across the chosen sets. The failure probability is $\exp(-\Omega(l^2s^{-5}))$, permitting a union over $n2^M$ choices.
5. **Available follower cliques.** Between two distinct cells outside $D$ every two subsets of sizes at least $M s^{-r-3}$ have edge density at least $1/(2s)$ with high probability simultaneously. This follows by the lower binomial tail, since the exponent $\Omega(M^2 s^{-2r-7})$ dominates $\log(n^2 2^{2M})$. Consequently in any $r$ cells of one group, any subsets of size at least $M/s$ contain at least
$$
 c_r(M/s)^r s^{-\binom r2}
$$
transversal cliques. At each step keep candidates adjacent to the chosen label in each future cell. In each remaining destination fewer than $\lceil Ms^{-r-3}\rceil$ source vertices have fewer than a $1/(2s)$ fraction of neighbors. Discard these exceptions for all destinations before choosing. At step $j$ starting with $j=0$ at least half of $(M/s)(2s)^{-j}$ choices remain. Multiplication gives the claim.

## 4. A group that survives an arbitrary subsequent restriction

Conditional on a background satisfying item 5, with high probability the following holds **simultaneously** for every choice of at least $n/s$ cells $I$ and sets $Y_i$ of exactly $M/s$ labels in each chosen cell. There is a center in $I$ with a group containing at least $s$ followers in $I$ such that for every four of these followers some retained center label has its four chosen clique neighbors in their respective retained sets.

Indeed, at least $ns^{B-2}/8$ oriented edges are internal to $I$. Remainders cost at most $ng$. Groups with fewer than $s$ retained followers account for at most $2ns^B s/g$ further internal edges. This leaves $\Omega(ns^{B-6})$ distinct center-group pairs with at least $s$ retained followers each, since a group accounts for at most $g$ edges.

Fix the sets and one such group. For a prescribed four followers in the group a single retained center label has probability at least
$$
 \binom gr^{-1} c_r s^{-r-\binom r2}\ \ge\ s^{-J_0},\qquad
 J_0=4r+r+\binom r2+2=28
$$
of realizing a clique on those exact cells within the retained sets. Therefore the chance this group misses at least one requested four-set is at most $g^r\exp(-(M/s)s^{-J_0})$. The proposal trials for different center-group pairs are independent **given the background**, even when their follower cells overlap. The probability that all eligible groups fail is at most
$$
 \exp(-\Omega(N s^{B-7-J_0})).
$$
The exponent $B-7-J_0=165$ is positive. There are at most $2^N$ choices of the union of the retained sets, which determines the cells and sets. This proves the simultaneous assertion. No independence after choosing a minimizer is assumed. Fix one realization satisfying §§3–4.

## 5. Exact normalization and extraction of the banks

Let $b=(\log s)^{-1/2}$, $a=\sqrt b$. In this graph minimize $P(U)y(U)^a (N/|U|)^b$ on nonempty actual sets, with $P=\alpha\omega$. Since $Py\ge1$ and $0<a<1$, the first two factors have product at least $P^{1-a}\ge1$. On the whole graph the objective is at most $C' s^{1-a}(\log N)^2$ by items 1 and 3. Thus
$$
 \log(N/z)=O((\log s)^{3/2})=o(\log N).
$$
In particular the minimizer has order at least $\sqrt N$. Item 2 now bounds the first two factors below by $(c_1s)^{1-a}$. Comparing again gives
$$
 \log(N/z)=O(\sqrt{\log s}\log\log s)=o(\log s).
$$
By the maximum degree bound the chosen sign is the original sparse sign, and $p\ge zs/(4N)=s^{1-o(1)}$. Also $p\le\alpha(Z)\le Cs\log N=s^{1+o(1)}$. Comparing on every subset as in [the main paper, §1](astra-physical-packets.md) yields the exact floors with $t=b+a$ and $\lambda=b/a$. These are floors on actual induced subsets regardless of how selected.

At least $n z/(2N)$ cells each retain at least $Mz/(2N)$ labels in $Z$, since all smaller cells together account for at most $z/2$. This gives at least $n/s$ cells. In each of them choose a uniform subset of size $M/s$ of its retained labels. For each physical row into any such cell the original neighbor fraction on the retained labels is at most $6N/(sz)$. Hypergeometric concentration and a union over $Nn$ rows give a simultaneous choice with all trimmed fractions at most $12N/(sz)=p^{-1+o(1)}$. For example the tail exponent at this upper threshold is $\Omega(M/s^2)$ even using the smallest possible upper mean $6M/s^2$. Apply §4 to **these actual trimmed sets**. Keep the center and any $k=s$ of its followers. Their common width is
$$
 \frac{M}{sz}=\frac{N}{z}s^{-801}=p^{-801+o(1)}.
$$
Every occupied cell used this way contains a five-cycle by item 4. No use of a global excluded type has entered the proof.

## 6. Switches, transversal exclusion and cost on this one family

For a fixed five-site test, take a center label and a four-clique of its actual chosen neighbors in the prescribed followers, supplied by §4. To realize the clique on any active subset keep the corresponding follower labels. If the pivot is active retain the center label. If the pivot is inactive choose a new label in its bank avoiding all active followers. Choose the inactive followers successively missing all labels already retained. The row bound and a union over at most four forbidden neighborhoods at each choice leave an available label throughout. This gives every required single clique toggle of the empty baseline on the five jobs. The baseline is empty with probability at least $1-10p^{-1+o(1)}$. Conversely for every center label its whole neighborhood in the group is a clique, ruling out $C_5$ through the pivot.

For $l$ jobs as in the statement, the stable event has probability $P_0\ge1-\binom l2 p^{-1+o(1)}=1-o(1)$. For any compatible zero-rectangle record let $U_i$ be the intersection of named sides at job $i$. They are pairwise anticomplete. Rank addition gives $\sum_i(|U_i|/z)^t\le1$. The geometric mean bound implies
$$
 \sum_i\log\frac{|B_i|}{|U_i|}
 \ge l\left(\frac{\log l}{t}-(801+o(1))\log p\right).
$$
Apply the shared-name inequality in the proof of [Theorem 3](astra-physical-packets.md) with this deterministic lower bound in place of (1). That Cauchy–Schwarz argument itself uses no forbidden graph. The divergence is $\log(1/P_0)=o(1)$, yielding the claimed entropy cost. This completes the example.

Small row errors, full rank normalization and local transversal exclusion through one pivot thus do not imply cheap certificates. The construction leaves open what can be forced by using the absence of the target throughout the owner, including inside the individual cells. It does not show that some other bank system in the same graph could not work.
