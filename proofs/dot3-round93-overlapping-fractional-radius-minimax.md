# Round 93 — Fractional overlapping representative cells and one common active-row certificate

**PARTIAL / Narrow-role width OPEN.** R92 optimized the radius on a fixed disjoint array, so its balancing row law could vary with the particular sampled array. This round gives a fractional overlapping-cell minimax, and IMPLEMENTS its chosen biases by independent actual selection, discarding collisions, and conditioning on original row labels. No union bound over the number of possible active rows and no claim that overlapping cells can be contracted simultaneously. The exact dual now balances the entire prescribed overlapping stock with ONE actual row probability. A sufficiently large defect gives a positive original radius-credit receipt on the chosen physical disjoint subarrays. It is not yet a proof of required-sign return.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 a38ff037c9d926e9866a1a5aac1450bacc95238f; Astra ecf48ad81dbc9edee5c2f08eca4e3cd4695d16. Inputs R92 radius credit, R85 true discrepancy packing and original deletion loss. Work solely on Narrow-role width.

## 1. Fractional selection of overlapping real cells; exact dual

Use original full score eta>0 and original proper comparisons, old atoms m, original active prior pi, y=1/p bounds original sparse positive open rows and max atom. Let F be ANY finite family of actual subsets C of original V of sizes between 2 and a fixed h, with c_C=mu(C)<=a<=y (a=max c_C). A cell may be a genuine record's set of physical labels; record tags can be kept if the same set occurs more than once. We allow all overlaps. Given deterministic activation rates 0<=t_C<=1, define
    ell=max_z sum_{C containing z} t_C,
    Q=sum_C t_C c_C = sum_z m_z sum_{C containing z}t_C <=ell,
and assume ell<=1/(2h), Q>0. For every cell choose a probability q_C on its genuine old labels with q_C(v)<=2m_v/c_C. The hypothetical expected row (before collision removal) is
    d_t(z)=d_mu(z)+sum_C t_C [c_C sum_{v in C}q_C(v)G(z,v)
                                      -mu(C intersect N(z))]. (93.1)
This expression includes all cells, even those containing z; at this stage it is not an actual quotient. Set y_f=min_q max_{z in V}d_t(z), Delta_f=y-y_f. At unbiased choices d_t=d_mu, so Delta_f>=0. Under ell<=1 the expression is nonnegative, since the total subtracted mass from any label is <=its original atom. Define for any one actual probability nu on V,
    A(v;nu)=sum_z nu_z G(z,v),
    bar A_C=E_{mu_C}A,
    L_C(nu)=min_{q_C<=2 mu_C} E_{q_C}A,
    MAD_C=E_{mu_C}|A(v;nu)-bar A_C|.
Unlike R92, A uses the FULL literal row probability, without excluding each cell: this is essential for (93.1).

**Theorem 93.1.** Exact finite LP minimax:
    Delta_f = min_{nu prob on V} [
             sum_z nu_z(y-d_mu(z))+
             sum_C t_C c_C (bar A_C-L_C(nu))].          (93.2)
The minimum attained; as R92, MAD_C/2<=bar A_C-L_C<=MAD_C. In particular there is ONE actual nu_* with
    sum_z nu_*(z)(y-d_mu(z))
       + (1/2) sum_C t_C c_C MAD_C(nu_*) <= Delta_f.    (93.3)
If Delta_f=0, a single probability on original saturated sparse open rows balances incidence A exactly within ALL positively activated cells, regardless of intersection. The converse follows by (93.2). This common law is not assumed to be pi, the original stationarity active law.

Proof. Test every original row, write max as max over its probability nu. Minimax between two compact convex domains with bilinear (93.1), equivalently finite LP duality, gives y_f=max_nu [E_nu d_mu+sum_C t_C c_C(L_C-bar A_C)]. Subtract from y. R92's centered sign choice under cap 2 and upper absolute-deviation bound apply on each actual mu_C. QED. No optimizing over separate disjoint arrays or commuting min and an uncontrolled average of their minima.

## 2. Implement the fractional selection by true disjoint physical cells

