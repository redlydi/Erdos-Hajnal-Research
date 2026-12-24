# Round 120 — Balanced alternating bank masks and a paid physical row-separator dual

**PARTIAL / Narrow-role width OPEN.** R119's strong actual expansion alternative still permits high-complexity bipartite incidence. This round avoids grouping/degree assumptions completely: alternate two actual banks, maintaining total mass, and use an optimizing mean-zero exterior compensation. Full original score comparisons imply that substantial outside-rank occupancy forces a pair of diffuse, nearly active *physical* row laws whose difference separates precisely the two banks and is nearly constant on the exterior. A robust vertex-cover/minimax proof gives the same row-pair law with an original atom-power cap on every actual center, paying lost rank gains exactly once. This is a new dual alternative to the log-degree route, not a proof of native required-sign return.

Synced HEADs, other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 bdba88c4dbf7cf11aac6d824dd8dd4f44c682b6f, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R114.1 actual retained both-rank upgrades, R115/R116 physical row duality, R118 exact raw deletion ledger. No new agents or Lean.

## 1. Balanced physical bank alternation

Use exactly original full optimizer m,u,v,p,s,xi, eta>0, xi>0, stationarity R=p theta, pi=mR, E_mR=1, old radius y=1/p in the chosen sparse orientation. Write original atom/open rows ell_{z,j}, center z, actual binary row, slack a_{z,j}=y-E_m ell>=0. True full/proper score comparisons are those of R104.

Fix two actual nonempty disjoint banks B,Y, with c=m(B), d=m(Y), O=V minus(B union Y), lambda=c/(c+d) in (0,1). For b in B and any old rank w define a^w_b to be the maximum actual original w-homogeneous packet weight containing b and excluding ALL of Y; for z in Y define a^w_z similarly excluding ALL of B. Define the actual old log-occupancy demand
    g_z=m_z[-log a^u_z-log a^v_z]    on B union Y, zero on O,
    G=sum_z g_z.
This is meaningful even when the requested sign has no substantial outside gap; then G can be small. Every a^w_z is between w_z and 1, so g_z>=0 and g_z<=m_z[-log(u_z v_z)] on the banks. This measures both ranks together, without paying a separate fictitious owner.

Fix 0<L<=1, and any actual exterior function f with |f_z|<=L and sum_O m_z f_z=0 (if O empty it is identically zero). Define the signed physical mass displacement Delta_f by
    Delta_b=m_b/lambda     for b in B,
    Delta_z=-m_z/(1-lambda) for z in Y,
    Delta_j=m_j f_j       on O.
Its sum is zero, since c/lambda=d/(1-lambda)=c+d. Use two genuine original priors
    rho^+=m+(1-lambda) Delta_f,  with probability lambda,
    rho^-=m-lambda Delta_f,     with probability 1-lambda.
They have total mass exactly 1 and expectation m. Plus retains all B at mass m/lambda and deletes Y; minus retains all Y at mass m/(1-lambda) and deletes B. Exterior masses stay nonnegative because L<=1. Thus ALL required cross signs are absent from simultaneous selection, regardless of the actual cut expansion or cardinal degree. No independence of endpoint selections is needed.

For the average entropy relative to the old full m,
    E D(rho||m)<= C_ent:=
       c log(1/lambda)+d log(1/(1-lambda))
                          +lambda(1-lambda)L^2 m(O).       (120.1)
The bank part is exact. On an exterior label the relative displacement in each outcome is (1-lambda)f or -lambda f, with weighted mean zero, so (1+t)log(1+t)<=(1+t)t and averaging bounds its contribution by lambda(1-lambda)m f^2, including at a zero mass by continuity. Let C=s C_ent and Delta0=G-C. It is the measured positive regime Delta0>0 that is useful to the new dual. We do not assume it follows merely from weak legal pair supply.

## 2. Robust exact comparison after deleting physical row centers

Let F be ANY fixed actual deleted stock (possibly including bank labels), A=V minus F, and assume F not all V. Each outcome now retains the nonzero rho labels outside F, of raw mass r=1-rho(F). If r>0, apply R114.1's two actual feasible rank upgrades w'_z=w_z/R^w_{ret}(z) where R^w_{ret}(z) is the maximum true original packet weight on that actual retained support containing z. As one whole opposing bank is absent, their expected raw log gain G_ret satisfies
    E G_ret>=G-g(F).                                       (120.2)
