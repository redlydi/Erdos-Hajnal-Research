# R285 — pooled physical negative-guard return at polynomial width, and exact late-history exposure

**PROVED, PARTIAL.** Original hard R35. Parent 5f6503a282d7275435a30b6d3fc8e98da304b76b. Inputs Dot2 R120 CP01 664d80f44aa838afcce5e1e002bb4b7c9663a001 (pooled fine grades and broad-subpower negative guard splitter), Dot1 R138 CP01 40d9fa003563843ff5bdc8e5b1690845ba1b68a9 and own R284e fixed cutoff nearfull directional conditional tariff. Improve history selection to ordinary unary D=O(γ^-1) rather than γ^-3, use nearfull graph splitters and exact posterior KL, and obtain polynomial-width negative guard result. Positive target bank is still unpaid. No fresh agents, no Lean.

## 1. Improved pooled construction

Let R(h) actual original probability on histories h with at most k fixed distinct physical labels. Let E_h actual cofiber disjoint from h with m(E_h)≥γ, γ≥p^-c, fixed c<1/3. E_h can impose actual arbitrary signs relative to h. We may CHOOSE actual pair history (not given P); all original h labels remain, h distribution may be reweighted. The output splitter z must be BLUE to designated subset of old guards and distinct, optionally outside fixed mask U with m(U)≤p^-d, d>c.

Use Dot2 R120 fine grades G_j, g_j=g0/(1.01)^j, w_j=m(G_j), g0=M^s≤p^{-1+o}. Significant if w_j≥g_j²; total insignificant ordinary mass≤O(g0²) uniform. For each h keep grade if significant and e_{hj}=m(E_h∩G_j)/w_j≥γ/2. Write C_{hj}=E_h∩G_j. Total retained mass Z_h≥γ/2−O(g0²). **Weight grade by actual m(C_{hj}), not w_j**, and draw two independent actual labels in C_{hj} conditional on h,j. More precisely raw nonnegative record density
 Praw(h,x,y)= R(h) m_x m_y/m(C_{hj})
 for x,y∈C_{hj}. Raw total Z=E_R Z_h≥γ/2−O(g0²). Equal labels cost ≤Σ_j max_{x∈G_j}m_x ≤ O(M) (geometric series in g_j^{1/s}), negligible relative γ; discard and normalize. Before sign/bank restriction each raw unary≤m exactly by summing y and h, hence normalized combined unary ≤O(γ^-1)m. Reference probability Q0(x,y)=m_xm_y/w_j on same grade, zero elsewhere, with exact m unaries. Raw density relative R⊗Q0≤2/γ. Normalization gives ≤O(γ^-2), one less power than R120.

Random physical 2-color partition gives some fixed disjoint banks retaining ≥1/4 ordered pair mass; select frequent actual sign retaining ≥half. Normalize. The final genuine P has
 **P_X+P_Y≤D m, D≤64/γ;   P(h,x,y)≤B R(h)Q0(x,y), B≤64/γ².** (285.1)
Constants safe for late p. All positivity/sign conditions among original h,x,y true. Choice of sign/banks is free, not prescribed by input; all pairs fine-grade-close, varying arbitrarily with h. No low-pair posterior-density trim needed.

## 2. Nearfull actual splitter with entropy-charged history guards

Apply actual Dot1 R138 nearfull directional splitter to P_xy with actual D polynomial, pairs fine-age-close (not necessarily same grade globally); use original sparse-radius deletion as there, or pooled relative radius R120. Choose fixed ε>0 depending on c, obtaining real Γ(x,y,z), f=|Γ|≥1−ε, Γ_XY≤P_XY, Γ_Z≤C D ln(1/ε)m. Restore EXACT original posterior P(h|xy) after pair-dependent receipt, so Γ(h,x,y,z)=Γ(x,y,z)P(h|xy); no independent guard reselection. Actual z is splitter and may be directionally selected; y,x and h literal.