Take q attaining y_f. Independently for each actual cell draw Bernoulli I_C with probability t_C, and independently draw its actual representative R_C with law q_C (used only when selected). Discard EVERY selected cell intersecting some other selected cell, keeping the remaining disjoint cells as nontrivial cells and all remaining labels singleton. Discarding a selected cell means not contracting it, NOT deleting any original label. Let R be sum of c_C for selected discarded cells; it can overcount overlapping mass, intentionally an upper bound. Let G_t=sum_C t_C g_C, g_C=c_C[D(C,mu_C)-sH(mu_C)]>=0 as in R85.

Conditional on selecting C, collision chance is <=sum_{D!=C:D intersects C}t_D<=h ell. Thus expected total kept gain >=(1-h ell)G_t and E R<=h ell Q. Also
    E[R | I_C=1] <= h ell Q + a(1+h ell),              (93.4)
because all intersecting other cells have total activation rate <=h ell, each mass <=a; nonintersecting cells have unchanged collision probabilities; own possible discarded mass <=a. This proof works also if some t_C=1 or 0 (conditional statements needed only on positive probability). For any r0>0 the global failure event R>r0 has probability <=b0 and its conditional probability given I_C=1 <=b1, where
    b0=min(1,h ell Q/r0),
    b1=min(1,[h ell Q+a(1+h ell)]/r0).
The second controls expected loss of the selected gains, even if G_t very small: sum over each C with factor t_C g_C b1. No need an absolute gain bound times the global failure probability.

For each actual original label z form the unaltered random expression
    D_z=d_mu(z)+sum_C I_C[c_C G(z,R_C)-mu(C intersect N(z))].
Its expectation d_t(z)<=y_f. Each independent summand lies in [-c_C,c_C], has variance <=t_C c_C^2, so total variance <=a Q and centered summands bounded by 2a. For d>0 set
    beta=exp[-d^2/(8 a(Q+d))].
An elementary centered exponential estimate gives Pr(D_z>y_f+d)<=beta (use parameter d/[4a(Q+d)] and exp(u)-1-u<=u^2 for |u|<=1). Moreover conditional on I_C=1,R_C=z, remaining variables are independent with the same variance bound and the fixed summand changes the unconditional mean by at most 2a. Hence
    Pr(D_z>y_f+2a+d | I_C=1,R_C=z)<=beta.               (93.5)
This is valid even when cell labels overlap; the I_C,R_C draws, not physical vertex roles, are independent.

On the global success event R<=r0, use the actual kept disjoint partition. For ANY actual surviving representative or singleton z its true untrimmed pushed open row equals
    d_mu(z)+sum_{C kept}[c_C G(z,R_C)-mu(C intersect N(z))].
If z is itself the representative of a kept cell, its own first term in the sum is zero (no loop), correctly deleting its former internal degree. Thus this exact row differs from D_z by <=R, the sum of absolute contributions from discarded cells. In this success event delete every actual kept cell (or singleton) whose selected representative z satisfies D_z>y_f+2a+d. This set B consists of whole actual retained partition elements. All remaining rows only decrease; their unnormalized pushed degree <=y_f+2a+d+r0; largest pushed atom <=max(a,M0). Define
    rho=max(max(a,M0), y_f+2a+d+r0).                    (93.6)
Any resulting true quotient of nonzero retained old mass w has radius <=rho/w. Not rho itself after normalization.

Expected deleted original mass, defining B empty on failed trials R>r0, obeys
    E mu(B)<=beta(1+Q),  E pi(B)<=beta(1+ell).          (93.7)
For singleton labels use the unconditional tail bound (no need to condition on singleton survival, simply upper bound its indicator). For selected cell C use (93.5) conditionally on its true drawn rep, multiply by t_C c_C or t_C pi(C), bound kept/high-row indicators by these upper bounds. Sum gives beta Q for old mass and beta sum_C t_C pi(C)<=beta ell for old active mass. Likewise expected loss of selected g_C to bad-row deletion is <=beta G_t. We never replace original pi by nu_*.

## 3. Physical receipt with additional radius credit

