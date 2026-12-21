# Round 44 independent audit — finite exact countermodels and asymptotic scope

**REFUTED:** the literal claim “under full original optimality, every pinned or even whole-domain nonreturn with all pairwise arm successes violates the original rank budget,” when stated with no limiting or quantitative assumptions.

**OPEN:** the asymptotic fixed-role extraction on a normalized hypothetical Erdős–Hajnal counterexample with the hard s,xi,lambda→0 and thin-atom hypotheses. No listed finite model is an Erdős–Hajnal counterexample.

## 1. Strongest whole-domain finite countermodel, exact full original score

Let G=Cay(Z/13,{±1,±5}), a triangle-free 4-regular graph. Take a=0, b=4 and the whole physical donor domain D=V minus {a,b}. The actual literal words and guard-negative centers are

    W11={5,12}, W10={1,8}, W01={3,9}, W00={2,6,7,10,11}.

In the displayed order of W00, the actual contact flags to W11,W10,W01 are 011,110,110,101,101. Therefore each pair of arms is jointly possible on a real single apex, all wings are nonempty, and no apex sees all three wings, even with arbitrary donor-donor bits. There is no scope truncation, no nominated-law omission, and no deletion required for zero witness mass.

Choose s=13/16, xi=1/48, t=5/6. Uniform mu, u=1/4 and v=1/2 are the full optimum, p=13/4. The following independently rerun integer certificate concerns the actual proper induced supports. If a pair of price polytope vertices has a zero product at any label, restrict to its smaller common positive support and use induction. Separate convexity of sum(uv)^(6/5) justifies considering pairs of extreme feasible prices. Connected bipartite supports have sum uv<=1, since if theta is uniform on [0,1] the label i in the first part can be included at theta<v_i and j in the second at 1-theta<v_j; edge feasibility prevents any adjacent co-selection. Weighted stable feasibility gives the claim. Disconnected supports split according to their real old stable budgets a_i with sum a_i<=1 (the clique constraints lie in components), then sum a_i^(6/5)<=1. At all-positive clique extreme prices on a connected nonbipartite triangle-free support, active edge equations have each component nonbipartite (otherwise a small alternating direction exists), so the only possibly all-positive extreme is 1/2. All-positive stable extreme prices come from n independent rows of actual inclusion-maximal stable sets. If all rows have the same size, the only possible all-positive vertex is constant. Otherwise solve every possible n-row system exactly, discard singular, nonpositive and infeasible systems.

Using translations and affine multipliers {1,5,8,12}, this gives the checked integer upper sums, rounding each term up to a millionth via z^5 d^6 >= 10^30 a^6 for (a/d)^(6/5):

| order | reps examined (connected nonbip.) | mixed row systems | highest upper millionths |
|---:|---:|---:|---:|
|5|2|0|947325|
|6|6|0|0|
|7|17|2|815304|
|8|21|22|931776|
|9|18|1001|956220|
|10|7|1859|931695|
|11|3|31824|939636|
|12|1|0|989640|

Zero at order six means no surviving all-positive vertex pair beyond the inductive proper supports. See [exact runnable JS](../experiments/dot1_round44_cayley13_certificate.js) (integer Gaussian elimination and rounded exact inequalities). Every proper score is therefore <=t log sum(uv)^(1/t)<=0 since y_T>=max atom and -log max atom<=H. On the full graph all maximal stable sets have size 4, every maximal clique size 2, both checked literally. At exponent 1/s the all-positive vertex pair is uniform and beats every boundary candidate because 13^13>8^16; on a proper support 1/s>=1/t and uv<=1. Maximizing over the real prior by log-sum and averaging the 4-regular and 8-regular sign rows gives y>=4/13 for every prior. The uniform prior and prices realize both extrema and give positive score. This is a genuine full original minimum-order positive owner in its induced hereditary class.

## 2. A p→infinity family that still misses the required hard scaling

Let G=C_(2k+1), k>=3. Its full stable-set polytope is the nonnegative vectors with all consecutive pair sums <=1 and coordinate sum <=k. Proof: an all-positive extreme point needs at least 2k tight distinct edge equations even if the global sum is tight. All consecutive tight equations yield the infeasible all-half solution; exactly 2k yield a path with sum k+a>k. A face with a zero coordinate is the edge polytope of disjoint paths plus the sum inequality, the latter redundant since its integral vertices are stable sets of the cycle. Integrality on paths follows from the same threshold bipartition decomposition used above. By finite LP duality, feasible stable prices are dominated by a convex combination of edge indicators, the constant 1/k and zero. The opposite price polytope has integral stable-set vertices or the uniform all-half vertex, from the tight alternating-path equations. Therefore the largest sum(uv)^(1/s) is max(1,(2k+1)(2k)^(-1/s)). For log(2k)/log(2k+1)<s<1 and 0<xi<1-s, the uniform prior and prices u=1/k, v=1/2 are the full positive optimizer; every proper support is bipartite and has score <=0. In particular these are exact, not nominated old optimizers. Guards a=0,b=2 leave common word {1}, private words {2k} and {3}, true eligible apex set {4,...,2k-1}; the common label has no eligible neighbor because its only neighbors are the two fixed guards. Even p=(2k+1)/2→infinity is insufficient by itself. Here s→1, xi→0 with lambda=s/xi large and atoms ~1/p, NOT the hard normalized limit.

