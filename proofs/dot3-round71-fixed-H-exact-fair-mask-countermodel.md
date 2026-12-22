# Round 71 — Fixed-H cold countermodel with exact replay at EVERY fair mask

**PARTIAL / Narrow-role width OPEN.** R67 gave a fixed-H countermodel to two global complementary-mask replay implying a warm native cut. It did not address R68–70's much stronger independent fair masks and exact adaptive two-rank ledger. The following explicit construction realizes every such mask AND every posterior with zero price gain at the original fixed-prior optimal weights, while a genuine prescribed signed matching cut is exponentially cold in pD. Its compatible-sign exterior debt is unavoidable and meets R70 at the exact scale q. It fails the hard singleton floor, radius inheritance and full positive score, so it is NOT a counterexample to the full optimizer or EH. It establishes that even the new replay constraints alone cannot supply the missing exterior upper bound.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 53465210ad620d12d06fe51252b5affdef378d3c; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R67 exact two-mask replay obstruction; R68 bulk stars; R70 fair masks and posterior exterior debt. No new assumption of arbitrary-H positivity. We do not reuse R67's parity cliques (which could not maintain exact opposite-rank replay after arbitrary independent masks).

## 1. Local actual gadget

Let Z be a chordless cycle C9 with labels 0,..,8 modulo 9. Two additional marked labels x,y are adjacent. Their exterior neighborhoods are
    N(x) intersect Z={0,3,6},   N(y) intersect Z={1,4,7}.
They are disjoint independent sets in the cycle. Thus the local graph is triangle-free. The nonneighbors of x in Z form exactly three disjoint edges on six labels; the y version is its translate. The largest independent set of C9 has size4 (choose no consecutive cycle positions; each chosen consumes at least one following different label), and one exists. A stable set using a mark has at most that mark and three nonneighbors from the disjoint edges, and cannot use both marks. Consequently the exact local max stable/clique cardinalities are 4 and 2. These bounds are analytic.

## 2. One fixed forbidden graph and many physical paired cells

Use d copies of the local gadget with labels x_i,y_i,Z_i. Between two different copies, put ALL edges whenever at least one endpoint is exterior; on marked labels put all same-shore edges x_i x_j and y_i y_j, NO mixed foreign edge x_i y_j for i!=j. The actual X={x_i}, Y={y_i} cut is exactly a positive matching x_i y_i. There is no nominal or virtual adjacency.

A stable set with any exterior label cannot cross to another copy. A stable set of marks alone uses at most one label per shore, hence size<=2. Thus original alpha=4 and the graph is induced-(5K1)-free, with a fixed H independent of d. Each local clique is size<=2, so any global clique has size<=2d. The join of local exterior edges attains 2d. Set original prices (before possibly complementing)
    u_z=1/4 for every physical label z,
    v_z=1/(2d) for every physical label z.
These are genuinely feasible normalized stable/clique prices on the entire actual graph.

For a real parameter 0<q<=1/10 take the original prior
    m_xi=m_yi=q/(2d),   m_z=(1-q)/(9d) for z in Z_i.
Cells are exactly the d actual positive pairs (x_i,y_i), with total marked mass q (the rest singleton). A fair mask selects one whole endpoint of each pair and doubles its prior, deleting the other. The total prior remains exactly one for every such mask because the pair atoms are equal. Marked prior in a cell becomes q/d, exterior priors unchanged.

## 3. Exact stable replay for every one of the 2^d actual fair masks

We explicitly give saturated old-price packet laws, not just incidence tables. Suppose the selected mark in copy i has neighborhood in residue class j mod3, j=0 or1.

Choose a copy uniformly with probability 1/d. Within it choose the selected mark plus one endpoint uniformly from each of the three disjoint exterior nonneighbor edges, with probability 4q. This is an actual stable set of size4. Its mark inclusion in the local law is 4q; each exterior nonneighbor inclusion from this part is 2q, all exterior neighbors receive zero.

With the remaining probability 1-4q choose an actual exterior maximum stable set. The nine rotations of I={0,2,4,6} are such sets. In one residue class the set has two labels, in each other class one. Choose the doubled-residue class j with probability
    theta0=(1+8q)/(3(1-4q)),
