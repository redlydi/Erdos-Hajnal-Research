# Round 33 · Construction and independent audit

This file gives the existence proof for [Theorem 1](../proofs/astra-round33-strict-overlap-closure.md), along with checks of the variational statements. It uses no numerical simulation to infer an asymptotic graph. All constants are for sufficiently large integer $p$. Use $L,l,Z,r,m,a,b,k,n_0,n,s,\xi$ from that theorem and write
$$
d=1/p,\quad \gamma=l^{-3/10},\quad J=\lceil l^{9/20}\rceil,\quad
J_c=\lceil\exp(10kl^2)\rceil,\quad g=\lceil 20 Z/l\rceil .
$$
Thus $J_c=p^{o(1)}$, $ab=p^{1+o(1)}$, $m=p^{10+o(1)}$, $n=p^{l^{1/10}+o(1)}$, and $gJ/a=o(\gamma d)$. Throughout, an ordinary cell is one other than the three special cells. A type also denotes the union of its cells when used as a vertex set. We use $|X|,|W|$ for **cell counts** in formulas for probabilities.

## 1. Colored cell pairs

A red pair is anticomplete, a blue pair completely joined. All other pairs are gray. Form $m/r=3p^{10}$ groups of $r$ cells. Three consist of one special $A,B,Q$, respectively, with $r-1$ ordinary cells of type $F$. Take $h$ groups each with $r/2$ cells of type $X$ and $r/2$ of type $W$, where $h$ is the largest multiple of three at most $(m/r)/\sqrt r$. All remaining groups have one $X$, one $W$ and $r-2$ cells of type $F$. Color groups red. Put $f=|X|/m=|W|/m\sim1/(2\sqrt r)$.

Set the special triangle blue. Make $A$ red to all ordinary cells except $W$, $Q$ red to all except $X$, and $B$ red to $W$. Keep their original group exclusions. All $A,W$ and $Q,X$ pairs are gray. Every $X,W$ pair is red. Within each ordinary type partition into blue triples by listing cells consecutively by original group and using offsets zero, one third and two thirds of the list. Type counts are multiples of three and the maximum original group length is less than one third. This uses no red pair.

Supplement these prescriptions as follows. Put $m_0=m e^{-3l^2}$. Require these properties for all subsets of the indicated types with at least $m_0$ cells.

* Each such subset contains a blue triple. In $F$ it also contains a red $(r-2)$-clique. In $X,W$ it contains a red $(r/2)$-clique.
* Given three such subsets in $F,X,W$, there is a red group with $r-2$ members from the first and one from each of the others.

To see existence, temporarily ignore all $X,W$ cross pairs and all special cells when computing distances. For each of the seven prescriptions try $\lceil mp^{1/10}\rceil$ independent uniform choices in the required types, with distinct cells within a choice. Add the group if each pair of its cells has current distance greater than two in the graph of colored ordinary pairs with $X,W$ crossing edges omitted. In a mixed group its $X,W$ pair was already red and stays ignored. Stop if added degree exceeds $p^{1/3}$ anywhere. With probability $1-o(1)$ there is no stop. The number of proposals touching one cell has mean $O(r^2 p^{1/10})$, each adds at most $r$ incidences, and the Bernoulli upper tail $(e\,\mathrm{mean}/z)^z$ at $z=p^{1/3}/r$ is summable over $m$ cells. Until stopping, at most $O(r(p^{1/3}+r)^2)=o(m_0)$ choices are forbidden at each position. The probability of an acceptance inside fixed requested sets is at least $(m_0/(2m))^r=p^{-o(1)}$. Conditioning successively and summing $\exp(-mp^{1/10-o(1)})$ over at most $7\cdot 2^{3m}$ requests proves existence.

In the distance graph every new monochromatic triangle lies inside one added group, since one new edge would otherwise close an old path of length two, and two new edges identify their common group. Every same-color edge there has a unique group. Blue cliques thus have size at most three. In a red clique meeting $F$ with at least two $F$ labels, their edge places all other ordinary members in the same red group. With only one $F$ label there is at most one $X$ and one $W$, by the triangles containing two labels of the same such type. In $X\cup W$ there are at most $r/2$ from each. A full ordinary red $r$-clique always uses both $X,W$. No special cell extends such a clique, and at most one special cell can belong to a red clique. Hence the largest red size is $r$. Outside the special exclusions and the complete red $X,W$ cut, a row of ordinary cells has $O(r+p^{1/3})$ colored neighbors.

## 2. Many partitions within a cell

Independently within each cell take $J$ uniform partitions into tiles of size $ab$ and $J_c$ uniform partitions into tiles of size $k$. A tile of the first kind has $a$ positions of $b$ labels each. Force all pairs in one position positive, and pairs of different positions of that tile negative. Force all pairs in a tile of the second kind positive. We first specify a simultaneous choice and a small repair of the partitions before imposing the edges. We need the following properties in every cell.

1. In the bipartite incidence graph of labels and tiles there are no cycles of length four or six. Thus two tiles meet in at most one label. A label outside a tile is paired to at most one member of it in all other tiles combined.
2. For every set of $z\le p^{20}$ labels, the sum of $(t-1)_+$ over tiles meeting the set in $t$ labels is at most $4z$.
3. Every subset of size at least $e^{-3l^2} n_0$ contains a full tile of the second kind.
4. If a fraction $x\le1-e^{-10001}$ of the cell is erased, some first-kind tile loses at most $3l^{-1/5}xa$ whole positions. In particular it still supplies a stable set with at least $a(1-3l^{-1/5}x)$ members, taking one surviving label in each available position.

