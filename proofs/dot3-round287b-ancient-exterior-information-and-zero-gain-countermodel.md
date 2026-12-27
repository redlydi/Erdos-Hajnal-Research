# R287b — ancient matching information debt, and exact zero-fixed-prior-gain cold fixture

PROVED. Original R35 ancient information obstruction (necessary, not closure) and an explicit fixed H-free countermodel to promoting fixed-prior tests even with *exactly* unchanged radius. Extends R287. No full-hard-owner counterexample asserted.

## 1. Ancient exterior information debt

In R287 notation define M_X=max_{x in X}m_x, M_Y analogous, and fix 0<d<1/2. Keep the same good matching pairs (r_u<=1+d, r_v>=1-d on both endpoints). Let K be the original all-age lower bound u_x>=K m_x^s (e.g. K=e^{-xi}p^{-xi}). Define
 e_age=(1+d)^2 K^{-1} min(M_X^{1-s}/theta, M_Y^{1-s}/(1-theta)).
Let F_pi be expectation of the sum of min(u_x,u_y) over good matching pairs jointly present in the two actual stable packets under pi. The analogous independent expectation F_0<=W e_age. Indeed for any good pair, p_y^B=q_y^B/u_y * r_u^B(y)<=(1+d)K^{-1} M_Y^{1-s}/(1-theta); min(u_x,u_y) p_x^A<=(1+d)q_x^A. Sum over disjoint matching and use q^A(X)=W; similarly by swapping.

For an arbitrary coupling pi, the bad matching cost is at most 8d^{-2}(G_A+G_B), exactly as in R287.3, because its actual marginals are fixed, regardless of correlation. Put
 T=Gbar_u +8d^{-2}(G_A+G_B)
    +2 sqrt(W)[(1-theta)sqrt(G^A_u)+theta sqrt(G^B_u)].
R287.2 gives
 F_pi >= [W-L_pi-B_pi-T]_+. (287.4)
All quantities old-price, positive signs, physical equality. Here B_pi is the measured extra-red conflict cover from R287, 0 if all cross red edges belong to the matching.

