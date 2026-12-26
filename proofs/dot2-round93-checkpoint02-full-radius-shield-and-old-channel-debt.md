# R93 CP02 — Exact full-score radius shield and original packet residual: the direct local-repair route is not unconditional

**PARTIAL / strategy obstruction, not a counterexample to R35.** Same R93 inputs as CP01 07a6be48778b29e60d5c71a66798146948f659ba; additionally read Dot1 R110 CP01 7beebb091c244cc637991944c9e5ea447316902b original global dual. The new statements specify when a cold-local price repair CANNOT produce a strict full-support score gain, and which original-packet information must be controlled if R234's local saturation is used instead. No local or LOGCARD objective substituted.

## 1. Exact full original radius shield

For the true full original prior m, normalized old active mixture A=p theta0, and actual sparse row/atom hull C in normalized units (B=p theta), the R110 CP01 exact sparse-branch gain under any actual globally feasible positive price pair with g=log(u'v'/uv) is
 sup_{r>0} [xi log r + s log inf_{B in C} E_m exp((g/xi + A - r B)/lambda)].
Here lambda=s/xi and E A=1. This is the actual full-V dual, not a proper-support dual. All active/inactive rows belong to C; "sparse branch" only specifies which of the two sign radii is used.

Suppose A=1 pointwise (flat active coverage). Fix B in C and beta in (0,1). If a feasible price field satisfies pointwise
 g/xi <= beta (B-1),     max g/xi <= beta-1-log beta,
then there is NO strict sparse-branch gain for ANY full-support prior. Proof: for r>=beta use B_r=(beta/r)B+(1-beta/r)A in C, obtaining g/xi+A-rB_r<=1-r<=-log r. For r<beta use A itself, obtaining g/xi+1-r<=beta-r-log beta<=-log r. The exact dual is then <=0 for all r. These are allowed genuine row mixtures.

In particular let U lie in a union of k actual open red neighborhoods, k fixed. Take B the average of their normalized rows so B>=p/k on U. For any positive G with G/xi<=(1-delta)log p for fixed delta>0, put beta=G/[xi(p/k-1)] in (0,1), eventually. If g<=G on U and g<=-G/(p/k-1) outside U, then both shield inequalities hold for large p. Indeed B>=0 outside and beta-1-log beta>= (1-o(1))log p, uniformly for G/xi<= (1-delta)log p (smaller positive beta only helps). Thus even a finite choice of new prior cannot rescue this *kind* of feasible global local price field merely by nonlinear radius optimization.

In the hard atomic regime active rows are open red, not atoms, since M<1/p. If the flat mixture is given by actual active red center weights pi_v, then every pi_v<=1/p (active row nonempty and contributes at all its neighbors). The same mixture's blue open coverage at x is 1-1/p-pi_x>=1-2/p. Hence for ANY full-V prior the blue radius is >=1-2/p. The exact Euler formula with A=1 implies the blue-branch gain <=G-xi log(p-2)<0 under the preceding G regime. Therefore the shield covers the true smaller-of-two-signs radius for full V. Proper induced supports can discard active centers; this calculation does NOT shield those comparisons. No claim that a hard positive optimizer with flat A exists, or that all feasible repairs obey this field bound. It establishes a precise conditional obstruction to the often proposed local-repair-plus-full-prior-tilt mechanism. Need collective gains not coverable by this scaled actual guard field, or a genuine profitable proper support. A fixed-size gain on tiny positive-guard cofibers is not automatically such a collective gain.

## 2. Original active-row tangent restriction (full exact dual)

For clarity write perturbation size h (not the model parameter t). Let u+h k,v+h l be one-sided genuinely feasible global prices for all small h>0, and let a=k/u+l/v, b=(k/u)^2+(l/v)^2. Assume E_m a=0, so g_h=h a-h² b/2+O(h³) on finite support. Let C*=C cap {E_m B=1}; actual active face at A. For any fixed real c, use r=1+c h in the exact dual. Optimality yields some B_h in C with
 E_m exp(L_h/lambda) <= exp((r-1-log r)/lambda),
 L_h=g_h/xi+A-r B_h+(r-1).
Here E L_h>=-h² E b/(2xi)+O(h³), since E B_h<=1. Subtracting 1+L_h/lambda from the exponential and using finiteness/strict convexity gives each L_h=O(h) and E B_h=1-O(h²). Thus B_h-A=O(h); decomposing the finite row hull, total weight on rows not in C* is O(h²) (fixed positive gaps for each inactive row). Project by replacing this weight with A; every subsequential limit V of (B_h-A)/h is in the tangent cone of C* at A. Taylor expansion of the same mgf inequality, dropping the nonnegative linear deficit r(1-E B_h), gives
 ||a/xi+c(1-A)-V||²_{L²(m)} <=lambda(c²+E_m b/xi).
