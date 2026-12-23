# R52 — An exact external splitter for an unchanged actual input tuple

**PROVEN.** A new unconditional original-optimizer extension for any finite bounded-size actual set, *even if its mass is ultrafine*, with exact original record masses. Preserves many simultaneous proper tagged projections in one true law. This is NOT a prescribed mixed adjacency-word theorem, and not a direct X–Y required-sign gate: its tester may be foreign, coarser, or have the wrong signs to other old roles.

## 1. Rank budget for an overlap component of bounded-size actual modules

Fix k≥2, q=max(1,ceil(log₂ k)), with original s<1/(2q). Suppose a real graph U is made by repeated disjoint union/join of graphs on at most k labels. This class is hereditary under actual induced subgraphs. On U normalize original weights by α_u(U),ω_v(U), write f_z=(u_z/α_u(U))(v_z/ω_v(U)). Then
    Σ_{z∈U} f_z^q ≤1.
For |U|≤k, each f≤1 and any distinct pair f_x+f_y≤1 (its actual sign gives one of the normalized homogeneous price budgets, other factors ≤1). If max f≤1/2, sum≤k2^{-q}≤1. Otherwise let largest r; rest ≤1−r. Convexity of r^q+(k−1)(1−r)^q on [1/2,1] bounds max by endpoints ≤1. For a true join/disjoint union with children, old relevant type capacities add, opposite takes max. Child product rank ratios t_i have Σ t_i≤1 and t_i≤1; compose by Σ t_i^q≤1. No loss per depth.

Now take any family of real modules in the SAME residual graph, each size≤k. The union U of an intersection-connected component is a module and is in this bounded generator join/cojoin class. Proof: add intersecting module B to current union A. Containment trivial (if A⊂B reset to B); genuine overlap has three nonempty parts A\B,A∩B,B\A, all cross bits uniform and identical: each exterior-to-B vertex sees both B parts constantly, each exterior-to-A vertex sees both A parts constantly, their common cross bit forces all three. Hence induced union is join/cojoin of three actual induced parts in the hereditary class. Iterate. Modules from different components disjoint. This is an actual structural decomposition, not an arbitrary abstract quotient.

Since global old α,ω≤1, f_z≥u_zv_z≥K m_z^s. Thus actual union mass
    μ(U)≤K^{-q} M^{1−qs} ≪ y=1/p
on the hard owner, uniformly over *all* such graphs. By Gibbs from Σ f^q≤1,
    Θ(U)=−E_{μ_U} log f−sH(μ_U) ≥(1/q−s)H(μ_U).
No R50 paid prior, absolute width or class-size estimate for U needed. Similar proof works for a fixed hereditary class with a uniform product-power budget stable under joins/cojoins, using its fixed q.

## 2. Exact original tester Hall

Input arbitrary finite actual records ω, each with k(ω) distinct designated old labels R_ω, 2≤k(ω)≤k (may have more metadata). Nonnegative demands d_ω satisfying Σ_{ω:z∈R_ω} d_ω≤m_z, ONE pooled incidence (labels may appear in many records). Allowed tester z is any actual external label z∉R_ω with a NONCONSTANT adjacency word on R_ω; preserve whole input record, not just R_ω. Define γ_k=2 log 2·(1/q−s)>0, W_z=m_z+κ_z/γ_k.

**Theorem 52.T.** There is a true physical tester transport with exact original record marginals d_ω and pooled tester incidence at most W_z. No normalization of input, no arbitrary mixing of its actual endpoint labels, no prescribed signs within R_ω. The tester is outside the actual designated set; if R_ω is a literal module of a larger existing induced frame, every other frame vertex sees R_ω constantly, so tester automatically NEW to the full frame. All old edges/nonedges unchanged.

Proof: for any subfamily F of actual records, put E=union of ALL allowed tester labels of these records. Records with any designated label in E pay at most μ(E), by the combined physical incidence. Each surviving entire R_ω is now a literal module of G[V\E]. Contract actual unions U of their overlap components. Section 1 verifies radius; exact original (R99.2) yields Σ_U μ(U)Θ(U) ≤ κ(E) (drop favorable positive score). For each U, actual surviving demand d(F_U)≤min(μ(U)/2, μ(U)−max_{z∈U}m_z): each record has ≥2 labels and at least one label other than a maximum. Every probability r satisfies H(r)≥2log2 min(1/2,1−max r): if max≥1/2 use binary entropy concavity, else H≥log2. Thus μ(U)Θ(U)≥γ_k d(F_U). E empty/full and no surviving records require only the corresponding zero or deletion bill. Therefore Σ_{F}d≤W(E) for every true family F, precisely the Hall/mincut condition for source records to genuine external testers with capacities W. Full maxflow extends every record exactly. This is strictly stronger than an aggregate unmarked splitter obligation.

A fixed common nonempty physical core P⊂R_ω may have unlimited repeated occurrences (no incidence ceiling charged at its labels), because candidate testers never belong to P and all remaining surviving tuples lie in one overlap component containing P. If each record has ≥2 variable labels and pooled incidence only on variable labels bounded by m, same demand bound by μ(U)/2 and μ(U)−max holds: each record has some nonmax variable. For one variable y, require its load ≤min(m_y,max_{a∈P}m_a); then demand≤μ(U), and ≤μ(U)−max if variable dominates; H≥log2 times that upper bound suffices with half γ_k. All common pin labels distinct from tester. This helps a prescribed actual frame but does not pay every mixed endpoint projection automatically.

