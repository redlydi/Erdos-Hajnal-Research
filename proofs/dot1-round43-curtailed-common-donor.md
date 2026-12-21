# Round 43 — curtail the common donor before testing the real two private arms

**PARTIAL.** This proof places the literal 11,10,01 arms under the stated two-thin same-owner hypotheses. The quantitative nonempty-window theorem below goes beyond merely bounding the cost of a failed chosen transport. An actual overlap of receivers can remove one of the previously required material marker incomes. Neither material income nor same-receiver overlap follows universally.

Use Astra comparison (2), Dot-1 Round 40's old-root decoder idea, and the Round 41 original Bernoulli score toll. Everything below is at the original carrier, measure and weights. Donor-donor signs are free as in J.

## 1. Direct, list-free guard payment

Let two fixed original marker banks carry independent fixed priors tau_A,tau_B. They are outside D. Let U subset D with mu(U)>=p^-q, every eligible marker's trace in D differs from U in mass at most epsilon_*=4p^-d, d-q>=6. Write Q for an actual proposed receiver domain inside D minus U. For y there, write F(y) for the actual product-prior expectation of

    1{y misses both guards} min(1,n(y,P_ab)) min(1,n(y,R_ab)),

with literal words P_ab=10,R_ab=01. Let beta(q) be the sum of the two FIXED priors' probabilities of missing q. Then integral_U beta dmu_U<=2 epsilon_*/mu(U). For r=8epsilon_*/mu(U), take the SINGLE literal U'={q:beta(q)<=r/2}, so mu(U')>=mu(U)/2. Any fixed y with F(y)>=r and ANY such q loses at most r/2 PRIVATE-weighted success when the two actual positive guard bits of q are enforced. No list, no independent posterior and no union over all guard labels is used.

For arbitrary true U' and any actual common positive transport Gamma(q,y) from it with receiver cap mu, old pair cap R mu_U'(q) mu_y/max(u_q,u_y), and target inside Q, projection after both guard bits gives

    j=E_(tau_A tau_B) J >= (mu(U')/max(1,R))
            * integral (F(y)-beta(q))_+ dGamma(q,y).                  (43.6)

Indeed for every guard pair and actual receiver, sum that true donor's cap over q in its literal common word. The upper bound is at most max(1,R) mu_y min(1,n(y,Q_ab))/mu(U') using both original target capacity and pair capacity. The private scores in F already use the two required actual words and the same real y. Each positive or negative edge test has its actual labels, and different words imply donor distinctness. If the actual target cap is C mu instead, use max(C,R) in the denominator after writing the pointwise cap with mu.

The clipping bound used below is elementary: for a true local price optimum u' at prior mu_U', the normalized saturated stable witness law has u_q' Pr(q in I)=mu_U'(q). Clip old inclusions to mu_U'(q)/u_q. Its old expected weight is sum mu_U' min(1,u/u') >= exp(-B_U'-1/e). This uses Jensen, the true local price gain <=B_U', and E_mu_U'(u/u')<=1 by the old stable budget on every real local witness, so E log_+(u/u')<=1/e. Higher cap R improves 1/e to 1/(eR). Independently compare this clipped packet to an actual original saturated stable packet. Physical weighted Hall (positive or equality incidence) saturates each local witness's full old weight against the global packet, by adding the stable nonneighbors to it and using the ambient budget 1. Averaging gives exact target cap mu, stated old pair cap, and actual flow into Y of mass at least b-mu(V minus Y) when local income >=b; Y here is outside U', so no equality arc survives.

## 2. A strict polynomial placement window with explicit constants

Put y_U=y_U(mu_U), t=s+xi and

    b=min(1/2,exp(eta-xi-1/e)(mu(U)/2)^s (2p y_U)^(-xi)).

Assume lambda=s/xi=o(1), old atoms M superpolynomially small in p, b>=p^-1/4 and the actual receiver Q has g=mu(V minus Q)<=b/8. Assume both fixed marker priors already carry true capped stable packets of income >=a, with cap R_m tau_i(g)/u_g. The numerical sufficient exit, for all sufficiently large p, is

    a_eff (1-e+e log e) + eta/w > t[log(8/b)+1]                       (43.7)

for every w>=b/8 and 0<=e<=8p^-1/8, where a_eff=max(0,a-132 R_m p^-3/8). Under these conditions j>=p^(-d-1). In particular fixed R_m and fixed a>0, with t log(1/b)->0, imply the strict exit eventually. Material income can be checked directly from (2) for the actual marker priors, e.g. when tau_i<=p^D mu, s log p=O(1) and xi log_+(p y_marker(tau_i))=O(1), via the genuine clipping lower bound above. This does not assume the nominal bank width alone supplies a.

**Proof.** By (2) on U' and y_U'(mu_U')<=2 y_U, the clipping lemma gives genuine old income at least b. Use its same physical first transport into ready Y={y in Q:F(y)>=r}. Formula (43.6) gives j>=2epsilon_* [b-g-mu(Q minus Y)]_+. If j<p^(-d-1), then the actual F-low portion has mass at least 3b/4 for all large p. Removing receivers y where either guard's true probability of hitting y exceeds delta=p^-3/2 costs at most 2epsilon_*/delta=o(b); the slack above 3b/4 absorbs this. For each surviving y the old clipped crossing average under the conditional guard-negative priors is at most 4r. Indeed the old-weight sets B_g(y)=N(g) intersect N(y) intersect (D minus U) have their clipped exclusive products bounded by the true F integrand; conditional normalization costs at most (1-delta)^-2.

Take the top delta weighted quantile of the union mixture of the two conditional marker priors keyed by the actual old score sigma(B_g)=sum_{z in B_g} mu_z/u_z, treating a tied atom fractionally only in selecting the quantile. Some shore contributes conditional mass at least delta. There is one actual decoder g there with opposite conditional product expectation <=4r/delta. At most 2delta of the opposite conditional prior has larger score than g (since g is in the top quantile). For other opposite labels h, sigma(B_g minus B_h)>=sigma(B_h minus B_g). Thus except for at most 4r/(delta ell^2) more, sigma(B_h minus B_g)<=ell, with ell=delta. Including originally y-positive opposite markers costs at most delta more. The resulting opposing exceptional prior mass is at most 132p^-3/2, since r<=32p^-6. Nothing about the identities of selected marker labels is averaged after this step.

At least half the actual surviving stock uses one of the two losing directions. Within that stock greedily cover at least half the mass by literal open rows of selected actual receivers, adjoining/deleting a chosen center itself if necessary and discarding the at most p^(9/8) selected atoms. Until the halving threshold the original recurrence y_T>=e^-1 p^-1 mu(T)^lambda, with actual atoms negligible, gives relative positive row >=p^-17/16 and <=p^9/8 actual steps eventually. Discard ONE actual union of the selected decoders' leaks in D minus U, mass<=p^9/8 epsilon_*. Intersect the actual retained opposite marker stock over these steps, losing at most 132p^-3/8 of its TRUE original prior. Thus there is an actual Y_bad, w=mu(Y_bad)>=b/8, and for EVERY retained opposite marker h the true old row satisfies

    sum_{z in N(h) intersect Y_bad} mu_z/u_z <= ell p^9/8 = p^-3/8.

Retain the actual old packet, losing at most 132 R_m p^-3/8 income from inclusion caps. In particular its actual maximum old stable weight is at least a_eff. Compare one actual maximum witness on this retained marker set to old stable sets on the WHOLE Y_bad. The expected cheaper-conflict fee under mu_Ybad is <=a_eff e if one uses a witness of weight a_eff or bounds by monotonicity from the larger actual maximum, with e=old row fee/w. The original feasible damping and Bernoulli KL yield G_Y>=D_Ber^-(a_eff e||a_eff)>=a_eff(1-e+e log e). The exact (2) averaged on Y_bad and its ONE actual remainder cancels pi and gives G_Y+eta/w<=t h_bin(w)/w<=t[log(8/b)+1]. This contradicts (43.7). All supports used in that partition are proper. QED.

If this slice was extracted from an outer planting, the polynomial contribution to the original law additionally uses its actual original slice mass or prior domination. It cannot be silently promoted to the original unconditioned problem. In the standard R35 planted two-thin rectangle use its checked fixed-b0 row and fixed-a0 column restrictions to construct U and the actual tau_i; the constant restriction losses and any polynomial initial slice mass must be restored.

## 3. Known common/first-private receipt overlap removes one material income

Here no packet on U is needed. Suppose the ACTUAL original first U receipt Gamma_U and the first B-private receipt Gamma_B both feed the SAME genuine X subset D minus U, mu(X)=w=p^-o(1); after literal restrictions their receiver densities on X are >=ell_U mu and >=ell_B mu. Both ell values are >=p^-1/8. The U source cap is mu_U and its old pair cap mu_U(q) mu_y/max(u_q,u_y), with receiver upper cap mu. The B source cap is the same tau_B and its pair cap is tau_B(b) mu_y/max(u_b,u_y). These are actual overlaps of recorded first receipts, not two priors with the same unnamed posterior.

Set r=64 epsilon_*/(mu(U) ell_U w). Trim U by beta<=r/2, losing at most ell_U w/16 of true source mass. If F>=r on >=w/8 of actual X, the native already recorded flow there keeps mass >=ell_U w/16 after that trim. The proof of (43.6), using U rather than a renormalized source, gives j>=mu(U)(r/2)(ell_U w/16)=2epsilon_*. Thus j<p^(-d-1) implies F-low on at least 7w/8. The same decoder produces a literal old-cold Y_bad of width at least a fixed fraction of w. Now r<=p^(-47/8+o(1)), so per-center exceptional prior is <=p^(-11/8+o(1)), total loss <=p^(-1/4+o(1)), and the pointwise old row cost is still <=p^-3/8.

B CANNOT be the losing marker in this decoded cut: its true retained Gamma_B into Y_bad would have mass >=ell_B mu(Y_bad), but summing the actual old cap bounds it above by its true discarded marker prior plus p^-3/8. The former lower bound is at least p^(-1/8-o(1)), exceeding the latter. Consequently A is the actual loser. Apply the true Bernoulli score toll on Y_bad. If w^t->b0>0, then B_Ybad(mu_Ybad)<=-log(b0)+o(1), using the original radius and (2). Therefore one fixed true A packet income a_A>1-b0 with a fixed margin excludes small j, and no B income assumption is needed. A literal active subsidy xi E_mu_Ybad f bounded below by D0>0 reduces the required threshold to 1-b0 exp(D0) with fixed margin via the exact (2). The active subsidy must be on this same actual Y_bad (or a real entire preselected X substock so it is inherited), not on a different outside portal.

Alternative without a recorded U overlap: on each genuinely ready substock Y of the B receiver with width Omega(w), if the actual old clipped incomes for U' and that Y sum above one with fixed slack, real crossing Hall/cover gives a positive flow. Formula (43.6) then pays polynomial j. In the same subpower-width setting this also forces the q-free cold cut to be A-losing. Both alternatives quantify the exact extra real source information; neither forces it globally.

## 4. Gap

Tiny J now forces a new old-cold physical outside receipt *without starting from a paid q*. In the low-income regime the failing side can still have too little rank, and the actual receivers of the needed receipts can avoid each other. The analogue with a fixed prescribed donor q and all foreign chords is not supplied. In particular the work does not deduce the missing complement debit or active provenance from earlier optimizers. The general EH conjecture remains open.
