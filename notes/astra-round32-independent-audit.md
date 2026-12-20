# Round 32 · Independent checks of existence, constants and counterexamples

The checks below are a second derivation and finite tests by the same researcher. There was no second agent, external referee or formal proof checker. Here are all probabilistic details for [Theorem 1](../proofs/astra-round32-strict-overlap-final.md). Use its parameters, cell types and signs. All estimates are for sufficiently large integer $p$. We use the elementary independent Bernoulli tail bounds
$$
\Pr(|S-\mathbb ES|\ge a\mathbb ES)\le2e^{-a^2\mathbb ES/3}
\ (0<a<1),\qquad \Pr(S\ge h)\le(e\mathbb ES/h)^h\ (h>\mathbb ES).
$$
They follow by multiplying $\mathbb E e^{tS}\le\exp((e^t-1)\mathbb ES)$ and optimizing over the sign and magnitude of $t$. All rounding errors below are smaller than the stated margins.

## 1. Supplementary colored cliques

Work within each type separately. Begin with the disjoint red groups restricted to this type and the assigned blue triples. They give a graph of *colored* pairs of degree at most $r+2$. For each of the two new colors run $\lceil mp^{1/10}\rceil$ independent proposed uniform subsets of the required size $j$ in this type. Accept only if every two proposed cells have distance greater than two in the current graph of colored pairs of this type. Stop if the added degree exceeds $p^{1/3}$ anywhere. At an acceptance, the only new triangles within a color involving new edges are internal to that proposal. A triangle using just one new edge would have had an old path of length two, and two new edges on three cells force all three to belong to the proposal. This proves the claimed clique bounds by considering any edge in a monochromatic clique and any third cell. Original red groups within each type are disjoint and so are the original blue triples.

The stopping event has probability $o(1)$. Every type has size at least $m/(2r)$, so the number of proposals touching one cell is dominated by a sum of independent indicators of mean $O(r^2p^{1/10})$. Each proposal adds at most $r$ incidences there. The second tail bound followed by a union over $m$ cells suffices.

Fix a subset $S$ of size at least $m\exp(-(\log L)^2)$ of that type. Before stopping, in a sequential proposal, requiring each new cell to belong to $S$ and be at distance greater than two from previous choices excludes at most $O(r(p^{1/3}+r+2)^2)=o(|S|)$ from $S$. Its conditional probability of acceptance entirely in $S$ is at least
$$
\left(\frac{|S|}{2m}\right)^j\ge \exp(-O(r(\log L)^2))=p^{-o(1)}.
$$
The probability of no such acceptance and no stopping is at most $\exp(-mp^{1/10-o(1)})$ by successive conditioning. Summing over the six type/color choices and at most $2^m$ sets proves existence. The distance test is internal to one type. Red cliques involving two or three different types are bounded separately in the main proof.

## 2. Simultaneous regular completion

Write $D_0=n/p$. First expose all gray uniforms and take the lower graph, including every planted edge. The *reserve* consists only of gray pairs in the open interval between the two thresholds. Events concerning different unordered pairs are independent. Independence of a lower edge and its own reserve indicator is never needed.

Every ordinary vertex has lower degree $(1-\delta)D_0+O(D_0/r)+o(\delta D_0)$, uniformly with probability $1-o(1)$. Indeed the deleted ordinary opposite type costs at most $D_0/r$, internal colored cell incidence costs $O((r+p^{1/3})D_0/m)$ in the gray mean, the **forced blue** degrees cost $O((r+p^{1/3})n/m)$, the special cells cost at most $3n/m$, and the tile constraints cost at most $\ell+k$. The ordinary vertices here include all labels except those in $A,Q$ for the degree calculation, with $B$ also missing $W$. For $A,Q$, their special gray bands have mean $(1-\delta)D_0$ and reserve mean $2\delta D_0$. Contributions outside the band are at most $3n/m$. Relative deviations $r^{-1}$ for the lower gray degrees, and $o(1)$ for those reserves, hold simultaneously by the first tail bound since $D_0\gg r^C\log n$ for every fixed $C$. Complete $A,Q$ one vertex at a time to $D_0$ using just those bands. These choices do not meet another such special vertex. The increase at every remaining label is at most $2n/m=o(\delta D_0)$.

