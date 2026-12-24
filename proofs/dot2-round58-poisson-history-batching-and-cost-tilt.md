# R58: history-adaptive Poisson batching of real physical blockers
PARTIAL. Audit worker; exact R57 layer-cake score comparison. Write B0=xi(log p+1)+c log(1/a), where a is a valid all-label floor nm_z>=a. For every real posterior rho and any actual feasible u',v' on supp rho, E_rho log(u'v'/uv)<= B0+eps[D(rho||m)+log(2(1+D(rho||m)))].

## 1. General theorem
Finite actual histories h, probability p_h, source conditional probability rho_h, physical blocker F_h disjoint from supp rho_h. Mean nu=Σp_h rho_h. Let g_h(x) be sum over two signs of min(L,-log max old homogeneous packet weight through x avoiding F_h). (Zero max interpreted +infinity; the singleton ensures positive weight.) Set G=Σp_h E_rho_h g_h. Fix 0<kappa<=1/4. Define b_h=nu(F_h), W=Σ p_h b_h Σ_z rho_h(z)^2/nu_z. Terms nu_z=0 omitted. For b_h=0 include history deterministically with raw p_h rho_h; its blocker meets no positive nu atom. For b_h>0 sample independent Poisson N_h with mean kappa p_h/b_h. Raw q=Σ_h N_h b_h rho_h/kappa plus deterministic terms. Remove the union of activated literal blockers, yielding q', total r; E q=nu, E r<=1. Palm identity E[N f(N)]=λE[f(N+1)] and own source disjointness show expected deletion of raw mass <=kappa: at each source point other activation probability <=sum λ_h 1_{z∈F_h}; average against nu gives <=kappa. Similarly expected raw lost clipped gain <=2L kappa, because each contributing history's g_h<=2L. On retained actual support T the feasible trial prices are w'_z=w_z/max{w(I): z∈I⊂T, I homogeneous of sign w}; for each actual I all denominators>=w(I), so price feasibility. Every retained active occurrence has g_h(z) <= log(u'_zv'_z/(u_zv_z)). Therefore
 G-2L kappa <= E[r G_T(q'/r)].
Variance of raw mixture: E Σ_z q_z²/nu_z=1+W/kappa. Put rbar=E r>=1-kappa, zero conventions. Jensen under the size-biased measure on outcomes and z of density q'_z/rbar yields
 E[r D(q'/r||nu)] <= rbar log((1+W/kappa)/rbar²).
Indeed E Σ q'log(q'/nu) <= rbar log(E Σ(q')²/nu /rbar) and E r log r>=rbar log rbar. The bound is <=log(1+W/kappa)+O(kappa).
Let d_z=nu_z-E q'_z>=0, Σd<=kappa. Decompose
 E[r D(q'/r||m)] = E[r D(q'/r||nu)] + Σ (nu_z-d_z)log(nu_z/m_z).
The extra positive cost from deleting negative-density labels <=Σ d_z log_+(m_z/nu_z)<=kappa log(1/kappa), by d≤nu and log-sum restricted to nu<m. Thus take Z=D(nu||m)+log(1+W/kappa)+O(kappa)+kappa log(1/kappa).
Apply R57 comparison once to each actual retained support and Jensen again to log(1+D) with size-bias r. It follows
 G<=2L kappa+B0+eps[Z+log(2(1+Z/(1-kappa)))].
No count of histories, density grades, nor conditional mutual information in this bill. Only the mean source divergence, physical blocker variance W and truncation enter.

## 2. Age-free odds-packet application
Actual required e-law Q(x,y), mean source nu. Draw original saturated opposite packet J from its old incidence law conditional on y, Pi(J)1_{y∈J}/q_y, q_y=m_y/w_y. Choose dyadic grade h_j/2<q_y<=h_j and history (J,j), blocker F_j(J)=J∩{q_z<=L_o h_j}, optionally restricted to its real receiver bank. Actual e ensures x not in J. For history raw law Q(x,J,j)<=2 Pi(J)nu_x/h_j, by summing the same physical Q over y. Hence
 W<=2 Σ_J Pi(J) Σ_j nu(F_j(J))/h_j
 <=4L_o Σ_J Pi(J)Σ_{z∈J} nu_z/q_z=4L_o.
The second inequality is a geometric dyadic sum per actual z; last equality uses exact old saturated KKT inclusion Pi(z∈J)=q_z. Thus even ancient target prices or huge history disclosure cause no extra bill once mean source is ordinary. For mean nu<=p^A m the right-hand side can tend to zero on suitable R57 diagonal. If mean source itself very ancient, eps D(nu||m) can be large; not covered automatically. The bound controls actual rank survival, not a return edge.

## 3. Weighted base-cost tilt
Let a,b be ANY globally feasible base trial prices; d_z=log(a_z b_z/(u_z v_z)), Γ=E_nu d. Use actual base packet losses g^a,b, not hypothetical old packets. Define tau_z=nu_z[1+(d_z)_++log_+(m_z/nu_z)] and b_h=tau(F_h) in Poisson rates. Palm proof now bounds expected deletion charged by tau/nu by kappa; lost gain <=2L kappa and removed positive base gain <=kappa. Negative-density KL correction <=kappa. χ² W relative nu bounded by 4L_o tau(V) by the same incidence sum. Under full original fixed-prior optimum E_m(a/u)<=1 and E_m(b/v)<=1; Cauchy gives E_m exp(d/2)<=1. Variational inequality for positive part yields E_nu d_+<=2(D(nu||m)+log2). Also Σnu log_+(m/nu)<=1/e. Thus tau(V)<=1+2D+2log2+1/e. Repriced actual retained base packets feasible exactly as before. We obtain
 Γ+G^a,b <=B0+(2L+1)kappa+eps[Z+log(2(1+Z/(1-kappa)))],
 Z<=D(nu||m)+log(1+4L_o tau(V)/kappa)+O(kappa).
For a saturated base with true prior nu*, tilting a by 1+λ1_X and dividing by max homogeneous price A gives a feasible base. Since A>=1+λnu*(X), every retained tilted packet of price>=exp(-δ) has actual old a-price in X at least (exp(-δ)A-1)/λ>=nu*(X)-δA/λ. This can enforce real bank occupation after rank survival. To force a direct cross edge by rank addition still requires a genuine quantitative joint occupation surplus; small polynomial occupations alone need not sum to >1.

## 4. Exact pure-cut batching
If each source belongs to one of two actual role banks and F_h contains every required-sign opposite-bank neighbor of every source in supp rho_h, retained opposite roles are literally pure in the wrong sign. On each outcome with side fraction x, old consumed capacities add to <=1, so weighted average separate local gains >=h2(x). Applying only the two actual local price comparisons and KL chain rule yields
 (1-eps) E[r h2(x)] <= B0+eps[Z+log(2(1+(Z+log2)/(1-kappa)))].
With small side variance and balanced mean, low-W blocker systems thus contradict a cheap original prior. A fixed-bank cold law does NOT automatically provide such small-W all-neighbor blockers: deterministic singleton histories can have W huge. This is the exact remaining placement gate, not a contradiction established by the displayed inequality alone.