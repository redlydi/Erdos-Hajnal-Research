# Round 35 · Independent logical audit and reproducible finite checks

**PARTIAL.** This is a separate adversarial check by the same researcher, working alone. There is no independent human review or Lean formalization. The [main proof](../proofs/astra-round35-strict-overlap-full-optimization.md) specifies all asymptotic statements. Equations below refer to that file unless otherwise indicated.

## 1. What the price tests establish

The original feasible weights on one graph are kept throughout. For proper $T$, substitution gives
$$
 {\cal L}(T,\rho;u e^f/A_T(f),v e^g/C_T(g))
 =\mathbb E_\rho(f+g)-\log A_T(f)-\log C_T(g)-B_T(\rho).
$$
Thus a strict excess really is a positive score on that proper graph. A positive left-hand gain below the allowed $B_T$ is insufficient. On the full support the comparison level is $\eta$. At a fixed prior the two price maximizations separate, but the prior and the support must match. In (6) the auxiliary probabilities can differ between the two signs only because they are dual variables for separate price optimizations. The primal prior is identical.

**A minimum-size joint increase.** Take three vertices with only edge $12$, uniform prior and $u=(1/2,1/2,1/2)$, $v=(1/2,1/2,1)$. Both budgets and all rooted denominators are one. Raising only vertex 1 or only vertex 2 by any factor $x\ge1$ changes the normalized stable log objective by $\frac13\log x-\log((1+x)/2)\le0$, by the derivative. Raising both by a factor two changes it by $\frac23\log2-\log(3/2)>0$ since $4>27/8$. No stable set contains both, so the true cost is $3/2$ only once. The normalized new weights on the two endpoints are $2/3$, and on the isolate $1/3$. Two labels cannot have this property for a joint increase on both labels by the same factor, since that is uniform scaling. Enumerating all eight labeled three-vertex graphs with the original constant stable weights divided by the independence number gives precisely the three single-edge graphs for this doubling test on adjacent marked endpoints. This is a test of the price mechanism. The initial weights do not maximize the prior objective in this example.

**Positive local changes can cancel as a common change.** On a triangle use the three edge restrictions oriented cyclically with equal mixing weights, baseline clique weights $1/2$ and prior $(3/4,1/4)$ along each edge. Every individual optimum improves the log price by $\log(3^{3/4}/2)>0$. The average prior is uniform and so is the mean of the three saturated baseline edge vectors, giving common gain zero by (6). The stable baselines one are already optimal. Three different two-element supports with cyclic overlap require at least three labels. Giving each slice its own change would give the wrong answer for a common price. This example uses prescribed nonuniform priors. Section 2 gives the separate uniform conditional-prior example.

**Curvature.** At an active tie the one-sided maximum row slope is used on a short interval. Wolfram differentiation of $-s(m+zh)\log(m+zh)+(m+zh)\log((u+zk)(v+zl))-\xi\log(y+za)$ gave $-sh^2/m-k^2m/u^2-l^2m/v^2+2h(k/u+l/v)+\xi a^2/y^2$. The row contribution appears once in the objective. The proof of (9) restricts to directions killing all active rows first. A vanishing first derivative at fixed weights does not justify moving to unrestricted coupled second derivatives. If a direction increases some tight budget it is inadmissible.

**Normalization of a global price.** For rooted baselines $f_i$ is the same extra log multiplier at a shared label, but $u_i/d_i(T_j)$ can depend on $j$. For an actual single multiplier on the original $u_i$ use the unrooted version of (6), (15), (22). The two formulations have different offsets. None permits replacing the stable witness on $T_j$ by a different witness for each term of $f$. A barycenter lying in both Minkowski sums proves zero *common* extra value. It need not give zero separately in every part.

## 2. Exact thirteen-vertex certificate