### Incidence estimates before repair

For a fixed label set of size $z\le p^{20}$, expose its labels in sequence in each partition. Each revisit to an occupied tile costs conditional probability at most $2z\max(ab,k)/n_0$. An excess sum at least $3z$ requires $3z$ such revisits. A union bound over exposure positions costs at most $((J+J_c)z)^{3z}$, and the choice of set costs at most $n_0^z$. The total error over $z$ and the $m$ cells tends to zero since $n_0=p^{\omega(1)}$.

Every fixed simple incidence pattern with $v$ label nodes, $t$ tile nodes and $e$ edges has expected number of injective realizations at most $n_0^{v+t-e}p^{O(1)}$ within a cell. Choose labels, a partition and tile index per tile, then expose the bounded number of incidences at cost $O(\max(ab,k)/n_0)$ each, with incompatible requests having probability zero. Short cycles therefore have total expected count polynomial in $p$ over the cells. With probability $1-o(1)$ their count is bounded by a fixed power of $p$ and no two distinct cycles of length at most six are within distance 20 of each other. Indeed their connected union with a shortest joining path would contain a bounded pattern with $e\ge v+t+1$. The argument uses the ordinary simple incidence graph. Coincident copies of one cycle are counted once.

For property 3 fix a set of fraction $w\ge e^{-3l^2}$. In each second-kind partition expose its first $\lfloor w n_0/(2k)\rfloor$ tiles. The conditional probability of a full tile in the set is at least $(w/3)^k$. By comparison with independent Bernoulli trials of this lower probability, the count exceeds $n_0$ except with probability at most $\exp(-n_0 e^{kl^2})$ for large $p$. A union bound over sets and cells applies.

