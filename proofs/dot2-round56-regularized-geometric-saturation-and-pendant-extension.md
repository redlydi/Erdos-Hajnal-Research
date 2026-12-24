# R56: Exact inherited packet saturation with paid common prior on the same bank

PARTIAL. This improves the unregularized geometric certificate in the R56 cardinality-tax paper. Original prices u,v, fixed physical bank T, tau=m_T (or an actual positive bank prior on its support). Let C be the real geometric incidence corner in Dot1 R73: attainable coordinatewise lower corner of sqrt(r_i t_i) from actual stable and clique incidence polytopes, convex by concavity of geometric mean. Every c in C satisfies sum c_i<=1 (Cauchy and genuine packet budgets). Define A=A_T(D)=max_{c in C} sum min(D tau_i,c_i), D>1.

## Theorem
For any epsilon>0 there exist feasible local prices a,b on the SAME fixed physical T and ONE actual prior nu saturated by both actual independent sets and actual cliques of these prices. There is epsilon<=h<=A+epsilon with
(epsilon/h) tau_i <=nu_i<=(D+epsilon)tau_i/h for every actual label.
On a physical stock of tau mass >=1−1/D,
a_i b_i >=u_i v_i/(A+epsilon)^2.
This remains a local variation, not admissible globally without a new comparison.

Proof. Maximize on finite compact C
sum min(D tau_i,c_i)+epsilon sum tau_i log(c_i/tau_i).
Positive baseline exists because singleton packets on each label are allowed. The log barrier forces all c_i>0. Strict coordinatewise increase implies c_i=sqrt(r_i t_i) for genuine realizing r,t. Concave optimality yields f_i in [0,1] with f_i=1 below D tau_i, f_i=0 above it and g_i=f_i+epsilon tau_i/c_i exposing C at c. Thus h=h_C(g)=sum f_i c_i+epsilon in [epsilon,A+epsilon]. Use exact positive d geometric support dual of R73 / R54.D:
min_d [max_{r'}sum g_i d_i r'_i][max_{t'}sum g_i t'_i/d_i]=h².
In fact no existence issue: choose d_i=sqrt(t_i/r_i); by linear first-order at actual r,t these maxima are attained at r,t respectively and both equal h. Set a_i=u_i g_i d_i/h, b_i=v_i g_i/(d_i h). These are feasible on T exactly by the two support maxima. Their actual maximizing packet mixtures are the original r,t mixtures from the geometric optimum; new incidence priors coincide coordinatewise:
nu_i=(g_i d_i/h)r_i=(g_i/(d_i h))t_i=(f_i c_i+epsilon tau_i)/h.
This gives asserted two-sided comparison (where f_i>0 one has c_i<=D tau_i). Since sum c_i<=1, tau{c_i>=D tau_i}<=1/D. Else g_i>=1 so product gain follows. No silent separate reoptimization or conditioning of old saturation.

If genuine cold-cut R73 identifies one prescribed sibling with A<=1/sqrt(2)+o(1), fixed epsilon=.02 gives strict >1.8 pointwise product gain over 1−1/D of true bank prior simultaneously with the real common price witnesses and full comparable priors. For actual old tariff compatibility reset a'=(1-theta)a+theta u and b'=(1-theta)b+theta v, feasible within T. In each real new saturated packet thin labels separately to common incidence (1-theta)nu, since a'/a>=1-theta and similarly b'. This is a true sublaw with common retained incidence, NOT exact saturation after reset. Product gain on good stock >=[(1-theta)/(A+epsilon)]²; old native tariff ratios can worsen at most 1/theta. Choose small constant theta or polynomial. The missing step is common admissible GLOBAL price variation covering exterior, or original direct sign between these two banks.

## Exact LP dual for preceding annealed price gate

For r_i=min(1,T0 nu_i/w_i), g_B(T0)=max_{s in STAB_e(B),s<=r} sum w_i s_i,
finite LP dual is
min_{0<=d_i<=w_i} alpha_{w-d}(B)+sum r_i d_i.
Indeed Lagrange r bound, maximize over physical stable incidences, clipping d_i above w_i weakly improves. On hard stocks with flat cap nu_i<=p^A m_i^{1-cs}, polynomial T0 has no saturation by old floor. Then sum r_i d_i=T0 E_nu(d_i/w_i). If g_X+g_Y<=1+T0² Gamma, one actual optimal dual per shore gives for each truncation d_i>lambda w_i the actual discarded unary mass <=(1+T0² Gamma)/(T0 lambda) in total. On surviving actual unrenormalized stocks, alpha_w(X')+alpha_w(Y')<=(1+T0² Gamma)/(1-lambda). This is a precise common old-price trimming receipt, not a rank contradiction unless an independent lower bound forces greater income.

## Quantitative literal pendant extension to a real exterior

For F=H-v with EH known, Astra R35 section 4 gives actual F tuples under iid old prior with probability >=p^-P0. Suppose new v has exactly ONE positive neighbor stem x in sparse sign. For any fixed tuple of all other F roles define actual U union closed sparse neighborhoods of those guards; b=m(U)=O_F(1/p). Let h-threshold bad Q={x:sum_{y outside U,xy in e} m_y/max(w_x,w_y)<h}. Choose a0=p^-A for fixed A>P0+paid prefactors. If m(Q)>=2a0, take actual P subset Q with width between a0 and 2a0 by hard atom bound. R56 old clipped exterior packet comparison on P and actual V\(U union P) gives theta a^t<=a+b+L h, theta=e^-xi-1/(e_math L). For h=theta a0^t/(4L), late original parameters contradict this inequality since a0^t=p^-o(1) dominates a+b. Thus for EVERY fixed guard tuple exceptional old stem mass <2a0. In any actual fully ordinary product-capped F law, bad event <=2 D a0 by conditioning on fixed other original roles and using full product cap (NOT merely proper caps).
Retain good F tuples and extend via literal kernel
k(y|record)=1_{y outside U,xy in e}m_y/[max(w_x,w_y) d_e(x,V\U)].
All prescribed positives and negatives true, and distinctness by open edge and closed guards. Total mass >=mass(F)−2D a0, full density bounded by D/h times old F product times m_y/max(w_x,w_y); y marginal <=(D/h K)m_y^{1-s}. This is a genuinely paid one-vertex extension in original exterior, not preassigned Y. The degree-one case intersects earlier R43/R47 pendant/bridge mechanisms; novelty here is uniform true native neighborhood and explicit joint kernel with full cap.

More generally replace pendant vertex by a fixed EH-certified motif J, every role positive to that same x, negative to all other old roles, internal signs prescribed. Conditional actual kernel nu_x<=m_y^{1-s}/(K h). If B is J-free with EH exponent delta and constant c0, stratify each dyadic atom grade: actual homogeneous count <=[K(M2^{-j-1})^s]^-1; |grade| <=c0^{-1/delta}[K(M2^{-j-1})^s]^-1/delta. Then sum_B m^{1-s} <=c0^{-1/delta}2^{s/delta} K^-1/delta M^{1-s-s/delta}/(1-2^{-(1-s-s/delta)}). Uniform o(1) conditional kernel mass on J-free leftover. Greedy genuine J copies remove min residual weight from each of |J| physical vertices until J-free; actual motif sublaw mass >=(1-o(1))/|J| and summed role unaries<=nu_x. All required signs preserved, but full within-J atom-power product caps are not supplied by this greedy theorem. General H with multiple intersecting stems not settled.
