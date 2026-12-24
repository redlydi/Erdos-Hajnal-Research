# R64 — Balanced actual motif packing, relative projection caps and prime forbidden reduction
Root synthesis; Auditor independently checked the seed theorem and prime reduction. This strengthens the R64 one-bank sampler. Same R63 weighted owner, original prices and labels. All claims also apply to any model with the stated old price floor and atom hypotheses; no new graph editing.

## 1. Relative sampling, including physical old-price grades
Use the hypotheses and notation of the companion R64 minimal-forbidden motif proof. For each actual log-age bin [T_j,2T_j), one may further subdivide by multiplicative price intervals for BOTH old u and v, of fixed ratio 1+rho. By singleton floor, log(1/u),log(1/v) ≤ 2 epsilon T_j+log(1/K), hence at most C_rho(1+epsilon T_j)^2 subbins. Drop each subbin of input prior mass less than exp(-kappa T_j). Total lost mass at most
  R_rho = C_rho sum_j (1+epsilon T_j)^2 exp(-kappa T_j).
For kappa=epsilon and epsilon T→infinity this tends to zero (dyadic T_j). For any actual remaining subbin sample N_j iid from its normalized input prior as before. Collision probability bounded by 2D exp(-(1-a-kappa-2c)T_j), where c=3epsilon/delta(F), and distinct samples necessarily contain induced F. The selected roles are genuinely in the SAME old u/v grade and same physical log-age bin. All signs are actual.

More precisely, for any nonempty l-role projection J of this actual output law Q,
  Q_J(x_J) <= 2^l prod_{i in J} sigma(x_i) m_{x_i}^{-(c+kappa)}.       (64.R)
Indeed on the unique subbin containing all projected labels, the probability bound is r_j N_j^l prod(sigma(x_i)/r_j); retain r_j>=exp(-kappa T_j) and absorb r_j^{1-l} and N_j^l with the actual age inequalities. This is stronger than the absolute atom-power cap and holds for arbitrary sigma, including highly ancient mixtures.

For the R63 explicit diagonal xi=s^2, epsilon=s^3, M^epsilon<=C xi, one may alternatively use DYADIC ABSOLUTE ATOM grades e^{-T_j}/2 < m <= e^{-T_j}, T_j=T+j log2. Choose kappa=4epsilon. Without price subdivision the lost bin mass is O(e^{-4epsilon T}/epsilon)=O(xi^4/epsilon)=o(1). With old u/v grades it is O((1+epsilon T)^2 e^{-4epsilon T}/epsilon)=O(e^{-3epsilon T}/epsilon)=O(xi^3/epsilon)=o(1). All sample rank and collision inequalities remain valid. This yields same-factor-two physical atom grades, not just comparable log ages. No applicability of this explicit summed estimate is claimed on other diagonals absent its stated numerical condition.

## 2. Nearly full physical motif packing with balanced original unaries
Let fixed EH-valid F have k>=2 roles. Let sigma be any actual bank probability bounded by D m^{1-a}; choose target loss d in (0,1). Use §1 with input cap D/d, and take parameters so its guaranteed mass is >3/4. Put b=c+kappa. On the finite set of actual distinct labeled induced F tuples in the bank (restrict to one common subbin per tuple if using the grade option), maximize nonnegative law P subject to:
(A) aggregate label capacity sum_{roles i} P_i(x) <= k sigma(x);
(B) for every face J of size l>=2,
  P_J(x_J) <= L_l prod_{i in J} sigma(x_i) m_{x_i}^{-b},
  L_l = 2^{k+2}(2/d)^l.
The finite linear program has an attained optimum beta<=1 by (A). We claim beta>=1-d.

If beta<1-d let C be the actual stock of labels not saturated in (A). Total sigma mass of saturated labels <=beta, because total label usage is k beta. Thus sigma(C)>d. Apply §1 to the normalized original sigma restricted to C; its atom cap is D/d and the Q-law has mass >3/4. For fixed J of size l>=2, on every saturated face in (B), relative cap (64.R) bounds Q_J by
  (2/d)^l prod sigma(x_i)m_{x_i}^{-b}
    =2^{-k-2} times the saturated P_J.
Sum over these actual saturated face records: Q-mass <=2^{-k-2} beta. There are fewer than 2^k faces, so their union costs <1/4. Hence Q puts positive mass on an actual induced F tuple containing NO saturated label or face. Increasing P on that one tuple by a sufficiently small positive amount remains feasible (finite number of constraints), contradicting maximum. This proves the claimed near-full law.

Every unary P_i <= k sigma separately, with aggregate cap (A); all higher faces satisfy (B). Thus absolute cap is L_l D^l prod m^{1-a-b}, while unary incurs NO additional atom-age exponent. Input bank and all labels are preserved; the exact separate role marginals need not equal sigma. This LP is not claiming an arbitrary colored F hypergraph has a feasible packing: the residual-stock sampler using EH(F) is essential.

For any fixed finite sequence of these operations on actual cofibers, if the relative age trim supplies uniform conditional atom caps, use the law independently conditional on each genuine existing history (not independent unconditional roles). Faces with just one new role are dominated by k times the corresponding old real (history,source) law, including arbitrary omitted guards. Faces with >=2 new roles follow the same conditional-product cap and actual guard marginal summation as the companion R64 proof. Mass losses at most d plus actual age/history trims at each stage. The new-law quantifier is indispensable.

## 3. A direct, verified prime forbidden H reduction
Choose minimal-order H hypothetically failing EH, and use R63 owner for this H. If H has a proper nontrivial module M0, let Q0 be the genuine induced graph retaining one actual representative of M0 in H and all outside vertices; let F0=H[M0]. Both graphs have fewer vertices than H, hence known positive EH exponents by minimality (no reliance on unproved full EH or substitution theorem).

Apply §1 to Q0 on the whole actual owner, sigma=m. Its genuine induced quotient law has all roles in ONE log-age bin. Conditional on the actual outside-roles history (d0=|Q0|-1), the representative role is supported in the exact cofiber of labels with all required signs to guards; a full quotient face cap is established by §1. Because the original quotient ages all lie in [T_j,2T_j), the age budget prod m_guard >= m_source^{2d0} holds for every record, so no age-tail loss. Apply the conditional cofiber theorem to F0 with A=2d0, fixed small history threshold zeta, and sufficiently small epsilon relative to the TWO fixed EH exponents and finite role counts. It gives a positive-mass law replacing the representative by an actual induced F0 in the SAME guard cofiber. Every new-to-guard edge/nonedge is exactly the required bit because M0 is a literal module of H; all new internal bits are those of F0, all outside bits those of Q0. Distinctness follows from actual cofiber disjoint guards and sample distinctness. This is induced H, impossible. Therefore minimal bad H is PRIME. This is an independent proof of the required forbidden-graph reduction in this weighted-law framework. It does NOT prove arbitrary prime H admits the remaining mixed cross-bank placements.

## 4. Audit and scope
The relative cap was checked directly by unique labeled subbin and actual iid sampling, without relying on equality of generated marginals. Finite LP proof needs only near-full sample on each normalized residual and all projected caps, so arbitrary high-order face saturation is genuinely handled. All same-bank guards and signs are literal. The LP does not force any particular cross-bank sign; no independent gluing of separate banks follows. The prime reduction has been independently audited. General EH and arbitrary prescribed-pair NRW remain OPEN.
