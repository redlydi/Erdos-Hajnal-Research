# A common set of roles, robust extensions and minimal missing traces

**Partial result.** We work on actual vertex labels. The first theorem is finite and uses only the two ordinary ranks. The second applies it to all copies of a proper subgraph of a minimal bad target. It gives simultaneous pure rectangles for every coordinate of one minimal obstruction, with the old vertices fixed. It does not show that the obstruction is impossible.

The strongest quantitative conclusion is in §§4–5. Both sides of the simultaneous pure cuts have width at least a fixed inverse power of the sparsity parameter in one actual sample.

## 1. A finite extension lemma

Fix an integer $r\ge 3$ and a finite list of pointed graphs $(J,u)$ of order at least two with known EH exponents $c_J>0$. We may list several roots on the same diagram. Let $Q$ have order $n$ and $\max(\alpha,\omega)(Q)\le A=n^{o(1)}$. All asymptotic statements in this section mean for every such sequence, eventually, with fixed list and $r$. There is $W\subset Q$, $|W|\ge n^{1/(20(r+1))}$, with the following simultaneous properties.

1. For **every** $S\subset W$, $1\le |S|\le r$, and each test, at least $n^{|J|-1-1/4}$ ordered injections of $J-u$ into $Q\setminus S$ work with **every** $x\in S$ at role $u$. This requires all the specified induced bits. In particular with $J$ a one-bit repair of an excluded target and $u$ a port, the opposite port and the entire core are the same for all these $x$. This gives both constant traces if the two pointed two-vertex graphs are included.
2. On every ordered pair from $W$, each mixed trace has at least $\sqrt n$ witnesses in $Q$.
3. Put $D_x(T)$ equal to the vertices outside $T$ matching $x$ on $T$, for $x\in W\setminus T$, $T\subset W$, $|T|\le r$. For each bit there are at least $\sqrt n$ vertices in $D_x(T)\setminus\{x\}$ with that bit to $x$.
4. Any induced configuration on at most $r$ labels of $W$ can be replayed with **any subset** of those labels held fixed and all other labels replaced, avoiding any specified set of at most $n^{1/3}$ vertices on the new roles. More precisely, for $b$ roles being replaced there are at least $n^{-1/4} n^b$ completions before forbidding labels (for $b=0$ the single completion suffices).

The conclusions are available together, not just for separately chosen pairs. For example, one can request up to $n^{1/5}$ extensions of bounded size in arbitrary order, with all new labels distinct and outside a predesignated set of size $n^{1/4}$. The request can depend on previous answers, provided its old labels lie in $W$. This follows by the union bound on collisions: one banned vertex rules out at most $b n^{b-1}$ of the ordered completions, and at most one label for a single-role request. Edges between separate requests are free unless explicitly accounted for.

### Proof

First run dependent random choice once per pointed test. For a current set $U$ of order $m=n^{1-o(1)}$ use as right side all $m^{j-1}$ ordered lists for $J-u$, $j=|J|$. A left vertex is joined to a list exactly for a valid induced copy. Invalid lists have no neighbors. Every $k$-set with $k=\max(j,\lfloor A^{1/c_J}\rfloor+1)$ contains $J$. Counting such sets gives at least $(m)_j/(k)_j\ge(m/k)^j$ labelled copies. The density is at least $k^{-j}=n^{-o(1)}$.

Choose $16(r+1)$ independent uniform lists. By convexity the expected common left neighborhood is at least $m k^{-16j(r+1)}=n^{1-o(1)}$. A particular set of at most $r$ left labels with fewer than $n^{j-1-1/4}$ common lists survives with probability at most $(n^{-1/8})^{16(r+1)}$, for large $n$. Summing over the at most $r n^r$ sets and removing one vertex per bad set still leaves $n^{1-o(1)}$ labels for some outcome. Keep this subset. Later restrictions preserve the witnesses in $Q$.

