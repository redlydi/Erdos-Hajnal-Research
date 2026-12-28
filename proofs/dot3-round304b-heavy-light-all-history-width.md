# R304b — heavy/light exact relative width on arbitrary ancient conditional histories

**PROVEN.** The R304 near-full intrinsic and relative-price gate does not need *any* pointwise bound on W, maximum atom hypothesis, or age assumption. This removes its conditional Bernoulli legality requirement entirely, including deterministic conditionals on arbitrarily ancient histories. The result is a relative old-price width theorem; conversion to raw full AP still requires an appropriate original face/price bound and the graph-specific matching-moment theorem.

## 1. Pure finite graph statement

Fix actual disjoint X,Y, and legal pairs all the pairs of one specified physical sign (per-role pin guards may already be included in the banks). Let arbitrary positive prices t_x,t_y<=1 and q_xy=t_x t_y. Suppose for every actual induced cross-matching of that legal sign on this physical cut, sum q_xy^r<=C, for fixed r>0, C>=0.

Take ANY actual probability W supported on legal pairs, with unaries w_x,w_y. No bound on W's cells or marginal densities is assumed. Define c_W as in (304.2). Also define W^+ on true records with t_x<=t_y, W^- on the rest, with unnormalized actual unaries w^+,w^-. Define the price-order capacity

    c_t(x,y') =
        w_x^+ w_y'^+ t_x^(-2r) + w_x^- w_y'^- t_y'^(-2r).       (304b.1)

For any 0<epsilon<1 there exists a true legal sublaw Gamma on the very same X,Y with unaries <=w_x,w_y and mass >=1-epsilon, under either of the following fixed arc capacity systems (separate existence):

    Gamma(x,y') <= 16(C+1) epsilon^(-1) c_W(x,y'),             (304b.2)
    Gamma(x,y') <= 64(C+1) epsilon^(-1) c_t(x,y').             (304b.3)

In particular c_t <= w_x w_y' min(t_x,t_y')^(-2r). No polynomial smallness or largeness condition on atom scales, epsilon, or W is needed for this finite result.

## 2. Heavy/light replacement for Bernoulli legality

Fix any unary-cheap physical cut of bill b<1-epsilon (the other cuts already suffice), g=1-b. A residual legal sublaw W_R of mass >=g survives. It is the true restriction of W to surviving labels, not normalized. Put T=4(C+1)/g. Split its actual records into

    heavy e: T W_R(e)/q_e^r > 1,
    light e: T W_R(e)/q_e^r <= 1.

Write a for heavy W_R mass. For every heavy record, its DIAGONAL term e=f in c_W residual area contributes at least

    W_R(e)^2/q_e^r > W_R(e)/T.

The sum over those terms is at least a/T. This remains valid even when the heavy record has concentration one, or an arbitrarily small original atom. No sampling of heavy records occurs.

On light records alone perform the actual independent Bernoulli selection with probabilities pi_e=T W_R(e)/q_e^r, always legal by definition. Expected sampled q^r weight >=T(g-a). For each unordered pair of distinct sampled light records sharing an endpoint or having a legal foreign crosspair, remove the cheaper q^r record (union of all marked labels). Survivors form a true induced cross-matching; their weight <=C. Exactly as in R304 the expected light conflict cost is at most 2T^2 times the sum of residual legal c_W terms of type light-light. Thus those terms have sum >=[T(g-a)-C]_+/(2T^2).

Crucially the heavy diagonal terms and the light-light ordered record terms are DISJOINT as summands, even if they land on the same physical pair. Sum them without double charging:

    residual c_W area
      >= a/T + [T(g-a)-C]_+/(2T^2)
      >= g/(2T)-C/(2T^2)
      >= g^2/[16(C+1)].                                   (304b.4)

This proves exactly the quadratic deficit bound needed for the near-full mincut proof, without the R304 atom-legal assumption. With capacity (304b.2), the arc bill on the cheap cut is >=g^2/epsilon>=g; total bill >=1. All other cuts have unary bill >=1-epsilon. Actual maxflow proves (304b.2).

