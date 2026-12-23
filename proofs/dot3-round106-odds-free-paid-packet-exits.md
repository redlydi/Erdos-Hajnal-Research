# Round 106 — Odds-free original-price packet exits on the designated weak cut

**PARTIAL / Narrow-role width OPEN.** R105 constructed paid packet replay but required a small OLD odds discord to turn its mask contrast into packet exits. This round removes that gate entirely. Use a transport reversible in OLD HOMOGENEOUS PRICE rather than old probability. Center its random mask in the original probability on the full owner. The cost of this global centering is paid by the R105 law's missing mass and actual old rank deficit, not by conditional odds comparability or the entropy of an exterior. This yields an actual, quantitatively paid distinguishing triple on the GIVEN true weak cut for arbitrary odds. It does NOT turn weak arc capacity into full native product capacity.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 57d8e64393a180945bc18ffbf44bd1ce78cd5336, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R105. Read the actual R105 proof. No new agents or Lean run.

## 1. Old-price reversible walk from the same weak physical cut

Use the full original R105 optimizer with original m,u,v,p,s,xi, t=s+xi<=1, original stationery log(uv)=s log m+eta-xi log p+xi(R-1), eta>0 and pi=mR. Fix one old rank type w; old weights are strictly positive. Let X,Y be the prescribed disjoint actual banks, B=X union Y, c=m(B)>0, and a=max_{B} m_z<=1/2. Suppose a genuine nonnegative weak law L(x,z) is supported on actual distinct legal sign-e pairs of X,Y, with g=|L|>0, each unary <=D0 m for D0>=1. Extend it symmetrically to the two orientations of the cut as Lsym (total directed mass 2g). Nothing assumed about its pair density relative to the product. Define odds o_x=w_x/m_x. For x,z in opposite banks let
    P_xz=Lsym(x,z)/(D0 m_x) * min(1,o_z/o_x).
Other distinct entries are zero; fill each missing row mass on the physical diagonal. Outside B use identity rows (only for auxiliary tests). All entries nonnegative by weak unary caps. For x!=z,
    w_x P_xz=Lsym(x,z) min(o_x,o_z)/D0=w_z P_zx.               (106.1)
Thus P is globally reversible in the OLD rank-price weight, which need not be a probability. It need not be reversible in m. Nevertheless, for each x in B and z in B,
    sum_{z!=x} P_xz<=1,
    sum_{x!=z} m_x P_xz<=m_z.
Writing d_x=1-P_xx and d=sum_B m_x d_x, one obtains
    d>=g/D0.                                                  (106.2)
Indeed on each original pair at least one of the two ratios min(1,o_z/o_x), min(1,o_x/o_z) equals one. This is why neither comparable atom ages nor comparable old odds are needed. Loops are not legal arcs, and will not appear in the packet-exit law.

Let A=I-P, zero off B-by-B. Draw independent fair signs eps_x on B. Put b_z=sum_{x in V}m_x A_xz (z in B) and b(eps)=sum_B b_z eps_z. Define the actual test on ALL original vertices
    h_x=((A eps)_x-b(eps))/4,
where A eps is zero on V minus B. Then E_m h=0 identically, |h|<=1, |b(eps)|<=2, and E_eps h=0. In particular centering is global in the old m, NOT in each new conditional bank measure.

Write Vh=E_eps E_m h^2. Exact formula and useful lower bound:
    Vh=(1/16)sum_{z in B} Var_{x~m}(A_xz)
       >= (1/16)sum_{z in B}m_z(1-m_z)d_z^2
       >= d^2/(32c)
       >= g^2/(32 D0^2 c).                                    (106.3)
For the first inequality compare the value A_zz=d_z>=0 to the conditional average on x!=z, which is <=0 (all offdiagonal entries nonpositive); variance of the two groups alone gives m_z(1-m_z)d_z^2. Use a<=1/2 and Cauchy. No m-reversibility, spectral gap, or upper bound on the number of row types is required.

## 2. Actual radius tails despite the old-price change of reversible measure

For any genuine original atom/open binary row l with E_m l<=y=1/p, let K_z=sum_{x in B}m_x(l_x-E_m l) A_xz. Then
    E_m(lh)=sum_B eps_z K_z/4.
