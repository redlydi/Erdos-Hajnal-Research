# Dot-2 round 4 — edge reuse, real contact pools, and preprocessing

Start: 4322defeaf9f3d9d8d917c936e4ebb39fc89492e. This pass only treats the prism-free complement. The full density step and the single-forbidden C₆ case remain open. No Lean run is claimed.

Let J be an n-vertex product-c-critical graph: κ(J)=α(J)ω(J)<n^c, but every proper nonempty induced subgraph has κ≥its order to the power c. A vertex set Z of size z≥y^ρn is y-sparse if the induced maximum degree is ≤yz. Blockades below are within J[Z].

## 1. Criticality forces support in many actual groups

Take h disjoint groups P_i of equal order r. For u∈P_i let d(u) be the number of other groups in which u has a neighbor, and let d̄ be the mean over the hr vertices. If ℓ=ceil(2(2n/r)^c)≤h, then

    d̄ > (h−1)(r/(2n))^c/16.                                      (1)

Indeed choose ℓ groups uniformly. Conditional on retaining the group of u, its chance to hit any other chosen group is at most (ℓ−1)d(u)/(h−1). Delete such vertices. If the inequality failed, expected loss would be at most ℓr/8. One choice then leaves at least ℓ/2 groups each of order ≥r/2, pairwise anticomplete. This contradicts criticality since κ(J)≥(ℓ/2)(r/2)^c≥n^c.

One may first resample independent uniform r′-subsets of the groups, for any r′≤r with ceil(2(2n/r′)^c)≤h. Conditional on retaining a given u, the chance of hitting the j-th subgroup is ≤min(1,r′ deg_{P_j}(u)/r). Averaging (1) shows that the mean over u of the sum of those truncated degree terms is > (h−1)(r′/(2n))^c/16. Thus inherited criticality constrains actual degrees after thinning, not just original support labels.

## 2. A deep-scale obstruction to low edge reuse

Suppose there are k raw blocks of width w≥C y^B z. For v in one block, call another block heavy if it contains ≥θw neighbors of v, with θ=y^q, q>1. Let H(v) be their number. Suppose each real cross edge vu participates in rainbow triangles with a third vertex in at most D distinct blocks. Fix v and take r=floor(θw)≥θw/2 neighbors in each heavy block (θw≥1). For u in one selected neighbor group its support to every other selected group makes a real triangle on vu. Thus its support count is ≤D. Applying (1), or using h<ℓ directly, gives
     
    H(v) = O((D+1)(n/(θw))^c).                                      (2)

The constant is absolute for c≤1/4. Let R be a uniform integer bound on H(v). Choose floor(k/(8R)) original blocks uniformly, and remove any vertex heavy toward another chosen block. Expected loss is ≤one eighth of the chosen mass. Some choice leaves at least half the chosen blocks at width ≥w/2, each vertex with at most θw neighbors in any other retained block. If θ α(J)≤1/4, greedily take stable sets across these blocks. Until we exceed α(J), prior choices remove at most w/4 vertices from the next block, and criticality gives a contribution at least (w/(4n))^c α(J) there. Hence the array contradicts criticality whenever, up to a sufficiently large absolute constant,

    k ≫ (D+1)(n/(θw))^c (n/w)^c.

At y≤n^(−σ), qσ>c ensures the needed θα(J)≤1/4 for large n. In particular with k≈y^(−a), for tiny c, bounded or slowly growing D is impossible. This is stronger than the rainbow-triangle-free special case D=0: deep criticality enforces edge reuse across polynomially many distinct groups, not merely a large number of rainbow triangles or a heavy color table.