Use normalized Γ/f. Let
 J_hist=E_{P_XY} D(P(H|X,Y)||R)
       =D(P||R⊗Q0)−D(P_XY||Q0) ≤ln B−D(P_XY||Q0)≤ln B.
By row domination and conditional Markov history→xy→z, data processing gives
 D(Γ_HZ/f || R⊗(Γ_Z/f)) ≤ J_hist/f.
Let B(h) all h labels and red neighborhoods of designated negative guards, m(B(h))≤k(M+1/p). Under REFERENCE R⊗Γ_Z/f, forbidden hit event has probability q≤C D ln(1/ε) k(M+1/p)/f. This calculation uses actual marginal bound on Γ_Z and reference product only, not a false independence in Γ. Binary KL yields
 **(Γ/f){z∈B(h)} ≤ [J_hist/f+ln2]/ln(1/q)** (285.2)
if q<1 (if q=0 loss zero). For γ≥p^-c, c<1/3, numerator≤(2c/f+o(1))ln p, denominator≥(1−c−o(1))ln p. Choose ε small fixed such that 2c/[(1−ε)(1−c)]<1. Hence constant positive retained mass η_c on actual history, every requested negative guard BLUE and labels distinct. Fixed mask U costs ≤C D ln(1/ε)m(U)=o(1) if d>c. All previously imposed signs in E_h stay literal. Output original full P-history projection≤P, not poly inverse loss needed. No ordinary age envelope, but actual cofiber width threshold measured.

Refinement: exact J_hist rather than ln B can improve width for specific charts (large D(P_XY||Q0) pays posterior cost). The theorem does not turn bad-pair information into a positive guard or preserve arbitrary previously specified pair law. Q0 is AP on significant grades, so this free pair construction itself is not extraction on a cold prescribed crossing. No claim NRW closed for arbitrarily narrow banks.

## 3. Negative guard exposure after physical narrower-role selection

General conditional interface not requiring γ: split old history into g (already fixed anchors, which can prescribe arbitrary positive cofibers) and n (finitely many negative-guard slots). Suppose actual P(g,x,y) is any legal marked pair probability with required sign and endpoint conditions of R284e, and there is a real conditional probability R(n|g) supported on actual distinct guard configurations (includes all required signs among g,n), whose unary law of each new guard label, conditional on g, is ≤D_n m uniformly. Require all new negative guard contacts to x,y,z BLUE, including equality exclusion. Construct nearfull directional physical Γ(g,x,y,z) from P as in R284e first, THEN attach n according to actual R(n|g), intentionally independent of the chosen x,y,z conditional on SAME g. This is a new choice policy, not preservation of a previously imposed joint P(g,n,x,y).

For every actual realized g,x,y,z, each guard label d from R(n|g) hits the closed red neighborhood of any of these three labels with probability≤D_n(M+1/p). Thus bad event ≤3k D_n(M+1/p), uniformly even when x,y,z are arbitrarily ancient or tightly coupled. All already-required signs involving g,n retained from actual law. If D_n=p^{1-κ}, κ>0 fixed, loss o(1), so nearfull genuine history splitter can be extended with these negative guards at **NO cost depending on positive cofiber width**. More generally selective guard words and fixed original labels handled by the actual union of relevant closed red neighborhoods. If actual P already carries joint n which depends on pair, cannot reselect n; use R284b measured conditional KL instead. If n has required positive adjacency to selected roles, this argument does not provide it. This is an adaptive order escape for negative signs only; arbitrary H has simultaneous mixed positive requirements.

## 4. Relation to main gate
The pooled construction improves subpower γ to every fixed c<1/3 polynomial width and removes nearfull row normalization loss. Conditional late-guard lemma shows negative-guard payments alone do not inherently require broad positive cofiber if appropriate marginal order is permissible. However fixed-bank positive splitter/required direct sign cannot be manufactured by this. All-grade age tariff of R284e only yields AP on actual eligible older outputs. The first missing implication stays R282 CP05 (282.8): actual legal rerouting on SAME two banks with controlled clipped information, or strict full original R35 contradiction. No claim universal NRW or EH.