For property 4 put $\tau=l^{-1/5}$ and consider a nonempty erased set of $z=x n_0$ labels. Before repair the probability of at least $h'=\lceil \tau x J n_0/b\rceil$ erased positions is at most
$$
\binom{Jn_0/b}{h'} x^{bh'}\le
\exp\{-h'[(b-1)\log(1/x)-\log(e/\tau)]\}.
$$
Indeed selected positions in any partition require all their distinct labels to be erased, with sampling without replacement. This pays for all $\binom{n_0}{z}$ choices and all $m$ cells. Uniformly in the stated range $\log(1/x)\ge-\log(1-e^{-10001})>0$, so the square bracket is eventually at least $(b/2)\log(1/x)$. Also $\tau J\to\infty$ and the small-$z$ end has $z\log(1/x)\ge\log n_0$ when $z\le n_0/e$. The case $x=0$ is exact.

### Removing short cycles

Break one incidence of each bad cycle by swapping its label with a label in another tile of the same partition. Choose that second incidence at distance greater than 20 from all the original bad cycles and previous swaps, in the same cell. There are enough choices since every bounded-radius ball has polynomial size, only polynomially many are excluded, and the partition covers $n_0$ labels. This can be done in the original graph of incidences, at pairwise separated sites. Each label is moved at most once. No new short cycle can use just one of the two new edges, since it would require a short old path between the distant sites. Using both would require a short alternate path around the second removed incidence, which lay on no such cycle. A short cycle cannot involve two different swaps since their sites were mutually separated. All original short cycles are broken.

For a set of $z$ labels the excess sum can increase by at most $z$ because changing one membership increases it by at most one. At most polynomially many second-kind tiles changed. For the erased set at most $z$ additional positions can become wholly erased. Since $b/J=o(\tau)$, averaging over the first-kind tiles gives property 4. The forced signs are now consistent.

## 3. Random edges, compulsory neighbors and exact regularity

For all remaining gray label pairs use independent uniform variables. Reference probability is $d$ except between $A,W$ and $Q,X$ where it is $d/f$. Force edges below $(1-\gamma)$ times reference, permit edges up to $(1+\gamma)$ times reference and initially forbid the rest. The following independent experiment additionally forces edges, overriding any gray uniform, never a prescribed sign.

For every first-kind tile and every exterior label in its cell or in a gray-related cell, choose $g$ distinct uniform positions of the tile and force all $b$ contacts per position. Omit from the available list any position containing a prescribed within-cell pair with that label. At most one is excluded by §2. The choices for different ordered label-tile pairs are independent. There are two reasons for this rule. It prevents extending a nearly full stable selection by choosing around individual neighbors, while its total degree cost remains small.

**Small lists of outsiders.** For every such tile, every $h\le a/\sqrt L$ of its eligible exterior labels collectively choose at least $h$ positions. Failure probability for one tile and size is at most
$$
 n^h\binom{a}{h}(h/(a-1))^{gh}.
$$
For $h\le g$ failure is impossible. Otherwise $\log((a-1)/h)\ge l/2-o(1)$ and the bound is at most $e^{-7Zh}$ eventually. Sum over the at most $nJ$ tiles and all sizes.

**Upper probability for positive tests.** For any list of $e$ distinct gray pairs to be positive, the probability they are all possible is at most
$$
(1+2J)^e(3d/f)^{e/b}\le \exp(-0.9Le/b).                          \tag{A}
$$
Assign each required edge to its ordinary upper uniform or one of at most $2J$ directed position choices. Distinct required positions for a fixed label-tile pair have joint probability at most $(g/(a-1))^{\#\text{positions}}$ by sampling without replacement. Each choice certifies at most $b$ pairs. Sum over assignments. Negative tests on $e$ gray pairs have probability at most $\exp(-(1-\gamma)de)$ directly from the lower graph. These bounds precede the regular completion and hold as bounds on possibility for **any** completion.

**Degree completion.** Each label has at most $nJg/a$ outgoing compulsory contacts and expected incoming count at most $nJg/(a-1)$. For a fixed recipient the incoming events over the relevant label-tile pairs are independent. The upper Bernoulli tail and a union bound give $o(\gamma dn)$ combined cost at every label. The within-cell prescriptions cost at most $Jab+J_c k=p^{1+o(1)}$ per row. Every row other than $A,Q$ has lower graph degree
$$
(1-\gamma)dn+O(fdn)+o(\gamma dn)=(1-\gamma+o(\gamma))dn.
$$
This follows by the ordinary gray means and Bernoulli concentration, allowing the entire special cells, the $X,W$ exclusions, and $O((r+p^{1/3})n_0)$ other colored incidences. In $A,Q$ the enhanced bands themselves have mean $(1-\gamma)dn$ and the remaining contributions are at most $3n_0$. Each such row has $(2+o(1))\gamma dn$ available band edges between the thresholds, up to the negligible compulsory contacts. Complete $A,Q$ individually to $dn$, adding at most $2n_0$ to any other row.

For clarity the [Round 32 integral completion](astra-round32-independent-audit.md) works with the following checks. Partition the remaining labels, including $B$, in advance into three equal parts of size $N$. Put $\rho=2\gamma d$. Every remaining demand is $(1+o(1))\gamma dn$. If part demands are $S_i$, the required number between parts $i,j$ is $(S_i+S_j-S_k)/2$, integral by parity. Split each label's demand between the other parts proportionally to these totals, rounding one side down and assigning remaining units among positive fractional remainders. Each bipartite demand is $(3/4+o(1))\rho N$.

Each part pair has a reserve of gray uniforms between thresholds, excluding prescribed and compulsory pairs. Conditional on the compulsory choices these entries are independent with probability $\rho$ on allowed positions. Each row or column has $o(N)$ unavailable positions. Simultaneously, minimum degree is at least $0.98\rho N$, opposite sets of sizes at least $0.01N$ have density at least $0.97\rho$, and sets $S,T$ of sizes $1\le |S|\le0.01N,\ |T|\le1.1|S|$ have at most $0.1\rho N|S|$ edges. For the first two use Chernoff and sum over $2N,4^N$ possibilities. For the third the mean is at most $0.011\rho N|S|$ so the upper tail is $\exp(-\Omega(\rho N|S|))$, summable over $N^{O(|S|)}$ choices. All estimates are uniform over subsequent demands.

If $b_0$ denotes these integral demands, the cut is $b_0(S)-b_0(T)\le e(S,T^c)$. When $S,T^c$ are large the left side is at most $0.75\rho |S||T^c|+o(\rho N^2)$. For small $S$ and positive left side, $|T|\le1.1|S|$ and at least $0.88\rho N|S|$ edges are available. For small $T^c$ reverse the two sides using equality of total demands. Empty cases follow directly. Unit augmentations give an integral flow because at stoppage reachability gives a minimum cut. Thus exact regularity is achieved without dependence assumptions about choices after exposure.

## 4. Upper ranks

A compatible set means a stable set for the first test or a clique for the second. Compatible distinct cells are the fully red or fully blue pairs respectively. A compatible planted block means a first-kind tile in the stable test (at most $a$ labels, one per position) or a second-kind tile in the clique test (at most $k$ labels).

### Stable sets

First control any tile used in $t_0\ge0.8a$ labels. All members of the set outside that tile in the same or non-red-related cells are called outsiders for this step. They cannot come from a blue-related cell. There are at most $a-t_0$ outsiders. Otherwise choose $h=a-t_0+1$ of them. If $h\le a/\sqrt L$, the compulsory neighbors hit at least $h$ positions, impossible. For larger $h$ at most one pair per outsider is prescribed by another tile. The lower gray tests bound the probability for a given tile, chosen labels there and outsiders by
$$
\exp(-(1-\gamma)d(t_0-1)h)\le \exp(-1.5Zh).
$$
This pays for $nJ$ tiles, at most $(b+1)^a$ choices in one tile, $n^h$ outsider lists and all $h$, because $a\log(b+1)=o(Za/\sqrt L)$. Thus the assertion is simultaneous.

If a stable set has more than $ra$ labels, delete the selected tile labels and all their outsiders together, at cost at most $a$. The remaining cells are red-related to that tile's cell. The allowed red clique number decreases by at least one. Repeat for every tile now above the threshold. This leaves a violation of the bound $R a$ for some $1\le R\le r$ on cells with red clique number at most $R$, with every tile occupancy at most $0.8a$. The case $R=0$ cannot contain any label. Trim to $h=Ra+1$ labels.

Here are the counting details for this remainder. Put $\tau=l^{-1/10}/100$. Call a tile large if it meets the remainder in at least $\tau a$ labels. No two such first-kind tiles can occur in the same cell. Indeed, ignore a possible common label, and expose $\lceil\tau a\rceil-1$ labels from each. Each label outside one tile is paired by any other tiles with at most one of its members. Consequently at least $(\lceil\tau a\rceil-1)(\lceil\tau a\rceil-2)$ pairs require lower gray tests for absence. Their probability pays for $(nJ)^2 2^{2ab}$ choices since $d\tau^2 a^2\gg Z+ab$.

Let large occupancies be $t_i$, and let $z=h-\sum t_i$ count the remaining labels. For cell totals of sum $h$ the number of pairs between fully compatible cells is at most $(1-1/R)h^2/2$. Merge two nonadjacent positive totals into the one with larger weighted neighbor sum until a clique remains, then use Cauchy. Within the large tiles at most $\sum t_i^2/2$ tests are free. Between such tiles and other labels in their cells at most $z$ more tests are free. Among residual labels the excess sum in §2 bounds the free pairs by $2\tau a z$ since each residual tile occupancy is at most $\tau a$. Thus at least
$$
\frac12\left[\sum_i t_i(a-t_i)+(a-2-4\tau a)z\right]
$$
gray tests are needed, unless already impossible. Here $h^2/R\ge ah$. Multiplying by $(1-\gamma)d$, the first term pays at least $0.18Z\sum t_i$, and the second at least $(1+50l^{-1/10})Z z$. For $j$ large tiles the number of choices is bounded by $(nJ)^j 2^{jab} n^z$. Since $\tau a Z\gg Z+ab$, the first term absorbs the tile choices. The second pays the residual choices with margin. Summing over $j,z,R$ costs at most a polynomial in $p$ and the remaining exponent tends to minus infinity faster than $L$. This proves the upper stable bound.

### Cliques

In the clique test any second-kind tile occupied in at least $0.8k$ labels has no outsider from its own or a non-blue-related cell. Test these contacts by (A), allowing at most one already prescribed pair to the tile. The bound $\exp(-0.9L(0.8k-1)/b)$ pays for $(nJ_c)n 2^k$ choices.

Remove such tiles as above to test a violation of $3k$, leaving $h=Rk+1$ on cells of blue clique number at most $R\le3$. For the extra test of a clique meeting both $A$ and $W$ and contained in their union, such large tiles are impossible from the outset because each would have an outsider of the opposite type. For this test use the entire candidate of size $2.9k\le h\le3k$ after the global bound, taking $R=3$.

Use the same count with threshold $\tau=0.01$ and tile length $k$. Two such tiles in the same cell are impossible since (A) on at least $(\lceil\tau k\rceil-1)(\lceil\tau k\rceil-2)$ required edges pays for $(nJ_c)^2 2^{2k}$. Indeed $Lk^2/b\gg Z+k$. In the residual-label count one must also charge compatible pairs in positions of first-kind tiles. For them use the excess sum over the positions, bounded by the excess sum over their parent tiles. The position sizes are at most $b<\tau k$. Thus the very same upper bound $2\tau k z$ applies to all residual prescribed positive pairs combined. We have $h^2/R\ge (2.9/3)k h$, and every large tile has occupancy at most $0.8k$. At least
$$
\tfrac12(2.9/3-0.8-4\tau-2/k)kh
$$
gray positive tests remain. By (A) this pays more than $40Zh$ eventually, exceeding even the cost of enumerating all $n^h$ lists. This proves both asserted bounds.

### Exact lower witnesses

In one first-kind partition take the same list index within each of a tile's $a$ positions, yielding $b$ disjoint stable transversals per tile. Match these transversals by their list number across the equal cells of each original red group. This partitions the whole graph into stable sets of size $ra$. Match second-kind tiles across the partition blue triples to get a partition into cliques of size $3k$. All of these statements hold in the completed physical graph.


## 5. Lower ranks, including small supports and single deletions

### Stable sets in individual cells

Keep a transversal meeting each tile of either kind in at most one label. Greedy selection loses at most $1+Jab+J_c k\le p^2$ labels per kept label. On any fixed transversal in a single cell, the events that the pairs are **certainly absent** are independent. Indeed the uniform variables are distinct, and for each source the directed choices for different targets use distinct tiles. Each absence probability is at least
$$
1-(1+\gamma)d-2Jg/(a-1)\ \ge\ q_*=1-(1+2\gamma)d .
$$
We can thin independently to that common value for a fixed transversal. For each size $h\ge n^{0.39}$ put
$$
j=\left\lfloor \frac{2(1-10l^{-1/10})\log h}{\log(1/q_*)}\right\rfloor.
$$
With probability tending to one every such transversal contains a stable $j$-set. Here are details of the uniform tail bound, since the margin in $j$ matters. Let $M'$ be the mean number of successes on $j$-sets, and $D'$ the ordered joint sum for sets sharing at least two labels, including identical sets. Counting the shared labels gives
$$
D'/(M')^2\le\sum_{i=2}^{j}(2j^2/h)^i q_*^{-\binom i2}\le h^{-1.8}.
$$
The log summand is convex in $i$. At two it is $-(2-o(1))\log h$. At $j$ it is at most $-j(10l^{-1/10}\log h-2\log j-\log 2)$, where $\log j\le(1+o(1))L$ and $l^{-1/10}\log h\ge(0.39-o(1))L$. Also $j=h^{o(1)}$.

For completeness mark each success test independently with probability $M'/D'\le1$. In a fixed order condition on failure of earlier marked tests. Conditional just on failures on disjoint edge variables, a test retains its probability and its joint probability with any one previous overlapping test can only decrease. This last assertion follows by negative correlation of an increasing and a decreasing event under independent bits, by induction conditioning on the last bit and comparing the oppositely ordered conditional means. Subtract the sum of those joint probabilities. Dividing the remaining nonnegative probability by the probability of the other failures can only increase it. Multiplying the resulting upper bounds for successive failures gives at most $\exp(-(M')^2/(2D'))$. Unmarked failure implies marked failure, so this is summable over $mn^h$ choices at each $h$.

It follows that any $n^{0.4}$ or more labels in one cell contain a stable set of size at least $0.3a$. At occupancy at least $e^{-3l^2} n_0$, the transversal satisfies $\log h\ge Z-13L$ eventually. Thus one gets at least $(1-200s)a$ by the formulas for $a,s,q_*$. At the latter occupancy there is also a full clique of size $k$ by §2.

### Small supports

For a set of $j$ labels and any prior on them, write $y=y_T(\rho)$. Always $y\ge1/j$. Also $y\ge1/(2ra)$ for large $p$. In the sign attaining the minimum open maximum, a maximal stable set in that sign has size at most $\max(ra,3k)=ra$ and its closed neighborhoods cover the support.

We give two simultaneous bounds on the number of possible gray edges on any $z$ labels, before regular completion. First for $z\le Z^{20}$ this count is at most $10kz$. Indeed for $e=\lceil 10kz\rceil$ a violation costs at most
$$
 n^z z^{2e}\exp(-0.9Le/b)
$$
by (A), summable since $\log z=O(l)$ and $k\ge1000bZ/L$. Second, at all sizes the count is at most
$$
 C b (J d z^2/f+z Z)                                                \tag{B}
$$
for an absolute $C$, say $1000$. List the upper uniform events and the distinct directed position requests relevant to the pairs. There are at most $(1+2J)z^2$ events. Any $h$ specified distinct events have joint probability at most $(3d/f)^h$ by the same without-replacement calculation as (A). Each event accounts for at most $b$ edges. The binomial union bound at $h=\lceil 1000(Jdz^2/f+zZ)\rceil$ is at most $e^{-2h}$, summable over $n^z$ and all $z$. Counting edges as independent here would be invalid.

When $j\ge k^{30}$ we can keep $z\ge c j^{1/6}$ labels free of **prescribed** positive pairs from the colored cells and tiles, for an absolute $c>0$. If at least $\sqrt j$ cells occur, select one label per cell and use $R(4,t')\le\binom{t'+2}{3}$ on blue edges (the neighbor/nonneighbor recursion and singleton boundary). Otherwise take at least $\sqrt j$ labels in one cell. Up to size $p^{20}$ the number of forced positive tile pairs on $z'$ labels is at most $2kz'$ by §2, since positions and second-kind tiles have size at most $k$. At larger sizes the maximum such degree is at most $Jb+J_c k=p^{o(1)}$. In either case the claim follows by keeping precisely those vertices preceding all their neighbors in a uniform ordering. The expected number retained is at least the size divided by one plus the average degree.

For $1\le j< k^{30}$ we have $j^s y^{-\xi}\le j^t\le k^{30t}=1+o(1)$, and the rank product is at least two when $j\ge2$ (one for a singleton). Up to $Z^{20}$ the first edge bound gives a stable set of size at least $c j^{1/6}/(1+20k)\ge j^t$ for $j\ge k^{30}$. For $Z^{20}\le j\le\sqrt n$ use (B) and the ordering argument to get
$$
 \alpha_0(T)\ge c'\min\{pf/(bJ),\,j^{1/6}/(b Z)\}
$$
with an absolute $c'>0$. This is at least $j^t$ through $p^4$ since $t=o(1)$ and $pf/(bJ)=p^{1-o(1)}$. Above $p^4$ it is at least $p^{2/3-o(1)}$ while $j^s(2ra)^\xi\le p^{1/2+o(1)}$. This proves the claimed small-set comparison.

### Middle and large supports

If $n^{-1/2}\le w<e^{-l^2}$, a cell with at least $n^{0.4}$ labels in the support gives $P(T)\ge0.3/(3rk)\ge1/(11rk)$. Now let $w\ge e^{-l^2}$. We prove $P(T)\ge w^{s/2}$. In all uses of §1 the cells chosen inside a red clique or a blue triple are distinct. One may take their actual stable sets together, or their actual cliques together, respectively.

* If $w<r^{-1/4}$, some ordinary type has at least $wm/8$ cells of occupancy fraction at least $w/8$. Indeed the three special cells cost at most $3/m$ and all cells below threshold cost at most $w/8$. Use the red and blue guarantees of §1 on that type. The product is at least $(1-200s)/2$ whereas $w^{s/2}\le\exp(-s\log r/8)=o(1)$.
* If $r^{-1/4}\le w<e^{-10000}$, type $F$ alone has at least $wm/4$ cells of occupancy at least $w/4$, since $2f+3/m=o(w)$. We obtain $P(T)\ge(1-2/r)(1-200s)\ge e^{-5000s}\ge w^{s/2}$ eventually.
* If $w\ge e^{-10000}$ and $\delta=1-w\ge1/16$, take the same $F$ cells. Their occupancy exceeds $e^{-10001}$, so §2 gives product at least $(1-2/r)(1-3l^{-1/5})$. The loss is $o(s\delta)$.
* If $0<\delta<1/16$, more than half of all cells are $F$ cells losing at most $4\delta$ each. These give full clique rank and stable rank at least $(1-2/r)(1-12l^{-1/5}\delta)$. For $\delta\ge f/4$ the loss is $o(s\delta)$. For $\delta<f/4$ at least half the cells of each of $X,W$ lose at most $2\delta/f$ each. Use the mixed red group from §1 with these and the good $F$ cells. Stable rank loss is at most $12l^{-1/5}\delta+12l^{-1/5}\delta/(rf)=o(s\delta)$, with no rounding loss since §2 counted whole erased positions.

In the last two cases use $1-(1-\delta)^{s/2}\ge s\delta/2$. For $\delta=0$ use the partitions in §4. In all four cases requested sets have size at least $m_0$, and occupancy exceeds the small threshold in §2.

## 6. Every prior, including infinitesimal changes

Here we prove (5). Use the normalized inner product $\langle x,z\rangle=n^{-1}\sum x_i z_i$. Put $h_i=n\rho_i$, $z=h-1$ and
$$
D=D(\rho\Vert\mu)=\mathbb E_\mu F(z),\qquad
F(x)=(1+x)\log(1+x)-x,\quad F(-1)=1.
$$
Write $P$ here for the completed adjacency matrix divided by $dn$ and $P'$ for the complement adjacency divided by $n-1-dn$. Both are symmetric stochastic. Denote the averaging matrix by $U$. In either sign the maximum open mass on the support dominates the corresponding mean over $\rho$. These means, divided by their respective uniform densities, are
$$
 \langle h,P h\rangle=1+\langle z,Pz\rangle,\qquad
 \langle h,P'h\rangle=1+\langle z,P'z\rangle.
$$
They need only be tested where the prior is positive. We prove $\log(p y_T)\ge -(s/(4\xi))D$.

Generate independent lower uniforms with base probability $(1-\gamma)d$ on **all** unordered distinct pairs, using the existing uniforms where relevant, and dummy uniforms elsewhere. Let $P_0$ be this adjacency divided by $dn$. With probability tending to one
$$
 \|P_0-(1-\gamma)U\|\le C/(d\sqrt n).
$$
Indeed, for a Euclidean unit vector the centered unscaled quadratic form has independent summands of interval lengths $2|x_i x_j|$ with sum of squares at most two. The exponential moment bound for an interval of length $b'$ is $\exp(t'^2 b'^2/8)$ after centering (the tilted variance is at most $b'^2/4$, integrate twice). This gives tail $2\exp(-c C^2 n)$ at $C\sqrt n$. A maximal $1/4$-separated unit net has at most $9^n$ points by packing balls. Approximation on it loses at most half the operator norm. The missing diagonal has negligible norm. This estimate is imposed before any completion and applies after arbitrary coordinate restrictions.

