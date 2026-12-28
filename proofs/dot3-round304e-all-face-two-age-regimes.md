# R304e — simultaneous all-face AP preservation in two history-age regimes

**PROVEN.** Upgrades R304c from just the full record to ALL nonempty projections on substantial classes of actual histories, with near-full width. The exact unresolved intermediate regime is explicit. Uses the same sign-specific matching moment; no arbitrary H assumption.

## 1. Input

Use R304b/c notation. W is a supplied true weak probability on finite actual records (h,x,y), with all required physical signs and distinct roles, and ALL proper face caps at common exponent B and multiplier D polynomial in p (in particular the full-history and history+endpoint caps). All h-dependent external pin signs are encoded by membership of the two banks. Let
    E=log(1/M_h)=sum_i log(1/m(h_i)),
    A_x=log(1/m_x), A_y=log(1/m_y).
Keep original t>=K m^s and the fixed signed matching-moment theorem (304.1). Fix L>=1. Let s>0 be late with (B+1)s<1. Classify each true record into the following disjoint groups, according to its ACTUAL ages:

* comparable X: E<=L A_x;
* comparable Y: E>L A_x but E<=L A_y;
* extremely old history: neither comparable condition holds, and E>=(A_x+A_y)/s;
* intermediate: all remaining records.

For the first two groups use the same old physical role banks with the indicated static age masks (for the second group both A_x<E/L and A_y>=E/L can be encoded in the individual banks). Each subgroup is a true sublaw of W with conditional legal pairs of the same sign on its static masked banks; unused pairs may reroute only within those banks. The masks use only fixed h and one endpoint, and hence are genuine bank membership tests.

## 2. Comparable regime: all mixed faces, not just full AP

For each of the two comparable groups let W^g be its original actual submeasure and R_g(h) its actual history mass. Discard h with R_g(h)<eta M_h, for each group separately. Cost <=eta per group across all actual h since sum_h M_h<=1. Retain the original R_g and apply the unconditional R304b price-order relative gate to each nonzero conditional W_h^g under its own banks, with error epsilon.

For comparable X the new actual x satisfies A_x>=E/L. Using the original full-history X-face and the retained R_g(h)>=eta M_h,

    W_h^g(x) = W^g_{HX}(h,x)/R_g(h)
             <= (D/eta) M_h^(-Bs) m_x^(1-Bs)
             <= (D/eta) m_x^(1-(B+LB)s).

Thus even though the endpoint can be arbitrarily ancient, one of the two conditional marginal ceilings is now a raw AP ceiling, uniformly within this static group. The resulting joint output L_g satisfies, by R304b with min(t_x,t_y)^(-2r)<=K^(-2r)(m_xm_y)^(-2rs),

    L_g(h,x,y)
      <= 64(C+1)D/(epsilon eta K^(2r))
         m_x^(1-(B+LB+2r)s) m_y^(-2rs) W^g_{HY}(h,y).

For EVERY retained history subset S (including empty and full) sum over h restricting to s_0 on S, using the original true W^g_{SY} face cap (which is dominated by W_{SY}, a proper face as X is absent). Hence

    L_{g,SXY}(s_0,x,y)
      <= [64(C+1)D^2/(epsilon eta K^(2r))]
         (M_{s_0} m_x m_y)^(1-(B(1+L)+2r)s).

This includes the full record and every face retaining both endpoints. All other faces are dominated by W^g since the output preserves true original history plus one-endpoint marginal ceilings. For comparable Y apply the identical calculation using the original HY conditional and summing the SX face. No new history or different original bank is used.

## 3. Extremely old history: keep the original physical law

For the third group perform NO rerouting: let its new law equal W restricted to those actual records. All proper faces are automatically dominated by W. The original full-history face gives on this group

    W(h,x,y) <= W_H(h) <= D exp[-(1-Bs) E]
        <= D exp[-(1-(B+1)s)(E+A_x+A_y)],

because s E >= A_x+A_y >= (1-(B+1)s)(A_x+A_y). Thus the full-record AP cap already follows at exponent B+1. This is a true estimate on originally present records; no inference of conditional independence.

## 4. Simultaneous pooled consequence

Let original W mass of the first three groups be g. Pool their outputs using their original absolute submeasures (not resampling history). Then total mass is at least (1-epsilon)(g-2eta). With

    B_new=max(B+1, B(1+L)+2r),
    D_new= 128(C+1) D^2/(epsilon eta K^(2r)) + D

(and D>=1), every nonempty face of the output, including the full record, has the genuine raw atom-power cap with multiplier D_new and exponent B_new. The two comparable groups contribute at most twice their uniform bound; the third contributes the already established original cap. For faces involving at most one endpoint the groupwise domination even gives the original W bound. All actual signs hold by the true weak law on the kept records and by the actual static masked banks in the two rerouted groups. All probabilities retain original history weights.

Thus if g is near one, this is a near-full all-face upgrade with only fixed polynomial overhead. If g is merely polynomially positive, use eta<g/4 and fixed epsilon to obtain a polynomial law, with the same fixed exponent B_new. Neither result assumes bounded atomic age.

## 5. Exact remaining age regime

The only excluded records have simultaneously
    E>L max(A_x,A_y),
    s E < A_x+A_y.

As L is a fixed constant chosen independently of p and s->0, it remains possible that E/max(A_x,A_y) tends to infinity while s E/(A_x+A_y) tends to zero. This is the intermediate history-age obstruction: neither a uniformly paid conditional unary nor the full history's exponent slack is enough by the present proof. R304c still gives a near-full raw FULL-record law there, but not all projections forgetting historical roles. Increasing L with p would increase B_new and is NOT a valid fixed-parameter AP closure.

The retained actual independent Astra 6.2 MAX lane proposed and checked the two regimes; coordinator independently verified the static age masks, history group denominator trim, summation of every mixed face and exact full-cap exponent. This is an all-face result in the two specified regimes. It does not derive g polynomially positive from the full arbitrary original optimizer, nor the sign-specific matching norm outside its proved scope. No universal NRW closure or affirmative general EH claim.
