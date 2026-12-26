# R95 CP03 — full-original comparison forces diffuse common-routing obstruction
Status: PARTIAL; exact obstruction, not global joint placement. Original R35 LOG only. Derived by ancient-stock lane, integrated with graph edit CP02.

Let (G,m,u,v) be the original hard positive owner, red sparse, p=1/y, P=log p, M=o(1/p), s,xi,t=s+xi→0. Let I be a true saturated stable packet, sum_{a in I}u_a=1. For each actual x define D(x)=I intersect N[x], nonempty by saturation and positive u. All logs natural.

## 1. Common routing is impossible at low congestion
A common physical routing q(a|x) is supported on D(x), has row sum one, and has column congestion C if each price x↦u_x q(a|x)/(C u_a) is feasible on its actual support. If C=1, write a_a(x)=u_x q(a|x)/u_a. Then u=sum_a u_a a_a; every old tight stable set must be tight in every a_a, so the a_a lie in the minimal face of the original stable price polytope. Their projections to I are the respective unit vectors: N[a]∩I={a} and a_a(I)=1. Thus the face has dimension at least |I|-1. At an extreme u such routing is impossible.

In fact the full original R35 comparisons rule out C=1 without extremality of u. Put b_a=sum_x m_x q(a|x), and rho_a=m q(a|x)/b_a for b_a>0. These are actual conditional probabilities on N[a] with mean m; D_KL(rho_a||m)>=log(1/(1/p+M))=P-o(1). The feasible trial column on its support has log-ratio to old u equal to log(rho_a/m)+log(b_a/u_a)-log C. Keep old v. The R35 Euler/score comparison, averaged with weights b_a, cancels the activity term exactly. Since y_rho_a≤1, it yields
  (1-s)(P-o(1)) + D_KL(b||u|I) - log C - xi P ≤ -eta
(the supports are proper for p large). Hence log C≥eta+(1-t)P+D_KL(b||u|I)-o(1).
Even though per-packet weighted Hall holds, simultaneous routing is forced to have very large congestion; cannot infer a common law from per-packet Hall.

## 2. Diffuse Farkas dual (the active useful object)
Let L=p^{1/2}. Solve the finite *partial* routing LP over q≥0 and C_a≥0:
  sum_{a in D(x)} q(a|x)≤1;
  sum_{x in T}u_x q(a|x)≤u_a C_a for every actual stable set T and every a;
 minimize Ctot+L(1-R), where Ctot=sum_a u_a C_a and R=sum_x m_x sum_a q(a|x).
All others are zero. Trivial cost L.

Claim optimum ≥L/2. If R≥1/2, let b_a and rho_a as before and rho_0=m(1-sum q)/(1-R) when R<1. Their actual mixture has barycenter m. Use feasible normalized column u q/(u_a C_a) and old v on each positive column; use old u,v on leftover. Average exact original score comparisons (for a full leftover support use <=eta, not <=0). Activity again cancels. By D_a≥P-o(1), D_0≤log(1/(1-R)), and radius y≤1, we get
  R log(R/Ctot)+(1-s)R(P-o(1))-xi P-s(1-R)log(1/(1-R)) ≤0.
Indeed sum b_a log(b_a/(u_a C_a))≥R log(R/Ctot) by log-sum, and each individual original comparison has gain ≤0. Therefore log Ctot≥(1-s-2xi)P-O(1) if R≥1/2. For sufficiently late owners this exceeds log L, impossible for an optimum of cost ≤L. Thus optimum has R<1/2 and cost ≥L/2.

Exact LP dual: introduce nonnegative coefficients lambda_{a,T} on actual stable sets with sum_T lambda_{a,T}≤1 separately for each a. Set r_a(x)=u_x sum_{T containing x}lambda_{a,T}. Choose f_x≥0 subject to f_x≤L m_x and f_x≤r_a(x) for all a∈D(x). Maximize F=sum f_x. To derive dual, write leftover as r_x≥0 with sum q+r_x=1; multiplier f_x unrestricted but may be increased to nonnegative since all upper bounds nonnegative; stable inequalities multipliers lambda; minimization over C_a forces sum lambda≤1 (u_a>0), over q forces f_x≤r_a, over r_x forces f_x≤Lm_x. Finite LP strong duality holds (feasible, finite optimum).
Thus there is ONE actual diffuse law rho=f/F≤2m, F≥L/2, and for EVERY contacting a
  r_a(x)≥ F rho_x.
Each r_a is a subprobability incidence vector of real stable witnesses at the original u prices. No independently chosen or local surrogate prices occur. Also actual W(x)=sum_{a∈D(x)}u_a has sum_x rho_x W(x)≤1/F, by averaging the marginal inequalities and sum_x r_a(x)≤1. And x↦f_x W(x)/u_x is feasible clique price: on any real clique C,
  sum_{x∈C} f_x W(x)/u_x ≤sum_a u_a sum_{x∈C∩N[a]}r_a(x)/u_x≤1,
since a stable packet intersects a clique in at most one label.

## 3. What is and is not closed
The common routing impossibility follows from FULL objective, not merely KKT. The diffuse Farkas law supplies actual simultaneous *marginal* incidence certificates, not a simultaneous physical packet for several endpoints. The last clique price can be far below old v on ancient labels; no strict score gain follows from its feasibility. The remaining step is to turn these certificates for all D(x) into a literal forbidden lift of an omission-certified type on one history, or show that the full original prices forbid their joint structure. In particular no pairwise-to-global gluing is asserted, and this result alone cannot contradict all R35 hard owners independently of fixed H.
 
Dependencies: R35 §1 (56fa40b5868f6d734115c2f08eca4e3cd4695d16), old Hall/marker price extension R87 CP06, R95 CP01–02. Independent audit requested and separately recorded in the handoff.