and each other doubled-residue class with probability
    theta1=(1-10q)/(3(1-4q)).
Conditional on doubled residue choose uniformly its three rotations by multiples of3. These probabilities are nonnegative and sum to1 for the stated q. The exterior inclusion of residue class k in this exterior-only law is (1+theta_k)/3, so after adding the marked part every exterior label has total local inclusion 4(1-q)/9. Indeed for class j use (1-4q)(1+theta0)/3; for each other class add 2q to (1-4q)(1+theta1)/3. Every packet has original global stable weight 4/4=1. Multiplying packet incidence by the old price and choice of copy gives exactly q/d per selected mark and (1-q)/(9d) per exterior label, independent of all other mask choices.

## 4. Exact clique replay for every fair mask

One clique packet is assembled as follows. Choose a GLOBAL orientation X or Y with fair probability, once for the entire packet. In copy i, if the selected mark matches that orientation, choose the mark plus one uniformly chosen neighbor from its three-label exterior neighborhood with probability 4q. Otherwise do not use a marked clique in that copy. For the other choices in this copy take an exterior edge, using the following fixed adjusted local distribution which depends on the selected mark (not the global orientation).

For selected mark of residue j, give probability
    phi0=(1+2q)/(3(1-2q))
to the exterior edge residue-type joining the two classes other than j, and probability
    phi1=(1-4q)/(3(1-2q))
to each edge residue-type incident to j. Choose one of the three edges of that residue-type uniformly. These probabilities are nonnegative and sum1. For residue j the resulting local exterior-only inclusion is 2phi1/3=(2-8q)/(9(1-2q)); for either other residue it is (phi0+phi1)/3=2(1-q)/(9(1-2q)).

Since the global orientation matches each retained mark with probability1/2, the mean probability of a marked local clique is exactly 2q. Its exterior neighbor inclusion is 1/3 on the selected mark's neighborhood residue. Therefore after averaging over global orientation every exterior label has local inclusion 2(1-q)/9, and the selected mark has local inclusion 2q. In each copy the packet includes precisely two local adjacent vertices. The UNION across copies is a true clique: all exterior interactions between copies are edges, and all marks used are on the single chosen global shore. This last global orientation is essential; choosing marked local cliques independently without it would create foreign nonedges. Packet total old weight is 2d/(2d)=1. Multiplying the stated incidences by v gives exactly the mask prior on every retained physical label.

Thus both signs admit exact old saturated packet laws for EVERY one of the 2^d masks. By (66.1) the optimized log-price gains on each mask relative to u,v are exactly zero. The same holds at the original prior by averaging the actual mask laws, and at every untrimmed posterior support in every adapted mask-revelation order by taking the conditional mixture of actual descendant packet laws. The posterior prior is their measured mean, and every packet is a true homogeneous set on that posterior support. Every such optimum is unique in its price vector on the positive prior (strict concavity of the log sum on the convex feasible set), so the R69/R70 old-vs-parent gain ledger is exactly zero BEFORE any radius bad-row trimming. This statement does not assert zero gain for arbitrary additional restrictions or after arbitrary bad-row deletion.

## 5. Genuine superpolynomially cold native cut and unavoidable debt

The weak exact law on X,Y is the uniform true matching, with sigma=tau uniform 1/d, density domination D=2/q relative to m. For required positive sign the consumed original price is the stable price W=1/4. The only allowed arcs are the d physical diagonals, each native tariff 4/d^2, so for d>=4 (each tariff <=1/d unary) the actual native maxflow is exactly
    M_nat=4/d.
There are no forbidden foreign arcs ignored in the calculation. If working in the original normalized sparse orientation below, complement the graph and swap stable/clique weights; the required cut becomes negative and the consumed price is the swapped clique price, still 1/4.

The complement has all inter-copy cross X-Y edges except the d diagonals and no other inter-copy edges. Its marked row has mass
    q(d-1)/(2d)+6(1-q)/(9d),
and every exterior row has mass <=1/d. The original positive max row is at least 1-1/d via any exterior label. Thus for d large and q small the sparse normalized radius y is the maximum of the complement open rows and largest atom, with
    q(d-1)/(2d)<=y<=q/2+1/d.