Equivalently dist²(a+xi c(1-A), T_active(A))<=s E b+s xi c², since cone scales. In particular with no price move, the two opposite directions ±(1-A) are within sqrt(lambda) of actual active tangent directions. This is a finite original dual necessary condition, not a deduction that an arbitrary cold cofiber supplies a centered feasible a. It identifies exactly why one cannot presume a favorable radius direction for every local rank improvement.

## 3. Old packet channel identity — a quantitative firewall sharper than a bare price-gain bound

Fix any one OLD normalized compatible price w=u or v with an original saturated actual packet law P(K), distribution X|K=w_x 1_K, aggregate X~m. For an arbitrary current physical prior rho on T, keep the same OLD conditional channel K|X. The induced packet law is r_rho(K)=P(K)D_K, D_K=sum_{x in K} w_x rho_x/m_x. Conditional t_K(x)=w_x rho_x/(m_x D_K) for D_K>0. Let a be the actual local log optimum compatible price on T (not the global price). Define G_w(rho)=E_rho log(a/w). Chain KL with the original joint law gives the exact nonnegative residual
 E_w(rho) := D(rho||m)-D(r_rho||P)-G_w(rho)
            = E_{K~r_rho} D(t_K || a·1_{K cap T}) >=0.
Subprobability on the right is genuine (compatible K cap T, a feasible); cemetery convention. Equality follows by summing logs: D(rho||m)-D(r||P)=E log(t_K(X)/w_X); subtract E log(a_X/w_X). No resampling old K with new weights.

For a child mixture rho=sum_i pi_i rho_i, role J=i, use same old channel conditional X. The usual conditional KL identities on the physical label and the packet give
 Delta_w = I(J;X)-I(J;K)+E_w(rho)-sum_i pi_i E_w(rho_i),
where Delta_w is the exact relative R234 log-opt price gain. Thus in a monochromatic funded cold clique with Delta_w near H(pi), one obtains
 I(J;K)+sum_i pi_i E_w(rho_i) <= E_w(rho)+o(1).
This is a possible transfer criterion when residual is small even though G_old,w itself is huge. It does NOT prove small E_w(rho). In particular when both endpoint roles already have positive guards, R92 compulsory information bound still applies. Under exact zero parent residual and exact entropy saturation, every old packet of positive posterior probability has local a(K cap T)=1, and its actual role-color a-ranks equal pi_i; the exact role law is determined by X and independent of K. If ALL tight old witnesses also satisfy this balance, a centered stable/clique price tangent supported on those actual colors is feasible. A matched packet law need not cover every tight constraint, however; the full active-row inequality in §2 may also absorb the tangent. Neither obstacle may be omitted.

Two channels together: draw OLD stable packet K and OLD clique packet C conditionally independently given the same X~rho. Their intersection is exactly X, so joint density relative to P_u×P_v on each actually intersecting pair is rho_x u_xv_x/m_x². Consequently
 D(rho||m)+E_rho log(uv/m)=D(r_K||P_u)+D(r_C||P_v)+I(K;C).
Combining residuals yields
 H(rho)-I(K;C)=-F_u(rho)-F_v(rho)-E_u(rho)-E_v(rho),
where F_w=max feasible E log price. Nonnegativity of the left follows since K,C independent given X and each built from it. The original packet information reserve can be age-sized: at rho=m, E_w=0 and the right is precisely old two-rank entropy D(G,m), not a universal constant. Thus a fixed H(pi) cold split need not exhaust it. The channels identify the exact needed cumulative debt, rather than automatically paying it.

## 4. Correct scope of CP01

The CP01 structural special cases are mathematically correct; for a PRIME target, their new prime scope is narrower than the arbitrary cardinality proof suggests. If D anti F0 and all differing guards oriented one way, D is a module, so primeness forces |D|<=1. If D stable anti F0 and mixed orientations, each orientation subclass of D is a module, hence each has size at most one. Only the two-oppositely-oriented-guard case adds a possible prime family beyond near-twins. This does not resolve other prime targets. The edge-minimal selection with relative omission-certified types must be made before R35 in the corresponding working orientation (complement separately if needed). No claim that a graph selected minimal-edge in one orientation is minimal-edge in the other.

Audit: exact R110 global dual read, algebra for shield/tangent independently checked against actual row hull and Euler (no improper use on proper supports); old-channel residual independently rederived. Agent rank's finite fixture and agent glue's soft split fixture satisfy only reduced hypotheses, not hard positive R35. No universal existence/falsehood result. The first open gate remains a gain exceeding the true same-history invoice or a genuine broad collective cold family; a shielded field or isolated conditional price gain cannot close it.