Now draw $l=\lceil n^{1/(10(r+1))}\rceil$ distinct ordered labels uniformly in the remaining set $U$. For each of the finitely many ordered diagrams of order at most $r$, and each designation of $a$ held and $b>0$ moving roles, the number of ordered instances in $Q$ with fewer than $n^{b-1/4}$ completions is at most $n^{a+b-1/4}$, by summing over the held tuple. The probability of any such instance on sampled labels is $O_r(l^r n^{-1/4+o(1)})=o(1)$. This proves the replay assertion on the sample.

For the third assertion fix the at most $r$ other sampled positions and expose their labels. In each of the at most $2^r$ trace cells of $Q$, the vertices of degree below $\sqrt n$ in either one specified bit are at most $(1+\sqrt n)A$, by greedy independent selection in that bit. Thus a union bound over the choices of the other positions, the pivot and both bits costs $O_r(l^{r+1} n^{-1/2+o(1)})=o(1)$. Fix a successful sample.

On the sample use the vicinal preorder $x\preceq y$ if $N(x)\subseteq N[y]$, taking neighborhoods **inside the sample**. For distinct $x,y,z$ with $x\preceq y\preceq z$, every neighbor of $x$ other than $y,z$ is adjacent to $z$. If $xy$ is an edge, $y\preceq z$ gives $xz$ and $x\preceq y$ then gives $yz$. This proves transitivity. Break equivalence classes by a total order. Any resulting chain has at most $2A$ elements: index a chain increasingly. The indices having a neighbor earlier form a clique, since for $i<j$ in this class and $a<i$ adjacent to $i$, comparison of $a$ to $j$ gives $ij$. All other indices form a stable set.

Consequently some antichain has at least $l/(2A)$ vertices, by grouping by longest chain ending at each vertex. For each ordered incomparable pair, a third sample label realizes the mixed trace. The replay assertion with that third label moving and the pair held fixed gives at least $n^{3/4}$ witnesses in $Q$. Take the antichain for $W$.

## 2. A simultaneous family of pure cuts around a single obstruction

Fix $H$ of order $h\ge4$, a role $v$, and $F=H-v$ of order $f$, assumed to have an EH exponent $c_F>0$. Suppose $Q$ is induced-$H$-free as in §1. Include the two pointed two-vertex tests, any fixed list from §1, and take $r\ge h+1$. There are nested sets
$$
 U_0\subset U_1\subset\cdots\subset U_{f+1}=Q,
 \qquad |U_0|\ge n^\beta,\qquad
 \beta=(20(r+1))^{-(f+1)}
$$
by applying §1 in reverse order. Thus every statement there holds from each smaller level into the next. The ranks are still $n^{o(1)}$ on all levels.

Let $a$ be any labelled induced copy of $F$ in $U_0$. Write $b_j=H(v,j)$ for the desired bits. For each level $i$ and subset $S\subseteq V(F)$ consider
$$
 T_i(a,S)=\{x\in U_i\setminus a(S): G_Q(x,a_j)=b_j\text{ for all }j\in S\},
$$
where $G_Q(x,y)$ denotes the adjacency bit in $Q$. Empty $S$ is allowed. The full set of roles has empty trace on every level, by actual exclusion. For each $i=1,\ldots,f+1$ take the minimum cardinality $k_i$ of a subset with empty trace. These numbers are nonincreasing, between $3$ and $f$ by §1. There is some $1\le i\le f$ with $k_i=k_{i+1}$. Choose a minimum missing set $S$ at $i+1$. The word on $S$ is mixed, and no role in $S$ has the desired bits to all the other roles in $S$: the latter possibility would give a vertex of the desired bit to that role by §1(3). Here the pivot is one of the original labels.

For **each** $j\in S$, the proper restriction to $S\setminus\{j\}$ is present at level $i$, since $k_i=|S|$. Replay one witness with these other roles fixed. Thus
$$
 Y_j=T_{i+1}(a,S\setminus\{j\}),\qquad
 |Y_j|\ge |U_{i+1}|^{3/4}.
$$
Every vertex in $Y_j$ other than $a_j$ has bit $1-b_j$ to $a_j$, since equality to $b_j$ would restore the missing word. For different $j$ the sets $Y_j$ are disjoint, since their intersection would give the full word. These are simultaneous one-error extensions of the **restricted word**, not of the entire $F$ unless $S=V(F)$.

