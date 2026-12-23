# Round 95 — Atom-power activation and a global noncoarse receiver budget

**PARTIAL / Narrow-role width OPEN.** R93–94 used activation a^(3/4) on each grade; that is far smaller than an admissible atom-power scale. We improve it using the *same label's* proper unary ceiling and the lower bound on its own cell mass. This removes an entire inverse atom-size cost in normalizing grade receipts. With actual optional-mark prices, one can now sum normalized receiver budgets over all grades at fixed enlarged atom powers, including testers lying in overlapping candidate cells. The only receiver-price part not covered by this argument is a tester coarser than its source grade, not cell membership. This is not a conditional per-record native cap or a required-sign return.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 731eee1a81f984744b9ac2b27963432e3fa916d5; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R85 actual closure prices and rounding, R93 fractional overlapping selection, R94 stationarity-corrected tilt. Only Narrow-role width.

## 1. Sharp load at the actual atom scale

Use the original hard owner's hypotheses as in R93–94, p->infinity, s,xi,s/xi->0, M0<=p^(-(1-o(1))/s), old positive prices, eta>0 and all original comparisons. Fix h>=2 and actual disjoint role banks, genuine full master P of mass a0>=p^-A0 on literal signed distinct records, proper projection caps P_I<=p^A prod m^{1-ds} for fixed A,A0,d>=0 (in this round d is the *old* cap exponent). All actual cells C_r of h labels identified by their source record, c_r=mu(C_r). May already be the actual cover-avoiding stock. For grade a=hM0 exp(-j/s), use c_r in (a exp(-1/s),a]. Discard grade mass gamma<a0 a^s as in R93; lost total <=a0 (hM0)^s/(1-e^-1)=o(a0).

For any grade and any literal label z occurring in it, put l=a exp(-1/s). Then
    sum_{r in grade:z in C_r} P(r)/c_r
      <= P_j(z)/max(m_z,l)
      <= p^A m_z^(1-ds)/max(m_z,l)
      <= D_a := e^d p^A a^(-ds).                           (95.1)
Here P_j(z) denotes the unary on z's uniquely assigned role, not the grade index. Last step: for m_z<=l use monotonicity of m_z^(1-ds), for m_z>=l divide by m_z; 0<=ds<1 eventually. This is why using only c_r>=l in the denominator and separately m_z<=a in the numerator unnecessarily lost exp(1/s). The actual same-label lower bound c_r>=m_z is essential.

Fix epsilon=p^-B with any fixed B>0, and let kappa=p^(-2B-6). In each retained grade define
    Z_a=kappa gamma/D_a^2,  t_r=Z_a P(r)/c_r,
    Q_a=Z_a gamma,    b_a=Z_a D_a=kappa gamma/D_a.
Then actual load ell<=b_a<=kappa, b_a^2=kappa Q_a, all t_r<=1, and
    Z_a^-1 <= kappa^-1 e^(2d) p^(2A+A0) a^(-(2d+1)s),
    Q_a >= kappa e^(-2d) p^(-2A-2A0) a^((2d+2)s).           (95.2)
The exponent of the original atom has gone from a^-3/4 to O(s). This does not require s^-1<=p^C. In the hard scale, Q_a/a>=a^-1/2 eventually uniformly: a<=hM0=p^-omega and (2d+2)s=o(1), so any fixed p-power can be absorbed in a^o(1) here. Also Q_a<=kappa, b_a Q_a<=kappa Q_a. Use the WHOLE overlapping grade, not an already disjoint sparse selection.

## 2. Simultaneous baseline and nonflat tilted packing