**Large entropy distance.** For $D\ge l^{6/5}$, §5 gives $\log(p y_T)\ge-\log(2ra/p)=-O(l)$, sufficient as $(s/\xi)l^{6/5}\gg l$.

**Intermediate distance.** For $l^{1/5}\le D<l^{6/5}$ discard coordinates with $h_i>e^{l^2}$, writing $h_0$ for the remaining density, zero on discarded coordinates. Their mass is at most $D/(l^2-1)=o(1)$ by $F$. Thus $\langle h_0,P_0 h_0\rangle=1-o(1)$. For the $X,W$ cut the contribution is at most $2(\mathbb E_\mu 1_Xh_0)(\mathbb E_\mu 1_Wh_0)+o(1)\le1/2+o(1)$ by the same norm estimate applied to the two restrictions. All other exclusions together cost at most
$$
 O\left(p e^{2l^2}\left[(3+r+p^{1/3})/m+(Jab+J_c k)/n\right]\right)=o(1)
$$
by counting ordered pairs, allowing all special incidences. Elsewhere the lower edges remain. Nonnegativity gives $\langle h,P h\rangle\ge 1/2-o(1)$. For the complement, the truncated mass squared loses at most $(d+1/n)e^{2l^2}=o(1)$ in unnormalized open density. Thus $p y_T\ge0.4$, sufficient since $(s/\xi)l^{1/5}\to\infty$.

