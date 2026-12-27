# R298 CP02 — Compensate a wholly narrow AP bank using local COGRAPH packets, with no second-price gap

**PROVED alternative-owner result, PARTIAL.** Parent 107bd77995866ae2b477904f6ffebfbbfe3bff71. Uses only single cograph-rank Lc from CP01 selected independently from EH failure. It does NOT transfer any price or conclusion to R35. In this alternative architecture R297's balanced-u,v loss disappears, and the raw original mass of the selected bank may be arbitrarily tiny. The output remains a foreign or internal actual discrepancy, not the pinned X,Y sign.

## 1. Normalized actual bank prior and admissible rare masks

Original alternative q,m,p,s,xi,eta,theta as CP01; fixed full finite forbidden family, max order h. Fix actual disjoint X,Y, desired sign e and a probability rho on real Y (e.g. true weak record marginal), with rho_y<=D m_y^(1-B0 s), D>=1. Let c be exact local COGRAPH price maximizing sum rho ln c on its positive support. The local law of actual saturating cographs I has c_i Pr(i in I)=rho_i. Old q is feasible locally, so its one-sided test gives sum rho q/c<=1. Thus remove Y labels with c<gamma q (mass<=gamma, gamma>0), and restrict the sampled cograph packets to the good stock Y'. Keep ORIGINAL rho,c on survivors, do not renormalize; packet c-weight<=1. This trimming can also include actual cold-cut mincut trims before choosing rho (only on same given banks, measured loss).

Choose an integer r>=2, potentially superpolynomial in p. Require for the good Y' every y:
  r rho_y/c_y<=eps<=1,
  r rho_y/c_y<=L m_y^(1-Bs),
for fixed polynomial L>=1 and B>=B0, Bs<1. Pointwise sufficient for second is r D/(gamma K)<=L min_{Y'} m_y^(-(B-B0-1)s), using c>=gamma q>=gamma K m^s; first is explicit and must hold. Sample r independent physical restricted cograph packets. Assign each actual y in union T to FIRST packet containing it; actual disjoint cograph cells C_j each c-weight<=1. Set d_y=c_y/r on T and d_i=m_i off Y; drop Y\T. (All nonpositive rho labels dropped.) With inclusion probability Q_y=1-(1-rho_y/c_y)^r,
  d_y<=rho_y/Q_y,  (1-eps/2)rho_y<=E[d_y 1_T]<=rho_y.
Thus b=d(T)<=1, E b>=1-gamma-eps/2. Every cell raw mass W_j<=1/r. Whole raw W<=2, E W<=2. This deliberately gives normalized expected payer mass nearly ONE, regardless of original m(Y). No assumption m(Y)>=p^-C.

## 2. Original cold-cut repair without entropy assumptions

Let beta be max true e-pair sublaw mass on X,Y with each unary <=m_i^(1-Bs) and full cap (m_x m_y)^(1-Bs). On an AP-cold sequence with specified upper weak marginals, first use true mincut trims to obtain cold total point-cap area on actual surviving supports (Astra NRW (2)); then beta is superpoly for all fixed B, no silent replacement of marginal budgets. The pruned bank priors are actual normalized remaining probabilities. In finite displayed bounds just use beta as defined. Set L0=max(D,L,1).

Edit ALL literal e-pairs X–T to opposite sign on actual trial support. Any newly forbidden witness uses at least one changed pair (all fixed absent types included); apply actual h-hypergraph cover rounding with costs d_i. Each per-mask selected pair has outside X unary<=m_x, payer<=d_y<=rho_y/Q_y, point<=m_x on event y retained. Averaging gives true e-law with source<=m, target<=rho, full cap<=L m_x m_y^(1-Bs). Hence expected deleted raw cost E_loss1<=h L0 beta.

The SINGLE cograph rank q linear repair on edited graph works for either sign: any edited cograph is union of two actual old cographs (T and complement), so old weight<=2; cover of old changed pairs within it leaves true old cograph, hence actual bipartite weighted matching pays all positive excess. R296 LP now uses single price q and these d weights. Average outputs as above; expected linear repair<=L0 beta. Mixing with q/2 at 0<zeta<1 gives positive feasible a<=q and true expected raw log loss
  E Redit<=2[-ln(1-zeta/2)]+L0 beta ln((2-zeta)/zeta).
No other rank price. Delete actual witness cover after repair. Select real representative in each surviving cell, keep outside-Y singleton reps; Q is literal induced on actual allowed edited graph. If full original order persists, drop one actual nonempty Y cell (raw mass<=1/r), imposing strict proper comparison; if empty set W=0, zero contribution. Thus
  b0=E retained payer b >= 1-gamma-eps/2-h L0 beta-1/r,
  E W<=2.
No radius concentration needed below: y_Q<=1; we pay its entire possible original radius expense explicitly. Can improve by a measured row bound, not assumed.

## 3. Exact normalized-bank reference cancellation

Form nominal actual-cell substitution using chosen quotient signs, unchanged cell contents. Its cograph-rank optimum factorizes exactly (CP01). For any feasible repaired nominal price a' on that graph, write Rnom=sum d ln(a/a'). Cograph cells give internal D_cog=H. Outside Y singleton. Therefore
  W Lc(Q,opt)>=sum_ret d_i[s ln(1/d_i)+ln q_i]+sW ln W-xi W ln y_Q
                    + (1-s)sum_j W_j H(d_{C_j}/W_j) - Redit - Rnom.