Each |K_z|<=sum_x m_x |A_xz|<=2m_z by the two actual marginal bounds in section 1. Also
    sum_z |K_z| <= 2 sum_{x in B}m_x |l_x-E_m l|
                 <= 4 min(c,y).
The first inequality uses sum_z |A_xz|=2d_x<=2; the second uses sum_B m l<=min(c,y), c E_m l<=min(c,y). So sum_z K_z^2<=8 a min(c,y), and E_m(lh) has a subgaussian proxy <=a min(c,y)/2. For 0<q<=1/2, rho=m(1+qh), and delta>=0 the one-sided genuine row failure probability is at most
    beta=exp[-delta^2 y^2/(q^2 a min(c,y))].
Delete the real labels whose atom or chosen open row under rho exceeds (1+delta)y. The retained actual radius bound is the one in Theorem 105.1; E rho(E)<=3beta, E pi(E)<=2beta. Although h has a small constant component outside B, this concentration estimate charges the ACTUAL rows there too.

## 3. Paid mask law and exact global center payment

**Theorem 106.1 (odds-free same-cut exit).** In addition to section 1 assume
    0<s<=1/4096, 0<q<=1/2,
    delta=q^2 Vh/(1024 xi), beta<=q^2 Vh/65536.
Then there is one joint law of actual mask, real old w-homogeneous J and actual directed exit x in J intersect B, z in B minus J, on the given required sign cut, of mass at least
    q Vh/2 >= q g^2/(64 D0^2 c).
Every J has old weight >=1-q. Its directed pair projection obeys the actual bound
    Q_xz <= 3 m_x P_xz
          = (3/D0)Lsym(x,z) min(1,o_z/o_x),      x!=z.          (106.4)
Both endpoint marginals <=3m. In particular there is NO hypothesis on the odds-discord O(T) of R105.

Proof. Apply actual retained reoptimization and clip at old price exactly as in R105.1 on each random mask, then mix their laws by the mask probability times retained mass. Write Delta for the actual one-rank log gain on the retained true graph and r=1-rho(E). The expectation of the active original contribution vanishes, KL<=q^2 E_m h^2, so (105.1) yields E r Delta<=s q^2 Vh+q^2 Vh/1024+9beta<=q^2 Vh/256. The actual old incidence is <=2rho_z<=3m_z. Old rank deficit before discard <=3 E r Delta by R105.2. The target contrast averages >=q Vh-3beta, and Cauchy in (105.3) bounds the actual error by q Vh sqrt(12/256), since E sum_ret rho h^2<=3 Vh/2. Discard packets of old deficit greater than q; their mass <=3q Vh/256, their lost contrast <=this mass. Thus one actual sublaw Lambda satisfies
    |Lambda|>=1-3beta-3q Vh/256,
    E_Lambda(1-w(J))<=3q^2 Vh/256,
    E_Lambda sum_J w h>=q Vh/2,
    E_Lambda[w_z 1_{z in J}]<=3m_z.                            (106.5)
All constants follow directly from the hypotheses, with no union factor in vertex or context counts. In particular Lambda conditional on each auxiliary mask has mass <=1.

For true J write f_x=w_x 1_{x in J intersect B}. By OLD PRICE reversibility, internal term cancellation is exact:
    sum_x f_x (A eps)_x
     = sum_{x in J intersect B,z in B minus J} w_x P_xz (eps_x-eps_z).
Let E_J=sum of w_x P_xz on the displayed exits. Since |eps_x-eps_z|<=2, the contrast satisfies
    sum_J w h <= E_J/2 - b(eps) w(J)/4.                        (106.6)
This includes ALL packet labels outside B because the subtracted constant is global and the true old packet weight is w(J). Use E_eps b(eps)=0 under the original full mask law. If M(eps)=E_{Lambda|eps}w(J), then 0<=M<=1 by feasibility and per-mask subprobability, giving the EXACT bound
    |E_Lambda[b(eps) w(J)]|
     = |E_eps[b(eps)(M(eps)-1)]|
     <=2(1-|Lambda|+E_Lambda(1-w(J))).
No independence between mask, deletion, and packet is used here. Combining (106.5)-(106.6) yields
    E_Lambda E_J >= q Vh -3beta-3q Vh/256-3q^2 Vh/256
                    >=q Vh/2.                                 (106.7)