Partition the remaining labels (including $B$) in advance into three equal sets of size $N=(n-2n_0)/3$. If necessary choose $n_0$ as in the main proof, which is divisible by three. Every residual demand is $(1+o(1))\delta D_0$. Their sum is even since the total degree target is even and the first two cells are finished. If $S_i$ are the three demand totals, the demand between parts $i,j$ is $(S_i+S_j-S_k)/2$, an integer equal to $(1+o(1))N\delta D_0/2$. Split each vertex's demand between the other two parts proportionally to these totals. Round down and distribute the remaining units among positive fractional remainders for one destination, taking the complementary demand for the other. The two sides of each part pair agree. With $\rho=2\delta d$ each prescribed bipartite degree is $(3/4+o(1))\rho N$.

For completeness the following three properties hold simultaneously in the reserve between every two parts. Each row or column forbids only $o(N)$ potential pairs by the ordinary-type exclusions, the exceptional cells and the planted constraints. All other pairs have independent reserve probability $\rho$.

* The minimum degree is at least $0.98\rho N$.
* Any two opposite subsets of size at least $0.01N$ have edge count at least $0.97\rho$ times the product of their sizes.
* If $1\le |S|\le0.01N$ and $|T|\le 1.1|S|$, the edge count between them is at most $0.1\rho N|S|$ in either orientation.

For the first two use the lower tail bound and union bounds over $2N$ labels and $4^N$ pairs of sets, respectively. For the last, the upper mean is at most $0.011\rho N|S|$. The upper tail is $\exp(-\Omega(\rho N |S|))$, summable over at most $N^{O(|S|)}$ choices. These properties are simultaneous for **all** allowable demand splits, including those depending on the uniforms.

The integral flow cut to check for left $S$ and right $T$ is $b(S)-b(T)\le e(S,T^c)$, where $b$ denotes the prescribed degrees. If both $S,T^c$ are large, the left side is at most
$$
0.75\rho N(|S|-|T|)+o(\rho N^2)\le 0.75\rho |S||T^c|+o(\rho N^2).
$$
If $S$ is small and the left side positive, $|T|\le1.1|S|$ and the available edges are at least $0.88\rho N|S|$. For small $T^c$ reverse sides and take complements by equality of the two total demands. Empty cases are immediate. Thus all cuts hold. Integer capacities give integer flow by successive unit augmentations until no residual path exists, when reachability gives the minimizing cut. Use only its selected reserve edges. This proves exact regularity.

## 3. Upper ranks, including the danger from nearly full planted blocks

Here use either the independent-set test with incompatible pairs equal to edges, or the clique test with incompatible pairs equal to nonedges. Let $a$ be the planted block length ($\ell$ or $k$), and let $R$ be the permitted number of fully compatible cells ($r$ or $3$, also $r-1$ on the stated restriction for independence). A gray pair can be compatible only with probability at most $e^{-b}$, where
$$
b=-\log(1-(1-\delta)d)\quad\text{or}\quad
b=-\log((1+\delta)2rd)
$$
respectively. These outer events are independent, and $ba/2\ge(1+\epsilon/2)\log n$ in both tests. This uses $\delta=o(\epsilon)$ and $\log(2r)=o(\epsilon L)$. The estimate applies to **every** completion.

A vertex outside a planted block, in a cell which is not fully compatible with its cell (including the same cell), cannot be compatible with that whole block with high probability. More precisely, a conflicting planted pair makes this impossible, and otherwise all $a$ pairs are gray. The union bound $2n^2 e^{-ba}=o(1)$ applies separately with the corresponding $b,a$. Thus every fully used block in any candidate forces all remaining labels into other fully compatible cells. Such blocks consume distinct cells. After removing $i$ of them the possible remaining cells have compatibility clique number at most $R-i$.

