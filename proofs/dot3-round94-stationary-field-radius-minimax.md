# Round 94 — Stationarity-corrected fractional radius minimax

**PARTIAL / Narrow-role width OPEN.** R93's balancing row law need not be the original active mixture. Permit a small genuine prior variation *on the original labels*, charging its exact old-price score. The adjusted minimax defect is now comparable, within factor two, to variation of the ORIGINAL stationary field across the prescribed overlapping cells. In particular its zero obstruction no longer depends on the choice of a new row law. Real random disjoint contractions implement the credit with explicit entropy and deletion bills. This does not yet turn error cost into legal same-bank replay.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 1e758e14dd5aa014d6eba5b751d249f6ae3b1814; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs Astra35 (1), R64 original score comparison, R93 overlapping cells. Only Narrow-role width.

## 1. Exact minimax with a compensating old-score direction

Use the full original owner, original positive probability m, sparse radius y=1/p, prices u,v, eta>0 and original proper comparisons. Assume max m<y (true eventually at the hard scale). Therefore the original stationary field theta is a convex combination of actual saturated OPEN rows, with E_m theta=y, and pi_x=m_x theta_x/y. It obeys
    log(u_x v_x)=eta+xi log y-xi+s log m_x+xi theta_x/y.
Use R93's actual overlapping cell family C, masses c_C, activations t_C, total activated mass Q=sum t_C c_C, load ell=max_x sum_{C contains x} t_C, max cell mass a. All sizes between 2 and h, Q>0. Restrict ell<=1/(2h). Choose b=ell (or any ell<=b<=1/4).

For a vector f with E_m f=0, |f_x|<=b, let m'_x=m_x(1+f_x), a genuine positive probability on exactly the old carrier, and t0=E_m f theta. Then |t0|<=by. Independently of this choice, let q_C be actual representative laws with q_C<=2 m_C, where m_C is old conditional probability. Define the *linearized* adjusted maximum-row objective
    d_lin(z)=d_mu(z)+sum_C t_C[c_C E_{q_C} G(z,v)-mu(C intersect N(z))]
                      +sum_v m_v f_v [G(z,v)-theta_v].
Let Delta=y-min_{f,q} max_z d_lin(z). This is not a radius of a graph. Its compensation t0 will be explicitly charged when comparing the actual induced representative graph.

For any probability nu on the original rows, write A(v)=sum_z nu_z G(z,v), L_C=min_{q_C<=2m_C} E_q A, Abar_C=E_{m_C}A. Define
    Vtheta=sum_C t_C c_C E_{m_C}|theta-E_{m_C}theta|.
**Theorem 94.1.** Exactly
    Delta=min_nu [E_nu(y-d_mu)+sum_C t_C c_C(Abar_C-L_C)
                    +b inf_{k real} E_m |A-theta-k|].             (94.1)
In particular
    Vtheta/2 <= Delta <= Vtheta.                                (94.2)
Delta=0 iff the ORIGINAL theta is constant on every positively activated cell. The certificate no longer depends on an arbitrary different balancing row law.

Proof. The domains for f and all q are independent compact convex finite polytopes. Minimize the maximum of the linear objective, or use ordinary finite LP minimax with nu over the rows. The cell term is R93.2. The f term has negative minimum equal to b inf_k E_m|A-theta-k|: for any k compare to the zero-mean f constraint, achieving equality by choosing f=-b sign(A-theta-k) at an m-weighted median k, adjusting its values on the median atoms to get mean zero. This proves (94.1). For each k, the cell mean absolute deviations satisfy
    MAD_C(theta) <= MAD_C(A)+2 E_{m_C}|A-theta-k|.
Thus Vtheta/2 <= sum t_C c_C MAD_C(A)/2 + ell E_m|A-theta-k|. Minimize over k, use b>=ell and R93's Abar-L>=MAD/2. All row slack nonnegative. For the upper bound choose the actual saturated open-row mixture representing ORIGINAL theta. Its row slack vanishes, A=theta, and each Abar-L<=MAD. This proves (94.2) and the zero characterization. No assumption of the uniqueness of the active row mixture; theta is the field from the actual original price stationarity, not a row probability. QED.