**Thick variant.** Put r=floor(θw) and τ=r/(8α(J)). Say a cross edge vu has a thick extension in a third block if it has >τ common neighbors there. If every edge has at most D such third blocks, the proof of (2) adapts. Inside the h heavy neighbor groups of v, sample floor(h/(8(D+1))) groups; remove any u with >τ neighbors in some other sampled group. That event is controlled by its at most D thick indices. After deleting bad groups at least half the sampled groups have width ≥r/2 and each vertex has ≤τ cross degree into every other. Greedy independent-set stitching inside the neighborhood of v loses at most τ α(J)≤r/8 in each target and yields (2) with another absolute factor. Therefore an array satisfying the quantitative deep-scale threshold has an actual edge thickly reused in many third indices. Moreover there is a matching of Ω(w) such rich edges: if a maximal matching is shorter than w/4, remove its endpoints, leaving width ≥w/2 in all blocks and reapply the criterion with the smaller width and its corresponding threshold τ. Define richness at that smaller threshold from the beginning, so that taking subsets cannot create richness. This argument can also be applied on any subarray that still meets the threshold.

The hard requirement is still a common interaction of rich edges of opposite shores; having one large matching somewhere on each shore does not locate them on the same pair of indices. The companion note shows why even literal thick reuse without heredity is not enough.

## 3. Real matched contacts produce anticomplete external pools

For two fixed raw indices i,j, use the usual good shores with own cross defects ≤ew per vertex and remote cross degrees ≤βw. Let M_A and M_B be actual edge matchings on the two opposite shore pairs (A_i,A_j) and (B_i,B_j), of sizes ≥100(e+β)w. To each edge assign its own nonzero weighted pool of exterior common neighbors. Assume every eligible root has degree ≤βw to each of the four raw parts. Independently sample one edge from each matching. For a fixed A-edge, at most 2(e+β)w B-edges fail either the two own cross adjacencies or the two remote cross nonadjacencies. Also at most 2βw B-edges touch any given root of the A-edge pool, and vice versa. By averaging and Markov some compatible pair loses less than one quarter of each pool's weight upon removing roots that see the other edge. The two remaining pools are exactly anticomplete: an edge joining them completes the two triangles to a prism. Roots do not need to be in the same or even indexed third block. This is an actual-edge statement, and applies to arbitrarily weighted root pools.

A useful multi-slot version: choose d such matching pairs (disjoint index pairs when seeking independent sign information). Suppose an exterior pocket b has an assigned sign at each slot, and each vertex supports at least an absolute fraction δ of the actual matching edges of its assigned sign at each slot (sees both endpoints). Sample one prototype per sign/slot, independently. Conditional on a hit, incompatibility and unwanted incidence with the other prototype cost at most .05 probability by the preceding counts. A realization therefore retains at least (.95δ)^d b fully active roots. Distinct surviving sign words are anticomplete. If M is the largest original word-cell size, criticality contradicts
 
    (.95δ)^d b · M^(c−1) ≥ n^c.

For d=O(log(1/y)) and δ absolute this has polynomial loss. It lowers the witness demand from uniform dense triples to repeated incidence with actual prototype edges, but that incidence and dispersion still need to be established.

A separate single-contact improvement: for any adjacent roots a,b, set U=N(a)∖N[b], V=N(b)∖N[a]. If Q⊂U is a clique, adjacent vertices in V have comparable traces on Q, otherwise two opposite differences in Q form the triangles giving a prism. For a proper exterior bank Z′⊂V with D≤deg_Q(z′)≤2D, D≥1, let M=|Z′| and Δ* be max degree from a Q vertex into Z′. Sample Q vertices independently with probability 1/(4D). Each z′ has a unique selected neighbor with probability ≥1/8 by Bernoulli's inequality. Distinct singleton-trace cells are anticomplete and have width at most Δ*. For some sample, criticality implies M(Δ*)^(c−1)/8 < n^c. This uses actual adjacency in the private banks. To apply at raw width, the still missing input is a high-coverage tip clique with diffuse union, not just many rooted triangles.

## 4. Two more quantitative reductions

