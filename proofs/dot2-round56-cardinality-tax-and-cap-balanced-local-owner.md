# R56: Strengthening the original comparison without changing prescribed banks

PARTIAL. Two structural tools. The first is a permissible selection of hypothetical hard owners BEFORE choosing banks. The second applies to fixed paid stocks inside one existing owner.

## 1. Elementary cardinality-sensitive original score

Let D=-E_q log(uv), P=log(1/y(q)), H=H(q), L=lambda H+(1-lambda)P, lambda=s/t, t=s+xi. Old feasible u,v have unit budgets on actual stable sets/cliques. Radius is max of singleton and maximum sparse-signed open degree, minimized across signs; write d_i for open sparse row. All statements switch signs by swapping prices.

For any q, D>=P: independent exponential clocks of rates q_i give actual stable set of strict closed-neighborhood minima with Pr(i selected)=q_i/(q_i+d_i). Thus sum q_i u_i/(q_i+d_i)<=1, Jensen bounds E log u<=E log(q_i+d_i). Then E log[(q_i+d_i)v_i]<=log sum_j q_j[q_j v_j+sum_{i adjacent j}q_i v_i]<=log y, because adjacent v_i+v_j<=1 and each q_j,d_j<=y. On hard owners with M=max q_i=o(y), stronger sum <=M+0.5 sum q_i d_i, hence D>=P+log 2-o(1). This is an actual old score restriction.

For any graph with <=n>=2 labels, putting r_i=u_i v_i gives r_i+r_j<=1 for every distinct pair. Set a=log_2 n. If all r_i<=1/2, sum r_i^a<=1. Otherwise let d=max r_i>1/2; convexity of d^a+(n-1)(1-d)^a on [1/2,1] bounds it by 1. Therefore D>=H/a via Gibbs (relative entropy to the subprobability r_i^a). Define g0(n)=1/log_2 n and g_lambda(n)=g0(n)/[2lambda+2(1-lambda)g0(n)]. From both inequalities T_n:=inf D/L over nondegenerate priors on H-free actual graphs of order <=n satisfies T_n>=2g_lambda(n). If EH fails, T_n decreases to zero: uniform bad graphs with u=1/alpha,v=1/omega give D/H tending to zero and L>=lambda H. Thus for each fixed lambda there are arbitrarily large strict record lows of T_n-g_lambda(n). At such n, for all 2<=k<n,
T_k-T_n>=g_lambda(k)-g_lambda(n).
Choose t=T_n+half the adjacent positive gap g_lambda(n-1)-g_lambda(n). Then for all proper or different H-free k<n supports the score t L-D<=-b_k L, b_k=[g_lambda(k)-g_lambda(n)]/2. For original positive score eta the ordinary R23 canonical optimizer construction applies at this t (choose degrees and normalization beforehand in the usual diagonal argument). This gives a quantitative extra negativity on smaller original supports. It is not asserted that an arbitrary previously chosen hard owner has this stronger tax. Singleton L=0 score=0 separately.

Optional strengthened record choice: choose strict record lows of (T_n-g_lambda(n))/F_n, F_n=1+1/log(e+log n). The records still exist, since F decreases to one and numerator positive tends to zero. Then T_k-T_n>=g_lambda(k)-g_lambda(n)+(T_n/2)(F_k/F_n-1). This extra gap is independent of where the unknown frontier lies. The above derivation also permits ANY verified decreasing g0 lower bound for D/H, provided g_lambda->0. No specific external non-elementary bound is needed here.

Let F be deleted, r=1-m(F), mu_T=m|T/r. Exact original comparison on chosen canonical owner yields
r[eta+b_k L(mu_T)]<=-t r log r+xi[pi(F)-m(F)]<=s m(F)+xi pi(F).
This is the original R133 deletion algebra with the new negative smaller-support score replacing zero. No transfer of rank prices. For one deleted atom, actual active-row pi_z<=p m_z (under the R23 stationarity normalization), this gives m_z>=eta/(eta+s+xi p); not a uniform-in-p floor since eta can be extremely small.

Paid true prior rho on k-label substock with rho<=p^A m^{1-ds}: elementary log gives KL(rho||m)<=(A log p+ds H(rho))/(1-ds). The original stationary identity then bounds its two-rank local price gain by
C_k=[xi+As/(1-ds)]log p+xi−eta−xi E_rho R
  −[lambda b_k−d s²/(1-ds)] H(rho)
  −[xi+(1-lambda)b_k] log(1/y(rho)).