Here we give the full argument for Theorem 6, including a finite integer certificate for the small restrictions. Let $G$ have edges on differences $\pm1,\pm3,\pm4$ modulo 13. Multiplying by two interchanges the signs. The neighbors of zero form a six-cycle in order $1,4,3,12,9,10$. Thus there are no cliques or stable sets of size four. Each sign is six-regular, each edge belongs to a triangle, and the two ranks are three in cardinality. Translations of either kind of triple give exact matched laws at uniform weights $u=v=1/3$ and uniform prior. The uniform active mixture has every entry $6/13$.

For a nonempty proper induced support $T$ we verify
$$
                  \sum_{i\in T}(a_i b_i)^{7/6}\le1                 \tag{A}
$$
for all feasible nonnegative price vectors. Indeed a maximum occurs at vertices of the two rank polytopes by separate convexity. If either has a zero, restrict to their smaller common positive support and use induction (empty gives zero). Hence only pairs of all-positive vertices are needed. At a positive vertex of a budget polytope on $n$ labels, $n$ linearly independent tight witnesses are necessary. They are all inclusion-maximal, since all coordinates are positive. If all maximal sets have size $h$, the constant solution $1/h$ solves every tight system. Thus it is the only possible positive vertex, and may safely be included even if the equations have deficient rank. Otherwise solve every $n$-row subsystem, discarding the singular, nonpositive and infeasible results. All rows have size at most three.

The following table gives the complete integer upper certificate for (A). The columns count representatives under $i\mapsto ai+b$ with $a\ne0$, those with enough rows in both signs, those with nonempty candidate sets in both signs, and the largest upper sum after rounding each power up to integer millionths. A nonsquare multiplier exchanges both polytopes, preserving the product test.

| Order | Representatives | Enough rows | Both lists | Upper sum in millionths |
|---:|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 | 1000000 |
| 2 | 1 | 0 | 0 | 0 |
| 3 | 3 | 0 | 0 | 0 |
| 4 | 7 | 0 | 0 | 0 |
| 5 | 10 | 1 | 1 | 992130 |
| 6 | 14 | 0 | 0 | 0 |
| 7 | 14 | 1 | 1 | 922923 |
| 8 | 10 | 4 | 0 | 0 |
| 9 | 7 | 6 | 1 | 860969 |
| 10 | 3 | 3 | 2 | 866319 |
| 11 | 1 | 1 | 1 | 880092 |
| 12 | 1 | 1 | 1 | 924492 |
| 13 | 1 | 1 | 1 | 1001533 |

The last row concerns the full graph only. Here is a standalone reproduction using exact rational and integer arithmetic. The inner comparison for an upper millionth $j$ of $(a/b)^{7/6}$ is $j^6 b^7\ge10^{36}a^7$. The elimination uses only nonzero pivot row operations.



```python
from itertools import combinations as choose
from fractions import Fraction as Fr

D = {i*i % 13 for i in range(1,13)}
def reps(n):
    seen = set()
    for S in choose(range(13),n):
        if S in seen: continue
        for a in range(1,13):
            for b in range(13):
                seen.add(tuple(sorted((a*i+b)%13 for i in S)))
        yield S

def rows(S,bit):
    F = [set(A) for r in range(1,4) for A in choose(S,r)
         if all(((i-j)%13 in D)==bit for i,j in choose(A,2))]
    return [tuple(int(i in A) for i in S) for A in F
            if not any(A < B for B in F)]

def solve(B):
    A = [list(row)+[1] for row in B]
    for i in range(len(B)):
        j = next((j for j in range(i,len(B)) if A[j][i]),None)
        if j is None: return
        A[i],A[j] = A[j],A[i]
        p = A[i][i]
        for j in range(len(B)):
            if j==i or not A[j][i]: continue
            q = A[j][i]
            A[j] = [p*x-q*y for x,y in zip(A[j],A[i])]
    return tuple(Fr(row[-1],row[i]) for i,row in enumerate(A))

def verts(R,n):
    if len(set(map(sum,R)))==1:
        # The uniform vector is a safe upper enumeration in this case.
        return {(Fr(1,sum(R[0])),)*n}
    out = set()
    for B in choose(R,n):
        x = solve(B)
        if x and min(x)>0 and all(sum(t for t,b in zip(x,r) if b)<=1 for r in R):
            out.add(x)
    return out

def ceilpower(x):
    lo,hi = 0,10**6
    target = 10**36*x.numerator**7
    while lo<hi:
        m = (lo+hi)//2
        if m**6*x.denominator**7>=target: hi=m
        else: lo=m+1
    return lo

for n in range(1,14):
    alln = checked = live = high = 0
    for S in reps(n):
        alln += 1
        R,T = rows(S,False),rows(S,True)
        if min(len(R),len(T))<n: continue
        checked += 1
        A,B = verts(R,n),verts(T,n)
        if not A or not B: continue
        live += 1
        high = max(high,max(sum(ceilpower(x*y) for x,y in zip(u,v))
                            for u in A for v in B))
    print(n,alln,checked,live,high)
    if n<13: assert high<=10**6
assert 13**59993>9**70000
```

