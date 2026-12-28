# R306 — shared-mask unary-cover criterion and the weak law hidden in an obstruction

**PROVEN.** Corrected transport theorem for the R305c common-mask obstruction. It reduces a cheap shared-mask obstruction to a genuine original-face-supported weak law on a projected mask with a large weighted vertex-cover bill. It also gives an explicit fractional-rectangle sufficient condition. No arbitrary mask-specific NRW is assumed.

## 1. Input and weighted cover cost

Retain the R305c actual history law R(h), supplied true conditional weak W_h, actual fixed per-history banks and specified sign. Let W=R(h)W_h. For the appropriate actual signed matching-moment theorem let C>=1 bound the fixed-r moment on every relevant conditional cross-matching and trim. Local polytope P_h has the true original unary ceilings W_h,X,W_h,Y and includes the full-record arc ceiling c_h or a larger one, where c_h is either the intrinsic capacity c^{W_h} or the price-order capacity c_t^{W_h} from R304b.

There are d fixed mixed projection families F=(S,X,Y), with actual retained values s_0 and projected mask M_F inside the face's actual values. Set A_F(M_F)=sum of the target AP (or other given) ceilings on that set. Define B_F(M_F) to be the sum, over actual s_0, of minimum weighted bipartite vertex-cover cost in the bipartite mask graph
    M_{F,s_0}={(x,y):(s_0,x,y) in M_F},
where a chosen x costs W_{SX}(s_0,x) and a chosen y costs W_{SY}(s_0,y). We may restrict edges to actual legal projections of some eligible record so each mask edge has a true legal lift on some history; masks outside this set are irrelevant. These are absolute original ORIGINAL-face masses, not reoptimized carriers. A mask can be genuinely sparse in the target AP area and nevertheless have high B_F.

Let B=sum_F B_F(M_F).

## 2. Turning projected covers into exact per-history bank deletion

Choose weighted minimum vertex covers for each actual s_0 and F. For every fixed h remove from its X bank all x selected by any cover at s_0=h_S, and respectively from its Y bank all y selected there. These are literal static single-role masks on the same h (not pair-specific constraints). Every remaining record avoids every shared mask M_F. The actual supplied W mass lost by all these deletions is <=B, by union bound and the EXACT W_{SX},W_{SY} weights charged to cover vertices.

Write g_h for residual conditional W_h mass. Thus sum_h R(h)g_h>=max(0,1-B). On each actual residual cut apply R304b's heavy/light mincut estimate without reoptimizing the original ceilings. If a local mincut pays unary amount b, residual W mass >=(g_h-b)_+, and its original arc capacity area is at least (g_h-b)_+^2/(kappa C), kappa=4 for c^{W_h} and kappa=16 for the price-order system (original capacities dominate capacities computed from residual sublaws). Consequently its total bill is at least g_h^2/(kappa C) for unscaled local capacities: minimizing b+(g_h-b)^2/(kappa C) on 0<=b<=g_h gives the minimum at b=0 when kappa C>=2; b>=g_h is trivially sufficient. Therefore the exact local maxflow after deleting all shared masks satisfies

    f_h(M)>=g_h^2/(kappa C),
    sum_h R(h)f_h(M)>=(max(0,1-B))^2/(kappa C).              (306.1)

This is a constant/inverse-fixed-polynomial mass, not close to one unless the scaled capacities below are present.

If instead the permitted local ceilings dominate (kappa C/epsilon)c_h for some 0<epsilon<1 (as in the near-full R304b/c upgrade with conservative constants), each local cut with b<g_h-epsilon has arc bill >=(g_h-b)^2/epsilon>=g_h-b. Hence its bill >=g_h, and the other cuts already cost >=g_h-epsilon. In this case,

    f_h(M)>=max(0,g_h-epsilon),
    sum_h R(h)f_h(M)>=1-B-epsilon.                           (306.2)

All quantities refer to the SAME actual weak law and old prices; no alteration to the original full arc ceilings beyond the stated input multiplier has been assumed.

## 3. Quantitative corrected all-face criterion

Let beta be the actual maximum joint feasible mass satisfying these local polytopes and all shared face budgets. Let Theta be the common-mask expression of R305c; beta<=Theta<=(d+1)beta.

