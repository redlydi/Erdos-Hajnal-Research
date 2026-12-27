# R136 CP03 — one-rank-only actual contraction of either age orientation

**PARTIAL.** Direct full-score attack, final worker return. For ANY actual joint red old-rank matching F of Astra6 with stable S and stable Z0, row ρ u_q, col≤u_z, split actual arcs by u_q≤u_z or u_z<u_q. Keep orientation of greater matching mass (at least half, ties arbitrary), directing smaller old-price endpoints to larger old-price centers (centers lie entirely in one of the two stable sets). This avoids requiring a single age orientation globally.

For each literal leaf j independently assign to a center i with probability F(j,i)/u_j, with F transposed for opposite direction. Valid because both original row and col≤u_j. Every assigned leaf has u_j≤u_i. Center load L_i of assigned old u weight has expectation μ_i^load≤u_i and E L_i²≤u_i E L_i+(E L_i)^2≤2u_i E L_i. Since min(L_i,u_i)≥L_i−L_i²/(4u_i), its expectation≥(1/2) E L_i. If L_i>u_i, a greedy subset of its leaves with total≤u_i retains at least half of min(L_i,u_i) (one leaf or the partial sum before crossing half). Hence some actual disjoint assignment has retained leaf old stable rank ≥one quarter of the heavier matching orientation, ≥ρ u(S)/8. All centers stable, all leaves stable, every leaf red to its assigned center. Each actual star fiber B_i has u(B_i)≤u_i. No fake joint records, no conditional exact old marginal requirement.

**Keep every old stable price unchanged, including on actual quotient representatives.** For the clique budget define on each center
 v'_i=v_i+ε Σ_{j∈B_i}(u_j/u_i)v_j.
Outside centers put v'_d=v_d(1−ε h_d) where
 h_d=max_i Σ_{j∈B_i:jd BLUE or j=d}(u_j/u_i) min(v_j,v_d)/v_d≤1.
A clique meets stable centers at most once; sample one actual leaf by subprobability u_j/u_i, add its price to the actual original clique and delete cheaper endpoints on blue conflicts or equality. The expected rank argument from (136.1) shows this is globally feasible for 0<ε<1. Hence u_i v'_i≥ε Σ_{j∈{i}∪B_i}u_j v_j. Delete all actual retained leaves B, transfer their original masses to their assigned centers. The actual original proper score is bounded below by
[
\eta+\sum_i W_i\{(1-s)H(μ_i)+D(μ_i||\lambda_i)\}
+W\ln ε-2ε\sum_{d\notin B\cup\text{centers}}m_d h_d-ξ\ln(1+p m(B)),       (136.3)
]
for ε≤1/2. Here W_i=m({i}∪B_i), W=Σ W_i, μ_i true normalized cell prior, λ_i normalized old products u v on that literal cell. Full direct comparison, one logarithmic shrink factor instead of two, ZERO stable exterior repair. Radius bound follows by total variation m(B), as entire leaf mass moved to actual centers.

Thus the complete proof attempt is sharpened in BOTH old-age orientations, not merely when u_z≤u_q. Exact remaining condition is the strict positivity of (136.3) after one true collective choice, or its valid averaged/multi-record version with all clique incidences paid. Absolute old leaf rank ≥ρu(S)/8 is NOT an ordinary mass lower bound or a bound on the exterior clique debit. The selected stars may be superancient with near-zero original ordinary mass; in a multi-record union centers need not be mutually stable (then the one-center clique argument breaks). No inference of positive full score; no claim of strict overlap or EH closure.

This is the last full-score route worked on R136. Status PARTIAL.