Every bank label not in F has its full expected original mass in its bank's selected outcome; actual additional exterior deletion or intrinsic zeros can only lower R^w_{ret}(z) and increase the paid gain. Gains from both ranks are simultaneous on literal retained supports. No comparison on empty support is needed; for r=0 set gain and weighted score to zero.

Write U^+=max_{row center z outside F,j} E_{rho^+} ell_{z,j} and U^- similarly. These are upper bounds for the true UNNORMALIZED retained original orientation radius because the removed columns are nonnegative; even centers intrinsically zero may be included in this upper bound. U>0 whenever r>0 by atom rows of retained labels. Score on any nonempty retained support <=0 because at least one of the two original banks is absent. Substituting old stationarity times the actual retained raw mass gives
    G_ret+r eta <= s sum_ret rho log(rho/m)
        -xi sum_ret rho(R-1) -(s+xi)r log r +xi r log(p U).
This is the exact R118 ledger with actual upgraded prices and proper rebate. It also holds with the r log and gain terms zero when r=0.

Though the exterior tilt may have rho<m on some retained labels, F is identical across both outcomes; by Jensen and unbiasedness the EXPECTED sum over F of rho log(rho/m) is nonnegative. Hence the expected retained log-density sum is at most E D(rho||m). Unbiasedness also gives E[-sum_ret rho(R-1)]=pi(F)-m(F), and -r log r<=1-r. For the last term use
    r log(pU)<=r(pU-1)<=(pU-1)+(1-r).
The last inequality needs only pU>=0, and holds with the left interpreted as zero if r=0 (right side then pU>=0).
Consequently the exact shared deletion tariff for this test is
    b'_z=(s+xi)m_z+xi pi_z+g_z,
and with Lambda_F(f)=lambda(U^+-y)+(1-lambda)(U^--y),
    G+eta(1-m(F)) <= C + b'(F)+xi p Lambda_F(f).            (120.3)
All costs are original. The g(F) term pays precisely the lost rank demand of physically deleted bank labels. The additional xi m(F) is the explicit bound incurred by the radius prefactor r. No source/receiver or exterior role is silently moved.

## 3. Row separation dual, including a common paid law

For an ordered pair of true rows (ell_+,ell_-) define its value
    T(ell_+,ell_-;f)=lambda(1-lambda)
                         sum_z Delta_f(z)(ell_+(z)-ell_-(z))
                         -lambda a_+-(1-lambda)a_-.
Indeed this equals lambda(E_{rho^+}ell_+-y)
                       +(1-lambda)(E_{rho^-}ell_--y). Thus Lambda_F(f) is exactly the maximum T for row pairs with both physical centers outside F. Note that the original saturated row mixture is not being replaced in (120.3); this row-pair dual is a consequence of the actual score comparison.

Assume Delta0=G-C>0. Put t0=Delta0/4. For fixed f call an actual row pair high if T>=Delta0/(2xi p). Whenever b'(F)<t0, (120.3) implies there is a high pair with neither center in F, since xi p Lambda_F>=Delta0-b'(F)>3Delta0/4. Such an F cannot be all V, as b'(V)>=G>=Delta0.

**Lemma 120.1 (robust high-pair transport).** For every exterior f in the test cube there is an actual high-row-pair probability law with each of its two center marginals <=b'_z/t0.
Proof. On two copies of the original physical center set, make an arc between x and z when there exists a true high pair of rows with these centers. Grant each copy of center z unary capacity b'_z, and each eligible arc capacity t0. If maxflow<t0, a mincut of capacity<t0 cannot cut any eligible arc. It therefore supplies a two-copy vertex cover of the high-pair graph with total cost<t0. The union of the actual physical labels in that cover, charged just once, is a genuine F with b'(F)<t0; it covers all physical high pairs, contradiction to (120.3). Thus there is a flow of mass exactly t0 after thinning if necessary. Normalize and choose one true high row pair for each nonzero physical arc. This proves the claimed law. The two copy caps may charge a common actual center twice, but their TOTAL use is bounded by 2b'_z/t0, and the deletion proof charged its actual union only once. No two separate row optimizations are assumed to agree. QED.

**Theorem 120.2 (a common paid compensated-bank separator).** There is ONE actual row-pair probability law (with row marginals nu^+,nu^-) such that
    nu^+_z,nu^-_z<=4 b'_z/Delta0                            (120.4)
for every physical center z, and writing
    A_+(x)=E_{nu^+}ell(x), A_-(x)=E_{nu^-}ell(x),
    D(x)=A_+(x)-A_-(x), S_+=E_{nu^+}a, S_-=E_{nu^-}a,
