# R54 — Nonlinear partition collision test and overlapping rooted blocker flow

**Two proven necessary original-optimizer certificates.** Structural/matching workers with coordinator synthesis. No local-normalized prices are silently transferred. These use genuine common original nonlinear comparisons and separate actual log-price optimum rather than stationarity alone.

## A. Physical partition collision test
Let (A_i) be any partition of original V into disjoint nonempty actual cells, lambda_i=m(A_i), q_i>0 any probability on cell indices, nu_z=m_z q_i/lambda_i for z∈A_i. For actual old stable I and clique C write U_i(I)=u(I∩A_i), V_i(C)=v(C∩A_i). Solve finite true program max sum_i q_i log a_i over a_i>0 with sum_i a_i U_i(I)<=1 for EVERY actual original stable I. Feasible a=1; each coordinate bounded by some actual singleton; positive optimum exists. KKT gives one law on genuine tight stable packets I with a_i E U_i(I)=q_i (sum of multipliers one from saturation). Thus a_i u_z is an actual feasible stable price on FULL original support.

For every actual clique C put
   k_C(q)=sum_i V_i(C) q_i/(lambda_i a_i)
          =E_{I_q} sum_i U_i(I)V_i(C)/lambda_i,
and for each actual z put L_z(q)=max_{C containing z} k_C(q)>0. Then true feasible clique price at z∈A_i is
   v'_z=v_z q_i/(lambda_i a_i L_z(q)).
Indeed for any actual clique C each denominator L_z>=k_C, so its total trial price <=k_C/k_C=1. This is a true through-label price correction, not a fictional quotient. Old pair product changes by factor q_i/(lambda_i L_z(q)). At q=lambda, a=1 is optimum by original KKT, and L_z=1 because each label lies in a genuine old saturated clique.

Using exact original stationary score and feasible trial both ranks on the SAME full support gives the necessary test
   E_nu log L_z(q) >= (1−s)D(q||lambda)+xi(E_nu R−1)
                                        −xi log(y(nu)/y).  (54.P)
Here y(nu) is the true dynamic radius of the actual original graph at nu, including atoms. Derive by substituting log uv=s log m+eta−xi(log p+1)+xi R: entropy and original product give −sD, new product contributes D−E log L, and actual radius changes by −xi log y(nu)/y. Full optimum implies sum<=0. Reverse stable/clique roles gives another actual test.

In particular define physical joint collision scalar
   b_* = max_{I,C real} sum_i U_i(I)V_i(C)/lambda_i.
Independent old KKT packets show b_*>=1 since E U_i=E V_i=lambda_i. Each L_z<=b_*, so log b_* bounds the RHS (54.P). More sharply one may use actual L_z, not maximum over unrelated labels. No hypothesis that a cold required cut forces b_* close to 1.

### Symmetric near-null variations
Let h_i with sum lambda_i h_i=0, q_i^±=lambda_i(1±r h_i)>0. Active term cancels exactly on averaging. For real original rows in the selected sparse orientation and atoms put C_h=max_row |sum_{z∈row}m_z h_cell(z)|. Then y(nu_±)<=y+r C_h by actual linear row masses (the other orientation can only make min smaller). Thus
   1/2 sum_± E_{nu_±} log L_z(q_±)
      >= (1−s) E_lambda j(r h)−xi log(1+r C_h/y),
   j(x)=((1+x)log(1+x)+(1−x)log(1−x))/2>=x²/2.
This is a finite joint physical price test on arbitrary partition, not just one-price first-order tangents. Any measured near-null row variation with small collision expense contradicts the actual full optimizer. Neither high collision nor low row nullspace dimension identifies a required target edge without further proof.

### Example: exact joint reprice in prime conditional matching host
In reversed macro C_R conditional diagnostic of R54 (prime host, not full optimizer), choose physical macro partition, lambda_i=1/R. For any actual stable I and clique C, if C lies in a single macro V_i<=1/2,U_i<=2/R; if C spans two adjacent macros in one shore V_i,V_j<=1/2 and U_i+U_j<=2/R (each of the two stable shores uses at most one adjacent position). A mixed-shore clique is only a matching pair in one macro. Hence b_*=1. Direct actual repricing yields product change R q_i: choose macro feasible stable prices a_i optimized at q, and b_i=q_i/a_i is macro clique-feasible from true stable packet KKT (a stable intersects a clique in at most one label). Lift physical trials U_z a_i/2,V_z b_i/2, stable each shore budget<=1/2, mixed clique <=2 labels, clique within shore true macro capacity. Score gain >=(1−s)D(q||unif)−xi log(y_q/y_0).

Take q_i=(1+r cos(2pi k i/R))/R, choose nearest k to arccos(−d/2) R/(2pi), d=max actual base closed r mass, so |2cos(2pi k/R)+d|<=2pi/R. For r<=1/2, actual positive row max = (1/2)max_i[q_{i−1}+q_{i+1}+d q_i], old y_0=(2+d)/(2R), atoms smaller, hence y_q<=y_0(1+pi r/R). D(q||unif)>=r²/6 by Taylor on [1/2,3/2] and zero-mean cosine of variance 1/2 (chosen mode not constant or parity). Set r=12pi xi/[(1−s)R]<=1/2 eventually. Genuine positive full-support joint score gain >=12pi² xi²/[(1−s)R²]. This independently detects the stationary conditional prime fixture by arbitrarily small true prior/price changes, even before deleting support. Its inherited-price full-prior comparisons and fixed-prior KKT hold; full joint original comparison does not.

