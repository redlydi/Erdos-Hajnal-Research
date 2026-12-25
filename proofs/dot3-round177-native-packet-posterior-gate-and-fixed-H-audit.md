# Round 177 — Native capacity directly from actual packet posteriors, with unequal atoms and no price-transfer loss

**PROVEN:** a direct two-bank native G(C) criterion on the exact prescribed physical cut, obtained from the local Nash/common-pivot packet channel of R173–176. The native lower bound is quadratic in the mean literal packet-to-packet flow, without a lower bound on local old rank, bank mass or relative atom size. For an existing legal weak law, overlap of its joint packet-output law and the independent packet-output law minus its actual marginal posterior debt yields that flow. A fixed-H asymptotic countermodel has uniformly positive output overlap but large marginal debt and superpolynomial native coldness, even with both exact fixed-prior old price laws; it fails full original power. Narrow-role width OPEN.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 497e07ea391a9e4eaa448920fe6251c02b19b245; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Exact R173–176 common-pivot identities and R171/R62 native cap convention. No new agents, Codex or Lean.

## 1. Direct native gate from the independent old packet experiment

Let X,Y be any two disjoint actual prescribed banks. Let sigma,tau be actual probabilities on them (restrict to their positive support). Fix required actual sign e and its consumed/CONFLICT old price w (stable price u for a required positive edge, clique price v for required nonedge), with positive original weights unit feasible on actual homogeneous packets of the appropriate sign. Native capacity Gamma means the true maxflow on actual required-sign arcs xy=e with unaries <=sigma_x,tau_y and arc cap
    sigma_x tau_y / max(w_x,w_y).
This is the unit old native convention of R171; all measures remain those of the specified cut.

Use the single-sign genuine local Nash packet law on each bank from R173: maximize sum pi_z log a_z on its true weighted packet hull, pi=sigma or tau. Write d_z=a_z/pi_z and t_z=w_z/d_z. Every packet of positive probability is saturated for t, and its expected t-incidence is pi_z, so
    Pr(z in J)=pi_z/t_z,  E_pi d<=1.
This is available for any finite actual unit-feasible old prices, not an assumed new hard optimizer. No use of the other price or any conditional local rank surplus bound is required.

Independently draw actual packets J_X,J_Y from their respective Nash laws. For each realized pair, let f(J_X,J_Y) be the actual maximum flow across required-sign pairs within these two actual packets with endpoint capacities t_x,t_y (their true unit probability weights inside packets). Then 0<=f<=1. Let b=E_ind f. All flow extrema exist on a finite bipartite graph.

Theorem 177.1.
    Gamma >= b^2/(b+2) >= b^2/3.                   (177.1)
If b=0 this is trivial. Proof: pick a true maximizing flow on every pair of actual packets. Average under the INDEPENDENT packet experiment to obtain a genuine sublaw F of total b on actual required pairs. Its unaries are <=sigma,tau by exact t-incidence. Its arc bound follows from true endpoint capacities and independent packet inclusion:
    F_xy <= Pr(x in J_X)Pr(y in J_Y) min(t_x,t_y)
          = sigma_x tau_y / max(t_x,t_y).
These bounds are for the auxiliary t-price arc law; do NOT identify it with old native width. Instead set c_xy=max(1,d_x,d_y) and put the true reweighted subflow G_xy=F_xy/c_xy. Its unaries stay <=sigma,tau, and w_z=d_z t_z implies max(w_x,w_y)<=c_xy max(t_x,t_y), so every original native arc cap holds. Moreover
    sum_xy F_xy c_xy <= b + sum_x sigma_x d_x + sum_y tau_y d_y <= b+2.
Cauchy-Schwarz for the positive c_xy gives sum G >=b^2/(sum F c)>=b^2/(b+2). Thus G is an admissible native old flow, QED.

In particular no inversion of a small local rank or small atomic price enters this lower bound. It works for arbitrarily heterogeneous positive d, unlike direct uniform price-ratio scaling. The independent experiment is only for auxiliary actual packet draws, not a resampling of the user's given legal physical history.

## 2. Turning a specified legal weak law into actual packet-flow income

Now suppose the same X,Y support a supplied genuine required-sign pivot probability Q with exact unaries sigma,tau. Use R174.1 for consumed sign w: conditional on the actual pivot endpoint draw its actual local Nash packet conditioned on containing it. Channels at the two banks are sampled independently GIVEN the actual two pivots, not independently resampled pivots. Let P be the resulting joint packet-output law, and R=L_X tensor L_Y the independent actual packet law of section 1. Both packet marginals are exact. Under R (equivalently the auxiliary independent pivot experiment), conditional pivot probabilities given a realized packet pair J are T_X(z)=t_z 1_{z in J_X} and T_Y(z)=t_z 1_{z in J_Y}, independently. Under P let Q_J be the true posterior pivot law, supported on actual e pairs in J, with marginals Q_{X|J},Q_{Y|J}. No independence under Q_J is assumed.