In particular C6 itself cannot be a positive original optimum for t<1: it is bipartite, and its actual feasible prices give sum uv<=1 and score<=0. This distinction is essential before calling any computational C6 fixture a full positive optimizer.

## 3. Exact Paley13 zero-cost parity and two diagonals

In the previously independently certified full Paley13 original optimizer (positive differences ±1,±3,±4; u=v=1/3), use banks A=(0,1), B=(2,3), C=(4,11), D=(5,12). On AB,BC,CD,DA the genuine complete positive sign matrices are respectively swap, swap, identity, swap, so the closed product is swap. All four arcs have a precisely stationary actual 1/2–1/2 conditional matching under the actual old/native cap 3/4 per pair. Yet beta=tau=0, with even both diagonals free. The numeric packing–deletion inequalities are respected; only the leap from absence to original rank violation is refuted at this scale.

In the same certified optimizer take A=(0,1), B=(2,3), C=(5,6), D=(10,11) and required signs on AB,BC,CD,DA,AC,BD equal (+,+,-,+,-,-). All six correct-sign 2×2 tables contain a true perfect matching, so all six give exact stationary old pair laws at the native cap. No fully signed quadruple exists. Dropping, respectively, any single test allows (0,2,5,10), (0,3,5,10), (1,2,6,10), (0,3,6,11), (1,2,5,10), (1,2,6,11). For the actual AC endpoints (1,6) both required arm paths exist, through B=2 and D=11, but their OTHER diagonal is wrong. Thus one cannot apply an endpoint missing-arm coloring as if both diagonal tests were independent. Our new numerical pair-group deletion theorem still holds.

For a separate pinned-donor obstruction in whole ambient D, fix a=0,b=1 and actual donor labels q=10,p=9,r=11 in words 11,10,01, respectively. Their positive supports on true guard-negative centers {6,7,8} are {6,7},{6,8},{7,8}. All three pairwise actual returns exist but there is no pinned joint return. This last finite example is only for pinned donor labels; its whole unconstrained wings do have a joint return. The Cayley example in §1 removes that caveat.

All these finite claims can be checked by the recorded actual label tables. Exact blowups cannot silently propagate them to the hard optimum: the previous primeness theorem rules out nontrivial exact modules in a positive minimum order owner. No asymptotic floor is refuted. More generally with ordinary maximum degree D, greedy coloring yields sum u<=D+1, and v<=1, so a positive score requires log(D+1)>(1-t)log p by entropy log-sum. Thus fixed-degree exact examples cannot have p→infinity and t→0.

There is also a same-owner refutation of transferring WHOLE-bank ranks to fixed pivot fibers: Paley13 banks A=(0,1,2), B=(3,4,5), C=(6,7,10), D=(8,9,11,12) request six nonedges. Their complete-bank old clique incomes are (2/3,2/3,1,1), every pair sum >1, and all pair native uniforms are feasible (real Hall cuts). Nevertheless no quadruple exists since the actual old owner's independence number is three. Among allowed AC endpoints only (2,10) has both arms, with exact pivots B={4},D={8}. Both conditional ranks are 1/3 and their required BD nonedge is false. This checks the precise distinction in (44.11), not a violation of the original score.

## 4. Arbitrary-complexity residual obstruction, even with exact matched old witnesses

Use F_q for q even, affine points split A,C by their first coordinates in two actual halves, and nonvertical lines split B,D by their slopes into two actual halves. Keep the four true positive incidences. On each interface uniform conditionals are exactly matched: each point sees q/2 lines and each line meets q/2 points in the corresponding banks. Actual endpoints from the two point halves have different first coordinates; their unique connecting line lies on exactly one of the two arms. There is therefore no square at all, even if S is the whole endpoint product. The residual color can be pseudorandom with no broad monochromatic rectangle. For its red direction graph the centered eigenvalues are q-|red slopes| or -|red slopes| (sum of the parallel-line incidence matrices on additive characters), so cut discrepancy is O(q sqrt(|X||Z|)). For the true incidence matrix, the Gram matrix on points is qI+J minus the within-first-coordinate all-ones blocks. On bank-centered vectors the mixing norm is at most sqrt(q); hence broad raw cuts still have the prescribed expected scale. The full graph is bipartite and regular, and old u=1/q², v=1/2 have actual matched stable and clique laws under uniform mu. This is NOT a full positive optimizer, and fails the needed original score conditions. Its role is to rule out reasoning based solely on exact unaries, robust ordinary local cuts and a forced low-complexity endpoint coloring.

## 5. Independent checks and first open step

Verified algebra of original energy bound (44.1), both finite sign matrices, actual maxflow/deletion raw-coordinate grouping, and explicit Cayley integer prices. Wolfram independently simplified the scalar mixed two-price optimum identity to zero; not used as a proof of the graph theorem. The remaining asymptotic question is to force the measured original score slack or actual pivot packet sufficient to pay every low-cost destructive deletion, on the same prespecified physical roles. None of the examples is an Erdős–Hajnal counterexample.
