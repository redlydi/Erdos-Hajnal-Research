# Dense-side target: clique-tipped arrays in prism-free graphs

This is a sufficient certificate, not a proof of its existence. It extends the blocked prism-free array argument in [the stitching note](dot2-c6-polynomial-stitching.md).

Let J be induced-prism-free. Let a₁,…,a_t form a clique and let B₁,…,B_t be disjoint w-vertex blocks, disjoint also from the tips. Each tip a_i is complete to B_i and anticomplete to each B_j, j≠i. The union of the blocks has no triangle meeting three distinct blocks: such a triangle together with its three tips would be a prism.

For any vertex v in a block B_i, its neighbors in distinct blocks B_j, j≠i, are pairwise anticomplete across blocks. A cross-edge would make a forbidden three-block triangle with v. For θ>0 let a block B_j with j≠i be heavy for v if it contains more than θw neighbors of v.

**Certificate.** For any integer R≥1, either some vertex has ≥R heavy blocks and their neighbor sets form R pairwise anticomplete sets of size >θw, or, if t≥16R, there is an induced set U satisfying

    m = floor(t/(8R)),   |U| ≥ mw/4,   Δ(J[U])/|U| ≤ 4/m+4θ.

Indeed, in the second case choose m of the t blocks uniformly. Given any selected block, every vertex in it has probability ≤(m−1)(R−1)/(t−1)≤mR/t≤1/8 of having a heavy link to another chosen block. Remove all such vertices. Some choice loses at most mw/8 vertices. Discard blocks with fewer than w/2 remaining, keeping at least m/2 blocks. In the retained union, each vertex has degree at most w+(m−1)θw, giving the displayed bound.

**Criticality and the remaining construction.** In a product-c-critical graph on n vertices set R=ceil((n/(θw))^c). The first outcome is impossible: in the anticomplete sets the independence numbers add, and each set S has α(S)ω(J)≥|S|^c>(θw)^c. Therefore, for θ=y²/8, the certificate produces a y²-sparse U if t≥128R/y². If also w≥y^A|Z| for fixed A and all blocks lie in the initial set Z, then |U|≥y^A|Z|. Such a construction at the appropriate scales would let the density-squaring iteration go through, choosing the initial mass power ρ≥A.

The standard sparse comb supplies **independent** tips, not a clique. With independent tips, a triangle on three blocks gives a net (a triangle with three pendant edges), not a forbidden prism. Even the number of blocks guaranteed by the general sparse array lemma is too small to substitute here without a further argument. Thus both the tip pattern and the width-length tradeoff must be justified. The second team's unconditional C₆ goal remains open.