Define
    Theta=sum_J min(P(J),R(J)),
    T(J)=TV(Q_{X|J},T_X)+TV(Q_{Y|J},T_Y),
    K=E_P[D(Q_{X|J}||T_X)+D(Q_{Y|J}||T_Y)].
Every posterior on the support of P is defined on a true packet pair of positive R probability. TV is half L1 distance, D natural-log KL. Also define the exact nonnegative overlap receipt
    Delta=sum_J min(P(J),R(J)) (1-T(J))_+.          (177.2)

Theorem 177.2.
    Gamma >= Delta^2/(Delta+2),
    Delta >= [Theta-sqrt(Theta K)]_+.               (177.3)
Proof. On each true pair J with P(J)>0, trim the actual required-sign posterior probability Q_J by row capacities T_X followed by column capacities T_Y. Each trim removes at most the corresponding original marginal excess, TV, because the column marginal only decreased after the row trim. The remaining law is a true flow within J with the indicated capacities and mass >=(1-T(J))_+. Therefore the independent mean b in section 1 satisfies b>=Delta. Apply monotonicity of b^2/(b+2). By Pinsker on the two actual marginal laws, T(J)<=sqrt(D_X(J))+sqrt(D_Y(J)) with the correct 1/sqrt(2) factors, hence T(J)<=sqrt(D_X(J)+D_Y(J)). Weighted Cauchy-Schwarz on the overlap min(P,R) gives sum min(P,R) T <= sqrt(Theta K). The lower bound (177.3) follows. QED.
This is a test of the SAME actual weak law and actual packet probabilities. A good output overlap alone is not enough; the actual marginal posterior debt is needed. It is not necessary to bound conditional joint-pivot dependence if its two marginal debts are small.

Quantified sufficient native gate. For D_out=D(P||R), the affinity sum sqrt(P R) is >=exp(-D_out/2) by Jensen under P; Cauchy-Schwarz bounds the same affinity by sqrt(Theta(2-Theta))<=sqrt(2Theta). Thus Theta>=0.5 exp(-D_out). If K<=Theta/4 then Delta>=Theta/2 and
    Gamma >= Theta^2/12 >= exp(-2 D_out)/48.        (177.4)
