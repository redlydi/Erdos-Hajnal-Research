# R100 CP02 — direct alternate age-synchronized optimizer, and true single-guard packet erasure

**PARTIAL. NOT a transfer from R35 LOG.** The new objective below is a direct alternative construction assuming failure of EH. It automatically synchronizes all relative atom ages while retaining the two old ranks, original conditional row recurrence, and conditional-prior partition inequality. It does NOT control the absolute age scale or prove existence of arbitrary mixed profiles. Sections 1–3 are independently audited; §4 specifies the exact separate original-R35 packet argument and its improvement in the new model.

Inputs: R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16; R100 CP01 e152bb44dc8f8e4d657ea5ec29b93d4d4e5137bb; Dot3 R241 8e71761d98bb4603526bc93d43f03a7743644ee5; Dot1 R117 CP02 87dedf6349ba29a1bf10f8ed1890776bcd06666f; Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a. No change of the original optimizer is silently made.

## 1. New age-synchronized objective and its complete normalization

Suppose a fixed proper hereditary class fails EH, stabilized before selecting an owner in exactly the class-level sense of R35 §4. Write H for Shannon entropy, Hinf(m)=ln(1/max m_x), and s,xi>0 with s,xi,s/xi->0. Put kappa=sqrt(s xi). On any actual finite graph define
  L*(T,rho;u,v)=(s+kappa)Hinf(rho)-kappa H(rho)+E_rho ln(uv)-xi ln y_T(rho),
where u,v feasible original stable/clique weights, and y is precisely original R35 radius, including maximum atom. This objective differs from R35 LOG. Uniform priors give entropy term exactly s ln |T|; failure of EH gives a finite actual positive witness by selecting constant feasible prices 1/alpha,1/omega. Choose minimum number of vertices admitting positive value, then maximize over the actual probability and feasible prices on that graph. Compactness/upper semicontinuity as R23; zero-prior labels could be removed without increasing radius or changing entropy/price term, so m>0. All proper actual induced supports have L*<=0 for every prior and feasible prices. Fixed-prior weight optima give exactly the old matched saturated laws, since entropy terms depend only on m. Write eta=L*(V,m)>0, p=1/y, M=max m, K=e^{-xi}p^{-xi}, working sparse red as in R35.

At fixed weights the nonsmooth interior first-order condition is finite minimax of the active max-atom rows in Hinf and radius rows in y (fix either minimizing sparse sign). The directional minimum of the affine gradients over pairs of active rows is <=0 in every tangent direction, so a convex combination is constant on the tangent space. Marginals of the combination are phi,theta supported on active atom and radius rows respectively, with E_m phi=M and E_m theta=1/p. Exact Euler:
 ln(u_xv_x)=eta+(s+kappa)ln M-kappa ln m_x-xi ln p-s-kappa-xi
             +(s+kappa)phi_x/M+xi p theta_x.               (100.4)
In particular uv>=e^{eta-s-kappa} K M^s (M/m_x)^kappa>=e^{eta-s-kappa}K m_x^s.
The sparse matched-law replacement gives u_x<=m(N[x])<=1/p+M.

For proper T of mass b, let M_T=max_{x in T} m_x, c=alpha_u(T)omega_v(T). Condition the actual old m and normalize OLD prices by their ranks on T. Direct substitution of (100.4) cancels the Shannon term exactly and gives
 L*(T,m_T;u/alpha,v/omega)-eta
 =s ln b+(s+kappa)ln(M/M_T)
  -(s+kappa)-xi+(s+kappa)E_{m_T}phi/M+xi p E_{m_T}theta
  +xi ln(y/y_T)-ln c.
Consequently
 c>=e^{-s-kappa-xi} b^s (p y_T)^(-xi)>=e^{-s-kappa}K b^s,
 y_T>=exp(-1-(s+kappa)/xi) p^-1 b^{s/xi}.             (100.5)
This retains BOTH actual open-row recurrence on sufficiently broad sets once the atom term is negligible. Crude M=O(s+kappa+xi): for largest atom x at least one of its two strict sign sets has mass >=(1-M)/2; append x in the corresponding stable or clique witness, so its rank product<=1-M. Use (100.5) and y_T<=y/b to obtain (1-M)^{1-t}>=exp(-s-kappa-xi) 2^{-t}.

Weighted Roedl on the actual prime-forbidden clone graph as in R23 yields an actual fractional stock nu<=m of mass b>=c(eps)>0 with conditioned radius y_rho<=O(eps+M/b) on its actual support, rho=nu/b. This does not claim rounding the fractional stock. At old prices, exact substitution in L* gives
 L*(supp rho,rho;u,v)-eta
 >=(s+kappa)ln(M/max rho)+kappa D(rho||m)-(s+kappa)-xi+xi ln(y/y_rho)
 >=(s+kappa)ln b-(s+kappa)-xi+xi ln(y/y_rho).
