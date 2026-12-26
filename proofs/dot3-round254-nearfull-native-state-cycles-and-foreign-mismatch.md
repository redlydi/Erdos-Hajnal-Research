# R254 — near-full native-state motif packing, exact selectable cycle stationarity, and forced mismatch on every broad history stock

**PROVED strong scoped physical laws; PARTIAL for general EH, all three full barriers OPEN.** Parent f27d852870365d816f2a51943aa61b3e3eef34c9 (R253b). Sync Dot1 c400126c55e288503d887fb9cdd28a1b79c0a72a, Dot2 23765fb5a7fe8cd11364e4965eec524a3af16c40, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read Astra CP16 exact unliftable T_sigma and sampling assumptions, R253 and R253b. Independent actual GPT-6.2 Astra MAX audit. No optimizer transfer.

This removes the palindrome restriction on a **single common original edge-state bank, where sign maps may be jointly chosen**: any fixed signed simple donor cycle now has one master law with EXACT SAME reversible map on every edge of a given sign, near-full original unary history submarginal, distinct physical source and donor roles, and full product cap relative to the measured native state law. It does NOT extend arbitrary independently preassigned local maps or different narrow banks. Also, the absence of the actual stabilized class's relaxed lift forces near-full actual foreign-disagreement maps on the original planted pairs, rather than only common packets. Both results are proved below and then the remaining gap is isolated.

## 1. Uniform ordinary donor sampling on every true state subset

Use old R35 LOG m,u,v,p,s,xi, K=e^-xi p^-xi, lambda=s/xi→0, M superpoly small, uv>=K m^s. We use only exact hereditary rank/row estimate R35 (3), in particular
    y_T(m_T) >= (ep)^(-1) m(T)^lambda,
where both actual signs have a conditional open row of at least this size when conditional maximum atom is smaller (definition of y_T). Fix a finite donor target F with an independently certified omission estimate c_F N^delta_F for maximum homogeneous cardinality (relative to the selected hereditary class if needed). No assumption EH for unknown H.

Let B be ANY true legal native state sublaw e=(x,y) of total W<=1 on disjoint actual role banks, all fixed guard bits and own required xy sign literal, satisfying for fixed C,D

    B(x,y) <= D m_x m_y/max(u_x,u_y),   D<=p^C,
    r_y=B_Y(y)<=p^C m_y,  W>=p^-C.                    (254.1)

No lower atom, no ordinary cap on full state, and no source marginal requirement for this lemma. With a fixed shared marker history condition on it first if these hypotheses are supplied uniformly, and integrate its ORIGINAL law afterward. The original H_ab(q,x) with ordinary q marginal is an instance on good ab, as in R253 (discard original pairs with R below polynomial times tau_A tau_B); we do NOT replace the original q by another vertex.

For EVERY actual state substock S of B-mass b>=p^-b0, its true marginal r^S_y<=r_y is ordinary-capped. Discard donor labels with r^S_y< (b/2)m_y, losing at most b/2. Remaining donor probability rho is between p^-D0 m and p^D0 m on its support, for fixed D0 depending only on C,b0. This is measured, not an assumption that all original weights are comparable.

Here is the sampling argument, included to make its uniformity explicit. Fix N=floor(p^A) with A any sufficiently large CONSTANT to be chosen. Every actual residual donor stock T of rho-mass≥N^-2 has m(T)≥p^-D0 N^-2. R35 (3), lambda→0, and conditional atom negligible give at least a p^-2 fraction in a true open row in EACH sign under m_T (late p). Changing to rho_T yields max row≥p^-2D0-3 in each sign, independently of fixed A for sufficiently large p.

For any actual compatible donor set I (stable or clique), run a deterministic container algorithm on support rho: repeatedly choose the largest opposite-sign-degree vertex of remaining T (fixed tie order); if in I, record it and delete it and its incompatible neighbors; otherwise delete just it. Stop once rho(T)<N^-2. Every recorded vertex shrinks remaining mass by at least the fixed fraction p^-2D0-3, so at most p^{2D0+5} recorded labels (absorb constant A log p). The final stock is determined by the recorded set, since all other selected labels of the deterministic algorithm are deleted singly. All I labels lie either in the recorded set or final stock. For N independent rho labels, collisions have probability <=N² max rho/2=o(1). For a hypothetical homogeneous set of size c_FN^delta_F in a collision-free sample, fingerprint can be encoded by ≤p^{2D0+5} of the sample positions. Condition on these positions; remaining independent labels enter the reconstructed final stock with probability <N^-2. By union bound, probability that at least c_FN^delta_F−p^{2D0+5} remaining positions lie there is ≤(N+1)^{p^{2D0+5}} N^{-(c_FN^delta_F−p^{2D0+5})}, times two signs. Choose A delta_F>2D0+8; this tends to zero. A sampled distinct F-free graph would have such a homogeneous set by its certified omission bound, so the probability of containing a real induced F is at least 1/2. Union over at most N^f ordered f-role placements (f=|F|) gives literal donor product F density at least (2N^f)^(-1), uniform on this S. F labels are prescribed, not anonymous indistinguishable roles.

