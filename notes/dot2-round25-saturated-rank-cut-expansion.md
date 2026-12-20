# Round 25 — entropy cut expansion on every saturated rank witness

PARTIAL, arbitrary EH OPEN. This is a new rank-to-real-incidence theorem on the actual owner, not a graph edit and not a pairwise marginal gluing result. Original μ,u,v, entropy-prime score Ψ>1, r,ζ,q,s,t, actual active law ν=μθ/y. Use exact matched rank and stationarity of round23; active regularity of round24. In particular ν(X)≤m+(1+λ)m log(1/m) for m=μ(X). Proper actual supports have score≤1.

## 1. Exact entropy inequality for any ACTUAL partition after removal

Let X be a true deleted set mass m<1, and actual disjoint A_i partition its complement S. w_i=μ(A_i)>0, W=1−m, c_i=w_i/W. Write a_i=α_u(A_i), b_i=ω_v(A_i), each ≤1. For proper A_i, feasibility of scaled ORIGINAL u/a_i and v/b_i on A_i, and proper-score entropy lower bound, imply
\[
 q\log(a_i b_i)\ge E_{\mu|A_i}R_x+r\log w_i-\zeta\log y_i,\qquad
 R_x=r\log(1/\mu_x)+q\log(u_xv_x).
\]
Here y_i is actual normalized local regularizer. Sum with c_i, use stationarity
\(R_x=\log\Psi+\zeta\log y-\zeta+\zeta\theta_x/y\), and y_i≤y/w_i. Jensen/KL gives Σ c_i log(a_i b_i)≤log Σ a_i−H(c) (b_i≤1). Hence
\[
0<\log\Psi\le q\log\sum_i a_i
 -(q-r-\zeta)H(c)
 -(r+\zeta)\log W+
 \zeta\,{\nu(X)-m\over W}.                        \tag{6}
\]
Same bound with Σ b_i by swapping roles. This uses actual local scores individually, no assertion that a disconnected edited graph is an allowed graph. In particular
\[
 (1-t) H(c)< \log\sum_i a_i + t\,h(m)/(1-m),
\tag{7}
\]
where h is binary entropy, from active-law upper bound and t=(r+ζ)/q. Completely arbitrary actual partition/discard, and unequal masses.

## 2. Saturated stable split, common-donor mass at thin rank scale

Let I be ANY literal u-saturated stable witness, u(I)=1 (such witnesses cover every positive atom by matched law). Split I into disjoint nonempty I_A,I_B, weights a≤b with a+b=1. Let M actual vertices having a positive neighbor in BOTH I_A,I_B, m=μ(M). All stable labels avoid M. Partition V\M into A,B so each A label misses every I_B label, each B misses every I_A label; donor labels touching neither may be assigned arbitrarily. Keep I_A in A and I_B in B. Then true stable addition implies α_u(A)≤a, α_u(B)≤b (outside stable packet is disjoint). Consequently μ(A)≤a and μ(B)≤b by matched law. Apply (7) with sum a_i≤1:
\[
 (1-t)H(c)<t\,h(m)/(1-m).
\]
If m≥a already done. Otherwise d=a−m>0 and both c_i≥d/W. Since d≤a≤1/2, H(c)≥h(d/W)≥h(d)≥(d/a)h(a) (concavity and monotonicity on [0,1/2]). Also h(m)≤h(a), W≥1/2. Thus d≤[2t/(1−t)]a. In particular, uniformly down to arbitrarily small a:
\[
 \boxed{\quad \mu(M)\ge(1-2t/(1-t))\min(u(I_A),u(I_B)).\quad}        \tag{8}
\]
No additive O(t), O(y) or entropy-atom error, unlike macro rank gate. This is actual common positive donor expansion on EVERY saturated stable cut, all ranks original. Complement/clique version: if C is v-saturated clique split into C_A,C_B, donor has actual NONneighbor in both, apply (6) with clique ranks. The sparse chosen sign remains the one controlling local y_i, so the proof does not need complement sparsity. If require real positive donor missing fixed guards Q, removing their actual closed neighborhoods costs ≤|Q|(y+μmax) in (8) (when sparse positive orientation is used). Thin a≪y may not survive this guard removal.

More general: disjoint anticomplete stable packets I_A,I_B with a+b=1−ε (and hence stable union) yield same exact inequality with α_u(A)≤1−b=a+ε, α_u(B)≤b+ε, sum≤1+ε. If m=actual mixed donor mass and m+ε≤a/2, both conditional side masses≥a−m−ε, so (7) forces
\[
 (1-t)h((a-m-\epsilon)/(1-m))
 < \log(1+\epsilon)+t h(m)/(1-m).
\]
Thus near saturation with ε=o(a) suffices for μ(M)≥a/2 for t small. This is not valid for arbitrary two thin role packets whose total rank is far below 1. This is precisely why saturation cannot be assumed during induction.

