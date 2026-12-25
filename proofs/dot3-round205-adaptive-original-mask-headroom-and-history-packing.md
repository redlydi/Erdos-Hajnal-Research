# DOT-3 R205 — Adaptive real masks, entropy of the original history, and one simultaneous two-rank packet invoice

PROVEN exact same-owner conditional-history comparison and packing theorem, extending the R203 CP03/10 fixed-deletion headroom to genuine adaptive deletions with variable measured density. General EH, NRW, Strict Overlap and Cyclic Consistency remain OPEN. No new partner commits since R204 (Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 ff86600be32c6e64aedc8858e89914579786cfef, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9). No new workers this scheduled run. Builds on explicit audit62 adaptive comparison from R203, with quantitative Renyi tails and a single joint LP. No R35 score transfer.

## 1. Physical adaptive-mask exponential headroom

Use EXACT old R64 carrier, original m,u,v and original T_F of R159.1. For a real deletion F with X outside F write b_w(X,F) for maximal old weight w of a TRUE compatible packet through X avoiding F, w=u or v. Put d(X,F)=-log[b_u(X,F)b_v(X,F)]>=0. R203 (203.8) gives the original exponential moment
  sum_{x outside F} m_x (exp(d(x,F)/S)-1) <= T_F/S.
F=V has empty row, no actual source. F=empty uses T_F=0.

Let P(x,z) be any actual probability law of root x and retained history z, and F_z a genuine history-determined deleted stock. Assume x notin F_z on all positive P records. The law of z is P_Z. The auxiliary product r(x,z)=m_x P_Z(z) is a REFERENCE, not actual independent root/history. Define
  A=1-E_{P_Z} m(F_z)+E_{P_Z} T_{F_z}/S,
  C=E_{P_Z} T_{F_z}/S.
On actual admissible roots, exponential test has total reference integral <=A; Gibbs/log-sum with reference restricted to x outside F_z yields
  E_P d(X,F_Z) <= S[D(P||m×P_Z)+log A]
               = S[D(P_X||m)+I_P(X;Z)+log A].          (205.1)
If F itself is the only used history it suffices to bill I(X;F), with F the actual deletion set (data processing). There is no independence of actual masks. A>0 since legal P exists with positive old atoms. Formula (205.1) is exact up to the true R159 upper bound. In particular a genuine constant mean rank headroom deficit would require an original mutual-info/prior tariff of order 1/S unless the measured deletion budget already pays it.

For any a>0, reference probability of x outside F_z and d>=a is <=C/(exp(a/S)-1) by the actual headroom. For s_r>1 put L_r=(E_r (dP/dr)^{s_r})^{1/s_r}; Hölder on the same true event gives
  P[d>=a] <= L_r [ C/(exp(a/S)-1) ]^{1-1/s_r}.          (205.2)
In the special case C=0, headroom deficit is zero P-a.s. No row-point conditional domination required for (205.1), and (205.2) needs only measured Renyi moment on this joint actual history. Neither bound asserts a fresh rank budget under a different optimizer.

## 2. Variable adaptive mask tariff on the ORIGINAL star

Use R203 CP10 original fixed-reference form with actual q-star:
  T_F=ell(F)-(xi/q) Pr_star(N_F>=1),
  ell_y=S m_y-c*lambda_y-(zeta-chi)/n,
  c*=c-xi(1+1/q)>0.
For each actual history choose ONE deterministic genuine star position Z* (fixed position also works); on COST-FREE stars N_{F_z}=0 define
  h_z(y)=ell_y-(xi/q)Pr_star(N_{F_z}=0,Z*=y)>=0.
Then for every actual common tester set B,
  T_(F_z union B) <= T_{F_z}+sum_{y in B minus F_z} h_z(y)
                 <= T_{F_z}+sum_{y in B} h_z(y).        (205.3)
This is the actual single-fee old-star hit argument, not summing over independent new stars. Every coefficient calculated from the SAME original m,lambda,u,v. It need not be constant across z.

For each history choose any genuine density threshold D_z>=0. Retain the ACTUAL sublaw P^0(x,z) of P on x notin F_z and P(x|z)<=D_z m_x. If D_z=0, that history is fully removed. Let g=mass P^0; all original caps and actual legal history signs retained. Define measured aggregate old loss and tariff
  B0=E_{P_Z} D_z T_{F_z},  H_y=E_{P_Z} D_z h_z(y).
These use the ORIGINAL history marginal even if the retained history weights change; this is important. One may choose thresholds after observing physical realized masks, not falsely equate actual conditional prior density to the unconditioned marginal.

