# Round 45 — Pooled history-labelled native folds, target lotteries, and quadratic cross-turn tax

**PARTIAL.** This is an actual original-price comparison paying simultaneous original cofibers on their own histories, OR genuinely measured history-changing returns, OR one shared exterior price expense. Off-diagonal return is not direct marked placement.

Use original R35/R42 owner, kappa=s mu+xi pi, total t=s+xi, hard M. Fix consumed sign w (conflict = required sign e, physical equality excluded); write ~=actual compatibility of distinct labels. Use [R44 fold](dot2-round44-pooled-optional-deletion.md), eps0 in (0,1), ell=log(1+eps0), c=-log(1-eps0). Let finitely many labels i index actual nominated priors sigma_i,tau_i (disjoint physical supports A_i,B_i WITHIN each label; arbitrary overlap across labels). Have actual old w-homogeneous source packet P_i subset A_i, possibly clipped, with rho_i(a)=w_a P(a in P_i)<=R sigma_i(a), gamma_i=sum rho_i<=1, R>=2. For R55/R45 clipped packets gamma_i>=exp(-g_i^e)(1-exp(-R)) by R45.2. No joint copy of sources required; arbitrary coupled or independent packet draws allowed, independent of the following actual physical randomization.

Choose fractional target ownership weights alpha_i>=0 with
    sum_i alpha_i tau_i(z)<=m_z for EVERY original physical z.    (45.P0)
Thus sum alpha_i<=1. Independently for each ACTUAL label choose red or blue fair, and assign at most one tentative target tag j with probability alpha_j tau_j(z)/m_z (remaining probability unassigned), independently of colors and packets. Actual source packet i is P_i restricted to red. Actual target bank B_i^* is physical blue labels tagged i, all these target stocks are disjoint from each other AND all red sources. This avoids illegally deleting a source label that is a target on a different history; no assumption on cross-history equality. Conditional on the entire real randomization, write source packets P_i^* and target stocks B_i^*.

## 1. One simultaneous true price feasibility proof

In each realized ticket nominate all compatible records (i,a,b) with a in P_i^*, b in B_i^*, a~b. Put gross R_iab=ell w_a m_b. For any record subset J and any actual deletion S containing its source labels and disjoint from U=union B_i^*, let
    G_b=w_b sum_{a:(i,a,b) in J}w_a  (i is unique actual tag of b),
    E_z=min(1,sum_{i,a:a conflicts z} min(1,w_a/w_z)
                 min(1,sum_{b:(i,a,b) in J, z~b, z distinct b} w_b)).
Then w'=w+eps0(G-wE) is feasible on V minus S. Proof: in EACH true actual retained homogeneous witness I, select AT MOST ONE target b in I cap U, choosing it with probability w_b (sum<=1), or no selection. When b is selected, include every nominated compatible donor in THE ACTUAL packet P_{i(b)}^*, all deleted, in one old homogeneous donor set Z. The packets of different histories may be entirely incompatible; they are never combined in this feasibility experiment. Expected donor w-weight is sum_{b in I}G_b. As in R44.3 real weighted conflict matching between Z and I pays at least w(Z)-(1-w(I)). For receiver z in I, each possible donor (i,a) is nominated with probability bounded by min(1,sum eligible b w_b), giving exactly the nested clipped expected weight w_z E_z (used receiver cap w_z and min(w_z,w_a) per true donor). Thus sum_I(G-wE)<=1-w(I). Positive feasibility follows. Since G_b/w_b<=1, concavity/chord and log(1-eps0 E)>=-cE yield the exact original deletion comparison
    sum_{J} R_iab +(1-mu(S))eta <= kappa(S)+c sum_{z outside S}m_z E_z .
Note no summation of independently feasible price changes. If a has multiple history labels it is nevertheless a single deleted physical label; selected donor set never uses an actual label twice.

As in R44.5 this cut inequality is a finite **joint nested maxflow** certificate. Each record gets supply R_iab; it connects directly to its actual source deletion node a (unlimited), or to intermediate (i,a,z) when z is a true oriented splitter (a conflicts z, z~b, distinct), cap c w_a m_z w_b/max(w_a,w_z). That intermediate has ONE outgoing receiver z cap c w_a m_z/max(w_a,w_z), grouping all targets b in its history. Each actual receiver z in U has sink cap c m_z; outside U it leads via c m_z cap to its OWN actual deletion node of sink cap kappa_z, sharing capacity with all direct source deletion charges at that address. Fix any finite cut: source-side records J force actual deletion side S to contain their sources and disjoint U. Minimize intermediate and receiver placement, giving exactly the double min in E_z, plus kappa(S). The displayed true price inequality pays every cut. Thus all gross saturates in each ticket. No flow is moved to another optimizer or fictitious history.

## 2. Average the SAME physical randomization, correct turns and off-diagonal cap

Define gamma_i as above, and nu_ij the unit native correct e maxflow between actual sigma_i,tau_j (distinct labels, not equality). For diagonal i the banks are disjoint, raw conflict product bill <=nu_ii (old w<=1), so expected gross across tickets is at least
    (ell/4) sum_i alpha_i (gamma_i - R nu_ii).
Indeed each compatible a,b is distinct; source red and target blue-tag i occurs with probability alpha_i tau_i(b)/(4m_b) independently of P_i.

After averaging entire actual ticket flows, let F_ij be the real received law on (a,z) with source history i and receiver tagged j (blue and actual). Every such arc is actual conflict a-z; additionally its original record carries a genuine third label b (blue in B_i^*) with a~b,z~b. For a≠z define true return-turn weight
    Phi_i(a,z)=min(1,(alpha_i/2)
                     sum_{b distinct a,z:a~b,z~b} w_b tau_i(b)/m_b).