**Small distance.** For $0\le D\le l^{1/5}$ put $z_0=\min(z,L^{1/100})$. Then
$$
 \mathbb E_\mu(z-z_0)=O(D/l),\qquad
 \|z_0\|_2^2\le C L^{1/100}D.
$$
The first follows from $F(x)/x\ge\log x-1$ on the tail, the second from $F(x)\ge x^2/(2(1+x_+))$ by integrating $F''$. Replacing $z$ by $z_0$ in a lower bound for either stochastic quadratic form costs at most $2\mathbb E_\mu(z-z_0)$ since $z_0\ge-1$ and the discarded part is nonnegative.

Delete from $P_0$ all entries incident to special cells, on the $X,W$ cut, and on other colored or within-tile prescribed pairs. The cut deletion has operator norm at most $2f+O(1/(d\sqrt n))$ by restricting $U$ and its error. The remaining deletions have norm at most
$$
 O\left(p\sqrt{(3+r+p^{1/3})/m+(Jab+J_c k)/n}\right)=o(f)
$$
by the Frobenius bound. What remains is entrywise dominated by $P$. The difference on entries incident to specials has norm $O(p/\sqrt m)=o(f)$. The rest is a symmetric nonnegative matrix $R$ with row sums $O(\gamma)$, by the simultaneous lower degree estimates of §3 on ordinary rows and exact final degrees.

