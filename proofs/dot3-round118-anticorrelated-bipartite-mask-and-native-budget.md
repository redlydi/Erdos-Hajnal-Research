# Round 118 — Actual anticorrelated sparse-cut masks and an original-score log-degree barrier

**PARTIAL / Narrow-role width OPEN.** R117 proved a no-go result for all marginal-selection-priced masks of R113 on hard fine banks, and isolated strong actual negative dependence as the needed ingredient. We now construct such masks on arbitrary *real bipartite required-sign cuts*, without a bounded physical degree or a component-size assumption. They have zero co-selection on every eligible pair, an exact log-degree entropy expense and an atom-ratio-free conditional radius tail. Inserting a direct simultaneous retained rank price upgrade into the full original comparison (instead of using separate near-saturated packet laws) gives a new cold-native exclusion/obstruction: at affordable true degree and active-congestion scales, cold cuts with substantial mandatory occupancy must pay a measured high weighted log-degree entropy. The latter is not excluded by fixed H yet.

Other heads unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 b821ea43e0d7ab180554717c83498db3f1d8bffc, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R108 unbiased actual-mask ledger, R114.1/.2 actual retained rank upgrades and deletion tariff, R117 correlated-mask requirement. No new agents or Lean.

## 1. Physical mask with zero co-selection

Exactly the original owner m,u,v,p,s,xi, eta>0, stationary R=p theta, pi=mR, E_mR=1, old radius y=1/p in the chosen sparse orientation. Write b_z=s m_z+xi pi_z for the OLD deletion tariff. Original stationarity and full/proper comparisons as in R104.

Fix actual disjoint X,Y, a required sign e, and the compatible old rank w. We may choose a real source stock B subset X and a genuine fixed deletion F subset Y. Write Y0=Y minus F. Let P_x in (0,1] be arbitrary independent Bernoulli source selection probabilities on B, with P_x<1 whenever x has an eligible receiver in Y0. (P_x=1 on isolated source rows is harmless.) For z in Y0 put
    h_z=product_{x in B:G(x,z)=e}(1-P_x)>0.
In each mask select source x independently with probability P_x. Retain z in Y0 exactly when NONE of its eligible B-neighbors was selected. Define actual trial prior rho by
    rho_x=m_x/P_x on selected x in B, zero otherwise;
    rho_z=m_z/h_z on retained z in Y0, zero otherwise;
    rho_j=m_j at all other original labels (including F, which will be actually deleted).

This is a nonnegative unbiased raw prior, every nonzero multiplier>=1. No independence of receiver selections is asserted. Every actual legal B--Y0 pair is forbidden to co-occur, regardless of physical degree or number of common neighbors. The raw total mass may differ from one in an outcome. Its exact expected entropy is
    L=sum_{x in B}m_x log(1/P_x)+sum_{z in Y0}m_z log(1/h_z). (118.1)

Assume measured receiver congestion h_z>=exp(-H) on Y0, H>=0. Define r_x=m_x/P_x, r_z=m_z/h_z, and the actual maximum influence
    J=max_{x in B} [r_x+sum_{z in Y0:G(x,z)=e}r_z].
B nonempty. Every dependence in the mask is through the independent source Bernoulli variables; the genuine graph may have arbitrary signs inside either bank and outside them.

## 2. Conditional original-radius tail without a largest atom ratio

Fix an original binary atom/open row l in the chosen orientation, E_m l<=y. Let U=E_rho l=sum rho_j l_j. Changing source choice at x can change U by at most
    J_x(l)=r_x l_x+sum_{z in Y0:G(x,z)=e}r_z l_z <=J.
For the Doob martingale revealing the independent source choices, a martingale difference at x, conditioned on past choices, is a centered Bernoulli difference times the difference of two conditional expected values, whose absolute difference is at most J_x(l). Hence its absolute increment is <=J and its conditional variance is <=P_x J_x(l)^2. This remains true if any subset of source choices has been fixed. The deterministic total bound is
    sum_x P_x J_x(l)^2
      <= J[sum_{x in B}m_x l_x
          +sum_{z in Y0}r_z l_z sum_{x eligible to z}P_x]
      <= J y (1+H exp(H)).
Here sum P_x over the neighbors of z is <=-log h_z<=H, and r_z<=exp(H)m_z. This pays common receiver dependencies through the actual single-source influence sum; it is not an independence calculation over receivers.

More importantly, condition on any particular physical label j being retained by the raw mask. If j is a source, only its own choice is fixed to 1, giving a mean shift at most J. If j is a receiver, its actual neighboring source choices are all fixed to 0; the other choices remain independent with their original laws. Couple the conditioned choices with the original choices by changing those source variables to 0, and telescope the influence bounds. The upward mean shift is at most
    sum_{x eligible to j}P_x J_x(l)<=J H.
