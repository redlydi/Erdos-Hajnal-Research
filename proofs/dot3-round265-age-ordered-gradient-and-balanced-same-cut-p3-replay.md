# R265 — age-ordered physical gradient and balanced same-cut P3 replay

Parent 342aae42e34d184c133b2b1bef1fb005e90e2d04. **PROVED conditional same-target replay theorem with ORDINARY source–endpoint caps, both original endpoint marginal ceilings, and no comparable-age condition. PARTIAL for NRW, Strict Overlap, CC, EH.** Coordinator age-ordered scan; actual independent GPT-6.2 MAX worker r265_age_scan_audit found the stronger ordinary greedy correction. Original R35 LOG only. No Lean. Partners synced at start: Dot1 c400126c55e288503d887fb9cdd28a1b79c0a72a, Dot2 23765fb5a7fe8cd11364e4965eec524a3af16c40, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Original ingredients and normalized target

Actual disjoint A,B in original graph, A source markers, B target AND middle bank. Actual original probability m and stable weights u (same sign throughout). Original stable rank at most one, and R35 (3) gives for every real U
    α_u(U) ≥ exp(−ξ) m(U)^t; y_U(m_U) ≥ (ep)^−1 m(U)^λ, t=s+ξ<1, λ=s/ξ>0.
In particular the latter lower bound applies to the maximum open red row OR largest atom (the sparse orientation of the induced stock may change but the minimum of sign row maxima cannot exceed red). No transfer to a reoptimized support. Let b=m(B)>0, r_i=m_i/b on B, τ any probability on A. Define
    Δ=max_{a∈A} r(N(a)∩B), Rmax=(1−t)e^(−ξ) b^t Δ^(t−1).
If Δ=0 there is no nonzero direct red F in §3. Every actual trace cell C⊆N(a)∩B admits a genuine random stable packet with exact OLD weighted inclusion R r_i for 0<R≤Rmax. Proof: for nonnegative prices f let H=max_stable Σu_i f_i on C. Then H≥e^(−ξ)b^t sup_{0<q≤r(C)} q^t f*(q), where f* is the decreasing r-quantile; integrating q^(−t) gives H≥(1−t)e^(−ξ)b^t r(C)^(t−1) Σr_i f_i. Downward closed incidence polytope separation gives the desired vector and actual packet law. Packets for disjoint cells can be sampled independently, not so for overlapping cells.

Use tariffs on typed actual labels
    AY_native(a,y)=τ_a r_y/max(u_a,u_y);
    AX_ordinary(a,x)=τ_a r_x;
    YX_native(y,x)=r_y r_x/max(u_y,u_x);
    T(a,y,x)=τ_a r_y r_x/max(u_y,min(u_a,u_x)).
Since max(u_y,min(u_a,u_x))≥median(u_a,u_y,u_x) and ≤max(u_a,u_y),max(u_y,u_x), T implies full symmetric Γ and accommodates both native edge orientations. Here Γ for a face J uses min_{i∈J}u_i times the product of its actual reference weights divided by u_i, reference τ for source and r for B labels.

## 2. Age-ordered trace-gradient certificate (arbitrary marker count)

This intermediate theorem does not require the direct F of §3 or a degree floor. Here AX masks use NATIVE rather than ordinary tariff. Put d_A(z)=Σ_{a∈A,a~z}τ_a/max(u_a,u_z) and B_good={z∈B:d_A(z)≥r0}, for any r0>0. Independently sample U_a uniform [0,1] once per source. Scan still-unprocessed B_good in decreasing original u; at seed z, if some actual adjacent marker has U_a≤min(1,L0 τ_a/max(u_a,u_z)), choose one and assign ALL currently unprocessed neighbors of that marker as one cell; otherwise remove z as uncovered. A marker chosen earlier cannot be an adjacent eligible marker of an unprocessed z. Thus the unconditional probability z is uncovered is at most exp(−L0 d_A(z)); no independence conditional on previous scan asserted.

For any actual red edge yx across two assigned cells, let y be in the earlier cell, with marker a. At that step x was unprocessed, a-y+, a-x− (else x assigned to same cell). The actual seed price was ≥max(u_y,u_x). Hence for fixed a,y,x the event it supplies that crossing witness has probability ≤L0 τ_a/max(u_a,u_y,u_x). The expected charge in native YX on this event is at most
    L0 τ_a r_y r_x/[max(u_a,u_y,u_x)max(u_y,u_x)] ≤ L0 Γ(a,y,x).