Here is a quantitative strengthening that keeps whole products of vertices. Take any $W\subset U_0$ of size $w\ge k=\max(f,\lfloor A^{1/c_F}\rfloor+1)$. Choose the preceding $(i,S)$ deterministically for each copy. There are at most $D=f2^f$ choices, so some one type contains a family $\mathcal A$ of at least $(w/k)^f/D$ ordered copies in $W$. Write $\rho=1/(D k^f)$. Repeatedly remove any nonempty one-coordinate fiber having fewer than $\rho w/(2f)$ entries, deleting all of its current tuples. At most $fw^{f-1}$ fibers can be removed, since they never reappear. A family of size at least $\rho w^f/2$ survives.

For **every** surviving tuple and every $j\in S$, let $X_j$ be the surviving fiber of the $j$-th coordinate at the other fixed labels. Then $a_j\in X_j$, $|X_j|\ge\rho w/(2f)$, and
$$
 X_j\times Y_j\text{ has constant bit }1-b_j. \tag{4}
$$
Indeed $Y_j$ is unchanged throughout that fiber. The pivot observation applied to each alternative tuple excludes $X_j\cap Y_j$, and the missing word gives (4). In particular both signs occur among these cuts at a **single** tuple. They survive independent choices of one witness per $Y_j$ outside any set of size $n^{\beta/2}$ for sufficiently large $n$. For $w\ge n^{\beta/2}$ the same budget with exponent $\beta/4$ can be used to select fresh distinct representatives from the $X_j$ too. There is no claim that simultaneous changes of several coordinates of $a$ stay in the surviving family.

## 3. Application and exact remaining step

For a minimal-order bad target all $H-v$ have EH. Start on the original degree-normalized graph of [the preceding theorem](deletion-ranks-and-certified-cuts.md), in the minimizing orientation, complementing $H$ and the tests when necessary. Use the [two-sign sampling argument, §3](reachable-switches-and-anchored-rectangles.md) **without** its final rank minimization. For clarity, if $z$ is the original order, $p=z/(1+\Delta)$, the hereditary lower degree fraction is $p^{-1}(|W|/z)^\lambda$ with $\lambda=o(1)$. For fixed $K\ge4$ draw $n=\lceil p^K\rceil$ labels uniformly without replacement. Until a residual falls below $z/n^2$ the ordinary maximum degree fraction in either tested sign is at least $d_0=p^{-1}n^{-2\lambda}/2$. Repeatedly query its first maximum-degree vertex, deleting it unless it belongs to a proposed independent set of the sample, in which case record it and delete its closed neighborhood. At most $L_0=\lceil 2\log n/d_0\rceil$ positive queries suffice. Replay from any proposed list of record positions by exposing only those labels. The probability of $3L_0$ further hits on the resulting residual is at most $\binom n{3L_0}(2/n^2)^{3L_0}$. A union bound over at most $(L_0+1)n^{L_0}$ choices and two signs proves the rank cap. Conditional hypergeometric concentration at each position also gives $\Delta(Q)\le4n/p$ with probability tending to one. Choose $K\to\infty$ sufficiently slowly by diagonalization.

Thus on the one sample the ordinary ranks satisfy $A\le p^{1+o(1)}$, and $\rho\ge p^{-f/c_F-o(1)}$. All $U_i$ have size $p^{\omega(1)}$. In particular the pure cuts (4) have a bound at a fixed power of $p$ on the old side, independent of the ambient deletion rank. On the new side we control cardinality relative to a power of its level. No relative maximum degree estimate is transferred to the levels. Each of the earlier repair tests may be included in §1, so that the same small old tuples admit common literal cores of each test. The tests in §1 are separate requests. The cuts in (4) use the actual absence of one joint word.

To finish by adding $v$ one needs a copy of $F$ for which the desired mixed word is present on **all** its roles. The result above restricts what can prevent this at all copies. A missing word on a smaller subset can persist even when each one-bit change has numerous witnesses. The rank bound concerns $Q$; the argument does not force any of these missing words to become present. In particular it supplies no positive general EH exponent.