If every collection of masks with total AP bill <=delta has original unary cover bill B<=b0<1, (306.1) implies

    beta >= min{delta, (1-b0)^2/(kappa C)}/(d+1).

For the scaled case with b0+epsilon<1 the second entry can be replaced by 1-b0-epsilon. This proves an all-face gate from the stated quantitative cover criterion, with no transfer of history distributions.

Conversely if beta<=delta/(d+1), the common-mask expression has some collection with target AP bill plus exact residual local width <=delta. Therefore under the unscaled local capacities its original cover bill must satisfy
    B >= 1-sqrt(kappa C delta),
and under the scaled local capacities
    B >= 1-epsilon-delta.
In particular at least one mask family has original weighted cover bill >=B/d.

Weighted bipartite vertex-cover integrality (equivalently ordinary maxflow/mincut with infinite arcs for mask edges) says B_F(M_F) is exactly the maximum mass of a true projected weak law supported on that mask, with actual original unaries W_{SX},W_{SY}. Thus any such cold all-face obstruction gives a LARGE old-unary-paid projected mask law of mass >=B/d whose target AP area is <=delta. For S empty this is an actual pair law on the same shared endpoint domains. For nonempty S it is a collection of laws on the true projection fibers weighted by their original face capacities, NOT necessarily a globally legal h-extension. It does not in itself follow that a raw two-bank theorem fails: that theorem permits rerouting to all actual pairs of the required sign and may escape the artificial shared mask.

## 4. Explicit fractional rectangle sufficient criterion

For a fixed F and s_0 suppose M_{F,s_0} is covered by actual rectangles A_i times B_i contained in the mask with weights c_i>=0, so every mask pair is covered with total weight >=1. Choose for each rectangle the side of smaller ORIGINAL one-endpoint face mass. Assign c_i to each label on that chosen side. This is a feasible fractional vertex cover of the mask, so weighted bipartite integrality gives exact integral cover cost no greater than
    sum_i c_i min{W_{SX}(s_0,A_i), W_{SY}(s_0,B_i)}.

Suppose proper AP face ceilings W_{SX}(s_0,x),W_{SY}(s_0,y) <= D r_{s_0} m_endpoint^(1-Bs),
    r_{s_0}=product_{historical labels retained in s_0} m_i^(1-Bs).
Write AParea(R_i)=r_{s_0}(sum_{x in A_i} m_x^(1-Bs))(sum_{y in B_i} m_y^(1-Bs)). Then summing all actual s_0 and rectangles (without normalizing the history) and using Cauchy–Schwarz gives
    B_F(M_F)
       <= D sum_i c_i sqrt(r_{s_0} AParea(R_i))
       <= D sqrt[(sum_i c_i r_{s_0})(sum_i c_i AParea(R_i))].

For S empty r_{s_0}=1. If the measured weighted overlap/congestion of the rectangle cover on each actual face value is <=L, then sum_i c_i AParea(R_i)<=L AParea(M_F). Consequently polynomial weighted cover-size and congestion yield a polynomial all-face gate for sufficiently cheap masks, by §3. The lower cover condition alone does NOT give the congestion upper bound; both are needed. For nonempty S, one must bound the actual weighted sum sum c_i r_{s_0}, not simply the number of rectangle types with the age factor silently ignored.

## 5. R305 counterexample has necessarily high cover cost

For the auxiliary global mask Z of R305/305d, each true conditional rectangle indexed by h is complete as an actual graph, while all off-diagonal pairs of its auxiliary matching are in Z. Any shared vertex cover of Z leaves at most ONE original diagonal record inside each equal-length ell matching rectangle (two surviving edges would have a foreign uncovered pair). Under the equal-chunk W each h originally has uniform matching probability, so residual W mass <=1/ell. Thus
    B_XY(Z)>=1-1/ell,
or after the actual W trimming of R305d, >=1-o(1)-1/ell. Despite the superpolynomially small AP area, the true original weak vertex-cover bill tends to one. This is exactly the kind of mask ruled out by the sufficient criterion, and demonstrates why small area is not enough by itself.

The retained actual independent Astra 6.2 MAX lane independently verified the residual-flow constants, the weighted rectangle argument and the AMS cover cost. Coordinator checked the exact common-mask consequence, weighted König duality and the scaled-vs-unscaled distinction. General EH is externally refuted; the full-R35 standalone NRW/all-face problem remains open.
