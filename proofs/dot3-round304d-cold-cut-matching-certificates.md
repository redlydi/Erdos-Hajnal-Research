# R304d — cold relative cuts force real powered matching moments

**PROVEN.** A converse form of the heavy/light R304 argument isolates a specific necessary certificate for failure of the original two-bank gate. An additional elementary criterion describes what would suffice for a genuine negative result on a full original R35 owner. The two criteria are not equivalent, and no such full-owner counterexample has been extracted.

## 1. Quantitative converse on any physical cut

Use the notation of R304b, without assuming any matching moment bound. Let c_W be its intrinsic arc capacity formed from the actual weak probability W and positive prices q. Suppose finite maxflow with the exact W unaries and those c_W arcs has value delta in (0,1). Take an actual mincut of unary bill b<=delta. The restricted W has residual mass g>=1-b>0. Let C_R be THE ACTUAL maximum of sum q_e^r over genuine induced cross-matchings entirely on this residual physical cut. It is positive because there is at least one true residual legal record.

For arbitrary T>0 use the heavy/light proof, with this actual C_R. Here the factor two can be removed: each unordered distinct pair of conflicting light records has at least one ordered orientation with a legal foreign pair. Choose only one such orientation. This selection injects the charged record pairs into the ordered summands of the residual c_W area (distinct ordered record pairs remain distinct summands even if their foreign arc coincides). Heavy diagonal summands are separate from all light-light summands. Thus

    residual c_W area >= a/T + [T(g-a)-C_R]_+/T^2
                       >= g/T-C_R/T^2

for every T>0 without any one-atom or Bernoulli legality assumption. Taking T=2C_R/g yields area >=g^2/(4C_R). Since mincut arc bill <=delta-b,

    C_R >= (1-b)^2/[4(delta-b)] >= (1-delta)^2/(4delta).        (304d.1)

A zero denominator would contradict the positive lower bound, so cannot occur for b<=delta<1. The certificate is a large *actual* signed induced cross-matching moment, not a certificate consisting of separately chosen edges.

For the price-order relative capacity c_t in R304b, choose the more massive of the two residual true price-order sublaws (mass >=g/2) and apply the same bound to it; its intrinsic capacity is bounded by c_t. This gives

    C_R >= (1-delta)^2/(16delta)                              (304d.2)

when delta is the relative c_t maxflow value. Symmetric capacity w_xw_y min(t_x,t_y)^(-2r) dominates c_t, so the same implication holds for coldness under the symmetric capacity as well.

Suppose actual hard original m,t, W unaries <=D m^{1-Bs}, t>=K m^s, and fixed r. Then c_t is at most K^{-2r}D^2 (m_xm_y)^(1-(B+2r)s) pointwise. If the raw AP maxflow at exponent B+2r is p^{-omega(1)}, the c_t maxflow is at most K^{-2r}D^2 times it (scale down any c_t legal flow by the polynomial factor >=1). Consequently the residual physical cross-matching moment is p^{omega(1)} for this fixed r. This necessary condition under the original weak-law hypothesis holds regardless of H-freeness or full optimizer; R301/R303b show it is impossible for their proved signs/classes.

## 2. A concrete sufficient certificate of full-optimizer NRW failure

Let X,Y be any precisely fixed two banks in a genuine full original hard optimizer and suppose all legal pairs across those banks are precisely a literal induced cross-matching (of the required sign). Suppose its endpoints admit a polynomial weak unary law: for some fixed B,C,

    sum_{matched (x,y)} min(m_x^(1-Bs), m_y^(1-Bs)) >= p^(-C).

This is exactly sufficient to normalize the displayed min-mass law to a genuine legal probability W with unaries <=p^C m^(1-Bs). On this SAME cut, for every fixed B',C', any proposed full AP flow has

    |Gamma| <= p^{C'} sum_{matched (x,y)} (m_xm_y)^(1-B's)
             <= p^{C'} M^(1-2B's) sum_{matched pairs} sqrt(m_xm_y)
             <= p^{C'} M^(1-2B's)
             = p^{-omega(1)}.

The final Cauchy–Schwarz holds because no real endpoint is repeated: sum sqrt(m_xm_y)<=sqrt(m(X)m(Y))<=1. The hard original M bound absorbs every fixed polynomial in p at the late scales. This proves an exact form of the obstruction: extracting such a matching with polynomial total unary AP capacity on a **true full original optimizer** would refute the stand-alone two-bank universal gate. R302b constructs it under exact Euler and old saturated prices only, and explicitly violates full proper-support comparisons.

## 3. Why the converse is not yet a full counterexample

Equation (304d.1) or (304d.2) yields a powered-price moment sum (t_xt_y)^r, not the min endpoint AP capacity in §2. A huge fixed-r price moment does not force the latter to have polynomial mass in the extreme ancient regime.

In fact the direct feasible-old-price proper-support test, with y<=1, implies sum_{x in T} t_x^(1/s)<=1 on every proper nonempty T: choose prior proportional to t_x^(1/s), so the entropy plus price portion equals s log of this sum, and the radius term is nonnegative. It does NOT imply a bound at a fixed r as s->0. Thus the original proper-support comparison at that one price vector cannot by itself pay off the fixed-r matching extraction. Any proof needs a genuine additional graph/score mechanism; any negative result requires a true full owner (not just first-order stationarity).

The independent retained Astra 6.2 MAX lane verified the injection of charged conflicts into ordered foreign-arc record summands and the optimized quadratic converse. Coordinator checked the exact weak-law criterion and Cauchy–Schwarz atom bound. No claim of universal NRW closure or new EH theorem.
