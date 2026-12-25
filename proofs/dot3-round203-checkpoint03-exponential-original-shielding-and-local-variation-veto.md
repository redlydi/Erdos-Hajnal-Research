# DOT-3 R203 CP03 — Original exponential shielding, all frozen banks, and the localized R35 prior-only veto

PROVEN two exact same-owner comparisons (on separately specified owners); NRW OPEN. Activation62 and audit62 independently derived/audited the R159 headroom comparison; audit62 derived the R35 localized curvature veto. Coordinator checked feasibility, old reference and every numerical sign. Six actual Astra 6.2 MAX lanes in progress. This checkpoint does not infer a required-sign arc from shielding.

## 1. Exact exponential BOTH-rank headroom on original R64 after any real deletion

Use R159.1/159.3 for actual deletion F, d=m(F), T=V\F nonempty:
  S [sum_{x in T} m_x Lambda_x^(1/S) - (1-d)] <= T_F,
  T_F <= min(S d, E d-(zeta-chi)|F|/n+xi C_star d²),
where Lambda is the trial product price divided by original uv and all parameters are the actual R64 old ones. F empty uses T_F=0. R159 uses one real deletion and normalized original restricted reference; no additive score may be imported from R35.

For either old price w=u or v define the actual retained headroom
  b_w(x,F)=max {w(J): x in J subset T, J truly compatible for w}.
Then w_x<=b_w<=1. New prices w'_x=w_x/b_w(x,F) are jointly feasible for the corresponding rank polytope on ALL of T: if J compatible, every x in J has b_w(x,F)>=w(J), so sum_J w'_x<=sum_J w_x/w(J)=1, including singleton and arbitrary near-tight packets. Both ranks can be tested simultaneously, each under its true own feasibility. Write C_x(F)=b_u(x,F)b_v(x,F). R159 now gives
  sum_{x notin F}m_x [exp((-log C_x(F))/S)-1] <= T_F/S.     (203.8)
In particular, for ANY actual prior rho supported on T with rho<=D m and r>0,
  Pr_rho[-log C_x(F)>=r] <= D T_F / [S(exp(r/S)-1)],
  E_rho[-log C_x(F)] <= D T_F.                             (203.9)
These are old price packet existence statements for each sign separately. No joint saturated packet distribution or common physical receiver is assumed.

For two actual disjoint fixed banks A,B, B deleted for A and A for B, sum the measured contributions only:
  sum_{x in A}m_x(C_x(B)^(-1/S)-1)
    +sum_{y in B}m_y(C_y(A)^(-1/S)-1)
  <= [E m(A union B)-(zeta-chi)|A union B|/n
      +xi C_star(m(A)^2+m(B)^2)]/S.                         (203.10)
This is valid at arbitrary ultraancient widths, including order much smaller than every fixed polynomial in a global radius parameter. If m cardinal-uniform, the first two terms exactly equal (epsilon+chi)m(A union B)=3epsilon m(A union B). If actual m_A,m_B comparable, dividing by their actual widths makes the normalized exponential loss O(epsilon/S+xi(m(A)+m(B))/S) at true uniform m. No epsilon log(1/w) invoice. More generally use measured deletion T_F directly without cardinal-uniform assumption.

For k fixed disjoint banks B_i take for each i a SINGLE F_i=union of all other named banks; (203.9) controls packets through root i avoiding all other banks at once, not independently per interface. With true conditional rho_i on each history and measured rho_i<=D_i m, the exceptional fraction is bounded by sum_i D_i T_{F_i}/[S(exp(r_i/S)-1)], averaging over the same actual histories if F_i varies. No assertion of common packet across roles. For comparable tiny old widths and uniform m, each term of the normalized moment is O_k(epsilon/S+xi mass(union)/S). In the R64 hierarchy E<<xi<<s, this forces both near-saturated bypass witnesses on almost all original bank roots even if epsilon log D diverges.

This is an exact unconditional original rank-payment obligation for the residual regime. It cannot alone return the required sign: both packets may live entirely in the remaining outside stock, and no eligibility or point-cap guarantee follows by choosing a near-saturated packet. In particular no product of two bypass-event marginals is asserted.

## 1b. Aggregate physically paid near-saturated packet law via exact LP dual (audit62)