**Connected preprocessing (elementary).** For any nonempty U, components of J[U] are pairwise anticomplete. If all components are proper in J and their largest order is m, criticality gives |U| m^(c−1) ≤ Σ_component |component|^c < n^c. Thus one component has order >|U|(|U|/n)^(c/(1−c)). If U=V(J) and J is connected, take U itself and use the nonstrict size bound directly. Applied to Z with ξ=ρc/(1−c), we retain at least y^ξ z vertices and relative max degree ≤x=y^(1−ξ). Every proper module in this connected induced graph has order ≤x times its order: connectedness gives an outside vertex adjacent to, and hence complete to, the module. This improves the loss in the earlier external module preprocessing. If a square step with mass loss x^B held on this restricted connected no-large-module class, it would give original exponent p=2−2ξ>1 and mass exponent ξ+B(1−ξ); choose ρ>B and then c small to satisfy ρ(p−1)>ξ+B(1−ξ). It does not establish that square step.

**All-scale exact cut from very sparse raw cross edges.** Suppose a proposed contraction fails even at order M=y^D z. In any set S of order ≥8M, fewer than ceil(|S|/4) vertices have internal degree ≤y²|S|/8, since taking ceil(|S|/4) of them would be an eligible y²-sparse set. Take raw blocks A,B of equal width w with max cross degree ≤θw in both directions, θ≤y⁴/1024, and M≪y⁴w. In each of two rounds choose a cross edge between internally high-degree vertices of the current sets. If there is no such edge, those high-degree sets already give an anticomplete pair. Otherwise keep in each set the neighbors of its own chosen endpoint minus neighbors of the opposite endpoint. This leaves widths at least y²w/16 after the first round and y⁴w/512 after the second. A third cross edge would make both sides triangles with just a cross matching, a prism. Thus the remaining sets are anticomplete, giving width Ω(y⁴w) at every scale. The statement is pairwise only. Repeated y⁴ trimming to synchronize polynomially many pairs can lose a superpolynomial fraction; this is not yet a full density step.

The reuse estimate and its deep-scale implication, the contact cut, and the elementary component preprocessor were checked directly. No new proof of the original sparse orientation or a result from Dot‑1 is claimed. Next: use inherited criticality to force interactions of opposite-shore contacts that actually reuse many third index groups, or establish a polynomial-width refinement over many approximate cuts at once.

## 5. Two ways to quantify the mass of real witnesses

**Triangle-book count.** Use h heavy neighbor slices of a fixed v, of size at least θw each, and let T_v count the edges between different slices (actual rainbow triangles through v). Pack disjoint stable s-sets in each slice until they cover at least half of it, where s=ceil[α(J)(θw/(2n))^c]. Inherited criticality permits each selection while at least half of the slice remains. Sample one packet independently per slice. The expected number of cross conflicts is at most 4T_v s²/(θw)², since each vertex has inclusion probability ≤2s/(θw); deleting one endpoint per conflict leaves a stable set. Thus if hs≥2α(J), then
     
    T_v ≥ h(θw)²/(8s) ≥ h(θw)^(2−c)/16
     
when θw≥1. In a deep critical array large enough for the final stitching step of §2, h cannot be uniformly bounded by ceil[2(2n/(θw))^c]. Hence there must be a vertex with a large true triangle book at this scale. This is stronger than asking every triple to have a large packing; disjoint matchings per triple can have small book counts at each vertex.

**Weighted private contact inequality.** In the clique Q and private bank Z′ of §3, put Δ_a=|N(a)∩Z′| for each tip a∈Q with Δ_a>0. Sample tips using independent probabilities p_a. Different unique-tip classes are anticomplete, and each has size at most Δ_a, so inherited criticality gives
     
    Σ_{v∈Z′} Σ_{a∈N_Q(v)} Δ_a^(c−1) p_a Π_{b∈N_Q(v)∖{a}}(1−p_b) ≤ n^c.
     
If for each v the sum of p_a over N_Q(v) is ≤1/2, each product is ≥1/2 by the union bound. Summing by a yields Σ_a Δ_a^c p_a≤2n^c. By nonnegative linear-programming duality, there are weights λ_v≥0 of total ≤4n^c with Σ_{v∈N(a)∩Z′} λ_v≥Δ_a^c for every tip a: the primal is to maximize Σ_a Δ_a^c q_a subject to Σ_{a∈N_Q(v)}q_a≤1, and use p=q/2. This weighted consequence is independent of dyadic degree buckets; it constrains the actual common witnesses but does not yet force the required dispersion.
