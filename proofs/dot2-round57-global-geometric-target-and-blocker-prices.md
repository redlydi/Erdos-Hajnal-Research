# R57: global geometric target repricing and paid exterior blockers

PARTIAL. Kraft worker, root audit. Work on one actual owner, old positive prices u,v separately log-optimal at full m, with saturated old incidence. No H-free auxiliary graph is introduced.

## 1. Geometric support corner

Let A,B be downward convex hulls of actual old weighted stable and clique incidence vectors (entries u_i or v_i on packet). Define C=down{sqrt(r_i t_i):r in A,t in B}, compact convex by coordinate concavity of geometric mean. Let h_C support function. For positive lambda, existence of one globally feasible pair with price product u_i v_i lambda_i^2 is equivalent to h_C(lambda)<=1. Necessity follows Cauchy. For sufficiency minimize over a_i>0 the convex-in-log-a function (h_A(a)+h_B(lambda^2/a))/2. Each singleton positive and lambda positive implies coercivity. At minimizer subgradient zero provides active r,t with a_i r_i=(lambda_i^2/a_i)t_i, hence both support values equal sum lambda_i sqrt(r_i t_i)=h_C(lambda) (AM-GM bounds every other pair by the minimized value). Scale factors a,lambda²/a give the feasible pair. When h_C=1, every exposed c can be represented as sqrt(rt) on positive coordinates, and AM-GM equality at this minimizer gives actual saturated incidences for BOTH new prices equal lambda_i c_i. No separate roots. Original fixed-prior optimality implies E_m log lambda<=0 for every feasible lambda; and m belongs to C, from old saturated marginals.

## 2. Hard partial target with exact exterior common law

S fixed target stock, O nonempty exterior, o=m(O), ell positive on S. If h_C(ell_S,0)<1, a positive exterior extension exists by continuity; h_C<=1 necessary, equality boundary not asserted. Maximize sum_O m_i log lambda_i over lambda_S=ell, h_C(lambda)<=1. Every coordinate bounded by singleton constraints; maximizer positive with active boundary. Strict exterior feasibility ensures KKT: for one exposed actual c in C, lambda_j c_j=m_j/k on O. b=sum_S ell_i c_i<1, k=o/(1-b). Therefore true global feasible pair with equal saturated incidences nu=lambda*c, nu_O=(1-b) m_O/o EXACTLY. Since lambda_j=(1-b)m_j/(o c_j), global comparison E_m log lambda<=0 gives
 sum_S m_i log ell_i <= o[log(c(O)/(1-b))-D(m_O/o || c_O/c(O))].
This is one real common exterior bill, not sum of incompatible trial blockers.

## 3. Soft target with all-label common-prior caps

Suppose h_C(ell_T,0)<=1, 0<w=m(T)<1, target finite mass tau supported T, tau(T)=1, tau<=D m. For L>0 maximize
 E_m log lambda - L E_tau (log(ell_i/lambda_i))_+
subject to h_C(lambda)<=1. In log variables domain is convex (positive support exponential), objective concave, positive maximum attained, boundary active. Subgradient yields theta_i=1 below target, 0 above, in [0,1] at equality. For an exposed actual c,
 nu_i=lambda_i c_i=(m_i+L tau_i theta_i)/k, k=1+L E_tau theta.
Thus m/(1+L)<=nu<=(1+LD)m, exactly proportional on exterior. One globally feasible price pair has this SAME saturated prior.

Feasible competitor lambda0=(1-r)ell on T, r on O, r=(1-w)/(1+L), by subadditivity and h_C(1)<=1. Its objective >=sum_T m log ell+(w+L)log(1-r)+(1-w)log r (here tau is unit). Since E_m log lambda<=0 for the optimum, its tau-average target shortfall is at most the negative of that lower bound divided by L. Markov gives explicit lost mass at any chosen target tolerance. In particular with polynomial L, D and finite log target bill the loss can be polynomially small while actual new common prior remains polynomially comparable to old.

At this optimum the old incidence r,t of the actual saturated packets satisfy
 E_m log lambda=(D(m||r)+D(m||t))/2-D(m||nu)<=0
with the usual subprobability KL; D(m||nu)<=log k. Hence sum of both old deficits in KL <=2log k, and their mass deficits and TV controlled by KL. Also tau{lambda>p^A}<=D p^-A by E_m lambda<=1. Trim exceptional labels with r_i or t_i > (4/epsilon) tau_i at loss <=epsilon/2 each (sum r,t<=1). On retained lambda<=p^A and nu>=m/(1+L)>=tau/[D(1+L)], r_i t_i=(nu_i/lambda_i)^2 implies min(r_i,t_i)>=epsilon tau_i/[4D²(1+L)^2 p^(2A)]. This is one actual common old-root law.