Since $t=s+\xi=6/7$ and $y_T(\rho)\ge\max_i\rho_i$, every proper score is bounded by
$$
 tH(\rho)+\mathbb E_\rho\log(a_i b_i)
 \le t\log\sum_{i\in T}(a_i b_i)^{1/t}\le0
$$
by (A). For full support, the maximum open row of either sign is at least $6/13$ by averaging the 13 rows against the uniform index, for every prior. Optimize $\sum(a_i b_i)^{1/s}$ by separate convexity again. For a pair with a zero this sum is at most one by (A) and $1/s>7/6$. For an all-positive vertex pair both vectors must equal $1/3$, as all maximal witnesses have size three. The feasible constant pair gives $13\cdot9^{-1/s}>1$ by $13^{59993}>9^{70000}$. Hence log-sum gives the optimum on $V$ at uniform prior, with score $s\log13-\log9+\xi\log(13/6)>0$. This proves the claimed minimum-order property over all induced subgraphs and all priors. The finite rational enumeration supplies the indicated bounded inequality only. The optimization argument handles the continuum of priors.

**Checks of the literal tables.** At $a=0,b=1$, the unrestricted common cell is $\{4,10\}$ and the zero cell is $\{6,7,8\}$. Restrict the donor domain exactly as in the two rows of Theorem 6. The open rows at $6,7,8$ are, respectively,
$$
 \{2,3,5,7,9,10\},\quad\{3,4,6,8,10,11\},\quad\{4,5,7,9,11,12\}.
$$
The second table gives two actual triangles $10,6,7$ and $4,7,8$ with a shared apex candidate $7$. Every nonempty subrestriction of either base edge has individually optimal rooted prices. Their common extra gain is zero for every positive mixture in (6). This does not imply $G_T=0$. On a base edge it is $\log(9/2)$. The example is outside the limiting scales, with common-donor centers. It refutes the proposed unrestricted inference from overlapping triangle restrictions to a positive $\Delta$.

In the first table, each pair of requested arms has a joint physical witness. Their intersection is empty. A binary contact table with that property requires at least three eligible rows since a nontriple row can witness at most one of three pairs. Exhaustion of the ordered tables on one, two, three and four rows gives respectively $0,0,6,132$ with every pair and no triple. This is minimality of the **contact table**, without claiming minimum optimizer order. Wolfram separately checked both three-row tables, the common-donor neighborhoods, the $6,7,8$ adjacency matrix, the 26 clique triples and their incidence rank 13, and the score $0.001124267398175014\ldots$. The sparse-sign branch is tied, which is why the lower bound on $y$ checked both signs.

## 3. Low income and the price of a failed construction

