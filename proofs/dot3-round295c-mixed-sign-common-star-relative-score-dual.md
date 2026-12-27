# R295c — Mixed SIGN common-star failure forces a relative two-rank score penalty

**PROVED, PARTIAL.** Extends Dot1 R148 CP03's single-consumed-rank star deficit to arbitrary mixed red/blue arms at the SAME physical center. Uses exact old-price clipping and a relative-entropy estimate to share the two central packet budgets without pretending the separate success marginals glue. This gives another low-cost-atlas obstruction on actual arbitrary role profiles; does not force the atlas or complete arbitrary cyclic H.

## 1. True mixed-star obstruction and notation

Let U=X disjoint union Y_1,...,Y_k be actual banks, conditional reference probabilities d_X,d_j, positive mixture weights theta_i summing to one, d their true mixture, a0=min theta_i. Each arm j has prescribed sign e_j, red (consumed stable price u) or blue (consumed clique price v). Write old corresponding w_j and

    n_j(x) = sum_{y in actual Y_j with required sign to x}
                          d_j(y)/max(old w_j(y), old w_j(x)),
    J = E_{d_X} prod_j min(1,n_j(x)).

The joint quantity can be tiny even though each pair separately has a paid flow. It is measured on the SAME original center. No replacement by a product of one-arm averages.

For each sign w separately let f_U^w, f_i^w be the exact fixed-prior optimum log-price incomes on U and respective bank i. Let w_U be its local feasible optimum, mix ~w=(1-delta)w_U+delta old w for 0<delta<=1/2. Fix L>=1. In every bank and rank draw one actual local saturated compatible packet with local optimal price p_i^w, clip inclusion by min(1,L p_i(z)/~w_z). Let r_i^w(z) be its actual expected retained ~w-weighted incidence, R_i^w=sum r_i^w<=1, and G_i^w=f_i^w-E_{d_i}ln ~w>=0. As in R294e/Dot1 R148:

    r_i^w(z)=d_i(z) min(~w_z/p_i(z),L).
    D_KL(d_i||r_i^w) <= G_i^w+c, c=1/(e_math L).        (295.6)

Here relative entropy to a subprobability r means extend by cemetery mass. Indeed E_d(~w/p_i)<=1 by actual old rank feasibility of each packet, so E ln_+(~w/(L p_i))<=1/(e_math L). Consequences: 1-R_i^w <= G_i^w+c by Jensen; TV(d_i,r_i^w) <= sqrt((G_i^w+c)/2), using actual cemetery distributions. No assumption of exact flat old-price packet law.

## 2. Split one center by FIRST deficient arm; pay the two rank discrepancies

For 0<h0<1 partition the actual X labels by first index j with n_j(x)<=h0; denote pieces X_j and exceptional Hot with all n_j>h0. d_X(Hot)<=J/h0^k. For each j, use the same one central clipped packet of the rank w_j restricted to X_j, and one independently drawn actual donor clipped packet on Y_j of corresponding rank. (One may draw a true central stable and a true central clique packet separately; no claim their physical labels are compatible across the two signs, and they are never merged with one another.)

Merge the two real compatible pieces, remove a cheaper-weighted endpoint of every actual required-sign conflict. The expected rank cost <=L² h0/delta using clipped actual incidences, ~w>=delta old w, and actual n_j(x)<=h0:
    r_X^{w_j}(X_j)+R_j^{w_j} <=1+L² h0/delta.            (295.7)
This is a genuine compatible surviving set for THAT one rank. Each actual central piece X_j is assigned once to its rank/sign, and target bank j appears once. No two entire central packets are counted as compatible.

Summing the disjoint pieces and using positive-excess TV separately for the TWO central rank incidence vectors (not one copy for every arm) gives

    1-J/h0^k <= sum_j d_X(X_j)
        <= sum_j (1-R_j^{w_j})+k L² h0/delta
                 + TV(d_X,r_X^u)+TV(d_X,r_X^v).

Put G_all=sum over all banks and BOTH rank gains. Let G_X=G_X^u+G_X^v. The target deficit sum <=G_all-G_X+k c (we only use one rank at each donor bank). The central TV sum <=sqrt(G_X+2c) by Cauchy. Since sqrt(z)-z<=1/4 for every z>=0, get

    **G_all >= 3/4 - J/h0^k - k L² h0/delta -(k+2)c.**   (295.8)

Thus the mixed-sign central discrepancy costs a fixed 1/4 in this broad estimate, not a second unpaid copy of the central rank budget. For all arms same sign the stronger old one-rank bound of Dot1 CP03 applies; the new statement permits any fixed mixed family. If J=0 take limits, or if J small choose h0=J^(1/(2k)), delta=h0^(1/4), L=h0^(-1/8), yielding all errors o(1) (superpoly small if J is). No weight ratio or minimum atom involved.

By combining relative gains on both ranks,
    sum_i theta_i (f_i^u+f_i^v) -(f_U^u+f_U^v)
        >= a0 G_all +2 ln(1-delta)
because E_d ln ~w^u ~w^v >= f_U^u+f_U^v+2ln(1-delta). Let F denote true local original-R35 full fixed-prior score as R294. Entropy decomposes over the actual bank partition; actual local radius inheritance y_i<=y_U/theta_i in the realized orientation gives

    **F_U(d) <= sum_i theta_i F_i(d_i)+(s+xi) H(theta)
                 -a0[3/4-J/h0^k-kL²h0/delta-(k+2)c]
                 -2 ln(1-delta).**                     (295.9)

No nearcritical hypothesis was used. When all weights fixed balanced and joint mixed star superpoly cold, this is a fixed positive RELATIVE deficit, even if each required-sign pair separately supports strong native flows and both child scores are very negative.

## 3. Physical interpretation and atlas interface

For actual old ordinary reference d_i<=D_i m, d_X<=D_X m, the literal numerical old mixed star integral with denominator w_j(y) dominates J up to fixed polynomial factors, since max(w_j(x),w_j(y))>=w_j(y). If priors only AP/native, one must retain the measured J above and not silently identify it with exact numerical private-history tariff. Positivity of J can be used to construct genuine joint conditional donor kernels at the same x; e.g. choose root measure d_X(x) prod_j min(1,n_j(x)) and pick each true donor from its own capped normalized degree law (if n_j=0 root weight zero); all bank labels distinct. The relative score theorem itself is a deficit test, not a claim that foreign edges between donor roles are right.

For an exact covering mixture of these true mixed-star histories with barycenter original m, use R294c: weight (295.9) by the actual mixture probabilities, paying one score/radius/reference overhead sI+xiR, never charging different histories as simultaneously realized. If all bank weights balanced, ordinary conditional histories and J cold, the averaged deficit is bounded below by a fixed constant. An actual covering atlas of low enough information and radius cost would yield strict original contradiction or a positive paid mixed-star branch.

## 4. Gap

For arbitrary H, no induced H implies a failure of some simultaneous conditioned role placement; it need not imply this **vertex-level mixed-star deficit** on broad actual priors. Cyclic/parity constraints can leave every individual root with positive compatible star supply while preventing joint record. Nor does a true mixed-star deficit on one fixed narrow support give a low-cost covering atlas. Those are the precise remaining forcing steps. The new mixed-sign relative score inequality is valid independently of those missing implications. NRW/EH OPEN; no new agents or Lean.