For example if the measured original weak-law density parameter is D0 and D_out<=C log(p D0), K<= (p D0)^(-C)/8 suffices for Gamma>=(p D0)^(-2C)/48. This gives G(C') on exactly the required cut, without an age parameter and without a comparison on a different carrier. R62 still requires the specified gate at every relevant trim for the general multi-role lift; (177.4) is conditional on its measured hypotheses on a cut.

Conversely, true old native coldness Gamma<=g implies Delta<=sqrt(3g), by (177.1)–(177.3). If Theta>0 it therefore forces
    K >= (Theta-sqrt(3g))_+^2/Theta.                (177.5)
Thus any weak law with overlap >=2 sqrt(3g) has true conditional marginal information debt >=Theta/4. The central open question is whether fixed H and the full original comparison prohibit this specific alternative or force a different actual Q on the SAME cut with a polynomial receipt. To avoid a false strengthening, the KL chain relation is
    D(Q||sigma tensor tau)
       = D_out + E_P D(Q_J||T_X tensor T_Y)
       = D_out + K + E_P I_{Q_J}(Z_X;Z_Y).
The last conditional joint information is generally not zero. This is the same single-sign posterior identity of R176 and follows because the packet channels are the same in both actual and product pivot laws. Even enormous total correlation of Q may be compatible with low D_out and low K if it is stored in this last term. Conversely the full optimizer has not yet been shown to bound D_out or K sufficiently.

## 3. Fixed forbidden graph: overlap can stay constant with superpolynomial native coldness and exact old fixed-prior optima

This example strengthens the weaker matching obstruction by showing that HIGH independent packet-output overlap alone does not force the native gate. For integers k>=3 let actual banks X,Y each consist of k disjoint k-cliques indexed by i=1,...,k, with labels x_i,a and y_i,a, a=1,...,k. Across X,Y put only matching positive edges x_i,a y_i,a. Thus A=X union Y is a disjoint union of k components, each two k-cliques joined by a perfect matching. Every component has independence number 2, hence has no induced P5 (which is connected and has independence number 3). The whole A is P5-free.

If q>=16, k>=exp(q^2), add a disjoint complete bipartite component D_bal of T>=k^2 labels on each side. D_bal is P5-free (any induced connected subgraph is complete bipartite, and P5 is not); so G remains free of the ONE fixed graph P5. Give A mass c=1-1/q and D_bal mass 1/q, uniformly within each component. The original sparse radius is y=1/(2q): A vertices have degree k and m-neighborhood c/(2k), D_bal vertices have m-degree 1/(2q); atoms are smaller, complementary orientation has degree at least c on D_bal. Thus p=2q (up to any fixed additive radius regularizer already present in an owner; no such regularizer needed for this fixture).
Use old prices
    u_x=c/(2k), v_x=1/k on A,
    u_z=(1-c)/T, v_z=1/2 on D_bal.
These are unit feasible: an independent set in A has at most 2k labels, and in D_bal at most T; clique sizes are at most k in A and 2 in D_bal (mixed-bank clique in A is a matched pair). They are even EXACT separate old fixed-prior log-optima at this m. For the stable law choose uniformly two distinct label indices among each pair of matched cliques, one in each bank, and choose a uniform full D_bal side; this saturated stable packet has u_z Pr(z selected)=m_z everywhere. For the clique law choose with probability c a uniform actual one of the 2k bank-cliques, otherwise a uniform actual D_bal edge; this saturated clique law has v_z Pr(z selected)=m_z. These identities certify fixed-prior optimality via E_m log(w'/w)<=E_m(w'/w-1)=E_old_packet w'(packet)-1<=0 for every feasible trial price w'>0.

Now required sign e=1 on X,Y, consumed w=u, and Q uniform over the k^2 actual matching edges. Its unaries sigma,tau uniform on k^2 labels, density relative original m=2/c<=3. Each local Nash stable law is one uniformly chosen label in each of the k cliques, independent between cliques. Indeed the constant local d=c/2 yields tilde t=1/k, every actual such packet saturated, and expected tilde incidence exactly uniform on the bank, which certifies its Nash optimum by the concavity support test. Under independent packets R let M be the number of group indices at which the two selected label indices match. Then M~Binomial(k,1/k). By literal conditioning on the supplied pivot matching edge,
    P(J_X,J_Y)/R(J_X,J_Y)=M.
For a given pair J with M>0, the actual posterior Q_J is uniform on the M true matched pairs contained in J. Its two marginal TV debts are each 1-M/k, and its marginal KL debts are each log(k/M). The exact output overlap is
    Theta=E_R min(1,M)=Pr_R(M>=1)=1-(1-1/k)^k >=1-e^(-1).
The actual conditional packet maxflow with t endpoint cap 1/k is f=M/k, so b=1/k. The original native consumed-price arcs have capacity exactly
    sigma_x tau_y / max(u_x,u_y)=2/(c k^3)
on each of k^2 edges; each edge serves distinct endpoint labels, and its cap is <=1/k^2. Consequently Gamma=2/(c k), smaller than every fixed inverse polynomial of p times the weak-law density parameter D0<=3 at these parameters. There is no fake index graph, no varying H, and no small-bank prior density trick. In this example K=2 E_P log(k/M) >=2 log k -2 log E_P M =2 log k -2 log(2-1/k), by Jensen and E_P M=E_R M^2=2-1/k. Thus (177.5) holds with a very large real margin.

This is NOT a full hard-owner counterexample. At any A label uv=c/(2k^2)=m_z, so the exact full fixed-reference singleton price comparison (171.1) fails: try both prices 1 on that singleton and zero elsewhere, giving power m_z (1/m_z)^(1/S)>1 for S<1. Hence it does not refute G(C) under full hypotheses or EH. It establishes that even high posterior-product output overlap, real weak history, separate exact old fixed-prior optima and fixed-H exclusion are insufficient without the conditional marginal debt or stronger full-score argument. R176's posterior debt is a genuinely necessary measured quantity, not merely a proof nuisance.

## 4. Audit / exact handoff

The proof of (177.1) uses independent ACTUAL homogeneous packets only in the auxiliary maxflow experiment; local Nash t is converted back to old w with explicit pointwise divisor, whose integral cost uses E_pi d<=1 separately on the same banks. This eliminates the need for any comparable-atom or comparable-price assumption. In (177.2) the joint weak law is not replaced by independent pivots; its posterior is real, and the new native law is built using overlap and verified genuine flows. Pinsker and weighted Cauchy-Schwarz use actual overlap weights. The fixture uses explicit actual saturated laws (not computed heuristics), exact likelihood and matching capacities, and identifies its full optimizer failure. Analytic audit only; no new agents, Lean or claimed full optimizer test.

First OPEN implication: force polynomial positive packet receipt Delta (or actual independent mean flow b) on each needed same-cut history/trim from the FULL original optimization and fixed H; alternatively force the global low-repair/code atlas of R174–176 or another strict original score gain. Unlike a generic quadrant count, this paid two-bank criterion directly supplies the old native G(C) gate if its exact hypothesis is proved. We have not proved that missing hypothesis. Narrow-role width and general EH remain OPEN.
