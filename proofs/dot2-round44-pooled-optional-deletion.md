# Round 44 — Exact original-price many-mate fold with optional physical deletion

**PARTIAL.** This is a genuine simultaneous original-optimizer inequality and physical transshipment, substantially stronger than summing rooted invoices. It does not force a prescribed bank when all the new true budgets still fit.

Use the original owner of R42, R43 and [Dot-1 R65](https://github.com/redlydi/Erdos-Hajnal-Research/blob/91c5417acbca21d7efc303415eacc920be734d6d/proofs/dot1-round65-final-original-rank-contradiction.md). Old probability m, active probability pi, kappa_z=s m_z+xi pi_z, eta>0. For every nonempty proper deletion S with r=1-mu(S)>0, and any actual feasible compared prices U,V on the real retained support, exact (65.1) says
    sum_{z outside S} m_z log(U_z V_z/(u_z v_z))
       +r xi log(y/(r y_new)) <= kappa(S)-r eta.
The radius term is nonnegative for the unchanged conditional old prior, regardless of which vertices were deleted. No Bernstein/spread loss and no lower bound on mu(S).

Throughout this file write a~b for true compatibility in w (w=u means literal nonedge, w=v means literal edge, allowing equality for co-membership). Conflict is the opposite bit between distinct labels. When w is the consumed price for a required conflict sign, a compatible input record is a WRONG-sign contact. All bills and capacities below use unchanged old w.

## 1. One-mate fold, arbitrary disjoint donor and target banks

Let A,B be disjoint actual nonempty stocks. For each b in B let lambda_{a|b} be any subprobability on actual a in A compatible with b. Let q be any feasible w-price on B (sum q_b over every true homogeneous substock <=1), not required to be the old w or an optimizer. Define theta_ab=q_b lambda_{a|b}. For each actual compatible record (a,b), let
    D_ab={z distinct from a,b : z conflicts with a, z compatible with b}.
Fix 0<e0<1 and c0=-log(1-e0); the parameter e0 is a scalar, not a graph bit. Set gross
    R_ab=m_b lambda_{a|b} log(1+e0 q_b w_a/w_b).
For an arbitrary nonempty subset J of positive-gross records choose ANY actual deletion S with
    A(J)={a:(a,b) in J} subset S subset V minus B.
This optional extension of the deletion is critical. Define
    G_b=sum_{(a,b) in J}theta_ab w_a on B, G_z=0 otherwise,
    E_z=min(1,sum_{(a,b) in J:z in D_ab}theta_ab min(1,w_a/w_z)).
On V minus S the single price w'=w+e0(G-w E) is positive and feasible. Keep the opposite price old.

Proof. Fix a genuine homogeneous packet I in V minus S, deficit Delta=1-w(I). Each nominated a with b in I is actually deleted. Replacing all its real conflicting labels in I by a gives
    w_a <= Delta + sum_{z in I cap D_ab} min(w_a,w_z).
If any conflicting w_z>=w_a the clipped inequality is immediate, otherwise this is the exact replacement inequality. All these real conflict labels are compatible with b and distinct. Multiply by theta_ab and sum over b in I (and J). Since sum theta_ab over these targets <=sum_{b in I}q_b<=1, Delta is spent ONCE. At each z in I this weighted debit is bounded both by w_z and by its full actual E_z sum, hence by w_z E_z. Thus sum_I(G-wE)<=Delta and w' is feasible on EVERY actual packet. Positivity follows by e0<1.
Concavity of log at each b gives m_b log(1+e0 G_b/w_b)>=sum_J R_ab at that b, using omitted lambda probability at zero. Also 1+e0 G_z/w_z-e0 E_z >= (1+e0 G_z/w_z)(1-e0 E_z), and log(1-e0 E_z)>=E_z log(1-e0). Apply exact old deletion comparison, dropping nonnegative radius, to conclude
    R(J)+(1-mu(S))eta <= kappa(S)+c0 sum_{z outside S} m_z E_z.   (44.F1)
This holds for every J AND every optional S above. There is no assumption about A-homogeneity, mark grade, relation between different records, or common donor. This is stronger than R65.2, which requires a jointly homogeneous source set; the one-mate payment uses one actual target budget.

## 2. A single cut-exact flow with genuinely OPTIONAL deletion resources

Build a finite network. Every record is a source with supply R_ab. It has an unlimited arc to its own actual deletion node a, and a real splitter arc to each z in D_ab of capacity
    c0 theta_ab m_z w_a/max(w_a,w_z).
A receiver z in B has sink cap c0 m_z. Every receiver z outside B instead has an arc of cap c0 m_z to the deletion node of that SAME actual label z; each deletion node y outside B has sink cap kappa_y. Thus both the source's own deletion cost and all outside true splitter traffic to the same address are charged to the ONE original kappa_y. Each separate source may share its donor with arbitrarily many other records.

This network saturates every source. To see it fix source-side record set J of a finite mincut, and source-side physical deletion node set S. Infinite arcs force A(J) subset S; S is always disjoint B. If J empty no inequality needed. For each receiver z in S its receiver node may go source-side at zero additional cost. Each z outside S contributes minimum of its c0 m_z cap and its sum incoming capacities from J, namely c0 m_z E_z; deletion nodes cost exactly kappa(S). The downstream cut is therefore at least the RHS of (44.F1) for that S, which pays all R(J), even after dropping favorable strict eta. This is the exact cut criterion for saturation. Unbounded arcs may be replaced by any finite number >total gross. It is not a sum of independent per-source Hall comparisons.

Consequences. A true oriented splitter (a,b,z) is recovered from every unit sent through receiver z. Divide splitter receipts by c0 if the desired units are old m. Traffic to B has one pooled receiving cap m_z and actual per-record native cap theta_ab w_a m_z/max(w_a,w_z) after this division. Traffic outside B is ALSO constrained by the exact original kappa_z (in undiscounted gross units), shared with direct deletion costs at donor address z. For any record subset J0, restricting just its flows gives gross sent to B at least
    [ R(J0)-kappa(A(J0) union (union_{(a,b) in J0} D_ab minus B)) ]_+ .
Indeed the only possible outside deletion sinks for these particular records are exactly this union. A refined bound can also retain original per-receiver c0 m_z and per-arc caps. This bound can be much smaller in cost than using c0 mu of the exterior and does not depend on the #external blocks. Compare (44.F1) directly with S=A(J0) union any chosen optional exterior. No false claim of strictness merely from the derived flow.

For the prescribed required CONFLICT sign on A x B, the folded inputs are opposite-bit compatible contacts, and a splitter z arriving in B creates the true required a-z conflict with the correct old-native denominator. For actual input reference unaries sigma,tau, a sufficient measured conversion factor (on the selected record restriction) is
    L=max(1, sup_a R_a/(c0 sigma_a),
       sup_{z in B}m_z/tau_z,
       sup_{a conflicts z in B} (w_a m_z/(sigma_a tau_z))
                        sum_{b:z in D_ab}theta_ab).
The projected a,z table divided by L then obeys the EXACT requested unaries and per-arc native cap L=1 relative to those unaries, with mass at least the preceding gross excess/(c0 L). Discard zero-reference endpoints first. If this factor is too large, no native claim is justified, although the actual physically marked split law still exists. In particular with one-mate tickets a tempting universal replacement w_a sum_b theta_ab<=p^C sigma_a makes Rtotal<=e0 p^C max_b m_b/w_b<=p^{-omega(1)}, by log(1+x)<=x and the original atom floor. One cannot charge each b to every receiver and still expect polynomial gross. The actual row-dependent sum or another valid posterior allocation is needed.

## 3. Genuine simultaneous many-mate extension

The previous argument admits a larger explicit ticket polytope. Start with arbitrary theta_ab>=0 on compatible records between A and B. Put q_b=sum_a theta_ab, lambda_ab=theta_ab/q_b when q_b>0. Instead of requiring q globally feasible as a scalar target price, require the following true local polytope condition: for EVERY actual homogeneous target subset I_B, the theta restricted to records with b in I_B is a convex combination of record subfamilies with DISTINCT physical donors a that are jointly w-homogeneous. This combination can depend on I_B; the original price feasibility is tested one actual homogeneous packet at a time. This is a *specified hypothesis*, not claimed for arbitrary banks. It is preserved by dropping record indices because delete from each selected donor subfamily.

For a real I on V minus S, sample such a true donor subfamily and let Z be its physical donor labels (all deleted, disjoint I). They are jointly homogeneous. Weighted conflict matching between Z and I has mass >=w(Z)-Delta by the true original unit witness bound (complement of any weighted vertex cover is actually homogeneous). Receiver z in I has load at most min(w_z,sum_{a in Z conflicts z} min(w_a,w_z)). Every sampled a owns a compatible target b in I, so z lies in the correct D_ab. Average, using concavity of min and the true ticket incidences theta, to bound expected load by w_z E_z. Source expected w(Z)=sum_{b in I}G_b. This gives EXACTLY the same feasible price w', same Jensen gross R and same (44.F1) / optional deletion flow. No donor twice in an actual homogeneous witness, no separate payment of the budget on each mate.

Examples of feasible many-mate tickets:
- A real injective map b->a carrying each homogeneous target subset into a homogeneous donor subset permits theta=1 on the mapped pairs, even when B has large homogeneous packets.
- A proper fractional coloring of the actual disagreement graph of designated records (conflict if targets compatible but donors equal or incompatible) with total d permits theta=1/d on each record, by restriction of its independent-set covers.
- A fixed actual homogeneous donor stock P subset A and any feasible target price q permit theta_ab=q_b on a in P compatible with b: for each real target homogeneous I_B and each a choose at most one compatible target b in I_B with probability q_b (remaining probability no assignment). Distinct donors jointly homogeneous automatically; multiple different donors may share b. More generally use a random real homogeneous donor packet with inclusion rates rho_a and theta_ab=rho_a q_b on allowed contacts. This is an actual per-witness donor experiment, not a claim that arbitrary bank patterns have this coupling.

## 4. Optional deletion sharp obstruction and relationship to R43 masks

This fold works for arbitrary atom sizes, no small rescaled block cap, no near-twin graph assumption. For true desired-sign input on a cold cut rather than wrong-sign compatible input, use an appropriate actual compatible foreign relation; applying this fold blindly to desired conflicts is INVALID. Even when gross excess gets a splitter to B, need the actual native conversion test in §2. Neither gross above kappa(exterior) nor polynomial conversion is forced in the original hard scale on arbitrary pinned banks.

A separate useful pure module version, independently found in this round: for disjoint physical pairs and actual deletion S disjoint from remaining endpoints, if S contains every outside distinguisher of those pairs, each is an actual module in V minus S. Retain one endpoint of each qualifying pair independently or by any fair-representative joint law. Give its internally homogeneous sign SUM of old prices and opposite sign MAX. Every actual homogeneous witness expands to a true witness, so both new prices jointly feasible. With B0 total original pair mass and b_i g_i the old pair weighted log max+sum gain (R43.8), expectation of (65.1) yields
    sum_i b_i g_i <=2 kappa(S)+sum_i kappa(P_i)
                     -2(1-mu(S)-B0/2)eta.
Valid for any correlated actual deletion followed by collapsing all qualified pairs, without variance error. For interpair-constant families, all unions of distinguishing sets are disjoint from the selected endpoints; optimizing each pair's representative yields deterministic demand d_i=max(0,max_r[m_r log((w_x+w_y)max(barw_x,barw_y)/(u_r v_r))-kappa(P_i minus r)]) where w is its homogeneous sign. Apply (65.1) to every subset of positive demand and delete their true union of splitters once: sum d_i<=kappa(N_delta(I))-(remaining mass)eta. Hall supplies one splitter law with receiver cap kappa_z. If interpair nonconstant-block conflict graph is k-colorable, apply per color; an external label pays only the number of colors of pairs it truly distinguishes, at most k; an endpoint at most k-1. For a forest the total gain obeys sum b_i g_i<=3kappa(pair union)+4kappa(exterior splitter union). In a cross-induced matching, any internally constant one-color class has both physical shores homogeneous in the opposite sign, hence its mu mass <=2K^{-1}M^{1-s}; a broad cross-induced matching cannot have bounded color complexity. Do not combine impossible hypotheses to claim universal closure.

No rank transfer across owners or nominal edited graphs. The first unpaid step is forcing the quantitative gross and DIRECT prescribed-bank placement/conversion, rather than obtaining an actual wrong-bank receipt or too-small price. General fixed-H two-bank gate OPEN.