This uses product of the largest two prices, not an unrestricted m_a/u_a count of markers. It holds at arbitrary relative atom ages.

Mark AX and AY with their native tariffs, YX with native tariff, full with Γ. Delete assigned label z if it has an AX or AY mark with ANY marker chosen no later than its assignment. For such a choice seed price≥u_z, so expected deleted r-mass≤L0 D_pair, D_pair the sum of AX,AY marked tariff costs. Suppose no unmarked actual P3 a−y−x with ax− on these banks. Every crossing red edge among the retained cells is YX-marked or has its true full witness marked (AY and AX already clean). Each unordered edge charged once, orient by earlier assignment. Expected native cross bill ≤D_YX+L0 D_full. For each realized cleaned cell partition use independent packets of §1, deleting the cheaper endpoint on every actual crossing red conflict. Expected rank after deletions ≥R r(clean assigned)−R² cross and ≤1. Thus
   (1−exp(−L0 r0)) r(B_good) − L0 D_pair
       ≤ R^−1 + R(D_YX + L0 D_full),      0<R≤Rmax.
This is a true physical no-clean-return certificate allowing source width/age/number of markers entirely arbitrary. It avoids sampling an enormous source panel and falsely paying its count. The drawback is native AX and full Γ, not the numerical one-inverse J cap.

## 3. Stronger balanced replay with ORDINARY AX (main theorem)

Let ε≥0, 0<η≤1/8, ε+2η<1. Assume an actual DIRECT edge sublaw F(a,y) on A×B:
    |F|≥1−ε, F_A≤τ, F_B≤r,
    F(a,y)≤C_f τ_a r_y/max(u_a,u_y), C_f≥1.
No ordinary lower density and NO imposed source–target comparability, no per-column lower required. Set
    R=64/η, d=b^λ (η/32)^(1+λ)/(8ep), ρ=d/2,
    h=ρ η/(512R), ζ=η/20,
    D*=min(η/(512R), ηh/32, η d/(32 C_f)),
    L_y=ceil(32/(η ζ)), L=ceil(2/(ζ D*)).
Assume Rmax≥R and max_{i∈B}m_i≤2bd (measured original atom scale). More generally it suffices to have r({i∈B:m_i>2bd})≤η/32 and to remove those actual exceptional labels from X before scanning. Then a genuine P3 law P(a,y,x), y,x∈B, ay+,yx+,ax−, DISTINCT actual labels satisfies
    |P|≥1−ε−2η, P_A≤τ, P_X≤r, P_Y≤L_y r;
    P_ax≤L AX_ordinary, P_ay≤L AY_native,
    P_yx≤L YX_native, P_ayx≤L T.
In particular the original marker ceiling AND desired target ceiling are exact; the middle unary coefficient L_y=O(η^−2) is independent of the large L, marker width and atom age. For λ≤1, L≤10^17 C_f p b^(-λ) η^(-7) (loose explicit bound). The theorem also holds with the sign reversed and old clique weights, provided the same rank and radius hypotheses in that sign hold. For broad actual b≫p^(−1+t)η^−1 and δ_abs=max_a m(N(a)∩B)≤1/p, Rmax≥R eventually; original hard M superpoly ensures the atom test on polynomial b. For narrow b the exact two measured tests above are required. If b≥p^(-D)u_i for a named old root i, b^(-λ)≤p^(Dλ)K^(-λ)m_i^(-sλ); this is an age-power expense on the actual root, not an age-free polynomial ordinary width.

### 3.1 Robust cut lemma with real masks; ordinary greedy correction

Let S⊂A, T0⊂B be endpoint cut stocks with τ(S)+r(T0)−1>ε+η. Then actual F(S,T0)>η by its endpoint ceilings and total mass. Mark a middle unary set M_y of r-mass≤η/32, and any AX ORDINARY, AY native, YX native, full T slots of total OLD normalized tariff D≤D*. We prove existence of one actual unmarked P3 with a∈S,x∈T0,y∈T0.

