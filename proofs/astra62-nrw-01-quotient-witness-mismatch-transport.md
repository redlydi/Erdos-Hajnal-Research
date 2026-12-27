# NRW 1. Transport on mismatches seen by actual quotient witnesses

**PARTIAL.** This is an original R35 necessary condition for a simultaneous merge. It gives a single capacity test on physical mismatches, with a matrix of coefficients having prescribed row sums. It does not show that the mismatches land in specified cofibers.

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md). For sign + the price w is u and a conflict is an edge. For sign − use v and a conflict is a nonedge between distinct labels. A packet is a set with no such conflicts. All logarithms are natural. The two budgets are one. Write y for the original regularized radius, m for the full prior, 1/p for y(m), and η>0 for the original optimum. On every proper induced support every trial with the original s, ξ has score at most zero.

The comparison starts from Dot-1 R133 CP02 (23b0c57), Dot-2 R88 CP11 (original discrepancy entropy) and Dot-3 R281a (ba0b5a2). The key change is to condition on a *saturated packet of the actual representative graph* before treating the conflicts. Inner packet products and a second matching yield a single native transport. Pairwise raw sums, even with optimized orientation, need not have this common budget.

## 1. A fixed representative experiment

Partition V into k≥2 nonempty cells C_i, at least one nonsingleton. Let μ_i=m conditioned on C_i, W_i=m(C_i), y_i=y(μ_i). Choose any one actual representative per cell. Let Q be the actual induced graph on any nonempty subset of those representatives, q a positive probability on its indices, and ρ the mixture of μ_i with weights q_i. Unused cells have q_i=0. Everything below through (4) also holds when the cells used are just disjoint physical stocks. Denote by a_i the optimal fixed-q log price in sign w on Q, by b_x that on C_i at μ_i. These are comparison prices. For each, the finite log optimality conditions give a law of saturated packets with inclusion q_i/a_i or μ_i(x)/b_x. Indeed a gradient is a nonnegative combination of tight packet indicators, and dotting with the maximizing price makes its coefficients sum to one.

Draw a quotient packet A from such a law. In all selected cells draw local packets independently given A using the stated laws. On their disjoint union U put l_x=a_i b_x. This is a probability on U, with l(C_i)=a_i for i in A and E[l_x 1_{x in U}]=ρ_x. Every conflict on U is an actual cross conflict between cells whose representatives are compatible. Define

    K_ij = E[1_{i,j in A} a_i a_j].

It is symmetric, positive semidefinite, has row sums q_i and diagonal q_i a_i. It vanishes on incompatible representative pairs. In particular its off-diagonal entries count only pairs which really co-occur. No joining of different histories is used.

On the true induced U take the fixed-l optimal price c in this sign. Let z_x=l_x/c_x be its matched packet inclusion probability. Set h=Σ_U l_x log(1/z_x). For every realized U, the old price w restricted to U is feasible, hence

    Σ_U l_x w_x/c_x ≤ 1,
    Σ_U l_x log(w_x/l_x) ≤ h.                                      (1)

Equality of U with V causes no problem here. Only feasibility was used. Write H_w=E h. Averaging the second inequality evaluates the log ratios to the two levels of prices at the *same* ρ. Apply the original proper-support comparisons at Q and at all used cells. The entropy identity H(ρ)=H(q)+Σ q_i H(μ_i) gives

    s H(ρ)+E_ρ log(uv) ≤ ξ log y_Q(q) + ξ Σ q_i log y_i + H_+ + H_−. (2)

The two log optima at Q use one q and the two at each cell use one μ_i. Either sign can choose any of its matched laws.

## 2. Paying that entropy by one actual signed transport

Given U, draw two independent c-saturated packets. Couple their c-weights by a unit flow on conflicts or equality. For any subset of the first packet, insertion into the second after erasing its entire closed conflict neighborhood is feasible for c, so the erased mass is at least the inserted mass. These are all Hall cuts. Average the flows and symmetrize to obtain F with both marginals l. Independence gives

    F_xy ≤ l_x l_y / max(c_x,c_y),       F_xx ≤ l_x z_x.

