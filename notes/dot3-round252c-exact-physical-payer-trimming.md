# R252c — one original price comparison with optimized physical payer trimming

**PROVED, partial; no full optimizer contradiction forced.** Parent 86fe00d6f033eb7a7d245494991d353e6869e7c7. Independent MAX audit continuation. This removes the need to pay a whole arbitrary guard stock in the robust price test when its actual collisions are counted instead. It is an exact optimization over all trims for the conservative additive original tariff, not an optimization of the exact radius of arbitrary priors.

## 1. Old-price comparison after optimal real trimming

Fix actual starting U0=V\E0, and ANY genuine positive feasible trial pair u',v' on U0. Let

    h_x=log(u'_x/u_x)+log(v'_x/v_x),
    c_x=s m_x+xi pi_x.

For every nonempty real T subset U0, restricting those SAME trial prices is feasible. R35 (2), evaluated at m_T, and the proof of (252.1) give

    sum_{x in T} m_x h_x <= sum_{x outside T} c_x.      (252c.1)

This holds also for T=V by full fixed-prior optimality (right side zero). If T proper, subtract eta m(T) on the right. The empty T satisfies the weak inequality trivially. Maximize the rearranged inequality over ALL T subset U0, including empty. Labelwise choose precisely positive summands m_x h_x+c_x, giving

    sum_{x in U0} max(m_x h_x,-c_x) <= c(E0).          (252c.2)

Equivalently

    sum_{h_x>0} m_x h_x
       <= c(E0)+sum_{h_x<0} min(m_x |h_x|,c_x).        (252c.3)

If E0 nonempty, use h_x+eta instead of h_x throughout (the empty T case remains harmless), because each retained T is proper. With E0 empty keep (252c.2) as written; if the chosen maximizing T is proper one can use its additional eta margin directly. If (252c.2) or (252c.3) fails strictly, the actual T={x in U0:m_x h_x+c_x>0} is nonempty and violates (252c.1) on its actual induced carrier with original priors/prices. Both signs paid ONCE by h_x, and each losing label paid only the smaller of the original price-log loss or its actual original deletion tariff. There is no assumption of independence, age lower bound, or rescaling of the original u,v. The deletion cost is the genuine original pi tariff, not an auxiliary active-center law.

## 2. Robust integrated-payer extension with donors not necessarily deleted

R252 §3 remains true when the actual compatible witness C_x lies anywhere in V (even intersecting U0). Define a conflict of two copies when they use the SAME physical label, or are distinct but incompatible in the chosen sign. Remove x from I if it has ANY conflict with C_x, paying w_x once; otherwise retain x. Let r_x denote this charge and g_x=[w(C_x)-r_x]_+. For y distinct from x and compatible to x in U0 set

    c_xy=min(w_y, sum_{z in C_x: z=y or z incompatible with y} w_z).

Set c_xy zero on other pairs. When testing a real compatible I through x, construct the union of C_x and I with duplicates treated as conflicts of the two tagged copies; to eliminate each y's conflicts remove the cheaper entire side and take the union of these removals. Each side is compatible; after all duplicate and incompatible pairs have been removed, forgetting tags gives an actual distinct-label compatible set, with rank at least w(I)+w(C_x)-r_x-sum c_xy. Thus the same inequality h_I>=g_x-sum c_xy in (252.7) holds without C_x subset E0.

All the layer assignments, interval prices ell_xy, and true compatible congestion D_y of R252 §3 apply verbatim, using the new physical equality-conflict costs. In particular w^*=(w+a-D)_+ feasible on U0, blend with original at any 0<lambda_w<1 for positive feasibility. Do BOTH signs on the SAME U0 and insert their single combined logarithm h_x into (252c.2)–(252c.3).

In particular one may start on U0=V, E0 empty, include every actual guard overlap and repeated label in the conflict payment, and avoid paying in advance for an entire N(a) or N(b) whose old mass is much larger than an ancient donor rank. A strict violation of (252c.3) with E0 empty proves the contrapositive using a real induced trim of the original owner. Starting on the full owner is admissible only because every collision of candidate donors with the actual retained compatible packet is charged; it does not mean guards are silently assumed negative or their vertices absent. This is a rank comparison, not a physical signed embedding.

The ceiling (252b.1) for the total positive gain of one-replacement layers still applies, but (252c.3) can have a much smaller actual bill than the compulsory whole-guard charge. It even allows comparison at arbitrarily small absolute gain IF concentrated conflict price loss can be trimmed more cheaply still. No assertion that this happens on the fixed R110 history: a diffuse congestion tail or omitted required foreign signs may prevent strictness. Need force enough collective genuine gain and low total trimmed loss from full optimizer/fixed H. Narrow-role width, pinned strict overlap, paid cyclic return and EH remain OPEN.