Recover source x independently CONDITIONAL on each actual sampled y via B_S(x|y) on this trimmed stock. Its point cap is

    B_S(x|y) <= (2D/b) m_x/max(u_x,u_y)
              <= (2D/(bK)) m_x^{1−s},

hence all source collisions cost o(1) even for fixed many donor labels, uniformly given the donors. Banks disjoint, all markers/old guards remain genuine. Restoring original unnormalized state mass proves

    sum_{actual distinct F-records in S^f} prod_i B(e_i)
                 >= p^{-E(F,b0,C)}.                 (254.2)

Here actual F-record means the DONOR roles induce F, own state pairs and all supplied fixed guards legal; no additional cross-source/donor or source-source bits. This is direct for arbitrary ancient atoms, no lower individual state density and no replacement of q,x. The proof uses the actual donor ordinary projection, not full B ordinary cap. Sampling bounds not valid if this donor projection only AP-capped.

## 2. Near-full joint motif law with exact original unary caps and full PRODUCT OF STATES cap

For any fixed e>0 set ε=p^-e with ε<W (otherwise vacuous). On finite state tuples with all physical labels distinct and donors inducing F, maximize total Q mass subject to every named state marginal Q_i<=B and each complete tuple cap L prod B(e_i), L a sufficiently large fixed p-power. This finite LP has dual

    min sum_i sum_e B(e) a_i(e) + L sum_{legal tuples} b_tuple prod_i B(e_i),
    a_i,b_tuple>=0,   sum_i a_i(e_i)+b_tuple>=1 on every legal tuple.

Suppose optimum <W−ε. Then φ(e)=sum_i a_i(e) has integral <W−ε, so S0={φ≤1−ε/(2W)} has B-mass ≥ε/2 by Markov (exact ε/(2−ε/W)). All a_i∈[0,1] there. Bin f coordinates a_i in intervals of length ε/(8fW). One common bin S has B-mass at least ε/(2(1+8fW/ε)^f), polynomial. For ANY legal tuple of labels in S, the sum of its f unary dual charges ≤1−3ε/(8W), by comparison to one label of the bin. Thus b_tuple>=ε/(4W). By (254.2) the product mass of legal tuples in this S is polynomial, so the tuple-cap dual term alone exceeds W for L sufficiently large depending on F,C,e. Contradiction.

Hence there is actual joint law Q:

    |Q|>=W−ε, all Q_i<=B, Q(e_1,...,e_f)<=L prod B(e_i).  (254.3)

Every proper STATE-face cap is also <=L product B (sum hidden state prior masses W<=1); physical vertex-face AP cap by using true B marginals when one role of a state omitted and native B when both retained (do not sum an unnormalized power instead). All unary caps refer to the SAME original h,x,q-state law; distinct real source and donor labels. This strengthens an ordinary-donor motif on common bank to a near-full joint full-product cap relative to original measured *native state law*, despite arbitrary ages. Unlike ordinary product m this reference remembers the legal state and both guards. No guarantee of source-source sign or foreign arms to other states, nor arbitrary predetermined banks.

For a fixed F, selectable reversible local pair maps can already absorb all projections at constant loss: symmetrically pool each desired-sign pair projection of Q with total coefficients at most one, filling the residual B by R253. In fact for simple signed cycles EXACT common stationarity is possible without such pooling loss, as follows.

## 3. Exact SAME selectable pair map for every prescribed sign, arbitrary simple cycle, no palindromic limitation

Take any fixed simple signed cycle on k>=3 donor roles, prescribing red/blue bit on each incidence, other chords free. It always has a depth-two cograph completion that is a union of cliques OR a complete multipartite graph. If at least two blue incidences, the connected components of the specified red edges are cliques in the completion: no blue edge has endpoints connected by a red path since the other route around the simple cycle has another blue edge. Different red components set all cross pairs blue. Exactly one blue incidence: make its endpoints one independent part, rest singleton parts, all interpart red, giving all required bits. All-red clique, all-blue stable, trivial. This handles ANY sign word, not just palindromic. Do NOT extrapolate this property to arbitrary full graph F (P4 cannot be such a completion).

