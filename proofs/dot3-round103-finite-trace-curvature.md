# Round 103 — Finite original-score curvature and quantitative physical trace replay

**PARTIAL / Narrow-role width OPEN.** Replace the infinitesimal active-row/tight-packet span test (Astra35.9, Dot2 R53 tangents) by a finite perturbation inequality on *measured nearly active rows and nearly saturated packets*. It yields a quantitative positive approximate trace lift, including a sublaw on every prescribed dominated prior inside one such real cell. All original rank prices and prior perturbations are explicitly paid. This provides a narrow-role seed when real cell width and near-active resolution suffice, not a proof of arbitrary cell width or shared exterior compatibility.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 4c46c0375d9c69f34d2529c4e09df3d4e18ad07f, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R102; read relevant actual Astra35 full optimization and Dot2 R53 original-price-tangents note, not only summaries. R53 already proves interior of the trace hull in a true *exactly* active-row cell, without a quantitative margin. Its Hessian rank test can be vacuous with full active-row span. We do not claim new raw infinitesimal Hessian. We use global finite optimality to quantify near constraints without a minimum inactive slack.

## 1. Exact finite score identity on the original physical carrier

Use the full original R35 optimizer with original m,u,v, p=1/y, positive full score eta and original stationarity
    log(u_z v_z)=s log m_z + eta - xi log p + xi(R_z-1),
R_z=p theta_z, where theta is the ORIGINAL mixture of active atom/open rows in the selected sparse branch. All rows here are actual indicator vectors for single atoms or actual open sign neighborhoods of the chosen sparse orientation; call family mathcal R. Each d_r=E_m r<=1/p. Keep the SAME graph and all rows, not a local replacement optimizer.

Let h be any real bounded vector on V with E_m h=0, ||h||_infty<=1, and 0<q<=1/2 a finite step size. Write rho_z=m_z(1+q h_z)>0. Choose a nonempty subfamily J of the two rank types (j=|J|=1 or 2), and for each chosen w=u or v set proposed prices
    w'_z=w_z(1+q h_z)/A_w(q,h),
    A_w(q,h)=max_{I actual w-homogeneous} sum_{z in I} w_z(1+q h_z).
Unchosen feasible prices unchanged. Every price vector is feasible on the SAME owner by definition of the actual homogeneous support maximum. No need a feasible linear tangent. True original KKT saturation at m implies A_w>=1 (test expectation on original saturated weight-incidence law), even if some individual near-tight packet decreases.

On the selected sparse branch put
    a_r=1-p E_m r >=0,
    D_row(q,h)=max_{r in mathcal R}[q p E_m(rh)-a_r].
Then p times this branch's new radius is exactly 1+D_row. The true two-sign radius can only be smaller than this chosen-branch radius, so the score evaluated using chosen branch is at most the true score, which full optimality bounds by eta. Exact algebra using original stationarity yields
    sum_{w in J} log A_w(q,h) +
        xi[log(1+D_row(q,h))-q E_m(R h)]
         >= (j-s) D(rho||m).                              (103.1)
Indeed the unnormalized old log-price and entropy change is -s KL+xi q E_m(R h), and each selected relative price multiplier contributes precisely E_rho log(1+qh)=KL, minus log A_w. Radius relative change as above. No asymptotic or second derivative calculation here. For finite h this is a measured original score comparison, not separate local optimizations.

## 2. Robust near-constraint theorem

For each chosen w let
    P_w(q,h)=max(0, max_{I actual w-homogeneous:w(I)>=1-q}
                                   sum_{z in I}w_z h_z).
Let
    R_near(q,h)=max(0,max_{r:a_r<=2q}
           [p E_m(r h)-E_m(R h)]).
These are maxima on actual original near-saturated packet list and near-active physical row list, with exact finite thresholds. Empty max convention zero, although original tight witnesses exist.

**Theorem 103.1.** At the stated full optimum, for every such h,q and j,
    sum_{w in J} P_w(q,h)+xi R_near(q,h)
         >= [(j-s)q/(2(1+q))] E_m h².                    (103.2)
For one-sign use assume s<1; the original asymptotic setting satisfies it. No minimum slack among original inactive constraints is used.