## 3. Exact conditional tester relative to multiple genuine proper tags

Let actual metadata h=(h_1,...,h_l) be named coordinates distinct from the variable-role labels used in the incidence proof (may include a fixed valid common core in the pinned variant with its own conditions). For every subset S of these coordinates and value tuple t=h_S, let q_{j,t_j}∈(0,1] be an actual checked prior bound. Assume real subset endpoint inequalities
    Σ_{ω:h_S=t,z∈R_ω} d_ω ≤ L_S m_z Q_S(t),
    Q_S(t)=∏_{j∈S}q_{j,t_j}.
For common pins use variable incidence version and enough extra hypotheses to bound the one-variable load. These are assumptions on ACTUAL proper projections, not inferred from individual marginals. In the nonpinned variant let D be the requested collection of tester projection subsets, including ∅ for pooled. There is ONE actual extension with old record marginals EXACT d_ω and
    F(h_S=t,z) ≤ C W_z Q_S(t) for all S∈D,
    C=|D|(1+k Σ_{S⊂[l]} L_S).

Proof by genuine cover and randomized activation (not sampling any output independently). For a source subset F and marked conditional tester values P_{S,t}, suppose for every ω∈F its ENTIRE allowed tester set is covered by union_{S∈D} P_{S,h_S}. Independently activate each elementary (j,u) with probability q_{j,u}; activate record ω iff all its flags activate, then give it scaled demand d_ω/Q_[l](h). Let actual incident load at z be A_z. Thin each active record by 1/max(1,max_{z∈R_ω} A_z/m_z). Result has combined incidence≤m, so Theorem 52.T applies.

Conditional on a fixed ω activated, expected incident load at z divided by m_z at most Σ L_S: expand
    ∏_j [1+(1/q_{j,h_j}−1)1_{h'_j=h_j}]
as sum over S; each true subset bound then contributes ≤L_S. Conditional expected thinning denominator ≤1+kΣ L_S; Jensen yields expected surviving demand≥Σ_F d_ω/(1+kΣL_S). For each selected ω all relevant local tester marks are among physical union of P_{S,t} whose selected coordinate flags all occurred. Untagged Hall bounds surviving demand by W of that union. Expectation≤Σ_{S,t} Q_S(t)W(P_{S,t}), charging a shared tag conditional stock exactly once per resource. Thus cover inequality. Weighted LP threshold at λ_ω/|D| turns arbitrary nonnegative source objectives and tester projection weights into this cover, integrate to obtain exact feasible full original demand with stated capacities. One joint law meets every requested subset cap, not separate optimizers.

In single-tag case (∅ and one tag) can sharpen: independently activate entire tag with probability q_i, assume per-tag original endpoint incidence≤q_i m and global≤m; conditional expected denominator≤1+k because OTHER tags independent and own demand scaled≤m. Layered maxflow source→record→(tag,z)→z→sink directly uses cover inequality, no extra threshold: exact source demand, pooled tester cap (1+k)W, tag-tester cap (1+k)q_i W. For pairs k=2, factor 3. General subsets simultaneous proof above remains valid with stated conservative constant.

## 4. Across arbitrary actual fine grades, summable caps

For original actual paid proper projection including metadata subset S plus one variable endpoint x, assume cap p^A (∏ m_t^{1-ds}) m_x^{1-ds}, fixed A,d>0. Grade the *smallest actual variable atom* m_*∈(a_j exp(−1/s),a_j], a_j=M exp(−j/s). On each grade divide its entire record demands by D_j=k e^d p^A a_j^{-ds}, giving every combined endpoint bound above with L_S≤1 (the variables need not equal grades; m_x≥a_j e^-1/s). Set q_j(u)=m_u^{1-ds}. Apply true law, restore original D_j before pooling. On the noncoarse tester sector m_z≤a_j,
    Σ_{j:m_z≤a_j} D_j≤k e^d p^A m_z^{-ds}/(1−e^{-d}).
Since W_z≤p^O m_z at fixed k, every requested genuine metadata subset plus tester is atom-power paid on ONE physical law across all grades with no bin-count expense. For m_z≤a_j^θ fixed θ>0 use d/θ. No guarantee that the noncoarser or correctly signed/eligible sector has appreciable mass. Cannot include variable endpoint itself as a metadata tag under a fake extra m_z product bound: those true mixed tester–endpoint projections still need the star/balanced/other actual cap mechanism.

Independent audits: coordinator derived bounded tuple module budget/Hall, structural and global agents verified exact overlap geometry, normalized product moment, Gibbs/radius, pooled incidence. Parameter worker independently proved pair case and global worker exact tagged cover activation. All real roles; no use of paths as direct required adjacency. Exact preservation of actual old record (including required seed sign if already present) is now unconditional, but the new tester is an arbitrary actual nonconstant word, not the prescribed missing pattern.
