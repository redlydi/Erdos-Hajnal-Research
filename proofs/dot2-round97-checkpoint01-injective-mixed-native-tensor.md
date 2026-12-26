# R97 CP01 — injectivity of the one mixed native tuple law

**PROVED, partial relative to complete Cyclic Consistency.** Under exactly R96 CP04 (final mixed-sign extension 91552756ce3a4fce5fbf91a69efb5e32fd0633d1), for each fixed d and each fixed sign vector e∈{red,blue}^d the same near-full actual product-stock sublaw may additionally have ALL 2d physical labels pairwise distinct. This holds for arbitrary actual U⊂V^d, with total deficit ≤p^{-B} for any fixed B, original joint native product cap and both common marginals retained. This strengthens the physical tuple interface without a lower bound on least atom. It still does not assert arbitrary cross-coordinate signs or identify repeated roles.

## Proof
Use the coordinate auxiliary clone graphs from R96 CP04. There are n_a=floor(N m_a) clones over physical a. Let e^{(j)}_{ab} be the number of chosen clone edges between a,b in coordinate j's prescribed sign graph, so for a≠b,
e^{(j)}_{ab}≤N L m_a m_b/max(w_j(a),w_j(b)),
where old w_j=u for red, v for blue. Both w_j≥K m^s; the clone graphs never connect same physical labels. Perform the pruning as in CP04. Before the final maximal tensor matching, delete the following bad row tuples from the surviving clone lift of U.

1. Delete any tuple repeating a physical coordinate label. For any i≠j the count is ≤Σ_a n_a² N^{d−2}, divided by N^d at most Σ_a m_a²≤M. Sum over pairs.
2. Delete any row tuple whose j-th clone, for some i≠j, has a coordinate-j graph edge to ANY clone belonging to the physical fiber of its i-th label. For fixed physical a at i and b at j, the number of eligible j-clones incident to an a-clone is at most e^{(j)}_{ab}. The number of bad tuples of this type is therefore at most n_a e^{(j)}_{ab} N^{d−2}, even before pruning. Summing and dividing by N^d gives
Σ_{a,b} L m_a² m_b/max(w_j(a),w_j(b))
≤ (L/K) Σ_a m_a^{2−s} Σ_b m_b
≤ (L/K) M^{1−s}.
No native row-sum bound was used. This is a deterministic actual fiber-count estimate.

The extra lost product mass is at most choose(d,2)M+d(d−1)L K^{-1}M^{1−s}, superpolynomially small under the original hierarchy (L fixed polynomial). Choose the internal CP04 error parameters for B+1 if necessary, so all losses total ≤p^{-B}. The remaining tensor graph still has every independent set of measure ≤δ by Tóth. Match it, orient both directions, and project as CP04. Each row is physically injective. For a matched pair x,y a diagonal equality x_j=y_j is impossible by the actual sign clone edge. For a cross equality x_i=y_j with i≠j, the j-clone of x has an edge to a clone of x_i in that coordinate, exactly excluded by step 2. Thus all 2d labels are distinct. All diagonal signs and the old product caps are unchanged (we have only restricted the graph before matching). QED.

## Status and dependency audit
CP04 independently re-audited PASS, including Tóth Theorem 3 for mixed products, exact clone counts and pruning. This new injection step was derived by independent audit lane and checked by coordinator. CP04/R35 original prices only; no LOGCARD. At starting HEADs: Dot1 39c6ae42d78bd8cdae7ce689d92522b9349c1917, Dot3 7b594b8b1c670ebc06a59b54809d9a16449003d1, Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## First unpaid implication
For actual unwanted red offdiagonal x_i y_j, the analogous deletion must eliminate j-clones with an edge into ANY fiber in the original red neighborhood of x_i, not just into the one equal-label fiber. The estimate becomes L Σ_{a,c,b:red(a,b)}m_a m_c m_b/max(w_j(c),w_j(b)), which need not be small merely from m(N(b))≤1/p: the remaining total native factor can be superpolynomial. This CP genuinely resolves distinctness but not arbitrary induced-sign cleaning. Aim for H-specific rank contradiction or a construction that pays these wider fiber deletions in the original prices on the actual tuple stock.