Proof. A packet of w-weight <1-q cannot have tilted weight >=1, since its weight times 1+q is <1-q². Thus A_w-1<=q P_w, and log A_w<=q P_w. For the rows, absolute p E_m(rh)<=p E_m r<=1 and |E_m R h|<=1 (R has m-mean 1, nonnegative). The actual active mixture gives D_row>=q E_m R h. In the maximum defining D_row-q E_m R h a row with slack a_r>2q cannot yield a positive value. Consequently log(1+D_row)-q E_m R h <=D_row-q E_m R h <=q R_near (log<=linear). Finally the exact KL is E_m[(1+q h)log(1+q h)-qh]; the scalar second derivative on [-q,q] is >=1/(1+q), hence KL>=q² E_m h²/[2(1+q)]. Insert in (103.1) and divide by q. QED.

Interpretation: at least one actual near-rank witness or near-active row must have a quantitatively positive measured contrast, for every original centered test. This handles arbitrarily small slacks of other constraints by keeping them in the appropriate list, not assuming a lower bound. Unlike a dimension count, if all these contrasts are below the explicit positive RHS, the finite trial itself violates the FULL original score. It does not assert which row or witness supplies that contrast.

For an actual fixed family of disjoint pairs (x_i,y_i), one may set h(x_i)=c_i/w_x, h(y_i)=-c_i/w_y, h=0 elsewhere, provided sum_i c_i(m_x/w_x-m_y/w_y)=0 and |c_i|<=min(w_x,w_y); no global renormalization. The packet contrasts are then literal signed difference rows sum_i c_i(1_I(x_i)-1_I(y_i)). The active contrast is the actual row difference minus its original active-mixture value. (103.2) quantitatively lower-bounds their joint separating norm by (1-s)q/(2(1+q)) times sum_i c_i²(m_x/w_x²+m_y/w_y²). This remains meaningful with approximate, not just exact linear dependence, but is a signed certificate and not an independent positive packet coupling. Neither the active row family nor the near-tight row family is assumed small.

## 3. Quantitative near-active trace replay on the SAME physical cell

Fix one actual nonempty B on which every actual row with a_r<=2q has constant bit (possibly different between rows). This must be VERIFIED at that finite resolution q; exact active-row equivalence alone does not guarantee a q of useful magnitude. Put m_B=mu(B)>0, nu=mu_B. For one consumed w type let A_B be its actual original homogeneous rank on B (positive), let
    kappa=(1-s)q/[2(1+q)],  gamma=kappa m_B/(2 A_B)>0.
Consider ALL actual global near-saturated packets I of that type, w(I)>=1-q, hitting B. Each defines the true normalized weighted trace
    nu_I(z)=w_z 1_{z in I intersect B}/w(I intersect B)
on B. Denote their finite convex hull by C_B. It contains nu via size-biased old saturated packet law (weight w(I intersect B)); no independence in exterior claimed. It is not a family of guessed or freely movable vertices.

**Theorem 103.2 (finite trace support curvature).** For EVERY real f on B with ||f||_infty<=1,
    max_{I:w(I)>=1-q,I intersects B} E_{nu_I} f
             >= E_nu f + gamma Var_nu(f).                (103.3)
For every actual target density rho=nu(1+epsilon g), ||g||_infty<=1, E_nu g=0, 0<=epsilon<=1,
    dist_1(rho,C_B)<=epsilon²/(4 gamma).                 (103.4)
This is a finite quantitative approximation without any minimum atom or a count of the near-saturated packets.

Proof. In (103.2) use one w and test h=(f-E_nu f)/2 on B, zero outside. This has norm<=1, original m-mean zero. Every near-active row is constant on B, so each E_m(rh)=0, including the original active mixture. Thus R_near=0. E_m h²=m_B Var_nu(f)/4. If variance positive, (103.2) supplies a true near-saturated packet with positive sum w h >=kappa m_B Var/4, hence it hits B; divide by its actual trace weight <=A_B and multiply by 2. This gives (103.3). If variance zero, (103.3) follows from existing genuine trace hull. For arbitrary f of norm<=1, E_rho f-E_nu f=epsilon E_nu g(f-E_nu f)<=epsilon sqrt(Var) by Cauchy. Subtract (103.3), maximize the scalar epsilon sqrt(v)-gamma v<=epsilon²/(4gamma) for v>=0. The finite compact convex hull distance in L1 equals sup over tests ||f||_infty<=1 of [E_rho f-max_{r' in C_B} E_{r'} f] (ordinary norm duality and separation). This proves (103.4) without constructing independent marginals. QED.