Only opposite signs can hurt in $\langle z_0,Rz_0\rangle$. The negative part and the positive part up to one have squared norms $O(D)$ by the lower bound on $F$. Their bilinear cost is $O(\gamma D)$ by the row and column sums. The positive part above one has mean $O(D)$ since $F(x)/x\ge F(1)>0$ for $x\ge1$. Its cost is again $O(\gamma D)$ since the negative part is bounded by one. This separation avoids multiplying $\gamma$ by $L^{1/100}$. The averaging matrix has nonnegative quadratic form. Hence
$$
 \langle z,P z\rangle\ge -C(1/l+\gamma+f L^{1/100})D .
$$
For $P'$ use $\|P'-U\|=O(d+1/n)$ directly from regularity, giving the same estimate. The coefficient is $o(s/\xi)$ and its product with $l^{1/5}$ is $o(1)$. Since the complement density is at least $d$, taking logs with $\log(1-x)\ge-2x$ for $0\le x\le1/2$ proves (5) with no additive loss. In particular at the uniform prior it is an equality.

## 7. Primeness and forbidden graphs

Expose all compulsory contacts first. Their per-row cost is $o(\gamma dn)$ as in §3, and inside a cell it is also $o(\gamma d n_0)$ by the identical incoming tail with $n_0$ replacing $n$. Delete such candidates whenever a gray pair will be tested. For the first label of any pair choose candidates in $W$ for $A$, $X$ for $Q$, and $F$ otherwise. At least $fn/2$ such candidates are gray to that label after omissions. For a prescribed second bit request the opposite first bit, and for a gray second bit request a forced first edge and forced second absence. Each candidate succeeds with probability at least $d/3$ independently for a fixed pair. Thus every pair has at least two ordinary distinguishers, and ordinary pairs have two in $F$, by a union bound.

