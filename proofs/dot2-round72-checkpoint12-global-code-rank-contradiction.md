# R72 CP12 — exact original weighted rank contradiction for a globally synchronized code system

New Rank direction, with direct old stable-witness proof (no auxiliary quotient edit, no change of optimizer). This closes one full structural obstruction class, including superpolynomially many ancient code labels.

Assume R35 original sparse sign is positive with m(N(x))≤1/p, α_u(V)=ω_v(V)=1, and proper stock floor α_u(S)ω_v(S)≥K m(S)^s where K=e^-ξ p^-ξ and s,ξ→0. Let T⊂V have m(T)=W≥p^{-c}, fixed c<1. Suppose T has a partition into n≤p^B actual nonempty token banks T_i, each m(T_i)≤1/p, with fixed B. There is a single common code label κ(x) per actual vertex x∈T such that across DISTINCT banks
xy positive iff κ(x)=κ(y).
All bits within any token bank arbitrary. The code alphabet can be arbitrarily large, with no age/size restriction.

**Theorem.** These hypotheses are inconsistent for sufficiently large p at fixed B,c. More precisely
1≥(p K/8) W^(1+s) [n(1+ceil(pW/2))]^(-s).           (C12)
The right side tends to infinity since it is ≥p^{1−c−o(1)}/constant. Hence a broad synchronized equality-code system cannot occur in the hard original owner.

Proof. Each full actual code class C has m(C)≤2/p: choose x∈C in some bank T_i; every member of C outside T_i is its actual positive neighbor, and the original sparse row and token mass each ≤1/p. Group whole code classes greedily into bins of mass≤4/p, closing each bin as soon as its mass reaches ≥2/p; at most 1+ceil(pW/2) bins. No code class split. Define actual cells T_i∩bin_j, discarding empty ones, N≤n(1+ceil(pW/2)). Any two cells with different token AND different bin have NO cross positive edge, by the hypothesized literal equality rule. In each nonempty cell S, α_u(S)≥K m(S)^s since ω_v(S)≤1 and cell is proper (if p large token mass≤1/p). Choose an actual stable witness with that lower bound, or its maximum. The bipartite cell graph between tokens and bins, an edge for each nonempty cell, has fractional matching weights x_S=(p/4)m(S) since sums at each token≤1/4, each bin≤1.

For complete elementary rounding, repeatedly take the remaining cell edge of largest weight K m(S)^s, deleting every remaining edge incident with either endpoint. At each step sum of fractional edge weights charged is≤2, and each incident deleted weight is≤the chosen weight. Therefore the sum of chosen weights ≥(1/2)Σ_S x_S K m(S)^s. Distinct chosen cells are literally anticomplete; union their actual old stable witnesses. Original global α_u≤1 gives
1≥(p K/8)Σ_S m(S)^(1+s)≥(p K/8)W^(1+s)N^-s
by convexity. This proves C12. No separate local prices, no fake quotient graph, no loss depending on actual alphabet size or least atom. The same proof works with only the implication that distinct tokens and distinct codes cannot have positive cross edges, provided each code class mass is independently ≤2/p (otherwise the row argument for that bound needs the reverse implication). Approximate wrong-sign errors are not covered unless they are actually paid/deleted while preserving this cell system.

## Why this matters but does not close arbitrary cycles

CP05/CP09/CP11 explain the emergence of rectangular pairwise sign relations or physical defects. Individually rectangular positive interfaces may have DIFFERENT labels κ_ij(x) for each other bank j. If all those ports synchronize to one common κ, C12 gives a strict original stable-rank violation, even when every atomic component is ultra-ancient and there are too many raw codes to union bound. But two-shore rectangularity does not imply globally synchronized code; inconsistent pair-specific token/parity cycles are the remaining hard regime. One cannot arbitrarily choose a common code without losing actual wrong-sign emptiness. Need either force such synchronized code or extract/pay an actual mixed-profile defect on the SAME fixed history. This checkpoint is a true original-rank contradiction for a broad structural class, not a proof of the required universal implication.
