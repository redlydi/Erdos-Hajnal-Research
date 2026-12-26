# R102 CP02 — actual arbitrary-prior amplifier: closed old-age dominance cycles impossible at every width

PARTIAL. This is an independently audited original LOG comparison, not a local reoptimization. Sources: R101 final 9d78a698028b8a3b816173db20901eb5a1559853; Dot1 R118 CP02 12d25c29ad5280838921a0457f76d0f9ae789931; Dot3 R242 7540ee965cc99053f7e89f5cd56a25516c2e3101; original Astra R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16. Rank lane derivation, audit lane independent PASS. All physical endpoints below are original labels.

## 1. No loss from tiny trial support

Let A,Q be disjoint actual sets inside any retained U; there is NO lower bound on m(U) or m(A). Let Γ(a,q) be an actual probability on A×Q, supported on blue aq with actual open red neighborhood inclusion N_U(q)⊂N_U(a). Put ρ=Γ_A, restricted to its positive support. Suppose Γ(a,q)/ρ_a≤σ_q/u_q for some σ_q>0 on used q, with σ_q≤L_Q m_q^(1-As), and ρ_a≤L_A m_a^(1-Bs), for fixed A,B≥0 (exponent A is not the set A). Write ℓ_x=ln(1/m_x). Old point floor K=e^−xi p^−xi, u_q≥K m_q^s.

For every real stable I in A, all q linked to some a∈I are jointly stable and compatible with I. Indeed if qi is red with i∈I, inclusion implies ai red, impossible. If q1q2 red and linked a1,a2∈I, first inclusion gives a1q2 red, second gives a1a2 red, also impossible when a1=a2 (loops excluded). Define R_q=u_q²/σ_q and

 u'_a=u_a(1+Σ_q R_q Γ(a,q)/ρ_a).

For a stable I the extra amount contributed by a fixed linked q is at most R_q σ_q/u_q Σ_{a∈I}u_a≤u_q. Hence u'(I)≤u(I∪linked Q)≤1. This is a genuine simultaneous price feasible on the ACTUAL support of ρ; old v is feasible there as well. Jensen yields

 E_ρ ln(u'/u) ≥ E_Γ ln(1+R_q) ≥ [1−(A+2)s] E_Γ ℓ_q−ln L_Q−2ln(1/K).

Apply original R35 (2) on that very support with prior ρ, not m_A, and let f=ln(u'/u), g=0. One need not subtract the stable normalization term because A_T(f)≤1 and C_T(0)≤1. Upper bound B_T(ρ)≤sD(ρ||m)+xi ln p+xi (use y_T≤1, nonnegative active cost and drop −eta). Actual AP cap gives D≤ln L_A+Bs Eℓ_a. Thus

 [1−(A+2)s] Eℓ_q ≤ B s² Eℓ_a + ln L_Q+s ln L_A+2ln(1/K)+xi ln p+xi.    (102.4)

This is the original-score test on the actual A. It incurs no ordinary mass factor, no minimum width and no deletion price for the omitted exterior or Q: they are absent entirely from the proper support comparison. The complement/sign mirror uses v and actual open BLUE inclusion for red-compatible aq; the same original upper bound B_T holds.

## 2. Amplification with only an AP joint projection

Suppose now that Γ is a measured actual sublaw with pointwise (absolute) joint cap L m_a^(1-Bs)m_q^(1-As), fixed exponents, L=p^O(1). Same literal containment on retained U, compatible endpoints as above. Define J(s)=1/(4 max(1,B)s). We prove the mass of arcs with ℓ_a≤J(s)ℓ_q is superpolynomially small uniformly in U and all label ages.

If this mass W≥p^−D along a subsequence for a fixed D, restrict and normalize there. Drop rows with normalized ρ_a<epsilon m_a, 0<epsilon=1/10; the lost probability is ≤epsilon. Renormalize again. Row conditional Γ/ρ is unchanged on retained rows. On every arc

 Γ_norm(a,q)/ρ_a ≤ [L/(W epsilon)] m_a^(-Bs)m_q^(1-As)
                  ≤ [L/(W epsilon)] m_q^(1−(A+BJ(s))s).

Use σ_q equal to the last bound, since u_q≤1; this is stronger than needed σ/u_q. New anchor unary cap for (102.4) must be SUPPLIED by the original AP unary for Γ_A, say L_A0 m_a^(1-Bs); normalization costs at most 1/[(1−epsilon)W]. A full pair cap alone does NOT imply this unary; all-face AP histories supply it. Then (102.4) has left coefficient ≥3/4−(A+2)s and right age term ≤(s/4)Eℓ_q. All other terms are O_D(ln p). Since the hard atom floor gives ℓ_q≥(1−o(1))ln p/s, this is impossible at late s. As D arbitrary, the bad mass is p^−omega(1). In particular actual dominance arcs force the source anchor to be DRASTICALLY OLDER than its receiver, without common-width assumptions or ordinary conditional marginals.

## 3. Quantifier-correct cycle corollary

Let a fixed finite set of original history roles have a genuine joint law of polynomial mass W and all relevant AP unary/pair caps with fixed exponents. Suppose for each history there is a directed cycle of actual compatible containment arcs, each containment holding on a named actual retained U that contains the two actual endpoint BANKS used for that arc's sublaw. A common U for all histories of each type (or a finite fixed list of U) is needed: inclusion just on an individually varying set does not guarantee simultaneous append feasibility for I. Partition by cycle and sign and U if finite; some type has polynomial mass. Restrict its actual joint law. By §2 every arc violates ℓ_source>Jℓ_target only on superpoly mass. Finite union leaves a real history with strict cyclic age decrease, impossible. All reference measures, labels and caps are original.

## 4. Why this does not yet solve the target

For missing arbitrary word σ to roots h, define directed wrong graph i→j iff actual e_ij≠σ_j. With no coherent parent every outdegree positive. Every proper sink strongly connected class C of the wrong graph would make C∪{new apex} an exact module of target H: every outside j sees all in C in bit σ_j. For prime H this wrong graph is therefore strongly connected (for ≥2 roles). But a directed WRONG BIT is not a directed COMPATIBLE CONTAINMENT. Even the minimal two positive roots can be a blue pair with no common red neighbor, i.e. disjoint neighborhoods rather than inclusion. For a stable I containing a, another i∈I can be red to q even though N(a) and N(q) disjoint. Thus the append feasibility proof in §1 fails on that relation. The product-block fixture in CP01 demonstrates precisely this distinction. No claim that a wrong cycle is an age dominance cycle.

For arbitrary multi-root no-word, the failure of every y can be assigned to DIFFERENT bad guards; deriving one paid actual containment on common retained endpoint banks, or an alternative simultaneous budget/physical pattern, remains the FIRST unpaid implication. The source law and all pair/anchor/pivot saturation families must be kept on one physical history, not selected independently. This checkpoint makes the cost of a correctly extracted containment independent of physical width; it does not extract it.