For two $F$ labels and an exterior label $z$, use the candidate type for $z$ as above. The $F$ labels have only $o(fn)$ excluded positions there. Each of the two patterns distinguishing the $F$ pair in a specified order and taking a specified bit at $z$ has probability at least $d^2/10$. Again sum the failure bounds over $n^3$ triples. A module with two labels must contain the distinguishers, hence two ordinary labels, then two $F$ labels, then it cannot have any exterior $z$. This proves primeness.

For any fixed graph of order $h$, greedily form at least $\lfloor n_0/(2h)\rfloor$ disjoint groups of $h$ labels in a cell with no within-group pair prescribed or compulsory. Each chosen label precludes only $o(n_0)$ others, by the local degree estimates. The independent lower/upper tests realize the graph on each group with probability at least $(d/3)^{\binom h2}$. Failure tends to zero. A diagonal choice for growing finite lists realizes every fixed graph eventually. This is a genuine missing hypothesis of the hypothetical hereditary counterexample sequence. All high-probability properties above hold together by a union bound. None requires random independence after degree completion.

## 8. Separate proof checks for the positive results

* **Sign of the price test.** Substitution gives $\mathscr L=\eta-sD+\xi(p\mathbb E_\rho\theta-1)-\xi\log(py_T)+\mathbb E_\rho\log h_i$. The derivative of the logarithm of the left sum in (8) toward another mixture $\psi$ is $-(\xi cp/s)\mathbb E_{\rho_*}(\psi-\phi)$ at the Gibbs prior. Nonnegativity means $\phi$ attains the largest row expectation, as required. An infimum of row expectations would reverse the implication.
* **Rooted normalization.** In (6) the two optimizing sets at a label may be different, and each set uses its own weight budget. The test vectors on all labels are simultaneous. On a singleton both prices become one. On the full support each label already lies in both kinds of saturated sets by matching. In (7) the probability of inclusion is $\rho_i/a_i$ or $\rho_i/b_i$. Multiplying by the **old** weights produces subprobabilities, so no conditioned owner replaces the old graph.
* **Active loads.** For every nonempty proper part $T$, conditioning costs at most $t\mu(T)\log(1/\mu(T))+\xi(\mu(T)-\pi(T))-\eta\mu(T)$ in the mass-weighted log comparison. Summing **all** parts removes the row correction exactly. Discarding the unassigned part before summation would be wrong. The entropy bound in (12a) follows by first revealing membership in that part. The elementary estimate $H_{\rm bin}(x)\le x\log(1/x)+x\le3\sqrt{x}$ follows from $-(1-x)\log(1-x)\le x$ and $\sup_{0<x\le1}\sqrt{x}\log(1/x)=2/e$.
* **Simultaneous target choice.** In (12c) the unused source measure is renormalized only to apply the packet lemma. The actual charged mass is subtracted from the unnormalized remainder. Total supply consumed in one arm equals $(v_0/2)\mu(W)$, so every final normalized prior costs at most twice its initial density. Every retained target has the same load for every source. This agreement precedes the two-edge count. A product of unaligned marginal totals would fail even on three targets with laws uniform on the three two-element subsets.
* **Negative signs.** The two thin wings yield (14) only within $D$. Requiring $x,z,w$ outside $U$ is essential for all four negative tests. The two positive marker contacts at $y$ use the other direction of (14). The six losses are charged before any conditioning, allowing the two edge indicators to be dropped. A different $Y_0$ can have a completely different rectangle and three different flows. Their inequalities integrate against its given planting law.
* **Polynomial factors.** In (16) the common target has mass at least $1/(20000(\log p)^2)$ and the per-arm factor is $1/(20\log p)$. With $\lambda\le1$ the lower bound is at least a constant times $p^{-2}(\log p)^{-13}$. The six discarded masses are $O(p^{-6})$. The powers in (10) come from the joint marker prior and at most three donor factors. No omitted coordinate is integrated against a bare $\nu_1$. The ordered removal bound uses the previous smallest atom, so it remains valid at unequal atom sizes. A different fixed exposure order is not guaranteed.
* **One thin wing.** At intermediate incomes the bound $\mu(E_a)\le t/(b_H(1-p^{d-H}))$ can be much larger than $1/p$. A distribution selected using $a$ and its assigned neighbor $z$ can concentrate on precisely $E_a$. For example, in a disjoint union of $q$ equal cliques with the uniform prior, assign each label the index of its clique. The matching exceptional class has mass $1/q$ per index and contains every neighbor of the assigned label. This only tests the averaging step. The example is not prime and has large anticomplete modules. Theorem 4 keeps the dependent neighborhood mass and scans the actual sets. It never uses the assignment of one marker per donor as a new diffuse marker law.
* **Scales in Theorem 4.** For $\lambda\le1$ the prefactor $0.4^3/(2e)$ exceeds $0.011$. For $\lambda\le1/2$, $10^{-3}(0.0005)^{5/2}/e>2.05\cdot10^{-12}$. The use of $D_T$ in (18) is justified separately at every substock $T$. Dropping it in (17) gives a weaker implication available already from the comparison with the two inherited ranks.

