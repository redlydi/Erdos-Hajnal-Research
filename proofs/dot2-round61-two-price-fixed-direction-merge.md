# R61 — Fixed-direction simultaneous two-price merge

PARTIAL. Safe worker and Dot-2 root. This is stronger than one-price dominance LP: uses exact original graph-only stationarity for BOTH prices; no need to reverse the actual x→a foreign direction, no need to assume comparable atoms, even microscopic. The averaged dual pays broad real splitters/desynchronizations. It does NOT force their signs to be the desired new pinned edge.

## 1. Exact two-rank virtual merge without graph editing

Use original R58 graph-only positive owner with u,v feasible old stable/clique prices, m prior, s<=1/2, W=max(1/u_i,1/v_i)<=CT, h0_i=m_i−gamma/n. Exact full stationarity u_i v_i=C_0 m_i^s for SAME C_0 all actual labels. Let (x,a) be an actual nonedge (stable-compatible foreign pair). FIX direction donor x→recipient a. The full proposed merge deletes x, transfers u_x additively to a's stable price, raises v_a to max(v_a,v_x). Unconstrained trial product ratio at a is
    R=(1+u_x/u_a) max(1,v_x/v_a) >=1+(m_x/m_a)^s.
This is by the actual product stationarity both when v_x>v_a and when v_x<=v_a. Therefore potential power excess after FULL source mass debit is
    (m_x^s+m_a^s)^(1/s)−m_x−m_a
    >= M_pair [(1+h^s)^(1/s)−1−h] >= M_pair h^s,
where M_pair=max masses, h=min/max, Bernoulli and s<=1/2. Exact old price stationarity gives h^s>=1/W²; on R58 hard scale explicit m_min≥gamma/n and m_max≤p0^(xi/s)n^(−1+eps/s) even gives h^s≥gamma^s p0^(−xi)n^(−eps)≥1/(C T). No comparison of local price ages required.

Choose d_i=M_pair/W² (or M_pair/(C T) on the audited sharper bound). Scale BOTH transfer increments continuously by θ∈[0,1] to get exact
    Δ_i=m_a[(1+θu_x/u_a)(1+θ(v_x/v_a−1)_+)]^(1/s)−m_a
        =h0_x+d_i.                                     (61.3)
At θ=0, Δ=0; at θ=1 full excess bound and h0_x<=m_x prove existence. Unlike one-price transfer, d need NOT be <=m_a in this actual matching. We later use averaged cap, not pointwise arbitrary atoms.

## 2. Simultaneous physical blockers in both signs

Take any literal matching of disjoint nonedge pairs x_i→a_i, directions fixed by original law. Cover variables f_z,g_i. For EVERY actual label b in D_i^+=N(x_i)\N(a_i) OR D_i^−=N(a_i)\N(x_i), impose f_{a_i}+f_b+g_i>=1. D^+ blocks stable append of x, D^- blocks clique replacement by x; no endpoints within these sets. For every physical pair i<j with actual different bits on x_i x_j versus a_i a_j, impose f_{a_i}+f_{a_j}+g_i+g_j>=1. (Some constraints unnecessary if a v-boost zero, but safe to impose.) Cost of g_i=d_i; f_z=h0_z+d_i if z=a_i else h0_z. Round at 1/4 to actual deleted F and cancelled edges R.

Active i if not cancelled and recipient survives. PHYSICALLY remove all active sources X_act in addition to F. Real graph retained G[V\(F∪X_act)] is H-free by heredity, no editing of signs. Increase u_{a_i} by θu_{x_i}, v_{a_i} by θ(v_{x_i}−v_{a_i})_+ for active recipients. Rest old. Feasibility of stable price: for any actual retained stable packet append all active sources corresponding to recipients it contains. Each appended source compatible with every retained label by D^+ constraints (including its own recipient), and with each other appended source by true mismatch constraints. Old stable packet weight dominates trial weight. Feasibility of clique price: in any actual retained clique replace each positively v-boosted recipient by its old source (do not append the recipient). It is adjacent to every other retained clique label by D^− constraints, and all replaced sources mutually adjacent by mismatch constraints. All labels distinct; old clique weight dominates trial since transfer ≤v_x−v_a. This verifies simultaneous feasible tests for both prices in the original graph even when sources are not stable.

Exact original proper power bound on real induced complement F∪X_act:
    1−m(F∪X_act)+sum_active Δ_i <=1−gamma |F∪X_act|/n.
Hence sum_active Δ_i<=h0(F∪X_act)<=h0(F)+sum_active h0_{x_i}; by (61.3) obtain sum_active d_i<=h0(F). If no labels removed, use full original power. This source-deletion refund is stronger than merely zeroing price at x: exact old gamma/n cardinal refund included once. Inactive demands paid by F recipient cost or R cancellation cost. Thus sum_i d_i<=4 fractional cost. Physical LP dual gives joint packing of total≥sum d/4, using literal forward/reverse discriminator triples or two-pair bit-mismatch records. All actual signs prescribed by their constraints; do not infer unspecified crossed signs.

Complement variant for compatible positive pair uses swapped price roles/adjacency, same product stationarity and same actual proper deletion score.

## 3. Broad averaged label caps despite recipient atom imbalance

For any genuinely paid actual compatible foreign relation f(x,a) between disjoint original X and outside X, mass g, unaries≤D m, take bipartite fractional matching p_i=f_i/(D M_i), M_i=max endpoint mass. Real matching decomposition with inclusion p_i. Demand d_i=M_i/W² (or M_i/(C T)) is fixed in ORIGINAL direction. In each realized matching use §2 dual then average over matchings. Total mass≥g/(4D W²), or ≥g/(4 C T D) on sharper audited scale. Each actual pair resource ≤p_i d_i=f_i/(D W²). Label extra charge is NOT assumed ≤m_a per matching; instead average exact
   sum_{i:recipient=a} p_i d_i =sum_i f_i/(D W²)≤m_a/W².
Thus aggregate label tariff≤h0_a+m_a/W²≤2m_a, same with C T. This is true unaried broad original payment even wildly imbalanced atoms. Independent isolated Bernoulli activation gives lower demand by at most factor 8 with corresponding joint inclusion bounds (but not product of dual demands).

Choose any actual participating trigger edge when tagging records, attach original history conditional on this physical pair after selecting witness. Old tag projections inherited up to common scaling, but new witness joint caps not automatic. If input from R60.C2/61.2 and cold X,Y, can keep original real z with a−z positive and x−z negative. A D^+ record gives x−b positive, a−b negative (literal opposite private wing). D^− gives x−b negative,a−b positive (same direction foreign wing). If old target z drawn *after selection* from its actual conditional on (h,x,a) with measured cap T^O τ (obtain by trimming (h,x,a) density below η m_a in R60.C2, loss≤η), then b=z coincidence≤T^O max τ, microscopic under actual cap. Thus even same-direction foreign wing can be a new distinct physical label. It may still be outside original Y. Two-pair records give actual mismatched source-source and recipient-recipient signs, and with independent old conditional target attachments cold X,Y controls wrong cross x−z' and x'−z. No forced arbitrary H.

## 4. Gap

Both prices and fixed direction are now paid together without using H-safe edits or assuming ordinary comparable atoms. Broad packing alone can pay all demand, so no strict original contradiction yet. Need localize new discriminator in original bank or convert many actual same-direction/split/discrepancy outputs to arbitrary fixed forbidden H/full score gain with jointly paid proper faces. Old native source locality remains OPEN. This result is not a proof of EH.