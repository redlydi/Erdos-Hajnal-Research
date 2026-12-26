# R253 — collective native conflict matching, common-state signed trees, and physical palindromic cyclic return

**PROVED scoped age-free physical laws; PARTIAL for all three barriers and general EH.** Parent f55b3bbeb15f82c899f011f764cd59ee0183d144 (R252d). Actual synchronized heads unchanged: Dot1 R127 CP01 c400126c55e288503d887fb9cdd28a1b79c0a72a, Dot2 R110 CP04 23765fb5a7fe8cd11364e4965eec524a3af16c40, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read R230/R225 on original one-action/quotient repair, Dot2 CP04 and previous R252 audit. Independent actual GPT-6.2 Astra MAX audit. Original R35 throughout.

The new step uses an **unbounded number of genuine packet activations** and matches actual conflicts with each real tagged endpoint's FULL old-price capacity spent only once. There is NO assertion that the expanded packets are jointly compatible. The main new physical application keeps all source apices in ONE original compatible saturated packet, with a near-full common state marginal, both donor signs and distinct sources; separate independent activation provides product-native caps and a strong scoped cyclic bridge. Unrestricted donor-marginal signed matching alone is already Dot2 R110 CP02, as explained below.

## 1. Collective activated conflict matching, exact endpoint caps

Let w be either old stable u or old clique v. Actual w-compatible sets have weight ≤1. Let A be a finite actual source bank disjoint from the donor bank. For each a choose an arbitrary subprobability law of actual w-compatible donor packets C, possibly with an actual history h. More conveniently write G(a,h,C) for its finite mass with G_a=sum_{h,C}G, W=sum_a G_a. Empty C omitted. Let b(C)=w(C)>0, and define the reference donor law

    P(a,h,C,y)=G(a,h,C) w_y 1_{y in C}/b(C),
    B(a,y)=sum_{h,C} P(a,h,C,y).

This is a genuine sublaw of the supplied records. We may allow many different histories with same a, and the same physical donor in many packets. Choose λ>0 with λ G_a/b(C)≤1 for every supported (a,h,C).

Independently for each actual a, draw (h,C) according to G(a,h,C)/G_a and activate with probability λ G_a/b(C) (zero if G_a=0); choices are made by us in the comparison. Actual packet-compatibility across different a is NOT assumed. For all activated packets create a finite graph of TAGGED occurrences (a,y), with interpacket edges for physical equality y=z or distinct actual w-incompatibility. Each tag has capacity w_y. If total tag weight is T, every vertex cover has weight ≥T−1: after deleting its tags the remaining labels are physically distinct and form one actual w-compatible set. Greedily assign each conflict edge the smaller endpoint residual capacity; each step exhausts at least one endpoint. When no residual edge remains the exhausted tags form a vertex cover, its weight ≤2 times the constructed fractional matching mass. Thus there is a physical conflict/equality fractional matching of mass ≥(T−1)/2, with each tag's rank capacity paid ONCE across all partner packets. No LP integrality assumption or bound on number of activations.

Use both directions of the matching edges and divide all weights by λ. Average the actual resulting measure F over the choices, recording the realized endpoint histories (and packet if desired). E T=λ W, so

    W−1/λ ≤ |F| ≤ W.
    F_first, F_second ≤ P on actual endpoint record (a,h,C,y).
    F(a,h,C,y; b,k,C',z)
        ≤ λ P(a,h,C,y)P(b,k,C',z)/max(w_y,w_z)         (253.1)

for distinct actual a,b. Indeed endpoint degree ≤w_y; at a the expected activated capacity is λ G_a E[w_y 1_C/b(C)], with histories literal. For a,b distinct activation draws constructed independently, each matching edge ≤min(w_y,w_z), proving the full cap. F is symmetric. After summing all histories/packets the full same-cap formula holds with B(a,y)B(b,z). In particular full **native cap relative to the old correlated state prior** and true source capacities coexist. Source pair mass also obeys

    F(a,b) ≤ λ G_a G_b E_{C|a,C'|b}[1/max(b(C),b(C'))],