For each retained grade let Vtheta be R94's observed original field variation, with t_r c_r=Z_a P(r). If Vtheta>2 epsilon Q_a, apply R94 with b=b_a to get Delta>epsilon Q_a and minimizing f,q. Otherwise use no tilt f=0 and unbiased reps q_C=m_C. In either case independently activate actual cells and discard collisions as in R93. For both set the row margin and collision tolerance d_row=r0=epsilon Q_a/(16p), using these margins only (not the cap exponent d). Then (93.4) gives b0,b1=o(1), uniformly since ell<=kappa and Q_a/a>=a^-1/2; row tails beta=o(Q_a p^-D) for every fixed D from the same elementary exponential estimate. The additional 2(1+b)a and collision/row margins are o(epsilon Q_a) and b_a Q_a=o(epsilon Q_a). All radius statements are at actual pushed prior before normalization.

In the nonflat case rho from (94.3) <=y+t0-Delta/2. The exact credit L_a in (94.4) satisfies
    L_a>=eta+xi Delta/(3y)>eta
since relative entropy <=b_a^2=kappa Q_a and s/xi->0. Also L_a<=1 eventually. To check the latter, Delta<=Vtheta<=Q_a<<y, |t0|<=b_a y, and rho/y=1+o(1); here b_a<=kappa. Moreover original deletion of any single vertex x at unchanged prices gives eta(1-m_x)<=s m_x+xi pi_x by the proper comparison as in R64 (no contraction is needed for an actual deletion). Since pi_x<=p m_x, this makes eta=o(1) at the hard maximum-atom scale. Thus credit is positive but its xi factor need not itself be polynomial.

In the flat branch use R93 with unbiased reps, no tilt. The actual row bound is <=y+2a+d_row+r0, with atom bound <=y, so (64.1) gives a radius inflation debit J_a=xi log(1+(2a+d_row+r0)/y)<=epsilon Q_a eventually (xi<=1). Discard the positive eta term for this branch. No claim that Vtheta small gives literal equal bits; we only use it to choose which price comparison to deploy.

We now obtain actual discrepancy packings for both branches, including the tilted one (R94 stated only a repair-cost lower bound). In the tilted branch write m'_z=m_z(1+f_z), pi'_z=(1+f_z)pi_z,
    e0=s+xi b+s b²+2sb,    B_z=e0 m'_z+xi pi'_z+L_a m'_z.
For each realized kept nonsingleton cell C let c'=m'(C),
    g'_C=c'[D(C,m'_C)-s H(m'_C)]>=0,
    b'_z=(2-s)m'_z(1+log(c'/m'_z)).