By stationarity, the old cell MAD of theta equals (y/xi) times cell MAD of log(u v / m^s). Thus this is a directly testable old-price imbalance and no new optimization is needed for deciding if it vanishes. It is not a lower bound from arbitrary-H freeness.

## 2. Implementing the linear variation

Take minimizing f,q. Use R93 independent Bernoulli activation t_C and independent actual reps q_C; discard every selected cell colliding with another, keeping disjoint cells. As in R93 let R be the sum of OLD masses of discarded selected cells, b0,b1 the unconditional and cell-conditioned failure bounds for R>r0, namely min(1,h ell Q/r0) and min(1,(h ell Q+a(1+h ell))/r0). Use throughout the actual pushed prior m', not fictitious overlapping mass. For any original z the unaltered random pushed row using m' (before collision removal) is
    D'_z=d_{m'}(z)+sum_C I_C[c'_C G(z,R_C)-m'(C intersect N(z))],
where c'_C=m'(C). The mean differs from d_lin(z)+t0 by at most 2bQ, from the two changes of each cell mass/row intersection, each bounded by b c_C. No multiplication of unrelated marginals. Each independent centered summand bounded by 2(1+b)a, total variance <=(1+b)^2 aQ. Put
    beta=exp[-d^2/(8(1+b)^2 a(Q+d))].
The R93 exponential argument (same parameter with scaled bound) gives row tail <=beta at threshold y+t0-Delta+2bQ+d. Conditional on selecting C and drawing z as representative, the shift is <=2(1+b)a, other draws still independent. Use common threshold y+t0-Delta+2bQ+2(1+b)a+d. On R<=r0 the true pushed open row differs from D'_z by at most (1+b)r0. Delete actual whole cells of high selected rows. If B is the resulting mandatory deleted union (empty on failed trials), we have exactly the R93 old measures
    E m(B)<=beta(1+Q),    E pi(B)<=beta(1+ell).
For retained old labels, the new, unnormalized pushed radius is <=
    rho=max((1+b)max(a,M0),
         y+t0-Delta+2bQ+2(1+b)a+d+(1+b)r0).                  (94.3)
