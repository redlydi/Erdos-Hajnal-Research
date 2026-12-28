# R304 — near-full, relative-cap fixed-bank width under the matching-moment theorem

**PROVEN.** Strengthens R301/R303b from inverse-polynomial mass to arbitrarily near-full mass while retaining the input law's exact marginal *ceilings* (not merely polynomial dominating ceilings). It also gives a relative, conditional-price-sensitive arc bound. It applies to the actual edge sign of C6-free or C7-free graphs and the complement-dual sign, and to any other actual legal sign for which the weighted cross-matching moment below is proved. No full-optimizer NRW for arbitrary signs is claimed.

## 1. Exact input

X,Y are precisely fixed disjoint actual vertex banks; legal pairs are ALL cross pairs of a specified actual sign e. No arbitrary pair-specific eligibility mask. Let W be a genuine probability on these pairs, with exact unaries w_x,w_y. Original positive atom masses m, stable and clique prices u,v, t_x=u_xv_x<=1, and q_xy=t_x t_y. Assume both original ranks are unit-feasible and t_x>=K m_x^s; W unaries bounded by D m_x^(1-Bs) for polynomial D, fixed B, original hard tiny atoms M=p^{-(1-o(1))/s}, and original K=exp(-xi)p^{-xi}.

Assume that for fixed r>0 and fixed C_r>=0, on every genuine induced cross-matching of the specified legal sign (all foreign crosspairs have the opposite sign, all endpoints distinct),

    sum_{records (x,y)} q_xy^r <= C_r.                         (304.1)

This is the actual R301/R303b proved structural norm for the listed signed graph classes. In what follows 0<epsilon<=1/2 with epsilon^{-1} at most a fixed power of p. All estimates hold late uniformly in the original hard scales. For exact finite input one may instead check the Bernoulli bound in §2 directly.

