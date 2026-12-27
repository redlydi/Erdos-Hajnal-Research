# R255 — exact two-donor conditional switch, ordinary successor states, and a forced P4 alternative

**PROVED strong scoped native-width switch; PARTIAL, all three full obstacles and EH OPEN.** Parent 50d823cf190a5f8dbfac95b42b75f188a19c65ca. Actual synced heads: Dot1 c400126c55e288503d887fb9cdd28a1b79c0a72a, Dot2 23765fb5a7fe8cd11364e4965eec524a3af16c40, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Inputs R254 nearfull directed mismatch of original H_ab(q,x); CP16 stabilized unliftable T_sigma; Dot2 R110 CP02 actual absolute-loss signed self-return (ec3a5aa7f33b1e8078560c7c712ccbfe62f4ae3d, actual read); R232 typed conditional history. Independent real GPT-6.2 Astra MAX audit. No Lean.

The crucial change is to condition on BOTH original donor q and literal mismatch witness y, then use an UNNORMALIZED same-stock return on the actual source fiber. This bypasses R252d's absolute guard-loss threshold and avoids any use of v_x<=1/p (not true in general) or need to find a saturated original clique through x on a new guarded support. It simultaneously repairs **ordinary width of the successor pair**, preserves BOTH original state unary ceilings without a per-step enlargement, and pays ALL six actual bits of a switched quartet. The sign of the successor may differ from the desired old bit. We isolate the resulting P4 alternative.

## 1. Input / exact ordinary-capped foreign mismatch

Original R35, m,u,v,p,s,xi, K=e^-xi p^-xi, uv>=K m^s, M=max m superpoly small, u,v<=1. Fix literal marker pair a,b (or old shared finite fixed guards). Source bank X negative to both markers, donor bank Q positive to both, disjoint actual banks. Actual joint state sublaw B(x,q) has mass W>=p^-C, both individual marginals <=poly m, and native bound

    B(x,q) <= D m_x m_q / max(u_x,u_q),                (255.1)

or sum of the analogous u and v native bounds, with D fixed polynomial in p. Own bit τ=G(x,q) may vary, in particular original H_ab has red own bit. For original H_ab on good marker pairs the actual ordinary caps and (255.1) are R123/R110; preserve literal original (a,b,q,x) and integrate original pair law after conditioning. The selected forbidden-lift class and omission certificates T_± were fixed BEFORE optimizer as in CP16, not postulated on a new owner.

