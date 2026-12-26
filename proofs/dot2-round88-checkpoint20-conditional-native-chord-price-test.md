# R88 CP20 — Same-history conditional original-price gain forces a genuine closing native chord

**PARTIAL.** Integrates R87 CP08 true price packet clipping, R88 CP16 exact original native tree law, and R35 (2). The explicit sufficient price bound is not yet a universal optimizer consequence.

Let i,j be nonadjacent positions of a genuine stationary signed tree on disjoint actual banks, P its physical law. Freeze every other actual label in a history h. The true two conditional priors ν_i^h,ν_j^h are independent by tree factorization. Request an additional sign e on these SAME positions. Let w=u for red, v for blue (the witness sign opposite the desired chord). At each h define κ_h as maximum true sign flow with marginals≤ν_i,ν_j and cap ν_i(x)ν_j(y)/max(w_x,w_y) on sign e only. Let G_i(h) be optimal log-price gain E_{ν_i} log(a_i/w) on exact conditional support for the witness-sign feasible price a_i; likewise G_j. Both ≥0. R35 exact proper comparison supplies G_i(h)≤B_i(h), with B as in R35 (2) on old prior μ (the other rank gain nonnegative).

### 1. Conditional original rank invoice implies real capacity
For any R≥1, on each history,
 exp(−G_i−1/(eR))+exp(−G_j−1/(eR))≤1+R² κ_h.
Indeed draw independently saturated Nash witness packets at optimized prices a_i,a_j (true actual stable sets in red case, actual cliques in blue case). Thin each included label with probability min(1,R a_x/w_x). Before thinning original price feasibility implies E_ν(w/a)≤1 via the actual saturated Nash witness law. Expected retained old rank Eν min(w/a,R) is at least exp(−G−1/(eR)): Jensen on log and log(t/R)≤t/(eR) when t≥R. Inclusion after thinning ≤Rν/w. A min cut for optimal κ consists of deleted source/sink labels with total ν cost and surviving sign-e pair capacity, summing to κ. Remove the indicated labels at expected old-rank cost≤R times deleted ν mass. Remove the lighter old-price endpoint of every remaining sign-e conflicting pair between the two witnesses; expectation ≤R² times surviving cut cap by independence of the two REAL conditional packet draws and min(w_x,w_y)/(w_xw_y)=1/max(w_x,w_y). Remaining union is one actual witness with total old rank≤1. This proves inequality and charges each deletion at most once in the upper bound. No local prices enter the final union.

For R=1, sharper result: χ_x=ν_x w_x/a_x is subprobability, complete it by cemetery. D(ν||χ)=G. Pinsker gives Eν min(w/a,1)≥1−sqrt(G/2). Same physical cut argument yields
 κ_h≥1−sqrt(G_i(h)/2)−sqrt(G_j(h)/2).
Hence Jensen in history gives
 E κ ≥ R^−2 [2 exp(−1/(eR)−(E B_i+E B_j)/2)−1]_+,
and near-unit bound using E G above. For E B_i+E B_j≤2log2−ε (0<ε≤1), choose R=max(1,4/(eε)), giving Ω(ε³) correct chord mass; small measured total gains give nearunit.

### 2. Original conditional entropy and actual composition
The expectation of R35 B_i is exactly
 sD(Q_i||m)+s I(X_i;N_i)+ξ E_h log(p y_{suppν_i}(ν_i))+ξ(1−pE_{Q_i}θ)−η,
where Q_i=original node prior, N_i=actual tuple of adjacent labels, and H other labels; Markov property gives I(X_i;H)=I(X_i;N_i). By conditional independence of neighbors given X_i, I(X_i;N_i)≤Σ I(X_i;X_j). CP16 row-relative cap in both directions gives, for incident edge e,
 I_e≤log T−E_e log max(w_e(x),w_e(y))−max(D(Q_i||μ_i),D(Q_j||μ_j)).
A broad blue reset of CP16 costs O(δ) in mutual information. No general hard-regime upper bound below 2log2 follows; atom-power viability alone does not bound this old score.

Integrate optimal actual γ_h per history. This gives a TRUE extra-cycle joint law: all old faces containing at most one of i,j dominated by P; full tuple cap ≤P/ max(w_i,w_j) on actual requested sign. Simultaneous all original signs and distinctness. More generally let I be an independent position set of original tree and J any forest of new signed chords on I. Conditional on the common outside h, original law on I factors. Choose γ_e for each e, root each new forest component and execute sub-Markov transition γ_e(x,·)/ν_parent(x). Running marginals≤ν_i by induction. Kill on missing mass. Union bound gives total conditional mass≥1−Σ_e(1−κ_e(h)); full law dominated ∏ν_i times ∏_e1/max(w_e). Integrate h exactly once. This can add a noncactus and arbitrarily high-treewidth collection of cycles, but NOT general chord graphs with cycles in J. It also needs measured small gain budgets for each incidence, not assumed in general (no new claims of exact marginals after killing).

Audit: R88 glue lane proved; root checked clipping direction, max-flow cut, original rank union, entropy chain, and sub-Markov composition. Dependencies R87 CP08; CP16 4e9e567; R35 56fa40b; sources 94e3962,2fa5536,3118cc2,02608ab. Exact remaining gap: arbitrary cyclic h-conditioned required capacity or strict original price bound forcing it, not scalar pairwise availability.