For payer y d_y=c_y/r, combine its entropy plus recovered internal entropy:
  sum_{y in C_j} d_y ln(r q_y/c_y)+(1-s)W_j ln W_j.
With <=r nonempty cells, sum W_j ln W_j>=b ln(b/r). Payer total >=b[s ln r+(1-s)ln b]-sum_T d_y ln(c_y/q_y). Outside Y is EXACT original prior, so full Euler (298.1) gives a(eta-xi ln p-xi)+xi pi(S) for S=retained outside, a=m(S)<=1. Lower bound this by -xi(1+ln p). Also s W ln W>=-s/e (Euler's number here), and -xi W ln y_Q>=0. For the payer penalty, E sum_ret d ln(c/q)<=sum rho ln_+(c/q). Let G=E_rho ln(c/q)>=0. Old q feasible on actual Y implies E_rho q/c<=1, hence E ln_+(q/c)<=1 and E ln_+(c/q)<=G+1. Actual proper owner comparison on Y gives
  G<=s KL(rho||m)+xi(1+ln p)
by dropping favorable terms -eta, -xi p E_rho theta, xi ln y_Y<=0. This is measured original one-rank bound, not a local transfer assertion.

Since Q actual allowed proper, W Lc(Q,opt)<=0. Jensen on b ln b proves necessary
  **E Rnom >= G0 :=
    b0[s ln r+(1-s)ln b0] - s KL(rho||m)-2xi(1+ln p)-1-s/e-E Redit.** (298.5)
This is the COMPLETE original reference bill. In contrast with R297's stable cells on u/v owner, there is no opposing price term ln(1/v) and no requirement old m(Y) polynomial. All donated Y mass above its old mass is paid by local cograph gain G (bounded by original AP-relative entropy), and cell entropy recovery. We did not maximize on a different global graph score.

## 4. Actual nominal discrepancy conversion with exact AP cap

For nominal-compatible (cograph) packet J, each actual cell intersection and outside-Y part is old edited compatible, so repaired a(J)<=r+1. Apply linear repair as CP04, with one a; conflict graph includes all edges where actual edited sign disagrees with literal chosen quotient, because deleting endpoints covering discrepancies leaves actual cograph. General fractional matching half-cover gives real disagreement flow mass Rlin/2 per mask, total incident load<=d_i. Price mixing with a/(r+1) costs
  Rnom<= W[-ln(1-tau)] + Rlin ln((r+1)/tau).
Taking expectations and (298.5),
  **E Rlin>= [G0+2 ln(1-tau)]_+ / ln((r+1)/tau).** (298.6)
All discrepancy edges between DISTINCT cells, at least one endpoint in actual Y; no discrepancy across edited X–T (each x singleton, uniform opposite bit), so each extracted sign is OLD real graph sign.

For y in T,z outside Y, per-mask pair<=m_z, average <=m_z Q_y<=L m_z m_y^(1-Bs). For y,y' assigned DIFFERENT first packets, event probability <=r(r-1)(rho_y/c_y)(rho_y'/c_y') by independence of actual distinct samples; per-mask pair<=c_y/r. Thus average <=rho_y (r-1)rho_y'/c_y'<=D L m_y^(1-Bs) m_y'^(1-Bs). Unaries <=m or rho. Divide by C_cap=max(1,D,L,DL), split by actual sign (factor 2); one sign has true full/unary AP mass
  **[G0+2 ln(1-tau)]_+ / [4 C_cap ln((r+1)/tau)].** (298.7)
Total sublaw convention mass<=1 follows from E W<=2 and incident loads, or divide by two harmlessly. Exact same physical masks and reps pay all receipts.

## 5. Explicit extreme-age regime, and the remaining barrier

Suppose rho supported on ages A_min<=ln1/m_y<=D_A A_min with fixed D_A>=1 (true grade or fixed ratio log-age block). Let Hage=s A_min. Then KL<=ln D+B0 D_A Hage. Choose fixed C>4(B0 D_A+1), r=floor(exp(C Hage)), B>B0+1+C plus fixed margin, gamma small, and cap L polynomial to absorb D/(gamma K) if D polynomial in p (if D is grade-power, enlarge B by its fixed exponent). For s->0 first tiny mask condition holds whenever ln D=o(A_min), gamma polynomial, and r rho/c<= exp(-[1-(C+B0+1)s]A_min+ln(D/(gamma K)))=o(1). AP condition as above. If
    s Hage >> 1+xi ln p+s ln D,
with beta superpoly and measured repair/allowedness losses negligible, then b0 near 1 and (298.5) gives G0>=c s ln r (some fixed c>0). Choose tau small and ln((r+1)/tau)<=2ln r; (298.7) gives >=c' s/C_cap (polynomial p in hard window if D,L polynomial). This solves the age and balanced-rank gain calculation for the ALTERNATIVE owner, with normalized arbitrary narrow Y. Not enough to close prescribed pair: the induced quotient necessarily incurs substantial old AP discrepancies off the edited X–Y interface, which need a structural impossibility or a genuine direct required-pair reroute. Degree changes in blue edit already paid by worst-case radius so no off-sign assumption. If D grows superpoly in p, the output is correspondingly grade-power, not claimed p-polynomial.

The original R35 u/v owner cannot use this directly: a local stable (or cograph) price replacing product u*v has a separate factorization gap. No identification of the two objectives. General EH/NRW OPEN.