Outside the two random stocks no conditioning is needed. Thus the conditional mean is <=y+J max(1,H), and the same conditional martingale variance bound applies.

**Lemma 118.1.** If 0<delta<=1 and J max(1,H)<=delta y/2, then uniformly for every physical j and every original row l,
    Pr(U>(1+delta)y | j retained) <=
      beta := exp[-delta^2 y/(16 J(1+H exp(H)))].            (118.2)
Proof. Apply the standard bounded-increment Bernstein martingale tail with conditional variance sum bounded above by V=J y(1+H exp(H)), increment bound J, at deviation delta y/2. For completeness its exponential moment step follows from the power series bound E(e^{lambda Z}|past)<=exp(lambda^2 E(Z^2|past)/(2(1-lambda J/3))) for centered |Z|<=J, 0<lambda<3/J; iterate and use lambda=t/(V+Jt/3). The resulting exp[-t^2/(2(V+Jt/3))] at t=delta y/2 is at most (118.2). This works after the above actual conditioning, with the remaining independent source choices. QED.

Delete real F and additionally every real retained label whose atom or chosen open row fails the original raw cap (1+delta)y. Then every retained original row has actual unnormalized cap <=(1+delta)y after deletion. Conditional failure in (118.2) yields for each original label expected removed raw mass from row failures <=2 beta m_j; thus also expected old active deletion <=2 beta. No factor r_j/m_j or total number of labels appears.

## 3. Direct old score comparison, no packet-law approximation

For x in B define its exact original outside-rank gap
    k_x=1-w_x-r_w({z outside (Y union {x}):G(x,z)=e}) in [0,1),
where r_w is actual maximum compatible original price. Every retained x has NO eligible receiver left in the original Y, including F, so its maximum actual compatible old packet weight on the retained support is <=1-k_x. This applies to the actual retained induced subgraph, not an edited graph.

In each retained support A, let r=rho(A), and for each retained label of one or both old types use R114's feasible upgraded price w'_x=w_x/R^w_A(x). For r=0 take gain zero. Inserting these actual feasible prices into the exact score formula gives total raw old log gain G_rho on A, with
    G_rho >= sum_{x in A intersect B}rho_x [-log(1-k_x)].
For the upper bound use original full score<=eta (proper comparison would only strengthen it), and y_A<=(1+delta)y/r:
    G_rho <= s sum_A rho log(rho/m)-xi sum_A rho(R-1)
                     -(s+xi)r log r+xi r log(1+delta).
This is R108's ledger with actual upgraded prices; the raw total need not be one. Let d=E removed raw mass, d_R=E removed raw active field. Every nonzero rho>=m, so truncating its log-density sum only decreases it. Unbiasedness gives E[-sum_A rho(R-1)]=d_R-d exactly, and E r=1-d. The bound -r log r<=1-r valid for every r>=0 gives the sharper aggregate budget
    E G_rho <= s L + s d + xi d_R + xi log(1+delta).
(The cancellation of the xi d term is retained; no hidden normalization loss.)
Fixed F charges exactly b(F), and all other expected deletion tariff <=2 beta(s+xi). Each x in B has no fixed deletion and retains expected trial mass >=(1-2 beta)m_x.

**Theorem 118.2 (actual anticorrelated occupancy invoice).** Under Lemma118.1,
    (1-2 beta) sum_{x in B}m_x[-log(1-k_x)]
       <= s L + b(F)+2 beta(s+xi)+xi log(1+delta).           (118.3)
In particular the same holds with k_x instead of -log(1-k_x). Proof just given. This is a true inequality inside the full original optimizer, with no prior compatible-packet law, mandatory broad-source assumption, or independent endpoint marginal approximation. It fully uses the zero co-selection mechanism required by R117. It is not alone a native gate because the entropy and influence of the chosen mask still need control.

## 4. Old-active-tariff weighted optimal-scale choices and high-congestion trim

Now permit a fixed initial real deletion F0 subset Y and choose a source stock B. Let
    d_x=sum_{z in Y minus F0:G(x,z)=e} b_z
(the original deletion-tariff degree, not a normalized adjacency probability). Set P_x=t m_x/(t m_x+d_x), t>0. If d_x=0 take P_x=1, which creates no eligible obstruction. Start with h_z evaluated on all Y minus F0. Elementary arithmetic gives
    sum_{z in Y minus F0} b_z log(1/h_z)
      =sum_{x in B} d_x log(1+t m_x/d_x) <=t m(B),