## 4. Stronger conclusion on one sparse graph via a gap between sample sizes

We can put both sides of the cuts and the small ordinary ranks on **one** graph. This step uses a second sample, choosing its size only after fixing a frequent type. It does not assert inheritance by every sample size.

**Theorem.** Under the failure assumption of §3, keep $F,H,v$, the pointed tests and the two constant tests fixed. For any fixed integer $t\ge2$ there is an actual oriented induced sample $Q'$ of size $m=\lceil p^K\rceil$, with $K\ge t$ bounded in terms of the fixed data and $t$, and
$$
 \Delta(Q')\le 16m/p,\qquad \max(\alpha,\omega)(Q')\le p^{1+o(1)}.
$$
There is a constant $a_0$ **independent of $t$**, one mixed word on one set $S$ of at least three roles, and a family of at least $p^{-a_0}m^f$ actual labelled copies of $F$ with these properties:

* Every coordinate fiber at every retained tuple has size at least $p^{-a_0}m$.
* For every tuple, its specified word on $S$ has no witness in the whole $Q'$. All proper restrictions have witnesses. The simultaneous rectangles (4) hold with $Y_j$ computed in $Q'$ and $|Y_j|\ge m^{1-1/t}$.
* For each pointed test and each retained tuple, there are at least $m^{1-1/t}$ pairwise disjoint lists off that tuple, each realizing the test with **every one** of its $f$ labels in the pointed role. The list families for the different tests can be made disjoint at the same tuple. In the two repair tests these are common opposite ports and cores, with the full product property under exclusion.

One can also request one fresh list per test and one fresh vertex per $Y_j$ jointly for any $m^{1-1/t}/C$ tuples, even overlapping tuples, avoiding all their old labels, for a sufficiently large fixed $C$. This follows greedily since hitting one label kills at most one member of a disjoint list family. The fresh choices need not have prescribed mutual cross bits.

As $t\to\infty$ sufficiently slowly we have $K\to\infty$. The two sides then have size $m^{1-o(1)}$ on this same sample. No exponent in the theorem is asserted to be uniform in a growing target.

### Proof

Start with $Q$ from §3, now denoting its order by $n$ and taking the initial sample exponent arbitrarily large but fixed for fixed $t$. Write $A\le p^2$ eventually. We first explain the use of §1 at a smaller *fixed* initial exponent $B$. In the proof of §1 it suffices to have a sufficiently small fixed upper bound on $\log_n A$. Explicitly let $j_*$ be the largest test size, let $c_*$ be the minimum of one and all test exponents, let $s_*$ be the list length, $l_*=16(r+1)$ and $\gamma=1/(100(r+1)(j_*+1))$. Choose an integer $B$ so large that
$$
 2/B<\gamma,\qquad 3s_* j_* l_* /(Bc_*)<\gamma,\qquad Bc_F/(20(r+1))>3.
$$
Indeed on $n_0=\lceil p^B\rceil$ labels, each test has $k\le n_0^{3/(Bc_*)}$ eventually. All DRC steps retain at least $n_0^{1-2\gamma}$ after allowing constant factors. The bad-list proportion is still at most $n_0^{-1/8}$ and the replay union bound is $O(n_0^{1/10-1/4+2r\gamma})=o(1)$. The pivot bound costs $O(n_0^{1/10-1/2+3\gamma})=o(1)$ and the antichain size bound still holds. Thus every $n_0$-set in $Q$ contains a tuple for $F$ in the $W$ of §1, since $|W|^{c_F}>p^2$.

For such a tuple require the following finite collection of witnesses off its labels: a common list for each test, mixed witnesses on every ordered pair, and for every old label two vertices agreeing with it on the other $f-1$ labels and having each possible bit to that label. They all exist in the $n_0$-set by §1 (discard at most $f$ old labels). Let $b_*=\max(1,j_*-1)$, $d_0=2B(f+b_*+1)$, and call such a tuple good in $Q$ if each of its demands of length $b$ has at least $p^{-d_0} n^b$ ordered witnesses there.