For optional deletion marks use prices B_z+b'_z if z is a nonrepresentative, sum_{z in C} B_z+g'_C if it is representative, B_z on singleton. R85.1 applied to the actual tilted masses pays every local gain loss; the L_a m' term pays loss of retained credit. For any optional closure after mandatory bad cells B_del, (94.5) gives
    sum(mark prices)+E'_res >= sum_{C outside B_del}g'_C
                       +(1-m'(B_del))L_a
                       -sum_{z in B_del}(e0 m'_z+xi pi'_z).
This applies to actual retained quotient only; if no contraction/deletion occurred on success, L_a>eta already contradicts full optimization as in R94. Define all actual error resources as in R85 with F(m'_x,m'_z) or F(m'_x,c'_D). Fractional error-edge packing has true endpoint capacities given by these mark prices and one resource per true error edge. Threshold-1/3 finite dual rounding, actual closure deletion and real star repairs prove three times optimum >= the RHS. No assumption that the error cost equals this packing.

In the baseline use m'=m, B_z=T_z=s m_z+xi pi_z, L_a=0, g'_C=g_C= c_C(D(C,m_C)-sH_C), and debit J_a instead. Same R85 rounding works whenever actual quotient proper. If a realization has no contraction and no deletion it has zero retained cell gain, so the baseline inequality with J_a>=0 is trivial.

Push each actual packed error to its literal directed distinguishing triple (r,R_C,x,z) as in R85. If activation or radius trial failed, count zero. Let b_a^rec be this expected nonnegative physical receipt (superscript rec distinguishes it from b_a the tilt bound), using the actual selected cell tag r. Its mass obeys, in the nonflat branch,
    3 |b_a^rec| >= (1-b_a)(1-h ell-b1-beta) G_t
         -2 b_a s H_t + [1-b0-(1+b_a) beta(1+Q_a)] L_a
         -(1+b_a) beta [e0(1+Q_a)+xi(1+ell)],                 (95.3)
where G_t=sum t_C g_C, H_t=sum t_C c_C H_C. This is exactly R94.6's RHS, now paid by the true packing, by averaging the optional-mark bound just proved and the tilted cell-gain estimates in R94. In the baseline
    3 |b_a^rec| >= (1-h ell-b1-beta) G_t
                        -(s+xi) beta(1+Q_a+ell)-J_a.
These bounds can use negative RHS; no restriction on existence of nontrivial gain. No optional deletion performed in the chosen primal flow: the deletion comparison is used only for the dual rounding.

Scale the true grade receipt by 1/Z_a and sum across grades, keeping the original tag r. Call the resulting true nonnegative law R (not necessarily a subprobability). Since G_t/Z_a=sum P(r)g_C/c_C, H_t/Z_a<=gamma log h and Q_a/Z_a=gamma, the uniform estimates yield
    3|R| >= (1-o(1)) sum_{retained r} P(r) g_C/c_C
        +(1-o(1)) sum_{nonflat grades} L_a/Z_a
        -O(epsilon a0).                                    (95.4)
Here the tail after scaling is o(gamma p^-D) for every fixed D uniformly. The sum of H_t corrections <=2kappa s a0 log h. No loss proportional to number of grades; no lower bound on entropy of each individual record. If the mean entropy gain at original records is inverse-polynomial, choose B sufficiently large fixed; (95.4) gives inverse-polynomial actual discrepancy receipt without s^-1 restriction. This may all be ineligible for required-sign replay.

## 3. Global receiver budget after scaling: only coarse exterior base charges remain

For each grade, the direct resource with actual own representative r_C has capacity <=(1+b_a)F(m_x,m_z), times t_C q_C(r_C). For indirect resource with another potential cell D containing tester z, activation and independent rep probability <=t_D 2m_z/c_D, and F(m'_x,c'_D)<=(1+b_a)F(m_x,c_D). Concavity in the leaf mass yields (m_z/c_D)F(m_x,c_D)<=F(m_x,m_z). Sum actual potential tester activations <=ell. Thus after scaling,
    R(r,r_C,x,z) <= 6 P(r) (m_rC/c_r) F(m_x,m_z)/c_r.        (95.5)
This old tag bound is not an atom-power conditional native cap, exactly as in R85; the division by c remains. There is also a source-row mass budget: conditional own representative gives sum_z R(r,r_C,x,z) <= 2(P(r)/c_r)(m_rC/c_r)(B_x+b'_x), with baseline quantities if un-tilted. Since B_x<=C p m_x and b'_x<=4m_x(2+log(c_r/m_x)), summing actual x and r_C yields sum_{r_C,x,z} R(r,r_C,x,z)<= C_h p P(r). The old source role coordinates thus retain every original proper projection up to C_h p. In particular either old endpoint's aggregate unary is <=C_h p^(A+1)m_x^(1-ds). The source row bound does not imply a joint projection containing a receiver. If later only noncoarse triples of polynomial mass are retained, the true source--tester pair law has BOTH unary atom-power ceilings; its sign is whatever the actual distinction gave, not automatically the required sign.

New: the TOTAL receiver usage summed over source rows and grades has a controlled decomposition. For every grade the actual base price B_z<=C p m_z (absolute C for eventual hard owner): s,xi<=1, pi_z<=p m_z, b<=1/4, L_a<=1. On a given realization, if z is singleton it receives at most B_z, by true endpoint capacity. If z is nonrepresentative in kept cell D, only direct tester occurrences are possible and their total is <=B_z+b'_z. If z is the representative of D, all tester occurrences mapped to z use actual endpoint capacities of D (including direct occurrences), hence total <=sum_{w in D}k_w. This is <=C_h p c_D, using sum B_w<=C p c_D, g'_D<=2c'_D log h, sum b'_w<=(2-s)c'_D(1+log h). Each physical error maps once; no multiply charging the tester in different cells on one trial. We may upper bound receiver usage by B_z plus these possible cell-specific additional charges.

For nonrep extras, average the indicator that D is kept by its upper activation probability t_D, ignore other conditions. Since m_z<=c_D and m'_z/m_z in [1-b,1+b], 
    b'_z <= 4 m_z(2+log(c_D/m_z)).
Then after dividing the grade's contribution by Z_a,
    (t_D/Z_a) b'_z <=4 P(D)(m_z/c_D)(2+log(c_D/m_z))
                       <=12 P(D),
using x log(1/x)<=1/e. This payment does not use a crude log(1/m_z)<=s^-1 m_z^-s bound, so no inverse-s loss. For rep extras the actual representative probability <=2m_z/c_D gives likewise (t_D/Z_a) 2(m_z/c_D) C_h p c_D<=2 C_h p P(D). Thus the SUM over ALL grades of additional charges incurred by actual membership in candidate cells is bounded by
    E_cell(z) <= C'_h p sum_{D containing z}P(D)
                      <= C'_h p^(A+1) m_z^(1-ds).          (95.6)
This includes overlaps and indirect testers; no need to be exterior to all potential cells. It is a bound on the actual total, not a simultaneous separate choice of tester prices.

For the base part, keep only the noncoarse receipts with m_z<=a_j (where a_j is the source grade bound). Then from (95.2) with k=2d+1,
    sum_{j:a_j>=m_z} Z_j^-1
       <= kappa^-1 e^(2d)p^(2A+A0)
             m_z^(-ks)/(1-exp(-k)).
This is just a finite geometric sum over retained grades in decreasing a_j; missing grades only reduce it. Hence
    sum_{r,r_C,x: m_z<=a_grade(r)} R(r,r_C,x,z)
       <= C_h [kappa^-1 e^(2d)/(1-exp(-(2d+1)))
                      p^(2A+A0+1) m_z^(1-(2d+1)s)
                    + p^(A+1) m_z^(1-ds)].                (95.7)
In particular this is a single ORIGINAL receiver atom-power budget over all histories, with fixed exponents depending only on A,A0,d,B,h. Cell-specific extras (95.6) even allow coarse testers. Only the base price of truly coarse testers (m_z>a_grade) fails the displayed geometric argument. The same proof applies to any literal trim of receipt by eligibility, but gives no lower bound on such trim mass. No change of owner, no invented vertex.

## 4. Limits and next step

R93's activation multiplier a^(3/4) was chosen to make collisions and variance negligible, but its inverse cannot simply be absorbed by m_z^-O(s) at comparable grade. Equations (95.1)–(95.2) correct that: choose atom-power activation, and pay the tilt's entropy through b²=kappa Q. The precision of row concentration actually improves, since Q/a>=a^-1/2. The cell extra bound and receiver summation (95.6)–(95.7) close a specific missing global normalization of **noncoarse receiver unary prices**. This does not pay R81's conditional full changed-projection caps. In particular with comparable source and tester atoms, F(m_x,m_z)/c_r can be order one, so (95.5) remains far larger than the needed conditional atom-power cap. The receipt may also concentrate on exterior or wrong-sign testers. Coarse base charges and same-row conditional congestion remain unbounded by this method. No claim of full Narrow-role width closure.

First remaining implication remains: from fixed H and the full original optimizer force actual eligible, properly conditional-paid replay on the reached cofibers or a strict score comparison. Now, for nonnegligible noncoarse receipt mass, the OLD aggregate receiver unary budget is available without s^-1 or age-comparability assumptions—use it to attack conditional congestion rather than assume it. In the theta-flat/very low-entropy branch the credit itself can still be negligible. No general EH claim.