Choose integer r>=10, q=1/r, d=2^r. Then p=1/y is asymptotic to 2r and D=2r, while M_nat=4/2^r is superpolynomially small in pD. Each cell has old mass q/d, the whole paired stock has inverse-polynomial mass q, and all mask effects refer to those actual labels. These are precisely cold scales of the density-parametric candidate if the missing hard-owner hypotheses are omitted. The forbidden graph is always 5K1 (K5 in sparse orientation). Moreover each fair mask has nu_x<=2m_x and total one, so its genuine radius is <=2y in the same orientation (including atoms). For parameters xi=o(q), s=o(xi) the associated radius bill is at most xi log2=o(q), with no bad-row deletion needed. Thus exact untrimmed replay is available even with a small actual radius bill; the obstruction below is not simply an unfavorable representative radius. Such parameter choices do not repair the missing hard singleton or positive-score hypotheses.

**Exact exterior discord at every next-cell comparison.** On either child of a partial history exposing pair i, any saturated old CLIQUE packet contains exactly two local labels in each copy (since each local clique size<=2). In the x child, a packet containing x_i must use exactly one exterior neighbor in N(x_i); the y child analog uses N(y_i), disjoint from the former. If both packets use their selected marks, their two exterior singletons in copy i differ, contributing symmetric difference cardinality2. If exactly one uses a mark, a singleton and an edge differ in at least one label. If neither uses marks no positive debt is asserted. For ANY coupling of the child laws the symmetric difference IN THIS ONE COPY has cardinality at least 1{x_i in K_0}+1{y_i in K_1}. This is a true pointwise fact for all saturated clique packet choices, not merely the explicit distributions above.

The exact target prior requires inclusion of each child's selected mark with probability 2q. Hence expected exterior symmetric-difference old weight at the compatible clique sign is >=(4q)/(2d)=2q/d, for every such coupling. Old price optimizers equal the given old prices throughout the exact untrimmed fair mask posterior tree. Here w_h=1 and kappa_h=1/2. Every cell exposed once, so the R70 total exterior discord is at least q exactly; rechoosing exact packet laws or adaptive exposure order cannot reduce it. This matches the limiting debt in (70.9), including exact price increments zero and exact mask priors. It does NOT prove any impossibility of compatible rank comparison for other, non-exact laws of a hard owner.

## 6. Which exact hard hypotheses fail

This is NOT a counterexample to R62 on a full original optimizer, nor to general EH. It violates the hard singleton floor very strongly: u_z v_z=1/(8d) at every label; marked m_z=q/(2d), exterior m_z=(1-q)/(9d). For s<=1/2, bounded xi, p asymptotic to 2r, d=2^r, this product is exponentially smaller than K m_z^s (K=e^-xi p^-xi). The radius inheritance on the actual homogeneous shore X also fails: its relative radius in the correct orientation is 1/d, whereas the old lower bound (ep)^-1 m(X)^lambda is much larger in the hard regime. Finally
    H(m)=log d+h_bin(q)+(1-q)log9+q log2,
    full score=s H(m)-log(8d)+xi log p
is strictly negative for s<=1/2 and bounded xi as r tends to infinity. Full positive score and all proper comparisons have NOT been established, and the fixed-prior optimum replay does not imply full prior stationarity. This explicit audit identifies the necessary additional leverage: no theorem using ONLY fixed-H freeness, original fixed-prior rank optimality, the actual cold native cut, and exact two-rank replay under every fair mask (even independent, posterior or adaptively ordered) can deduce a polynomial receipt or sub-q exterior discord. The exact hard rank/degree comparisons must enter more strongly than their consequence (70.9).

The first open implication remains from the FULL original hard owner and fixed arbitrary H, on reached cofibers, to a density-uniform native receipt or a strict score contradiction. The countermodel closes a tempting false shortcut to that implication, not narrow-role width itself.

Audit: deterministic finite code experiments/check-dot3-round71.js checks 2,048 local subsets, 82,000 real local packet instances, 20,000 incidence checks, 144,000 exterior discord checks, 8,000 sampled actual saturated global packets and 261,770 exact mask incidence entries. The fixed H, literal cold native capacities, exact law formulas and asymptotic rank-floor/score violations are established analytically above. No independent proof agent or Lean, and no finite simulation substitutes for the missing hard-optimizer step.