In a random $n_0$-set, the probability of seeing even one tuple accompanied by a witness for a demand rare at that tuple in $Q$ is $O(n_0^{f+b_*}p^{-d_0})=o(1)$, by summing first over the $n^f$ old tuples and then over their rare lists. Thus at least half the random sets contain a good tuple. Double counting gives at least $n^f/(2n_0^f)$ good tuples in $Q$.

Define for $i=0,\ldots,f-1$
$$
 K_i=\left\lceil 10t(d_i+Bf+10)\right\rceil,
 \qquad d_{i+1}=(f+3)K_i.
$$
We take $n\ge p^{3K_{f-1}}$, permissible by §3. For each good tuple let $k_i$ now be the minimum size of a restriction of the desired word having fewer than $p^{-d_i}n$ witnesses in $Q$, for $0\le i\le f$. The full word has none. Constant demands and mixed pairs give $3\le k_i\le f$, and $k_i$ is nondecreasing. For some $i<f$ there is equality $k_i=k_{i+1}$. A minimizing $S$ at $i+1$ has each proper restriction witnessed at least $p^{-d_i}n$ times, while the word itself occurs fewer than $p^{-d_{i+1}}n$ times. It is mixed, and no old label in $S$ matches the word on the other roles of $S$, by the two pivot demands. Fix the most frequent $(i,S)$. This gives at least $p^{-Bf-1}n^f$ tuples eventually.

Sample $m=\lceil p^{K_i}\rceil$ labels, putting $K=K_i$. The expected number of selected tuples of this type is at least $p^{-Bf-1}m^f/2$ for large $p$. We check that the bad outcomes have probability $o(p^{-Bf-1})$:

1. No selected tuple of this type should gain a witness for its rare restriction. A union bound for witnesses outside the $f$ labels costs $O(m^{f+1}p^{-d_{i+1}})$. A witness among the other $f-|S|$ old labels requires special care. If such a label exists, its two pivot demands on the other old roles already give at least $p^{-d_0}n$ witnesses on $S$, impossible. Labels in $S$ are excluded by definition.
2. All the frequent demands and proper restrictions must retain many disjoint lists. Conditional on the inclusion of any one old tuple, expose the other positions in disjoint groups of the requisite length $b$, separately in the probability estimate for each demand. At most $O_b(m n^{b-1})$ lists meet old or previously exposed labels, negligible against $p^{-d_i}n^b$. Each group therefore succeeds conditionally with probability at least $p^{-d_i}/2$. By binomial domination (couple each trial with an independent uniform variable), the probability of fewer than $mp^{-d_i}/(10b)$ successes is $\exp(-\Omega_b(mp^{-d_i}))$. Taking a union bound over $O(m^f)$ tuples and demands is valid. These counts exceed any fixed multiple of $m^{1-1/t}$ for large $p$, since $K/t>d_i$. For a single tuple one may greedily allocate disjoint lists across the fixed tests.
3. Conditional on each sampled position, hypergeometric tails and $\Delta(Q)\le4n/p$ bound the degree failure by $m\exp(-\Omega(m/p))$. Both ordinary ranks pass by restriction, with no minimization.

The number of selected tuples is bounded by $m^f$, so the good outcomes retain at least $p^{-Bf-1}m^f/4$ tuples for some choice. Prune small fibers as in §2. Taking $a_0=Bf+3$ absorbs all fixed factors. On each surviving fiber the proper trace bank is the same for all alternative labels and the full restriction is now absent everywhere in $Q'$. This gives (4) exactly and finishes the proof.

### Limit of this conclusion

Even the case $S=V(F)$ with all other words present is not a local contradiction, as [the five-cycle example](all-proper-traces-without-cycle.md) demonstrates. What remains is to use the ordinary rank cap and the global exclusion together to prevent these simultaneous obstructions from persisting. The argument does not bound the original ambient deletion rank by the inverse degree, and does not infer a target from the presence of all one-error words.

