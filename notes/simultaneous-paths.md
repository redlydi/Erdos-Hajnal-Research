# Simultaneous induced matchings at a sparse scale

## Scope

**PROVEN.** A local stability ratio forces a quantitative system of private neighbours and induced paths, with a growing number of branch vertices and growing parallel multiplicity. For fixed branch count the guaranteed exponent in the inverse sparsity can be taken arbitrarily close to one. For fixed branch count the necessary loss from exponent one is of order s as the inheritance exponent s tends to zero, even under product inheritance. There is also a sharp two-bank transfer via induced matchings and fractional root tests.

**OPEN.** This does not resolve general Erdős–Hajnal (EH), or the single forbidden six-cycle. The fixed-multiplicity exclusion pair for 2-subdivisions is already covered by Nguyen–Scott–Seymour, [Induced subgraph density III, §§3,8](https://web.math.princeton.edu/~pds/papers/density3/paper.pdf), including their broader Swiss Army theorem. The results here concern quantitative simultaneous realizations under explicitly stated local hypotheses. No priority claim is made.

All graphs are finite, simple and nonempty. Put $Y(G)=(1+\Delta(G))/|G|$. Write $T(F,L)$ for the graph with independent branch vertices indexed by $V(F)$, and L internally vertex-disjoint paths of length three for every edge of F. All internal vertices are different and the displayed paths supply **all** edges. Thus this is a 2-subdivision of a multigraph.

## 1. Main statements

**Theorem A.** Given an integer $h\ge2$ and $0<\epsilon<1$, put
$$
 a=\epsilon/12,\qquad s=a/(8h).
$$
For all sufficiently small $y=Y(G)>0$ (depending only on $h,\epsilon$), suppose
$$
 \alpha(G[U])\ge (|U|/|G|)^s\alpha(G)
 \quad\text{for all nonempty }U\subseteq V(G).
 \tag{1}
$$
Then G contains an induced $T(K_h,\lfloor y^{-1+\epsilon}\rfloor)$. In fact it contains an induced $T(F,\lfloor y^{-1+\epsilon}\rfloor)$ with $k\ge y^{-a}$ branch vertices and $\alpha(F)\le k^{1/(2h)}$. The K-subdivision follows by restricting this **same** system to a clique of F.

**Theorem B (finite version).** Let Z have order m and $x=Y(Z)$. Assume that at least $m/2$ vertices have ordinary degree at least $xm/8$. Write $A=\alpha(Z)$ and
$$
 t=\min_{|U|\ge xm/32}\alpha(Z[U]),\qquad R=A/t .
$$
For every integer $k\ge 8R$ with $2^{26}k^6x\le1$ there is an induced $T(F,L)$ with
$$
 |F|=k,\quad \alpha(F)\le 2R,\quad
 L=\left\lfloor\frac{1}{2^{26}k^6x}\right\rfloor .
 \tag{2}
$$
A uniformly random ordered k-tuple from the high-degree set works as the branch tuple with probability at least $1/2$. Repeated coordinates count as failures. No global freeness or regularity assumption occurs in B.

### Proof of B

**Private banks.** Independently draw $v_1,\dots,v_k$ from the indicated high-degree set, uniformly with replacement. For every fixed vertex u, the probability of membership in $N(v_i)$ is at most $2x$. A fixed pair of draws is equal or adjacent with probability at most $2x$, by the closed-degree bound. Expected total intersection size over unordered pairs of open neighbourhoods is at most $2k^2 x^2m$. Let C sum over $i<j$ the number of ordered adjacent pairs in $N(v_i)\times N(v_j)$. Its expectation is at most $2k^2x^3m^2$, by independence and the bound $xm^2$ on ordered edges. By the union bound and Markov, except with probability at most
$$
 k^2x+32k^2x+1/8 < 1/2
$$
the roots are distinct and stable, the total intersection size is at most $xm/16$, and $C\le16k^2x^3m^2$. Delete from each neighbourhood every vertex in another neighbourhood. The resulting disjoint banks $B_i$ have size at least $xm/16$, miss all roots and see just their own root among them.

**One common sample per bank.** Pack disjoint stable t-sets in each bank until at least half the bank has been covered. While below half, the remainder has size at least $xm/32$, so a further set exists. Choose one packed set $I_i$ uniformly per bank, independently. Every vertex has inclusion probability at most $2t/|B_i|\le32t/(xm)$. There is an outcome with at most
$$
 E_0=2^{14}k^2 x t^2
$$
edges in the union, by multiplying C by the square of the probability bound. Fix this single outcome for all subsequent pairs. No assertion of uniform pair density is involved.

**Support graph.** Join i to j in F exactly when the cross graph on $I_i,I_j$ has a matching of size at least $t/k$. If F has an independent set of size $l=\lfloor 2R\rfloor+1$, delete the endpoints of a maximal matching for every pair in that set. Every cross edge is hit. The remaining stable set has size at least
$$
 lt-l(l-1)t/k\ \ge\ 3lt/4\ > A
$$
since $l-1\le 2R\le k/4$. This proves the claimed bound on $\alpha(F)$.

**Simultaneous selection.** Delete sample vertices of degree greater than $D=2^{17}k^3xt$ within the sample. At most $2E_0/D=t/(4k)$ are lost overall. Every support edge retains a matching of size at least $3t/(4k)$. Fix one such matching per edge. Greedy independent-set selection gives $A\ge1/x$, so $kxt\ge1$ and $D\ge1$. Each previously chosen edge blocks at most $2(D+1)\le4D$ candidates of any fixed matching, by the two closed neighbourhoods of its endpoints and disjointness inside that matching. Request L edges from each matching, in any order, with fewer than $k^2L$ requests altogether. The total blocked per request is at most
$$
 4D k^2L\le t/(128k)<3t/(4k).
$$
This gives an induced matching on the full set of selected endpoints. The private bank incidences give precisely the two outer edges of each path, with no chords. Extra support edges may be omitted by deleting their internal vertices. This proves B.

### From B to A

Put $n=|G|$. Choose nonempty Z induced in G minimizing $Y(Z)/(|Z|/n)$, write $m=|Z|$, $x=Y(Z)$. Then $x\le y(m/n)\le y$ and $m/n\ge x$. Every subset of Z of size at least $m/2$ has maximum closed degree at least $xm/4$, by minimality. At least half the vertices therefore have closed degree at least $xm/4$. For rounding, (1) on a singleton gives $\alpha(G)\le n^s$. Since $1/m\le x\le ym/n$, we have $m\ge\sqrt{n/y}$. Greedy now gives $xm\ge m/\alpha(Z)\ge\sqrt{n/y}/n^s\ge 8$ for small y. The high closed degrees give ordinary degrees at least $xm/8$.

For any $|U|\ge xm/32$ inside Z, (1) gives $\alpha(U)\ge (x^2/32)^s\alpha(Z)$. Consequently $R\le32^s x^{-2s}$. Take $k=\lceil x^{-a}\rceil$. For small x,
$$
 8R\le k,\qquad 2R\le k^{1/(2h)},\qquad
 2^{26}k^6x\le2^{32}x^{1-6a}\le1 .
$$
Moreover $1/(2^{26}k^6x)\ge2^{-32}x^{-1+\epsilon/2}\ge y^{-1+\epsilon}$ once $y^{\epsilon/2}\le2^{-32}$. Finally $R_{\rm Ramsey}(h,\lfloor k^{1/(2h)}\rfloor+1)\le\binom{h+\lfloor k^{1/(2h)}\rfloor-1}{h-1}<k$ for sufficiently large k. This finishes the proof.


## 2. Application to arbitrary forbidden H

**PROVEN.** Fix H. Suppose there is a sequence of H-free graphs of orders $n\to\infty$ with $P=\alpha\omega=n^{o(1)}$. There are induced subgraphs Z, of orders $z\ge n^{1-o(1)}$, with an orientation J (Z or its complement) satisfying $y=Y(J)\to0$ and $1/y=z^{o(1)}$. For each fixed $h,\epsilon$ as in A, eventually J contains the simultaneous systems of A. If the orientation is the complement the excluded graph there is $\overline H$.

Indeed set $p=\log_n P$, $c=\sqrt p$, $\eta=\sqrt c$ for sufficiently large n. Minimize
$$
 P(U)|U|^{-c} \min(Y(U),Y(\overline U))^\eta
$$
over nonempty induced U, and choose J as the minimizing orientation at Z. This is the two-sign tilt of [the polynomial branch, round 7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/57fcfe5401f9438b00156af9d4fa0c3a87ec4b8a/notes/dot2-c6-polynomial-round-07.md). Greedy gives $P(Z)\ge1/y$. Comparing with the whole graph gives $z^{-c}\le n^{p-c}$, so $z\ge n^{1-p/c}$. Also $1/y\le P(Z)\le n^p$. Restriction to U inside Z gives $\min(Y(U),Y(\overline U))\le yz/|U|$, so $P(U)/P(Z)\ge (|U|/z)^{c+\eta}$. Each individual ratio has the same lower bound by monotonicity of the other factor. To see $y\to0$, fix $0<b<1$. Rödl's lemma (8.6 in the paper linked above) gives an induced set of order at least $\delta(H,b)z$ with normalized maximum closed degree at most $b/2$ in some orientation for large z, using tolerance $b/4$. If $y>b$ the potential ratio is at most $\delta^{-c}2^{-\eta}<1$ eventually. Now apply A since $c+\eta\to0$. All limits here are along the assumed sequence. Failure of EH for fixed H would give such a sequence, since bounded orders at least two have a positive minimum product exponent.

The conclusion includes growing branch order and growing multiplicity, but both can remain subpolynomial in z. It does not imply a polynomial homogeneous set. For fixed h one can even take a diagonal sequence $\epsilon\to0$ by waiting for the finitely many thresholds at each stage. This supplies no rate for y as a function of n.

### Theorem C. PROVEN — a counterexample to taking the exponent to one at fixed s

**REFUTED.** The conclusion of A does not hold for every positive $\epsilon$ at fixed s. For each fixed $0<s<1/2$ there are graphs with the stronger inheritance $P(U)/P(G)\ge(|U|/|G|)^s$ on all nonempty induced subsets (hence (1)), with $y=Y(G)\to0$ and
$$
 \max_v\alpha(G[N(v)])=o(y^{-1+s/16}).
$$
In particular even $T(K_2,\lfloor y^{-1+s/16}\rfloor)$ is absent: the L internal neighbours of one root must be stable. Together with A this pins down the **order of the deficit** in the power for fixed h as s tends to zero. A permits $1-96hs$ for $s<1/(96h)$, whereas $1-s/16$ is already too high. This is a statement under (1), without a forbidden-pattern restriction.

**Parameters.** Use an integer scale M tending to infinity. All constants in this construction may depend on s. Set
$$
 b=s/8,\quad d=bs/16,\quad D=\lceil 2/s\rceil,\quad
 C=\lceil(D+2)/d\rceil,\quad u=d/(2C).
$$
Choose a fixed integer $q>C$ with $qu>2(D+5)+2$. Put $N=M^{D+5}$, $B=\lceil M^u\rceil$, $p=M^{-1+b}$. Each of N vertices independently receives q independent uniform pairs in $[M]\times[B]$, called group and label per coordinate. Also draw an independent binomial graph W on these vertices with edge probability p. Construct J by joining two distinct vertices when in **some** coordinate their groups agree and either their labels differ or they form an edge of W.

**Simultaneous estimates.** With probability tending to one the following hold.

1. Every group in each coordinate has size at most $2N/M$, by the binomial upper tail. In particular $\Delta(J)\le 2qN/M$.
2. $\alpha(J)<2M$. In a stable set each group uses at most one label in each coordinate. There are at most $B^{qM}$ lists of functions prescribing these labels. For a fixed list and fixed $2M$ vertices the probability all comply is $B^{-2qM}$. The union bound $N^{2M}B^{-qM}=o(1)$ follows from the choice of q.
3. For any C distinct coordinates, prescribing in each a subset of at most $M^{1-d}$ groups leaves at most $N M^{-D-1}$ vertices meeting all prescriptions. Indeed the mean is at most $N M^{-Cd}\le N M^{-D-2}$. The probability of exceeding the threshold is at most $\exp(-\Omega(M^4))$ by the binomial tail. There are at most $\binom qC 2^{MC}$ prescriptions.
4. $\alpha(W)=O(p^{-1}\log N)$ by the first moment bound $\binom Nl(1-p)^{\binom l2}$ with $l=\lceil 5p^{-1}\ln N\rceil$. Consequently within any single group of a coordinate, a J-stable set has at most $O(p^{-1}\log N)$ members: they use one label and avoid all W-edges. Thus $\alpha(J[N_J(v)])=O(qM^{1-b}\log N)$ for every vertex.
5. For all subsets V and all coordinates i, let $L_i(V)$ be the number of unordered pairs in V having equal group in coordinate i. At most $2pL_i(V)+6|V|\ln N$ of these pairs are W-edges. Indeed conditional on all group and label assignments the count X is binomial and $\mathbb E 2^X\le \exp(pL_i(V))$. Markov gives failure probability at most $N^{-6|V|\ln 2}$ for each nonempty V and i. Sum against $qN^{|V|}$ over sizes. This uniform bound permits choosing subsets after revealing W.

6. $\omega(J)\le O_s(B^{D+6})$. First, $\omega(W)\le w$ with high probability for a sufficiently large constant w, by the bound $N^l p^{\binom l2}=o(1)$ for fixed $l>1+2(D+5)/(1-b)$. Also every intersection of prescribed groups in $D+6$ distinct coordinates has bounded size: for $l=D+8$ a union bound gives at most $\binom q{D+6}M^{D+6}N^l M^{-l(D+6)}=o(1)$ for any violation with at least l vertices. To bound a J-clique, start with all its vertices and no fixed coordinates. On a remaining clique of size z the W-graph has a vertex with at least $z/w-1$ other nonneighbours by Turán. Each of these vertices must share a group with the pivot in a yet unfixed coordinate, because on fixed coordinates both group and label are constant. Choose a common such coordinate, group of the pivot, and common label among those nonneighbours, keeping at least $(z/w-1)/(qB)$ vertices. Repeat to depth $D+6$ or until size at most w. The intersection bound at the last level and the recurrence $z\le w(1+qBz_{\rm next})$ give the claim.

Fix an outcome satisfying all six estimates.

**Lower bounds for every large subset.** Write $|U|=N M^{-t}$ with $0\le t\le D$. In each coordinate call a group heavy if it contains more than $M^{-1+d}|U|$ members of U. At most $M^{1-d}$ groups are heavy per coordinate. By item 3 at most $\binom qC NM^{-D-1}=o(|U|)$ vertices belong to heavy groups in C or more coordinates. Pigeonhole the remaining vertices by the set I of their heavy coordinates. At least $|U|/2^{q+1}$ have the same I with $|I|<C$. Pigeonhole again to keep a common label in each coordinate of I. This leaves a set V of size at least
$$
 2^{-q-1} B^{-C}|U|\ge M^{-d}|U|
$$
for sufficiently large M, since $uC=d/2$. This step fixes labels, not groups.

Outside I the maximum group size on V is at most $M^{-1+2d}|V|$. Therefore the edges arising from those coordinates number at most $q M^{-1+2d}|V|^2$. Within I only W-edges are possible from that coordinate. By items 1 and 5 their total number is at most
$$
 q\left(2p\min(1,2 M^{-1+t+d})|V|^2+6|V|\ln N\right).
$$
For $t<1/2$ the coefficient $p M^{-1+t+d}$ is $O(M^{-1+2d})$ because $b<1/2$. For $t\ge1/2$ use $p=M^{-1+b}$ and $2d<b$. Since $|V|\ge M^{5-d}$ the logarithmic term is harmless. The average-degree stable set bound $|V|^2/(|V|+2e(V))$ gives, uniformly,
$$
 \alpha(J[U])\ge
 \begin{cases}
 c_s M^{1-2d}& t<1/2,\\
 c_s M^{1-b}&1/2\le t\le D,
 \end{cases}
$$
for a constant $c_s>0$.

**Enforcing exact inheritance.** Minimize $P(J[U])/|U|^s$ over nonempty U, calling the resulting graph G and writing $|G|=NM^{-t}$. This gives the product inheritance exactly, and (1) by monotonicity of the clique number. Items 2 and 6 give $\alpha(G)\le P(G)\le O_s(M^{1+d-st})$ since $u(D+6)\le d$. Hence $t\le D$ by $\alpha(G)\ge1$. The second lower bound excludes $t\ge1/2$ since $b+d<s/2$. The first then implies $st\le 3d+O_s(1/\log M)$ and $|G|\ge c'_s NM^{-3b/16}$. By item 1,
$$
 y\le O_s(M^{-1+3b/16}).
$$
Item 4 passes to every neighbourhood of G. Finally $(1-3b/16)(1-b/2)>1-b$ and $b/2=s/16$, proving the little-oh estimate. There is no claim that these examples are product-critical or exclude any one prescribed H.

## 3. Sharp transfer and fractional root tests

Let X,Y be disjoint stable sets in an arbitrary graph. Let e count their cross edges and let r be a positive integer bounding the order of every cross induced matching. Put $m=(|X|+|Y|-A)_+$ for any upper bound A on the stability number of their union. Then
$$
 \boxed{m^2+rm\le 2re.}\tag{3}
$$
In fact the inequality holds with m replaced by the maximum matching size M. To see $M\ge m$, every $S\subseteq X$ satisfies $|S|+|Y\setminus N(S)|\le A$. Add $A-|Y|$ dummy vertices to Y adjacent to all X and use Hall. For an M-edge matching index its pairs by i and write $R(i,j)$ if the left endpoint of i sees the right endpoint of j. Join distinct indices when either directed bit holds. The resulting graph has stability number at most r. Its sum of closed degrees is at most $2e-M$ because each diagonal bit was counted twice. The sum is at least $M^2/r$: repeatedly remove a minimum closed neighbourhood of size d, decreasing the sum by at least $d^2$. There are at most r steps, and Cauchy–Schwarz applies to their sizes. This proves (3), including the empty matching case. For equality take r disjoint square upper triangular all-one-on-and-above-diagonal matrices of the same side b, with zeros elsewhere. Then $M=rb$, $e=rb(b+1)/2$, and each square has induced matching number one. For no edges use zero loss.

**Fractional synchronization.** On a pair of disjoint banks suppose each possible root test a marks a set of actual cross edges. Assume every induced matching on stable shores contains at most b marked edges per test. If a probability distribution on tests marks each actual edge with probability at least $\pi>0$, then every such matching has size at most $b/\pi$, by averaging the marked count on the fixed matching. One may use a different distribution for each bank pair. No common root for all matched edges is required. With $b=0$ there can be no cross edge.

For example, in the six-cycle-free orientation fix nonadjacent roots u,v. Mark edges whose endpoints, excluding roots, see respectively just u and just v among the roots. Two such matched edges on stable shores without extra crossings give the six-cycle in the order u, first left, first right, v, second right, second left. Thus $b=1$. This uses the exact labelled certificate in [ExclusiveContact.lean](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a3f05d14ba5d50f48814cb56a05fbd638103eb76/formal/ExclusiveContact.lean). More generally if H consists of an arbitrary induced core plus b+1 matched edges, with no other edges among their endpoints and identical prescribed left and right traces to the core for each edge, each actual core embedding gives a test with cap b in an H-free graph. For distinct traces across roles this particular cap need not hold.

**Averaged version for many banks.** Suppose disjoint banks each have stability number at least t on every subset of at least half the bank. Choose stable t-sets as in B. For each pair let $d_{ij}$ be its edge density, $r_{ij}$ an upper bound on the induced matching number on stable shores and $M_{ij}$ the matching number between the chosen t-sets. Then
$$
 \mathbb E M_{ij}\le \min(t,4t^2d_{ij},t\sqrt{8r_{ij}d_{ij}}).
$$
Indeed expected cross edge count is at most $4t^2d_{ij}$, and (3) and Cauchy–Schwarz give the third bound. By König's theorem delete a vertex cover of size $M_{ij}$ for each pair. The union of these deletions leaves a stable set, so for **any** family of k such banks,
$$
 \frac{\alpha(G)}t\ \ge\
 k-\sum_{i<j}\min(1,4td_{ij},\sqrt{8r_{ij}d_{ij}}).
 \tag{4}
$$
The same argument permits an arbitrary chosen subset of indices, or independent index sampling with inclusion probabilities $p_i$, replacing k by $\sum p_i$ and multiplying pair costs by $p_i p_j$. The complement gives the clique version. This changes the relevant parameter from $t d$ to at most $\sqrt{8 b d/\pi}$ for covered cells. For instance, if all k banks have $d\le\pi/(32 b k^2)$ with $b>0$, (4) gives $\alpha(G)\ge3kt/4$. This is a sufficient condition with explicit constants, not a claim that rooted coverage always holds.

**REFUTED.** A positive marking probability without a quantitative comparison to d is insufficient. Take two stable banks joined by a perfect matching of length t. Give each edge its own singleton test, chosen uniformly. Then $b=1,\pi=d=1/t$ but the stability number is only t. The probability cannot be omitted from this abstract test lemma. These tests are abstract and do not claim a particular realization by six-cycle roots.


## 4. A common-root test for arbitrary H

This section distinguishes two quantifier orders. It extends the matching-of-defects argument of [round 9, §§1,7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/57fcfe5401f9438b00156af9d4fa0c3a87ec4b8a/notes/dot2-c6-polynomial-round-09.md) to expected matching sizes on stable samples and to repeated requests. The two orientations of a pair are allowed by ordering its endpoints.

Let H contain an induced matching of r edges, $r\ge1$. Delete the $2r$ endpoints to get the labelled core Q. Record for each ordered edge role its two exact adjacency vectors on Q. Every H with an edge has such a decomposition, though r may have to be one. For each actual induced injection of Q, the test for a role marks the actual ordered edges avoiding the core with exactly those vectors. If Q is empty there is one empty injection.

Take the banks and stable t-sets of §3, and write $R=\alpha(G)/t$, $k\ge8R$. Take an integer $r\ge1$ as above. Write D for the maximum interbank density.

**PROVEN (laws before the core).** There is a graph F on the k banks with $\alpha(F)\le2R$, and for each support edge ij a probability law on actual cross edges with marginal at most $2k/|B_i|$ per vertex in bank i, likewise in j. If some **one** core injection and r pairwise vertex-disjoint support edges give their respective tests mass at least $\theta>0$ under these laws, and
$$
 16\binom r2 k^2 D < \theta^2 ,
$$
then G contains H induced.

Indeed join ij when $\mathbb E M_{ij}\ge t/k$. On an independent l-set of indices the expected loss by deleting endpoints of maximal matchings (choose maximum ones) is at most $l(l-1)t/k$. Taking $l=\lfloor2R\rfloor+1$ proves the independence bound as in B. Fix a maximum matching per sample and pair, breaking ties in a fixed order. Normalize its expected edge counting measure by $\mathbb E M_{ij}$. A vertex contributes at most its sample inclusion probability, proving the marginal bound. Condition each law on passing its own test, then sample the r edges independently. Every unintended crossing has probability at most $4k^2D/\theta^2$ by the new marginal bounds and disjoint banks. There are four such checks per pair of jobs. All other signed requirements hold by construction, proving the assertion. This permits finding the core **after** the broad laws are fixed.

**PROVEN (one common sample, repeated requests).** Instead choose one outcome as in B, or more generally any stable t-sets whose union has e edges. Form the support by **actual** matching size at least $t/k$, still with $\alpha(F)\le2R$. Fix one such matching per support edge. With the same core for all jobs suppose each role marks at least a $\theta$ fraction of its assigned matching. Support edges may now repeat or meet. The sufficient inequality is
$$
 4\binom r2 \frac{k^2(2e+kt)}{\theta^2 t^2}<1 .
$$
Choose one uniformly random marked edge per request, independently. Each endpoint has point mass at most $k/(\theta t)$. For any pair of endpoints of different jobs the number of ordered conflicts, including equality, in the entire union is at most $2e+kt$. The union bound proves the result. For the banks in B the error bound tends to zero at fixed r and fixed positive $\theta$ as $k^6x\to0$, using $1/t\le kx$. This version can require a core chosen after the sample. It cannot infer conditional success from averaged marginal success.

**A further restriction valid simultaneously for all cores.** In an H-free graph, let M be any actual induced matching, for instance the full internal matching of B. For each embedding of Q there is at least one role with at most $r-1$ distinct M-edges passing its test in either orientation. Otherwise choose a different marked edge greedily for each role. Because M is induced, this realizes H. For any family of q core embeddings, discard at most $q(r-1)$ edges in total so that one role per core disappears across **every** support pair simultaneously. In B each support pair retains at least $L-q(r-1)$ edges. This is a joint restriction, including for adaptively chosen cores. It does not force any particular missing role.

**REFUTED (marginal to common root).** Let H be a path on five vertices, deleting the middle vertex for the core and leaving two independent matched edges. In the host take two disjoint three-vertex paths. For each role place the entire edge law on the distal edge of its own path, orienting the inner endpoint towards the core. Choose a uniformly random core vertex from the two unused endpoints. Each marginal test has probability $1/2$, the two tests are never both positive at the same core, and the host has no five-vertex path. Even the cross errors between the two jobs vanish. This refutes the marginal inference alone. It does not meet the hereditary hypotheses of A.

### OPEN — exact remaining target

For every fixed H with at least one edge and nonedge, rule out the following along the sequence of §2. In the sparse orientation take $H'=H$ or $\overline H$ as appropriate. For every choice of an induced matching of $H'$, every eligible private-bank system, common stable sample and support matching system of B, **each** embedding of the remaining core and each assignment of requests misses the threshold in at least one role. For fixed r one can take $\theta=(k^6x)^{1/4}$ for sufficiently small x by the repeated-request inequality. The common-root test would finish the argument if this obstruction were excluded. For edgeless or complete H the classical finite Ramsey bound already gives EH. This target is a sufficient condition under the counterexample hypothesis, with no assertion that it is easier than EH.

The difficulty is specific. Private banks give single-root incidences for free. Several specified bits against additional vertices can have conditional probability much smaller than the threshold. In particular the triangular prism has no induced two-edge matching, since its complement has no induced four-cycle. For r=1 finding a marked edge for the required core would itself give the entire graph. The present method does not obtain the missing extension for such patterns. A VC bound with a dimension-dependent exponent would also require a uniform dimension bound here.

## 5. Audit and reproducibility

Read-only snapshots on this pass were [structure](https://github.com/redlydi/Erdos-Hajnal-Research/tree/dbd7996aece7ba31421cbb167f1bf20cd00fa624), [polynomial](https://github.com/redlydi/Erdos-Hajnal-Research/tree/57fcfe5401f9438b00156af9d4fa0c3a87ec4b8a), [VC/removal](https://github.com/redlydi/Erdos-Hajnal-Research/tree/a3f05d14ba5d50f48814cb56a05fbd638103eb76) and [initial cycle](https://github.com/redlydi/Erdos-Hajnal-Research/tree/b7e552b3c664867642078235de281e6d5faca996). They were unchanged from the supplied baselines. The earlier [two-sign transfer](general-eh.md) charges equality in both signs for overlapping blocks. Here the private banks are disjoint. The repeated-request argument reintroduces the equality term explicitly. Exact nesting cuts of width $2^{-k}$ in the structure branch cannot pay for polynomially many levels. The third exact tail in the polynomial branch permits different witnesses by pair but requires two compatible actual contacts. The opposite-contact certificate in the VC branch uses the actual six distinct labels. Its weighted codegree result also assumes a quotient hypothesis, which is not imported here.

Lean 4.19.0 with Mathlib tag v4.19.0. In a project with these dependencies and its compiled imports, run the following from the repository root with the Mathlib environment active (or prefix each Lean command with `lake env` in a configured project). The local run used the compiler directly with LEAN_PATH pointing at the built Mathlib and dependency libraries. No project-wide CI is claimed.

~~~sh
lean formal/Robust.lean
lean formal/MatchingEnergy.lean
lean formal/SimultaneousPaths.lean
python3 experiments/check_matching_energy.py
~~~

* MatchingEnergy.charge proves the finite minimum-closed-neighbourhood recurrence from a reflexive symmetric relation and its independence cap. MatchingEnergy.matching_bound turns a true diagonal and a bound r on identity minors into the sharp quadratic edge inequality. MatchingEnergy.deficit derives a partial injective matching from the empty-rectangle bound via Hall. MatchingEnergy.stable_loss combines these for a finite bipartite matrix and positive r. MatchingEnergy.fractional_cap is the weighted double count for integer weights, including rational laws after clearing denominators.
* SimultaneousPaths.hit_count bounds candidates lost from a matching by the size of a covering neighbourhood. SimultaneousPaths.select takes arbitrary finite pools of disjoint vertex sets per request, a covering set of size at most D per candidate for equality and adjacency conflicts, and pool sizes strictly exceeding the number of jobs times D. It selects compatible representatives for all jobs. For B use the two closed neighbourhoods in the trimmed sample, with integer cap given by the floor of $4D$ in the notation of B.
* All three Lean files returned exit 0. The new printed theorems use only propext, Classical.choice and Quot.sound. The independent enumeration uses dynamic programming for matching size, column unions for Hall deficiency and private columns for identity minors. It checked all 65,536 labelled binary 4-by-4 matrices with 1,792 nonempty equality cases.
* The root sampling, scale minimization, asymptotics, the random-graph sharpness example and the application to EH remain paper proofs. The Lean files do not certify the full Theorem A or the open step.
