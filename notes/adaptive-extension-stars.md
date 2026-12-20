# Adaptive extension tests at a common label

**PARTIAL.** Starting point [global bank colouring](global-bank-colouring.md) at [915723b](https://github.com/redlydi/Erdos-Hajnal-Research/tree/915723b63aad08f4e6b230d65cfaa6d1832a5dd2). There are two separate results.

* Colouring a list of *descriptions* of banks has a cheap obstruction even when one may look at the colours before choosing a copy. Identifying equal physical banks really can change the chromatic number by a power.
* We bypass that colouring. For arbitrary tests attached to the individual incidences of actual copies, the rank cap forces a family of copies through almost every label, disjoint elsewhere, on which almost every ambient row fails many tests. For the particular ordered tests below, if the bank at the shared label stays wide, the conflicts have a common physical side across polynomially many different copies.

This is a necessary condition on a putative counterexample. It does not settle whether the condition can hold.

## 1. Scope and notation

Use the minimal bad target, sparse orientation, $Z,R,p,z$ and actual sample $Q'$ of [the starting note, §§1,4](global-bank-colouring.md). In particular $p\to\infty$, $p=z^{o(1)}$, $R\subseteq Z$, $|R|=(1-o(1))z$, and the maximum closed degree on $Z$ is at most $z/p$. Every $X\subset R$ of size at least $zp^{-C}$ for fixed $C$ is touched by at least $zp^{-o(1)}$ rows in $R$. Write $m=|Q'|=p^{K+o(1)}$, $K\to\infty$ sufficiently slowly. Its ordinary homogeneous number is at most $p^{1+o(1)}$ and $\Delta(Q')\le16m/p$. All old labels are in $Q'$, all new choices are in $R$. We use no sample rank on $R$, no ambient relative degree on a narrow bank, and no transfer of empty words to $R$.

Let $F=H-v$, $A=N_H(v)$, $d=|A|\ge1$, $B=V(F)\setminus A$, $h=|H|$, $f=h-1$. Order the positive roles $1,\ldots,d$. Take $c=1/c_F\ge1$, where $c_F$ is an EH exponent of $F$ by minimality. Only this proper-target exponent is needed below. For the description obstruction we also use primeness of the minimal bad target by substitution closure. We do not assume EH for one-edge changes of $H$.

## 2. Why adaptive selection of a coloured description can fail

Fix a universe of old labels. An occurrence of a bank carries the prescribed zero and one bits on at most $k$ old labels, with consistent prescriptions within one occurrence. For a list of $n$ such descriptions, at most
$$
 \lceil 2^k\log(2n)\rceil
$$
total binary words suffice to extend every description at least once. Indeed independent fair words miss a particular description with probability at most $\exp(-2^{-k}\lceil2^k\log(2n)\rceil)$, so a union bound works. Colour by one extending word. This elementary covering-array argument is a special case of the universal-set method (compare [Naor, Schulman and Srinivasan](https://users.cms.caltech.edu/~schulman/Papers/splitters.pdf)).

For a real ordered $F$ let the occurrence at $i\in A$ request agreement with the old label at $i$ on all the other roles. Two positive roles $i,j$ have a splitter in $V(F)\setminus\{i,j\}$: otherwise they are twins in $H$, since both see $v$. Their prescriptions disagree on this common anchor. Thus **every** such positive list is rainbow. Even prescribing just the bits on $B$ prevents a monochromatic list for $d\ge2$: some vertex of $B$ splits $A$ or $A$ would be a nontrivial module of $H$. There is no such conclusion for $d=1$.

One can refine the row colouring by this extra colour without losing any monochromatic-row guarantee. For $n\le m^{O(1)}$ and $k=o(\log p)$ the extra factor is $p^{o(1)}$ since $K$ grows slowly. The refinement works against all subsequent choices from the list, including intersections whose stored prescriptions have total size $o(\log p)$. It rules out a proof requiring every such refined colouring to contain a monochromatic natural list of occurrences.

**Physical identifications.** If the same nonempty physical bank is used multiple times, all its actual prescriptions are consistent, since any label in it witnesses them. Use the union of its prescriptions in the above proof. A chromatic lower bound $p^\delta$ for these natural edges therefore requires some physical bank to carry at least $(\delta-o(1))\log_2 p$ different prescribed coordinates. The argument does not bound the number of such coordinates. It does not give a proper colouring for extra edges using different spectator pools or other unrecorded constraints.

Here is an exact separation for both $H=C_5$ and $C_6$. Replace every edge of $K_q$ by its own path of length $h-2$, and blow up every vertex into an independent cell of size $b$. The base has girth at least $3(h-2)>h$, and the blow-up still omits $H$ by primeness. For each of the paths take its two endpoints as $A$ and the internal vertices as $B$, obtaining a real $F$. The whole replacement cell for either endpoint, with the other roles fixed, is exactly its original cell: its first internal neighbour forces it into that endpoint cell or the next cell along the path. That next cell is excluded by the required bits to the subsequent path vertex (for length three this is the opposite endpoint). All choices of the two endpoint cells work with the fixed spectators. Thus on the physical endpoint cells the edge graph is $K_q$, of chromatic number $q$, whereas the occurrence graph has the word colouring above (and is a matching if only one tuple per path is used and the occurrences are kept separate). Here $q$ may grow, and widths are inverse polynomial in $q$ relative to the order. The stability number is at least $qb$ and the expansion hypothesis on $R$ fails. This is not a counterexample under the normalized hypotheses.

The same issue occurs for the triangular prism. Use $v=0$, triangles $012,345$ and matching $03,14,25$. Start with a triangle-free graph $J$. For each ordered induced edge-plus-isolate triple $1,2,3$ of $J$, add a private pair $4,5$ joined to one another and to just $1,3$ and $2,3$, respectively, among old vertices. Every triangle consists of a private pair and its common old neighbour. Two disjoint triangles cannot be matched since the two private vertices of one triangle have no edges to the two private vertices of the other. Hence this graph omits the prism, as does its independent blow-up. The three full positive cells of the displayed $F$ are exactly the three corresponding old cells. For example $4$ sees only cells $1,3,5$; the latter two cannot replace $1$ by their bits to $2,3$. The only common neighbour cell of $4,5$ is $3$. Thus the physical hypergraph contains all edge-plus-isolate triples of $J$. A class avoiding them is a complete multipartite graph (nonadjacency with equality is transitive), hence bipartite since $J$ is triangle-free. This forces at least $\chi(J)/2$ colours.

For clarity such base graphs can have polynomial chromatic number. In the independent-edge random graph on $n$ labels with probability $n^{-3/4}$, the expected triangle count is $O(n^{3/4})$, and the expected number of stable sets of size $k=\lceil 4n^{3/4}\log n\rceil$ is at most $n^k\exp(-n^{-3/4}\binom k2)=o(1)$. Delete one vertex per triangle on an outcome with fewer than $n/2$ triangles and no such stable set. The resulting graph has $\chi\ge n/(2k)$. The private gadgets add at most $2n^3$ vertices before blow-up. Again large homogeneous sets remain. These examples separate reuse from tagging and do not falsify the sparse-host theorem.

## 3. A replacement for the one-bank assignment

Take an arbitrary family $\mathcal F$ of actual ordered $F$-copies in $Q'$. At each positive incidence $(x,e)$, where $x$ is the label of a positive role of $e\in\mathcal F$, attach a set $S(x,e)\subseteq R$ of acceptable rows. It may depend on the entire copy. Assume
$$
 \bigcap_{x\in e(A)} S(x,e)=\varnothing \qquad(e\in\mathcal F). \tag{1}
$$
This will follow from global exclusion for the tests in §4. Write $b_0$ for the largest size of a subset of $Q'$ containing no member of $\mathcal F$. For all copies we have $b_0\le p^{c+o(1)}$ by the rank cap. For a selected common-table family this bound is **not** automatic.

Fix $0<\epsilon<1$ and set
$$
 L=c+\epsilon,\quad \eta=\epsilon/8,\quad
 a=\lceil 8(dL+3)/\eta\rceil,\quad
 \gamma=\epsilon/(4a),\quad T=\lfloor p^\eta\rfloor,\quad
 \tau=p^{-\eta/2}.
$$

**Theorem.** For the all-copy family, outside fewer than $\lceil p^L\rceil$ labels $x$, there is a list of at most $T$ jobs $e\in\mathcal F$ through $x$ in a positive role, with the old tuples disjoint off $x$, such that all but at most $p^{-\gamma}|R|$ rows fail at least $\lfloor p^{\eta/3}\rfloor$ of their tests at $x$. This also holds for any selected family with $b_0\le p^{c+o(1)}$. More generally the proof bounds the number of exceptions whenever $b_0< p^{L-a\gamma}/(4fT)$ eventually.

**Proof.** Call a label protected if there are a set of at most $fT$ other old labels to avoid and a set $E_x\subseteq R$ of measure $\ge p^{-\gamma}$ in the uniform row measure, such that every job at $x$ avoiding those other labels satisfies
$$
 |E_x\setminus S(x,e)|\le \tau |E_x|. \tag{2}
$$
The exceptional labels and row set are allowed to depend on $x$. If $\lceil p^L\rceil$ labels are protected, take that many and fix their witnesses. Sample $a$ independent rows and keep the labels whose $E_x$ contains them all. The expected number kept is at least $p^{L-a\gamma}$. The probability of keeping a $d$-tuple with common measure less than $2d\tau$ is at most
$$
 \lceil p^L\rceil^d(2d\tau)^a=O_{d,a}(p^{dL-a\eta/2}).
$$
Discarding the entire outcome in this event costs $o(p^{L-a\gamma})$ in expectation. Hence we can keep at least $p^{L-a\gamma}/2$ labels with no bad tuple. Join two retained labels if either forbids the other. The graph has average degree at most $2fT$, so a stable subset has size at least $p^{L-a\gamma}/(2(2fT+1))$. For the general displayed threshold one can retain $(1-o(1))p^{L-a\gamma}$ before this step. This leaves more than $b_0$ labels under the stated assumptions, since $L-a\gamma-\eta=c+5\epsilon/8$. A job $e$ inside this subset has common measure at least $2d\tau$ on its $d$ positive labels before the losses in (2), and loses at most $d\tau$. This contradicts (1).

At every unprotected $x$, initially keep all rows active. While more than a $p^{-\gamma}$ fraction are active, forbid all previously used old labels except $x$ and take $E_x$ to be the active set. Failure of protection gives a fresh job on which more than a $\tau$ fraction of active rows fail. Retire a row when its number of failures reaches $k=\lfloor p^{\eta/3}\rfloor$. If $T$ steps were taken they would count more than $T\tau p^{-\gamma}|R|$ failures, whereas a row is charged at most $k$ times. This is impossible since $\gamma<\eta/12$. The list at termination proves the theorem. No independence of different jobs is used.

Equivalently, a sufficient way to close EH here is to produce $\lceil p^L\rceil$ protected labels for the actual tests. This criterion permits different banks at every incidence and the omission of a different polynomial-sized list of specific old labels at each root. The row set must be fixed for that root before testing the surviving jobs.

## 4. Ordered tests allowing simultaneous conflicts

For each job take the actual negative labels $e(B)$ as spectators. For each positive position $i$ let $X_i(e)$ be any bank in $R$ off the spectators with the correct bits to them. It can be the full cell matching the old role on **just** $e(B)$, or a more restricted lift matching all other old roles. We do not require the other positive labels to remain fixed in a transversal.

Fix $s=\lfloor p^6\rfloor$. For a row $w$ put $O_i=N_R(w)\cap X_i(e)$. The row passes position $i$ if it avoids the spectators and has no edge to them, $|O_i|\ge2s$, and the following condition holds. For **every** choice of $2s$-sets $U_j\subseteq O_j$ at all $j<i$, there are at least $2s$ labels in $O_i$ each conflicting with at most $s/(4d)$ members of each $U_j$. A conflict is equality or the wrong bit for the ordered pair of roles. For $i=1$ the previous list is empty. If a previous set is too small the universal part alone is vacuous.

Use these pass sets for $S(x,e)$. To verify (1), if all tests pass, build the $2s$-sets in increasing order, taking good labels for the sets already fixed. Next pick the final representatives in decreasing order. The later representatives eliminate fewer than $s$ options from each earlier set in total. The chosen labels are distinct with every required mutual bit, have exactly their prescribed spectator bits, and all see $w$. Together with the spectators and $w$ they induce $H$. This is an argument in $R$.

**Using genuinely wide cells for all jobs.** One can work on a smaller polynomial sample of old labels without losing the all-copy bound. For fixed $D>L+2$ draw $n_1=\lceil p^D\rceil$ labels from $Q'$. For any fixed tuple of at most $f-1$ exposed positions and another sampled position, the probability that the latter lies in a trace cell of $Q'$ of size below $mp^{-J}$ is at most $2^{f+1}p^{-J}$ by conditioning. With $J>Df+2$ a union bound ensures that all realized single-role cells on those positions are wide simultaneously. The width-transfer argument of [§4 of the starting note](global-bank-colouring.md) can be imposed at this additional fixed threshold. Consequently all these banks lift to width $\ge zp^{-J-1}$ in $R$. The ordinary rank passes by restriction. If desired take $D$ larger than the fixed common-family exponent plus $L+3$, and $J>Df+C_0+3$ where $C_0$ is that exponent. The expected number of common-family tuples retained is at least $n_1^fp^{-C_0}/2$, and the failure probability is $o(p^{-C_0})$, so some such sample also retains at least $n_1^fp^{-C_0}/4$ of them. The argument does not say every job in §3 has that table. The expectation uses no degree transfer to the smaller sample.

## 5. From a common bank to a common side of many wrong bicliques

Take the list at an unprotected $x$ in §3 and let $X_*$ be the intersection of its banks at $x$. We prove an alternative for every fixed $C>0$. Either $|X_*|<zp^{-C}$, or there are at least $zp^{-o(1)}$ rows with the following property.

For each such row $w$ at least $\lfloor p^{\eta/4}\rfloor$ **different jobs** have wrong complete bipartite graphs sharing a single side $P\subseteq N_R(w)\cap X_*$ of order
$$
 \ell=\left\lfloor \frac{\eta\log p}{48\log(4/\beta)}\right\rfloor,\qquad
 \beta=\frac{1}{32d^2}.
$$
Each right side has $\lfloor p\rfloor$ labels, lies among the row's options for an earlier position of its job, and all those right sides are disjoint from one another and $P$. The ordered pair of positions and the entire Boolean presence table of external traces in $Q'$ may be taken the same across these jobs and rows. The wrong bit is therefore the same. The new labels can avoid all old tuples in the list. For $d=1$ the wide case is impossible.

**Proof.** Partition $X_*$ into $\lceil p^8\rceil$ nearly equal pieces. Each has width at least $zp^{-C-9}$, so each is touched by a $p^{-o(1)}$ fraction of rows by expansion. Averaging the fraction of pieces hit gives at least $zp^{-o(1)}$ rows with at least $8s$ distinct options in $X_*$. Discard the exceptional rows of §3 and all rows in the closed neighbourhood of the union of the old tuples. The cost $p^{-\gamma}|R|+fTz/p$ is negligible relative to the preceding lower bound. All option sets at these remaining rows automatically avoid the old labels.

Fix such a row. At each of the $k$ or more failures at $x$, the failure must concern the universal test in §4. In particular it cannot be at the first positive position. Fix offending earlier sets $U_j$ for each such job. Take the same arbitrary $4s$ options $Y\subseteq N_R(w)\cap X_*$ on the left. At least $2s$ of them have more than $s/(4d)$ conflicts into some earlier set. One earlier position catches at least $2s/d$ such labels. Removing equalities costs at most one per label. For large $s$ this gives wrong-bit density at least $\beta$ between $Y$ and that $2s$-set, since
$$
 \frac{(2s/d)(s/(4d)-1)}{(4s)(2s)}\ge\beta.
$$
Pigeonhole the ordered positions together with the Boolean presence table of all words on all subsets in $Q'$ (counted off the full tuple). There are at most $J=d^2 2^{3^f}$ types. Keep at least $k/J$ jobs for this row. Restrict to a common type for at least a $1/J$ fraction of the rows. This step does not assert that every positive table entry has a uniform width on arbitrary jobs, or that the common table is the previously selected one.

For each retained job at least $\beta s$ right labels have wrong degree at least $\beta |Y|/2$. For uniform $P\in\binom{Y}{\ell}$ each such label sees all of $P$ wrongly with probability at least $(\beta/4)^\ell\ge p^{-\eta/48}$. Thus the expected number of common wrong neighbours is at least $\beta s p^{-\eta/48}$. Since the count is at most $2s$, the probability of at least $\beta s p^{-\eta/48}/2$ such neighbours is at least $(\beta/4)p^{-\eta/48}$. Average over jobs with the **same random $P$**. Some choice works on at least $(k/J)(\beta/4)p^{-\eta/48}>p^{\eta/4}$ jobs. Equality was excluded from the wrong graph, so the common neighbours avoid $P$. Even if the right pools coincide entirely, greedy selection of $\lfloor p\rfloor$ distinct labels per job costs at most $Tp=o(s p^{-\eta/48})$. This proves the claim.

The argument can also avoid an arbitrary previously used set of at most $p^3$ new labels for each row: choose $Y$ outside it, and subtract it from the final common neighbours. Selecting $\lfloor p\rfloor$ different rows successively therefore gives physically disjoint new configurations (apart from the fixed old data), as each uses at most $1+\ell+Tp$ labels. No edges are prescribed between configurations from different rows.

**What the alternatives cost.** When all $x$-positions have only zero bits to their spectators and the banks are defined on spectators alone, the union of their closed neighbourhoods costs at most $fTz/p=o(z)$, so the wide conclusion applies. With positive spectator bits there may instead be $p^\eta$ separate positive requirements. The single-cell lower bound in §4 gives no fixed inverse-power bound on their intersection. On the other side the new bicliques have many physical witnesses but no prescribed bits between their right sides. No relative increase in either ordinary rank follows from adding the side sizes.

## 6. A check on attempts to bound the number of contexts

Here is a separate obstruction to replacing the polynomial lists by a bounded number of tests. Start with **any** $d$-uniform hypergraph on $n$ labels, $d\ge2$, and take uniform permutations of the labels as rows. At an incidence $(x,e)$ let the row pass if $x$ comes first in $e$. No edge passes simultaneously. Nevertheless every list of $r$ incidences at a single label has joint pass probability at least $1/(1+(d-1)r)$: it suffices to be first in the union. This works even for the complete hypergraph, whose independent sets have size at most $d-1$. One can also use $O_d(r^2\log(2n))$ sampled rows to retain at least half the lower probability for all lists of length at most $r$ by the binomial lower tail and a union bound over at most $r n^{1+dr}$ lists. Thus even simultaneous subpower losses on all stars of bounded size are consistent with arbitrarily high chromatic number. This abstract model does not give the true rank and degree hypotheses on a single graph.

## 7. Finite checks

[Python checker](../experiments/check_adaptive_stars.py) uses the graph routines of [the prior checker](../experiments/check_bank_colouring.py). It checks both path constructions on five old cells and the prism construction on a five-cycle base, including exact identification of the banks in threefold blow-ups. It checks the fifteen-word shell and the lexicographic square at a splitting path, and the ordered test on 262,144 configurations with overlapping options (32 pass). It also checks 256 repeated permutation stars and the retirement counts on 32,768 small systems. Wolfram real quantifier elimination checked the scalar exponent comparisons and the wrong-density inequality separately. These are finite audits. No formal verification is claimed.

## 8. Remaining step

The old chromatic upper bound concerns **compatible products**. Here (1) is tested on **all actual copies**, and the row tests allow sequential choices inside a conflicting product. This yields a different sufficient terminal statement, namely enough protected labels in §3, with no presumed chromatic lower bound. The price for failing it is a polynomial family of disjoint petals at almost every label, with either a thin simultaneous bank or the shared physical conflicts of §5. We have no argument excluding both alternatives. A selected family of tuples with one common trace table cannot replace all tuples in §3 unless its own independence bound is proved. Nor does an arbitrary colouring of described banks force a monochromatic tuple, by §2.

**Status: PARTIAL.** No proof or refutation of general EH, and no counterexample to the full chromatic lower-bound strategy under all four hypotheses.