This is obtained by inserting the taxed comparison tL-D<=-b_k L instead of the usual <=0 in the R35 original score estimate. If the upper C_k is negative there is already a strict contradiction (old prices remain feasible); otherwise actual price gains need not be small. For ordinary-flat rho<=p^{A+B}m, put U=log(p y(rho)). Nonnegative price gain and the same exact comparison imply
[xi+(1-lambda)b_k] U >= b_k[lambda H(rho)+(1-lambda)log p]−s KL(rho||m)−xi+eta,
after dropping the favorable nonnegative active field. The hard M implies entropy floor H(rho)>=log(1/M)−(A+B)log p. Thus sufficiently large tax forces a REAL high internal signed degree on the same stock, unless support cardinality is large. It does NOT force X–Y contact between two stocks.

## 2. Exact cap-balanced local saturation from Dot1 R73 minimax

On a fixed actual T let tau=m_T and use R73 incidence polytopes R_T (actual old-priced homogeneous packets). Put
A=A_T(D)=max_{r,t in R_T} sum_i min(D tau_i,sqrt(r_i t_i)).
Use actual primal optimal r,t and saddle f in [0,1]^T in the R73 minimax representation; h=sum f_i sqrt(r_i t_i), A=h+D E_tau(1-f). On f_i>0 complementary slackness gives sqrt(r_i t_i)<=D tau_i. On physical S={f>0}, use the exact R54.D/ R73 product dual min_d M_u M_v=h² with M_u=max_{r'}sum f_i d_i r'_i, M_v=max_{t'}sum f_i t'_i/d_i (positive coords, omit zeros; use limiting optimizer on positive active support if necessary). Cauchy for this ACTUAL r,t is equality since sum f sqrt(rt)=h. Hence both linear maxima attained by them, and the feasible new weights a_i=u_i f_i d_i/M_u, b_i=v_i f_i/(d_i M_v) have pointwise product uv f_i²/h². Crucially their SAME real saturated-incidence prior is
nu_i=f_i sqrt(r_i t_i)/h=(f_i d_i/M_u) r_i=(f_i/(d_i M_v))t_i<=D tau_i/h.
No separate priors glued and no claim original stationarity of nu. For B_b={f>=b}, tau outside B_b <=(A-h)/(D(1-b)), nu outside <=b(A-h)/[(1-b)h]. R73.8a's old unrebated diagonal inclusion gives h>=a(1-1/D), a²>=e^{-xi}p^{-xi}m(T)^s when D>1 and A<=1. Hence for polynomial-width stock and D constant, nu<=p^{o(1)}tau.

Using original proper comparisons against the actual a,b on any P subset B_b,
alpha_a(P) omega_b(P)>=(b/h)^2 e^{-xi} max(m(P)^t,p^{-xi}m(P)^s).
The two actual saturated laws of the common nu give real exterior expansion inside the same S: nu(P union N_e^S(P)) >= that bound (the pure complementary exterior packet concatenates with the chosen local homogeneous witness, exactly as original packet expansion). Consequently tau of this true stock >=[b²/(Dh)]e^{-xi} max(m(P)^t,p^{-xi}m(P)^s). To stay in B_b, subtract measured nu tail before converting. For fixed sequence of signed steps, at step j use w_j=m(P_j), R_j=(b_j/h)^2 e^{-xi}max(w_j^t,p^-xi w_j^s), b_{j+1}=min(1/2,h R_j/4), and P_{j+1}=[P_j union N_e^S(P_j)] intersect {f>=b_{j+1}}. Tail <=2b_{j+1}/h<=R_j/2; mass >=m(T)h R_j/(2D). All polynomial for finitely many steps and polynomial starting parameters. This is protected reachability specifically within the named bank, not a simultaneous intersection at prescribed roots nor a direct link between banks.

Alternative soft log optimum if only a known pointwise feasible gain g is given: maximize over prices E_tau[ell-L(g-ell)_+], ell=log(ab/uv), L>0. Subgradient yields common nu proportional tau(1+L lambda_i) with 0<=lambda_i<=1 and genuine saturated packets. Density both ways <=1+L; shortfall E_tau(g-ell)_+ <=(B_T-g)/L from the old full expected upper B_T. Thus gain >=g-epsilon except tau-mass <=(B_T-g)/(L epsilon). At these actual log optima tangent against baseline implies E_nu exp((g-ell)/2)<=1 by Cauchy, so nu bad <=e^-epsilon/2. This is an absolute tail not near-full at small epsilon.

## Audit / gap
Entropy and radius comparisons were independently rederived on actual finite vertices; 101,598 signed cases / 406,392 arithmetic checks for the elementary price-radius test. The cardinality tax may improve a hypothetical owner selection, but may be too weak for arbitrary cut-width at p-independent ancient atom age. Cap-balanced local actual packets supply bounded-density internal reachability, not arbitrary marked foreign signs. Neither is a universal two-bank proof.