R254 directed D_Q matching yields F(e,f), e=(b',y), f=(x,q), mass>=W−ε_m, both state marginals<=B, full cap

    F(e,f) <= L B(e)B(f),   G(q,y)!=G(x,y),

with all four role vertices distinct (b' is an actual other source, not marker b). Drop b' unless needed. Let σ=G(x,y), τ=G(x,q); then actual G(q,y)=1−σ. Denote the projected sublaw by P(x,q,y,τ,σ). In particular

    P(x,q,y,τ,σ) <= L B(x,q) B_Q(y),                    (255.2)

and the original x,q projection <=B. Both new projections satisfy (P summed over tags as appropriate)

    P_XY(x,y) <= L B_X(x)B_Q(y),
    P_QY(q,y) <= L B_Q(q)B_Q(y),
    P_X<=B_X, P_Q<=B_Q for either donor q or y.          (255.3)

The actual mismatch is from fixed-H absence of relaxed lift, not from a guessed sign distribution. No necessity that σ=τ. Do NOT choose a polarity globally unless knowingly accepting its mass loss; keep the finitely many literal tag cases.

## 2. Unnormalized exact conditional switch; both original unary ceilings preserved

Fix h=(q,y,τ,σ), the SAME real two donors. Put T_h=m_q m_y (only present discrete bit tags; sum T_h<=4 because each is copied at most four times). Let

    r_h(x)=P(x,h)/T_h.

This is an UNNORMALIZED real stock resource, arbitrary mass, whose support lies in actual X and whose labels see q with τ, y with σ, and satisfy all fixed old guards. By (255.1),(255.2) and ordinary B_Q cap,

    r_h(x) <= A(m_x/u_x + m_x/v_x) <= 2 A K^-1 m_x^{1−s},

where A fixed polynomial; with only u denominator use just first term. In particular for EITHER original compatible price w=u or v,

    max_x r_h(x)/w_x <= 2 A K^-2 M^{1−2s}=p^-omega.

No lower bound on T_h or actual P_H(h) compared to it. Do not normalize on tiny histories. Use the actual CP02 absolute-loss self-return theorem on each stock r_h with loss ε0=p^-E, required sign of xz chosen in advance ANY bit d (possibly deterministic function of h). Recall exact CP02: if max r_i/w_i<=ε0/4, symmetric actual signed sublaw S_h(x,z) mass>=|r_h|−ε0, marginals<=r_h, distinct pairs on support, S_h(x,z)<=8 r_h(x)r_h(z)/(ε0 max(w_x,w_z)); w=u for required red, v for required blue. Its hypotheses hold by the old singleton floor, regardless of |r_h|. Set

    Q(x,z,q,y,τ,σ)=T_h S_h(x,z).

Actual mass>=|B|−ε_m−4ε0, and BOTH (x,q,y,tags) and (z,q,y,tags) marginals dominated by the SAME actual P. All labels distinct (source and donor banks disjoint, q≠y, x≠z). All six bits literal:

    xq=zq=τ,   xy=zy=σ,   qy=1−σ,   xz=d.             (255.4)

Every a,b guard sign for these four labels is the original one. Original root (x,q) stays a sublaw of B, not resampled. This completely avoids needing a large absolute old packet rank to pay deleted guards or controlling v_x by 1/p, which is not generally valid. This is NOT a claimed private 10/01 wing to a,b.

Most importantly both successor states (x,y) and (z,y) have sublaw marginal among the SAME chosen P_XY (255.3). Thus define B_new(z,y) after summing other coordinates; then

    |B_new|>=W−ε_m−4ε0,
    (B_new)_X<=B_X,  (B_new)_Q<=B_Q,
    B_new(z,y)<=L B_X(z)B_Q(y).                        (255.5)

The new own bit σ may be red OR blue; hold its literal tag. This is genuine FULL ORDINARY PRODUCT state density, not only AP proper faces, on the same banks, original unary caps and actual new state. It may of course be on the non-prescribed sign. Both original unary ceilings are maintained without enlargement. The state (z,q) also stays a sublaw of B (old own bit τ), but it need not become ordinary-product capped. Distinguish those two assertions.

Conditional kernel for choosing z given the actual old x,q,y,tags (where P>0) has row<=1 and point cap

    Q(x,z,h)/P(x,h) <= (8/ε0) r_h(z)/w_z
                           <= poly(p) m_z^{1−2s}.      (255.6)

The y selection conditional on old f has row<=1 and point cap <=L B_Q(y) by (255.2) (use actual old B as denominator, not accepted normalized law). Hence any finite old history with current state f can be reattached unchanged to these kernels. New z conditional cap is valid despite hidden earlier vertex correlations because the kernel depends only on the indicated real face. Old collision rejection costs at most poly(p) M^{1−2s} per old label. No relation to hidden older labels asserted except guards already in the fiber.

If choose d=red and d=blue in separate CP02 constructions, their original triple marginals both <=P, loss at most 4ε0 each. Intersect and draw both new z conditionally on the SAME old x,q,y,tags. They are distinct from each other automatically by their opposite bits to x, and every required bit to q,y is preserved. No assertion of their mutual sign beyond actual graph. This is a simultaneous shared-root choice, not independent apex laws.

Auxiliary extension: conditioning on the ENTIRE actual other state e=(b',y) instead of just y, and the complete 4-role type as a finite tag, take T_h=m_q B(e) (finite total bound). Then r_h(x) has the same AP bound from F<=L B(e)B(x,q). The new z can be required to share also x's actual sign to b', not just q,y, while freely choosing xz. Every old full-state transversal remains a sublaw of original F. This does not claim to prescribe which type F itself had.

## 3. Uniform polynomial-depth true state switches; no hidden conditioning blow-up

Consider original sublaw on all prior physical labels with current state (x,q), marginal B_j. Apply R254 D_Q to B_j and the above switch conditionally on its true current state, retain the whole old history exactly up to the kernel loss. Append y,z, discard actual collisions with any older distinct label other than intended current-state sharing. New state is (z,y), same literal a,b and typed banks. R254 unliftable relaxed index uses own-index pair free, so its directed mismatch construction is valid whether current τ is red or blue or a mixture; all guards and same marker apex still legal. It only requires both ordinary unaries and a native/full-product bound as supplied.

For fixed desired N<=p^J, choose ε_m,ε0 sufficiently deep p^-powers relative to J and W's polynomial lower bound. R254's actual product-copy density and mismatch flow exponent L can be chosen from the ordinary marginal caps, W lower threshold, T_- and error ε_m; independent of the old native coefficient D as long as D is any fixed polynomial, since D enters only the superpoly-small source collision test in copy extraction, not donor sampling exponent. After FIRST switch, (255.5) gives one uniform fixed-polynomial product state cap L B_initial,X B_initial,Q, since all subsequent unary caps <=their original ceilings. Therefore D in all subsequent applications can be set once to a fixed polynomial (max of initial native and this product cap); there is no recursive exponent growth in number of steps. CP02 atom test and conditional kernel caps then uniform. Total mass lost ≤N(ε_m+4ε0)+O(N² poly(p) M^{1−2s}), by real conditional collision caps, can be made o(W). This is an actual POLYNOMIAL-length path of state switches on the SAME physical banks, original initial root retains exact old marginal up to real loss, no arbitrary age assumption. Every consecutive quartet has all six bits (255.4), with freely chosen x_i x_{i+1} and σ_i realized (not prescribed). Every fixed physical-coordinate face has uniform polynomial times atom-power bound: within a step y point cap has ordinary m factor and z cap power 1−2s, summing omitted states is sub-Markov; each compressed interval inherits bound of its final transition and first retained state's marginal has native or ordinary cap. If only one coordinate of a step retained use actual unary conditional bound, not sum of unnormalized powers. Constants per retained fixed role independent of hidden path depth. No arbitrary nonconsecutive chord or common source packet assertion.

A simpler version uses (x,y) rather than (z,y) as new state, retaining SAME actual apex x across all steps. Then R254 mismatch gives q_i q_{i+1}=1−G(x,q_{i+1}), the new state (x,q_{i+1}) ordinary-product from (255.3), all observed donor labels distinct after conditional ordinary collision bound. If state sign flips it is not legal to substitute it for the old required sign. Both versions operate on actual original states and preserve fixed markers.

For a FIXED finite number of previous labels one can require z's full recorded profile to them: include those actual labels in h and split by x's literal finite bit vector. The actual forward law from previous stage satisfies <=poly * (actual earlier-history law) * m_q * m_x^{1−2s}; appending the witness state e contributes at most L B(e). This gives a true finite reference T(old history,q,e,type) of total ≤fixed factor, with conditional source absolute atom bound of order m_x^{1−2s}. Apply CP02 on that exact source cofiber with absolute ε0. Thus a source twin-extension preserves all chosen earlier signs while the new donor's unknown foreign bits remain actual rather than prescribed. No assertion of preserving all earlier bit profiles for polynomially many older guards with uniform tag exponent: for that use only fixed many per step as stated.

## 4. A sharper decision: desired ordinary two-bank sign OR a product-paid induced P4 on almost every original required root

Here fix initial B all of one required sign τ between Q,X, original native law and both ordinary unaries. Use BOTH directional mismatch laws F_DQ,F_DX of R254 on SAME B (T_−,T_+ unliftable relative class). Their near-full column intersection on literal f=(x,q) ensures actual donor y and actual source z which distinguish THAT SAME old state. More precisely trim each column below B(f)/2 at loss≤4ε, then independently condition each witness on the common retained f. Their conditional laws on witness states are <=poly B(e), hence on y and z <=poly B_Q(y),poly B_X(z). The two witness projections preserve each original own unary cap; root marginal<=B, mass>=W−O(ε) after negligible collisions. Bits satisfy

    qy=1−xy,    xz=1−qz.

Consider THREE potential successor state pairs (x,y),(z,q),(z,y). Each actual pair law has both state-role unary ceilings from original B_X,B_Q, and FULL ordinary product point cap poly B_X(.)B_Q(.). For the first two use (255.3) and mirror even after root intersection; for (z,y) use the constructed conditional independent choice given f, then integrate root mass<=1. Therefore if ANY of these three laws has polynomial mass of required sign τ, restricting to that real event gives full ordinary successor on the SAME fixed banks and required sign, with original unary ceilings. This does not reconstruct missing parts of original B's joint law; the original f remains as literal retained history.

If each of these three desired-sign masses is <κ=p^-D0, reject their union at cost <=3κ. On the surviving nearfull law,

    xq=τ,   qy=xz=τ,   xy=qz=zy=1−τ.                 (255.7)

For τ=red this is actual INDUCED P4 z−x−q−y with all three chords nonedges. For τ=blue it is the literal complement P4 (also an induced P4). Thus absence of polynomial fully ordinary desired-sign supply does not merely leave arbitrary mismatch: it forces nearfull original-root P4 bouquets with opposite leaves in the same prescribed banks, each leaf law ordinary-capped conditional on the SAME original root. This is a rigorous dichotomy for the original hard owner and actual unliftable class. In obstruction branch if desired-sign mass fails at every fixed p-power precision, each root's conditional witness pool gives broad stocks of both kinds after the usual Markov trim; their actual joint product wrong-bit mass tiny. It remains UNPROVED that this P4 alternative contradicts full optimization or forces arbitrary H. A fixed-H-free bipartite/split-type model may contain many P4s without a full H; do not infer general EH from this motif. Required initial sign might remain genuinely native-narrow even while opposite sign successors are fully ordinary. No change of target bank or old root solves this.

## 5. Audit and boundary

Independent real GPT-6.2 Astra MAX audit PASS: donor-first conditioning avoids the invalid estimate v_x<=1/p in a clique packet; stronger two-donor conditioning preserves qz, fixed marker bits, and both original unary ceilings. Absolute CP02 on r_h=P/T_h handles even superpoly unnormalized mass; no unsafe arbitrary conditional density bound. Uniform full state product cap after any switch, full prior dependence accounted by actual history sublaw, and explicit conditional atom cap for polynomial-time collision rejection. Analytic audit only, no Lean. CP02 source read exactly (R110 CP02 §1 formula (1)); no new statement about R64.

The central missing implication is now quantitative: in the fixed forbidden-H and full original optimizer, force at least polynomial desired-sign ordinary state mass (or strict original-score gain) instead of the paid opposite-sign P4 alternative. Uniform state-switch paths do not pay all arbitrary foreign signs or preassigned arcs/chords; selecting d does not select σ. In particular one-hot marker wings 10/01 at one original apex and the exact numerical J are not supplied by opposite root q,x switches. No arbitrary-H proof. All three global obstacles OPEN.
