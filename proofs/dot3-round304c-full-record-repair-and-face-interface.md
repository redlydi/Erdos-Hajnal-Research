# R304c — full-record AP repair from two proper history faces

**PROVEN.** R304b removes all conditional atom-legality assumptions. Here we derive a raw FULL-record AP cap using only the two actual history+one-endpoint face caps of a supplied legal weak law, irrespective of how ancient/variable the history is. This is not a proof of all the faces that forget historical coordinates; those have a separate exact moment interface below.

## 1. Input and raw full-record output

Let H denote here a fixed ordered finite actual history (not the forbidden graph parameter). Write h=(h_1,...,h_j) for its genuine physical tuple and M_h=product_i m(h_i) (one for the empty tuple). A supplied true probability W(h,x,y) has history law R(h). On each history let W_h be its conditional pair law, with actual precisely fixed role banks encoding all static pin signs. Distinct role labels and true required signs are part of the legal input and pair banks; no cross-history mixing. Assume the graph-wide fixed-sign induced matching moment of R304b, with true old positive t_i=u_iv_i>=K m_i^s and constant C,r.

Suppose two genuine full-history proper projection caps hold pointwise,

    W_{HX}(h,x) <= D (M_h m_x)^(1-Bs),
    W_{HY}(h,y) <= D (M_h m_y)^(1-Bs).

No conditional cap on W_h is assumed. D polynomial in p and B fixed in the application, but the following finite inequalities are explicit. Choose 0<eta,epsilon<1. Discard histories with R(h)<eta M_h. This removes <eta total mass, because sum_h M_h<=1 over distinct actual ordered history tuples (indeed even the whole unconstrained product has sum one). Apply R304b's near-full relative price gate to EVERY retained conditional W_h, with the same epsilon. Pool the resulting conditional sublaws Gamma_h on precisely the old histories under the original weights R(h). Call the joint output L(h,x,y). Then

    |L| >= (1-eta)(1-epsilon),

and every face involving at most one new endpoint is pointwise dominated by the corresponding face of the original W, since this is true for the full history and both endpoint marginal ceilings conditionally, then persists under summation. The history is not changed.

The exact relative bound (304b.5) gives on each retained record

    L(h,x,y) <= 64(C+1) epsilon^(-1) K^(-2r)
          [ W_{HX}(h,x) W_{HY}(h,y) / R(h) ]
          min(m_x,m_y)^(-2rs)
      <= 64(C+1) D^2/(epsilon eta K^(2r))
          M_h^(1-2Bs) (m_x m_y)^(1-(B+2r)s).

We used R(h)>=eta M_h and min(m_x,m_y)^(-2rs)<=(m_xm_y)^(-2rs). Therefore with fixed B'=max(2B,B+2r),

    L(h,x,y) <= [64(C+1)D^2/(epsilon eta K^(2r))]
                   (M_h m_x m_y)^(1-B's).                   (304c.1)

This is the actual full joint atom-power cap, rather than only a conditional relative product. It requires no cap on a single conditional W_h, no atom age ordering across histories, and no small-atom Bernoulli argument. For inverse-polynomial eta,epsilon it preserves almost all mass with a fixed polynomial AP multiplier under the original parameters.

In particular the C6- or C7-free edge-sign gate (complement-dual sign) now upgrades true weak histories to near-full actual fully paid records from proper face caps, with the old history unchanged.

## 2. All mixed faces: precise sufficient condition

A mixed face retaining BOTH endpoints and a subset S of historical roles needs a separate bound. Write s_0 for actual retained history labels (not the exponent s), and M_{s_0}=product_{i in S}m(h_i). Define actual price-tilted conditional marginals of the supplied W_h,

    T_X(h,x)=sum_y W_h(x,y) (t_x t_y)^(-r/2),
    T_Y(h,y)=sum_x W_h(x,y) (t_x t_y)^(-r/2).

Use the intrinsic capacity system (304b.2) when constructing L (rather than the relative price system). The same mass bound and all single-endpoint face domination hold. For every fixed physical s_0,x,y,

    L_{SXY}(s_0,x,y)
      <= 16(C+1)/epsilon
            sum_{h: h_S=s_0} R(h) T_X(h,x) T_Y(h,y)
      <= 16(C+1)/epsilon
          sqrt(sum_{h:h_S=s_0} R(h)T_X(h,x)^2)
          sqrt(sum_{h:h_S=s_0} R(h)T_Y(h,y)^2).               (304c.2)

The first inequality uses 1/max(a,b)<=1/sqrt(ab) in the actual conditional c_W, and the second is Cauchy–Schwarz on the original history fiber. Dropped histories may be included on the right, increasing it. Thus the exact measured per-face moment hypotheses

    sum_{h:h_S=s_0} R(h)T_X(h,x)^2
            <= A M_{s_0}^(1-Bs) m_x^(2-2Bs),
    sum_{h:h_S=s_0} R(h)T_Y(h,y)^2
            <= A M_{s_0}^(1-Bs) m_y^(2-2Bs)

imply ALL these old mixed AP faces with multiplier 16(C+1)A/epsilon and exponent B. This is conditional on the explicit original moments for each face; no independence beyond the product used for upper bounding the sum.

Alternatively choose the relative price capacity system, for which
    L_{SXY}(s_0,x,y)
        <= 64(C+1) epsilon^(-1) min(t_x,t_y)^(-2r)
               sum_{h:h_S=s_0} W_{HX}(h,x) W_{HY}(h,y)/R(h).

One uniformly paid conditional unary on each retained history, e.g. W_h(y)<=E m_y^(1-Cs), together with the other supplied old face W_{SX}, then pays the full mixed face. Indeed replace W_{HY}/R by this bound, sum W_{HX} over the history fiber and use the original price floor to absorb min(t_x,t_y)^(-2r). When the uniform unary is available on either side depending on the history, split the sum into the two literal sets of histories and use the two original faces, costing at most a factor two.

## 3. Why full record is not all-face width

Summing (304c.1) over missing historical coordinates is NOT legitimate as an AP inference: sum_i m_i^(1-B's) can be arbitrarily large under tiny ancient atoms, so the resulting projection bound may have superpolynomial loss. Nor does an arbitrary original proper projection cap control (304c.2), which has conditional tilted square moments. For example a hidden history identifying an index i can have W_h a mixture of (x=i,y=uniform) and (x=uniform,y=i). The original XY distribution may be diffuse though the conditional product has a heavy diagonal. This example only explains failure of the product-moment inference, not impossibility of finding some better flow with all mixed caps.

Consequently (304c.1) is a genuinely unconditional full-record AP repair under the stated true-law and matching-norm inputs. An all-face repair additionally needs (304c.2), the alternative conditional unary bound, or a stronger joint multi-face transport proof. The intrinsic c_W and relative c_t capacity systems are alternative routes; their caps are NOT asserted simultaneously for the same selected output unless separately proved. In particular full-record (304c.1) comes automatically from the relative route, whereas (304c.2) is a different sufficient route using the intrinsic capacity. If an all-face result uses both, it must verify the whole-history moment (S=H) too, or prove the requisite compatible capacity. The graph-specific matching-moment input still fails for arbitrary sign/forbidden graph (see R303 opposite-sign fixture).

The retained independent Astra 6.2 MAX lane supplied and checked the full-record denominator trim and the exact moment interface. The coordinator verified the old-price factors, physical history partition, full AP exponents and the separate-cap caveat. This is not a full universal NRW closure. General EH is externally and independently kernel-refuted.
