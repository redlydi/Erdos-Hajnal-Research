# Round 59 — Fractional physical panels at the original score

**PARTIAL / OPEN.** An exact extension of Dot-2 R47.P from one common literal partition to arbitrary overlapping, fractional and partially allocated physical panel priors. The certificate gives true direct native payment on the named history pairs, and its finite dual diagnoses failure of the best permitted panel family. It does NOT prove that fixed H forces a profitable panel allocation, and does not replace the required cofibers.

Synchronized inputs: [R47 common panel, approximate panel and rank rebates](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d708907f8f46511625340388bdfeae7f402b6bab/proofs/dot2-round47-common-panel-exact-native-and-rank-rebates.md), [R45 physical pooled fold](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d708907f8f46511625340388bdfeae7f402b6bab/proofs/dot2-round45-pooled-history-return.md), [Astra R35 exact original comparisons](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3f57003eabbe45e4b75e6a8659ae20d1cc0e314c/proofs/astra-round35-strict-overlap-full-optimization.md), and [Dot-3 R58](dot3-round58-hellinger-native-and-harmonic-master-dual.md). All four HEADs unchanged since R58 at this check.

## 1. Original set-up and comparison cost of a physical panel

Use the original owner of Astra35. Old probability \(\mu=(m_x)\), old stable/clique weights \(u,v\) on original actual labels, original \(p,s,\xi,\eta>0\), active probability \(\pi_x=p m_x\theta_x\). Fix the required sign \(e\); the consumed homogeneous price \(w\) is \(u\) for true edges and \(v\) for true nonedges. Distinct labels compatible in this sign are denoted \(a\sim b\) (opposite bit). Each \(w\)-homogeneous set has old total weight≤1. Let \(h\) denote the opposite original price.

For each probability \(\rho\) on its actual support \(C\) define the exact old budget
\[
 B(\rho)=sD(\rho\|\mu)+\xi\log(p y_C(\rho))
 +\xi(1-\mathbb E_\rho(\pi/m))-\eta{\bf1}_{C\ne V}.
 \tag{59.1}
\]
Here \(y_C\) is the original two-sign regularized radius on the literal induced support, not a row radius moved from another panel. By Astra35(2), any actual feasible changed prices on C have mean log gain at most B; the full-support comparison has no \(-\eta\) term. Fix \(\epsilon\in(0,1)\), \(\ell=\log(1+\epsilon)\), \(c=-\log(1-\epsilon)\). As in R47 §3 put
\[
 r_x(C)=\max\{w(I):x\in I\subset C,\ I\ w\text{-homogeneous}\},
 \quad a_\epsilon(r)=\min((1+\epsilon)r,\epsilon+(1-\epsilon)r),
\]
\[
 b(\rho)=B(\rho)-\mathbb E_\rho\log(1/a_\epsilon(r_x(C)))-g_h(\rho),
 \tag{59.2}
\]
with \(g_h\) the optimized opposite-price log gain on this SAME literal support and prior. This is the original residual budget, not a new local optimizer used as a tariff. It is nonnegative: \(a_\epsilon(r)\ge r\), and repricing old \(w_x/a_\epsilon(r_x)\) is genuinely feasible on C by checking every true homogeneous set; the optimal opposite price is independently feasible. Their total log gain is bounded by (59.1). R47's proof also shows that this exact rebate can be taken simultaneously with its feasible fold.

## 2. Arbitrary fractional panel placement on already assigned histories

Let \(i\) range over finite actual histories with positive weights \(\lambda_i\) summing to one. The specified actual pair of banks \(X_i,Y_i\) is disjoint for every i, possibly overlapping across histories. They include all fixed bits to that history's frozen vertices. Let \(\sigma_i,\tau_i\) be their input probabilities. There is a genuine old \(w\)-homogeneous source packet distribution on X_i with weighted incidences \(r_i(x)\le R\sigma_i(x)\), \(R\ge1\), and \(\gamma_i=\sum_xr_i(x)\). Write \(m_i\) for the actual native unit maxflow on this specified pair with sign e, correct old denominator \(\max(w_x,w_y)\), and its own unaries. No independent sampling of endpoints is assumed. Packet laws may be arbitrary and do not have to share a master across histories.