Fix one original price w, physical deletion F, and probability sigma on V\F with sigma<=D m. Fix t in (0,1), kappa=t^(-1/S)-1>0. There exists an actual sublaw Q(x,J) such that J is a TRUE w-compatible packet through x with rank >=t and avoids F, satisfying
  |Q| >= [1-D m(F)/kappa]_+,
  Q_X<=sigma,
  w_y sum_{x,J containing y} Q(x,J) <= D(1+1/kappa)m_y  for every real y.     (203.8b)
This strengthens the headroom from separate existence to one jointly paid law on actual source labels and their own actual packets; the aggregate column is an OLD price incidence (not an ordinary product cap).

Proof: for any true B subset V let X(B) contain source labels x for which every permitted packet J through x hits B (vacuous if no permitted packet). On x outside F union B in X(B), b_w(x,F union B)<t, hence C_x(F union B)<t, so by (203.8) and T_{F union B}<=S m(F union B),
  sigma(X(B)) <= D m(B)+D m(F union B)/kappa
               <= D(1+1/kappa)m(B)+D m(F)/kappa.
If F union B=V the bound follows from x in B for all sources; no empty-support score invoked. Solve finite LP maximizing total Q on literal allowed records, with source cap sigma and weighted packet incidences <=A m (A=D(1+1/kappa)). Nonnegative dual alpha_x,beta_y has alpha_x+sum_{y in J}w_y beta_y>=1 on every permitted record. For any r in (0,1), if alpha_x<1-r, every such J must meet B_r={y:beta_y>=r}, since otherwise its weighted beta sum is <r w(J)<=r. Hence the set {alpha_x<1-r} is in X(B_r). Integrate r over (0,1). Its total sigma measure integral is sum sigma(1-alpha)_+; the upper bound above integrates to A sum m min(beta,1)+D m(F)/kappa. In particular every dual objective sum sigma alpha + A sum m beta >=1-Dm(F)/kappa. Strong finite LP duality proves (203.8b).

For comparably wide pinned shores D m(F)=O(1), choose kappa fixed large relative desired deficit, t=exp(-S log(1+kappa)); t approaches 1 as S→0. No inverse-age cost in the near-saturation threshold. Actual conditional packet laws for the two different compatible signs may be glued only on a common retained source marginal, by taking min of those two measured row sublaws (loss at most sum of their deficits); no joint same-sign packet demanded across different sources. Still the packet's external labels may all be in foreign banks and the incidence cap is aggregate, not per actual (x,y). A product cap and the correct designated sign on the named receiver remain unforced. This is the strongest original same-owner packet consequence of §1 obtained so far.

## 1c. Near-saturated packet laws on the SAME arbitrary weak pair (activation62)

Let T=V\F, r0=m(T)>0, rho=m|T/r0. For either old price w let t_w be an actual local log-optimal feasible price on T at rho (a trial only). Define g_w=E_rho log(t_w/w)>=0. Apply R159.1 jointly to both local prices, use Jensen:
  g_u+g_v <= S log(1+T_F/(S r0)) <= T_F/r0.
For one sign there is a real t_w-saturated packet probability nu(J) with inclusion t_w(z) Pr(z in J)=rho_z, by the finite Nash packet hull condition (as in R173). Couple root x with packet J via t_w(x)1_(x in J)nu(J); its x marginal is rho and J marginal nu. It gives actual packet through x with conditional probability for positive rho_x. Put d_z=w_z/t_w(z)>0. Then E_rho d=E_nu w(J)<=1 and E_rho[d-1-log d]<=g_w. Keep the actual pivot x and independently thin other included labels at min(1,2/d_z). The resulting packet stays physically compatible and avoids F. Its prethin average old deficit 1-E_rho d<=g_w by Jensen. Old rank lost in thinning at most E_rho(d-2)_+<=2g_w, since for d>=2, d-2<=2(d-1-log d). Thus mean old deficit <=3g_w. Under rho the occurrence of any actual z after thinning is <=rho_z+2rho_z/w_z (pivot and separate donor cases).

For ANY actual root law sigma<=D m supported on T, use that exact conditional kernel (no new local owner). The expected sum of the two old packet deficits <=3D r0(g_u+g_v)<=3D T_F. Every actual label z has each packet occurrence <=3D m_z/w_z. The two real packets may be sampled independently ONLY conditional on the same x; one is stable, the other clique, so they intersect exactly at x. These are simultaneous old-price paid marginals, and no new-pair physical caps inferred.

