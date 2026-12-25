# R84 CP03 — exact ZERO narrow credit, then heterogeneous debt alternative

PARTIAL. R84 CP01 beefeb69 gives superpolynomial small credit at uniform D0. Audit lane strengthens to exact zero; rank lane heterogeneous source-debt proof below. Original R35 LOG only. Complete proof of the conditional transport gate, not a way to assume stronger debts.

## 1. Exact zero uniform credit

In late hard regime s log p>=c>0, ξ→0, log(1/M)>=(1-o(1))log p/s, D0=d ξ/s, ζ=exp(-A0 ξ/s²), we have
  log(ζ/M) >= log p + D0/ξ
eventually, because ratio of A0ξ/s² to log p/s is o(1) and ratio of log p+d/s to log p/s is s+d/log p=o(1). For any W⊂Y with m(Y)<=1/p, if w>=M/ζ, CP01's proof already gives F_D0(W)<0. If w<M/ζ, every proper actual old-price comparison on W says sH(m_W)+E log(uv)≤ξ log y_W≤0 (radius ≤1); hence B(W)≥0. Now ξ log(1/(pw))≥D0 by displayed hard inequality, and CP01 identity gives F_D0(W)≤−wη/D0<0. Empty W attains zero. Thus
  credit_D0(Y)=0
for EVERY actual Y of width at most 1/p, exactly, late in this regime. This includes ANY activity density profile. The original source-transport theorem remains true, and no mere target scan can restore credit. Choosing new target receiver cap or a different method is mathematically necessary.

## 2. Heterogeneous measured source debts

Use real disjoint CP03 source stocks, row demands a_ix=q_i ν_i(x) with sum_i a_ix≤m_x, old relative diffuse/age assumptions. Instead of one D0, let positive D_i≤p^B be certified lower bound on local entropy-rank debt of EACH retained sufficiently viable actual C_i⊂A_i, for ALL feasible local prices used in CP03. Require all D_i lower bounded by fixed inverse powers and total weighted demand R=sum_i D_i q_i≥p^-B. Define weighted row demands r_ix=D_i a_ix and its genuine modular source measure P(S)=sum_{i,x in S}r_ix. Let
  C_ex(K)=-t(1-m(K))log(1-m(K))+ξ(π(K)-m(K)),
  G(K)=P(K)+C_ex(K), G_up(S)=min_{K supersets S}G(K).
Original proper Euler bound gives C_ex≥0. It is submodular (concave -wlog w plus modular activity), normalized zero at both empty and full V. Hence G_up is normalized monotone submodular with G_up(V)=R, P(S)≤G_up(S). Then CP03 and CP12 arbitrary binary profile transport hold in WEIGHTED units: row≤r_ix, common receiver set cap G_up, nearfull mass ≥(1-ε)R, actual signs and polynomial atom-power pair caps (possibly larger exponent depending on B). The same conditional local vectors as R83 CP22 can be used if the cut’s local-debt certification is uniform after relative trims; this proof suffices for its threshold veto.

Proof: CP10 exact polymatroid mincut gives B_i,K. Enlarge K to minimize G. A failed cut says weighted source demand >P(K)+C_ex(K)+εR+cross cap. Remove K, losing weighted demand at most P(K), and discard C_i with tiny relative retained fraction (loss≤εR/4). Then sum_i D_i m(C_i)≥sum_i weighted retained demand >C_ex(K)+3εR/4. Use CP03 independent actual representatives, product atom-power area error invoice, old Euler deletion cost exactly C_ex(K). Every retained local debt payment is now D_i b_i, not D0 b_i; dividing/summing using D_i upper/lower polynomial controls all cell cleanup loss and mincut constants. Choose polynomial L sufficiently large that total weighted lost mass from uncontracted/cleaned cells <εR/100, all actual native repairs and extra physical deletion cost <εR/100, radius and log floor costs similarly; this is exactly CP03's Markov argument with margins β=min(1,εR/2), and upper D_max in uncontracted mass thresholds. The surviving original proper actual quotient therefore has strictly positive L_Q, contradiction. No extra local prior optimization replaces the old comparison. With CP22 local-vector threshold, each desired wing thin on B_i for all y outside K, so CP14 thin deletion leaves no robust mismatch; same weighted proof.

The weighted receiver credit for actual Y is EXACTLY
  R-G_up(V\Y)=max_{W⊂Y}[P(W)-C_ex(V\W)]
             =max_{W⊂Y}[P(W)-m(W)(B(W)+η+ξ log(1/(p m(W))))].
Positive above total weighted deficit forces some actual receipt on Y, not designated source identity. The expression can be positive on narrow Y only if weighted old source density P(W)/m(W) exceeds its own OLD debt and radius bill. Uniform same debt P≤D0 m cannot do it (part 1). Comparing stronger local source debts on actual overlapping samples requires a fixed source weighted measure P or an explicitly averaged cap (convexity of valid set bounds); not automatic after reassigning ages. No source-specific stronger debt is asserted here. If both sign profiles on every source tag admit the theorem, CP19/22 minimax gives same-tag paid two-donor law in weighted units.

Next: prove a genuine asymmetry of local debt relative to prescribed target Y, or avoid credit entirely. Binary pure gadget recursion only gives additive log2 per width iteration, not generally enough to exceed ξ log(1/(pw)) on ancient Y. General cyclic closure OPEN.
