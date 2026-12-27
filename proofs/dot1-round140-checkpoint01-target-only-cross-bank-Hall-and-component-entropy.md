# R140 CP01 — target-only cross-bank splitter via actual conditional twin redraw

**PARTIAL.** Starting 7ccc7c0974682a6067028e9dc3d4b4cd16af7ece. All six full-proof attacks, no dedicated audits. New Dot3 R286b 8a733467b650facd2947a205729789c958f47192 and especially R286d 7b4574d445fe6769459430d0b4e7a6d9718760ab; Dot2 R121 CP01 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee; Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee. Original R35 LOG only. This goes beyond internal cofiber splitters: output is in the TARGET bank, not the marker/source bank, under an actual measured condition. It still does not solve required direction or force the necessary input socket.

## 1. Conditional target-only splitter

Fix actual disjoint banks A,T (T at any absolute width), and a true probability P on marked records r containing a∈A, x∈T. No constraints on other record labels or on pair sign. Assume either

(i) actual P(x|a) ≤ L m_x^(1−B s), uniform with fixed B and L polynomial in p; or

(ii) actual pair marginal P(a,x) ≤ L(m_a m_x)^(1−B s) and on its support ln(1/m_a)≤C_age ln(1/m_x) for a fixed C_age. No absolute widths.

Let ν=P_X be actual target marginal and L0≥2. There is a SINGLE actual record-retaining flow Γ(r,z) with z∈T, z≠x and exactly one red adjacency to a,x, with Γ_R≤P, Γ_Z≤L0 ν, and

                         |Γ|≥1−1/L0−p^−omega(1).          (140.1)

Every common guard of T holds for z if T is the prescribed physical guard cofiber. If extra recorded labels must be excluded from z, exclude them in the setup; arbitrary record-dependent exclusion is not included in (140.1). Poly L0 allowed. In (i), ν itself is original AP. For (ii), assume a true unary AP bound on ν if an AP output unary is additionally desired. The statement of the flow with capacity ν needs no unary AP assumption in (ii).

Proof. Use real maxflow with record capacities P, columns supp ν⊂T capped L0 ν, actual legal z above. A positive deficit cut with row set E has its union W of legal columns satisfying ν(W)<1/L0. Remove records in E where x∈W, cost at most 1/L0. On S=supp ν minus W, every surviving a,x has matching red profile on all z∈S minus {x}. Split the remaining row mass into two sublaws according to actual ax sign e. Suppose one sublaw has mass ≥p^-D for a fixed D along a subsequence. Write Q for this actual sublaw on a,x (hidden history integrated), and trim source labels:

In (i), drop a with Q_A(a)<ε P_A(a), ε=p^(-D-2). Total loss ≤ε. The actual normalized conditional Q(x|a) of retained labels is ≤L/ε m_x^(1−Bs). In (ii), drop a with Q_A(a)<ε m_a, total loss ≤ε, then Q(x|a)≤(L/ε)m_a^(-Bs)m_x^(1−Bs)≤(L/ε)m_x^(1−B(1+C_age)s). Both are UNIFORM actual probability bounds on retained source rows, including after restriction to the cut and e.

Normalize the trimmed source marginal and draw two independent actual target labels x,x' under exactly its retained Q(x|a). Both labels belong to S. Collision cost ≤(L/ε) M^(1−B' s)=p^-omega(1). For any x≠x' from a common row, since both pairs have sign e, their mutual sign is e (a has sign e to x', and x matches a there). On every other physical z∈S their signs agree via the same a profile. Thus x,x' are true e-twins in the SAME actual S, not merely twins relative to a different target set. The fresh R286d §2 applies: each unary of the redraw is ≤(L/ε)m_x^(1−B's) and its full pair ≤(L/ε)^2(m_x m_x')^(1−B's), since we average genuine conditional probability products over a probability. Actual pair mass approaching one consists of true e-twins, contradicting R286d uniform superpolynomial exclusion. This controls every cut uniformly. Both sign sublaws are superpoly-small, so row deficit at most 1/L0+superpoly error. Maxflow gives (140.1).

This is a way to overcome the specific wrong-bank splitter obstruction on an arbitrary ancient T when its actual target row is diffusely paid, by *constructing* a new full AP pair inside T from a common original marker. It does NOT use independent pair marginals as a joint law. A younger target determined by a much older source may fail the conditional cap, even with full AP, hence neither hypothesis may be silently dropped. Running separately on actual history-dependent T_h requires the stated conditional hypotheses uniformly per reached h.

## 2. Applying the new crossing tool to the exact component-profile route

Take original a,b,q,d,x with q∈Q_ab, d∈P_ab, x∈X_ab, qx,dx red (the actually paid one-private socket, not automatically supplied by separate q/private receipts). Source a and target x both see q,d. Set T=D∩N(q)∩N(d) (excluding fixed recorded guards); x∈T, a outside D. If one obtains (140.1)'s measurable target pair law on this T for fixed q,d,b, actual splitters now occur INSIDE D with both q,d positive, not in A. A splitter z with za−,zx+,zb+ yields the full SO immediately, with original q,d and x. If z has za+, then it is another actual a-positive donor seeing BOTH q,d. If zb−, it itself provides a private donor adjacent to the original q (and if zb+, it gives a common donor adjacent to d, not justified to replace the original q history). If za− and zb−, it is another eligible 00 label in the same q,d-positive component. No theorem forces the first or second kind rather than just the last. Need a measured conditional input one-private socket and directional/word pressure. R286d alone allowing pooled endpoint columns cannot guarantee even this target membership.

Stronger literal structural consequence (rank lane): for any actual adjacent x,y∈D both a-negative, put S_a,xy=D∩N(a)∩N(x)∩N(y). Any b distinguishing x,y must be monochromatic on S_a,xy under literal absence of SO on these words: if q,d∈S_a,xy with bq+,bd−, choose b-negative endpoint as apex and its b-positive neighbor as R. Thus b sees all S_a,xy if it sees one such original q. Genuine clique/stable rank payments apply to these complete/anticomplete stocks; no proof that S_a,xy has nearunit rank or a paid profile mixture.

## 3. Exact profile entropy cost, and its limit

For actual T=N(q)∩N(d)∩D minus N(a), let C_i be true red connected components, weights w_i=ν_T(C_i) for any actual probability ν_T, positive on support. Literal noSO gives constant qualifying B profile on each C_i (R139 handoff). True local optimal old-relative log gains factor exactly:
G^u_T=Σ w_i G^u_Ci−H(w), G^v_T=Σ w_i G^v_Ci.
For the stable budget, anticomplete components permit arbitrary stable witnesses from all components, allocate stable normalizer masses optimally as w_i; clique budget separately normalizes each component. This is exact local rank optimization inside the original proper comparison, not a surrogate model. Averaging the actual B_Ci from R35 (2), D splits as D(ν_T||m)+H(w), radius y_Ci≤y_T/w_i (both sign max rows and max atom), activity terms average unchanged. Hence
             G_T+(1−t)H(w)≤B_T(ν_T).
A singleton/one-component case is trivial; every actual proper component obeys original comparison. This can spend only true remaining proper-score slack B_T−G_T on component profiles. It still does not force both b signs in ONE component. Superancient histories may have large sD(ν_T||m). Quantitative no-J cannot be replaced by literal absence and requires native small cross area (not merely tiny ordinary area).

First unproved implication remains actual jointly paid mixed-profile component on original q,a,b,d,x or full strict original score improvement. Target-only Hall removes a source-bank loophole on the stated measured regime; it does not supply the socket, force required directional output, or pay scalar J alone. Neither Strict Overlap nor EH claimed.