This is the promised cancellation by the actual mass and near-saturation invoice, rather than a small-odds-discord hypothesis.

Assign law Lambda(mask,J) w_x P_xz on the actual directed exit triples. The total mass is the LEFT side of (106.7), not multiplied by an independently chosen probability. Each x,z distinct. Forgetting mask,J and bounding only the old incidence by 3m_x proves (106.4). Sum over z using stochastic P for the source cap; sum over x using actual incoming offdiagonal m-flow<=m_z for receiver cap. Every arc is a true member of original Lsym, so both fixed banks unchanged. QED.

The quantitative tail condition is eventually compatible with ultrafine original grades a<=p^{-(1-o(1))/s} when q and g/D0 are bounded below by p^{-C}a^{Cs} for fixed C, since Vh>=g^2/(32D0^2 c) and c<=1. Indeed the exponent in beta with delta=q^2 Vh/(1024xi) is >=a^{-1/2} eventually under xi<=1 and y=p^-1; then beta<<q^2 Vh/65536. This is not a proof of such input lower bounds when they are not given.

## 4. Literal paid witnesses relative to each designated weak pair

Choose w compatible with required sign e (w=v for e=1, w=u for e=0). Assume potential receiving old weights >=2q. For every (J,x,z) in the preceding law, actual C_z={t in J:G(t,z)!=e} has old weight >=w_z-q>=w_z/2, by the true original homogeneous-budget comparison obtained by adding z and deleting C_z. It excludes x. Draw an actual t from C_z with probability w_t/w(C_z). All three vertices distinct, xz=xt=e, zt=1-e. Every original exit projection and its full history is retained. The pooled true tester cap is
    Q_t <= (6/w_min)m_t, with w_min=min receiving w_z>0,
by conditional tester probability <=2w_t/w_min, total exit mass per packet <=w(J)<=1, and old incidence in (106.5). More precisely the actual conditional t law at each (J,x,z) has density <=2w_t/w_z. The bound is in the OLD owner, not a rescaled optimizer. This removes R105's odds gate for its full same-cut distinguishing receipt, including arbitrary varying-age weak pairs; if q and w_min are not on a controlled scale one must pay those actual values.

The theorem can also be applied separately conditional on an old proper history whenever the actual weak pair law and original unary bound D0 for that history are verified. No claim is made that the conditional law is native after pinning a specific pair: doing so can make D0 enormous. The unaries above are not full triple projection caps.

## 5. Adversarial audit and exact residual barrier

Finite deterministic JS checks on physically labeled weak laws with old odds spanning six orders of magnitude: 600 weak flows; 22,822 old-price reversibility checks; 60,080 real binary row variance tests; 600 exhaustive sign-variance calculations; 30,040 signed packet-boundary inequalities; 600 center-payment tests. These verify algebra on finite fixtures, not existence of a normalized hard optimizer or a fixed-H extremal theorem. No Lean certificate.

The full original score is used only through R105.1's exact genuine induced retention comparison. We have not transferred optimality to the w-reversible walk or to arbitrary new prior. The weak pair law might have only a matching in support: the pair cap (106.4) explicitly inherits that weak distribution and does NOT imply a product-native cap. This limitation survives even if every packet has high old weight and every unary is paid. A two-shore size-N matching with uniform weak pair law has each pair mass 1/N vs product 1/N^2 (or bounded-price native cap of order 1/N^2); an inherited constant-factor cap cannot improve this. This simple arithmetic obstruction is NOT a counterexample to the full optimizer or EH.

The new conclusion is a real signed packet-exit and distinguishing receipt on the SPECIFIED legal weak cut, without old odds comparability or restricted exterior complexity. R101's missing common-exterior matching/affordability remains unproved; a tester outside the designated bank cannot automatically be used as a legal replay of a fixed role. First remaining implication: show that the paid distinguishing receipt, under fixed H and the full exact owner, gives a sufficiently large native pair or full-local-record sublaw on the SAME fixed physical roles, or a strict original-score violation. In particular a required-sign product cap is not inferred from weak matching or from the new auxiliary reversible mask. Narrow-role width OPEN; general EH OPEN.
