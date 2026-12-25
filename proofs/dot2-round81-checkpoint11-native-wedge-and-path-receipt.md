# R81 CP11 — global old-price wedge receipt and paid path contraction

PARTIAL, same R35 LOG owner. Uses CP08 star pruning and original saturated stable witnesses, no atom-floor truncation. All signs literal. Establishes a receipt conditional on measured global excess, not an upper bound on that excess.

Let old stable prices u have maximum stable sum 1. Sample independent saturated physical stable packets I,J with inclusion probabilities m_x/u_x. Treat equality between packet copies as a red conflict. Define Gamma=sum_{red or equality} m_x m_y/max(u_x,u_y)-1 >=0. For a fixed pair I,J, exact weighted Hall flow of mass 1 on red/equality is feasible: for S subset I, its complement-neighborhood in J is anticomplete to S, hence stable rank <=1; thus weighted Hall. Native capacities c_xy=min(u_x,u_y) dominate this flow. Their surplus Delta_IJ has expectation Gamma. CP08 deletes to star forest with total deleted capacity <=2 Delta_IJ.

Fix an old price order increasing u, tied by physical ID. For center x and a random independent J, select at most one strictly larger actual red neighbor y in J (if any), with distribution k_x(y). Let h_x(y)=1[y>x and xy red] m_y/u_y, d_x=sum_y h_x(y). Then k<=h and
sum_x m_x(d_x-||k_x||_1)<=Gamma.
Indeed on a fixed I,J the row surplus capacity for x in I is sum c_xy-u_x>=u_x(n_J(x)-1)_+, where n counts larger red contacts; average over I,J. No equality contact is counted as a larger actual neighbor.

On three independent packets I,J,K choose the larger neighbor y in J and z in K of each x in I. Charge the weighted event of either chosen conflict being pruned to the deleted capacities, at most 2(Delta_IJ+Delta_IK). If neither pruned and y,z distinct actual blue, the CP08 later-neighbor estimate for the two outgoing shores bounds the weighted bad-center mass by 8 Delta_JK+8(Delta_IJ+Delta_IK+Delta_JK). Expectation, with the loose common constant 36, yields
sum_x m_x (k_x tensor k_x)(yz literal distinct blue)<=36 Gamma.
These are independent packet tags conditioned on x, not independent endpoints in an arbitrary old physical history.

For d_x<=2, total h tensor h minus k tensor k is <=3(d_x-||k_x||); for d_x>2 its m-mass <=Gamma. Hence for ANY physical subprobability wedge law Q, with x strictly smaller than y,z in the original order, both xy,xz red, Q_X<=D0 m, and
Q(x,y,z)<=L m_x m_y m_z/(u_y u_z),
its literal blue chord mass is <=(D0+39L)Gamma. This last result requires no lower bound on u or m; pay every physical wedge using the same original surplus.

## Paid path contraction

Take a true red path with prescribed disjoint physical banks and a common-prior Markov law (per role b_i<=D0 m), pair native cap L. Any three-position projection along this path has the appropriate skip-kernel cap when the designated center has lowest price: each Markov kernel, including its reverse, has final endpoint density <=L b_final/u_final, and longer kernels preserve that envelope. Factoring the triple from the designated center (if between the other two, the branches are conditionally independent; if not, use the chronological three-position factorization) gives <=L²D0³ m_x m_y m_z/(u_yu_z). For any physical path whose internal prices are smaller than BOTH endpoint prices, greedily contract the smallest internal label. Unless a blue chord occurs at one contraction, all contractions are literal red, and finally the endpoint chord is literal red. Union bound over at most binom(k+1,3) possible triples for a k-edge path bounds the bad endpoint event (on those price-order records) by binom(k+1,3)(D0+39L²D0³)Gamma. Native caps of the pre-existing history are inherited by trimming. This is a genuine red closing-chord result if Gamma is small relative to the retained event. Mirror uses old clique packets and blue signs.

## Quantitative independent lower obstruction for tiny Gamma

On a significant age tier A<=log(1/m_x)<=2A, q=m(T)>=exp(-D s A), sA>=1, hard floor u,v>=K m^s and K^-1<=exp(C0 s A). Fix B>D+2(C0+2)+5, Bs<1. Discard d_x>2 (mass <=Gamma). Choose iid Bernoulli vertex sample at inclusion r_x=m_x^(1-Bs). On that tier, expected sample size >=(q-Gamma) exp(BsA). Literal bad upward wedge triples have ordinary m³ mass <=39 Gamma since u<=1. Thus expected number of sampled bad triples <=39 Gamma exp(6BsA). If Gamma<=exp(-C sA), C sufficiently larger than 6B+10,D, then simultaneously with positive probability the sample has at least exp((B-D-2)sA) labels (Chernoff) and no bad upward triple (Markov). The original order is then a perfect elimination ordering: higher red neighbors form a clique. Reverse greedy coloring gives max(alpha,omega)>=sqrt(sample size). Each sampled vertex has both old weights >=K exp(-2sA), so the larger homogeneous set has old rank >1 by B-D-2>2(C0+2), contradiction. This proves Gamma>exp(-C sA) in this specified regime, not small Gamma. The polynomial lower bound is at that tier scale, not necessarily global 1/p.

## Audit boundary

All ranks and witnesses use original labels and prices. Neither global red sparsity nor exact original optimization has been shown to force Gamma sufficiently small; therefore the paid path contraction cannot yet close an arbitrary pinned mixed cycle. CP08/Gamma=0 qualitative argument is also consistent with this obstruction. Sources: original R35 objective, R80 Hall, R81 CP08, Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59.