Choose ANY finite family of actual panel probabilities \(\rho_j\) on actual supports \(C_j\), which may overlap, repeat or have no common refinement with small entropy. Fix a scalar \(L\ge1\). Allocate nonnegative numbers \(q_{ij}\), subject to precisely
\[
 t_i:=\sum_j q_{ij}\le1,\qquad
 \widetilde\tau_i:=\sum_jq_{ij}\rho_j\le L\tau_i
 \quad\text{pointwise on actual labels}.                    \tag{59.3}
\]
Positive \(q_{ij}\) forces \(C_j\subseteq\operatorname{supp}\tau_i\subseteq Y_i\), hence every panel on that history is disjoint from its actual source packet. No convergence from separate projections to joint compatibility is tacit. Put \(\alpha_j=\sum_i\lambda_i q_{ij}\).

**Theorem.** The direct signed native flows on those SAME history pairs satisfy
\[
 \boxed{
 (c+\ell)RL\sum_i\lambda_i m_i
 \ \ge\ \ell\sum_i\lambda_i t_i\gamma_i-\sum_j\alpha_j b(\rho_j).
 }\tag{59.4}
\]
In fact the inequality holds per history, without the outer sum. If the RHS is positive, the proof gives a genuine direct sublaw of mass at least RHS/[(c+ell)RL] (or larger actual flow mass) on the original histories and original banks, with their conditional unaries and old native caps. The same implication with b replaced by B needs no rank rebates.

Proof of the per-panel invoice, stated to track the arbitrary priors. Freeze a real source packet \(S_i\subseteq X_i\), with total old homogeneous weight≤1, and a positive panel allocation to C. For each compatible true (a,b), a∈S_i,b∈C, the fold ticket gross is \(\ell w_a\rho_b\). For any subset J of these actual tickets, define \(G_b=w_b\sum_{a:(a,b)\in J}w_a\), and
\[
 E_z=\min\left(1,\sum_{a\in S_i:a e z}
  \min(1,w_a/w_z)\min\left(1,\sum_{b:(a,b)\in J,\ b\sim z,\ b\ne z}w_b\right)\right).
\]
All labels in this formula are genuine, and equality is excluded from splitter roles. For a real homogeneous witness \(I\subseteq C\), sample at most one \(b\in I\) with probabilities \(w_b\); when it is sampled use its whole designated compatible donor subpacket of \(S_i\). It is genuinely homogeneous outside I. Weighted conflict matching to I has mass at least its donated weight minus \(1-w(I)\) (every actual cover leaves a compatible, distinct union of weight≤1). Since the total selection probability is≤1, the budget \(1-w(I)\) is spent at most once. Averaging the actual min(w_a,w_z) receiver bounds and clipping at receiver w_z as R45.P1 gives \(\sum_I(G_z-w_zE_z)\le1-w(I)\). Also \(G_b\le w_b\). Thus the actual fold price is feasible, with total on I at most \(\epsilon+(1-\epsilon)w(I)\) and pointwise at most \((1+\epsilon)w_z\). Dividing at each z by \(a_\epsilon(r_z(C))\) is again feasible as in R47: each denominator on I is at least \(a_\epsilon(w(I))\).

The exact original comparison (59.1) at \(\rho\), with the simultaneous opposite gain, now pays
\(\sum_{(a,b)\in J}\ell w_a\rho_b\le c\sum_z\rho_z E_z+b(\rho)\).
Here use \(\log(1+\epsilon G_z/w_z)\ge\ell G_z/w_z\) and \(\log(1-\epsilon E_z)\ge-c E_z\), as in R45 (the product of those two factors is at most the fold factor). This is valid for EVERY actual ticket subset J, and with one common loss b. Thus the finite nested flow of R45.P1 saturates gross into actual receivers z∈C or one discard resource of cap b. Precisely, the arc from (a,b) to intermediate (a,z) has cap \(c\rho_z w_b\min(1,w_a/w_z)\) when \(az=e,b\sim z,z\ne b\); its grouped outgoing cap is \(c\rho_z\min(1,w_a/w_z)\), and the terminal at z has cap \(c\rho_z\). Every finite cut's bill minimized over receiver and intermediate positions is \(c\sum_z\rho_z E_z+b\) for nonempty J. There is no exterior receiver or deletion purchase. The donor packet is outside C already. This verification makes sense for arbitrary \(\rho\), not only an original conditioned prior.