## B. Root-dependent arbitrarily overlapping deletion masks
Let c be original compatible rank price (v for required positive, u for required negative). Disjoint literal X,Y. For each x∈X choose arbitrary actual F_x⊂Y, and R_x=max c(J) over true compatible homogeneous J through x avoiding F_x. Each R_x∈[c_x,1]. For any weights 0<=lambda_x<=1 define
   T_z(lambda)=max_{J through z actual compatible}
                 sum_{x∈J∩X: z∈F_x} lambda_x c_x/R_x   (z∈Y).
For every actual J, R_x>=c(J∩X) for x∈J∩X, hence sum_{x∈J∩X}lambda_x c_x/R_x<=1. Thus 0<=T_z<=1.

The following ONE common price trial is truly feasible:
   c'_x=c_x[1+lambda_x(1/R_x−1)] (x∈X),
   c'_z=c_z(1−T_z(lambda)) (z∈Y), c'=c elsewhere.
For any actual compatible J of old mass r<=1, R_x>=c(J\F_x) gives r−R_x<=c(J∩F_x). Extra upward source charge is
   sum_{x∈J∩X} lambda_x(c_x/R_x)(1−R_x)
     <= (1−r) + sum_{z∈J∩Y} c_z T_z(lambda).
Subtract actual Y discounts; trial sum<=1. No disjointness of F_x, no reuse of incompatible hypothetical source packets. Interpolate c with c' at factor 0<h<1 (to ensure positivity). Separate original price log-optimum at SAME m implies
   sum_X m_x log[1+h lambda_x(1/R_x−1)]
       <= −sum_Y m_z log[1−h T_z(lambda)].                (54.B)
This is a direct necessary original joint-price inequality per sign, independent of active-field or support-size loss.

### Pooled physical compatible blocker flow
Divide (54.B) by h and take h→0, all finite:
   sum_X lambda_x m_x(1/R_x−1) <= sum_Y m_z T_z(lambda).
By homogeneity this holds for every nonnegative lambda. The right is the support function of the actual Minkowski sum, over z in Y, of convex hulls of packet incidence vectors
   v^{z,J}_x=m_z (c_x/R_x) 1{x∈J∩X, z∈F_x}, J actual compatible through z.
Separation from the downward closure of this compact convex set shows there is ONE choice of packet distribution J_z through each z∈Y for which simultaneously every x has
   sum_{z∈F_x}m_z (c_x/R_x) Pr(x∈J_z)>= m_x(1/R_x−1).
Indeed if demanded nonnegative vector were outside downward closure, a nonnegative separating normal would contradict derivative inequality. Multiply each x coordinate by R_x to get actual pair flow
   f_{xz}=m_z c_x Pr(x∈J_z) 1{z∈F_x},
   sum_z f_{xz}>=m_x(1−R_x), sum_x f_{xz}<=m_z,
   f_{xz}<=m_z c_x.
All used pairs literally have required compatible sign because J_z contains both distinct x,z. Trim each row to equality if desired. This gives one real pooled receiver flow from arbitrary overlapping rooted blockers with correct sign, no incidence count or independent donor assumption. Its arc cap is NOT the old native cap or full atom-power cap in general. The hard tiny-label regime can make m_z c_x much larger than m_x m_z/max(opposite price). Need a separate grade-aware bound on same physical pair occupancy to upgrade. In particular root-specific masks need not be paid by disjoint-cell R131; this is a genuinely pooled alternative, but mere existence of blocker flow does not contradict old optimality.

## Status
These two tests use exactly the nonlinear/full-rank structure omitted by reduced countermodels. Universal direct prescribed-bank native/atom-power width remains OPEN because neither collision expense nor pooled blocker arcs have been universally localized and capped on the required cut.

### Independent correction / sharper prior-art slope law
The matching worker observes the derivative flow itself follows even more directly from ONE original saturated KKT compatible packet I, without separation. Put M_{xz}=c_x c_z Pr(x,z∈I). The entire symmetric matrix has marginals m on both sides because c(I)=1, and M_{xz}<=min(m_z c_x,m_x c_z). Restrict to actual x∈X,z∈F_x: every I containing x has c(I∩F_x)>=1−R_x, so row >=m_x(1−R_x), and column<=m_z. Thus KKT already gives the stronger symmetric pair-entry upper bound; derivative separation is an alternative derivation of a weaker bound, NOT new slope transport. The genuinely new part of Section B is finite nonlinear heterogeneous trial (54.B), with actual packet-defined receiver discounts and no number-of-overlaps factor. Both reverse masks may be applied to the same master matrix but their lower demands hold separately unless actual intersection measured. No universal power or native cap follows. Worker finite checks: 1024 labeled five-vertex graphs, both signs, 64 mask families, 131072 mask evaluations (23072 overlapping), 1484928 true packet-feasibility checks passed; analytic proof above is independent of enumeration.
