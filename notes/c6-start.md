# Erdős–Hajnal for the induced six-cycle

**Status:** OPEN in this project. The local characterization below is proved, but it does not give a polynomial bound on homogeneous sets. No novelty or Lean verification is claimed.

## Target

Find a fixed real constant c > 0 such that every nonempty finite simple graph G on n vertices with no induced C₆ has max(α(G), ω(G)) ≥ nᶜ. Do not assume that G also excludes the complement of C₆.

## Starting points in the literature

- Chudnovsky, Scott, Seymour and Spirkl, [Erdős–Hajnal for graphs with no 5-hole](https://doi.org/10.1112/plms.12504), Theorem 1.9: the pair {C₆, complement of C₆} has the Erdős–Hajnal property. This is not the single-forbidden-graph claim.
- Huang, Zhou and Zhou, [The Erdős–Hajnal property for paths](https://arxiv.org/abs/2611.01963): a preprint proving the property for every path. The path result does not itself settle C₆.
- Bucić, Fox and Pham, [Equivalence between Erdős–Hajnal and polynomial Rödl and Nikiforov conjectures](https://arxiv.org/abs/2403.08303): a route through polynomial-size dependence on the density parameter rather than through exact homogeneous pairs.

## Elementary characterization by opposite vertices

For distinct nonadjacent x,y, let X = N(x) ∖ N(y) and Y = N(y) ∖ N(x). Then G is induced-C₆-free if and only if for every such pair x,y and all independent subsets A ⊆ X and B ⊆ Y, the sets N(a) ∩ B, for a ∈ A, are linearly ordered by inclusion.

**Proof.** If the sets for a,a′ are incomparable, choose b adjacent to a but not a′ and b′ adjacent to a′ but not a, both in B. The six distinct vertices in order x,a,b,y,b′,a′ form a cycle. The missing chords follow from the independence of A and B, exclusive neighborhood membership, the two missing cross-edges, and nonadjacency of x,y. Conversely, in an induced six-cycle x,a,b,y,b′,a′, take its opposite vertices x,y and the two independent pairs {a,a′}, {b,b′}. These violate nesting. ∎

### What the characterization gives and what it does not

If |A|, |B| ≥ 2, the characterization yields a cross-pair with no edges or all edges of sizes at least ⌊|A|/2⌋ and ⌊|B|/2⌋. Order the rows in A by inclusion. If the row at index ⌈|A|/2⌉ has at least ⌈|B|/2⌉ neighbors in B, use those neighbors and the upper rows. Otherwise use its nonneighbors and the lower rows.

This corollary assumes independent A and B are already available. It cannot alone justify finding them of polynomial size in an arbitrary induced-C₆-free graph. The exact global bottleneck is to use the simultaneous constraints for many opposite pairs without assuming large independent sets in advance.

## First checks

1. Investigate whether one can coordinate these nested orders across multiple roots, or find a genuine induced-C₆-free example that defeats a proposed compatibility statement.
2. Keep the sparse and dense sides separate when testing a polynomial Rödl strategy. Complementing the host complements the excluded graph.
3. In Lean, start with the local equivalence above; this is a bounded six-vertex statement, not a proof of the global estimate.