## 5. Removing the dependence of the new widths on the requested depth

There is a useful stronger asymptotic form of §4. On a subsequence one gets $K\to\infty$ with **both** $|X_j|,|Y_j|\ge m p^{-C}$ for one fixed $C$. Here $C$ may depend on the input sequence. Moreover the entire trace table on the $f$ old roles, including every projection, is the same at every retained tuple. Every entry is either empty or has at least $m p^{-C}$ witnesses. This includes words other than the desired one. Any further fixed finite menu of induced completion tests on named subsets of the old labels may be included, with witnesses required off the full tuple. Each such test is absent or has $m p^{-C}$ disjoint completing lists if it uses at least one new role.

To prove this, start with the first samples $Q$ of §3 with $\log_p n\to\infty$. Use the good tuples from the first two paragraphs of the proof of §4, with fixed $B,d_0$. Consider every word on every subset of roles, counted outside the **full** tuple, and the extra menu. For each demand with $b\ge1$ new roles let $z$ be its number of ordered witnesses divided by $n^b$. Process these finitely many demands successively. On the current tuple family, if some fixed integer $D$ gives $z\ge p^{-D}$ on at least a $1/p$ fraction infinitely often, restrict to that subsequence and those tuples. Otherwise, for each fixed $D$ eventually fewer than a $1/p$ fraction pass the test. By diagonalization take $D\to\infty$ slowly and discard the passing tuples. This leaves $z<p^{-D}$ on every remaining tuple. Later restrictions preserve all previous pointwise bounds. Common-list and pivot demands already have their fixed lower bounds. The surviving family has density at least $p^{-C_1}$ for fixed $C_1$ by the finite number of steps.

For a projected word, any witness among the other old roles gives at least $p^{-d_0} n$ external witnesses by replaying the pivot demands. Thus the vanishing case for words also excludes internal witnesses. Take $C_2$ bounding all the fixed positive exponents including $d_0$, and $D_*\to\infty$ below all vanishing exponents (ignore this condition if there are none). Choose $K\to\infty$ so slowly that $3K\le\log_p n$ and $(f+b_{\max}+2)K+C_1\le D_*$, with $b_{\max}$ the largest demand size. Sample $m=\lceil p^K\rceil$. For the vanishing demands the cost of any realized old tuple with its completing list is $O(m^{f+b_{\max}}p^{-D_*})=o(p^{-C_1})$. The same grouped exposure as before gives $\Omega(mp^{-C_2})$ disjoint lists per positive demand, uniformly on the sampled tuples. The bound on degree and the expectation argument are unchanged. Prune small fibers again. Taking $C=\max(C_1,C_2)+3$ suffices for all the claimed lower bounds and fixed simultaneous allocations.

The common table contains both constants, all mixed pairs and both pivot variants, while the full required word is absent. Choose any inclusion-minimal missing restriction of that word. This gives one $S$ across the family, and (4) follows as before. In particular this obstruction lives on the scale of fixed powers of the inverse degree on **one** rank-capped sparse sample. The table is shared on a dense family of tuples. We have not made the family a Cartesian product or made its missing entries available.

## Finite checks

[The checker](../experiments/check_common_roles.py) tested transitivity on all 1,024 labelled graphs of order five, 23,040 ordered chains and 2,880 incomparable pairs. It also checks the five-cycle example and the finite projection used in the separate lexicographic analysis. The density, subsequence and sampling arguments above are paper proofs.

For the final sample let $p'=m/(1+\Delta(Q'))$. Then $p/17\le p'\le\alpha(Q')\le p^{1+o(1)}$ for large $p$. All fixed-power widths therefore remain fixed-power widths in $p'$, and both ordinary ranks are at most $(p')^{1+o(1)}$. This comparison does not extend to $r_J$ for general $J$.

Wolfram quantifier elimination checked the scalar error inequalities with $\gamma$ in §4 and the inequalities $K_i/t>d_i$ and $-2K_i<-Bf-1$ at the stated lower bound for $K_i$. These calculations do not certify the graph arguments.