because between any two activated packets the whole flow is ≤min(b(C),b(C')). For the one-endpoint conditional kernel F(e,f)/B(e), the partner source b marginal ≤ E activation(b) ≤ λ G_b / inf_{C supported at b} b(C). This is separate from the product-native cap and is crucial for distinct source roles. Conditioning on an actual e here means dividing by B(e) (subprobability), not by an arbitrarily tiny realized accepted marginal.

Equality donor edges are temporary bookkeeping only. From (253.1), their total mass is at most λ sum_y B_Y(y)^2/w_y. If B_Y(y)≤D m_y/u_y, old singleton u_y v_y≥K m_y^s, u_y,v_y≤1, and M=max m, then

    equality mass ≤ λ D W max_y m_y/(u_y w_y)
       ≤ λ D W K^{-2} M^{1−2s}        (w=u),
       ≤ λ D W K^{-1} M^{1−s}        (w=v).            (253.2)

Here sum B_Y=W and B_Y/w_y bounded as written. Thus under the hard atom floor for polynomial λ,D the equality loss is superpolynomially small. Delete precisely those actual degenerate records: every remaining donor pair is distinct and is an actual edge when w=u, actual nonedge when w=v. Anchors are distinct by the activation rule, and both donor and anchor banks disjoint by hypothesis. This is a true conflict receipt, not paths or nominal bits. If no atom bound is supplied, use the explicit equality term.

### A compatible source packet, fixed once

Let K0 be ANY original compatible source packet of its OWN sign r (may differ from donor sign w). Fix it before all activations, and use the restricted prior

    G^{K0}(a,h,C) = 1_{a in K0} (r_a/m_a) G(a,h,C).

Apply the preceding theorem conditional on K0, using λ G^{K0}_a/b(C)≤1. Every source label in every output lies in this single actual K0. If K0 subsequently sampled from the original r-matched saturated packet law, r_a Pr(a in K0)=m_a restores E G^{K0}=G exactly, with no transfer of optimizer. Both signs w can use SAME fixed K0, and hence same reference B^{K0}. The full conditional pair cap is (253.1) with B^{K0}. The averaged compatible-source pair is NOT automatically ordinary product-capped: co-inclusion in an old K0 may be singular. This is why the independent and compatible-source interfaces are different.

## 2. Arbitrary true native state law, not just canonical row normalization

Work on a single factual pair of disjoint original banks X,Y and a legal actual native state law B(x,y), of total W (say ≤1), with

    B(x,y) ≤ D m_x m_y/max(u_x,u_y),   B_X(x)≤L0 m_x.  (253.3)

The actual allowed support may include guards or previous fixed signs; no new signs added. The source bank may be the marker-negative apex bank, donor the common-positive q bank. In particular use the original H_ab(x,q) of R123/R110 itself, fixing the actual (a,b), conditional normalizing by its original pair law R(ab). The original bound H(ab,q,x)≤D0 τ_A(a)τ_B(b)m_x r_x(q) gives polynomial D after discard of pairs with R(ab)<δ_0 τ_A(a)τ_B(b), whose total original pair mass≤δ_0. Retain the actual R123/R110 good marker pairs with their supplied conditional source cap L0 (subpower for the compatible-K application); all discarded mass is accounted once. Run the theorem conditionally on each retained actual pair, then integrate with original R(ab); conditional endpoint laws ≤H_ab prove original total root marginal ≤H. No substitution of the original q. Both signs of packet chosen below use the original same owner.

For each x exhaust row resource B(x,y)/m_x on actual supported y by CP04 dyadic construction: one low group u_y≤u_x, effective price w0=u_x, and high groups w0/2<u_y≤w0, w0>=u_x. On each choose real compatible donor packets for the desired w sign of old rank ≥K(ε w0²)^s. Allocate packet coefficient by residual resource divided by its OLD w_y, subtract actual rank incidence; verifier conditional on packet drawn w|C. Each step exhausts a real label. At termination old hereditary rank ≥K m(T)^s implies residual width <ε w0²; (253.3) bounds its residual resource by 2D ε w0. Sum dyadic groups plus low group, using u_max≤1/p+M, then sum m_x over x:

    total resource lost after rescaling ≤ O(D ε/p).

The finite packet+verifier law yields G^w(x,C) with weighted verifier marginal B_used^w(x,y)≤B(x,y), mass W−O(D ε/p), SAME original reference B for both signs, and every selected packet

    b(C) ≥ b_x=K ε^s u_x^{2s},
    b_x/u_x ≥ p^{1−o(1)},   b_x ≥ K^{1+2s} ε^s m_x^{2s²}.  (253.4)

First ratio from u_x≤1/p+M, ε a fixed inverse p-power, s,xi→0; second by singleton floor. These estimates apply for either donor rank sign, but do NOT assert b_x/v_x large. This is why use ORIGINAL STABLE source packet K0 for both donor signs, or independent activation. The operation works with all-age matrices, no lower bound on any row mass and no need to re-normalize to r_x. The verifier y is the old q itself when using H_ab; both root-state marginals of subsequent law are sublaws of actual H_ab. No need to plant a replacement q or assume q-conditioned original rank law is independent.

For independent activation λ may be ANY fixed positive p-power: by (253.4), λ B_X(x)/b_x ≤poly m_x^{1−2s²} ≪1, uniformly all x in supported law. Even without ordinary B_X cap, (253.3) implies B_X(x)≤D m_x/u_x≤poly m_x^{1−s}; the ratio is then ≤poly m_x^{1−s−2s²}≪1. For compatible-source original stable K0, use λ=p^c (fixed 0<c<1) with λ L0/p^{1−o(1)}≪1; needed L0=p^{o(1)}. Since

    B^{K0}_Y(y) ≤ D m_y/u_y * sum_{x in K0}u_x ≤D m_y/u_y,

duplicate bound (253.2) applies conditional K0 with W replaced by W_K0. Averaging over K0 gives old W. There are symmetric laws F_red,F_blue near-full relative to the SAME physical B (or SAME B^{K0}, conditional K0), actual source and donor distinct per edge, donor sign as prescribed, and cap (253.1).

**Novelty boundary.** If distinct-source/compatible-source constraint is dropped, the unrestricted donor-marginal result follows more directly from Dot2 R110 CP02 absolute-loss self-return on B_Y (or B^{K0}_Y): its r_y/w_y is superpoly small by the same atom estimate. Lift y,z through actual B(x|y) B(b|z), giving the product-native state cap and common reference. This simple existing route may leave x=b; it does not ensure a jointly distinct compatible source tuple. The collective activation above enforces different actual source labels per matched edge and a strong per-source partner-atom bound while charging global conflicts at most once per tag. It is not a new unconditional proof of mixed words.

## 3. Common original state: arbitrary signed TREE with all apices in one old stable packet

For each retained source packet K0 and sign s in {red,blue} define K_s(e,f)=F_s(e,f)/B^{K0}(e), where e=(x,y) is an actual state and zero if denominator zero. Symmetric F implies row≤1, B^{K0}K_s≤B^{K0}; total one-step deficit δ_s(K0)=|B^{K0}|−|F_s|. This definition uses FULL B^{K0} not B conditional on accepted records. It handles different acceptance laws for the two signs without imposing equality of their conditional rows.

Let T be any fixed finite rooted tree of states with prescribed donor edge/nonedge for each tree edge. Draw the root with B^{K0}, use corresponding K_s to extend each child independently given its actual parent, with cemetery probability for missing row mass. This is a constructed tree law; different branches need not have been compatible originally. Every vertex-state projection before killing ≤B^{K0}; union bound over tree edges for survival loss ≤sum_edges δ_s(K0). Average over original K0. Thus mass ≥W−|E(T)|[O(D ε/p)+1/λ+equality-error], and every root original-state marginal ≤B. All source apices lie in one genuine stable K0 even across different branches. All donors have exactly the required edge/nonedge on each tree incidence; no cross-chord assertion.

Each child source atom uniformly bounded by λ B^{K0}_X(x')/b_{x'}≤λ L0/p^{1−o(1)}, by source activation and (253.4). Each child donor atom ≤λ B_Y^{K0}(y')/w_{y'}≤λ D m_y'/(u_y' w_y'), superpoly small. Hence among at most N actual state roles the collision deletion costs ≤W N² times these two bounds (unconditional on survival, reveal parent-before-child). All apices are mutually nonadjacent and distinct after this rejection; all donors distinct, donor/source banks disjoint. In usual CP04 W nearfull, L0=p^{o(1)}, D polynomial; take N≤p^J, λ=p^c with J<c, 2J+c<1, ε deep fixed, e.g. J=1/10,c=1/3. Then mass W−o(1) even for a polynomial-size signed tree! No min atom or age. With W small retain explicit additive losses. Choosing H_ab(x,q) as B preserves literal first q,x and both guard-negative marker edges and qa,qb,qx. Every state pair is legal on the actual same two banks. Nothing forces x to see a foreign q on another state and arbitrary donor chords are NOT controlled; no private 10/01 marker words.

The independent-activation analogue omits K0, giving full row product-native cap and uniform partner source bound λ L0 m_x'/b_x' ≤poly m_x'^{1−2s²} (or exponent 1−s−2s² without ordinary source cap), and donor bound ≤λD m_y'/(u_y'w_y'). With arbitrarily deep polynomial λ and ε one gets any fixed-poly number of distinct state roles and any fixed-face atom-power bounds from uniform conditional kernels. It does NOT certify source-source signs, so cannot be interchanged with the compatible-source variant.

## 4. Physical palindromic ONE-LAP return on the actual edge-state graph

Use independent variant and its exact symmetric F_s/B kernels. Uniform full conditional row bound

    K_s(e, f=(b,z)) ≤ λ B(f)/max(w_y,w_z)
                  ≤ L m_b m_z^{1−2s},               (253.5)

L polynomial from (253.3), K^{-2}, λ, D. Reverse transition with respect to B is K_s itself. There is a crucial stronger bound for ANY nonempty compressed arc Q=K_i...K_j:

    Q(e,g) ≤ λ B(g)/w_j(y_g)       (last step and row sums),
    Q(e,g) ≤ λ B(g)/w_i(y_e)       (first step and B-substationarity).

For the latter, bound K_i(e,f)≤λ B(f)/w_i(y_e) then sum B(f) K_{i+1}...K_j(f,g)≤B(g). These bounds require no lower cut-off on B(e), no factor growing with hidden arc length, and no new reference. w_i is the original donor sign's price functions u or v.

Fix an arc word s_1,...,s_l with l>=2. Its endpoint law is B(e)K_arc(e,g). Total mass ≥W−l times kernel deficits. Discard actual endpoint pairs with K_arc(e,g)<δ B(g), loss≤δ W², for any δ polynomial. For each remaining endpoint pair draw TWO independent copies of the true conditional interior path under this arc, fixing the same physical e,g endpoints. Each marginal path is the original thinned path law, so every prescribed internal arc retains its actual state-pair signs and original law as a sublaw.

Key bridge bound: for any k>=1 retained interior states f_1,...,f_k in arc order, integrate out unobserved interiors by composing corresponding actual kernels. On each compressed segment ending at f_i use last-step bound L B(f_i)/w_in(y_i); on the final segment from f_k to g use FIRST-step bound L B(g)/w_out(y_k). Divide by K_arc(e,g)>=δ B(g). Thus conditional joint density is at most

    δ^{-1} C^{k+1}
       product_{i<k}[m_{x_i} m_{y_i}^{1−2s}]
                        * [m_{x_k} m_{y_k}^{1−3s}].    (253.6)

Here C=poly(p); charge B(f_i)'s native inverse to donor y_i (B(f_i)≤D m_x m_y/u_y) and each singleton price inverse to that same label. The final state absorbs two singleton inverses. In particular conditional donor-only marginals have these point bounds after summing ordinary source factors. For one or two retained interiors this shows uniformly over actual endpoint pairs a superpoly-small probability of ANY donor collision inside either arc, with fixed endpoints, or between conditional-independent arcs (union bound, one or two state cap, at most poly many roles). Hence after rejection we have ONE REAL donor cycle of length 2l with distinct donor vertices, word

    s_1,...,s_l,s_l,...,s_1.

All repeated separator STATES e,g literally coincide. The two paths genuinely close, not two paths with different endpoints. Each donor has its true original source state and guards; within a state the original required cross sign remains. No chord signs forced. Source roles across two different arcs may coincide: (253.6) does not give a source-only bound by summing m_y^{1−3s}. Unconditional single arc source collision is controlled from §3, and each completed bridge path marginal is dominated by that original open law, but this does not alone suffice for the replayed pair. Do not silently call all source roles distinct.

If B supplied on age sector m_x≤m_y throughout, instead charge ALL inverses to the older source x: u_y,w(y)>=K m_y^s>=K m_x^s and max(u_x,u_y)>=u_x. This gives (253.6) with source and donor exponents interchanged. Summing ordinary donor factors proves the corresponding source-only collision deletion. Thus on this sector BOTH label sets can be fully distinct except the intended identical endpoints. For arbitrary native B, split along m_x≤m_y and m_x>m_y and regenerate packets and matching on the actual restricted matrices, reversing source/donor in the second sector (native envelope symmetric). One orientation has at least W/2 mass. Independently activating reverse source requires no imposed ordinary column cap, since B_Y≤D m_y/u_y and (253.4) ensures λ B_Y/b_y≪1. This gives an all-age exact distinct palindromic physical cycle on ONE chosen side of the real pair carrier, not both a prescribed orientation or an arbitrary word. In reverse orientation original q,x are the same state, simply exchanged roles in the statement, not replaced. Every fixed donor face and full-state face of the bridge has controlled atom-power caps; for source-only faces on the older-source sector use the alternate charge. In fact every fixed partial state face on that sector can assign each inverse to whichever role remains (both roles' masses comparable in the one direction m_x≤m_y; use either old price of its own vertex for the B native divisor, and m_y^{-s}≤m_x^{-s}). Fully omitted states are compressed before estimating. For retained endpoints apply original B(e)K_arc(e,g) last-step bound if both observed or old B endpoint bound alone if one, integrate if neither. All face bounds on the age sector are p^{O(#retained+1)} product_observed m_i^{1−3s}, fixed constants from inputs and trims, no hidden-age blowup. Other signs/markers are only those in actual typed banks.

For instead gluing two DIFFERENT arc words on identical e,g one needs actual overlap of their joint endpoint laws. If supplied, use its common sublaw and each conditional bridge after denominator trimming, giving the same collision/cap proof on that paid overlap. Their unary marginals do NOT force it. Thus the palindromic one-lap result is genuinely proved on a shared law, not a proof of arbitrary cyclic consistency. Additional source-source and donor foreign chords and the pinned private marker wings remain unpaid.

## 5. Relation to collective rank debt

The feasibility proof never needs a fixed number of exchanges. The elementary unbounded deterministic companion is useful in R252c's optimized physical trim: for any old actual saturated compatible I and source S subset I, one simultaneous activation of all S gives, with individual old gains g_a and expected cover debts d_{az} against unchanged z, and e_ab expected min cover between the two new (possibly overlapping tagged) packets,

    sum_{a<b in S}(d_ab+d_ba−e_ab)
       <= sum_{a in S} [sum_{z in I\\{a}}d_az−g_a].

For non-saturated I add slack 1−w(I) to RHS. Proof: remove all S, append joint actual chosen packets (product only if we choose it), resolve all cross conflicts by actual min covers, remove unchanged conflicting labels by unions. Compare rank to 1, rearrange. For a saturated I each bracket nonnegative (one replacement). If all pair rebates nonnegative, the inequalities on every S are exactly fractional allocation of each pair rebate to its two actual endpoints within these brackets by finite Hall flow. Negative rebates cannot be ignored. One can strengthen by a single min cover of the entire tagged conflict graph and by paying each shared old receiver only once instead of per pair. This is original rank only, NOT physical realization of an unproved sign. R253's emitted fractional matching exploits actual large collective conflict rather than asserting it can always be repaired at small cost.

## 6. Audit / first open implication

Finite JS sanity check deterministic seed 253: 800 sign fixtures on 5–9-label actual graphs and overlapping genuine compatible packets, exact independent activation-state enumeration (14,984 states), 16,366 full conflict/equality cap checks, zero feasibility or endpoint cap violations above 1e-10. No Lean or full-optimizer numerical claim. Independent real GPT-6.2 Astra MAX audit PASS of collective matching factors, history law, same-K orientation, conditional partner caps and compressed bridge including the stronger first/last row bound with no state lower cutoff. CP02 stronger simpler independent donor-marginal return explicitly distinguished from the new distinct source/same-K collective input. All labels and equality-cost tests are literal.

First missing implication: using fixed H and the full original R35 owner, force the missing *mixed private or polarized prescribed physical profile*, or a strict original score gain after the trimmed collective bill. The new mechanism gives both signs on one actual original q-root state, a whole distinct source-compatible signed tree, and scoped palindromic cycles; it does NOT guarantee arbitrary cyclic arc overlap, induced chord completion, or native placement on different incompatible prescribed banks. Never infer arbitrary H from a palindromic word or donor signs with foreign arms free. All three global obstacles and EH remain OPEN.