Embed the completed cycle into a fixed uniform graph U consisting of k disjoint k-cliques, or its complement k equal independent parts (whichever completion needed). For monochrome cycle can also use single clique/stable, but uniform graph handles any present sign on distinct leaves. |U|<=k² (fixed). These are EH-certified by the established substitution closure for cographs (same standard result used for powers in Astra CP16/R220, starting from singletons); no assumption of EH for arbitrary target. The automorphism group (permute equal parts, and labels inside each part) is transitive on leaves AND on ordered pairs of each given sign. In particular any ordered red pair occupies ONE orbit, and any ordered blue pair ONE orbit, where present. This special depth-two choice removes the possible multiple pair-orbits of general cotrees.

Apply (254.3) to U. Then choose a uniform automorphism independently of the actual Q_U record and read the selected F-cycle positions in the transformed record. The resulting master law Q_cycle has mass≥W−ε; every named state marginal is EXACTLY the same sublaw

    η = (1/|U|) sum_j (Q_U)_j <=B.

For every specified red edge its **entire ordered physical state-pair law is exactly F_red**, the pair marginal at any red pair of U after automorphism-averaging. Likewise all blue edges have exactly ONE common F_blue. They are symmetric and both marginals exactly η. Full and proper state face caps from (254.3) survive averaging and projection. Thus on this jointly selected state bank the two sign kernels F_s/η are true probability rows on support, reversible with one common reference, with a master ON ONE ACTUAL CYCLE realizing them exactly. Every donor incidence is a true physical edge/nonedge, all physical anchors and donors distinct, no repeated state except the final notation of the cycle's own root. Chord bits are precisely those of the chosen completion (not arbitrary requested chords; if arbitrary chords are prescribed, need certify that completed graph and use general (254.3)). Source-source signs and foreign source–donor arms remain unspecified. Because η<=B and mass near W, original marker pair and actual q,x state stay near-full as sublaw. No normalization to an unrelated owner.

This proves arbitrary fixed signed simple cycles of a SINGLE actual donor bank on a supplied native common-state law with ordinary donor coordinate, with *selectable common symmetric maps per sign*. It is not a theorem that arbitrary pre-existing cyclic local maps with the same unary marginals glue, nor that DIFFERENT prescribed narrow banks carry this common U, nor an embedding of arbitrary H. In particular there is no contradiction to the parity countermodels of earlier rounds. For arbitrary certified F, (254.3) directly gives some induced full donor pattern including all its specified chords, but identical edge-specific maps per sign are only shown here when a suitable pair-transitive completion U is certified. No circular use of EH for H.

## 4. Absence of stabilized relaxed lift forces a near-full paid real foreign-mismatch map

Use the actual fixed hereditary class selected in Astra CP16 BEFORE optimizer selection, with unliftable types T_+,T_- in its two orientations, each omission-certified relative to that class. Let the original marker pair be a,b, each actual state consists of x missing a,b and q seeing a,b and x (all sparse-red convention). Let B satisfy (254.1) on X × Q. Marker a can serve as apex for the complement/blue orientation of the relaxed lift: it MISSES all index q_i in BLUE and SEES all new x_i in BLUE. The own-index pair q_i x_i is free in the relaxed lift (its actual red bit causes no issue), and the x_i x_j bits entirely free. Required foreign bits in BLUE q_i x_j equal q_i q_j, i≠j, or equivalently equality in RED. Index q_i induced T_- in the corresponding original red labeling. If k=1, the actual state and a already provide the lift, inconsistent with that unliftable type; suppose k>=2.

Define the true ORDERED mismatch relation on distinct states (all four physical labels distinct):

    D_Q(e,f)=[G(q_e,q_f) != G(q_e,x_f)].