The random matched coincidence old weight on each packet pair is in [0,1] (sum disjoint endpoints' cheaper weights <= old rank of the first stable packet). Randomize a Bernoulli test with that conditional success probability. Data processing for KL against the independent coupling gives I_pi(I_A;I_B)>=kl_Ber(F_pi||F_0). In particular if L_pi+B_pi+T<=(1-rho)W, 0<rho<=1, rho>e_age, then
 I_pi(I_A;I_B) >= rho W [log(rho/e_age)-1]. (287.5)
Use monotonicity of binary KL in the success mass above the base and inequality kl(a||b)>=a log(a/b)-a. If F_0=0 and F_pi>0 there would be a support violation; for true finite marginals this cannot happen. Formula interpreted in ordinary limiting sense.

This is OLD atom-age rather than fixed eta complexity: for balanced theta and all hard M<=p^{-omega(1)}, the factor log(1/e_age) can be superlogarithmic in p, even for arbitrarily small W. To obtain genuine contradiction, it suffices to find a true stable packet coupling with both measured L+B<= (1-rho)W-T and packet MI strictly below (287.5). No assumption that same-exterior has low MI.

## 2. Concrete exterior-law compression sufficient condition (no coherence)

Let O_A=I_A intersect Z, O_B=I_B intersect Z under A and B true optimized stable witness laws, with actual distributions mu_A,mu_B on subsets of the SAME Z. Couple O_A,O_B maximally, then draw actual full packets independently given those two actual exterior packets. This preserves both exact witness laws, and I(I_A;I_B)=I(O_A;O_B)<=min(H(O_A),H(O_B)). L_pi<=TV(mu_A,mu_B): on equality exterior loss zero; on disagreement it is at most one by old rank. If exact cross matching (B=0), and TV+T <= (1-rho)W and min exterior entropy < rhs (287.5), this construction contradicts full original least-support score (via (287.1)). This generalizes the coherent same-exterior setup to different induced shores, unequal atoms/prices, unequal outside profiles and nearly compatible actual exterior distributions. No need bound whole number of vertices. For example H(O_i)<=sum_{z in Z}h_bin(p_z^i), exact actual independent-coordinate entropy upper bound, or <=log(number of possible exterior packets). Such measured budgets are sufficient even for both banks extremely ancient. Neither TV bound nor entropy bound is forced in general by unary control.

## 3. Exact obstruction to deriving missing width from matched split price tests alone, fixed H

We now build an actual fixed-P6-free family with both quotient gains ZERO, same exact radius and arbitrarily cold original prescribed cut, at literal fixed-prior two-rank optima. As required, it is NOT a full positive hard owner. This is stronger at the fixed-prior level than the small O(W^2) random-mask gain fixture in R282, and explains why (287.5) needs global rather than local original score.

### Gadget
One C5 in cyclic order x,y,z2,z3,z4. Prior m=(1/8,1/8,1/4,1/4,1/4). Both old prices u=v=1/2. On A=C5-y, doubling x gives uniform four-label prior; on B=C5-x, doubling y likewise. Each actual induced P4 and its complement have a perfect matching of two edges, so uniform random choice of its two matched compatible pairs is saturated at price 1/2 with inclusion 1/2 on all four labels. Thus u=v=1/2 optimal on BOTH A,B by exact KKT. Mixing actual local packet laws fair gives original saturated witness laws at m, so these are also true original fixed-prior optima. In A the stable matching pairs are {x,z3},{z2,z4}; in B they are {y,z3},{z2,z4}. Exact same exterior law yes, but shared exterior can force matched physical coincidence, not low-info independence. Original red max row is 1/2, in both A/B also 1/2.

### Arbitrarily many labels and slow radius
Let S be disjoint union of M copies of C5, uniform macro prior 1/(5M), true macro prices u_i=1/(2M), v_i=1/2. Replace ONE macro vertex by actual disjoint union T_N of N gadgets, with identical total gadget mass 1/N internally and the just specified nonuniform gadget priors. All outside cross signs are literal substitution. The inner T_N actual optimum prices are 1/(2N),1/2 by independent stable gadget packets and uniform gadget choice for clique packets. Global old prices are the standard literal substitution products: each macro compatible packet is lifted to true compatible inner packets independently of one another, so old feasibility and exact KKT saturation both hold. For other modules prices unchanged. Keep X=all x_i inside this module, Y=all y_i; all and only matching red edges x_i y_i cross X,Y. Real m_x=m_y=1/(40MN), W=1/(20M), theta=1/2. After deleting one bank and doubling the other, each gadget's retained prior is the uniform P4. Exactly the same inner price proof on every gadget and substitution gives all four local gains G^A_u,G^A_v,G^B_u,G^B_v=0. All atom cutoffs and active rows can be recomputed, not transferred: true red maximum on original and both comparison supports is y=(2/5+1/(10N))/M. Largest atoms 1/(5M) do not dominate; complement max row >=1-1/M for M>=2 (and hence larger). Exact same radius for all three.

All graphs are P6-free: P6 has no nontrivial module, since for a proper module containing two distinct labels a path vertex neighboring one but not the other must also lie in the module, iterating along the path gives all vertices (equivalently, a proper module's outside neighbor must be adjacent to every vertex in it, forcing a pair of distance two with a common midpoint, then an endpoint outside it distinguishes for length>=4). Hence a P6 in a substitution either lies in one module or selects at most one vertex per module. Neither a disjoint union of C5 nor the macro contains P6. The actual two-shore cut is a pure literal matching on an unchanged owner.

Uniform actual weak required-red law on the N matched records has probability 1, each unary is 1/N =40M m_x, thus ordinary original marginal cap O(p) where p=1/y asymptotic (5/2)M. Any *rerouted* required-red law (same banks) with full AP cap p^C (m_x m_y)^{1-Bs} has total mass at most
 N p^C (40MN)^{-2+2Bs}.
Choose N>=exp(M^2) and s,xi tending to0; for every fixed B,C this is p^{-omega(1)}. No other physical arcs to reroute. Therefore stationarity of both old ranks, no score improvement from either fixed-prior rank merge, EXACT actual radius equality, weak marginal supply and fixed H-freeness do not force AP width. This fixture will not obey the FULL original hard optimizer assumptions: on gadget labels uv=1/(16MN), far below K m^s for s<<1 and N superpoly(M). Also its full log score is explicitly
 s ln(5M)-ln(4M)-xi ln(y)
   +(1/(5M))*[(s-1)ln N+s H(1/8,1/8,1/4,1/4,1/4)-ln4],
strictly negative for late s+xi<1/2. No false full-optimizer or EH counterexample.

## 4. Implication now open
Could the high actual common-exterior information in (287.5), under fixed H, be eliminated *using full* positive score and singleton/proper rank inequalities, with no age-comparability assumption? The fixture shows why the old KKT itself or exact radius correction cannot do it. Need a structural reduction of genuine exterior information at W-scale or a same-owner global rank gain. R286h still supplies the subsequent target conditional activation once starting paid law exists. Neither the needed initial width nor general NRW closed.

Audit: actual stable/clique max-set intersection <=1; two quotient KKT laws physical; mutual info data processing uses bounded old weight; TV coupling conditional product only after real common-exterior projection, and no claim independent marginal widths; exact finite P4 witness and substitution feasibility. No Lean. 