## 3. TRUE one-LP joint packing along retained adaptive histories

Fix 0<t<1, kappa=t^(-1/S)-1>0. There is a genuine sublaw Q(x,z,J_u,J_v) with root/history marginal <=P^0, both actual compatible packets through x avoiding F_z, their old rank product>=t, and common intersection exactly x. It has mass at least
  [g-B0/(S kappa)]_+.                                  (205.4)
Each of the two signs' aggregate old-price occupations at real y at most
  2 [P^0_X(y)+H_y/(S kappa)].                           (205.5)
This holds for arbitrarily many overlapping adaptive deletion masks and extreme original ages; no product assumption for the true (x,z) law. No separate independent existence statements substituted for one common pair of packets.

Proof. Literal finite LP with rows P^0 and weighted stable and clique occupation columns as in CP10, but record set additionally includes z and actual requirement avoiding F_z. Nonnegative dual alpha_(x,z),beta_y,gamma_y satisfies
  alpha_(x,z)+sum_{J_u}u_y beta_y+sum_{J_v}v_y gamma_y>=1
on every allowed actual record. For r∈(0,1), take one common physical tester cut B_r={beta>=r/2} union {gamma>=r/2}. If alpha_(x,z)<1-r, either x∈B_r or no allowed joint packet pair avoids B_r. In latter case product of maximal old weights through x outside F_z union B_r is <t, else choose genuine maximizers to violate dual (both old ranks<=1). For each z, retained law has P^0(x,z)<=P_Z(z)D_z m_x. Hence actual mass of such small-alpha records with x notin B_r at most
  E_{P_Z} D_z T_(F_z union B_r)/(S kappa)
    <= [B0+sum_{y in B_r}H_y]/(S kappa).
Small-alpha inside B_r costs at most P^0_X(B_r). Integrate r over (0,1), union threshold on each beta/gamma contributes at most 2 min(beta_y,1) or 2 min(gamma_y,1) (bound by 2 times coefficient directly). Thus any dual objective at the stated columns is >=g-B0/(S kappa). Strong finite LP duality yields (205.4)-(205.5). Literal pair of stable and clique packets through x intersects exactly in x in any simple graph, regardless of masks; all other historical collisions are excluded when their labels belong to actual F_z. No product of actual packet marginals. No implicit requirement that a packet's exterior labels have guards unless those are tested in the legal stock.

Example of variable density choice: suppose every mask tariff T_{F_z}>0 on measured histories. Set D_z=T_budget/T_{F_z}, so B0<=T_budget and the row loss is exactly P{P(x|z)/m_x>D_z}. Histories with T_F=0 may use arbitrarily large finite D_z encompassing their true conditional finite stock, adding no deletion loss to B0. Column tariff H_y is still a genuine measured quantity and may be large on zero-cost masks; no artificial uniform cap. When D_z bounded by a fixed age-power and the original h_z(y) bounded by a fixed multiple of m_y from actual reference comparability/star hit, H_y is bounded by an inverse-age-power times old m_y. When the measured D_z T_F budgets are small, one pays much less than replacing D_z by a global maximum and charging every mask equally. This is useful for histories of varying depth.

## 4. Bridge to supplied histories, and limitation

In a truly paid proper face (x,z) with ordinary cap L m_x prod_{i in z} m_{z_i} and actual P_Z, discard only those histories P_Z(z)<delta prod m_z (old mass <=delta by summation). On retained histories D_z<=L/delta is valid, but variable measured D_z may be markedly smaller. For an original legal weak x,y history and F_z containing physical other-role labels or forbidden stock, (205.4) supplies one law of old stable/clique packets through that same retained root, with all forbidden actual masks respected and no repeated guard price payment. It can be applied successively along a predetermined finite schedule if every newly imposed mask has the measured original tariff and actual row domination; conditional caps on newly introduced labels are NOT claimed by the aggregate columns. Thus it gives a real adaptive history-level original-price receipt, not a proof of full paid history gluing.

CP09's conditional fixed-H obstruction shows that even paid proper faces and the numerical R159 inequalities can preserve cold matching on every realized diffuse guard. The joint packets from (205.4) can still occupy foreign stock, and (205.1) can still charge large genuine I(X;Z). No implication from small headroom to a prescribed cyclic closing sign. R204 proves universal completion from repeatedly balanced true cut receipts; this adaptive packet theorem neither proves those receipts nor excludes ultraancient low-cardinal-density banks. The next step is a literal prescribed-target location/point-cap receipt from the original full positive proper-support comparison, or a full-rank contradiction using these adaptive old-price packets. All three global obstacles OPEN. Analytic audit only.
