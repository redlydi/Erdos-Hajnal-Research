# Saturated errors on every stock and a test using only positive stars

**PARTIAL — GENERAL EH REMAINS OPEN.** No new EH exponent is claimed. The two main facts are a separation theorem (§§3–6) and a sufficient condition with two versions (§§2 and 7). The separation is simultaneous over *movable* stocks. It keeps both inherited ranks, both degree floors, hereditary exact products, two-bit rectangle covers and sparse inspection. It deliberately contains the target. It is not a counterexample under global exclusion.

The alternative uses the same real vertex for all edges incident with a role. It tests adjacency between two sets obtained by imposing only positive incidences to the remaining roles. A version testing **all** rectangles instead is too strong even on the separating sequence. The restricted tests work on that sequence after the tilt. A proof that they can always be made to work on a hypothetical failure is missing.

## 1. Short chain and audit

Use finite simple graphs. The trivial target orders below three may be handled directly. Put $\Pi=\alpha\omega$, $R=\max(\alpha,\omega)$ and $y(U)=\min(1+\Delta(G[U]),1+\Delta(\overline{G[U]}))/|U|$. All asymptotics below are along sequences. A bank is a set of actual vertices.

| Implication | Inputs, source and status | Power and failure mode |
|---|---|---|
| Failure for fixed $H$ gives $H$-free graphs of orders $N\to\infty$ with $\Pi=N^\rho$, $\rho\to0$ | Direct from negation by taking arbitrarily small exponents, since $R\le\Pi\le R^2$ | Bounded orders $\ge2$ have a positive exponent |
| Obtain a sparse orientation $Z$, order $z$, with the two floors below | Dot-2 same-owner §1, tilt only, proven. Use qualitative Rödl for the fixed forbidden graph. Orient the target as well | $z\ge N^{1-\sqrt\rho}$, $p\to\infty$, $p=z^{o(1)}$, both ranks $z^{o(1)}$ |
| Find disjoint role sets of fixed inverse-power widths carrying many cliques and small star-pair excess as in (3) | **Open**. The clique count alone is automatic. Neither an exact local product nor a matching of ports proves the joint condition | One proposed target is $T\ge p^{-m-1}$ and $B\le p^{-m-2}$. The all-rectangle substitute fails in §6 even on an induced-universal model |
| Those two estimates give the oriented target | §2, proven by conditioning and charging all absent edges against one law | At least $T/2-B$ of the whole product induces the prescribed labelled graph, hence a fixed power of $p$ in density at the proposed scales |
| Contradiction for every failing sequence gives a fixed positive exponent | Direct negation, with the original orientation restored | This would prove existence. No value of $\delta(H)$ follows while the open row remains |

For the tilt set $c=\sqrt\rho$, $\eta=\sqrt c$ and minimize $\Pi(U)y(U)^\eta |U|^{-c}$ on nonempty induced sets. Greedy gives $\Pi y\ge1$. Comparison with the whole graph gives the stated size. With $p=1/y(Z)$, $s=|U|/z$, comparison on $U\subset Z$ gives
$$
 \Pi(U)\ge\Pi(Z)s^{t},\qquad y(U)\ge p^{-1}s^\lambda,\qquad
 t=c+\eta,\quad\lambda=c/\eta.                                      \tag{1}