**Theorem 93.2.** Suppose rho<y in (93.6) and put L=eta+xi log(y/rho)>0. Then on the actual successful retained arrays there are true error-edge packing receipts of the R92 type, with expectation (zero on global failed trials)
    3 |b| >= (1-h ell-b1-beta)G_t
           +[1-b0-beta(1+Q)]L
           - beta[s(1+Q)+xi(1+ell)].                    (93.8)
All derivative/price terms originate from ORIGINAL optimizer comparisons. Optional mark prices are R92's old deletion prices plus L times actual mass of their deletion closure. In particular every exterior singleton tester (outside ALL potential cells) has total unnormalized expected receipt <=T_z+L m_z. For literal source cell C, chosen actual r in C, nonrep x in C, tester z outside C, the pushed true distinguishing triple satisfies
    b(C,r,x,z) <= 2(1+2ell) t_C (m_r/c_C) F(m_x,m_z),   (93.9)
    sum_z b(C,r,x,z) <= t_C q_C(r)(T_x+b_x+L m_x),
where b_x is the R85 nonrep local-gain-loss tariff of that actual cell. This is not a native cap.

Proof. Work on each actual success trial. Use its genuine kept disjoint partition and actual bad-cell deletion, as in R92. Its actual selected quotient with optional closures is proper if there is at least one kept nontrivial cell or any deletion. If neither exists, the full original graph would have radius <=rho<y, impossible by actual row/atom bound; so this case cannot occur on a successful trial. If after deletion w=0, the zero residual case in R92 applies. The signed radius comparison (92.6), optional closure loss of wL, and true R85 error-packing dual give on that trial
    3 M_E >= G_surv+(1-mu(B))L-T(B).
Here G_surv is gain of kept cells outside B, T(B)=s mu(B)+xi pi(B). Average only successes, using E G_surv>=G_t(1-h ell-b1-beta). The constant credit term has expectation at least [1-b0-beta(1+Q)]L. (93.7) pays T(B), proving (93.8). No fictitious quotient of overlapping cells ever compared, and gain lost in failed trials is measured by b1 not implicitly kept.

Push the same actual packing to its genuine R84/85 directed triples, with a retained cell C tagged by its original activation. A direct tester z has the one-edge resource F(m_x,m_z); conditional on C selected and R_C=r its contribution is <=F, irrespective of how other cells kept. For indirect cases, tester z is the true representative of some OTHER actual kept cell D containing z, chosen with activation t_D and q_D(z)<=2m_z/c_D independently of C,R_C. Its shared leaf tariff F(m_x,c_D) satisfies (m_z/c_D)F(m_x,c_D)<=F(m_x,m_z) by concavity. Sum over all potential such D; total t_D<=ell for this actual z. Even though actual keeping/deletion is dependent, removing those conditions only increases this bound. Direct plus indirect cap at fixed source tag t_C q_C(r) is thus <=(1+2ell)F, giving (93.9). Per-source usage bounded by its actual augmented vertex price. Exterior singleton tester always uses original actual vertex price T_z+L m_z, hence its shared expected cap. QED.

The bound uses old L-credit rather than assuming it free. It does not assert pooled normalized receiving capacities after dividing by c_C or g_C. No eligibility inference: actual tester can lie outside original assigned banks or have a wrong bit.

## 4. Application to an entire wide grade of an overlapping real master

Let P be a genuine proper-capped master of mass a0>=p^-A0 on h disjoint actual role banks, P_I<=p^A prod m^{1-ds} for all proper nonempty projections. Can be its actual cover-avoiding stock. For each true row r let C_r be its set of physical labels (uniquely identifies row in disjoint banks), c_r=sum m. Grade by cell mass a_j=h M0 exp(-j/s), atoms of cell mass in
    a exp(-1/s) < c_r <= a.
Discard grades of source mass gamma<a0 a^s. Their total mass <=a0 (h M0)^s/(1-e^-1)=o(a0), so collectively keep almost all the actual master without assuming s^-1 polynomial. Work on EACH retained grade. In the hard regime a<=hM0, M0<=p^{-(1-o(1))/s}, so s log(1/a)>=(1/2)log p eventually, giving exp(1/s)<=a^{-2/log p}.