**Critical limitation:** common new prior, near-fulfilled target and even both old saturation laws do not imply positive original-m gain. Explicit K_{n,n}, uniform old m, u=1/n,v=1/2, T one shore. For side-constant lambda, h_C²=(lambda_A²+lambda_B²)/2 (actual stable chooses shore, clique one per shore). Symmetry allows maximizing in log variables at equal labels within each shore. Target ell=sqrt2 on A, tau uniform A, optimum lambda_A²=(1+2L)/(1+L), lambda_B²=1/(1+L). Both old incidence vectors total 1, common nu_A=(1/2+L)/(1+L). Target deficit O(1/L) but E_m log lambda=(1/4)log[(1+2L)/(1+L)^2]<0. Fixed forbidden class possible; this fixture fails hard small atom/positive score requirements, so it only disproves the claimed intermediate implication.

## 4. Exact paid physical exterior blockers

For one sign w, prescribe feasible positive trial a on T with rank<=1-kappa, kappa>0. For every actual homogeneous J in O define R_a(J)=max a(I) over actual compatible homogeneous I in T joined to all J by correct sign (empty allowed), C_J=1-R_a(J)>=kappa. Exterior feasibility EXACTLY means b(J)<=C_J for every such J.

Maximize sum_O m log b. KKT yields nonnegative tight multipliers lambda_J, q_j=sum_{J contains j} lambda_J=m_j/b_j, sum lambda C=o, sum lambda<=o/kappa. Summed old blocker incidence W=sum lambda w(J), f_j=w_j q_j/W gives old log loss
 sum_O m log(w q/m)=o log(W/o)-o D(m_O/o||f).
This is a genuine nonlinear exterior bill, with shared J, not a fictional row.

For paid version maximize F_h(b)=sum_O m log(h+b/w), b>=0, 0<h<kappa. KKT q=m/(b+hw) on positive labels, q>=m/(hw) on zero labels. Remove zero b labels from all actual active J: b(J')=b(J)=C_J; compatibility constraints relax so C_{J'}<=C_J, and feasibility gives equality. Now q=0 on removed labels and w_j q_j<=m_j/h everywhere. Sum lambda C=sum b_j q_j<=o, sum lambda<=o/kappa. Repair positive exterior with btilde=(1-theta)b+theta kappa w, theta=h/(kappa+h); true feasible since both b and kappa w satisfy all caps. Then log(btilde/w)=log(h+b/w)-log(1+h/kappa). Apply for both signs on SAME T to get from original fixed-prior comparison
 G_T+F_h^u+F_h^v <= o sum_sign log(1+h/kappa_sign).
No separate exterior costs double-counted within a sign; cross-sign comparison valid on whole owner. Need actual positive kappa; arbitrary overlapping sign constraints are not automatically met. This theorem establishes paid common blockers, but does not force low-information placement on X×Y.

## 5. True marked packet receipt

For an actual sign-homogeneous marked frame F_h with literal cofiber S_h=intersection_{x in F_h} N_e[x], all compatible packets in S_h can append all marks. For a common-trial old-incidence KL minimization as Astra R35(6), each actual old weighted incidence can therefore be increased to one realized by coanchored packets; KL cannot increase. The R35 common prior dual, when supplied actual cofiber priors with pooled local bound B, now gives one law on (h,I) with exact h marginal, same true marks, average old mass deficit<=B and mean L1 discrepancy to its matched conditional priors<=sqrt(2B) (subprob KL/Pinsker with missing mass). If B=0 the old law is exactly saturated. In capped-cardinal R57 use the new proper comparison in place of old local price budget.

For the dense compatible sign (stable in sparse orientation), there is direct unconditional repair: sample one actual independent frame F jointly, and one independent original saturated stable packet I; remove I intersect union_{x in F} N_sparse(x), then append F. Literal nonedges hold and expected lost old weight<=|F|/p by actual original incidence and sparse row bound. Old incidence after repair <=m+sum_x marginal_in_frame(x)*u_x, so <=(1+rD)m when r marks each ordinary paid at old factor D. No statement about occupancy of some extra prescribed wing follows. For sparse sign or ancient atom cofibers the pooled B may be large.

Status: real global repricing and reference receipts proved; original gain or direct fixed-bank placement still not forced.