Average over source packets to get a real returned law \(D_{ij}(x,z)\) on allowed true e across the original X_i and panel C_j. It has source marginal≤\(\ell R\sigma_i\), target marginal≤\(c\rho_j\), and arc cap≤\(c R\sigma_i(x)\rho_j(z)/\max(w_x,w_z)\). These use raw old price-incidences, not repriced labels. Total returned mass at least
\[
 \ell\left(\gamma_i-\sum_{x e b}r_i(x)\rho_j(b)\right)-b(\rho_j).
\]
Sum with \(q_{ij}\). Source marginal≤\(\ell R t_i\sigma_i\), receiver≤\(c\widetilde\tau_i\), arc≤\(cR\sigma_i\widetilde\tau_i/\max w\). Thus dividing by \(cRL\) pays a native sublaw under the exact original unaries \(\sigma_i,\tau_i\). The lost compatible gross from conflict pairs is at most
\(R\sum_{x e b}\sigma_i(x)\widetilde\tau_i(b)\le RL m_i\),
because raw signed product \(\sigma_i\tau_i\) is itself a feasible subflow on E (all w≤1). Here the sign relation is the full requested e across X_i,Y_i; any extra pair-specific restrictions would need to be accounted for separately. The resulting inequality is (59.4). Weighted sum across i uses one prior law of the actual histories. Averaging valid comparisons on differing supports never asserts that adding their price changes would be jointly feasible. QED.

## 3. Exact finite optimum and physical cover dual

For a fixed family of allowed panel priors let \(G_{ij}=\ell\gamma_i-b(\rho_j)\). The best per-history guaranteed margin at multiplier L is the linear program
\[
 V_i(L)=\max\{\sum_jq_jG_{ij}:q_j\ge0,\ \sum q_j\le1,\ \sum q_j\rho_j\le L\tau_i\}.
\]
It is nonnegative (zero allocation). Its exact finite dual is
\[
 V_i(L)=\min_{z\ge0,\ a_x\ge0}
       \left[z+L\sum_x\tau_i(x)a_x\right],
 \qquad z+\mathbb E_{\rho_j}a\ge G_{ij}\ \text{for all }j .
 \tag{59.5}
\]
This follows directly from finite LP duality; a feasible dual with finite objective exists by taking z large. On any zero-target label the dual may place a large penalty at no target charge; this merely rules out inadmissible panels and cannot create an allowed receipt. Thus coldness yields a **simultaneous fractional certificate** of the failure of every permitted overlapping panel, not just of one chosen literal partition:
\[
 \sum_i\lambda_i V_i(L)\le(c+\ell)RL\sum_i\lambda_i m_i .
\]
An aggregate polynomial margin for this physical panel LP forces the desired native payment. The dual also gives the precise obstruction if a family of candidate true panels cannot pay. The theorem does not show that the full optimizer forces a positive LP margin when all actual priors are allowed; constructing such a family (or ruling out the low-score dual) remains open.

## 4. Soft shared-panel entropy accounting

For full allocations t_i=1 let J be the actual latent panel chosen via q_{ij} after history i, Z then chosen from \(\rho_J\). Its prior mixture is \(\rho=\sum_j\alpha_j\rho_j\). The old mean charge, before favorable rebates, is exactly
\[
 \sum_j\alpha_jB(\rho_j)=
 s[D(\rho\|\mu)+I(J;Z)]+\xi\sum_j\alpha_j\log(p y_{C_j}(\rho_j))
 +\xi(1-\mathbb E_\rho(\pi/m))-\eta\sum_{C_j\ne V}\alpha_j.
 \tag{59.6}
\]
This is the KL chain rule. If L=1 and the original target mixture is μ, full allocation forces \(\widetilde\tau_i=\tau_i\) and \(\rho=\mu\), so outer KL and active drift vanish. Unlike a deterministic partition this entropy can be much smaller than the entropy of panel identities; only the information carried by actual vertices is charged in the s-term. Radius still requires measurement.

The original R47.P common partition is the special case \(\rho_j=\mu_{C_j}\) on disjoint C_j. Here true overlapping priors are allowed, partial allocation pays only the allocated source income and target masses. One does not need to approximate an entire narrow target prior by a single broad coarse partition; the dual tests any collection of actual subpanels under a common density multiplier. If all allowed panels are individually narrow and expensive under (59.2), the RHS can still be zero or negative.

R58's Hellinger dual provides a separate route to the same fixed-bank native lower bound. Neither it nor (59.5) is proved uniformly favorable from fixed H alone. First remaining implication: show that the actual normalized fixed-H cofibers produce polynomial direct native mass, e.g. via positive residual-panel income in (59.4), or derive strict original contradiction from failure. Narrow-role width remains OPEN.