**Overlapping codes.** In (19) the row cancellation uses $\sum_j w_j\rho_j=\mu$ exactly. The information cost is $\sum_j w_jD(\rho_j\Vert\mu)$, bounded above by $\sum_j w_j\log(h_j/w_j)$ using the pointwise density cap. No assertion is made for unrelated priors tested separately. The extra symbol in (20) costs at most $t\delta\log(1/\delta)$ and the normalization of the other symbols supplies the other binary entropy term. When all labels can always choose every index, $r=1,\delta=0$, a positive stable loss is impossible. A partition into three equal exclusive classes has $r=1/3$ for the uniform code prior, so the estimate allows loss $1-3^{-t}$. This checks the direction of the coverage requirement.

## 9. Finite adversarial enumeration

These checks used exact integer or rational arithmetic. The counts specify the test spaces for reproduction. They test local algebra and signs, not existence of an asymptotic optimizer. This is a separate self-audit, without a second researcher or proof assistant.

| Test | Enumeration and result |
|---|---|
| Rooted vectors (6) | All 1,024 labeled simple graphs on five vertices, both signs, 30 nonempty proper subsets. For raw weights $(1,2,3,5,8)$ divide each weight by the maximum compatible weight through that label on the subset. Every compatible set had sum at most one in 61,440 tests. Denominators varied within a subset in 37,248 tests. |
| Macro colors | With $r=12$, 12 groups, the first three special and the next three half $X$, half $W$, the type counts were $24,24,93$. Before extra proposals there were no conflicting colors. Exhaustive clique search gave red maximum 12 and blue maximum 3. |
| Integrated cuts (12) | Four target weights $1,2,3,4$ in integer units, per-target costs in $0,\ldots,5$, source level $a=1,\ldots,5$. In all 6,480 cases the minimum over 16 cuts charging either 5 or the given cost dominated the sum of weights above integer thresholds $0,\ldots,a-1$. |
| Greedy step (12c) | Two sources of two labels each, three targets with masses $(1,2,1)/7$, target weights $(1/5,1/3,1/6)$ and source weights $(1/3,1/2)$. Use all $64^2$ incidence pairs, source priors $(q,1-q)$ and its reverse for $q=1/4,1/2,3/4$, threshold $1/4$. Choose the first eligible unused target. In 12,288 tests, 20,736 targets were assigned and 16,128 left. Every source balance, edge bound and equal target load held. No entropy hypothesis was imposed in this step test. |
| Signed count (15) | Two labels in $U$, three potential shared targets, both marker traces on the five labels, all 64 bipartite and eight internal target graphs. Give each allowed marker-to-target edge mass $1/5$ and each $U$-to-target edge $1/10$. For each $x$ multiply its number of $U$ neighbors by the two counts of marker-positive target neighbors, then impose all six remaining signs. Over 524,288 cases the raw and surviving totals in units of $1/250$ were 589,824 and 3,072. Exactly 2,880 instances survived. Loss was always bounded by twice the sum of the two target-positive fractions measured in units of $1/5$ plus the sum of the two missed $U$ fractions measured in units of $1/2$. |

Independent scalar evaluation in Wolfram gave $(1+\log64)/64=0.08060754817749\ldots$ for the integrated cut loss, $(1/5)^6/(8e^2)=1.08268\ldots\,10^{-6}$ for the special value at target mass $0.4$ before the factor $v_0^3$, and $57$ for the limiting clique-test coefficient $(9/20)(29/30-4/5-4/100)1000$. The entropy inequality in §8 is proved directly. No solver decision on an asymptotic inequality is needed.