Apply the full or proper maximum. Since (s+kappa)/xi->0, first let parameters go small at fixed eps and then eps->0, obtaining p->infty. From u<=2/p and (100.4), M<=p^{-(1-o(1))/s} as before.

**Pointwise relative age synchronization:** using uv<=2/p and lower (100.4),
 kappa ln(M/m_x)<=s ln(1/M)-(1-xi)ln p+O(1)-eta.
Late owners therefore satisfy for EVERY actual x
       M^{1+s/kappa}<=m_x<=M.                        (100.6)
Unlike R35, arbitrarily disparate log ages cannot occur, and no AP-tail pruning is needed. This is a genuine constructive normalization theorem under the hypothesis of failure, NOT a proof of EH. The absolute ln(1/M) may still be arbitrarily huge relative to ln p/s^2.

## 2. Exact arbitrary prior and conditional partition price comparisons

For T, any rho on it, let M_rho=max rho, and use actual old log price functions A_T(f)=max stable sum u_x e^{f_x}, C_T(g) similarly clique. With new model (100.4) the exact comparison is
 E_rho(f+g)-ln A_T(f)-ln C_T(g)
 <= -eta+(s+kappa)ln(M_rho/M)-kappa D(rho||m)+(s+kappa)+xi
    +xi ln(p y_T(rho))-(s+kappa)E_rho phi/M-xi p E_rho theta.       (100.7)
For T=V omit -eta. This follows by cancellation of -kappa H(rho)-kappa E_rho ln m=kappa D(rho||m) in score. Local price optimizations remain actual and the fixed-prior KL/Minkowski price dual of R35 Thm 1 is independent of the prior objective, so is retained with this explicitly new budget. For a partition into proper T_i with masses b_i, take rho=m_Ti and sum maximum price gains G_i with weights b_i. Both active terms cancel; y_Ti<=1/(p b_i). Thus
 sum b_i G_i + eta <= t H((b_i))+(s+kappa)sum b_i ln(M_Ti/M) <= t H((b_i)).
(100.8)
This recovers the conditional partition budget needed by R99 CP04. It does not import arbitrary-prior R35 bounds unchanged (the max-atom term is different), or the Shannon exact modular chain: Hinf of a substitution is a minimum over module log ages, not the weighted conditional Shannon sum. Prime contraction or Grok Hessian must be separately adapted. The class-level stabilized smaller-type omission certificate, proved before the optimizer, does not depend on these new entropy terms.

## 3. R241 common measured scale is AUTOMATIC for supplied full AP histories in this model