In particular let Q(x,y) be an arbitrary actual weak pair law on disjoint A,B with x,y marginals <=D_X m,D_Y m. Retain the whole Q exactly, including its required sign, and conditionally draw two packets at x avoiding ALL B and two at y avoiding ALL A, using the just-constructed kernels with F=B or F=A. The genuine total old rank deficit across the four packets is <=3[D_X T_B+D_Y T_A]. For balanced normalized old priors and almost uniform cardinal masses this is O(epsilon+xi m(A union B)), even in the ultraancient regime. Their individual donor occurrences are bounded by the stated old-price caps. The original Q may be singular, and this construction preserves it rather than silently making it ordinary-product. Exterior vertices and wrong target signs remain the missing step.

## 2. Why a fixed-stock prior-only R35 curvature direction cannot close the ultraancient case

Separate **original R35** owner, y(m)=1/p with p>=5, xi,s>0 and original theta active row/atom mixture as in Grok R3 (2.1). Keep original u,v fixed. Let W be an actual stock of old mass w<=1/(2p); vary rho arbitrarily on W, holding all coordinates outside W exactly equal to m, with rho a probability. Therefore rho(W)=w and e=TV(rho,m)<=w. In the actual old winning sparse orientation all open row/atom masses change by at most e (total variation); opposite open rows originally have mass >=1-2/p as old max atom and old sparse open degree <=1/p. Thus opposite-sign closed choice remains strictly larger than the sparse orientation's bound 1/p+w for p>=5, except a tie is harmless. In detail the opposite open row is >=1-2/p-w while sparse max row/atom <=1/p+w; difference >=1-3/p-2w>=1-4/p>0. Hence at new rho the sparse orientation still wins. The true new y(rho) is at least the old active mixture expectation 1/p+q, q=E_rho theta-1/p, |q|<=e.

Exact Grok score difference at old fixed prices is
  Delta=-s D(rho||m)-xi log(p y(rho))+xi p q.
KL conditional chain rule and Pinsker give D(rho||m)=w D(rho_W||m_W)>=2e²/w. For |p q|<=p w<1,
  -log(1+p q)+p q <= (p q)^2/[2(1-pw)]
by integration (for the negative argument use 1/(1-pw) bound on the derivative ratio; positive no worse). Consequently
  Delta <= e² [xi p²/(2(1-pw))-2s/w].                     (203.11)
Every nontrivial prior-only perturbation concentrated on the fixed physical union W STRICTLY LOSES original score when
  w < min(1/(2p),4s/(xi p²+4s p)).
No assumption of common active slopes, residual complexity, or perturbation infinitesimal. This shows why even optimizing a localized Grok-type prior reweighting cannot produce the desired strict gain in a genuinely ultrathin original R35 stock. Price reoptimization or a change outside W is essential, not merely a more clever direction inside W. This theorem concerns old fixed prices and does not rule out more general price+prior trials.

Grok R3 theorem 2.2 sufficient numerical condition itself is valid; its explanatory sentence that inverse-polynomial slope and polynomial chi-square suffice generically is NOT implied: their exponents must be compared. Scalar illustration a=p^-2, sum h²/m=1, s/xi=1/log p, xi=1/sqrt(log p) has p²a²=p^-2<<s/xi, even though bounds stated in the prose hold. This is not a graph optimizer counterexample.

## 3. Audit and first unpaid step

Activation62 and audit62 both verified (203.8) from the exact R159 inequality; root independently checked exponential tail, log moment, balanced cardinal term, union-deletion interpretation. Audit62 independently derived (203.11); root checked orientation and KL constants. Actual R182 general radius normalization requires factor ell^(-(1+1/q)), NOT ell^-1 (rank62 audit); current R199–202 already use correct factor. No transfer of fixed-reference R64 headroom to R35. No Lean.

A cold same-bank relation now has simultaneous old-rank shielding witnesses at the exact original fixed banks without depending on width, and localized prior-only R35 methods have an exact negative test. Need force useful same-bank required-sign receipt from those witnesses, or a full-support joint-price trial that pays all exterior shielding. These are not implied by the comparison itself. PARTIAL.