In particular for f=1_L on any genuine L subset B, one actual near-saturated packet has trace fraction at least nu(L)+gamma nu(L)(1-nu(L)); the same test for complement gives the true opposite tilt. This is nontrivial even for many labels per cell. It only concerns normalized B-traces, not exterior packet weight or packet membership probability in the original saturated law. A tiny trace can have high conditional fraction; its actual normalizer was not ignored in the proof (only upper-bounded by A_B).

**Paid witness corollary (arbitrary prescribed density in B).** Let sigma be any actual probability on B with sigma<=D nu, D>=1. Choose
    delta=min(1/4,gamma/(2D²)).
Apply (103.4) to rho=(1-delta)nu+delta sigma with epsilon=delta D<=1 (indeed gamma<=1: m_B<=A_B by old saturated incidence and kappa<=1, so delta D<=1/2). The bound is <=delta²D²/(4gamma)<=delta/8. Choose a true convex mixture of near-saturated *normalized traces* within that distance. Draw one actual near-saturated packet via this mixture and one actual trace label according to its measured nu_I. Thin by label to min(actual label marginal,delta sigma_z), retaining the actual packet identity. Since rho>=delta sigma, loss relative delta is at most half the L1 distance (both probabilities sum to one). We obtain a joint sublaw of (I,z) of mass >=15 delta/16 with label marginal <=delta sigma. Every actual z lies in its actual I and original fixed B; w(I)>=1-q. This is a genuine label-witness seed for arbitrary dominated prior, including when sigma moves mass between overlapping code roles. It does not impose a second packet coupling, native pair cap or a receiver exterior law. The packet law need not be the old saturated KKT one. At a paid fixed atom grade, gamma>=kappa m_B/2 (A_B<=1), so if q and m_B have controlled fixed inverse-polynomial or atom-power width and D bounded accordingly, the seed has corresponding quantitative mass. The required near-active cell property and full cofiber compatibility are not assumed universal.

## 4. A concrete paid contrast can require actual third-label conflicts

For compatible distinct a,b in the SAME above cell B, use h_a=m_b/(m_a+m_b), h_b=-m_a/(m_a+m_b), zero elsewhere. E_m h²=m_a m_b/(m_a+m_b). If
    |w_a/m_a-w_b/m_b|<kappa,
then a packet containing BOTH endpoints has contrast of absolute value strictly below kappa E_m h². A packet containing neither has zero contrast. By (103.2) and R_near=0, a true near-saturated packet with positive contrast must contain a but not b; negative contrast via -h supplies opposite membership. This hypothesis is an ABSOLUTE closeness of price/atom odds, extremely strong at ultrafine atoms (exact equality suffices); merely comparable dyadic grades do NOT imply it. If q<=min(w_a,w_b)/2, the positive-contrast packet I has actual e-conflicting labels to b of total old w >=w_b-q >=w_b/2: delete all true conflicts with b and add b to I, apply original rank <=1 and w(I)>=1-q. Since a,b compatible, each conflict label is a genuine third label incompatible with b and compatible with a (same homogeneous I). The opposite packet gives the literal opposite splitter. No promise either conflict label belongs to the prescribed receiver bank or that the two packets have a shared exterior. The result quantifies a route to actual profiles from finite score improvement, not the narrow-bank native gate by itself.

## 5. Remaining implication and audit

R103 is a quantitative refinement of R53 positive trace interior and Astra35 second variation. It no longer needs exact tangency or an infinitesimal step with an unknown minimum slack. The actual density of near-active rows can make cells singleton or ultra-narrow; high μ(B)/A_B cannot be assumed. The packet/label seed constructed here also gives no conditional common exterior law and may select near-saturated rather than original saturated witnesses. Hence it does not plug into R101 same-exterior matching without paying saturation deficits, exterior cap and actual conditional incidence. There is still no proof that an arbitrary prescribed physical cofiber admits a good finite resolution or that failure yields a strict original-score violation. This is the exact remaining gate. The R102 fixed-C6 response-hull gap still blocks a substitute based on original fixed-prior KKT or bounded-order local tests. No general EH claim.

Finite deterministic JS checks of the exact stationarity score algebra, actual near-row/near-packet cutoff inequalities, KL curvature and variance-to-distance separation scalar bound are in experiments/check-dot3-round103-finite-trace-curvature.js. Random feasible-price fixtures are not claimed full optimizers; synthetic stationary products check algebra only. The finite global inequality and trace approximation are proved above. No Lean/formal certification.