Let z=M^s<=p^{-(1-o(1))}; assume any supplied actual full signed tuple/history law of mass >=p^-D with full cap p^C prod m_i^{1-As}, fixed length and exponents; normalize it (cost p^D). By (100.6), m_i^{-As}<=z^{-2A}. Absorb p powers as fixed powers of z. Therefore full law is <=z^-B times the actual ORDINARY product m, at a uniform z-scale, even if conditionally specified histories are extremely rare. Discard histories whose actual marginal falls below p^-E prod original guard atoms (mass <=p^-E). On each remaining history conditional root law <=z^-B' prod root m, for a fixed B'. Hence every actual role domain carrying its conditional law has m-width >=z^{B'}. Put lambda_i=m_{bank i}. Conditional density relative to product lambda is still <=z^-B'. For the R241 weighted omission certificate d_x=(u_xv_x)^b0 with fixed b0, (100.4) gives d_x>=z^{B_d} for a fixed B_d. Moreover
 max lambda_i(x)/d_x <= M z^{-B'-B_d}=z^{1/s-B'-B_d}.
This meets ANY fixed finite R241 measured test L late, uniformly across all retained histories, with no min-atom or additional relative age assumption. Thus the R241 actual correlated donor extraction and all-color conditional named-marginal rectification apply to all such already supplied histories in the new model. Its proof uses only the genuine weighted omission certificate, point prices, and measured relative scale, not original Shannon prior optimality. This is not a theorem creating a missing joint profile.
If the resulting pointwise rectangle impurity is z^e and an inverse old-price cap is needed, w_x>=e^{-s-kappa}K z implies at most z^{-O(1)} inflation, so a sufficiently high fixed e genuinely pays that amplification (e.g. the inverse-q impurity from Dot1 R117 CP02). HOWEVER preparing that rectangle at z precision may cost a donor width z^{O(1)}; rank income >=K z^{O(s)} can be much smaller than every inverse polynomial of p, and original foreign error O(k^2/p) does not allow simply taking k=z^-c. The absolute-scale barrier remains; no assertion that R117 closes.

## 4. Separate ORIGINAL LOG saturated-packet erasure, then improved all-face control in new model

This argument itself only needs the original matched saturated packets and point floor; valid in both models with their stated constants. Write w=u or v, compatible sign blue or red respectively, Kpkt an actual saturated stable/clique packet, w(Kpkt)=1, and w_q Pr(q in Kpkt)=m_q.
For any actual finite guard set A, if every saturated packet through any q in B meets A, then
 m(B)=E w(Kpkt intersect B)<=rank_w(B) Pr(Kpkt intersects A)
     <=rank_w(B) sum_{a in A}m_a/w_a.                 (100.9)
If every packet meeting B and avoiding A can append some guard after deleting a part of weight <w_a, no such saturated packet exists. The inequality is collective, not separate local gains. It also has an exact feasible infinitesimal proof: lower each guard price by delta, boost B prices by factor 1+delta/rank_w(B); packets meeting A lose >=delta, nonsaturated packets disjoint A have positive finite slack. Derivative of unchanged-prior old log optimum gives (100.9).

For a true AP-capped joint law Gamma(q,h) on an injective temporary role q and retained guard labels h, require actual pair AP caps and m_q>=m_g^J for EACH guard g to be avoided in Kpkt, fixed J>=1 (if incompatible q-g, hit is already impossible). Sample one OLD saturated packet conditioned on containing q. Total guard hit mass for g is <=
 p^C sum_g m_g^{1-(1+J)As} sum_q w_q Pr(q,g in Kpkt)
 =p^C sum_g m_g^{2-(1+J)As}/w_g
 <=p^C K^-1 M^{1-[(1+J)A+1]s}.
Here sum_q w_q Pr(q,g)=Pr(g) exactly. Finite union gives superpoly-small failed mass, and this calculation uses actual pair caps not unsupported conditional independence.

Fix a retained guard a compatible with q. On a packet avoiding all guards, residual Kpkt\N_compatible(a) has w-rank>=w_a: its complement can append a. Choose actual y there with probability proportional to w_y. It is distinct from q (q compatible with a), avoids all guard labels, is compatible with q and OPPOSITE sign to a. Discard q, retain h and y. For original full cap and age absorption with any retained guard b satisfying m_q>=m_b^J, the real new full law obeys
 Gamma'(h,y)<=p^C K^-1 m_y * prod_{g in h}m_g^{1-As} * m_b^{-JAs} * m_a^{-s}.
Proof: bound the conditional packet factor by w_q Pr(q,y in Kpkt)/m_q and the selected y factor by w_y/w_a. Then sum q by sum_q w_q Pr(q,y)=m_y/w_y. This genuinely preserves the previous whole retained history on the surviving mass, flips a single prescribed bit to a, and creates an ordinary FACTOR in y. In original LOG the new faces omitting a,b need not have AP caps (no integration of arbitrary AP products).

In the NEW model (100.6) all age comparisons hold with J=2 and every price >=e^{-s-kappa}K z; for every new face (y,h_J), use the original (q,h_J) face cap, bound m_q^{-As}<=z^{-2A} and 1/w_a<=poly(p) z^-1 **before** summing q, and apply the same saturated identity. All omitted guards have been integrated under the actual original face, not an AP product. Since m_y<=M, z^-B<=m_y^{-Bs}, this gives uniform fixed-exponent AP caps on *every* new nonempty face, including y alone. Old h faces inherited. This is a true arbitrary-age controlled one-guard noncoherent role REPLACEMENT in the modified model, complementary to CP01 coherent extensions. It cannot retain q with a full AP cap (Palm pair correlation remains), nor prescribe signs from y to other retained guards, unless additional literal packet membership proved. No joint arbitrary physical cycle from single-guard flips.

## Audit and first gap

Independent audit PASS for (100.4)–(100.8), proper support/compactness, Roedl sparsity without changing the prior objective, and R241 measured tests. Independent packet erasure audit PASS in original LOG with per-guard age condition and stated face limitation; coordinator checked the globally comparable new-model face conversion. The original-SHANNON parameter drift is intrinsically not a contradiction: even deleting one low-activity label a, proper score at s is >=eta-O(t m_a), but adding a fixed a0 s^2 to s gives positive score from H(m_T)>=ln((1-m_a)/M), so new coefficient positivity is automatic and cannot be interpreted as original improvement. New normalization removes relative age mismatch but NOT global absolute age or simultaneous required profiles. Exact remaining target: retain all original guard bits while producing a noncoherent joint extension, or turn its absence into rank-domination/true quotient contraction with a single shared original budget. GENERAL EH OPEN.