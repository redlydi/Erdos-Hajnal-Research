# DOT-1 R106 CP03 — Joint root/bias LP and prime exact-score reduced fixture

PARTIAL. R35 LOG, actual original prices/roles. Dependencies: R105 80b2ea8d19694e09a79a87c069f87b5b737bfa80; independent Dot3 R203 CP04 a49d61bb16ae3c9877919938e9d065faa04a0468; Dot3 CP05 a3dfabe15075304c3ddada48685e753e8f237a84; Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c.

## 1. One exact linear feasibility problem for activation AND bias

Keep original physical marker priors α,β, actual eligible original qx+ histories h=(q,x), actual private clipped inventories s(h,a,b),r(h,a,b) and real guard predicate G. Use fixed genuine common donor stock S_h and the fixed bounded physical order charge D(h,a,b) of Dot3 (203.13) at specified L≥1, 0<g≤1. This is fixed data independent of the selected root flow. Let P be convex compact root-flow polytope Γ≥0 on actual qx+ arcs with q rows ≤μ_U, x columns ≤m, arc caps C m_q m_x/u_q.

Choose variables Γ∈P and actual nonnegative A,B sublaws on (h,a,b):
  μ_A(h,a,b)≤L α_a β_b Γ(h)1_G s(h,a,b),
  μ_B(h,a,b)≤L α_a β_b Γ(h)1_G r(h,a,b),
  |μ_A|=|μ_B|=g,
  Σ D(μ_A−μ_B)≤b.                                  (106.4)
These are LINEAR constraints, including true guard signs before any optimization. No prior frozen P_A or P_B required; marker priors are the original dominating reference, not a new selected pair distribution. Exact equality of masses ensures true subprobabilities; no assertion of equal marker rows (not needed for the scalar J target).

For all U,V real, W≥0 define the actual nonnegative history reward
  c_h=L Σ_{a,b} α_a β_b 1_G[s(U−W D)_+ + r(V+W D)_+].
Then (106.4) is feasible IFF
  max_{Γ∈P} Σ_h c_h Γ(h) ≥ (U+V)g−W b
  for every real U,V and W≥0.                        (106.5)
Proof: allow μ_i satisfying only their box caps and Γ∈P. This is a compact convex polytope. Map linearly to (|μ_A|,|μ_B|,−ΣD(μ_A−μ_B)); add the closed downward ray in the last coordinate. The target (g,g,−b) belongs iff every separating linear functional has nonnegative coefficient W on the unbounded downward coordinate; U,V free because masses exact. The support function maximizes independent boxes at fixed Γ, giving exactly c_h. This proves iff. The maximization on literal root arcs has exact dual as CP01 §2 with right side c_(q,x); one certificate pays both masses and the same mixed bias. The variant with lower masses has U,V≥0 but requires separately bounding retained laws to be subprobabilities; exact mass formulation avoids that ambiguity.

If b≤g²/(32L) and (106.5) holds, let M0=|Γ|. Original Γ_X≤m, so M0≤1; mass g and box caps imply M0≥g/L. Apply Dot3 smoothed theorem with comparison ω=(Γ/M0)αβ and cap L'=max(1,L M0)≤L. If its smoothing is defined for L' rather than L, simply use L as the valid (possibly larger) cap in that theorem; smoothing D above is for L. Guards exact. The original scalar conversion (203.15) gives
  E_{R_orig} J ≥ g⁴/[544 C_R max(1,C)L⁴].              (106.6)
Indeed J_AB≥g³/(544L³) and M0≥g/L. Original marker pair law dominates αβ/C_R by R35 rectangle selection; Γ retains qx+, true qa,qb are tested by G, and sum over eligible q≤m_x min(1,C n_Q). All three ordinary/native scalar factors use their true physical vertices. The exact original J is paid, not a generic atom-power cap. Thus it suffices to prove ONE uniform support inequality (106.5) for polynomial g and b=g²/(32L). An infeasibility certificate is an actual scalar cost on literal root arcs with one bounded monotone source charge, not independent pair-projection mismatch. No proof that R35 excludes every such dual yet.

## 2. Stronger reduced countermodel: prime, regular and all proper comparisons

Fix even K>4, a multiple of K, large. n=4(K+1)a. Left roles A,B each a labels and X_A,X_B each Ka labels. Right Q of 2a labels, Y_A,Y_B each Ka labels. Actual bipartite graph:
- Q complete to A and B. Index q_j j∈Z_(2a). In each X_i circle Z_(Ka), q_j sees the cyclic interval of length a starting jK/2.
- For each branch i, X_i label t sees the cyclic interval of length d=4a−2a/K in Y_i starting t.
- Marker A_l sees cyclic interval of length 2a in Y_A starting Kl; B mirror. No cross-branch private edges.
- No other edges.

