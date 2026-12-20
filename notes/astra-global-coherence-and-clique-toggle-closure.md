# Local switches, the entropy of physical rectangles and simultaneous stars

**PARTIAL. General Erdős–Hajnal remains OPEN.** No priority or formal verification claim.

* §§1–3 give a rank bound for arbitrary physical tables and a conditional closing theorem. Even for a permutation test, the two classes of a job may change with its partner. Only switches on bounded sets are tested.
* §§4–6 give an unconditional consequence **on the normalized owner**. Almost linearly many private jobs have stable banks supporting stars with any designated center job on the same tuple of jobs. All the centers can have private, mutually compatible records. Sharing a leaf as another center is a different condition.
* §7 removes the power of the palette sizes from a socket bound in the latest Dot-3 update.
* §8 tests that distinction on physical examples and states the open implication.

All logarithms are natural. Use the [normalization and finite-age argument](../proofs/astra-unified-general-eh-proof-attempt.md#1-inputs-and-quantifiers) with a hypothetical minimum-order bad target $H$, $h=|H|$, orienting the host and target together. The graph $Z$ has order $z=p^{\omega(1)}$, maximum closed degree $z/p$, $p\to\infty$, and for either homogeneous rank $R$,
$$
 R(U)\ge R(Z)(|U|/z)^t,\qquad t=o(1),\quad t>0.
$$
Write $A=\alpha(Z)\ge p$. The two maximum closed degree floors have relative lower bound $p^{-1}(|U|/z)^\lambda$, $\lambda=o(1)$. Only the private menu extraction below needs those degree floors. All cells and ranks refer to this graph.

## 1. PROVEN — what it costs to describe homogeneous rectangles

Take disjoint physical banks $B_i$ of size at least $zp^{-D}$, $i$ in a set $I$ of size $s\ge2$. Fix a bit $b$. On each unordered pair use any catalogue of monochromatic $b$ rectangles in $B_i\times B_j$. On an actual $b$-homogeneous transversal $X$, give the pair a common certificate $T_{ij}$ naming a rectangle containing its two labels. This may use shared randomness and depend on the whole tuple. Put $T_i=(T_{ij}:j\ne i)$. Each message occurs at both its ends. There is always the singleton catalogue.

Let $\nu$ be **any** joint law of such transversals, $u_i$ uniform on $B_i$, and
$$
 L=D_{\rm KL}(\nu\Vert\textstyle\prod u_i),\quad
 C=\sum_i H(T_i\mid X_i),\quad
 D_i=D_{\rm KL}(\nu_i\Vert u_i).
$$
Then
$$
 \boxed{\quad s\log(s)/t\ \le\
 \sum_i\log(z/|B_i|)+2L-\sum_i D_i+C.\quad}                 \tag{1}
$$
In particular, $C$ charges the residual uncertainty of the **entire row** after the actual label is known. A bound on the number of rectangles for one pair by itself does not control this sum.

**Proof.** For a realized row message take $U_i(T_i)$ to be the intersection of its named sides in bank $i$. It contains $X_i$. For every realized full transcript, all these intersections are simultaneously homogeneous across banks. Adding genuine stable witnesses if $b=0$, or clique witnesses if $b=1$, gives $\sum_i (|U_i|/z)^t\le1$. The arithmetic-geometric mean inequality gives $\sum_i\log(z/|U_i|)\ge s\log(s)/t$. Take expectations and use $H(X_i\mid T_i)\le E\log |U_i|$. The resulting upper bound is
$$
 \sum_i\log(z/|B_i|)+\sum_i D_i+\sum_i I(X_i;T_i).
$$
For $Y_i=(X_i,T_i)$ write $\mathrm{TC}(Y)=\sum H(Y_i)-H(Y)$, using total correlation. By the chain rule
$$
 {\rm TC}(Y)={\rm TC}(X)+C-H(T\mid X)\le L-\sum D_i+C .
$$
Projecting each coordinate cannot increase total correlation, by the relative entropy formula. Order all unordered pairs. Expand each $H(T_i)$ in that order. Conditioning also on preceding nonincident pairs can only decrease each term, so $\sum H(T_i)\ge2H(T)$. Consequently $\tfrac12\sum H(T_i)\le{\rm TC}((T_i)_i)\le{\rm TC}(Y)$. Subtract $C$ to bound $\sum I(X_i;T_i)$ and obtain (1). No product law of satisfying assignments has been assumed.

**Approximate version.** If the wrong graph in each named rectangle has a vertex cover costing at most $\kappa$ times the size of the **final intersection** at each end, simultaneously for each realized transcript, delete the covers in that transcript. For $(s-1)\kappa\le1/2$ the same argument adds at most $s\log 2$ to the right of (1). A bound relative only to the initial banks would not justify this step.

**Consequence.** Condition independent uniform draws on being homogeneous of bit $b$, of probability $P>0$. Then $L=\log(1/P)$. Assume $C\le B s\log p$ with fixed $B$. We get
$$
 P\le \exp\left[-\frac{s}{2}\left(\frac{\log s}{t}-(D+B)\log p\right)\right].       \tag{2}
$$
For $s=\lfloor p^\beta\rfloor$, fixed $\beta>0$, this beats even the union bound over all $s$-subsets of at most $p^D$ jobs and both bits. For a finite check, when $2\binom{k}{s}$ times the right side is below one, the corresponding homogeneous sets can all be avoided. The physical gain in the reverse direction, if $P$ is large and $C$ small, is a rank ratio at least
$$
 s\exp\left[-t\left(D\log p+(2\log(1/P)+C)/s\right)\right]
$$
for some transcript, by the same averaging argument without imposing the rank cap.

## 2. PROVEN — partner-dependent coordinates

Suppose, only between different banks, the actual bit is
$$
 g_{ij}\oplus f_{ij}(x)\oplus f_{ji}(y),                     \tag{3}
$$
where $f_{ij}:B_i\to\{0,1\}$ can depend arbitrarily on $j$. For either homogeneous bit the pair of endpoint colors is determined by **either** endpoint and that bit. Use their two color classes as the rectangle. Thus $C=0$ in (1), even if each bank has exponentially many different complete rows. This works also for arbitrary, pair-dependent finite partitions when for the tested sign each allowed pair of classes belongs to a partial matching of classes.

The precise test for (3) on a pair is zero parity on every $2$ by $2$ submatrix. Fix one reference label on either side. The parity equation expresses each bit as the sum modulo two of its reference row, reference column and corner. This proves sufficiency as well as necessity. No equation around triangles is required for (3). For **global** nonconstant binary coordinates, the nonconstant $f_{ij}$ at a job must all agree up to complementation. This follows by comparing two rows against a fixed opposite label, and conversely their constants can be absorbed in $g$. For a clique toggle with a unique minority entry in each nonconstant binary table, the minority position at a given end must be the same against all its partners after fixed relabelling. An edge-by-edge renaming cannot repair two different positions at one end.

A separate parity issue arises when the actual allowed maps are bijections between job alphabets. With reverse maps inverse, simultaneous choices on a connected constraint graph exist exactly when every fundamental closed walk based at one root fixes a **common** root symbol. Indeed propagate along a spanning tree and test each remaining edge. For binary translations this says each fundamental cycle sum vanishes. For general permutations the fixed symbols for different walks need not agree. There is no such transport rule for arbitrary relations.

## 3. CONDITIONAL — bounded local operations suffice

Here is a quantitative criterion for **arbitrary** physical interfaces. Let $p^\gamma\le k\le p^D$ jobs have the widths above. Independently sample one uniform label per job, obtaining the actual baseline graph $G_0$. Fix a nonconstant symmetric binary two-option kernel $M$ with $M(0,0)=0$ and choose $a$ with $M(a,0)\ne M(a,1)$. The cases $M(x,y)=x\oplus y$ and $xy$ are included. Fix one pivot job $r$. For each $h$-set containing $r$ test whether for every option vector $w$ on that set there exists an actual transversal there with graph
$$
             G_0(ij)\oplus M(w_i,w_j).                     \tag{4}
$$
The new labels need not be the same for different tests. Only one vector on a single $h$-set is ever used to recover the target.

Suppose the mean failure probability over such sets and baseline draws is $\le p^{-\xi}$, with fixed $\xi>0$. Take $0<\theta<\min(\gamma,\xi/(h-1))$ and sample $n=\lfloor p^\theta\rfloor$ jobs including $r$. The expected number of failed tests is $\le\binom{n-1}{h-1}p^{-\xi}=o(1)$. With high probability the pivot has a shore of at least $(n-1)/2$ other jobs with common baseline bit $c$ and all tests work. Pick any role $v$ of $H$, set $w_v=a$ and solve $M(a,w_j)=c\oplus H(v,j)$ for each other role. On the other roles put
$$
                 F_c(i,j)=H(i,j)\oplus M(w_i,w_j).
$$
If the shore contains $F_c$ induced, (4) gives the actual induced $H$ including the pivot job. Hence under exclusion it avoids $F_c$. Both possible $F_c$ have order $h-1$, so by minimum **order** a common EH exponent $c_*>0$ applies. This makes some $s=\lfloor p^{\theta c_*/2}\rfloor$ baseline jobs homogeneous.

It follows that the local test and the budget $C\le B s\log p$ for each positive-probability homogeneous $s$-set, both bits, are incompatible with normalized failure, by (2). In fact if the local test passes as above and $H$ is absent, some fixed $s$-set and bit have $P\ge 1/(4\binom{k}{s})$. **Every** certificate scheme on that event then has
$$
 C/s\ \ge\ (\log s)/t-D\log p-2\log(4\binom{k}{s})/s
                 =\omega(\log p).                          \tag{5}
$$
This is a necessary cost on the actual conditioned labels, without assuming any near-factorial regime. Conversely on (3) the average failure probability must exceed $p^{-\xi}$ eventually for every fixed $\xi>0$, for each fixed pivot. These statements give no constant lower bound.

For (3) one sufficient bounded test is that each row label on the tested jobs can be replaced by a label complementing its bits against just the other $h-1$ jobs. Sum the indicators of such replacements modulo two across the two ends of each pair to verify (4) for the Seidel kernel. A separate sufficient test for reaching $H$ directly is one job shattering a polynomial set of other job coordinates in its $f$-words. By (2) a transversal on that set contains $H-v$ by minimum order. Fix those actual labels. The shattered row can compensate their fixed return bits and impose all desired pivot adjacencies. Thus the shattering dimension in (3) is at most $p^{o(1)}$ under exclusion.

**Strict local/global distinction.** Give each job all even-weight words on an odd number $m>h$ of coordinates as its possible labels. Assign its partners onto the coordinates surjectively, and use (3) with the assigned coordinate at either end. Every restriction to $h-1$ partners admits a complementary restriction by correcting parity at an unused coordinate. No label admits a global complement, because complementation on all $m$ coordinates changes parity. This example separates the two tests on the given stock. It need not exclude $H$. In the shifted-bit obstruction of Dot-2 §9 the two imposed role banks can prevent a joint choice, but inside the single unshifted role the two bit classes already permit switches if wide. Random additions to that example need no longer satisfy (3).

## 4. PROVEN — private jobs with controlled average interactions

Here and below fix any integer $q\ge3$, in particular $q=h$. Put $\epsilon=\sqrt{t+\lambda+1/\log p}$ and $M=p^\epsilon$. Thus $M\to\infty$ and any fixed power of $M$ is $p^{o(1)}$. Constants in powers of $M$ below may depend on $q$.

On the same $Z$ there are $k=\Theta(p)$ private edge jobs with the three positive words of Dot-3. One common word, either 10 or 11, gives banks $B_i$ of sizes $\ge z/(10pM)$ such that
$$
 \sum_{i<j} d(B_i,B_j)=O(k^2 M^2/p),                       \tag{6}
$$
where $d$ is actual edge density. The private word is to the ordered root edge of that job. Every guest is anticomplete to every foreign root. No rank-minimizing restriction is made.

**Proof.** Peeling by maximum closed degree gives $e(Z)\ge z^2/((2+\lambda)p)-z$. A uniform ordered edge has each marginal bounded by $K/z$ for an absolute $K$. With probability $1-O(1/M)$ each endpoint has degree at least $z/(pM)$. At such an endpoint $x$, fewer than a $1/M$ fraction of neighbors can lack $z/(p^2 M^4)$ common neighbors with $x$. Otherwise that rejected subset inside $N(x)$ has order at least $z/(pM^2)$ and internal maximum closed degree at most $1+z/(p^2 M^4)$, contradicting the degree floor since $\lambda=o(\epsilon)$. The opposite degree floor there gives the same conclusion for $|N(x)\setminus N[y]|$ small. Apply both directions. The three banks are thus large, and 10 together with 11 partitions $N(x)\setminus\{y\}$, so the larger has size at least $z/(3pM)$.

Draw $\lfloor c_0p\rfloor$ independent records for small fixed $c_0>0$. As in Dot-3, discard bad edges, one job per collision or adjacency of foreign roots, and jobs losing over half of any bank to foreign closed neighborhoods. The expected number discarded is $O(c_0^2p+c_0p/M)$ by the endpoint marginals, conditioning on the bank being tested. For the extra density assertion, before these discards a uniform point in the larger bank of a good draw, with zero mass on a bad draw, has point mass $\le 3pM\,\Pr(x\in N(u))/z\le 3KM/z$ at $u$. Independent draws have expected cross density, counting bad draws as zero, $O(M^2/p)$. Markov on both costs gives a realization retaining a positive fraction with the asserted total bound. Trim against all original foreign roots and retain the more frequent larger-bank word. Trimming multiplies each surviving density by at most four. The private words make the banks disjoint.

A direct consequence of (1) on these very banks is worth recording. For $s=\lfloor p^\beta\rfloor$, $0<\beta<1/2$, a random $s$-subset of jobs has expected sum of cross densities $O(s^2M^2/p)=o(1)$. For a $1-o(1)$ fraction of the subsets, independent uniform labels are stable with probability $1-o(1)$. On **each** such subset, every exact zero-rectangle scheme has
$$
 C/s\ge (\log s)/t-\log(10pM)-o(1).
$$
Hence a cheap row description on the raw private banks is actually ruled out. A closing argument using §3 must select different or refined banks, or exploit the large conditional cost.

## 5. PROVEN — many stars on the same job tuple, with injection at every spoke

For each $B_i$ greedily pack disjoint stable sets of size
$$
 n=\left\lfloor A(1/(20pM))^t\right\rfloor
$$
until half the bank is covered. This is possible by the inherited rank. In particular $n=A M^{-o(1)}$. Independently choose one packed set $J_i$ per job uniformly, so each physical label has inclusion probability at most $2n/|B_i|$. By (6), with probability at least $1/2$,
$$
                 \sum_{i<j} d(J_i,J_j)\le O(k^2 M^2/p).    \tag{7}
$$
Fix any such draw. Call it a stable choice of banks, with no assertion that their union is stable.

**Statement.** For at least $k^q M^{-O_q(1)}$ ordered tuples of distinct jobs, every job in the tuple has a family of at least $n M^{-O_q(1)}$ stars centered there. A star uses one real label in each $J_i$ of the tuple, with all center-to-leaf edges present. For each family all its stars are vertex-disjoint. The same tuple and stable banks work for all centers. Leaf-to-leaf signs within a star are as yet unrestricted. Every cross density of these $J_i$ is at most $M^{O_q(1)}/p$.

**Proof by counting histories.** Put $a_0=b_0=0$ and for $\ell<q$ define
$$
 a_{\ell+1}=2a_\ell+4,\qquad d_\ell=3a_\ell+6,\qquad
 b_{\ell+1}=b_\ell+d_\ell.
$$
At depth $\ell$ retain $r\ge k M^{-b_\ell}$ unused jobs with current subsets $U_i\subseteq J_i$ of size at least $n M^{-a_\ell}$. Every current label has an assigned neighbor in each previously selected job, via an injection for each ordered pair. These injections are fixed given the prefix. Initially use all the $J_i$.

On the current jobs join $i,j$ if an actual matching of size at least $n M^{-2a_\ell-3}$ exists between their current subsets, and fix one such matching per joined pair. This index graph has independence number less than $m=\lceil M^{a_\ell+1}\rceil$. Otherwise take $m$ independent jobs. In each pair delete endpoints of a maximal matching. The loss per job is at most $(m-1)n M^{-2a_\ell-3}$, leaving mutually anticomplete stable sets of total size at least
$$
 m n M^{-a_\ell}(1-M^{-2})\ge M n(1-M^{-2})> A.
$$
This uses the actual ambient stable cap and the stability **within** the $J_i$.

Since $r/m\to\infty$, Turán gives at least $r^2/(4m)$ joined pairs. Counting incidences of their fixed matchings, the sum over labels $(i,x)$ of the number of partner jobs to which $x$ is matched is at least $r^2 n M^{-3a_\ell-5}$ eventually. There are at most $rn$ labels, each counted at most $r$ times. Thus at least $rn M^{-d_\ell}$ choices $(i,x)$ have at least $r M^{-d_\ell}$ partner jobs. Select any such choice as the next center. Keep its partner jobs, restricting each to **all** its endpoints of the matching to $i$, not just the mate of $x$. This gives the next size bound and an injection back into $J_i$. Earlier injections restrict unchanged. Store the mates of $x$ toward each retained job as its own outward spokes.

Set $E=1+\sum_{\ell<q}(b_\ell+d_\ell)$. Fix all choices other than the branching centers deterministically given the prefix. There are at least $(kn)^q M^{1-E}$ complete histories. At least $k^q M^{-E}$ ordered job tuples have at least $n^q M^{-E}$ histories each, by the upper bound $n^q$ per tuple. For such a tuple and each specified center position, some prefix before it permits at least $n M^{-E}$ different center labels extending to the full tuple, by counting prefixes and suffixes. Use this prefix for that position. The identities of earlier and later jobs are fixed. To earlier jobs use the prefix injections, to later jobs the fixed matchings at this node. Within this family the assignments at every job are injective, including the centers. Different center positions can use different prefixes. No leaf has been identified with the center of another record.

Finally (7) discards at most $O_q(k^q M^{-E-3})$ tuples having any cross density above $M^{E+5}/p$. This proves the statement. In particular high-degree contact alone has been upgraded to simultaneous families with actual injective maps on one tuple.

## 6. PROVEN — physical width and simultaneous selection

Refine each family by the actual graph on its leaves, retaining the most frequent type, losing a factor at most $2^{\binom{q-1}{2}}$. Thus every remaining record for a center gives the same full labelled graph $L_i$ on the $q$ jobs with universal vertex $i$. Use independent draws from the retained families. Between two separate records, collisions have probability at most $O_q(M^E/n)$ and unwanted positive pairs have probability at most $O_q(M^{3E+5}/p)$ by injectivity, the retained densities and within-job stability. No assumption of independence within one record occurs here.

Draw $2N$ records per center where $N=\lfloor p/M^{3E+10}\rfloor$. There are $O_q(N^2)$ record pairs, with expected total conflicts $o(N)$ since $n\ge p/M$ eventually. Delete one record from each conflict, leaving at least $N$ per center on some outcome. Thus on the **same** tuple there are $p^{1-o(1)}$ copies per center, all records disjoint and mutually anticomplete, and all their actual private edge tags still in place. The full stock also allows independent choice of arbitrary subsets of spokes by omitting the other labels of that record. Within each job all labels of all records are stable. In particular two records of one center give simultaneous permutation tables against every leaf job on their two respective labels. Different leaf pairs can have zero tables. Nothing makes those labels into wide cells.

**Returning to wide physical projections.** This is stronger than the cardinality of a single extracted stock. Average the count of good tuples over the independent packed-set draw in §5, counting only outcomes satisfying (7). For $k^q M^{-O_q(1)}$ tuples the probability of being good is $M^{-O_q(1)}$ or more. Fix any such tuple. Choose deterministically the families and their retained types on good draws. Condition also on the most frequent vector of the $q$ types, a constant loss. Given this draw select one record per center independently and condition on no inter-record conflict, of probability $1-o(1)$ uniformly. The resulting **joint** law has every site in job $j$ of atom at most
$$
             M^{O_q(1)} / |B_j| .
$$
Indeed membership of a fixed label in $J_j$ had probability at most $2n/|B_j|$, and its conditional selection in one record is at most $O_q(M^E/n)$. The conditioning costs only the stated factors. Each site therefore has an actual projection of size at least $zp^{-1-o(1)}$. This is a joint law with wide one-site projections, not a Cartesian product of such projections. It supplies full simultaneous sign information across distinct records conditional on the draw. It gives no independent recombination of different draws.

**Connection with the root array.** The inputs used here come from the same unaltered $Z$ as the array. For fixed $q$ the stock with its root edges and one record per center is a bounded physical induced type. If the finite horizon is chosen in advance to cover the pivot histories for every type on at most $2q+q^2$ vertices, one can pass to a subsequence and apply the exact product and array theorems to this type. This gives a new packet with all its declared bits, including the tags. It need not preserve the old named pins. On the original labels the preceding joint law is the stronger assertion about preserving those pins. Neither operation merges two positions of the type.

## 7. PROVEN — compressing the socket cover after the new handoff

The [new Dot-3 estimate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/0cfc73480bde83b67d9fd50199f2ee1e9abd9590/notes/dot3-palette-cover-quantitative-handoff-round34.md) pays a power of the product of palette sizes for singleton traces. That factor can be removed entirely. This part is independent of the star selection and applies on the original owner.

Use the [round 34 §5 socket hypotheses](https://github.com/redlydi/Erdos-Hajnal-Research/blob/0cfc73480bde83b67d9fd50199f2ee1e9abd9590/notes/dot3-sparse-theta-and-pivotal-permutation-fans-round34.md). Explicitly fix roles $a,b$ with desired bit $\sigma$, pin the roles having equal bits to them as a true core, and take disjoint palettes $P_1,\ldots,P_d$ for the distinguishing roles, $d>0$. All interpalette bits and bits to the core are exact. The disjoint candidate set $C_0$ has the required shared core bits. Every pin in these palettes has at most $\delta z$ neighbors in $C_0$. Write $B$ for the labels of $C_0$ touching every palette. If a pair in $B$ with mutual bit $\sigma$ has incomparable traces in each palette, take the required directional difference in each. The induced target follows. This proves under exclusion that every such pair has comparable traces somewhere.

For any thinning of the palettes consider the layer of candidates with exactly one surviving neighbor in each. Inside each palette **group pins by the physical mass they carry on this layer**. The weight of a pin is its number of these candidates divided by $z$, at most $\delta$. The sum per palette is at most 1, since each candidate gives exactly one pin. For any $\delta\le u\le1$, group consecutive pins arbitrarily, closing a group as soon as its mass reaches $u$. There are at most $1+1/u$ groups per palette, each of mass at most $2u$. Discard empty groups.

Partition the layer by its vector of **group names**. Distinct groups certify different actual singleton pins. Thus cells whose vectors differ in every coordinate are mutually homogeneous of bit $1-\sigma$. There is no need to identify the actual pin inside a group. With $\beta=u^{d+1}$, the cells thinner than $\beta z$ have total width at most $2^d u$. A maximal matching of the remaining vectors has size at most $\beta^{-t}$ by adding physical witnesses of the opposite rank. Its at most $d\beta^{-t}$ group names cover all remaining vectors, each name carrying mass at most $2u$. Hence the singleton layer has relative size at most
$$
                  2^d u+2d\,u^{1-(d+1)t}.                 \tag{8}
$$
This holds for arbitrarily large palettes. It uses no rank of the abstract signature graph.

Take $u=\delta$ if $\delta>0$ (the zero case is empty). Separate the original nonzero trace sizes into dyadic bins. In the bin $2^\ell\le r<2^{\ell+1}$ retain each pin independently with probability $2^{-\ell-1}$. The probability of exactly one surviving pin is $r2^{-\ell-1}(1-2^{-\ell-1})^{r-1}\ge 1/8$. Use independent choices across the fixed $d$ palettes for each vector of bins and apply (8) to the entire resulting singleton layer. By expectation and addition,
$$
 \boxed{\quad |B|/z\le
  8^d\prod_{i=1}^d(1+\lfloor\log_2 |P_i|\rfloor)
  \left(2^d\delta+2d\,\delta^{1-(d+1)t}\right).\quad}       \tag{9}
$$
Only nonempty palettes matter. The bound can be capped at one. With $\delta\le1/p$ and $\log(2+\max_i |P_i|)=p^{o(1)}$, this gives $p^{-1+o(1)}$ regardless of $t\log_p |P_i|$. More generally a product of bin counts at most $p^{1-\epsilon_0}$ for fixed $\epsilon_0>0$ gives a power saving. No such restriction on $\log A$ follows just from $A=z^{o(1)}$.

This applies to arbitrary $H$. For example, with $d=2$ and the prism palettes of that handoff, the same Turán overlap argument now rules out a polynomial exact quotient in the range $\log(2+A)\le p^{1/2-\epsilon_0}$ without its previous $A^{2t}$ cost. Indeed take maximum stable palettes in each pure cell of width at least $p^{-D}$, of sizes at least $Ap^{-Dt}$. Each palette touches at least a $p^{-o(1)}$ fraction of the owner by adding the stable palette to a stable witness outside its closed neighborhood. Each complete pair has overlap at most $p^{-2\epsilon_0+o(1)}$ by (9), plus $O(A/z)$ for the palette labels themselves. For the graph $J$ of complete pairs, $\alpha(J)\le p^{Dt}$ by physical stable addition. If $T$ records the palettes seen by a uniform label, then
$$
 2E e(J[T])\ge (E|T|)^2/\alpha(J)-E|T|
$$
by Turán and Jensen. This contradicts the overlap bound on $k\ge p^\gamma$ jobs. The general target still needs actual compatible core and palette data. Stars alone do not ensure the interpalette bits.

## 8. Audit, obstruction and first missing implication

For fixed $q$ take stable jobs indexed by $i$, each with labels in a cyclic set of order $m>2^{\binom q2}$. Assign distinct powers of two starting at one to the unordered job pairs. For $i<j$ join $x$ only to $x+d_{ij}$ modulo $m$, with that pair's power $d_{ij}$. Every pair has a perfect matching. Every label is a simultaneous center to all other jobs, with injective assignments, and matching laws have identical uniform unary marginals. A simple cycle of distinct jobs would require a signed sum of distinct powers of two to vanish modulo $m$, impossible by the largest term and total sum. Thus there is no transversal cycle. Distinct star records can also be chosen mutually anticomplete in linear number for fixed $q$, since the maximum degree is $q-1$ and each family is disjoint. A direct enumeration at $q=5,m=521$ had 2,605 labels, all degrees four, zero triangles. This is a finite test of the inference, not a normalized counterexample. In particular its stable rank is large. It explains why identifying the leaf of the first star with the second center is an additional constraint even with uniform marginals.

**Checks against concurrent work.** [Dot-1's physical flows](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b6ae0a85da855daeaeffc3c757e242e9bcf39201/notes/dot1-physical-switch-paths-flow-and-option-kernels.md) require the same actual positive/core data. The local switches above pay for the baseline by (1), without assuming near equality of puncture informations. The [new asymmetric tests](https://github.com/redlydi/Erdos-Hajnal-Research/blob/4234fba5f9056105595a2784bbc0f22d2c599c80/notes/dot1-fixed-terminal-strip-rigidity-and-physical-table-lift.md) can be used when the follower correction is symmetric with an extreme distinguishing pivot. In §3 one can fix that extreme pivot and use its correction row instead of the row of $M$, with a symmetric follower correction after subtracting its baseline. No order-dependent smaller graph is used here. [Dot-2's latest §9](https://github.com/redlydi/Erdos-Hajnal-Research/blob/87d88537be92886ac78a4709169624d30371e7fd/notes/dot2-joint-minimum-and-real-conditional-gates.md) allows thin alternative labels and exceptional index pairs. Here (4) even permits the labels realizing a change to depend on the entire tested subset. We used the original hard owner and did not import clone-minimum statements from a different optimization. Dot-2's private motifs can be made on exact banks, but adding a private supplier changes neither the cycle equation nor the lack of a shared center. None of the auxiliary results on strips, clone edits or external papers is an unproved dependency of (1)–(9).

**OPEN.** One sufficient missing lemma for §3 is that some $k\ge p^\gamma$ disjoint banks of width at least $p^{-D}$ admit a pivot and kernel with failure in (4) at most $p^{-\xi}$, and for $s$ as in §3 every homogeneous event of probability at least $1/(4\binom{k}{s})$ admits row certificates with $C/s=O_H(\log p)$. All constants must be fixed along the sequence. It suffices to test only the vectors prescribed by the two transformed targets when their baseline embeddings occur. The averaged switch condition and the certificate bound must apply to the **same banks**. On (3) the certificate part is automatic. On the unrefined sparse private jobs the cheap certificate assertion fails at the small scales of §4. For (9) the separate missing input is one actual compatible socket frame with multi-touch mass exceeding its right hand side. No deduction of either input or of a universal exponent $\delta(H)$ has been obtained.
