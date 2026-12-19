# Dot-2 follow-up: stitching arrays and a dense-side obstruction

Six GPT‑6.2 Astra Ultra agents worked on this pass. This note records a second proof attempt and separates structural theorems from the open global step. [First pass](dot2-c6-polynomial-round-01.md).

## 1. Deterministic stitching in C₆-free graphs (proved)

Let (A_i,B_i), i=1,…,k, be mutually disjoint pairs of nonempty sets, with |B_i|=w. At least w/2 vertices of B_i have at most e|A_i| nonneighbors in A_i; call them D_i. Across distinct indices assume symmetric β-sparsity between any two of their blocks: every vertex in one block has at most β times the other block's size in neighbors into the other. Assume 2e+3β<1 and 16k²β≤1.

For any stable I_i⊆D_i and I_j⊆D_j, the bipartite graph between them is a chain graph. Otherwise the endpoints of an induced 2K₂ across them have two in each block. Choose a vertex in A_i adjacent to both own endpoints and missing both distant ones, then a vertex in A_j with the corresponding incidences and not adjacent to the first chosen vertex. The union bound excludes at most (2e+3β)|A_j| at the second step, and no more at the first. The resulting six vertices induce C₆.

Now choose a sequence of stable sets. With p=1/(4k), let X_j consist of the vertices of D_j with ≤p|I_i| neighbors in each already chosen I_i; take I_j a maximum stable set in G[X_j]. For each earlier i, at most βw/p vertices violate its bound, by summing degrees from I_i into B_j. Hence |X_j|≥w/4. The neighborhoods in I_i of the later I_j are nested, so their union has size ≤p|I_i|. For each i, remove the neighbors of all the original later I_j. This removes at most a quarter of I_i, so the resulting union is stable and has size at least (3/4)Σ α(G[X_i]).

In a product-c-critical host on n vertices this contradicts criticality when (3/4)k(w/4)^c≥n^c, since α(G[X_i])ω(G)≥(w/4)^c. As a check on the application: the revised [Nguyen–Scott–Seymour, Lemma 6.1](https://web.math.princeton.edu/~pds/papers/density3/paper.pdf#page=12) applied to a y-sparse induced Z of order ≥y^ρn either gives the desired y²-sparse subgraph of order ≥y^36|Z|, or supplies this array with β=y^(1/6), e=y² and w≥2^(-144)y^72|Z|. For y≤2^(-300), truncate to k=floor(y^(-1/12)/4)≥y^(-1/12)/8. Then 16k²β≤1, and the product bound is at least (3/32)2^(-146c)y^[-1/12+(72+ρ)c] n^c > n^c if ρ≥36 and c≤1/[24(72+ρ)]. This is an independent short argument after Lemma 6.1 for the known sparse orientation; it does not prove the dense orientation.

## 2. What transfers to the prism-free complement (proved, not sufficient)

Between two disjoint cliques in a prism-free graph, any union of rows of the bipartite adjacency matrix is already the union of at most two rows. In an inclusion-minimal cover, each row has a private column. Three private row-column pairs would form two triangles with exactly the three matching edges of a prism.

Apply the same greedy thinning from §1, but take maximum cliques C_j of X_j instead of maximum stable sets. The union of the neighborhoods of each later C_j into C_i uses at most two rows of size at most p|C_i|. Hence we retain mutually anticomplete cliques each of size ≥ω(G[X_i])/2. It follows that α(G)≥k and, in a product-c-critical host, κ(G)≥(k/2)(w/4)^c/α(G). The denominator α(G) cannot simply be dropped, so this is not the additive bound from the first orientation.

A stable-set stitching analogue of §1 is false for arbitrary prism-free arrays, even if all the dense pairs are perfectly complete. Let H be a triangle-free host on k vertices with α(H)=o(k), for arbitrarily large k. Such hosts follow by sampling a graph on N vertices with edge probability N^(-2/3)/4, deleting one vertex per triangle, and bounding independent sets of size O(N^(2/3) log N) by the union bound. There are fewer than N/2 triangles with probability bounded away from zero by Markov, so this holds for the remaining k≥N/2.

Replace each vertex i by an independent B_i of size w. Replace each edge of H by a bipartite graph of maximum degree ≤βw in both directions with no empty cross-rectangle whose sides have size at least ceil(w/k). For each fixed k choose any β∈(0,1/(16k²)], then take w sufficiently large: independent edges with probability β/2 meet the degree bound by a Chernoff and union bound; the probability of some empty such rectangle is bounded above by 2^(2w)(1−β/2)^(ceil(w/k)^2) per pair of blocks. Put an independent A_i of size w adjacent to all B_i and to no other vertices. This graph is triangle-free, hence prism-free, and satisfies the array conditions. Any independent I can meet at least ceil(w/k) vertices in at most α(H) of the B_i, because these indices must be independent in H. Thus |I ∩ (union B_i)| ≤(α(H)+1)w=o(kw). This disproves the direct stable-set stitching analogue without criticality; the construction itself has a polynomial stable set.

## 3. A separate exact matching route in the original graph (proved, conditional utility)

Let M be an induced matching and let X be an exterior set of s≥2 vertices in an induced-C₆-free graph. For each matching edge give a vertex a partial sign when it sees exactly one endpoint. If two vertices have opposite signs in two coordinates, they must be adjacent: the two edges of the matching plus those vertices, if nonadjacent, induce C₆. Thus any two opposite two-coordinate profile classes are completely joined.

Suppose t≥ε^(-2) edges each have both signs represented by at least εs vertices. Restrict to those t edges and write r_xy for the number of conflicting coordinates of the pair {x,y}. We have R=Σ r_xy≥t ε²s²≥s², so Cauchy gives Σ binomial(r_xy,2) ≥ R²/(2s²) ≥t²ε⁴s²/2. For each coordinate pair the sum comes from two products of opposite profile class sizes. There are t(t−1) such terms, so at least one product is ≥ε⁴s²/2. Each factor is ≤s, giving a complete pair of two disjoint sets each of size ≥ε⁴s/2. It remains to guarantee enough balanced matching edges in a quantitatively useful region of a critical graph.

## 4. Independent evidence and next gate

- Sparse-side agent: specialized Lemma 7.2 using the revised author version, and gave the direct array stitching argument.
- Dense-side agent: private-witness compression, true-twin barrier, and proved abundance of fixed binary twin expansions by Cauchy and Turán. Twin expansions of C₆ alone cannot force a prime prism.
- Prism agent: deletion threshold, lexicographic extraction obstruction, and exact induced-matching profile lemma.
- Direct agent: degree-moment inequality in product-critical C₆-free graphs and almost-pure-pair estimates. For the former, in an m-vertex induced subgraph of max degree D the mean degree is ≤21D²/m+4(3/4)^(1/c)n. This still has an absolute floor and is for the original orientation.
- Quantitative agent: exact two-colour Paley-power density profile and an independent audit of the cube benchmark.
- Audit agent: independently checked the revised sparsification source, deterministic stitching, deletion, Paley energy, and degree-moment estimate; derived a complementary rooted near-prism certificate. No Lean check of these notes was run.

The next gate is to derive a polynomial-scale certificate in the prism-free orientation that uses more than unrooted motif counts or the symmetric sparse array alone. No independent proof of the C₆ case or of the general Erdős–Hajnal conjecture is claimed.