with zero contribution for d_x=0. Thus removing the real high-congestion receivers F1={z:log(1/h_z)>H} costs
    b(F1)<=t m(B)/H                            (H>0).        (118.4)
Use F=F0 union F1, keep the same P_x. The survivor h_z does not change, since it depends only on source choices. Their receiver entropy times s is at most t m(B) because b_z>=s m_z. The total measured entropy satisfies
    s L<=s sum_{x in B}m_x log(1+d_x/(t m_x))+t m(B).        (118.5)
This is grade sensitive. High-congestion deletion is paid in the ORIGINAL b tariff, not just ordinary mass; it is valid even when old pi is very concentrated on the receiver bank. Moreover if all source atoms<=a and d_x<=d0 then
    J<=a+(1/t+exp(H)/s)d0,                                 (118.6)
because r_x=m_x+d_x/t and sum of retained receiver masses in that neighbor set is at most exp(H)d_x/s. No degree bound in physical cardinality enters (118.6).

## 5. Quantitative cold-native alternative

Suppose original candidate B_* subset X has mass c>0, original outside gap k_x>=kappa>0 and atoms<=a. The specified actual bank priors sigma,tau satisfy m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1. Let n be actual required-sign native optimum with cap sigma_x tau_z/max(opposite old price). Each old price<=1. Put bmax=s+xi p, d0>0, and assume
    n<=min(c/(4 D_X), c d0/(4 bmax D_X D_Y),
                         kappa c/(64 bmax D_Y)).           (118.7)
Actual native mincut gives source and receiver deletion sets F_X,F0 with ordinary mass bounds D_X n,D_Y n and surviving ordinary edge sum<=D_XD_Y n. Since b_z<=bmax m_z, the surviving sum of m_x d_x is <=bmax D_XD_Y n. Take B={x in B_* minus F_X:d_x<=d0}. Then c'=m(B)>=c/2, b(F0)<=kappa c'/32. We do NOT need to delete F_X, only exclude it from the real mask source stock. The prior outside-rank gap is still on the same original full Y.

Take t=kappa/32, H=1, J0=a+(1/t+exp(1)/s)d0. Choose 0<delta<=1 with
    J0<=delta y/2,
    xi log(1+delta)<=kappa c'/16,
    beta0=exp[-delta^2 y/(16 J0(1+exp(1)))]
            <=min(1/16,kappa c'/(64(s+xi))).
These are the measured original atom/influence conditions. Then the actual negative-dependent mask above is permitted, with beta<=beta0. By (118.3)--(118.5),
    s sum_{x in B} m_x log(1+d_x/(t m_x))
      >= (1-2 beta0) kappa c' -t c' -b(F0)
             -t c'/H-2 beta0(s+xi)-xi log(1+delta)
      >= kappa c'/2.                                       (118.8)
All omitted terms have explicit upper bounds: the left occupancy factor>=7/8, subtracted costs at most 1/32+1/32+1/32+1/32+1/16 of kappa c'. This proves that either the cold bound (118.7) fails (a genuine native receipt at that threshold), or if its actual radius/influence conditions hold then the true residual cut has a **large weighted log-degree expense** (118.8). If an independently verified fixed-H restriction supplied the opposite bound on these actual source degrees, we would get strict original-score violation. We have not proved that structural restriction. Tiny weighted density by itself does not control d_x/m_x; in a deep grade m_x may be much tinier than all polynomial cut densities. Nor does the full optimizer necessarily supply a substantial outside gap kappa. Do not ignore these two limitations.

## 6. Audit and first remaining implication

Finite deterministic JS checks on actual weighted bipartite masks: 300 eight-label graphs, 2,400 unbiased physical marginals, 56,448 literal no-co-selection checks, 600 entropy and high-congestion invoices, 19,200 actually conditioned row-mean bounds, 2,400 weighted martingale variance budgets. The tail, exact score comparison and mincut are proved above, not inferred from these checks. No independent new agent or Lean proof; no existence of hypothetical full hard owner asserted.

R117's marginal no-go is now bypassed at the level of physical co-selection and conditional radius control: the allowed mask truly deletes co-occurrence of every required pair, yet its expense is only the actual log-degree and shared old active-congestion bill, not the marginal atom-age tariff. The new missing implication for this route is to force enough mandatory occupancy while excluding (118.8) by a fixed-H structural or other exact score mechanism, on the same prescribed banks, including large actual d_x/m_x. The general required-sign native arc gate G(C) from R62 remains open; Narrow-role width OPEN and general EH OPEN.