Normalization on actual retained mass w'=1-m'(B) gives radius <=rho/w'. We require rho>0. Define
    Drel=D(m'||m),  L=eta+xi[t0/y+log(y/rho)]-s Drel.          (94.4)
Since E_m f=0 and log(1+f)<=f, Drel<=E_m f^2<=b^2. The term xi t0/y is the actual old-price linear stationarity correction; it must not be dropped when decreasing a radius with a new prior.

## 3. Exact tilted deletion comparison and real discrepancy invoice

For any actual retained collection of disjoint cells, denote by E' the sum of genuine error-independent-set entropy costs of R64, weighted by m' on the old labels. Let G'_ret=sum c'_C[D(C,m'_C)-s H(m'_C)] be the within-cell gain on the actual retained cells. R64 factorization of nominal labels with actual signed error laws is purely algebraic, so applies to m' and the same feasible ORIGINAL prices u,v; only the ACTUAL induced representatives enter a proper comparison. For R_del the old deleted labels, r'=m'(R_del), w'=1-r', pi'_x=(1+f_x)pi_x, the exact score lower bound times w' is
    w' eta + xi w' log(y/rho)-xi w'
      +xi[1+t0/y-pi'(R_del)] +(s+xi)w' log w'
      -s sum_{x not deleted} m'_x log(m'_x/m_x)
      +G'_ret-E'.
Use w'log w'>=-r', log(1+f)>=-2b (b<=1/4),
    t0/y>=-b, Drel<=b².
Subtract w'L with (94.4) and obtain the necessary inequality
    E' + (s+xi b+s b²+2sb) r' + xi pi'(R_del)
           >= G'_ret+w' L.                                  (94.5)
All measures in this calculation are on the original vertices; pi' need not be a probability and is only the explicit old active price times the known tilt. Formula also holds for w'=0: exact comparison lower inequality is zero before the displayed bounds, with the necessary right side zero. A quotient must be proper for (94.5). If L>eta and no contraction or deletion occurred on a successful trial, (94.4) and the bound on the actual full radius would instead already give score>eta at the genuine prior m' and original feasible prices, impossible. Thus in this regime every successful trial is either proper or immediately contradicts full optimization.

Let E_all denote the OLD entropy cost of any chosen actual error-independent-set laws on the untrimmed kept partition; set it zero on failed trials. Restrict these laws on deletion. Then E'<= (1+b) E_all. In each cell, unnormalized D(C,m_C) is a minimum of nonnegative linear functions of the original masses, since all normalized feasible rank prices <=1. Therefore tilted c'D'>=(1-b)cD. Likewise unnormalized entropy cH is increasing in every nonnegative atom (derivative log(c/m_x)>=0) and homogeneous of degree one, so c'H'<=(1+b)cH. In particular G'_C>=(1-b)g_C-2bs c_CH_C. Define G_t=sum t_C g_C, H_t=sum t_C c_CH_C<=Q log h as in R93; g_C>=0. Let e0=s+xi b+s b²+2sb. For L>eta, average (94.5) on the SAME success trials, using R93 conditional collision bounds and tail deletion:
    (1+b) E E_all
       +(1+b) beta [e0(1+Q)+xi(1+ell)]
       >= (1-b)(1-h ell-b1-beta) G_t -2bs H_t
           +[1-b0-(1+b) beta(1+Q)] L.                         (94.6)
Indeed G_t retained loss controlled proportionally by conditional failure b1; H_t correction pessimistically debited for every activated cell. w' credit lost only on failure or real bad-cell deletion, bounded by b0+(1+b)beta(1+Q). The proof does not claim a native flow or replace the required-sign interface by the error graph. It gives a strict original-optimizer violation if independently certified real entropy repair costs fall below this lower bound. Unlike R93 it pays any score change caused by the new prior. QED.

## 4. Hard-grade consequence, no small-grade-ratio condition

Use R93 section 4's entire overlapping grade of a genuine proper-capped master, mass gamma>=a0 a^s and original cells c_r in (a exp(-1/s),a], t_r=a^(3/4)P(r)/c_r. Take b=ell (or the explicit load upper bound ell0=p^A a^(3/4-d_old s-2/log p) if needed), Q=a^(3/4)gamma, Q/a>=a^(-1/8), a<=hM0=p^-omega. Then b=o(p^-D), and
    b²/Q <= p^(2A+A0) a^(3/4-(2d_old+1)s-4/log p)=o(p^-D)
for every fixed D, uniformly on retained grades. Also bQ=o(Q p^-D). With epsilon=p^-B for fixed B>0, write theta_bar_r=E_{m_Cr}theta. Either
    gamma^-1 sum_r P(r) E_{m_Cr}|theta-theta_bar_r|<=2epsilon,
or Vtheta>2epsilon Q and theorem94.1 gives Delta>epsilon Q.
Choose d=r0=epsilon Q/16. Then rho<=y+t0-Delta/2 by (94.3): cross term, a, and the two margins total <Delta/2 eventually, and the atom maximum is negligible (Delta<=Vtheta<=Q, |t0|<=by). The inequality log(1+z)<=z yields
    t0/y+log(y/rho)>=Delta/(2y).
The entropy tilt debit s b²=o(xi Delta/y) since s/xi->0. Thus
    L>=eta+xi Delta/(3y)>eta. 
Both b0,b1=o(1), beta=o(Q p^-D) uniformly for every fixed D exactly as in R93.6, and 2bs H_t=o(Q p^-D). Consequently (94.6) enforces
    E E_all >= (1-o(1))(G_t+eta+xi Delta/(3y))-o(Q p^-D)
at every fixed D. No xi lower bound implicit; the actual radius credit can still be tiny. The two alternatives cover (1-o(1))a0 original master mass by the R93 trim. The first is now *original* theta-flatness, not a separately optimized dual near-active law.

## 5. Remaining obstruction

This closes the ambiguity of R93's row-law certificate, not the narrow-role gate. For example, if the original theta field is constant across the reached cells (regular symmetric owners can have constant theta everywhere), no such stationarity-corrected first-order radius credit is available, even if the literal adjacency rows differ substantially. Fixed H has not been shown to exclude original field flatness on cold records; neither does a nonflat certificate show error tariffs are cheap or eligible on the specified cut. The first open implication remains: from fixed H and the full exact owner force a paid required-sign replay on the actual reached cofibers or a real strictly profitable comparison; in the flat branch one can now attack the specific old-price field log(uv/m^s), rather than an arbitrary dual row law. No full proof or Lean claim.
