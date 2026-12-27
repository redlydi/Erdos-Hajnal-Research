# R138 CP01 — nearfull directional actual-history splitter transport, constant logarithmic cutoff

**PROVED, PARTIAL for full Strict Overlap.** Original hard R35 only. Starting ca9d69049be0b678e97c86179aa83463562e9cf5. Six full-proof lanes, no separate audits. Use Dot3 R284 284c19da12c08a05e59fbb9bffd116a6906a43b2, R283b 552ca362f49936d999854acbf631d5b5a1c62687, Dot2 R119 0fc9877a19e4f6ddb98eebaa25defaea3d4cdc85. This attacks actual directed repair escape, not another independent common-column construction.

## 1. Statement

Let P be actual normalized history law with unordered distinct physical marked pair in disjoint banks of one fixed required sign, combined endpoint incidence ≤D m. Each pair is fine m^s-close, ratio≤1.01 (ordinary atom and individual old-price ratios unrestricted). Either D≤p^C uniformly, and pairs can be in different fine grades, or all labels in one fine grade a with D≤p^C a^-C and R283b certified relative-radius hypothesis. Let w=u for BLUE pairs, v for RED pairs (rank compatible with input pair). Orient each pair **from endpoint with larger w to endpoint with smaller w**, deterministic ties. Then a true directional splitter law Λ exists with |Λ|≥c/D, Λ_R≤C0 P/D, Λ_Z≤C0 m, constants fixed independent of D, age, p. Direction: for BLUE x→y, splitter d has xd RED, yd BLUE; for RED x→y, xd BLUE, yd RED. All full recorded histories preserved. No joint product cap, no promised prescribed bank.

Moreover by residual amplification there is a nearfull law with original full-record marginal≤P and ordinary splitter marginal≤C1 D ln(1/ε)m, mass≥1−ε (fixed-power ε in the corresponding scale). This removes log D overhead and retains almost every original history, but does NOT force its splitter to be the missing private word.

## 2. Physical stars and direction

Use R284 actual random assignment (orient larger ordinary atom as root, retain heavier root-shore orientation; assignment from original full record with probability P(r)/(D m_leaf); truncate leaf load≤2m_root). Expected total retained ordinary leaf mass L≥1/(4D), ≤1/D. Same independent actual representatives as R284. Use ONLY compatible rank w for local augmentation; other sign representative singleton. If rep is root x, use only leaves y with w_y≥w_x and add one with prob (m_y/(2m_x)) w_x/w_y. If rep leaf y and w_x≥w_y, include root with prob w_y/w_x; otherwise singleton. For ties use the one prescribed direction in the respective cell. All added labels compatible with actual rep (input sign), rank mean R_i∈[w_rep,2w_rep]. Every changed label is in the designated larger-w→smaller-w direction.

As in R284 §3, expected Σ_i W_i ln(R_i/w_rep)≥(ln2)/2 E L up to ties: each assigned leaf contributes at least m_leaf ln2/2 by either root-rep concavity or leaf-rep augmentation. Opposite rank factor exactly1. Actual lost entropy s EΣW_iH(μ_i)≤c_s E L with c_s=s(1+ln3)+ln1.01. This is measured in old atoms, not ordinary comparability.

## 3. Old-representative score forces SMALL KKT price gain, so fixed cutoff suffices

For D polynomial and arbitrary fine-close grades across pairs, max cell width≤3M. Apply unbiased representative row deletion by original Bernstein/Hoeffding as R283/R137 (fixed inverse-power radius tolerance deep relative D); expected deleted ordinary and active masses superpoly. For one ancient grade use no-deletion relative radius R283b (conditional on each actual star partition), cost exp(−ω(ln1/a))=o(1/D). Write z retained total ordinary mass, q_i=W_i/z. Empty partition/full support case no receipt and G=0. All proper quotient optimal price gains
 G_w=Σ q_i ln(a_i^w/w_rep)≥0
by feasibility of original representative prices. Original Euler gives EXACT old-representative trial score after multiply z:
 zη+ξ(pΣ_good W_i θ_rep−z)+sΣ_good W_i ln(m_rep/W_i)+t z ln z−ξ z ln(p z y_Q).
Unbiased representatives have EΣ W_i θ_rep=1/p; removed mass active correction ≤ξp times its expected ordinary mass, negligible in ordinary regime. Removed negative entropy terms only improve bound. Remaining normalization and radius terms are o(1/D). Proper optimized quotient score≤0 then entails
 **E[z(G_u+G_v)]≤c_s E L+o(1/D).**                 (138.1)
This is the key strengthened ORIGINAL score implication, not a local independent-price estimate.

For compatible rank let r_i=w_rep/a_i and b_i=R_i/a_i≤2r_i. Actual quotient KKT Σq_i r_i≤1 and G_w imply Σ q_i(r_i−1−ln r_i)≤G_w. At FIXED cutoff T=16, r_i>8 whenever b_i>T, and r≤2(r−1−ln r) there. Hence Σ q_i(b_i−T)_+≤4G_w. Actual lifted expected old compatible weight B(T)=Σq min(b_i,T). Since b−1≥ln b,
 E z(B(T)−1)≥E zΣq ln b−4 E z G_w
 ≥[(ln2)/2−5c_s] E L−o(1/D)>c'/D.
Sample genuine quotient saturated witness, actual local packets, clip each with prob min(1,T/b_i), and take actual fractional conflict matching as R283. Its mass≥(B(T)−1)_+/2 in expectation. Multiplying by z before averaging preserves original physical cell loads. Since local packets in other sign are singleton, each conflict changes from actual incompatible to representative compatible along at least one of the designated moves. That move is precisely an assigned pair oriented larger-w to smaller-w, and the other actual label is the genuine directional splitter.

No logarithmic integration or log D penalty needed. Fixed T endpoint cell load ≤W_i T. As R284, expected charge to a specific assigned leaf-root pair is ≤(3/2)m_leaf T after averaging actual rep choices, hence multiply assignment probability ≤P(r)/(D m_leaf) to obtain C0 P(r)/D. Splitter actual/representative load ≤C0 m_d (root/leaf cases of R284 §5, one sign, fixed T). History retained as recorded in actual assignment, no endpoint reselection.

## 4. Nearfull actual row amplification and scope

For residual measure R≤P mass t≥ε, normalized law has cap D/t and same pair conditions. The proved receipt has mass≥c t/D, full-record marginal ≤C0 R/D, ordinary splitter≤C0 m. Multiply receipt by D/C0 and remove its actual row marginal from R. Each pass removes at least fixed c/C0 fraction of residual, keeps row cap; O(ln1/ε) passes give mass≥1−ε and total splitter marginal O(D ln1/ε)m. Radius/error hypotheses remain valid uniformly for inverse fixed-power ε (in p or fixed grade), not for arbitrarily huge normalization exponent. All receipts directional on same original input record orientation.

This strengthens previous arbitrary splitters, especially on one RED/BLUE marker pair (direction gives actual private word inside D). **Still not a proof of same physical common apex**: splitter may be outside desired positive stock, original x contact can be absent, and pair-splitter joint cap is not a product. In fixed-SAT trace chart a near-twin splitter forces much older d, but it need not belong to that I. Direct common paid W is still missing.