$$
Indeed $y(U)\le y(Z)/s$ and $\Pi(U)\le\Pi(Z)$. Each rank inherits separately by monotonicity of the other. If $y(Z)$ stayed bounded below, a fixed positive-width restricted set from [Rödl's theorem](https://arxiv.org/abs/2105.07370) would contradict the second inequality as $\lambda\to0$. Take the sign with $1+\Delta=z/p$ on a subsequence. Nothing here transports the ranks of a random probe to its source.

### The older route

For a minimum-order failure the proper deletion $F=H-v$ has EH exponent $c_F>0$. In [the sparse inspection theorem](sparse-error-tests-and-simultaneous-rectangle-covers.md) take $k=\lfloor p^a\rfloor$, $zp^{-B_0}\le b\le z/k$, $B_0>a>e>0$, $e<1$, inspection rate $R/(bp^{e/2})$. With high probability a saving $e\log p$ from $\log k$ in uniform graph entropy for any one system gives induced $H$ or a true rank ratio $>p^{c_F e/100}$ on a set of order at least $zp^{-B_0-a-1}/4$. The latter contradicts (1). The unknown step is **producing** the saving with nonvanishing probability. The reverse implication from saturation to a rank gain is not used.

The following checks concern the steps used in the chain. Links are pinned to the starting revisions where the source is on another branch.

* In [fresh roots](fresh-common-roots-and-interbank-errors.md) the two positive marks use one conditional bound $8\alpha/(qb)$ and one **unconditional** marginal $2q/b'$. This charges $16\alpha/(bb')$ per wrong pair. On a clean set of indices the quotient omits $F$ because every pair of both marks has the correct bit. The final witnesses come from the original residual banks. In the mask argument only the $s$ used labels are assigned. The miss exponent $\ge sp^{e/4}$ beats $O(s\log p+k^2)$ and the dyadic loss $O(\log^2 p)p^{-e/4}$ is smaller than the fresh-root lower bound of order $p^{-(2+1/c_F)c_F e/100}$. The direction of Jensen is $K(E)\ge\log(kb/\alpha(E))$.
* For [Dot-2's normalization](https://github.com/redlydi/Erdos-Hajnal-Research/blob/61b9f18c62f59e465edb9f2d013dac7ae112386c/notes/dot2-exact-same-owner-and-marked-crowns.md) and [the dictionary](https://github.com/redlydi/Erdos-Hajnal-Research/blob/fc7e9b943926890552f5ec65cac84b4daad795d1/notes/dot2-frozen-anchor-dictionary-and-true-rank-payment.md), minimal full age makes the stopped extension literally absent. The substitute column matches the frozen anchors, and distinct pools or separators give freshness. The adaptive-word bound counts successful removals, not all subsets. This yields more than ordinary products. The rare absence uses exclusion. The [handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/fc7e9b943926890552f5ec65cac84b4daad795d1/notes/dot2-frozen-anchor-rank-handoff.md) supplies no small seed count.
* [Dot-2 on masks](https://github.com/redlydi/Erdos-Hajnal-Research/blob/fc7e9b943926890552f5ec65cac84b4daad795d1/notes/dot2-near-critical-masks-and-certificate-reuse.md) cancels both denominators by independent bank thinning. Deactivating one vertex per short mask cycle leaves the independence test intact up to $o(b)$. Thus even very high cut complexity of the inspected graph need not give a single bounded cycle there. A cut-rank lower bound has no implication to an arbitrary induced pattern here.
* [Dot-3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/64a2dde9fc47e774c20fb4927d951ac3e6a2df1a/notes/dot3-common-anchor-compatibility-and-finite-barriers.md) gives $\alpha(\mathcal J)\ge\sum_i\mu_i^\ell-|\mathcal J|(h_-/p)^\ell$ for exact jobs on *common* positive banks. Independence is across the $\ell$ roots. The negative anchors are fixed per edge. A polynomial list of common broad banks gives $\mu_i\ge p^{-o(1)}$ by (1), so a fixed-power job independence deficit is impossible. Separate banks for the same role in different jobs invalidate this inference.
* [Dot-1's staircase](https://github.com/redlydi/Erdos-Hajnal-Research/blob/eb35f8b608ad4f5d00b6c5b5a2a2f8227b60eb72/notes/dot1-physical-staircase-and-critical-masks.md) has the forward empty cuts. Same-shore additions lack the required bits. The [port argument](https://github.com/redlydi/Erdos-Hajnal-Research/blob/eb35f8b608ad4f5d00b6c5b5a2a2f8227b60eb72/notes/dot1-global-error-transport-and-induced-ports.md) uses actual matchings. The far-end chord estimate is taken before conditioning on richness, with loss $\Delta/(kb)=p^{-1+o(1)}$. Two separate sockets at a branch are genuinely different vertices. A double subdivision of a simple graph has no cycle shorter than nine, even for a complete base. This rules out deducing $C_5$ from these induced configurations alone. Newer matching-cut assembly allows direct edges in its specified case, as discussed in §7.

The next argument needs only (1) and the original graph. It avoids transferring any independence or clique number between stocks.

## 2. A global test for identifying endpoints

Write $h=|H|\ge3$, $m=\binom h2$. Take pairwise disjoint nonempty sets $U_1,\ldots,U_h$. Use the product of their uniform laws, one label $X_i$ per role. Denote the probability of a clique by $T$. For $i<j$, take **any** two subsets $S,L$ of $[h]\setminus\{i,j\}$, possibly intersecting. Fix all other labels and put
$$
 A=U_i\cap\bigcap_{s\in S}N(X_s),\qquad
 D=U_j\cap\bigcap_{l\in L}N(X_l).
$$
Empty intersections impose no condition. Define the following statistic of the actual graph, with $e_G(A,D)$ counting crossing edges once and $[x]_+=\max(x,0)$:
$$
 B=\sum_{i<j}\ \max_{S,L}
 \mathbb E_{X_{-ij}}
 \frac{[e_G(A,D)-|A||D|/(2m)]_+}{|U_i||U_j|}.                         \tag{2}
$$
No edges between the anchors are tested in the expectation. Tiny intersections, including empty ones, are priced by their actual mass. This is a fixed menu of positive stars, independent of the desired pattern, and there is no chosen representative for a bank.

**Transfer.** If
$$
                         B<T/2,                                      \tag{3}
$$
then **every** graph on $[h]$ occurs on the same role sets, each with induced density at least $T/2-B$.

Indeed let $M$ be the event that all required edges of the chosen graph occur, with no restriction on its nonedges. Its probability is at least $T$. For a required nonedge $ij$ fix all other labels. The other positive tests have indicator $I$ on the anchors alone, and the two free labels have precisely the two domains in (2) with $S=N_H(i),L=N_H(j)$. Thus
$$
 \Pr(M,\ X_iX_j\in E(G))
 \le \Pr(M)/(2m)+
 \mathbb E\frac{[e_G(A,D)-|A||D|/(2m)]_+}{|U_i||U_j|}.
$$
Here $I$ was discarded only from the nonnegative excess. Sum over the prescribed nonedges and subtract from $\Pr(M)$. All edges at $i$ use the same $X_i$. Disjointness enforces injectivity. This also proves a necessity on the full hypothetical owner. For **every** such frame with $T>0$, some pair of positive stars must have excess at least $T/(2m)$ if even one labelled target is absent. The average cannot be replaced by an estimate on a separately optimized frame for each pair.

**The clique input costs a fixed power.** For $|Y|\ge zp^{-C}$, fixed $C$, summing the closed maximum degrees while deleting a current highest-degree vertex down to half of $Y$ gives average ordinary degree at least $|Y|p^{-1-o(1)}$. Hence at least a $p^{-o(1)}$ fraction of vertices have ordinary degree at least $|Y|p^{-1-o(1)}$ when $Y$ is the whole owner. In smaller $Y$ the trivial upper bound $|Y|$ would only give a $p^{-1-o(1)}$ fraction. To avoid any extra power, use convexity: for each fixed $r$, inductively count ordered $r$-cliques in $Y$ by summing the $(r-1)$-cliques in each open neighborhood in $Y$. Ignore degrees below $|Y|p^{-2}$, losing $o(1)$ of the degree sum. The induction applies at budget $C+2$. Jensen with zeros for ignored vertices gives at least
$$
                  |Y|^r p^{-\binom r2-o(1)}
$$
ordered cliques, since the new degree moment contributes $p^{-(r-1)-o(1)}$. The base is $r=1$. The error is uniform for a fixed finite list of budgets. Random balanced coloring of $Z$ into $h$ parts has expected transversal clique density equal to the ordered distinct-label density. Thus some balanced frame already has $T\ge p^{-m-o(1)}$.

Consequently $H$-freeness forces a concentration at the same scale on every clique-rich frame. For the offending pair above, the raw product measure of anchor choices with **both** relative domain sizes $\ge T/(4m)$ and edge density $>1/(2m)$ is at least $T/(4m)$. Indeed smaller domains contribute at most $T/(4m)$ in total. This is a same-carrier obstruction, including when $t\log p$ diverges.

**An exact finite optimization variant.** Fix the frame, a proposed graph, and $0\le w_{ij}\le 1$ supported on actual edges for its required positive pairs. Replace $\Pr(M)$ by the expectation of the product of those weights. In each nonedge test replace membership in $A,D$ by the products of the appropriate incident weights. The same proof goes through with the weighted product mass as the lower input, since all other factors are in $[0,1]$. This permits deliberate downweighting of edges participating in concentrated links. A row bound on a one-step transport kernel alone says nothing about the conditional excess after its incident weights have been multiplied.

## 3. A separation theorem with movable stocks

Fix $h$ and choose an integer $D>4h+20$. There is a sequence of actual graphs $Z$, with $p=z/(1+\Delta)\to\infty$, having the following properties.

1. $z=p^{\omega(1)}$, $\alpha=p^{1+o(1)}$, $\omega=p^{o(1)}$, with (1) on every nonempty subset and $t,\lambda\to0$. These are actual minimizers of the tilt used above.
2. For every fixed finite template, every subset of relative width $\ge p^{-C}$ contains an exact Cartesian product of that template with all widths $p^{-O(1)}$ relative to $Z$. There are simultaneous polynomial lists, including paired products. Both bits admit a polynomial list of exact rectangles with arbitrarily small fixed inverse-power residual **per row**.
3. For any fixed $B_0>a>e>0$, $e<1$, use the stock sizes and inspection in §1. With probability tending to one
$$
          \alpha(E_J)<bp^e,\qquad K(E_J)>\log k-e\log p                 \tag{4}
$$
for **every** stock and table at those parameters, including choices made after inspection. Here $E_J$ has only inspected cross-bank disagreements. In particular it is not enough to optimize the locations of the banks.
4. There are disjoint role sets of widths $p^{-D-o(1)}$ with $T=p^{-m+o(1)}$ and $B=0$. Even the test with all positive stars in (2) succeeds. In contrast an all-rectangle weighting at the scales of §6 is impossible.

The assertion in 2 about all fixed templates uses the derivation below for arbitrary fixed template size, even if it exceeds the $h$ used to choose $D$. Item 4 is for the prescribed $h$. Item 2 does not include literal forbidden-extension stops. The construction separates statements that forget these stops. It **does not** disprove a conjecture using global $H$-exclusion, or prove that a normalized counterexample exists.

### The random construction

Use an integer parameter $P\to\infty$, $g=\lfloor\log\log P\rfloor$, $K=P^D$ and $N=K^g$. Vertices are words of length $g$ on $[K]$, the leaves of a prefix tree. At every internal node and for each leaf $x$ below its child $i$, give $x$ an independent uniform color in $[P]$ for **each** other child $j$ of this node. All these random variables are independent, including across nodes. For two leaves use their first split, with children $i,j$. They are adjacent iff the color of $x$ for $j$ equals the color of $y$ for $i$. Use no other random bits. In particular a pair of different children has exactly $P$ potential complete rectangles, indexed by the common color, with disjoint same-side parts.

Here and below $\log N=Dg\log P$. We verify simultaneous deterministic properties holding with probability $1-o(1)$ and choose a realization. Conditional on the colors of $x$, the edges at $x$ are independent of one another with probability $1/P$. Chernoff and a union bound give maximum degree at most $(1+o(1))N/P$.

### Upper bounds for both ranks

For a fixed node and $j$ distinct children put $u$ specified leaves in each. For one pair of children the probability of no cross edge is at most
$$
               \exp[-c_0\min(u^2/P,u)]
$$
for an absolute $c_0>0$. For $u\le P$, the number of distinct colors on the first side is at least $u/4$ except with probability $\exp(-\Omega(u))$ by bounded differences, since its expectation is at least $u/2$. Condition on this number and use the independent second side. This proves the bound when $u^2/P$ exceeds a sufficiently large absolute constant, absorbing the factor two. For bounded $u^2/P$, the number of cross matches has mean $v=u^2/P$ and second moment at most $v+v^2$ by pairwise independence. The miss probability is at most $1/(1+v)$. For $u>P$ compare disjoint blocks of $P$ leaves on both sides, getting the exponent of order $u$. Different pairs of children use independent variables even on shared leaves.

There are at most $N^{ju}$ choices of the ordered lists at a fixed node. The bound raised to $\binom j2$ beats these choices simultaneously over all nodes, $u,j$, when $j\ge C_1\log N\max(1,P/u)$, by increasing the absolute constant $C_1$ (the tail can be made $\le N^{-10ju}$). Hence in any stable set the number of children containing at least $u$ of its labels is at most $C_1\log N\max(1,P/u)+1$. If its largest child intersection is $M$, summing over dyadic $u\le M$ gives at most $C_2(\log N)^2(P+M)$ labels at that node. Starting at the leaves and iterating gives
$$
 \alpha\le P(C_3\log^2 N)^g.
$$
For a clique it suffices to take one representative from each occupied child. All prescribed edges on this transversal are independent, so the same union bound with $P^{-\binom j2}$ gives at most $C_4\log N$ occupied children per node. Thus $\omega\le(C_4\log N)^g$. In particular the excesses in the base-$P$ exponents over $1,0$ are $o(g^{-6})$.

### Uniform information bound for arbitrary subsets of a child

Let $U$ be any subset of the leaves of one child of one node, $s=|U|\ge L_0=P^{D+5}$. Write $\pi_j$ for its empirical color law toward each sibling $j$ under a uniform leaf of $U$, and $u_P$ for the uniform law on $[P]$. Simultaneously,
$$
                     \sum_j D_{\rm KL}(\pi_j\Vert u_P)\le 4\log N.    \tag{5}
$$
For a specified subset the probability of a specified list of empirical distributions is at most $\exp(-s\sum_j D_{\rm KL})$ by the multinomial bound and independence across columns. There are at most $(s+1)^{KP}$ lists and $N^s$ choices of the subset. The list cost $KP\log(s+1)=o(s\log N)$ leaves ample slack for summing over nodes, children and sizes. The identical argument gives (5) with the sum over **any fixed partition of the sibling coordinates into groups**, each group using its joint distribution and the corresponding uniform product law, provided the group size is bounded by $r$ and the threshold is raised to $P^{D+r+5}$. It holds simultaneously over the partitions since their number is at most $K^K$. We use this for each fixed $r$. One may impose all $r\le g$ by the same union bound, using the individual thresholds. Consequently a uniform ordered $r$-tuple of distinct sibling coordinates has expected joint divergence $O_r(\log N/K)$, by averaging random partitions into groups of $r$ and ignoring a last incomplete group. No claim about independence under selection of $U$ is needed.

### Simultaneous thinning on arbitrary populations

The following point is what permits the stock to move. Give any disjoint populations $C_i$ of size at least $P^{Dg/2}$, a single population being allowed. Set $\epsilon=g^{-6}$ and $\xi=P^{-1+\epsilon}$. For each $C_i$, use its intersection with each child at each split. In an intersection of size at least $L_0$, call a color heavy toward a given sibling if its empirical mass there exceeds $\xi$. With $a$ the heavy mass for this coordinate, the uniform mass of those colors is at most $aP^{-\epsilon}$. Grouping into heavy and light gives divergence at least $a(\epsilon\log P-1)$: the light contribution is at least $(1-a)\log(1-a)\ge-a$. Thus (5) bounds the expected number of heavy colors used by one random label in that child by $O_D(g/\epsilon)$. Count none for small intersections. Averaging over the children and summing over levels, discard at most half of each $C_i$ so every remaining label uses at most $L=O_D(g^2/\epsilon)$ heavy coordinates on its path. Keep the original heavy declarations.

For every node, unordered child pair and color, toss a single fair coin choosing one of the children. The coins are shared across **all** populations. Keep a remaining label only if its child wins each coin corresponding to a heavy coordinate it uses. Each label has probability at least $2^{-L}=P^{-o(g^{-6})}$ of surviving. No surviving edge can be heavy at both endpoints. In any outcome the surviving edge count between $C_i,C_j$, using the original sizes as denominators, is at most
$$
 2\xi |C_i||C_j|+ g K L_0(|C_i|+|C_j|).                            \tag{6}
$$
For a pair of large child intersections the matching probability on colors light at the first end is at most $\xi$, and likewise at the other end. The corresponding child-pair rectangles over first splits are disjoint. For a fixed opposite label, at most $K L_0$ labels per level can come from small child intersections at that split. This also proves (6) within one population with ordered edges. There is an outcome with surviving total mass at least $2^{-L-1}\sum_i|C_i|$. We have no simultaneous individual lower bound and will not use one.

Taking a single population and applying the elementary average-degree independence bound to that outcome proves
$$
              \alpha(U)\ge P^{1-O(g^{-6})}\quad(|U|\ge P^{Dg/2}).   \tag{7}
$$
Indeed the linear term in (6) is negligible, and $L=O_D(g^8)=o(g^{-6}\log P)$. The estimate is uniform over subsets, not a rank assertion about a typical random sample.

### The actual tilt

The untrimmed graph has $\rho=(1+o(1))/(Dg)$ by the preceding estimates. Apply the minimization of §1 to this graph, with $c=\sqrt\rho$, $\eta=\sqrt c$. Initially $z\ge N^{1-\sqrt\rho}\ge P^{Dg/2}$. By (7), $\Pi(Z)y(Z)^\eta\ge\Pi(Z)^{1-\eta}\ge P^{(1-O(g^{-6}))(1-\eta)}$. For the whole graph the corresponding expression is at most $P^{1-\eta+o(g^{-6})}$. Comparison gives $c\log_P(N/z)=O(g^{-6})$, so $z=N P^{-o(1)}$. The maximum degree upper bound on the original graph and greedy on $Z$ now give $p=P^{1+o(1)}$ in the original sign, with the other sign having closed maximum degree fraction $1-o(1)$. Both floors (1) hold exactly. This transfer of width is essential.

## 4. Verification of saturation for all stocks

Fix the constants of (4), a set of $s=\lceil bp^e\rceil$ labels, its arbitrary assignment to $k$ indices of capacity $b$, and any symmetric table $J$ off the diagonal. Discard intersections below $s/(2k)$, losing at most half the mass. Each remaining population meets the threshold in §3. Apply the **same coins** to all of them. Of the retained total at least $2^{-L-2}s$, discard each population retaining less than a $2^{-L-3}$ fraction of its own original size. The final total $s'$ is at least $2^{-L-3}s$. All remaining pairs of populations, and each individual population, have true edge density at most $p^{-1+o(1)}$ on their survivors by (6). In particular either choice of scalar bit on a pair incurs at least its number of actual edges in disagreements.

The union has at least $((s')^2/\alpha(Z)-s')/2$ edges by Turán. Internal edges total at most $p^{-1+o(1)}bs'$ by the capacity bound. Their ratio to the preceding lower bound tends to zero because $s'/b\ge p^{e-o(1)}$. Thus for the original assignment the true number of cross disagreements satisfies
$$
                       m_J\ge s^2 p^{-1-o(1)}.                       \tag{8}
$$
This has no forbidden-pattern input. The inequalities in the exponents are uniform at the fixed parameters.

Under the independent mask of §1 the probability all these disagreements escape inspection is at most $\exp(-s p^{e/2-o(1)})$ since $R\ge p$. The log count of the choices is at most $s\log(\mathrm e zk/s)+k^2=O(s\log p)+o(s)$. A larger inspected-independent set contains one of the tested size. Jensen proves (4). One may sum over all integer $b$ in the given range by drawing independent uniform numbers on the pairs and thresholding them at the corresponding inspection rates. This only adds $\log z=o(s)$ to the count.

This rules out a fixed positive saving on **any** admissible stock from the rank, degree, ordinary product and rectangle hypotheses of §3 alone. It does not merely test a predetermined table. It also makes the true and inspected errors hard to separate on many scales. For example, split at least half the stock arbitrarily into groups of order $\le kb p^{-\gamma}$ with fixed $\gamma>0$. Bundle to $O(p^\gamma)$ groups of size $\le 2kb p^{-\gamma}$. Discard group-by-bank cells below a quarter of the average $kb/(\#\mathrm{groups}\cdot k)$. At least a quarter of the stock remains. Apply the same thinning to these cells. The internal counts in repeated groups or banks are $O(p^{-1+o(1)}(kb)^2(p^{-\gamma}+1/k))$ by (6), negligible compared with the total lower bound. On every other cell pair both predictions cost at least the edge count. Thus there are $(kb)^2 p^{-1-o(1)}$ or more true errors crossing groups. The same union bound works after inspection since the extra assignment cost is $O(kb\log p)$ and its miss exponent is at least $kb\,p^{a-e/2-o(1)}$. In particular the presence of global cross-group conflicts persists in the separating model.

## 5. Exact products, two-bit covers and the successful test

Fix a template on $r$ roles and $Y\subseteq Z$ with $|Y|\ge zp^{-C}$. At a node with current $Y$-mass $s$ call a child large if it carries at least $s/(2K)$. If fewer than $P^{D-1}$ are large, descend to the largest. It carries at least $s/(2P^{D-1})$ and increases density in the current prefix by at least $P/2$. This can happen only $O(C+1)$ times because the initial density is $\ge P^{-C-o(1)}$. At the stopping node all large intersections meet the joint version of (5).

Choose $r$ distinct large children uniformly in order. With probability $1-o(1)$ in each of the $r$ intersections the empirical law of its $r-1$ colors toward the others has divergence $\le P^{-D/2}$ from uniform. Indeed the partition argument in (5) now applies just to the large siblings, with expectation $O_r(\log N/P^{D-1})$ (partition those siblings into groups, leaving unused coordinates singleton). Use Markov and a union bound. Total variation in each chosen child is $O(P^{-D/4})$ by Pinsker. Choose for each template pair equal uniform colors on an edge, and uniformly distinct colors on a nonedge, independently over unordered pairs. Every role has a uniform incident word. The fraction of words of empirical frequency below $\tfrac12P^{-(r-1)}$ is at most twice the variation distance, so a union bound gives simultaneous good words at every role. Their actual classes give the product. This last step works even when $r>D$.

List all prefix choices at these bounded depths, ordered children and prescribed words, using the entire corresponding classes in $Z$. There are $p^{O_{r,C}(1)}$ choices, and one query meets $Y$ at every role in $zp^{-O_{r,C}(1)}$ labels. Taking a template of two disjoint copies gives the paired version. Separately, list the ordered child pairs and color pairs at the first $j$ levels. Each yields a disjoint-sided exact rectangle of the appropriate bit. Every row misses at most $N/K^j$ columns, including itself. Fixed $j$ suffices for arbitrary fixed inverse-power precision. For $p\le S=z^{o(1)}$, the same arguments use $O(1+\log_P S)=o(g)$ levels for precision $S^{-C}$ and list size $S^{O(1)}$. Only actual bit covers and ordinary hitting are claimed. Assigning a failed role for **every** row on **every** product uses an extra premise in the H-free proof.

For (3) take $Y=Z$ at the root. There are at least $P^{D-1}$ large children because $z/N=P^{-o(1)}$. Select the $h$ children by the joint divergence argument and take the **whole** intersections $U_i$ with $Z$. Their relative sizes lie between $1/(2K)$ and $N/(zK)$. Since $D/4>h+5$, every full word in every chosen child now has probability $(1+o(1))P^{-(h-1)}$, uniformly. Under the product law of the independent roles the joint color array is pointwise within a factor $1+o(1)$ of independent uniform colors. Thus $T=(1+o(1))P^{-m}$. Fixing the other labels in (2) fixes only some of the colors of each free endpoint. It never fixes the color to the other free endpoint. The remaining two relevant colors are independent between roles, each within a factor $1+o(1)$ of uniform, regardless of the imposed values. Hence every such link density is $(1+o(1))/P$ and $B=0$. This proof uses neither small entropy of an error graph nor identification of two different endpoints.

## 6. A stronger, unsuccessful relaxation and its exact obstruction

One might try to downweight all concentrated rectangles before deciding which anchors to use. Here is a precise linear test. Use normalized counting measure on the actual owner, set $\epsilon_0=1/(8m)$, and choose a fixed $C_*>2D+4m+10$. Seek a symmetric $0\le W\le p^2$ supported on actual edges such that
$$
 \mathbb E_{X\times X} W\ge p^{-\epsilon_0}\quad (|X|/z\ge p^{-C_*}),
 \qquad
 \mathbb E_{X\times Y} W\le p^{\epsilon_0}
 \quad (\min(|X|,|Y|)/z\ge p^{-C_*}).                                \tag{9}
$$
Here expectations are conditional uniform averages on the indicated sets. The lower inequalities alone hold for $W=p\,1_G$ eventually by the degree-sum calculation in §2. The upper constraints must hold for the same weights.

**Why (9) would suffice.** Write $t_W(J)$ for the mean product of edge weights over iid labels. Put $l=p^{-\epsilon_0}$, $u=p^{\epsilon_0}$, $a=p^{-C_*}$. For $0\le f\le1$,
$$
 \int W(x,y)f(x)f(y)\ge l((\int f)^2-a^2).
$$
Independently include each label with probability $f(x)$, apply the lower bound on large outcomes, and use Jensen. The diagonal is zero. For $0\le f,g\le1$, layer integration of the upper tests gives $\int Wfg\le u\int f\int g+p^2a$, since products with one small level set have area at most $a$. The functions on the left depend on $x$ and $y$ separately.

Put $t_r=t_W(K_r)$, $t_0=t_1=1$. Fix $r-2$ clique anchors. The two remaining variables have the same weight function $f$ given by their edges to those anchors, bounded by $p^{2(r-2)}$. Scale the lower inequality, integrate with the anchor clique weights, and apply weighted Cauchy. For $2\le r\le h$ this gives
$$
 t_r\ge l\big(t_{r-1}^2/t_{r-2}-a^2 p^{4(r-2)}t_{r-2}\big).
$$
Inductively $t_r/t_{r-1}\ge (l/2)^{r-1}$, since the error inside the parentheses is at most half its first term by the previous ratio and the choice of $C_*$. Thus $t_h\ge(l/2)^m$.

For any product on $h$ labels with distinct weighted pairs, possibly also one distinct unweighted pair factor in $[0,1]$, removing one weighted edge costs at most a factor $u$ on the resulting integral plus $p^{2m}a$. Fix all labels except its endpoints and apply the upper inequality after scaling the two functions by their maximum bounds. The other weights use at most $m-1$ powers of $p^2$. Remove the $m-e(H)$ unwanted edges of the clique to get
$$
 t_W(H)\ge 2^{-m}p^{-(2m-e(H))\epsilon_0}-o(p^{-2}).
$$
For each required nonedge insert the indicator of a real edge **or equality** and remove all weighted factors. Its remaining mean is at most $1/p$, so the total bad mass is at most $m p^{e(H)\epsilon_0-1}+o(p^{-2})$. The errors above are bounded by $m u^m p^{2m}a=o(p^{-2})$. The gap in exponents is $1-2m\epsilon_0=3/4$. Edge collisions have weight zero and all other collisions were charged. This proves induced universality.

**Exact dual on the normalized graph.** For a set pair let $d_{XY}$ be the density of its uniform product relative to the ambient uniform product, symmetrized by averaging with the transpose. Feasibility is equivalent to the following inequalities for all nonnegative coefficients $s_X,r_{XY}$ on the corresponding rows of (9):
$$
 l\sum_X s_X-u\sum_{XY} r_{XY}
 \le p^2\int 1_G \left[\sum_X s_X d_{XX}-\sum_{XY}r_{XY}d_{XY}\right]_+ . \tag{10}
$$
Multiply and add the inequalities and maximize over the edge box. Conversely if infeasible, separate the compact convex image of that box under the lower and negated upper functionals from the closed upper orthant based at their required values. The separator is nonnegative by unboundedness of that orthant and gives a strict violation. Thus on a true normalized failure there is a mixture of large squares of coefficient sum one dominated on actual edges, up to integrated positive residual $<l/p^2$, by a mixture of rectangles of coefficient sum $<l/u$. This dual conclusion uses all the premises via (9) and exclusion. The displayed coefficients do not give an entropy upper bound for independent sets.

**Why insisting on (9) loses information.** In §3 on the actual tilted set $Z$ every edge in different root children is covered by the matching-color rectangles. There are at most $K^2P$ oriented rectangles. Each side has order at most $2N/(KP)$ simultaneously, by binomial concentration before the tilt, so total normalized area is $P^{-1+o(1)}$. For rectangles with either side smaller than $az$, use the cap $p^2$ and total area at most $K^2Pa$. The same-child area is at most $N/(Kz)=P^{-D+o(1)}$. Thus every kernel satisfying the upper and box constraints has
$$
                 \int W\le p^{-1+\epsilon_0+o(1)}
                       +p^2(K^2Pa+P^{-D+o(1)})<l.
$$
This contradicts even the single lower row $X=Z$. Yet (3) holds on genuine role sets. The discrepancy is caused by conditioning on the very coordinate that decides the prospective edge. Conditioning only on the other roles leaves that coordinate free in §5. This is a concrete reason to examine the star tests instead of arbitrary rectangle regularity.

## 7. A weaker closing target via one global law of actual positive placements

There is a way to dispense even with the tiny average error in (3). It also explains why marginal control of the two ends of a port is insufficient. Here the demand graph $H$ is fixed. A positive placement is an injective map obeying all its edges, with no tests on its nonedges. It may have chords.

**Balancing without changing the owner.** There is $Y\subseteq Z$, $|Y|\ge z/2$, on which the uniform law of positive placements hits any specified vertex with probability $\le C_h\log p/z$. Indeed while some vertex has a larger hit probability delete it, recomputing the law. Each deletion multiplies the number of placements by at most $1-C_h\log p/z$. After $\lfloor z/2\rfloor$ deletions it would be at most $z^h p^{-C_h/2+o(1)}$, impossible by the clique count in §2 for $C_h>2m+4$. This same proof works simultaneously for the finitely many graphs on $[h]$ by using the product of their placement counts and increasing $C_h$. All factors are monotone under restriction. The bound is for the individual vertex under the **joint** law, with no independence of roles assumed.

Random balanced coloring of $Y$ gives disjoint sets $U_i$ with a constant fraction, at least $(2h)^{-h}$, of those placements respecting the prescribed roles. The uniform law on the latter placements has the following two properties, for a constant $C'_h$:
$$
 \Pr(M)\ge p^{-m-1/2},\qquad
 \max_x\Pr(x\text{ is used}\mid M)\le C'_h\log p/z.                   \tag{11}
$$
The first probability uses the independent uniform draws on the role sets. For the second, conditioning the balanced placement law on the role colors costs only the reciprocal retained fraction. Constants in the clique estimate are absorbed by the $1/2$ slack. For arbitrary narrower candidate frames one may directly test (11) with the second denominator replaced by $n_*=\min_i |U_i|$. This latter version suffices below.

For each nonedge $ij$ of $H$, take $S=N_H(i),L=N_H(j)$ in (2). Build an $(h-2)$-uniform hypergraph on the physical labels of the remaining roles. Include the anchor tuple as an edge exactly when

* it obeys the required **positive** edges amongst the anchors,
* both relative domain sizes are at least $p^{-m-1}$, and
* the actual density across $A,D$ is at least $1/(2m)$.

Call these edges obstructing anchor tuples. They do not test any requested nonedge. Roles are disjoint, so the unordered support records the ordering.

**Matching obstruction.** If the target is absent on a frame satisfying (11), some one prescribed nonedge has a matching of obstructing anchor tuples of order at least
$$
                 \frac{n_*}{4m(h-2)C'_h\log p}.                      \tag{12}
$$
In fact every positive placement must have a chord. For some fixed nonedge its conditional chord probability given $M$ is at least $1/m$. Under the law given $M$ and the anchors the two remaining labels are independent and uniform on $A,D$. The probability given $M$ of either domain being relatively smaller than $p^{-m-1}$ is at most $p^{-m-1}/\Pr(M)\le p^{-1/2}$ by integrating their product before conditioning. Thus obstructing anchor tuples have conditional probability at least $1/(2m)-p^{-1/2}\ge1/(4m)$. The vertices of any maximal matching cover them. The second bound in (11) gives (12). If $H$ is complete, the positive law already supplies the target. No extra rank at the size of one conditional domain is used.

In particular it suffices to find **one** frame satisfying (11), of inverse-power widths, where for every requested nonedge those tuples have matching number $o(n_*/\log p)$. The frame in §5 qualifies. Indeed the word estimate gives $\Pr(M)=(1+o(1))P^{-e(H)}$. Conditional on a specified label in one role its incident colors are fixed, and the same probability estimate still holds for the other independent roles by their pointwise word estimates. Thus each atom has conditional probability at most $(1+o(1))/n_*$, and no tuple is obstructing. By contrast, the mere existence of a frame with (11) on any normalized owner was proved above. The open part is controlling the matching on that same frame. A matching of anchors imposes no disjointness on their large domains.

### Comparison at the updated branch heads

* [Dot-1 a5d1734](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a5d17340d8e158a16b580da7085747b2e45b4cd8/notes/dot1-shared-mixed-cores-and-residual-barrier.md) isolates the pre-inspection restriction and gives direct selection for threshold orders under its numerical budget. Selecting one sign to all remaining roles does not enforce a general pair of distinct stars. The [newer six-edge construction at fc9c608](https://github.com/redlydi/Erdos-Hajnal-Research/blob/fc9c6084795921f5094b1d663f4950844003445a/notes/dot1-exact-six-routing-and-signed-macro-frames.md) retains the forest. A cycle using a routed edge must use its entire six-edge path and return by at least two more edges in a simple base, so the bare hybrid still excludes $C_5$. Equation (8) in this note holds even against mask-dependent selection via the subsequent union bound.
* [Dot-2 8f234a7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/8f234a7ae63894226c6393d27afb20b4eda6b4dc/notes/dot2-refined-transport-and-frozen-error-frontier.md) assembles actual edges along matching cuts under the indicated interface conditions. The atom cap and refined destination cap concern one jump at a time. In (2), pinning several neighbors can leave two domains entirely joined even though the one-step cap was small. The proof of (12) quantifies the required prevalence of this concentration. No retention of an old pivot under refinement is assumed.
* [Dot-3 e84e5f6](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e84e5f64b8c88f6dde14a7262d0b8e58ae52e338/notes/dot3-rare-transfer-and-global-compatibility-round28.md) transfers rare events by discarding endpoints of a spoiled matching, and [the typed-root note](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e84e5f64b8c88f6dde14a7262d0b8e58ae52e338/notes/dot3-typed-root-normalization-round28.md) controls hits by actual motifs. The deletion in (11) balances a different law, on all positive placements, directly on the original degree-floor owner. No joint control of two roles follows from their separate marginals.

### Adversarial checks and scope

* On the four-label path with a fifth vertex, legal separate replacements can force a wrong pair as in the 19-label [Dot-3 shell](https://github.com/redlydi/Erdos-Hajnal-Research/blob/64a2dde9fc47e774c20fb4927d951ac3e6a2df1a/notes/dot3-common-anchor-compatibility-and-finite-barriers.md). Equation (2) evaluates the whole **joint** free pair. In the simplest finite example take roles $a,b,c$ of a path. Make two options per role, and link only equal indices on all three pairs. Each step separately admits a uniform perfect matching, yet every positive path has a chord. The two endpoint domains conditioned on the middle label are singletons joined with density one.
* $C_5$ is prime. In a substitution, any induced copy crossing modules meets each in a module of the copy, hence uses one vertex per occupied module. Thus powers of $P_4$ exclude $C_5$ and have $\alpha=\omega=2^j$ at order $4^j$. They do not meet the subpower hypothesis. They cannot pass (3) for $h=5$, regardless of the role sets. A more pointed check uses $K_5[P_4]$, which also excludes $C_5$ and has positive transversal clique density for the five natural modules. Every free cross pair is complete. These examples test the obstruction, not the normalized assumption.
* The matching in (12) concerns actual anchor labels. A change of domain after computing the law can destroy (11). For instance, intersecting with one label per role makes the maximal conditional atom one, and passage to one large clique in a disjoint union can destroy the stability rank. All density comparisons above use the stated carrier. The explicit estimate $z=NP^{-o(1)}$ was proved before reusing the tables of §3.
* [Finite checks](../experiments/check_conditioned_edges.py) use exact integers for the transfer, a small matching example, lexicographic products, and the independent color array. The run checked 4,096 three-role frames and 8,192 four-role frames against all 8 and 64 labelled graphs respectively (557,056 tests), and all 117,649 transversals in the seven-color model. They do not establish the asymptotic construction or any general exponent. No Lean certification or independent verification is claimed.

**Next problem.** Under (1) and the genuine forbidden-extension restrictions, select a single frame with (11) and no matching of size (12) for each requested nonedge, or use one unavoidable matching of that size to force a rank gain. The distinguishing issue is the density between the two conditional neighborhoods after the *same* remaining labels have been fixed. Reusing the unconditioned edge-density estimate there would assume the desired step.