For each a with τ_a>0, sum its marked AX,AY,T tariffs divided by τ_a. Remove a if this exceeds h. Lost τ-mass≤D/h, hence actual F loss≤D/h. This pruning is weighted on original source labels; even a superancient source is paid, no count of source labels. Begin X=T0\M_y, using retained source markers in S. Deterministic greedy: while some retained a has at least ρ normalized r mass of real neighbors in remaining X, assign ALL those neighbors as one cell with marker a and remove them from X. There are at most 1/ρ cells, each width≤Δ. This is a finite count of CELLS which each consume ρ actual target mass, not a count of arbitrarily many selected atoms. Each selected marker has normalized marked AX+AY+T cost≤h.

Suppose NO clean P3. Remove from assigned cells any labels with AX or AY mark to ANY selected marker. This costs normalized mass≤h/ρ since normalized per-marker AY cost dominates ordinary r, AX is ordinary exactly. For genuine red crossing edge yx between cleaned cells, earlier cell marker a sees y and misses x, since x was still unassigned at that earlier step. Hence AX and AY are unmarked; either YX marked or true triple T marked. For each selected marker
    Σ_{(y,x) full-marked with a} r_y r_x/max(u_y,u_x)≤h
because T/τ_a dominates that native tariff. The unordered actual cross bill therefore ≤D+h/ρ, assigning every edge its earlier cell, irrespective of how many other witnesses it has. Independent actual old stable packets in these cells, deleting cheaper crossing endpoints, yield total cleaned selected mass≤1/R+R(D+h/ρ). Thus total assigned r mass is at most
    1/R+R(D+h/ρ)+h/ρ < η/32.
Here 1/R=η/64, R D≤η/512, R h/ρ=η/512, h/ρ≤η/(512R); all inequalities are direct. The remainder X' excludes all assigned labels AND M_y, not just cleaned labels. Every retained source marker has r(N(a)∩X')<ρ at termination.

Low-degree stock Y={y∈X': r(N(y)∩X')<2d} has r(Y)<η/32. Indeed otherwise original m(Y)≥b η/32, both the largest atom on Y and its maximum original red-row mass on Y are ≤2bd, whereas the radius inequality on actual Y requires at least (ep)^−1 (bη/32)^(1+λ)=8bd. (Use the min-sign row bound ≤ red.) This is a real induced original support comparison, not a modified-price conditional assumption.

The actual direct F(S,T0) loses ≤D/h+η/32+η/32+η/32 ≤ 4η/32 from source prune, marked middle, assigned union, and low-degree y. Even with the optional atom trim this is at most 5η/32. Thus >η/2 retained direct mass with a retained, y∈X'\Y, and all distinct a,y. For each such genuine edge (a,y), draw x by normalized r on the ACTUAL N(y)∩X'\N(a). Its r width≥2d−ρ≥d. This yields a real P3 with a∈S, y,x∈T0, no middle mark, mass>η/2. Source and column ceilings of F and its native edge tariff give raw caps
    W_ax ≤ τ_a r_x/d,
    W_ay ≤ C_f AY_native,
    W_yx ≤ r_y r_x/d ≤ YX_native/d,
    W_ayx ≤ (C_f/d) τ_a r_y r_x/max(u_a,u_y) ≤ (C_f/d) T.
Mass of all pair and full marks in W is ≤(C_f/d)D≤η/32. Therefore some positive genuine path is clean, contradiction. Note how greedy trace cells and the local degree test together replace the age-scan's native AX by ORDINARY; no 1/u_a activation multiplier charges an ordinary AX mark. There is no assumed ordinary cross-edge density.

### 3.2 Finite balanced LP, exact two endpoints