Use ENTIRE grade stock as possibly overlapping cells, putting
    t_r=a^{3/4} P(r)/c_r.
This inverse-cell-mass activation makes t_r c_r EXACTLY proportional to P(r) despite arbitrarily broad age grades. The fractional selection is valid eventually: since for each real label z appearing in this grade m_z<=a,
    sum_{r containing z} t_r
       <= a^{-1/4} exp(1/s) p^A m_z^{1-ds}
       <= p^A a^{3/4-ds-2/log p}=ell_bound=o(1).
Thus every activation <=1. Also
    Q=a^{3/4} gamma,   Q/a=a^{-1/4} gamma
       >= a0 a^{-1/4+s}>=p^-A0 a^{-1/4+s}.
In particular Q/a>=a^{-1/8} eventually uniformly since a=p^{-omega},s->0. This deliberately uses a large activation multiplier depending on the grade, NOT the fixed polynomial private-array alteration of R82. We do not require complete isolation of mixed records; only disjointness of ACTUAL retained cells. Hence no new full-width assumption, no s^-1 restriction, and no misuse of R82 marks.

Choose any fixed polynomial scale epsilon=p^-B with B>0.

- **Flat fractional case** Delta_f<=epsilon Q. The exact common dual (93.3) yields one actual row law nu_* with
      E_{nu_*}(y-d_mu(z))<=epsilon Q,
      (1/gamma) sum_{r in grade} P(r) MAD_{C_r}(nu_*)<=2epsilon. (93.10)
  This uses t_r c_r=a^{3/4}P(r) EXACTLY, not comparable old cell masses. It is a true averaged balance on the ENTIRE overlapping grade, not a row law depending on a sampled array. By Markov it balances most grade records at the corresponding threshold. Its variation is weighted by old within-cell atoms; it does not assert equal unweighted influence when one role has tiny relative cell mass. Its near-active probability is actual but may differ from pi.

- **Non-flat fractional case** Delta_f>epsilon Q. Set d=r0=epsilon Q/8. Since Q/a>=a^{-1/8} and a=p^-omega, eventually 2a<=epsilon Q/4. The arguments in (93.6) give rho<=y-Delta_f/2 (largest atom/cell is much smaller than y; Delta_f<=y). Thus L>=eta+xi Delta_f/(2y). Here h ell=o(1), b0,b1=o(1) from ell_bound and a/(epsilon Q), and tail beta<=exp[-c epsilon^2 Q/a] is o(Q p^-D) for every fixed D, since Q/a>=a^{-1/8}, a=p^-omega. This follows even for extremely fine grades without converting 1/s into a fixed p-power. Equation (93.8) gives
      3|b| >= (1-o(1))(G_t+eta+xi Delta_f/(2y))
                    - o(Q p^-D)                    (93.11)
  for any fixed D. This is a genuine extra radius-credit lower bound, although xi itself can be arbitrarily small: we do not claim a polynomial credit unless its actual scale supplies one. Formula (93.9) gives the tag invoice on the original grade.

The mass of all retained grades is (1-o(1))a0. Thus the fractional optimizer dichotomy applies on almost all original master mass, without requiring the same common dual law at different grades. General fractional Theorem 93.1–2 does not need any grade assumption. The scaling here controls selection and row concentration; it does not itself put the resulting normalized receipt under all original atom-power projection caps.

## 5. Remaining gate

The precise gain is a **common** near-active dual on an entire overlapping reached grade rather than just separate duals on sampled arrays, OR a real original-score radius credit enforced through disjoint physical representative contractions. This is a valid new route for the full optimization side. It does not exclude flat duals for arbitrary H. A disjoint active spike sees none of the source cells and balances the entire family, exactly Delta_f=0 even after arbitrary fractional selection; such R86/R87 fixtures fail the full owner but demonstrate why activation alone does not force gain. Also the nonflat credit receipt may be ineligible or too expensive to turn into a legal atom-power replay (R86/87). The first open implication remains that arbitrary fixed H and the exact full owner force paid REQUIRED-sign source-bank replay or strict original comparison; now testing a single common near-active balance of all source rows of a reached grade is a precise alternative. No Narrow-role width or general EH closure.
