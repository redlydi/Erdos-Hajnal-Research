# R135 CP04 — actual common target normalizer paying J, and exact laminar dictionary compression

**PARTIAL.** Original R35. Scope audit from the stationary, foreign and adversarial lanes. This checkpoint deliberately distinguishes a constructed common column from independently chosen columns.

## 1. Common-target minimum capacity, any measured multipliers

Fix k separate actual source charts σ_i on the same recorded history, one actual I∩X receiver stock, total old u rank≤1. Choose positive actual multipliers b_i(y) and B>0. For subsets of σ_i mass≥h_min define
 w_i(z,A_i)=u_z min(1,B Σ_{y∈A_i:y~z} σ_i(y)b_i(y)),
 W(A_1,...,A_k)=Σ_z min_i w_i(z,A_i).
Assume on ALL eligible subset tuples W≥b0>0. Take d=1+δ, δ∈(0,1), and minimize W(T_1,...,T_k)/Π_i σ_i(T_i)^d. At minimum h_i≥b0^(1/d): compare full charts, W(full)≤1 and Π h_i≤each h_i. Let W0=W(T), ν_i=σ_i|T_i/h_i, ρ_z=min_i w_i(z,T_i)/W0. For eligible A⊂T_i, minimization with all OTHER sets unchanged shows W(T_1,...,A,...,T_k)/W0≥(σ_i(A)/h_i)^d. Use flow with row d ν_i, col ρ, actual arc L_i ν_i(y)b_i(y)u_z with L_i=B h_i/W0. Crossing minimum of incoming from A and column cap sums EXACTLY W(T_1,...,A,...,T_k)/W0: min of the other capacities and the new raw same-source capacity, which only decreased upon restriction. Therefore eligible mincuts≥d(1−h)+h^d≥1. Ineligible source cut h<h_min/h_i is paid by remaining row capacity if h_min/h_i≤δ/d. Each exact mass-one plan saturates COMMON physical ρ. Divide by d, obtaining each source≤ν_i and EXACT same target ρ/d. Can attach conditionally at that actual target; old source roles distinct if banks disjoint. This differs from CP02 common-SOURCE theorem with possibly disjoint target columns. No unconditional W lower follows from individual trace ranks.

## 2. Use paid multipliers, then exact numerical J without generic AP substitution

In fixed planted h=(a,b), take Q prior κ (original q conditional) ≤D_Q m_q; private priors σ_P≤D_P m_y/max(u_a,u_y), σ_R similarly. Use b_Q(y)=1/u_y, b_P(y)=max(u_a,u_y)/u_y, b_R similarly. True arcs into I∩X obey
 F_i(y,x|I,h)≤ L_i D_i/h_i · m_y u_x/u_y.
Root conditional row ≤κ/h_Q (scale uniformly by a measured lower h_Q if exact original root domination is desired). Suppose all the quantities 1/h_i, L_i, D_i bounded by one fixed power p^C on a good set of (h,I) of original probability p^-C0. Normalize construction without conditioning the original SAT law: take zero output on excluded histories. Averaging over I with u_x P(x∈I)=m_x yields F_i(y,x|h)≤p^C1 m_y m_x/u_y, and exact common target τ_h(x) with τ_h≤p^C1 m_x (since ρ≤u_x/W0 and W0≥b0, assume b0≥p^-fixed). Hence
 τ_h(x)≤p^C1 m_x [n(x,F_i)]
for every i, with one common τ. Jensen over m gives the exact original
[
E_R J≥p^{-3C1} E_R\sum_x m_x(τ_h(x)/m_x)^3
       ≥p^{-3C1}(E_R\sum_x τ_h(x))^3≥p^{-3C1-3C0}/8.       (135.8)
]
Here d≤2. Every marker and q in their actual old stock, x∈X and distinct role signs literal. This is a true numerical-J conversion for **paid** (not native-only) capacities with a common physical target. The missing lower bound is W on actual measured source tuple subsets or another proof of poly common paid flow. Normalizing source with multiplier 1/u_y on all roles erroneously introduces a potentially superpolynomial extra inverse on private arms. Ordinary trace alone not enough unless measured simultaneously, and separate exact columns can have disjoint support.

Even simpler, W(full) averaged over original I being polynomial already implies numerical J by the same Jensen argument when σ_i b_i≤poly m_y/u_y. No need normalize if only scalar is required. Thus proving polynomial common paid W is itself the hard visibility step, not a way to infer it from separate native ranks.

## 3. Exact global laminar columns admit a 2-mask dictionary of bounded aggregate rank

Fix actual source chart Y, old SAT I, each trace S_y=N(y)∩I has rank≤a≤p^-c. Suppose all nonempty physical column sets Y_z={y:z∈S_y} are globally laminar (not merely restricted to a stable sample). Merge equal sets into forest nodes with weight sum of original u_z. Inclusion yields a finite forest; each source trace is exactly one ancestor chain ending at some node. Every path to an actual node has old rank≤a by choosing a real row in that node. Total forest weight≤1. Mark a node heavy if total weight of its subtree exceeds a. The heavy induced forest has at most 1/a terminal heavy leaves (their subtrees are disjoint). Take a mask consisting of full path to each terminal heavy leaf; each rank≤a, aggregate≤1. Take also the full subtree of each maximal nonheavy node (root or child of heavy). These are disjoint, each rank≤a and aggregate≤1. Every actual source trace lies in union of at most TWO of these masks, one heavy prefix, one light tail; no uncovered residual. CP03 (135.6) its two-mask extension gives strict original contradiction on any ordinary-age-poly source chart. Thus exact GLOBAL laminar profiles cannot survive the full positive hard original optimizer at ANY trace age. No marker clique conditioning. Dot2 R116.02 only forces laminar columns on each actual stable marker sample, and such samples have superpoly-small ordinary μ. No valid global laminarity inference yet. Dot2 R117 CP02 2e5c2b664a51b8151f314325aee70616ce3a7ffc explicitly exhibits a projective-plane exact-mask obstruction without actual graph chord constraints; its no-apex chord observation excludes that particular plane on a broad source chart. General core globalizing remains open.

## 4. Finite verification and latest cross-check

R135 CP01 finite sector diagnostic reproduced in direct computation at J=7,B=8 (336 labels): total mass 0.9999999999999977, old fixed-prior stable incidence error <2e-18, actual reference packets stable, max old clique edge sum=1, red radius 0.120748299319728; all 3,136 actual original marker pairs have J=0. It is not a full positive hard owner. A strengthened variant from audit uses stable role rank weights ε,ε,1−2ε (ε=1/J), complete A-P and B-R across sectors, and nearunit absolute common source and receiver support ranks, yet no strict excess; same bipartite all-prior LOG≤0 proof. No claim under full singleton/η conditions.
Dot3 latest R282 CP06 3fb2de8fab10e2abd79ea7bf2ec8607061cc5429 independently constructs fixed-H, all-proper-score, all-cut native conductance, one-bank universal motifs and exact stationarity with a cold prescribed seam; full singleton positivity fails. Its exterior pressure includes real multi-rank costs, not a pinned completion.
Status PARTIAL, decisive missing full-R35 paid common W (or strict original score gain). 
