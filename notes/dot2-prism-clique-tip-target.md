# Dense-side target: clique-tipped arrays in prism-free graphs

This is a sufficient certificate, not a proof of its existence. It extends the blocked prism-free array argument in [the stitching note](dot2-c6-polynomial-stitching.md).

Let J be induced-prism-free. Let a₁,…,a_t form a clique and let B₁,…,B_t be disjoint w-vertex blocks, disjoint also from the tips. Each tip a_i is complete to B_i and anticomplete to each B_j, j≠i. The union of the blocks has no triangle meeting three distinct blocks: such a triangle together with its three tips would be a prism.

For any vertex v in a block B_i, its neighbors in distinct blocks B_j, j≠i, are pairwise anticomplete across blocks. A cross-edge would make a forbidden three-block triangle with v. For θ>0 let a block B_j with j≠i be heavy for v if it contains more than θw neighbors of v.

**Certificate.** For any integer R≥1, either some vertex has ≥R heavy blocks and their neighbor sets form R pairwise anticomplete sets of size >θw, or, if t≥16R, there is an induced set U satisfying

    m = floor(t/(8R)),   |U| ≥ mw/4,   Δ(J[U])/|U| ≤ 4/m+4θ.

Indeed, in the second case choose m of the t blocks uniformly. Given any selected block, every vertex in it has probability ≤(m−1)(R−1)/(t−1)≤mR/t≤1/8 of having a heavy link to another chosen block. Remove all such vertices. Some choice loses at most mw/8 vertices. Discard blocks with fewer than w/2 remaining, keeping at least m/2 blocks. In the retained union, each vertex has degree at most w+(m−1)θw, giving the displayed bound.

**Criticality and the remaining construction.** In a product-c-critical graph on n vertices set R=ceil((n/(θw))^c). The first outcome is impossible: in the anticomplete sets the independence numbers add, and each set S has α(S)ω(J)≥|S|^c>(θw)^c. Therefore, for θ=y²/8, the certificate produces a y²-sparse U if t≥128R/y². If also w≥y^A|Z| for fixed A and all blocks lie in the initial set Z, then |U|≥y^A|Z|. Such a construction at the appropriate scales would let the density-squaring iteration go through, choosing the initial mass power ρ≥A.

The standard sparse comb supplies **independent** tips, not a clique. With independent tips, a triangle on three blocks gives a net (a triangle with three pendant edges), not a forbidden prism. Even the number of blocks guaranteed by the general sparse array lemma is too small to substitute here without a further argument. Thus both the tip pattern and the width-length tradeoff must be justified. The second team's unconditional C₆ goal remains open.

## Another genuine restriction: rooted C₆ clones

Let J be prism-free with h=max(α(J),ω(J)) and L labelled induced C₆ copies on n vertices. There is a rooted copy c₀,…,c₅ whose true- and false-clone classes of each vertex all have size ≥floor(L/(24hn⁵)). A true clone of c_i has its adjacencies to the other five vertices and is adjacent to c_i; a false clone has the same adjacencies to the other five and is nonadjacent to c_i. Both classes use only outside vertices. To prove the bound, fix an ordered embedding of the other five and let T be its extension set. At most hk vertices of T have degree less than k inside T, by the greedy stable-set bound within the set of low-degree vertices. In the complement at most hk have fewer than k nonneighbors. Summing over six choices of the missing vertex and at most n⁵ roots per choice rules out at most 12hkn⁵ originals. The 12 clone cells are disjoint: distinct vertices of C₆ have unequal adjacency profiles outside that pair.

Let A be the true-clone class of c₀, B the false-clone class of c₁, and Z either clone class of c₃. For every z∈Z, its neighbors in A and B are completely joined across the two sets. If a and b from those neighbor sets were nonadjacent, the triangles {c₀,c₁,a} and {c₂,b,z} would have precisely the cross matching c₀b, c₁c₂, az. Thus for any η>0 either a vertex has at least η|A| and η|B| neighbors respectively, giving a complete pair on those sizes, or at least |Z|/2 vertices are each η-sparse toward one fixed class A or B. This is rooted information, absent from raw counts of C₆. It still yields only two blocks, while the certificate above needs a quantitatively long array.

## Why a witness graph on its own does not order the blocks

In a dense-pair array, call i,j witnessed if an internal edge of B_i and an internal edge of B_j are the two disjoint rungs of an induced square (the remaining square edges go between the blocks). If both edges consist of good own-block vertices, their opposite private roof sets in A_i,A_j form an anticomplete pair by prism-freeness. A large clique of witnesses could therefore stitch many A-blocks by intersecting the roof constraints. But the witness graph can be arbitrary.

For any finite graph K on k indices, choose w≥max(1,2Δ(K)). Make A_i an independent w-set. Make B_i a w-set with one vertex-disjoint private edge per neighbor j in K, and no other edges. Join A_i completely to B_i. For each ij∈E(K), link the two private edges dedicated to this pair by exactly two joining matching edges, making an induced square. No other cross edges occur. Every B-vertex has at most one neighbor in any other block, so cross sparsity is at most 1/w. The witness graph is exactly K. The resulting graph is prism-free: every triangle uses one A_i vertex and one internal edge of B_i. For two disjoint triangles from different indices an A-vertex has zero neighbors in the other triangle; for triangles from the same index it has two. Neither case allows the required cross perfect matching. The union of the A_i is itself independent, so this is not a critical counterexample, only a barrier to treating witness graphs as a restricted hereditary class.