Define the relative actual price capacity on legal pairs x,y' by

    c_W(x,y') =
        sum_{y,x'} W(x,y) W(x',y') / max(q_xy^r,q_x'y'^r).      (304.2)

Sum only over actual positive W records; the denominator is positive. Let W^+ be the actual sublaw with m_x<=m_y and W^- its complementary sublaw. Denote their unaries w_x^+,w_y^+,w_x^-,w_y^- (unnormalized).

## 2. A quadratic Hall deficit bound, entirely on the original cut

Use physical flow with the exact input unaries as upper bounds. Consider any cut that charges unary budget b (source labels removed and/or target labels removed); write X',Y' for the surviving labels. If b<1-epsilon, set g=1-b>epsilon. At least g of W survives on the actual X' times Y', since W has precisely these unaries. Write W_R for the surviving law; do not normalize it.

Take T=4(C_r+1)/g and independently sample each true residual legal record e=(x,y) with probability pi_e=T W_R(e)/q_e^r. These are legitimate probabilities for late p: choose its endpoint of smaller mass a (which can vary by record), then

    W_R(e)<=D a^(1-Bs), q_e>=K^2 a^(2s),
    pi_e<=T D K^(-2r) M^(1-(B+2r)s)=o(1).

Here T<=4(C_r+1)/epsilon is polynomial in p and the exponent of M is positive late. The expected sampled q^r weight is at least T g=4(C_r+1).

A conflict is a pair of different sampled records sharing a physical endpoint or having at least one actual legal foreign crosspair. Sharing an endpoint necessarily also gives a legal foreign crosspair (it coincides with one of the original legal pairs). Mark the cheaper q^r record for deletion for every conflict, then remove the union of marked records. The survivors are an actual induced cross-matching and hence total weight <=C_r by (304.1). For each unordered pair of records e,f, expected marked cheaper weight is at most

    T^2 W_R(e) W_R(f)/max(q_e^r,q_f^r).

Sum over both ordered foreign directions with a safe overcount factor 2. Every charged direction uses an actual legal residual pair x,y'. Thus total expected loss is at most

    2 T^2 sum_{actual legal (x,y') in X' times Y'} c_W(x,y').

Comparing with the preweight and surviving maximum gives

    sum_{residual legal pairs} c_W >= g^2/[16(C_r+1)].          (304.3)

Indeed 4(C_r+1)-C_r>=3(C_r+1), and 2T^2=32(C_r+1)^2/g^2, which even gives 3g^2/[32(C_r+1)]. The stated conservative constant is valid.

Exactly the same argument works if, after unary trim, we retain only the more massive of W^+ and W^- restricted to the residual cut. Its mass >=g/2. Now take T=8(C_r+1)/g to obtain the same expected preweight lower bound. On W^+, every sampled record (x,y) has q_xy>=K^2 m_x^(2s); for a foreign legal pair x,y' use the entire inverse-price charge from the record incident to x. On W^-, use the record incident to y' instead. Thus the relevant capacity can be bounded by

    c_age(x,y') = K^(-2r) [
         w_x^+ w_y'^+ m_x^(-2rs) +
         w_x^- w_y'^- m_y'^(-2rs)].

Overcounting both foreign directions as above and using the selected group gives

    sum_{residual legal pairs} c_age >= g^2/[64(C_r+1)].        (304.4)

This uses unnormalized group marginals of the ACTUAL weak law, not independent samples substituted for that law. The orientation may be chosen separately for each cut in the proof of the cut inequality; the fixed capacities c_W and c_age do not depend on the cut.

## 3. Near-full relative gate

Use unary capacities w_x,w_y and fixed arc capacities either

    (16(C_r+1)/epsilon) c_W(x,y')                          (304.5)

or

    (64(C_r+1)/epsilon) c_age(x,y').                        (304.6)

Every mincut with unary bill b>=1-epsilon already suffices. For b<1-epsilon, (304.3) or (304.4) gives arc bill >=g^2/epsilon>=g=1-b. Thus by exact finite maxflow a true signed law Gamma on the SAME fixed banks exists, with

    |Gamma| >= 1-epsilon,
    Gamma_X <= W_X, Gamma_Y <= W_Y,

and either bound (304.5) or (304.6), according to the chosen capacity system. The two are separate possible fluxes and not asserted to hold simultaneously for one flux. Since each unary deficit has total <=epsilon, their L1 losses relative to W's unaries are <=epsilon each. This is a near-full law, not exact equality of marginals; no claim that Gamma is a submeasure of W on full pairs (rerouting is used).

In particular (304.6) yields the convenient pointwise cap

    Gamma(x,y') <= 64(C_r+1) epsilon^(-1) K^(-2r)
                   w_x w_y' min(m_x,m_y')^(-2rs),             (304.7)

and if both unaries obey the original polynomial ordinary AP bounds, then

    Gamma(x,y') <= 64(C_r+1) epsilon^(-1) K^(-2r) D^2
                      (m_x m_y')^(1-(B+2r)s).

This improves R301 to near-unit width with an explicit polynomial multiplier and retains the actual input marginals almost completely. If the original weak law has mass g0>=p^-A, normalize its true marginals by g0, apply the theorem with that polynomial multiplier in D, then scale the output down by g0; mass >=(1-epsilon)g0 with the original upper marginals. No age-band length or ratio restriction is used.

The actual price cap (304.2) also satisfies, for positive marginals,

    c_W(x,y') <= w_x w_y' min(
           E_W[q_e^(-r) | x], E_W[q_f^(-r) | y'])
    c_W(x,y') <= w_x w_y'
           E_W[q_e^(-r/2)|x] E_W[q_f^(-r/2)|y'].

These follow respectively from 1/max(a,b)<=min(1/a,1/b) and 1/max(a,b)<=1/sqrt(ab). They may be much sharper than a worst-age ceiling. They are genuine conditional price moments of the original actual full-pair law.

## 4. Same-history consequence and exact limitation

Let h be a genuine fixed finite history variable with original marginal R(h). Suppose for each retained h an actual conditional weak probability W_h on its exact two physical banks is SUPPLIED; all h-dependent pin signs are encoded by membership of the two banks (no extra pair mask). Assume the same original old weights, graph-specific matching norm and an upper bound D polynomial in p on each conditional unary relative to m^(1-Bs), uniformly in retained h. Apply §3 separately with the same epsilon and retain the original historic distribution R, output joint sublaw R(h)Gamma_h.

Then total mass >=1-epsilon, every actual history projection is dominated by R, and every joint history–single-endpoint projection is dominated by that of the supplied original R(h)W_h; hence all earlier face ceilings involving no more than one of the two new endpoints persist exactly. The new full density satisfies (304.5) or (304.6) conditional on the SAME h, with multiplier R(h), and requires no independence of the two supplied endpoints. In particular with ordinary conditional unary caps bounded by D m^(1-Bs), any prior AP bound on R extends to the full history with the additional product factors and explicit polynomial cost. Submeasures on some retained histories of mass g0 can be handled without a new normalization of original old weights.

This does **not** derive a uniform conditional unary cap from the proper projections of a completely arbitrary law. On ancient narrow histories that bound may fail, and then Bernoulli legality (or a weaker sufficient conditional moment bound) must be proved separately. Likewise rerouting cannot silently violate arbitrary additional foreign pair constraints. The theorem supplies a strong same-bank width upgrade whenever the true conditional weak law and the graph-specific matching norm are available; it does not invent the original joint weak law or resolve cyclic consistency. The opposite sign on C6-/C7-free graphs, and arbitrary fixed H, still require another mechanism, since the matching norm itself is false on the opposite-sign rotation-free fixture of R303.

No general affirmative EH theorem is claimed: its external negation was independently kernel-verified in R301.