Then the actual flow on each i->j has the following bounds:
    row <= ell R alpha_i sigma_i/4,
    column <= c alpha_j tau_j/2,
    arc <= (c R alpha_j/4) sigma_i(a)tau_j(z) Phi_i(a,z)/
                                         max(w_a,w_z).    (45.P1)
The row bound is its total expected record gross from source a in history i, not a sum over all targets j. The column bound holds jointly across ALL i into tag j. For the arc bound condition on source a red and in P_i and receiver z blue-tag j. All candidate b's are ACTUALLY distinct from these physical labels; their tag/color draws are independent. The incoming cap to (i,a,z) clips once by min(1,sum eligible selected b w_b). Conditional expectation bounded by min(1,expected sum)=Phi. The red/blue+tag probabilities give factor alpha_j/(4m_z), and packet inclusion weighted rho_i<=R sigma_i. This does not claim independent endpoints or independent third-label densities in the actual payment.

Let nu_ij^turn be the true unit native maxflow additionally multiplying arc cap by Phi_i(a,z) (same physical sigma_i,tau_j and actual sign only). Since R>=2 and ell<=c, divide (45.P1) by R max(ell alpha_i,c alpha_j)/4 to get a feasible such native table (when factor positive). On i=j one may ignore Phi and use ordinary nu_ii. Let Kext be the actual expected combined payment at the shared kappa sinks (source and nondesignated receivers). Always <=t. Conservation now proves
    R(ell+c) sum_i alpha_i nu_ii >= ell sum_i alpha_i gamma_i
      -4Kext - R sum_{i≠j} max(ell alpha_i,c alpha_j) nu_ij^turn.
                                                              (45.P2)
This is a genuine simultaneous original-price comparison on nominated pairs, not a transfer of an off-diagonal edge to a desired pair. A sharper off-diagonal term is the single true multi-history flow with (45.P1)'s pooled marginals, instead of summing independent maxima; the latter is an upper bound only. A source price budget for many histories is never added; one actual retained price w' was feasible.

If source packet count <=p^A fixed, direct source expense alone is p^-omega: for any genuine packet (s+xi p)K^{-1}M^{1-s} bounds its kappa mass as in R44, and union cost <=sum. For unrestricted history count only global Kext<=t is guaranteed. If target ownership is beta times the actual history weights, alpha_i=beta lambda_i, and mixture constrained by (45.P0), Jensen and exact local comparisons give
    sum alpha_i gamma_i >= beta (1-exp(-R)) exp(-sum lambda_i g_i^e).
Thus the same-history entropy atlas feeds this physical pooled comparison. A bound on the actual source gains/target mixture still required: (45.P0) can force beta to be exceedingly small for tiny cofibers. For different signs e among histories run the feasible stable and clique price changes on the SAME retained support separately (source packets sign-specific), add actual log gains before applying old comparison, and share deletion kappa once; physical receiver c m_z cap is then one per sign (not one across both signs). The formulas above with one sign need no such changes.

## 3. Quadratic cold-cluster obstruction, no repeated exterior purchase

Put d_i=alpha_i[ell gamma_i-R(ell+c)nu_ii] and u_ij=R max(ell alpha_i,c alpha_j) nu_ij^turn. Before any of the physical randomization choose active histories independently with probabilities q_i in [0,1], keeping target tag draws from the original lottery (ignore inactive tags), and sample corresponding source packets. Each valid realized subset has the same true comparison, exterior <=t. Average: diagonal income/expense survives linearly, off-diagonal only when BOTH histories selected. Hence
    sum_i q_i d_i - sum_{i≠j} q_i q_j u_ij <=4t
for EVERY q.                                                     (45.P3)
No independent flow choices are assumed; only independent selection of whole history indices before actual ticket flows. In particular any independent set of labels for the nonzero measured turn relation has total positive d_i<=4t. If d=sum_i d_i>=8t, the uniform q=8t/d gives the actual total U=sum_{i≠j}u_ij >=d²/(16t); for all d>0, q=1 gives U>=d-4t. This is stronger than one gross comparison when aggregate diagonal income dominates t. It proves many genuinely history-changing payments must exist if all nominated pairs have cold original native capacities and aggregated clipped income is high. Neither those payments, nor their conditional relay through b, are automatically desired diagonal arcs.

Measured exterior bound (optional): put A(z)=sum_i alpha_i tau_i(z)/m_z, q_z=1-A(z)/2 probability z is not a designated receiver. Outside shared original kappa charge at each z at most q_z kappa_z. Direct source contribution requires red and z in some real source packet, probability <=min(1, (sum_i P(z in P_i))/2); receiver-only expense at outside z must be one actual oriented splitter. Its expected incoming receipt is bounded by c m_z q_z times min(1, (1/2)sum_{i,a:a conflicts z} rho_i(a) Phi_i(a,z)/max(w_a,w_z)); this follows by conditioning on actual exterior status of z (marks at distinct a,b independent), applying the grouped arc caps and the per-receiver cap. Add possible direct source expense and clip by q_z kappa_z. In particular if eligible exterior receivers lie in a known collection of truly low-kappa stocks, this improves the crude Kext<=t.

## Boundary

A large same-history weighted cold cluster can now force off-diagonal **physical** splitter turns without paying all exterior labels repeatedly. The missing general assertion is that fixed H forces such a cluster with small true outgoing turn expense (or that its measured cross-history turns necessarily give forbidden H or a positive direct payment on the originally nominated diagonal). A warm off-diagonal flow is not re-entry to the fixed bank. No general EH conclusion.