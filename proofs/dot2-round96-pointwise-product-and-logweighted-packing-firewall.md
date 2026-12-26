# R96 CP02 — actual two-sign rooted packing firewall; no logweighted ultraancient escape
Status OBSTRUCTION to the proposed R113 natural independent-mask small-all-packet-cut sufficient condition in the hard regime. NOT a counterexample to R35 or EH; no universal CC proof. This settles a negative methodological question rather than adding another assumed joint-gluing condition.

Inputs: same original R35 LOG as CP01 2eac06f2f69dd3d8c977123e6a4d5c4bcd8668f5; Dot3 R237 7b594b8b1c670ebc06a59b54809d9a16449003d1 exact finite local dual, actual rooted rank product and IPW mask; Dot1 R113 CP01 26dd3a7a74dbaefd0d7b5d7945f95e0cbb42f948 original fractional all-witness tariff. Ancient lane originated pointwise strengthening; root integrates a log-weighted source rather than an age-bin restriction.

## 1. Pointwise minimax at arbitrary actual prior, exact old price product

On a real support S with strictly positive probability sigma, let C_w(S) be the actual compatible old incidence polytope, empty packet allowed. Claim that there exist ONE pair of actual incidence references r_u in C_u(S), r_v in C_v(S) such that at EVERY x in S
  r_u(x) r_v(x) >= exp(-eta 1_{S=V}) (u_x v_x) sigma_x^(2-s).

Proof: apply finite convex minimax exactly as R237 §1 to the function, affine in probability rho and convex in references,
  E_rho log[(u v) sigma^(2-s)/(r_u r_v)].
At fixed rho its minimum is G_u(rho)+G_v(rho)+E_rho log(uv)-2 E_rho log rho+(2-s) E_rho log sigma. By actual original score comparison,
  G_u+G_v + E_rho log(uv) <= eta 1_{S=V} + s E_rho log rho + xi log y_rho
  <= eta 1_{S=V} + s E_rho log rho.
This also holds for proper support of rho inside full S. Thus the fixed-rho min is at most eta 1_{S=V}-(2-s)D(rho||sigma)<=eta 1_{S=V}. Minimax gives the pointwise claim; zero references handled by mixing positive singleton reference and taking compact limit as in R237. No activity term or common K lower floor needed. This is stronger at measured individual old prices than the uniform R237 bound.

Select the SAME physical root X~sigma and independently condition each actual packet witness on containing X. Exactly R237 (237.7), for any fixed 0<theta<1/2, delete bad records where either old rank w(I_w)<theta r_w(X)/sigma_X. Total surviving mass≥1-2theta, same root marginal≤sigma, and throughout
  u(I_u) v(I_v) >= theta^2 exp(-eta) u_X v_X sigma_X^(-s).
The two actual packets intersect only at X, all internal signs genuine. Cross signs are still unspecified.

## 2. Arbitrary physical source, variable native mask, exact all-face cap

Take ANY probability tau on original labels, not necessarily comparable to m. Independently retain x with probability q_x>0. Put Z_x=tau_x 1_R/q_x and g=sum Z; E g=1 and Var g≤a=max tau_x/q_x (sum variances, since sum tau=1). Restrict 1/2≤g≤2; g-weighted bad loss≤4a (same proof as R237 §5). Apply §1 on actual retained support with sigma=Z/g, mix its sublaw with mask probabilities weighted by g. This yields an actual sublaw Q of mass≥(1-2theta)(1-4a) and root marginal≤tau. For every root x and fixed distinct nonpivot set J,
  Q(X=x,J subset I_u union I_v) ≤ tau_x prod_{y in J}q_y.
Indeed a record requires every listed physical label on the same mask and its g-weighted root marginal≤tau_x 1_R(x)/q_x. No conditional independence of packet memberships used. On every record
  u(I_u)v(I_v) >= theta^2 exp(-eta) (u_xv_x)(g q_x/tau_x)^s.

## 3. Exact obstruction to R113's proposed small logweighted hit invoices

Let L_w(x)=ln(1/w_x), L_x=L_u+L_v, I=sum m L>0. In the main hard window s ln p >> ln(1/s), in particular sP→∞, P=ln p. Use the actual natural retention q=C m/min(u,v) from R113 with C=p^A≥1, valid q≤1 by original floor/atom assumptions. Use **LOG-TILTED source** tau_x=m_x L_x/I, not ordinary prior m. This is a legitimate arbitrary prior in §1, and is precisely what prevents huge old logs from concentrating on a tiny omitted root set. Indeed
  max tau_x/q_x = max min(u_x,v_x) L_x/(CI) ≤ 2/(e CI),
because L_x≤2 max(L_u,L_v), and z e^(-z)≤1/e. Thus a=o(1), regardless of ancient ages, since I≥P-o(1) from u_x≤1/p+M. No log truncation or grade summation. Fix theta=1/10. R113 gives eta≤t M/(1-M)=o(1) (or its exact original upper bound); hence on all Q records, for r_xw=w_x^(1-s/8),
  ln[u(I_u)v(I_v)/(r_xu r_xv)]
  >= 2 ln theta - eta + s ln(g C I/L_x) + s max(L_u,L_v) -(s/8)L_x
  >= (3/8-o(1))s L_x.
Last inequality is uniform: g≥1/2, CI≥1 eventually, ln L_x=o(L_x) uniformly L_x≥P-o(1)→∞, and fixed additive terms are o(sL_x) since sP→∞. In particular use lower bound (s/4)L_x eventually.

Call a sign high on a record exactly if w(I_w)>r_xw. If not high its log excess over r_xw is nonpositive; if high its log excess is at most (1-s/8)L_w(x) because w(I_w)≤1. Therefore EVERY surviving actual record has
  sum_{w high} L_w(x) ≥ (s/4)L_x.
At each physical x and w, take the actual Q sublaw on high-w records rooted at x, divide by tau_x and project to its genuine w packet, removing the root from capacity constraints. This is a true fractional packing of the ALL-witness family of R113 at threshold r_xw: each nonpivot y has column load≤q_y by §2. Its total t_xw=Q(X=x,w high)/tau_x is at most 1 (and x with tau_x=0 is irrelevant). Consequently any true fractional hitting invoice C_xw≥t_xw by weak LP duality, including the minimum invoice in R113. Thus
  sum_{x,w} m_x L_w(x) min(1,C_xw)
  >= sum_{x,w} m_x L_w(x) t_xw
  = I E_Q [sum_{w high} L_w(X)/L_X]
  >= (sI/4)|Q|
  >= (1-o(1))(sI/5).
(The expectation is an unnormalized sublaw integral.) This explicitly constructs physical dual packings, not just an algebraic incompatibility of limits.

This closes the ultraancient log-budget imbalance left by CP01: in the full hard original optimizer the precise natural retention/relative threshold **proposed sufficient small aggregate all-packet-cut hypothesis is impossible**, not merely hard to derive from absence of H. The theorem is compatible with R113's necessary inequality; it does not contradict the original optimizer. It excludes that specific proposed route to a strict violation. It does NOT rule out every different choice of thresholds or correlated masks, or deductions forcing a distinct original score inequality. It does NOT imply global cyclic compatibility: both actual witness packets through one root still form a split union and cannot realize nonsplit H by themselves. Any viable continuation must exploit fixed-H absence across genuine multiple records, not try to prove o(s)I hit invoice at these same settings.

Independent audit of R237 and R113 PASS; detailed integration audit requested separately. All formulae original R35 LOG, no surrogate price.