The diagonal and the two endpoints are counted on separate copies. Let D_U be the off-diagonal mass, d=E D_U. Then δ=Σ l_x(1−z_x)≤D_U. Split the entropy summands in proportions z_x and 1−z_x. The first contribution is ≤δ by −z log z≤1−z. Put δ_i=Σ_{x in C_i∩U} l_x(1−z_x). The second contribution in this cell is ≤δ_i log(1/δ_i) by Jensen, since Σ_{C_i∩U} c_x≤1 by compatibility. With 0 log 0 interpreted by continuity this proves

    h ≤ δ + Σ_i δ_i log(1/δ_i) ≤ D_U log(e |A|/D_U).                (3)

The last function increases on [0,1]. One can use the number of cells meeting the support of the off-diagonal flow instead of |A|, taking zero cost for an empty support.

For x≠y multiply F_xy by 1/r_xy where r_xy=max(1,w_x/c_x,w_y/c_y). Average to obtain a symmetric physical flow B, excluding the diagonal, with

    Σ_y B_xy ≤ ρ_x,
    B_xy ≤ K_ij μ_i(x) μ_j(y) / max(w_x,w_y)       (x in C_i, y in C_j).
    |B| ≥ d²/(2+d),                H_w ≤ d log(e k/d).              (4)

Indeed the first two bounds follow from the marginals, the pointwise c cap after division, and independent local draws given A. The expected sum of F_xy r_xy over distinct endpoints is at most d+2 by (1). Cauchy–Schwarz gives the mass and Jensen gives the entropy estimate. Mass counts ordered pairs. No arbitrary width, minimum atom, minimum price or number of price grades enters. The auxiliary c on the realized packet has disappeared from the final tariff. This is a matching of actual original conflicts, not just ordinary graph entropy of their union.

## 3. One global test with the actual radius paid

Assume max W_i≤a≤1/p. Draw representatives independently from μ_i. Choose 0<ε≤1 and delete representatives whose original unnormalized red row among representatives with weights W exceeds (1+ε)/p. Let e_i be the survival probability. Conditional on the representative itself, its row has mean ≤1/p, variance ≤a/p and summands bounded by a. Bernstein gives e_i≥e0=1−exp(−ε²/(4ap))>0. No independence of survival indicators is needed. Write b_i'=1_{survival}W_i/e_i and g=Σ b_i'. If g>0 take the surviving Q with q_i=b_i'/g. Then y_Q(q)≤(1+ε)/(p e0 g), including atoms. Take all g-weighted contributions zero if g=0.

Now E g=1, E[gρ]=m, and E[g H(q)]≥H(W)+log e0 by expanding and using E[g log g]≥0. Multiply (2) by g and average. All contributions of original labels, including any activity in the original Euler identity, are restored exactly. Thus

    R := η + ξ Σ W_i log(1/y_i) − ξ log(1+ε) + (s+ξ) log e0
       ≤ Σ_w E[g H_w].                                              (5)

Write K^w=E[g K] and average the corresponding B with the same weights. The matrix has row sums W, and the averaged flow has marginals ≤m. For each sign let M_w be the largest directed mass with both marginals ≤m and caps K^w_ij μ_i μ_j/max(w_x,w_y) on genuine cross conflicts only. Average (4) with the probability weights g, or use Cauchy–Schwarz on the combined experiment. With f_k(t)=t log(e k/t) and f_k(0)=0 this gives the necessary test

    R ≤ Σ_w f_k(min(1,sqrt(3 M_w))).                               (6)

In particular either sign's M_w can be upper bounded by any one true mincut with these coefficients. A strict reverse inequality contradicts original optimality. For polynomial k and an inverse-polynomial positive R at least one sign pays inverse-polynomial mass on these original caps. For superpolynomial k keep (3) or (6) at its actual value. One may also keep the conditional matrices before averaging. A different joint choice of representatives works whenever the survival and radius estimates are checked for that law.

## 4. Scope of the contradiction

Every averaged K is a common symmetric coupling of the physical cell prior with itself. For instance, if all off-diagonal native areas against μ_i μ_j in its support are ≤b, then M_w≤b, with no factor k or k². If a family of unwanted seams is covered by endpoint sets of old mass r on each side and residual matrix-weighted native area b, its contribution is ≤2r+b. A family specified by histories can instead be charged before averaging. A large sum of contacts to a single small receiver cannot defeat this cut.

Conversely, an isolated cold prescribed pair does not bound the contribution of the other seams. For the two-bank question one must either eliminate them or localize the transport. A second issue is that k can be very large for an arbitrary refinement. In particular (6) does not by itself prove a polynomial direct flow on an arbitrary reached pair, and an off-diagonal coefficient on the right sign does not certify the desired positions in a longer signed record.