Primal variables actual legal triples. Endpoint rows ≤τ and columns ≤r, middle ≤L_y r, other four slots ≤L times their tariffs. Finite dual nonnegative prices f_a,g_x for endpoints and five remaining resource types. If optimum≥1 nothing required; otherwise take optimum dual cost≤1. Mark middle prices ≥ζ, giving ordinary marked mass≤1/(L_y ζ)≤η/32. Mark four pair/full prices≥ζ, total marked raw tariff D≤1/(Lζ)≤D*. By §3.1 the actual clean endpoint relation has at least one path in every endpoint cut of demand>ε+η. Finite endpoint maxflow/mincut (uncapped arcs other than endpoints) gives actual matching sublaw of mass≥1−ε−η: a failing cut with no edge can have demand at most ε+η. On each matched endpoint pair, pick one actual clean path. Its five other prices total <5ζ, so f_a+g_x≥1−5ζ by dual feasibility. Endpoint dual cost ≥(1−ε−η)(1−5ζ)≥1−ε−2η. Thus the optimum and true legal P satisfy the assertion. This does NOT use the matching itself as the priced law; primal finite LP supplies a genuine P satisfying all caps simultaneously. No change of owner.

### 3.3 Constants and scope

With λ≤1, C_f≥1 and η≤1/8, d≤1, h=dη²/65536, D*≥dη³/(3·10^6 C_f), and L≤2·10^8 C_f/(dη^4); replacing by 10^17 is harmless after d substitution using (η/32)^(1+λ)≥(η/32)^2. In particular only b^(-λ), not b^(−constant), enters L from relative degree. The atom requirement remains explicit and necessary for this specific radius argument. It is not inferred solely from tiny global max atom when b is much smaller. In R35 broad B with b=p^(-o(1)) and η fixed or small enough fixed power, both geometric tests hold eventually; source τ can be on a wholly external arbitrarily ancient bank. For ultranarrow B, measured relative row limit and minimum usable internal degree are still actual requirements.

## 4. Immediate multi-source common endpoint interface

For fixed k, disjoint source banks A_i off SAME B and genuine direct F_i with common exact reference r, apply §3 independently with mass deficit δ_i=ε_i+2η_i and true endpoint columns π_i≤r. Actual B*={x:∀i π_i(x)≥r_x/2} has r(B*)≥1−2Σδ_i. On B* take common subcolumn r/2 and independent genuine conditional P_i(a_i,y_i|x) (not independent global samples). Every source–x face is ordinary conditional ≤2L_i τ_i, each y_i conditional native ≤2L_i r_y/max(u_y,u_x); full pair conditional ≤2 L_i τ_i r_y/max(u_y,min(u_a,u_x)). Thus genuine paths share one actual endpoint, with exact paid native faces: product of true Γ block faces including x divided by powers of r_x is ≤global Γ since ∏ block-min-u/u_x^(k−1) ≤ global min-u. For a face omitting x, use its smallest-price coordinate's resident path marginal (true Γ), condition all other groups on x, pay ordinary reference/u per additional role, then sum original law. Finite constants depend only on k and L_i. Distinct y_i collision can be discarded at cost ≤sum over pairs of 2 max L_i max_{y∈B} r_y/u_y (measured; automatic for broad hard B). Cross donor signs and foreign marker guards NOT yet guaranteed. Can attach any actual old root law (q,x) with x ceiling C_r r, restricting to B* costs ≤2C_r Σδ_i; retain actual old q by its true conditional law. For numeric J, the strong full cap and ordinary x pair slots avoid the doubled native inverse from R264d §4, but only after paying actual q-to-marker positives, a_i-to-foreign-y_j negatives, true original marker product reference and common q receipt. These must not be inferred simply from the joint endpoint law.

## 5. Exact open gate

This upgrades a measured SAME-cut direct native receipt to balanced private P3 replay on that very physical endpoint/middle stock, with original source ceilings and ordinary endpoint pair caps, including a real common endpoint for many arms. It removes the artificial requirement that an externally specified source be a large fraction of a nearwhole owner. But it does NOT derive these direct source receipts on the required original common target; and both private donors in original 10/01 still require foreign negative signs after the new coupling. In particular assuming F_A,F_B on B would simply assume a major missing R35 gate. No global proof claimed.

## 6. Audit
Independent actual GPT-6.2 MAX worker r265_age_scan_audit checked the balanced LP/cut upgrade, source-prune accounting, ordinary AX/full T algebra, finite radius test and loss constants: PASS in stated measured scope. Coordinator finite scan audit: 2,500 randomized eight-label instances with widely unequal prices, 2,912 genuine cross-cell edges; zero failures of chronology, literal edge/nonedge, threshold or Γ comparison. Numerical test not a universal proof; analytic proof above. No Lean.