The old mass $n(x,F)$ in the main file uses $m_y/u_y$. No power of $m_y$ replaces it in a cold test. In the proof of (10) the allocation uses the smaller kernel with denominator $\max(u_i,u_x)$. It is only in the final domination of a constructed measure that $1/\max(u_i,u_x)\le1/u_i$ is used. Reversing this step in a cut proof would be invalid.

The stopping partition is computed with one residual law per source **after all allocations**. The dual program (14) is a new way to obtain a large actual source of small rank. It cannot be obtained by dividing the original source rank by its width. The final supply is a submeasure of mass at least $1-l_*$. Deleting the bad part of its normalized law removes at most $1/(R_* e_*)=e_*$, giving the original mass estimate in (11). The stable packet and the fixed maximum stable set in its failed class are combined as whole sets. On an edge the cheaper-endpoint cost is bounded in expectation by the actual sum used in §3. Duplicated deletions reduce that cost. $R_*v_*=p^{-1/16}=e_*^2$. No two failed classes have their stable ranks added directly.

The partition comparison includes the entire unused complement with its own active load. The sign of $\pi(T)$ in the upper bound is negative. The error in (12) is $O(p^{-\gamma}\log p)$, smaller than $\min(1,b_L/t)$ since $b_L=p^{-o(1)}$. If $t$ were smaller than any fixed inverse power, failure could not occur, so in the failure branch the small additive errors in (11) are $o(t)$. A source of large cardinality can have very small original rank. Formula (13) does not rule this out. If $\log(t/b_L)$ is large, the second price bound need not even tend to zero.

**A numerical limit, not a graph.** For $P=\log p$ let $\xi=P^{-1/2}$ and $s=P^{-3/4}$. Then $b_H/t\to0$. Taking $k=3$ and fictitious class costs all $2b_H$ makes their exponential sum tend to three, so the scalar inequality (12) alone does not contradict small costs. In the actual graph such costs would require the original rank trims and compatible full price laws. Round 34 Theorem 2 passes the rooted inequalities but fails the true comparison by a factor $41/40$ on one type. It still cannot be used as an example of a true optimizer. Neither this scalar test nor the finite graph disproves the asymptotic implication.

## 4. Single thin wing and the trace argument

**The hereditary hypothesis.** The proof of (17) needs an absent $H_0$ with repeated copies of $F=H_0-v$ in the relevant marker priors. The finite-age choice in the entropy program ensures this by minimality of the list of present types, with a large enough finite horizon. Merely belonging to an arbitrarily chosen proper hereditary class does not license saying that its $F$-free subclass has the required exponent. Theorems 1, 2 and 5, and the zero- and two-thin parts of Theorem 4, do not need that input. There is no transfer of witnesses between owners.

**Width and selection.** The copy estimate holds uniformly for each fixed polynomial domination exponent. Its exponent $P_0$ is independent of that domination exponent because the maximum-degree deletion uses $p^{-1-o(1)}$ on every fixed power scale. The cutoff on remaining mass is applied to actual subsets, and the replay encodes only the recorded labels. For a fixed list the remaining sample positions are tested unconditionally against the final deterministic set. One must not assume their independence conditional on that list actually being produced.

The extraction averages the bad tuple mass against the $r$th power of the admitted marker probability. Losing only one expected factor here would not pay for normalization by the $r$th power. The opposite-bit steps use unconditional iid trials on the initial restricted class before testing for an induced $F$. Reordering the labels of $F$ preserves the exact copy probability. The resulting two errors are pointwise on the final marker class. Removing the overlap from the larger donor stock loses at most $2p^{-6}$ of that stock. This argument allows arbitrarily many separated traces within the two nearly constant patches' complement.

In (21), no prior product assumption is imposed on the two original markers after selecting a slice. $b$ is fixed, and $\tau$ is exactly the conditional law of the other marker, bounded using (4). The factor $m_x$ is used once for the common apex after dividing the other two measures by $m_x$. The joint mass exceeds $2p^{-2}$ since the worst displayed exponent is $1+3/8+3/32<2$. The two-thin moment similarly uses $2+3/8+5/32<3$. These exponents follow from $\lambda\le1$ and $\gamma\le1/32$ and were also checked symbolically. Wrong guard bits are removed before any normalization and before conditioning on success. A sum of ordinary per-arm success probabilities would not give these estimates.

