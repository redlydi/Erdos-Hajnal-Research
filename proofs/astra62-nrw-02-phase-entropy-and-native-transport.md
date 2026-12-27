# NRW 2. Conditional entropy of the destination of a real conflict

**PARTIAL for the two prescribed banks.** On every physical partition there is one reversible law for each sign, with a bound on the information that the receiving phase discloses about the *individual sending vertex*. The two information charges add inside the original LOG budget. This is stronger than a statement about which pairs of phases have some edge or about unconditional component balance. It gives simultaneous tests of many forbidden destinations without a union bound in their number.

Use [the notation of NRW 1](astra62-nrw-01-quotient-witness-mismatch-transport.md) and [R35 §1](astra-round35-strict-overlap-full-optimization.md). Compare Dot-1 R133 CP02, Dot-2 R69 CP13 and R111 CP02. No stationarity of an alternative optimizer is assumed.

## 1. An entropy bound by a symmetric coupling

Let F be a finite conflict graph with vertex probability l>0 and a proper coloring i(x) by any number of colors. Write h(F,l) for the minimum of E_l log(1/z_x) over inclusion vectors of random independent sets. There is a symmetric coupling R with both marginals l, supported on the diagonal and conflicts, satisfying

    H(i(Y) | X) ≥ h(F,l),            (X,Y) ~ R.                         (7)

In fact maximize that conditional entropy over the indicated compact polytope. Write P_xj=R(x,color j)/l_x and d_x=P_x,i(x)=R_xx/l_x. Every allowed row-color bin is positive. One can mix the diagonal with small symmetric flows on every edge, and the infinite right entropy derivative at an absent bin excludes a maximum missing any such bin. For xy an edge with i=i(x), j=i(y), move ε from each diagonal to each cross direction. The derivative is log(d_x d_y/(P_xj P_yi)). Consequently

    P_xj P_yi ≥ d_x d_y,
    with equality whenever R_xy>0.                                    (8)

Reversibility and equality on the support imply H(i(Y)|X)=Σ l_x log(1/d_x), by adding the logs in both directions. Take one independent rate-one exponential clock E_j per color. Keep x if E_i/d_x is the smallest of E_j/P_xj over all positive bins. Its inclusion probability is d_x. Two conflicting x,y cannot both be kept, since the two strict clock inequalities would give P_xj P_yi < d_x d_y. Ties are null events. This proves (7) by a real independent set on the given labels.

Note also that every feasible price c on F satisfies Σ l_x log(c_x/l_x)≤h(F,l), directly by Jensen and Σ c_x z_x≤1. This bound does not require c optimal.

## 2. A physical transport for every partition and every prior

Fix a prior ρ on a physical support T, and any partition into k≥2 nonempty cells C_i on its support. Let q_i=ρ(C_i), μ_i the conditional priors, and w either original price. Let b_x be the log-optimal packet price on its cell at μ_i. Define

    G_w = Σ_i q_i E_{μ_i} log(b_x/w_x).

For each sign there is a symmetric coupling B^w with marginals ρ. Its only off-diagonal entries are actual cross-cell conflicts in this sign. Writing X,Y for the two labels, J=i(Y), the following hold together

    I(X;J) ≤ G_w,                                                      (9)
    B^w_xy ≤ μ_i(x) μ_j(y) min(q_i/b_y, q_j/b_x)   for i≠j.             (10)

To see this take one independent log-optimal saturated packet in each cell. On their actual union U the probability l_x=q_i b_x has mass q_i on each color, and mean incidence E[l_x 1_{x in U}]=ρ_x. Apply (7) to the induced conflict graph on U. Its coloring by physical cells is proper. Average its couplings. Conditioning additionally on U can only decrease the conditional entropy, so

    H(J|X) ≥ E h(F_U,l) ≥ E Σ_{x in U} l_x log(w_x/l_x) = H(q) − G_w.

Here every w restriction is feasible. Equation (10) follows by bounding a realized arc by min(q_i b_x,q_j b_y) and multiplying by the independent probabilities of including its two endpoints. These are simultaneous receiver budgets, even for cells with highly unequal masses.

For L>1 set D_w={x: w_x>L b_x}. Local optimality gives μ_i(D_w)≤1/L in *every* cell since E_{μ_i} w/b≤1. Off the bad endpoints, (10) implies

    B^w_xy ≤ L max(q_i,q_j) μ_i(x) μ_j(y)/max(w_x,w_y).                 (11)