Suppose a compatible set larger than $Ra$ exists and retain exactly $Ra+1$ labels. Remove its full blocks. The remainder has $h=R'a+1$ labels with $R'=R-i\ge1$ (a label after $R$ whole blocks is impossible), and has occupancies $1\le t_j<a$ in distinct planted blocks. Its occupied cells have compatibility clique number at most $R'$. For nonnegative cell totals of sum $h$, the sum of products on fully compatible distinct cell pairs is at most $(1-1/R')h^2/2$. To see this, merge the weight of two nonadjacent positive cells into the cell with the larger sum of neighbor weights. Repeat to a clique and use Cauchy. Subtracting the forced compatible pairs within the used blocks leaves at least
$$
\frac12\left(h^2/R'-\sum_j t_j^2\right)
$$
gray tests, or there is already a deterministic conflict. The probability for the specified remainder is at most
$$
\exp\left[-(1+\epsilon/2)\log n\left(1+\sum_j t_j(1-t_j/a)\right)\right].       \tag{A}
$$
This avoids a union bound over the discarded full blocks. We count all remainders with the indicated cell clique bound, irrespective of how a discarded block could be chosen.

For $b'$ occupied blocks the ordered choices of blocks and occupancies cost at most $(na)^{b'}$. The label choices cost at most $a^{2\sum t_j(1-t_j/a)}$ by the smaller of $t_j,a-t_j$. Each summand is at least $1-1/a$, and $\log a=o(\epsilon\log n)$, $1/a=o(\epsilon)$. Hence after enumeration the bound is at most $n^{-1-\epsilon b'/5}$ for large $p$. Sum over $b'\ge1$ and the at most $r+3$ values of $R'$. This also checks the residual restriction used for (6) of the main proof.

Equality on the full graph follows constructively. Match the lists of planted independent rows in the cells of each original red group by their indices and take unions at equal indices. Match planted clique columns in each blue partition triangle in the same manner. These give partitions into sets of exactly $r\ell$ and $3k$ labels, respectively. A planted row and column in one tile meet at just one label.

## 4. Lower ranks for all subsets

Inside one cell take the inner independent-pair event (gray uniform above the upper threshold), or the inner clique-pair event (below the lower threshold). On pairs from different rows and columns the success probabilities are $q_*=1-(1+\delta)d$ and $q_*=(1-\delta)d$, respectively. For any $h\ge n^{0.39}$ labels in this cell meeting each planted row and column at most once, set
$$
j=\left\lfloor\frac{2(1-\epsilon)\log h}{\log(1/q_*)}\right\rfloor .
$$
Every such set has a successful $j$-subset simultaneously with probability $1-o(1)$.

Here is a proof of the required lower-tail estimate. For the indicators of success on $j$-subsets write $M_0$ for the sum of their means and $D_0'$ for the sum of joint probabilities over ordered pairs sharing at least two labels, including the diagonal. Then
$$
D_0'/M_0^2\le
\sum_{i=2}^j (2j^2/h)^i q_*^{-i(i-1)/2}\le h^{-1.8}.
$$
The first bound follows by exposing the second uniform subset, taking a union bound over shared $i$-subsets of the first and counting shared edges. For the second, the log of a summand is convex in $i$. At $2$ it is $-(2-o(1))\log h$, since $\log(1/q_*)=O(L)=o(\log h)$. At $j$ it is at most $-j(\epsilon\log h-O(\log j))$. Uniformly $j\epsilon\to\infty$ and $\log j=o(\epsilon\log h)$. The number of terms is $h^{o(1)}$.

To check the exponential estimate directly, independently mark each test with probability $\gamma=M_0/D_0'\le1$ and require a mark for success. For each marked success event $E_i$ in a fixed order, condition on failure of earlier tests. The earlier tests with disjoint edge variables are jointly independent of $E_i$. Conditional on their failure, the probability of $E_i$ and any one overlapping earlier event is at most its unconditional value. This follows from the increasing/decreasing product-measure inequality, proved by conditioning on the last independent bit, using induction inside each slice and observing that the two conditional means have opposite monotonicity. Subtract the sum of these joint probabilities and use that division by the remaining failure probability can only increase the nonnegative numerator. Thus the product of successive failure probabilities is at most
$$
\exp(-\gamma M_0+\gamma^2 D_0'/2)\le\exp(-h^{1.8}/2).
$$
Failure without marks implies failure with marks. This is summable over at most $2m n^h$ choices at each $h$. From an arbitrary set in a cell greedily keep one label and drop its row and column, costing at most $\ell+k$ labels per kept label. For original size at least $n^{0.4}$ we retain $h\ge n^{0.39}$. For original size at least $n_0\exp(-(\log L)^2)$, $\log h\ge Z-O(L)= (1-o(\epsilon))Z$. Comparing $j$ to $\ell,k$ proves property 2, including both constants.

For property 3, simultaneously on all sets of size $z$ the number of possible gray edges is at most $C(rd z^2+z\log n)$ for an absolute $C$, by the upper tail bound with gray probability at most $2rd$ and a union over $n^z$ choices. For a set of $j\ge Z^{20}$ labels, if at least $\sqrt j$ cells occur, take one label per occupied cell and then an independent set in the graph of blue pairs on these cells. Its size is at least $c j^{1/6}$ since there is no blue $K_4$. The elementary bound $R(4,t)\le\binom{t+2}{3}$ follows from the neighbor/nonneighbor recursion $R(a,b)\le R(a-1,b)+R(a,b-1)$ with singleton boundary. If fewer cells occur, one contains at least $\sqrt j$ labels. Take one per occupied planted column there, giving at least $\sqrt j/k\ge c j^{1/6}$. In both cases the retained labels have no forced blue edge. Taking the first label of each closed neighborhood in a uniform ordering gives an independent set of expected size $\sum_i(1+\deg i)^{-1}$, at least the number of labels divided by one plus average degree. This gives the stated independence bound.

For $j\ge np^{-1/10}$, ignore the three specials. At most half of ordered pairs in the subset can be between $X$ and $W$. Every other forced ordinary cell incidence costs at most $O((r+p^{1/3})n/m)$ labels per row, and inside a cell at most $\ell+k$ forced contacts per row. Removing special labels and the diagonal therefore leaves $(1/2-o(1))j^2$ or more ordered gray pairs. The lower graph has expected average degree at least $(1/2-o(1))dj$ there. The lower-tail failure for $0.44dj$ is $\exp(-\Omega(dj^2))$, summable even over $2^n$ sets.

## 5. Primeness and the age check

Say a label distinguishes two others when it has opposite bits to them. With probability tending to one every pair has at least two forced distinguishers among ordinary labels outside the pair. For a label of $A$ use candidates in $W$, for $Q$ use $X$, and otherwise use $F$. All but $o(n/r)$ candidates of that type are gray to the chosen first label, apart from the possibility that the type itself has order larger than $n/r$, in which case the same absolute error bound holds. The other bit can be fixed or gray. In the gray case require it absent above the upper threshold and the first present below the lower one. For a fixed other bit request its opposite. This costs a probability at least $d/3$ per available candidate, independently across candidates. When both labels are ordinary the two distinguishers can be in $F$. All union bounds have a factor at most $n^2$.

For any distinct two $F$ labels and any third label $z$, among ordinary labels distinguishing those two there are both a forced neighbor and a forced nonneighbor of $z$. Use the type where $z$ has gray opportunities as above. The $F$ labels are gray to all but $o(n/r)$ of that type. Each of the two three-bit patterns has probability at least $d^2/10$ per available candidate. The union over $n^3$ triples is harmless. A module containing any pair must contain its distinguishers. It therefore contains two ordinary labels, then two $F$ labels, then it cannot have an exterior vertex $z$. This proves primeness without assuming randomness after completion.

For any fixed finite graph, choose disjoint groups of its order in one cell from labels in distinct tiles. These groups have independent inner tests for all prescribed signs, each group with probability at least $(d/3)^{\binom{h}{2}}$ at order $h$. There are exponentially many groups in $Z$. Success holds simultaneously for any fixed finite list. Taking longer lists sufficiently slowly gives a sequence with every fixed graph eventually present. All the probabilistic properties in §§1–5 hold on a common realization by a union bound. None uses the score comparison of a proper support.


## 6. Adversarial tests and exact counts

The following checks used integer or rational arithmetic on finite instances. They are separate from the asymptotic existence proof. In particular the 72-cell check does not try to simulate its enormous asymptotic vertex set.

| Test | Result and scope |
|---|---|
| Two fixed negative markers and three distinct donors of words $11,10,01$ with three eligible apices | Of $8^3=512$ ordered choices of the three support masks, 343 have three nonempty masks, 175 have every pair intersecting, and 6 have every pair intersecting but empty triple intersection. These last six are the permutations of $011,101,110$. Uniform distributions on each two-element support have pairwise common mass $1/2$. |
| Almost positive versus polynomial | Give each of those distributions a common fourth label of weight $\epsilon=p^{-p}$, scaling its old mass by $1-\epsilon$. Exact minimum mass is $\epsilon$, checked at $p=3,5,7,11$. The formula holds for all $p$. |
| Actual labels with varying failure sets | For all $4^4$ words on four shared donor/apex labels and all $2^6$ simple graphs, 192 of 16,384 admit a literal corner. Enumerating all ordered witnesses agrees with the three direct neighborhood tests. In 17,280 loop iterations with nonempty marker lists (including repetitions for identical lists), equal row mass spread over their hits verified the $1/2$ threshold inequality of (13) and the loss for a positive marker-apex bit. This finite check addresses the accounting only. |
| Greedy clique prefix | Four labeled holes on five labels, each hole of size at most two, give $16^4=65,536$ tables. Of these 38,460 have a crossing. For the other 27,076 tables, every prefix until weight $1/3$ passed the whole-hole inclusion test in §2 of the rank note. Unit weights required 28,295 deletion steps, weights $1,2,3,5,8$ required 30,617. Ties used the first largest remaining hole. |
| Joint law | All $4^3$ assignments of words to three different donor labels and all $8^3$ incidence tables to three different negative apices. Exactly 1,014 of 32,768 support a successful record. With donor and apex priors $(2,3,5)/10$ and donor weights $(1,3,2)/10$, all 68,298 positive projected atoms across the 63 nonempty projections passed the product envelope in Theorem 2 before substituting the atom bound. Both fixed markers have unit conditional mass in this check. |
| Variable posteriors | Joint rows $(2,0,1),(0,3,1),(1,2,0)$ divided by ten and donor weights $(1,2,5)/8$. For every subset of marks, every neighborhood, every donor subset and thresholds $1/5,2/5,4/5,1$, all 2,048 expansions and upper bills passed. For example marks $\{1,2\}$ have posterior $(2/3,3/5,1)$, which does not imply a common value over neighbors. |
| Residual cuts | On the complement of the seven-cycle use consecutive stable pairs, $u=1/2$, $\sigma=\mu$ uniform, $b_*=1$, zero high-posterior bill, diagonal allowance $2/7$. Use the loose bound $\Lambda=\mu$ available just from matched restriction. All 384 choices of $T,\kappa$ for $\kappa\in\{1,2,3\}/7$ passed (21), and all 49,152 cuts passed (22). This tests the finite inequality separately from deriving a smaller $\Lambda$ from the optimizer. |
| Mask variance and compatible-block counts | For every nonzero vector in $\{0,1,2\}^6$ all 64 equiprobable masks give the stated rescaled mean and variance at retention $1/2$. For the 64 graphs on four cells and every nonzero occupancy in $\{0,1,2,3\}^4$, 16,320 tests passed the gray-pair lower bound in §3, using one block per occupied cell. |
| Integer completion | For every binary $3\times3$ reserve matrix and every pair of equal-total demands with degrees from zero to three, the cut test agreed with exhaustive submatrix selection. Of 296,960 tests, 17,840 were feasible. |
| Cell structure | With $r=12$, six original red groups and the blue partition, exhaustive clique recursion gave maximum red size 12, blue size 3, residual red size 11. This checks the initial cell layout before the asymptotic extra cliques. |

For reproducibility, the following is the complete small prefix test, including the stop rule and both sets of weights.

~~~python
from itertools import product

holes = [i for i in range(32) if i.bit_count() <= 2]
for weights in [(1, 1, 1, 1, 1), (1, 2, 3, 5, 8)]:
    w = [sum(a for j, a in enumerate(weights) if i >> j & 1)
         for i in range(32)]
    crossings = steps = 0
    for H in product(holes, repeat=4):
        if any(a & b and a & ~b and b & ~a and 31 & ~(a | b)
               for a, b in product(H[:2], H[2:])):
            crossings += 1
            continue
        left, parts = 31, [0, 0]
        while 3 * w[31 ^ left] < w[31]:
            j = max(range(4), key=lambda i: w[left & H[i]])
            removed = H[j] & left
            if not removed:
                assert not any(h & left for h in H)
                break
            left ^= removed
            parts[j // 2] |= removed
            steps += 1
            for i in range(2):
                for h in H[2 - 2*i:4 - 2*i]:
                    assert not (h & parts[i] and h & left)
    print(crossings, steps)
~~~

## 7. Failed implications and repairs

* A single common donor need not align its apices with the two private returns. Use one vertex for each donor and two eligible apices with neighbor words $\{11,10\}$ and $\{11,01\}$. Each private contact can accompany the same common donor on its own. The three-mask version gives even the pairwise overlap test above. These tiny graphs have no asymptotic optimizer. Theorem 1 supplies a physical failure under all of (1). Proper comparison (18) explicitly excludes that sequence.
* Tiny ordinary mass of lost labels can destroy all conditional width. In two banks of respectively $N^2,N$ labels connect each consecutive group of $N$ labels of the first to its one assigned label in the second. Uniform edges have both uniform marginals, and conditioning on the first leaves only one vertex. With equal bank masses, $N=p^{p^2}$ and $s=1/p$ this singleton fails every fixed usability exponent $B$ eventually because $m<m^{Bs}$. The first bank can be independent, so this is not an optimizer sequence. Ordered pruning and genuine conditional caps repair only the stated orders.
* Restriction to four roles in a correlated clique cannot be priced as four independent packets. For instance a uniformly chosen part of a partition into $k$ disjoint cliques has joint inclusion $1/k$ for a fixed pair in the same part, versus product $1/k^2$. The disjoint union fails the hereditary stable floor on one component at polynomial $k$. The literal result (17) uses just one clique and no product of inclusion probabilities.
* The unused fourth word really matters. On three clique labels the two holes $\{1,2\},\{2,3\}$ cross but cover the clique, leaving no $11$ label. The small-hole condition in §2 of the rank note prevents this. A small positive three-wing integral does not provide literal nesting. Formula (23) preserves a repeated $00$ possibility instead of deleting it.
* Two complete blocks do not by themselves yield a strict gain. In the separation graph, $A,B,Q$ are three mutually joined blocks. Each has clique weight exactly $1/3$ by the planted columns and the global cap. Even their sum is exactly one. In the positive result the other summand is an actual large marker stock from the same prefix. Its rank lower bound depends on the quantitative premise.
* Posterior inequalities are one-sided. In literal absence the positive-edge posterior of a certifying failed mark is zero. Its average away from the neighborhood cannot pay any real edge there. The bound (21) uses the actual maximum outside the set of costly vertices and keeps the diagonal price for that witness. Proposition 4 also shows the risk in demanding a lower bound for arbitrary choices of the private laws even on the actual owner.

The small examples isolate invalid steps. No failure of a sufficient condition is used as evidence that the full optimizer fails strict overlap.