one has
    lambda(1-lambda)[(c+d)(E_{m_B}D-E_{m_Y}D)
                          -L inf_{k real} sum_{z in O}m_z|D(z)-k|]
       -lambda S_+-(1-lambda)S_-
                      >= Delta0/(2xi p).                  (120.5)
Here m_B,m_Y are genuine original conditional probabilities, and all A fields represent actual original binary rows. If O empty the infimum is zero.
Proof. The set of true row-pair laws with caps (120.4) is a compact convex finite polytope. For every f, Lemma120.1 supplies a law in that SAME polytope whose expected T>=Delta0/(2xi p). The exterior cube with m mean zero is compact convex. Finite bilinear minimax gives one law satisfying that inequality against EVERY f. The bank part of sum Delta_f D is exactly (c+d)(E_{m_B}D-E_{m_Y}D), and minimizing the exterior term over mean-zero |f|<=L gives -L inf_k sum_O m|D-k| by the elementary weighted median argument (choose signs opposite the deviations from a weighted median, adjusting ties for the mean constraint). This proves (120.5). QED.

Thus the dual is a pair of actual near-active row laws whose signed difference distinguishes the PRECISE two banks and is nearly flat outside, with explicit quantitative costs. In particular with W=lambda(1-lambda)(c+d)=cd/(c+d),
    E_{m_B}D-E_{m_Y}D >=Delta0/(2xi p W)>0,
    lambda S_++(1-lambda)S_-<=2W,
    inf_k sum_O m|D-k|<=2(c+d)/L,
all by nonnegative slack and |D|<=1. If bank masses are tiny compared to y, the weighted row slacks are tiny relative to y; if L is chosen from the actual gain-vs-entropy budget, the exterior variation is explicitly controlled. No general fixed H assertion is made that this separator cannot exist.

## 4. Grade-free old atom-power center cap

The lost-demand price in b' has an important exact bound. Original stationarity
    log(uv)=s log m+eta-xi(log p+1)+xi R
and g_z<=m_z[-log(uv)] (also true outside B union Y, where g=0) imply
    b'_z<=m_z[s log(1/m_z)+s+xi(log p+2)-eta]
         <=m_z[s log(1/m_z)+s+xi(log p+2)].                 (120.6)
The old active field cancels pointwise in this upper bound; it is not replaced by a global p factor. For any fixed h>0, using s a exp(-h s a)<=1/(e h) at a=log(1/m_z),
    nu^+_z,nu^-_z <= (4/Delta0)
               [1/(e h)+s+xi(log p+2)] m_z^{1-hs}.         (120.7)
This is a genuine original atom-power cap uniform over incomparable ages for the row centers. It has the explicit remaining inverse measured gain Delta0, which cannot be dropped. Pairing these two row laws does NOT assert product caps on their joint center labels; only the two actual marginal bounds were proved by the physical high-pair transport.

## 5. Relation to the native-width gate and limitations

Both modes of the certified dual are on the same real carrier; if the banks cannot be fully masked with affordable entropy and original radius then they have the stated paid bank-separating signed row difference. Unlike R118/R119 no hypothesis on actual degree, expansion, representative-cell size, or receiver overlap is used. It offers a different direction in the high-expansion regime: use fixed H and the nearly constant foreign difference field to rule out the separating row law, or convert its physical centers into required-sign paid arcs.

The remaining step is real. A signed contrast of two row laws does NOT establish any particular required cross edge. It can be caused by internal bank incidences or foreign centers; even though their marginal prices are paid in (120.7), the selected sparse row sign may be opposite the prescribed sign and a center may be in neither bank. The dual also requires G>C, rather than following from mere marginal width of the bank laws. These are explicit missing implications. The original full narrow-role gate G(C) from R62 is unproved; no claim that the new alternative forces arbitrary induced embedding.

Finite deterministic JS checks: 2,500 actual alternating prior entropy and fixed-deletion Jensen budgets, 2,500 expected stationary deletion comparisons, 2,500 exterior weighted median checks, 2,500 actual binary row-pair linearization identities, and 2,500 scalar stationary tariff cancellation cases. The exact score comparison, maxflow and minimax proofs above are mathematical proofs, not conclusions from finite experiments. No Lean certificate or independent new agents; no existence of a hypothetical hard fixed-H owner asserted.

Narrow-role width OPEN; general EH OPEN.
