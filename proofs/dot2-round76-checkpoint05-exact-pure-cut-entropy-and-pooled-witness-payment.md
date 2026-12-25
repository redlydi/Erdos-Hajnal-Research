# R76 CP05 — exact split entropy and pooled saturated-witness blocker invoice

R35 LOG, on the actual original graph. Dependencies: R76 CP01–04 (94e7fe7, aac51ee, ec03875, f97bb62), R75 CP07/CP11, Dot1 317e0982, Dot3 698046a2, Astra d4c0d12, Grok 02608ab. Independent agents Glue/Rank/Audit/Entropy agree on exact receipts.

## Orientation correction
If choosing a globally minimal non-EH H by order THEN edges, H-e has EH. Complementing the original graph and forbidden graph to take the sparse orientation changes the absent positive edge into an absent negative edge. The resulting frozen cofiber cut is complete, not anticomplete, in that orientation. All following statements and the CP03 birthday estimate are symmetric under simultaneous graph/price complementation. The stabilized class version may instead choose an absent working type of minimum order then minimum edges (R23 relative certification of its present predecessor required). Do not assume both global minimal-edge choice and sparse orientation without this distinction.

## Exact pure-cut entropy loss, arbitrarily ancient cells
Fix disjoint actual sets C_i with all cross pairs of one common sign c, and any prior rho on S=union C_i with masses q_i>0 and conditional rho_i. Write D_S(rho) for the optimized negative sum of expected old log rank prices on S (both actual homogeneous-set feasible polytopes), H(rho) for Shannon entropy, y_S(rho) for the original maximum closed row/atom radius. Then
D_S(rho)=H(q)+sum_i q_i D_{C_i}(rho_i).
Indeed for the rank whose homogeneous sets unite across this literal cross sign, feasible weights split total rank budget among the cells; optimizing expected log budget gives budgets q_i, losing H(q). For the opposite rank all homogeneous sets lie in individual cells, and the independent normalized optimizers are feasible on S. This argument uses real cross signs and no old-price rescaling claim.
Entropy decomposes H(rho)=H(q)+sum q_i H(rho_i). Also y_S>=q_i y_{C_i} for every i (internal closed row/atom). Hence for the optimized original R35 local scores L*,
L*_S(rho) <= sum_i q_i L*_{C_i}(rho_i) -(1-s-xi)H(q).
For proper C_i the sum <=0. Thus a real balanced pure cut has local loss at least (1-t)log2, regardless of tiny physical atom ages. This **is not** yet an original global contradiction. At old prices the exact stationarity identity bounds the same loss by
(1-t)H(q) <= s D(rho||m)+xi log(p y_S)+xi(1-p E_rho theta)-eta.
Here eta>0 and theta is the old activity. For an ensemble of actual conditional priors with average m, the active and marginal KL terms telescope to s I(tag;X), not zero individually. Ancients can have large such debt. CP02 full binary atlas gives one route to collect many bits without separate payments.

For fixed real frozen histories Z^1,...,Z^r of the same missing-edge core, restrict to actual vertices whose trace at each history is one of the two relevant profiles. Different complete binary code cells have all cross pairs of the wrong sign, by CP01 applied to a differing coordinate. The multiway score bound above is therefore exact on this actual carrier; no conditional independence of histories is needed. The unsolved requirement is substantial original mass and entropy of such a common binary carrier. Partial codes with stars use CP02 rather than claiming pure cross pairs on all cells.

## Saturated-witness invoice; foreign union charged exactly once
Fix one old sign-price w, its old saturated actual homogeneous witness law I (w(I)=1, Pr(x in I)=r_x=m_x/w_x). Let a real homogeneous union consist of disjoint source bags A_i and distinct destinations z_i; W_i=w(A_i). Let T_i be all actual labels outside that union compatible with z_i in this sign but incompatible with at least one source in A_i. For each witness I, add every missing source in A_i for which z_i in I, and remove I intersect union_{i:z_i in I} T_i. The resulting set is literally homogeneous, since the source union is homogeneous and any outside conflict was removed. Its weight cannot exceed 1. Thus
sum_{i:z_i in I} [W_i-w(A_i intersect I)] <= w(I intersect union_{i:z_i in I} T_i).
Taking expectation and using old inclusion probabilities, one obtains
sum_i W_i r_{z_i} - m(union A_i) <= E w(I intersect union_{i:z_i in I} T_i) <= m(union T_i).
Also the middle term is <= rank_w(union T_i) Pr(any destination hit). Hence overlapping foreign blockers cannot be invoiced several times. No row-average substitute or relaxed physical label.

Variant: let S be an actual homogeneous source packet; for each x in S let Z_x consist of actual compatible destination labels and T_x contain all labels incompatible with x but compatible with some z in Z_x. For a witness I, add all missing x whose Z_x intersects I, deleting all indicated actual blockers. If a destination is itself incompatible with another source, it is included in that other source's blocker set; the proof only needs the selected sources to be homogeneous. Then
sum_{x in S} w_x Pr(I hits Z_x) - m(S) <= m(union T_x).
Since E w(I intersect Z_x)=m(Z_x) and w(I intersect Z_x)<=rank_w(Z_x), this implies
sum_{x in S} w_x m(Z_x)/rank_w(Z_x) <= m(S)+m(union T_x)
for nonempty Z_x. Unlike multiplying pairwise marginals, this uses one old saturated physical packet and its entire union of foreign labels. Relative pure modules remove guard-word blockers exactly but do not bound all other labels.

## Remaining gate
Sufficiently many actual pure split bits on one broad paid carrier, or a charged packet with a large left side and small real blocker union, would give a strict original contradiction. Neither is proved for arbitrary fixed H and ancient histories. The exact local pure-cut log2 deficit alone is not enough; nor does a true relative module imply a global one.