## 3. Price-order relative upgrade, also without old ages

For (304b.3), after unary trim take whichever one of the two literal t-order sublaws has residual mass >=g/2. For that group let its actual residual mass be g_dir; take T=8(C+1)/g. The same heavy/light argument bounds its intrinsic residual c_W_dir area below by

    g_dir/(2T)-C/(2T^2) >= g^2/[64(C+1)].

For records e=(x,y) and f=(x',y') both in W^+, q_e^r >= t_x^(2r), so their inverse-max factor is <=t_x^(-2r). Therefore all c_W_dir terms landing on x,y' are bounded by w_x^+w_y'^+ t_x^(-2r) (full group marginals dominate the residual ones). For W^- the inverse charge is instead paid entirely by t_y'^(-2r), since q_f^r>=t_y'^(2r). Both cases are dominated by the fixed capacity c_t in (304b.1). Heavy diagonal terms obey the same bound, because each heavy record also belongs to this one group.

Thus every cheap cut has c_t area >=g^2/[64(C+1)], giving (304b.3) by the same maxflow. The selection of group per cut is only used to verify a lower bound against the fixed c_t, not to change capacities while routing.

## 4. All histories: no small-atom escape in the intrinsic relative bound

Let R(h) be an arbitrary actual finite history law, and suppose on each h an actual conditional weak W_h is supplied on its predetermined physical banks. The old prices and sign-specific matching-moment bound are common to all these banks. Apply the finite theorem independently at each h, retaining original R. No conditional probability, atom bound, or uniform conditional density multiplier is required. This gives joint mass >=1-epsilon and preserves the exact original history marginals as upper bounds, and every original history-plus-one-new-coordinate projection as an upper bound. The conditional two-coordinate cap is exactly (304b.2) or (304b.3) with the actual conditional W_h and same old prices.

If additionally t_x>=K m_x^s (original floor), then (304b.3) yields the full conditional bound

    R(h)Gamma_h(x,y)
      <= 64(C+1) epsilon^(-1) K^(-2r)
          R(h) w_h(x) w_h(y) min(m_x,m_y)^(-2rs).            (304b.5)

It is relative to the ACTUAL conditional product marginals, and is valid even if these are concentrated on singletons. This is stronger than needing a polynomial relative conditional density to even construct the law. To claim a raw product AP bound against the original reference m on full histories, one still needs the actual right side of (304b.5) to be controlled by the permitted full-history cap; arbitrary proper projection caps do not imply this, as R53 showed. In particular a rare history can have both conditional marginals concentrated. We do not replace R(h) by a different history prior or assert a nonexistent independent conditional law.

A useful entropy version: normalize the joint Gamma by its total mass Z>=1-epsilon. Let Q(h,x,y)=R(h)w_h(x)w_h(y), a true probability (reference product only, not a purported legal law). Using (304b.3) and integrating the logarithm gives

    D(Gamma/Z || Q) <= log[64(C+1)/(epsilon Z)]
                     + 2r E_{Gamma/Z} log(1/min(t_x,t_y)).

The full dependence cost with respect to the actual historic product prior is thus explicitly paid by the ORIGINAL endpoint prices. No artificial bound on the last expectation (which can be very large for ancient atoms) is imposed.

## 5. Precise status

R301/R303b prove the required matching norm for the actual edge sign on C6-free or C7-free graphs, and for the nonedge sign on their complements. There the intrinsic relative, almost-full, same-history width upgrade is unconditional, even in arbitrarily concentrated conditional histories. The opposite sign on C7-free graphs has a structural matching-norm counterexample (R303); no full-original-optimizer counterexample or universal raw joint AP law has been proved here.

The retained real Astra 6.2 MAX barrier-audit lane independently discovered and checked the heavy/light correction, including exact diagonal bills and absence of duplicate charging. Coordinator verified (304b.4), price-order mincuts, and the same-history entropy inequality. This is a new elementary result, not a Lean formalization. General EH remains independently kernel-refuted; only mathematically valid scoped NRW statements are pursued.
