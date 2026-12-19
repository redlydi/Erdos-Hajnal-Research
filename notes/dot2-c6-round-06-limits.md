# Round 6 companion — inherited alternatives and separating examples

Scope: prism-free complement only. Nothing here proves the general density-power step.

## 1. Balanced complete pairs do not solve the high-bank reduction

Let A be complete to B. For an induced domain W=W_A∪W_B, every maximum clique decomposes as C_A∪C_B with maximum cliques on the two sides. A vertex of W_A outside C_A misses exactly as many tips of the combined clique as it misses in C_A. For balanced maximum clique numbers, this renormalizes the relative missing allowance by only a constant. Iterating balanced joins for log(1/y) levels with the existing raw pair extraction of relative widths y^D would lose y^(Ω(log(1/y))) mass. At the opposite extreme, an exact pair with ω(A)≤pω(B) gives |A|≤p^(1/c)n by inherited criticality alone; this is below the bank width in the useful high/low parameter regime. Wide high banks must therefore arise from genuine inner-shore incidences rather than balance alone.

There is a quantitative constraint even for exactly balanced joins. If no local maximum clique has a bank of h exterior vertices missing at most a p fraction of its tips, put t=floor(pω(A)/(1−p)). Assume t≥1. Any union B′ of t stable sets in B has ω(B′)≤t, and all its vertices outside the combined maximum clique C_A∪C_B′ are high for that clique inside A∪B′. Hence |B′|<h+t. In particular χ(B)>t|B|/(h+t), by using largest color classes (or interpreting the all-classes case separately). More strongly, take independent random stable sets t times from an optimal fractional coloring distribution on B, normalized by χ_f(B). Their expected union has mass ≥|B|[1−(1−1/χ_f(B))^t]. Therefore if h+t≤|B|/2, then χ_f(B)≥ t |B|/[2(h+t)]. The same holds for A. Thus at sufficiently thin high-bank thresholds, comparable wide exact shores must have genuinely large fractional chromatic-to-clique gaps. This is not a proof that suitable χ-bounded shores occur.

## 2. All-scale small degree from low to high banks

The private-contact argument of [round 5](dot2-c6-round-05-cuts-and-obstructions.md#4-a-genuinely-inherited-highlow-bank-exclusion) gave for low b and a high bank Y
     
    Δ(  complement J[N_Y(b)]  ) ≤ n(3y^A)^(1/c)
     
when the low and high cutoffs are both y^A. This says more than the earlier use of a greedy clique in that bank. If |N_Y(b)|≥y^L n for any fixed L, its complement is y^K-sparse for any prescribed fixed K provided A/c−L>K and y is small. Choose Kρ_original>L, where ρ_original is the fixed mass exponent of the already proved opposite (original C₆-free) sparse orientation. Then this is a qualifying sparse original seed. If y^K is already below the terminal scale, use greedy independence and |N_Y(b)|≥y^L n≫n^c at nonterminal ambient y (take c(L+1)<1). Thus with c sufficiently small the low-to-high cross degree is <y^L n **at every scale**. This uses the opposite orientation as a black box, not a proof of it anew.

It is not by itself a square or a power step. High-bank peeling still finds only O(y^(−1+A)) banks for the controlled residual cost, while the vertex count inside an individual bank can dominate the maximum degree of the union. One-way small degrees also do not give a simultaneous near-full exact cut.

## 3. Several nearly lossless pure cuts, and the synchronization gap

For adjacent private roots u,v put U=N(u)∖N[v], V=N(v)∖N[u]. Let (A,B)⊂U and (C,D)⊂V be true complete raw pairs of common width w, with cross max degree at most βw between their frame indices. If A−C is empty it already gives a full-width anticomplete pair. Otherwise fix an actual edge ac, and take B′=B∖N(c) and D′=D∖N(a), each of width at least (1−β)w. They are anticomplete: an edge bd would give triangles u,a,b and v,c,d with exactly the matching uv,ac,bd. This is a nearly lossless replacement for the balanced y⁴ cuts when the **same private-root context** can be imposed. Applying to all four orientations of such a frame pair costs O(βw) per block and removes complementary opposed support entries; having suitable private roots across many prescribed frame pairs is not guaranteed.

A related rail test uses an actual matching on A_i−A_j of length >4(e+β)w. It forbids an induced square with two internal rungs on B_i and B_j: fix its four vertices, discard matching entries not seeing their two own corners or hitting remote corners, at cost ≤4(e+β)w. An untouched matching edge and the four square vertices form a prism. Hence in the other rails adjacent rows with incomparable traces force their two opposite trace differences to be anticomplete. This is a restriction on real edges that survives arbitrary subsequent subsets. It is not true that every raw shore can be purified as though it were stable; mixed-source triangles can pick up extra edges inside a raw shore.

## 4. Why macro expansion is not by itself a replacement for heredity

Fix a small δ∈(0,1/2), take a random bipartite graph R on k+k indices with edge probability k^(δ−1), and write d=k^δ. With positive probability its maximum degree is ≤2d and every subset of one side of size s has at least C min(k,ds) neighbors on the other. Indeed for any fixed s≤k/d this neighbor count is binomial with expectation at least a constant times ds, and the exponential Chernoff failure wins the union bound over binomial(k,s), since d≫log k. Larger sets follow by monotonicity at s≈k/d. Combining the two sides gives the analogous bound with changed absolute constant for arbitrary index sets. The quotient can be taken connected by the same expansion and absence of large separated bipartite cuts (this is not needed for the example below).

Replace each index by an equal m-vertex clique, taking the complete joins of R as quotient edges. The result is prism-free (the prism is prime and R is bipartite), with z=2km and max degree at most (2d+1)m. Use y=(2d+1)/(2k), so ky²=o(1). For A in the blow-up, the set of occupied quotient cells has size at least |A|/m; all vertices of its neighboring cells outside A belong to the boundary. Thus
     
    |N(A)∖A| ≥ C′ min(z,d|A|)−|A|.
     
For |A|≤y^a z this is ≥y^(−λ)|A| for k large when a>λ and δ>λ(1−δ), including all lower width bands. Nevertheless every y²-sparse S obeys |S|≤2k(y²|S|+1), since its intersection with each clique creates internal degree. Thus |S|≤4k and by taking m large there is no square contraction at **any fixed polynomial relative width**. Moreover a stable anchor set meets each clique cell in at most one vertex; vertices in a fixed cell outside the anchors have identical traces on it. Hence there are at most 2k different exterior trace labels, far fewer than the large polynomial code needed for the direct P₄-viral criterion.

This example is not product-critical. There is a pure anticomplete family of k old clique cells, so κ(G)≥km. If a hypothetical whole-host inequality κ(G)<z^c held, the heredity ratio of a proper cell would be κ(K_m)/m^c < (2k)^c/k, far below 1. Macro expansion and no-contraction do not replace the inherited bound; the opposite-shore actual witness argument must use it in a different way.
