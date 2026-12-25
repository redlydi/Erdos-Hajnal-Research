# R81 CP10 — two-cut joint exclusions, exact conserved codes and stability obstruction

PARTIAL. Physical disjoint banks with positive fixed priors b_i and exact common-unary flows for both signs as in R70 CP05. No use of local reoptimization. R81 CP02/06/07 are the actual path and parity ingredients.

## 1. Two missing words force a conserved physical code

Fix cycle word w and two cut seams i,j. Assume w and its double flip at i,j are both absent. Remove the two cut seams; sample the two literal desired-sign path components independently (all intermediate path vertices real). Denote their legal records U=(A,...,B) and V=(C,...,D). Every literal legal pair of records satisfies
R_i(D,A)=1-R_j(B,C),
where R means agreement with the demanded sign. Otherwise the records give either w or its double flip, both prohibited. This conclusion holds pointwise on *all* legal paths, not just the supports of a chosen flow.

Define the A-code as the vector (R_i(D(v),a)) over all legal V; the B-code is (1-R_j(b,C(v))) over the same list. They agree on every legal U. At every intermediate physical x, every feasible prefix can concatenate with every feasible suffix through x. Such prefixes and suffixes exist by the exact path flows. Consequently the code is uniquely determined by x, and every literal desired edge on a shared path seam connects equal codes (append supported prefix and suffix). The same construction on V gives codes for its component. Both connector bits are constant on cross products of code classes and are complementary matrices. The true desired flows preserve one code mass distribution q on every bank in the same path.

If a shared seam demands blue/nonedge and either endpoint prior satisfies b<=D m, then opposite red edges are complete between distinct code classes. Original sparse closed-row radius 1/p implies product cross-code mass 1-sum q_c^2<=D/p. If D/p<1/2 there is a dominant code of mass >1/2. At a cut connector, the actual red and blue exact common flows must transport that mass to two disjoint corresponding sets of target codes, each of mass >=q_dom. Impossible. The same argument applies to any dominant code without the ordinary diffuseness assumption. Thus in this regime w OR the designated double flip has a literal realization. This is stronger than a two-cut density veto but does not choose which word.

## 2. Why arbitrarily small saturation deficits do not yield exact parity

On each of h>=3 disjoint banks use K equally weighted levels, each with l>=3 phase labels and uniform weights. Across each oriented seam between different levels, desired bit iff increase of level. Within each level the desired relation is a permutation; choose identity on h-1 seams and a single l-cycle on the last. All other within-level pairs are opposite. Both signs have exact shared-unary couplings: use the desired permutation and a disjoint cyclic shift for the opposite. A full desired ring would have constant level and a fixed point of the net phase shift, impossible. Each desired product density is (K-1)/(2K)+1/(Kl), so two-cut deficit is (1-2/l)/K, arbitrarily small. Yet every supported level SCC has period hl, not 2h: exact balanced parity classification of CP07 cannot be inferred merely from small deficits. For h=3, make all desired signs red and all within-bank bits blue; graph is triangle-free, since any red triangle must meet all three banks and would be a desired ring. This is fixed-H pair-interface obstruction, not a hard full LOG optimizer counterexample.

## 3. One-step comparison under literal coupling swaps

In the setting of CP07 near-saturation, let (x,y),(x',y') be independent actual seam records. On the event S that both swapped cross arcs are literal desired, exchange the targets. Event S is symmetric, so the resulting pair still has exactly the same marginals and is supported on desired arcs. Applying CP07 two-cut one-step invariance to original and swapped couplings, using triangle inequality with the same independent neighboring record, bounds the expected on-S row/column disagreement by 4 epsilon (epsilon bounds the two deficits). This is a true physical profile constraint, with no assertion the swapped law satisfies the original native point cap. The exact countermodel above explains why this approximate invariance alone cannot force a positive cyclic diagonal.

## 4. Context and next step

Read with Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 and R81 CP07. Need replace exact/ordinary conditions by same-owner old-price bounds in ancient cofibres. Pure code cuts may have substantial conditional b mass but vanishing old m mass. They are not automatically affordable original-rank contradictions.