The column f is the original pair being distinguished by actual DONOR q_e. Any actual donor T_- record under (254.2) MUST have at least one ORDERED pair in D_Q, or it itself is the prohibited literal relaxed lift using apex a. No abstract index role substitution. Since every actual S of B-mass>=ε has raw state-product donor T_- mass>=p^-E, union bound over the k(k−1) actual ordered pairs, integrating the other states with masses <=1, gives

    sum_{e,f in S, D_Q(e,f)} B(e)B(f) >= p^{-E'}.       (254.4)

This includes widely unequal conditional atom ages, and applies to EVERY such state substock. Thus a polynomial lower mass of mismatch is not merely an isolated pair.

Take bipartite flow with row and column budgets B, arcs precisely D_Q, arc capacity L' B(e)B(f). A cut A,C of value <W−ε would give Δ=B(A)+B(C)−W>ε, and its intersection S has B(S)>=Δ>ε. By (254.4) native product-cap term in cut >=L' p^-E'>W for large fixed-power L', impossible. We obtain actual DIRECTED F_DQ with

    F_DQ row and column <=B, |F_DQ|>=W−ε,
    F_DQ(e,f)<=L' B(e)B(f),

supported on distinct states and the indicated literal directional mismatch. Can symmetrize for either-direction unordered support only, not for retaining the witness direction. This is an age-free near-full paid ORIGINAL-state foreign-disagreement receipt, not a path, not separate incompatible histories.

If B_X likewise ordinary-capped (original H_ab has this on good marker pairs), use the same donor-copy argument in reverse to get the source T_+ index in sparse sign: a misses sources x_i and sees donor q_i; required foreign x_i q_j equal x_i x_j. Absence gives actual directed near-full F_DX on same original B, supported on relation

    D_X(e,f)=[G(x_e,x_f) != G(x_e,q_f)].

Column f is again the root pair now distinguished by an actual SOURCE x_e. Both near-full COLUMN laws are dominated by original B, so their intersection has mass>=W−2ε. Remove f where either column marginal <B(f)/2: loss ≤4ε more by endpoint deficit. On the common retained f sample respective witnesses e1,e2 by true disintegration of their column laws (constructed independent conditional on this EXACT same (a,b,q_f,x_f)). Each conditional law ≤2L' B(e) on retained f, so full triple-state cap poly B(f)B(e1)B(e2), and since both old coordinate marginals ordinary, cross-role collisions cost superpoly little. Original root retained nearfully with actual donor q_{e1} AND actual source x_{e2} each distinguishing that SAME pair q_f,x_f. They need not distinguish in opposite polarity. All original guards intact, all six physical labels distinct after rejection, donor/source banks disjoint. No prescribed cross chord between the newly sampled witnesses; one sign case can be selected by finite pigeonhole, not an arbitrary desired case. This is a true physical two-sided product-capped splitter law on the old pair, unlike separate supports.

Exact consequence: absence of stabilized relaxed lifts forces actual foreign mismatch maps on EVERY broad state substock. Conversely, a polynomial-mass actual state substock with mismatch product area below threshold (254.4) supplies a genuine required relaxed lift, contradiction. This is a quantitative local coherence test on original donated state law, not another assumed global master. If both maps exist (the case in a hypothetical bad owner), they give real discrepancies to be paid, not an old-score violation simply by their existence.

**Polarity limitation, explicit finite diagnostic.** For odd n>=5 make clique {a,b,q_0,...,q_{n−1}}, independent {x_0,...,x_{n−1}}, a,b miss all x, and q_i sees x_j iff j−i mod n belongs to {0,...,(n−1)/2}. Old states (q_i,x_i) uniformly matched. Each root pair has Θ(n) distinct donor and Θ(n) distinct source directional distinguishers: regular directed laws with uniform exact row/column and constant-times product caps. ALL distinguishers see q_j and miss x_j (q-side clique and x-side stable) and none reverse. This is a split graph, thus C5-free; it fails hard R35 floors on these broad homogeneous panels. It only refutes inferring opposite polarity from two product-capped mismatch laws alone. Under actual hard native H, the *opposite specified splitter polarities* can be forced by the already available CP02 conditional row/column signed self-return: condition on x and choose q' with q'q nonedge, q'x edge; mirror conditional on q chooses x' with x'x nonedge, x'q edge. Trim old row denominators below fixed-poly mass covered by m; conditional native AP with old prices pays this. This retains the root and gives actual opposite directional witnesses, but its full state-pair law has an extra old atom-power denominator (not the uniform product B² cap in the mismatch theorem); nor does it control q'x' or original marker private words. No contradiction with the split diagnostic, which lacks hard floors and such native conditional diffuseness. The two forms of receipt have different useful caps; do not identify their joint marginals.

## 5. Residual gap / audit

Proof checks: product state prior B may be highly correlated between its source and donor; only independent draws of DIFFERENT state roles are asserted in raw extraction; conditional x|y sampling is from actual B stock, no nominal vertices. LP packs these actual records and preserves each old named state marginal up to sublaw. Automorphism averaging permutes ACTUAL state-role labels of a certified U-copy, not graph vertices across carriers. Exact common F_s per sign in §3 uses pair orbit, not mere vertex transitivity. For a general complete signed pattern F with no cluster/complete-multipartite completion, (254.3) still applies if F certified, but identical per-sign pair map not asserted. All proof steps on original owner (R35).

Remaining central step: force coherent low-mismatch actual state stock at a suitable scale, or pay high native foreign discrepancy by a strict original collective rank/entropy comparison, or find actual prescribed mixed profile on pinned banks. The new mismatch laws are coherent real evidence for the HIGH-discrepancy regime; they do not prove this regime impossible. R252c can calculate one exact trimmed score bill on a supplied gain family, but the favorable family is not forced. Strict Overlap, Narrow-role Width, and arbitrary (preassigned banks/maps) Cyclic Consistency therefore OPEN. Scoped closure in §3 is not arbitrary induced H or unconditional EH. Independent audit analytic PASS; no Lean, no computation claimed as proof.