## 3. Weighted alternating path flow inside a saturated witness

Let A0,B0 be two disjoint actual terminal sets within saturated stable I, a0=min(u(A0),u(B0))>0. Define a literal bipartite graph with one side I, other V\I; edges are actual graph edges between sides (actual donor-donor bits not changed, just not used by this network). Node capacities: u_i on I; μ_x on donors. Claim maximum genuine fractional flow from A0 to B0 in this network with node capacities ≥c a0, say c=1/100 for all sufficiently small t. Standard finite node-split maxflow/mincut, invoked on a true network, not an independence approximation.

If a node separator of capacity <c a0 exists, let R be removed I labels, ε=u(R), X deleted donors, m=μ(X). Remaining I splits into two parts S,T separated by remaining bipartite network: choose S as vertices reachable from remaining A0, T as rest, including remaining B0. Both u(S),u(T)≥a0−ε; no actual donor outside X touches both. Partition V\X into A,B by which part missed, keeping S,T assigned respectively; I labels of R may be assigned anywhere (I stable). Then α_u(A)≤1−u(T), α_u(B)≤1−u(S), sum≤1+ε. Matched law gives μ(A)≥u(S)−m and μ(B)≥u(T)−m, so both conditional masses ≥a0−ε−m≥(1−2c)a0. Here a0≤1/2. Applying (7),
\[
(1-t)H(c_i)<\log(1+\epsilon)+t h(m)/(1-m)
\]
where H(c_i)≥h((1−2c)a0)≥(1−2c)h(a0), and RHS≤c a0+2t h(a0). Contradiction for t sufficiently small. Thus claimed mincut bound. This is a genuine two-terminal network law, not merely an edge-existence assertion.

Path decomposition uses true alternating paths, all I labels mutually nonadjacent. Total available node capacity is ≤2, so the flow-weighted average path length is O(1/a0); can select shortest actual paths to remove nonconsecutive edges between stable/donor classes. Actual donor-donor edges remain uncontrolled. At a0=p^-o, bounded # guard cuts of total cost p^-1+o in either relevant capacity can be paid; individual I vertex weight u_i≤y+μmax by stable swap of a vertex into I, so capacity of any fixed already selected label small. For a random donor under normalized flow its law (at visitation occurrences) is bounded by μ_x/(c a0); averaged u(N_I(x)) has global μ-average ≤y (Σ_I u_i=1). This supplies real guard-cost estimates on typical paths, but does NOT yet construct a common exact branch endpoint for multiple connections or ensure absence of donor-donor chords. No induced subdivision or arbitrary H claim.

## 4. Alternative for true nonadjacent pair and actual saturated witnesses

For actual nonedge a,b choose saturated stable witnesses I_a,I_b containing them (exists by matched law). In induced graph of their symmetric difference, bipartite components have equal old u-weight on both sides: swapping one component to the opposite side preserves true stability, and neither saturated witness can be improved. Thus if a,b occur in separate components (or overlap), appropriate actual component swaps produce a saturated witness containing both. Otherwise they lie in opposite sides of same bipartite component, and a shortest a–b path is a real induced odd path of length ≥3 (actual nonedge). Co-occurrence case allows (8) on any saturated cut separating them, and (3) flow. This is a co-saturated/actual path alternative, not a common donor to prescribed individual endpoint labels. Dual for real adjacent pair using clique witnesses.

## 5. Exact higher-order obstruction to extending by marginal expansion

Even knowing all two-way cut expansion and all subset rank-exchange bounds does not force a donor hitting every specified group. Abstract touch word law uniform on all k-bit words except 1^k has all proper projections; for nonempty S, miss-all probability 2^{-|S|}/(1−2^-k). These satisfy upper bounds (1−Σ_{i∈S}a_i)^{1/t} when a_i=t log2/4, fixed k, sufficiently small t, while no common positive word. This is a moment fixture, not a normalized graph realization. To close arbitrary H need common roles with exact internal signs and genuinely saturated source coverage or a structural way to deduce it. Having a connected expanding network inside a saturated witness yields paths, not multi-source coincidence. Prior actual C5 and Hamming overlap fixtures show why separate pair/path transport cannot be silently promoted to full word.

No merge or edits outside Dot-2. No proof of arbitrary H.
