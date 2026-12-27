# R291c — flexible physical prior restoration after witness deletion (one row-mixture LP)

PROVED. Adds ability to partially reduce actual unremoved passive masses to balance old active rows, not forced uniform conditioning. Exact finite convex/linear comparison and explicit dual certificate. This may pay a high active-mass cover without deleting every cold center. No universal existence of cheap balanced cover.

## 1. Physical reductions and exact score sufficient test

Original full positive R35 owner. Literal edit G' confined to active A, actual positive feasible edited u',v' with Gamma_i supported A and G=sum m_i Gamma_i. Actual compensated receiver reductions b_i>=0 in A, b_i<m_i, total R, ensure all edited red rows at subprob m^0=m-b <=old y=1/p (R289c; unrounded star R=0). Let D actual passive hit set of every edited forbidden witness, so edited graph restricted outside D allowed. Fix `rmax`<1 with R+m(D)<=rmax.

Choose any actual fractional passive mass removal f_i∈[0,1] on V\A, f_i=1 on D, sum_pass m_i f_i <=rmax-R. Set subprior w_i=m_i-b_i on A, m_i(1-f_i) on passive stock, actual total 1-r, r=R+sum m f. Its actual positive support excludes D, so the real edited induced graph is allowed even if other coordinates become zero. All original rank prices feasible after restriction. New conditional prior rho=w/(1-r). Define TRUE conservative red radius h_f=max over ALL actual edited red-neighborhood rows and atom rows of sum w_i r_i. Using all full edited centers (including removed) may overestimate actual retained radius, safe. Since w<=m^0, h_f<=y and y_actual(rho)<=h_f/(1-r).

Original Euler and true proper comparison if support proper gives
 G+eta(1-r)<= (1-r)sD(rho||m)
 +sum_{i in A} b_i[Gamma_i+xi p theta_i]+xi pi(f)
 -xi[r+(1-r)ln(1-r)]+xi(1-r)ln(p h_f).
Indeed same exact algebra as R289c/R290c with partial removal, actual Γ=0 on passive. If support full, use full max inequality omit eta. E.g. D nonempty ensures proper. Entropy <=s r, Euler receiver terms <=b_i[s ln1/m_i+ln1/K-eta], log t<=t-1, and actual h_f<=y implies
 (1-r)ln(p h_f)<=(1-rmax)(p h_f-1).
Consequently necessary for any such feasible physical f:
 **G+eta(1-rmax)<=B_round + s sum_pass m_i f_i
         +xi pi(f)+xi(1-rmax)(p h_f-1).**               (291.5)
B_round=sum_{A} b_i[s+s ln1/m_i+ln1/K-eta]. All original active price costs/cancellation exact. Strict reverse for even one actual f contradicts original optimum. No claim score allowed for full G' before cover.

## 2. Finite restoration LP

Set T_pass=V\A. After choose D, solve
 min over admissible f and H:
  C_D= s sum_pass m_i f_i + xi pi(f)+xi(1-rmax)(p H-1),
 H>=sum_i (m_i^0-m_i f_i)r_i for EVERY actual edited row r in full row list
 (f=0 on A in row formula).
All linear, finite, no row-count union bound. Chosen f means actual mass changes, not physical forbidden witness destroyed by fractional removal alone: D ALREADY hits every witness, essential. If C_D < G+eta(1-rmax)-B_round obtain strict original contradiction. When no such C_D, exact LP dual gives one row mixture.

Let P' actual full edited row hull, L=xi p(1-rmax). Real field r'∈P'. Minimax (linear compact f-set and row hull) expresses
 C_D = max_{r'∈P'} [xi(1-rmax)(p E_{m^0} r'-1)
                 + sum_{i∈D} m_i c_i(r')
                 + min_{0<=f_i<=1 on passive\D, sum m_i f_i<=rmax-R-m(D)}
                         sum m_i f_i c_i(r')],
 c_i(r')=s+xi p theta_i-L r'_i.
The inner min is EXACT fractional fill of most negative c_i, up to ordinary mass budget (tie any). Thus there is a SINGLE actual row mixture whose paid coefficient on cover D and unavoidable restorative capacity certifies failure; no separate worst row for every deleted witness. Positive/negative coefficients reflect actual row-loss benefit versus old active bill. Ignoring negative fill gives valid upper but weaker. This can be optimized at proposal stage to decide whether an old cover is cheap AFTER partial extra passive reduction, not just cost s m(D)+xi pi(D).

For no-rounding and small rmax, coefficients approximate old field difference s+xi p(theta_i-r'_i). If there are many passive labels where new row field dominates old, physically reduce their prior to decrease actual radius while paying old cost; allowed because already took witness hit set D. Whether such labels sufficient at measured score scale decided by this exact LP, not claimed universal.

## 3. Limits and relation to R291b

R291b exponential minimax is stronger for fixed allowed support if optimize rho freely. LP (291.5) gives explicit constructive OLD mass restoration with true nonnegative removals and bounded normalization. One can try fractional witness cover t_i>=0, sum_{i in E_W} t_i>=1, then choose literal D via threshold >=1/h BEFORE applying this restoration LP. Fractional cover itself is NOT allowed support: merely reducing every witness's labels partially does not remove its induced forbidden graph. Signed row coefficients can make rounding expensive, so no claimed h-factor bound for this optimized active cost. Need produce actual cover balanced against actual surviving row mixture, or derive contradiction from its failure. Direct prescribed X-Y required signs still not proved. No transfer to R142 alternate owner, no Lean. NRW OPEN.