**The residual window is genuine at the parameter level.** For fixed $L>H$, choose $a>\log(64)/(L-H)$ and put, for large $P=\log p$,
$$
 s=a/P,\qquad
 \xi=(\log P-\log\log P-Ha-\log 100)/P .
$$
Then $s/\xi\to0$, $b_H/t\to100$, and $b_L/t\to100e^{-(L-H)a}<2$. This shows why enlarging the original exponent without recalculating the income is invalid. The example only concerns scalars. No graph with both necessary rank conditions is inferred. Conversely the two low-rank trims in (18) have both signs of maximum conditional degree at least $p^{-o(1)}$ in all their polynomial subsets by (16). This permits a slow decrease of both degrees. It does not assert a fixed positive density.

**Triangle weights.** The normalization $b'_j/Z$ uses actual current mass, not the initial $S_z$ throughout. On $\mu_{T_j}$ the active correction is $\pi(T_j)/w'_j$ in the exponent. The factor two counts both orders of one edge at fixed center. Averaging over centers counts the ordered triples in $\mathcal T$ without a new independence claim. When testing only a common price increment, the rooted price on each different $T_j$ must be retained or the unrooted baseline version must be used. The lower bound on triangles and the upper bound $p^{-2}$ can both hold. There is no proof that an averaged distance in (7) exceeds the gap in (22).

## 5. Multiple roles and exclusions

**Rectangle quantifiers.** In Theorem 7 the $n$ samples per column are drawn separately, using the original measure without conditioning on a tiny event. Given all these labels the simultaneous acceptance test factors by the different marker coordinates. This is where a product marker prior matters. Requiring $n$ repeated successes bounds the exceptional mass by $p^{-nD_2}$ while the total mass is at least $p^{-nD_1}$ in expectation. The later cost is $mkP_1$ in the exponent, since every coordinate can lose a factor $p^{P_1}$ on every column. The choice of $n$ pays this cost without depending on the new conditional density exponent in the copy estimate.

For the next column, a panel has one list per coordinate. The induced $F$ events across lists are independent before checking donor intersections. The prefix vector determines the tested donor set by intersection, independent of the order of the prefixes. The union bound must be over all such vectors with an unexposed next coordinate. If the chosen list has no remaining opposite bit, its completed copy already extends at the current donor. When no rectangle is found and each test keeps the required fraction, at least one of the lists is completed. This is one induced extension in a single marker bank. No assumption about induced signs *between* different banks was used.

**Singleton words.** For Corollary 8.1 the initial classification by true widths is a joint event $E$. Conditioning directly on $E$ could destroy the product. Instead take an independent reference tuple for each tested coordinate and restrict to the product of passing classes. The expectation of the joint surviving probability is exactly $\int_E\prod_i r_i(a_i)\,d\rho$. Each factor has a lower bound after deleting the small part of $E$ with poor conditional probability. The resulting product need not lie inside $E$. The broad words use only the residual polynomial probability of $E$, and the physical sign tests are run afresh on the final product. The common target excludes only a fixed number of neighborhoods in addition to $D^c$. Even if a reference label is used by a variable marker, it is only an auxiliary test. It is not counted as another output vertex.

**Return kernels.** At a fixed $x$, summing the singleton-marker measures first gives each singleton donor mass $l_*m_z$ on $N(x)\cap W$. Thus the pre-filter laws justify the independent draws used for extra signs within that group. After the sign filtering the same independence is not asserted. A forbidden cross edge involving a broad donor is a separate issue. For instance in a six-label corner keep all the required bits and toggle the edge between the $11$ and $10$ donors. With just these labels and one eligible apex the same three contacts persist and one choice violates a requested negative bit. This is a minimum-order signed-table test since two guards, three different words and an apex require six labels. Such a toggle is not a transformation of an optimizer.