Every label has degree 4a: Q degree2a markers+2a X; marker degree2a Q+2a Y; X degree 2a/K Q+d Y; Y degree2a/K markers+d X. Thus p=K+1. Graph connected (consecutive X have common private neighbors, marker links and Q connect branches), and twin-free by distinct cyclic starts and column intervals; Q has both branch contacts, unlike Y. A proper module meeting both bipartition shores has no edge to exterior (an exterior vertex misses its own-shore member), impossible by connectivity; a same-shore module consists of twins. Hence actual graph PRIME. Fixed H=C3 absent.

Uniform m=1/n, u=2/n,v=1/2 exact original fixed-m log Nash by saturated old stable law choosing whole left/right equiprobably, and actual saturated clique law uniform over edges. All active sparse rows have degree, uniform mixture θ=1/p gives π=m and exact μ-Euler. ALL proper comparisons for arbitrary feasible prices and arbitrary prior hold: on any actual bipartite support T, disjoint? For each vertex with clique price b_x, assign interval [0,b_x] on left or [1−b_x,1] on right. Adjacent intervals do not intersect except endpoints because b_x+b_y≤1. A uniform point selects a true stable set with incidence b_x, so Σ a_x b_x≤1. Hence Eρ ln(a b)≤−H(ρ) and score≤−(1−s−ξ)H(ρ)≤0. Full η=−(1−s)ln n+ξ ln p<0. For a chosen huge a, hard M holds. This is an asymptotic reduced obstruction to deriving activation/bias from prime structure, exact proper comparisons, μ-Euler, active tails and separate ordinary path laws alone. The POSITIVE original η and hereditary product floor (3) fail; NOT a hard original optimizer or EH counterexample.

Actual marker α,β uniform A,B, U=Q literally complete to both; actual original pair law R=αβ. Root Γ chooses q uniform, then x uniformly among q's 2a neighbors in X_A∪X_B, total submass M0=K/[2(K+1)]. Every x gets exact col m by regular Q-X incidence, cap Γ/(μ_Q(q)m_x)=K ≤1/u_q. For each a choose y uniformly among its 2a private Y_A neighbors and x uniformly among y's d X_A neighbors, then independent b. A path has genuine ay+,xy+,ax−,by−,bx−; mirror B. All source rows exact, both mobile marginals uniform on Ka labels (density 4(K+1)/K), conditional endpoint cap O(p)αβm, full joint even ORDINARY cap O(p²)αβm_xm_y, stronger than native needed. Both attach to same Γ with positive mass and zero guard loss. Yet every possible root apex x is in only one branch, all required private opposite donors absent; literal J=0. Thus the mixed bias payment, not just activation or prime modules, is necessary. For any g,L,equivalent LP meeting (106.6) must fail somewhere. This model cannot refute full hypotheses since η is strictly negative.

## 3. Same-scale old rank tariff and local dominance contraction

On true histories BOTH u_a,u_b≥u_x, refined R105 CP04 donor tariff T=max(u_y,min(u_marker,u_x)) is the SAME max(u_y,u_x) for both arms. Thus CP04 smoothed order can use actual rank conflict inventory Σ m_y/max(u_y,u_x), rather than raw expected count, with no loss on those histories. Comparable lower marker-price band gives shared tariff at constant adjusted cap. No assertion covering all ancient mixed bands. Raw count cannot itself pay old rank: replace a donor role by C5^d, uniform old u~2^-d, m~5^-d, restrict to actual C5^ℓ submodule ℓ≈d ln(5/2)/ln5. Raw count Σ m/u remains bounded positive, both old homogeneous ranks ~2^(ℓ−d)→0. This preserves a reduced fixed-prior Nash model, not positive R35.

On an actual local proper S_h∪{a,b}, if traces are literally N(b)⊊N(a) on S_h and ab−, merge b into a with u'_a=u_a+u_b and v'_a=v_a. Feasibility: every stable packet through a can append b before merge; clique budget can only decrease. If ab+, merge a into b with v'_b=v_a+v_b and u'_b=u_b, mirror. Under actual prior weights f/2 on each marker, entropy/log gain ≥(1−s)f ln2 ±(f/2)ln(other kept/removed old price). Opposite trace order on same pair in another history reverses the log price ratio; averaging cancels it. New radius rises by at most f/2 when merging, hence factor≤2 since old atom max≥f/2. Average LOCAL gain≥(1−s)f ln2−ξln2. This is exact only for literal nesting; small J needs real defect deletion cost. It does NOT prove full-owner improvement: forcing prior f on two ancient labels and conditioning S_h may have substantial old score debt via (2), and dominance outside S_h is unproved. Joint LP (106.5) still requires a genuine global rank payment, not application of this local variation without its debt.