The total directed mass incident with bad labels is ≤2/L. One may return the corresponding row masses to the diagonal, preserving symmetry and both marginals. If the probability of a changed destination is δ≤2/L, this costs at most h_bin(δ)+δ log(k−1) in conditional entropy by encoding the change flag and, on change, one of the other k−1 colors. Alternatively keep (9) exactly before deletion and debit losses only on the tested events. In particular with atom-power cell priors the good off-diagonal laws have the original atom-power pair caps using w_x≥K m_x^s. No cell mass is inverted in (11) relative to these same priors.

## 3. Both signs in one original budget

For θ the original active-row mixture, define

    A(ρ) = s D(ρ||m) + ξ(1−p E_ρ θ) − η + ξ Σ_i q_i log(p y_i),
    y_i = y_{C_i}(μ_i).

Every cell is proper. Averaging R35 (2) over it in both prices, with D(μ_i||m) averaged equal to D(ρ||m)+H(q), proves

    I_+(X;J) + I_−(X;J) ≤ G_u + G_v ≤ s H(q) + A(ρ).                   (12)

There are two couplings, sharing the initial ρ, with one summed allowance. No product of their successful masses is taken. In particular at the original ρ=m the ceiling is at most (s+ξ)H(q)−η, since p y_i≤1/q_i and p E_m θ=1. Each of the two laws charges every simultaneous coarse test of its received phase by data processing. If the phase is balanced among k labels then for either sign the mean logarithm of the number of destinations actually used in a row is at least (1−s−ξ)log k+η. This includes the diagonal as one possible destination before clipping.

## 4. Localizing to an arbitrary list of requested physical seams

For each sign prescribe a set L_w of ordered off-diagonal phase pairs. Let r_w=Σ_{(i,j) in L_w}q_i q_j and let μ_i,μ_j have unit native maxflow M^w_ij with original denominator max(w_x,w_y). Set

    b_w = min(1, 2/L + L Σ_{(i,j) in L_w} max(q_i,q_j) M^w_ij).

A retained block of (11) divided by L max(q_i,q_j) is feasible for that flow, including its two unaries. Hence its full law before deletion places mass ≤b_w on the requested list. More sharply one may replace the sum times L by one maxflow with row and column budgets ρ and all allowed (11) arcs. Lists may then be vertex-dependent, using the corresponding demand event on (X,J) and any matching upper bound on its good arcs. Applying binary relative entropy to each sign and using (12) proves

    Σ_w kl(min(b_w,r_w) || r_w) ≤ s H(q)+A(ρ).                         (13)

All logarithms with zero probabilities have their limiting conventions. An alternative row test for destinations completely absent in the untrimmed law uses the full mean E_ρ log(1/(1−q(missing at X))) rather than one binary event. This follows by conditioning the reference q on the allowed colors in each row.

A useful binary specialization takes ρ=(σ+τ)/2 on two prescribed disjoint banks with their respective priors. For one required sign, if s log 2+A(ρ)≤log 2−Δ, choose e in (0,1/2) with h_bin(e)<Δ. For that sign the total directed cross mass exceeds e by (9) and the entropy of the switch flag. Symmetry gives more than e/2 in one direction. With L=8/e the good part in that direction has mass >e/4, so (11) pays a unit native flow of mass >e²/16. This applies to measured priors at any age. The inequality on A(ρ) is a test, not a hypothesis of R35.

## 5. What can still fail

At ρ=m the information is small relative to H(q). A single pair of very rare phases has correspondingly tiny r_w. Concentrating ρ on the two prescribed phases makes r_w macroscopic but can make A(ρ) large. The obstruction is precisely that the bound obtained here need not be below the required binary entropy on that same restriction. In particular the existence of the initial weak pair law is not a bound on A(ρ). The estimates use no unproved cyclic or overlap statement.

For a finite arithmetic check I used all 1,024 labeled simple graphs on five vertices and every proper set partition of each. With positive nonuniform test priors, symmetric coordinate updates from the diagonal gave 11,985 graph/partition cases and 50,080 edge inequalities. The largest numerical error in the entropy identity following (8) was below 4e−12. This tests the finite clock calculation only.
