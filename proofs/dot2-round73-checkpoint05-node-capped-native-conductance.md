# R73 CP05 — native node-capacitated conductance extraction

Splitter direction plus root independent old-incidence proof. Upgrades R72 CP17 component mass to a real uniform statement for EVERY actual binary cut of a common region. Does not conflate this with one common expanding stationary kernel, or path with required direct edge.

## 1. Old flat packet lemma

For a nonempty actual stock C, q=m(C), original hereditary stable floor α_u(S)≥K m(S)^s on all actual S⊂C (R35 §1, full V also), there is a genuine stable witness law on C with inclusion
f_C(x)=b_C m_x/(q u_x),  b_C=(1−s)K q^s.
Proof via convex hull of stable incidence vectors, downwards closed. To dominate the indicated inclusion vector it suffices to test each nonnegative linear functional with coefficients u_x h_x, h_x≥0. Put A=max_{stable I⊂C}Σ_{x∈I}u_x h_x. For every λ>0, A≥λ K m({x∈C:h_x≥λ})^s. Integrate the upper bound min(q,(A/(Kλ))^(1/s)) on level-set mass, splitting at λ=A/(Kq^s). Gives Σ_C m_x h_x≤A q^(1−s)/[(1−s)K]. Thus every nonnegative linear separator is satisfied. Downward hull can be realized by actual witness law (thinning real stable labels); exact displayed inclusion follows. This proves the claimed old packet with no assumption that local optimum transfers. Also analogous for negative sign using clique floor.

## 2. Approximate token×bin rank bill

Partition actual stock S of mass b into actual cells from token×bin, each token total≤W, bin total≤2W. Let N be number of nonempty cells and Δ sum of real original red native conflicts m_xm_y/max(u_x,u_y) across DISTINCT token AND bin (unordered). Independently activate each cell C with probability q_C/(8W), discard any selected cell sharing a token or bin with another selected. Conditional on its activation, probability surviving ≥1−3/8≥1/2 (union bound on other activations of incident cells). Sample the actual flat packets from §1, independently before activation. Expected selected old stable weight before true conflict repair ≥(1/(16W)) Σ q_C b_C. For each literal red conflict between selected packets from distinct tokens/bins delete smaller-u endpoint, remove each actual vertex once. Two selected cells probability≤q_Cq_D/(64W²), and flat packet unaries b_C m_x/(q_C u_x), b_C≤1, so expected deletion ≤Δ/(64W²). Actual survivors stable globally. Hence
(1−s)K b^(1+s) N^-s/(16W) ≤ 1 + Δ/(64W²).              (N73)
True age-age heterogeneity allowed, no minimum cell width.

## 3. Uniform native expansion of a single actual region

Let T genuine cover mass b0≥p^-a, 0≤a<c<1 fixed, partition into n≤p^B actual tokens each mass≤1/p. Let W=p^-c, and φ=W p^-ε for ANY fixed ε>0. Consider ONLY actual positive edges between distinct tokens with capacities κ_xy=m_xm_y/max(u_x,u_y). Then for all sufficiently large p there exists ONE actual region U⊂T, m(U)>W, such that EVERY partition U=A⊔B with both nonempty supports a genuine cross positive native flow on those same A,B with mass ≥φ/(1+φ) min(m(A),m(B)), row/col caps m_x, edge caps κ_xy, all in original graph.

Proof. Recursively split any current region V' of mass>W whenever it admits a trisection V'=L⊔R⊔S with L,R nonempty and m(S)+Δ(L,R)<φ min(m(L),m(R)); Δ counts only real intertoken native edges. Delete S, recurse L,R. If stops with large region unsplittable, see below. Otherwise all leaves have mass≤W. At each split charge min(child masses) to labels in the smaller child. Along any label's path, on each such charge the region shrinks by ≥2, while prior parent mass>W; number of charges≤L_W=1+ceil(log_2(1/W)). Sum charges≤b0 L_W. Thus total removed mass≤φ b0 L_W=o(b0); total native cost of actual cross-leaf cut edges ≤φ b0 L_W (each edge between distinct surviving leaves separated at one true split). Group whole surviving leaves into bins of mass≤2W, ≤1+ceil(1/W) bins. On remaining stock b≥(1−o(1))b0, token×bin cells N≤p^B(1+ceil(1/W)); cross token/bin errors native Δ≤φ b0 L_W. Apply N73. LHS≥(b0/W)p^-o(1)/constant→∞, since c>a, K^-1=p^o, s→0. RHS≤1+(b0/W)p^-ε L_W/64=o(LHS)+1, contradiction. Therefore unsplittable U>W exists.

For any actual A⊔B=U, build standard capacitated bipartite network: source→x∈A cap m_x, x→y cross genuine intertoken red cap κ_xy, y∈B→sink cap m_y. A minimum cut deletes charged endpoint labels S_A,S_B and pays actual edge area across remaining A',B'. Its cost C=m(S)+Δ(A',B'). If a shore empty, C≥min(m(A),m(B)). Otherwise unsplittability gives C≥φ min(m(A'),m(B'))≥φ (min(m(A),m(B))−m(S)); also C≥m(S). Combine C≥φ min/(1+φ). Maxflow-mincut gives true native cross law on original labels, with exact finite network. This quantifier is every cut of the SAME U; the flows may differ by cut.

## 4. Remaining short-cycle issue

No single stationary kernel is asserted to achieve all these cut bounds at once. Averaging a fixed finite family of cut flows does give each its own share with polynomial loss if family count polynomial, but arbitrary cuts may be exponentially numerous; and even a rapidly mixing graph at token level need not return to same actual label or force required chord. This theorem extracts quantitative real native conductance, not arbitrary prescribed signed cycles. Next seek simultaneous flow-cut dual or fixed-H restriction on a large ancient conductance region.