**Projection test.** Every retained donor coordinate costs $m_y/u_y\le K^{-1}m_y^{1-s}$ up to a fixed power. When the donor is omitted the corresponding conditional mass must be summed before applying the power bound. In particular $\sum_y m_y^{1-s}$ need not be bounded by a fixed power of $p$. Sorting by atom size gives a simultaneous continuation order. It does not show that any specific next pinned variable is viable, nor that all prescriptions for a later relaxed lift hold. With a fixed frozen history one must supply a prior bound on the pins separately to project them diffusely.

**Finite stress tests.** The following counts used exact arithmetic.

* For every one of the $511$ nonempty subsets of $\{0,1,2\}^2$ under weights $(i+1)(3-j)/36$, and every one of the $255$ nonempty subsets of $\{0,1\}^3$ under weights $(i+1)(2-j)(k+1)/27$, compute $a=\rho(E)$ and $r_i(x)=\rho(E\mid X_i=x)$. The exact sum $\sum_{x\in E}\rho(x)\prod_i r_i(x_i)$ was at least $(a/2)(a/(2l))^l$ in all $766$ cases.
* Use two two-label marker banks and three donors. Enumerate all $8^4=4096$ choices of marker neighborhoods on the donors. For columns $11,10$ and two samples apiece, all $3^4$ ordered sample choices per table left a Cartesian product or the empty set. Summing its cardinality over samples gave $\sum_{a,b}|V_{11}(a,b)|^2|V_{10}(a,b)|^2$ throughout.
* These tests verify finite counting identities. The graph-theoretic guarantees, the occurrence of $F$, and the parameter limits are proved separately.

## 6. Related branch checks and boundaries

* [Dot-1, weighted payment §§2,5](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md) charges actual cross conflicts and protects pivots on distinct cells. Its starting cardinality optimization and law differ. The present proof uses the entropy owner's original matched marginals and a direct cheaper-endpoint calculation. The required full network of banks for Dot-1 has not been produced.
* [Dot-2, stationary transport](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-stationary-coded-transport.md) coarsens small coordinate fibers and pays actual edge exclusions under its own hypotheses. Neither identical unconditional marginals nor a sequence of positive steps implies a common direct hit. [The union calculation](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-three-wing-integral-rank-payment.md) requires the same cold source. Here each failed part is charged separately through its legal score. [Private usable returns](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-usable-private-returns-and-reverse-fans.md) require a truly near-full external scope. Restricting them to a previously chosen narrow common-hit stock would be unjustified.
* [Dot-3, actual Hall fan and erasure](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-erasure-to-real-external-apex-round47.md) obtains negative guards by a posterior estimate on a real single-donor kernel. We never use that estimate to flip either private bit. The [frozen tests](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-frozen-tests-and-conditional-rigidity-round47.md) give exact modules on a local support. They do not imply modules on $V$. The [redundant-wing model](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-redundancy-with-literal-wings-obstruction-round47.md) lacks the inherited floors.
* [Astra 33](../proofs/astra-round33-strict-overlap-closure.md) and its [audit](astra-round33-independent-audit.md), [Astra 34](../proofs/astra-round34-strict-overlap-final-attempt.md) and its [audit](astra-round34-independent-audit.md) distinguish inherited, rooted and fully optimized tests. Neither random construction is used as a genuine owner. The active-row cancellation, signs, source costs and scan charges needed here were verified in the main proof. No asymptotic random-construction assertion is a premise of the new positive results.

**Verdict.** The remaining implication is that every failure of the physical law on the actual owner must exceed a true variational budget. The paper gives specific tests, two necessary small-rank sources, and a trace argument with an explicit range. It neither proves the implication in full nor constructs a counterexample to it at the required asymptotic scales.
