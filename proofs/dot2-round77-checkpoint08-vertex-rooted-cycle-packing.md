# R77 CP08 — literal cycle packing and exact stationary vertex marginals

Dependencies: R35 LOG, R77 CP07 (alternating cycle escape), CP02 (diffuse exact ports). Input branches Dot1 b91313e, Dot3 396be03, Astra d4c0d12, Grok 02608ab. This checkpoint does not equate vertex marginal control with full face control.

## Theorem (nearfull physical vertex-capacitated alternating cycle packing)
Fix h>=3 and 0<=A<a<1. Let U be actual original stock with r=m(U)>=p^-A, partitioned into at most p^B actual cells of mass <=1/p. Then for sufficiently far hard R35 parameters a nonnegative weighting z_C of literal SIMPLE 2h-cycles, each alternating actual red/blue and contained in TWO distinct cells, exists with
   b_x=sum_{C contains x} z_C <= m_x,
   sum_x b_x > r-p^-a.
Here all other physical chords remain free. All labels in each cycle are distinct. No local reoptimization.

Proof. Start with residual capacities c_x=m_x on U. While there is an actual such cycle C within W={x:c_x>0}, assign weight min_{x in C}c_x, subtract this from its 2h capacities, and retain the cycle. Every step saturates at least one actual label, so this finite procedure terminates. If sum_x c_x>=p^-a at termination, then actual m(W)>=p^-a. Apply CP07 on W and its inherited actual partition with input exponent A'=a and any fixed a' strictly between a and 1 (same B). Its nearfull flow has strictly positive mass on allowed real pairs of cells, so W has the required actual cycle. Contradiction. Thus uncovered capacity <p^-a. No selected labels outside U or dummy endpoints are used.

## Exact stationary rooted cyclic law
For every selected C and each of its 2h vertices x, assign mass z_C to the tuple starting at x, taking the unique red cycle edge first, then alternating blue/red until back at x. There is one red and one blue designated cycle edge incident to each point. For each fixed role j, the map x -> vertex j is a permutation of this cycle (composition of the two perfect matching involutions). Consequently EVERY coordinate marginal of this one physical law is precisely b_x. Its total mass b=sum_x b_x>r-p^-a, and after normalization the unaries are b_x/b. Each tuple has exactly the required alternating signs, same start/end physical vertex at closure, distinct intermediate labels, and its bank pair is recorded on that tuple. This is actual simultaneous cyclic return, not gluing separate flows with identical marginals.

This also gives, for any actual source set S, root mass sum_{x in S}b_x>=m(S intersect U)-p^-a. In particular broad prescribed root subsets of U cannot avoid all rooted alternating cycles (the other bank may depend on the root). Every role enjoys this same unary bound.

## Precise limitation
This greedy packing is a vertex-capacitated hypergraph packing, not a fully atom-power capped joint law. A single chosen cycle may have mass comparable to a singleton, much larger than the product of its proper-face atom factors. It also does not force any chosen pair of banks, any already pinned multi-vertex history or any additional chord. These are not cosmetic: CP13 demonstrates why same unaries alone cannot force a new prescribed cycle. Next: rooted *per-port* restriction and a genuinely capacity-capped hyperedge packing via structural removal. General Cyclic Consistency remains OPEN.
