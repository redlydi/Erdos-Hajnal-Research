# R75 CP02 — quantitative cleanup of genuine residual modules; exact hierarchical moment

Original R35, R23 notes/dot2-round23-entropy-prime-cover-lift.md §§1,2.2,2.3,5.3, R75 CP01. Other refs Dot1 6de3251d, Dot3 7c88c3e7, Astra d4c0d12, Grok 02608ab. This closes a genuine approximate-to-exact module receipt only when the residual partition consists of ACTUAL modules.

## Uniform proper-score entropy gap
Let S be a proper nonempty actual support, ρ a positive probability there, a,b its own fixed-prior optimal feasible two rank prices. D=−Eρ log(ab), δ=D−sH(ρ)≥0 by R35 proper comparison (y≤1). Set L_x=s log(1/ρ_x)+log(a_x b_x), mean −δ. For every actual nonempty T⊂S, same prices restricted feasible and prior ρ_T:
 E_{ρ_T}L≤s log(1/ρ(T))+ξ log y_T≤s log(1/ρ(T)).
 Thus ρ(L≥t)≤exp(−t/s), E L_+≤s, E L_-≤δ+s. If δ<ξ/8 and λ=s/ξ≤1/8, T={L≥−ξ/2} has mass≥1/2. For sufficiently diffuse ρ_max≤c_H, apply weighted fractional Rödl to actual T at fixed small tolerance, as in R23 §2.2 (prime H clone approximation maintains true H-freeness). There is actual supported probability ν≤C_Hρ, y_ν≤e^-2, with constants only H. Small atom threshold ensures clone rounding/atom radius. Then same feasible a,b score on ν ≥−ξ/2−s log C_H+2ξ>0, impossible on a proper support. Hence δ≥ξ/8 in diffuse case.

Heavy case a0=maxρ≥c_H, maximizer x, split others into actual neighbor and nonneighbor masses q+,q−. Local clique capacity on neighbors ≤1−b_x, stable capacity on nonneighbors ≤1−a_x. Independently rescale the constrained price by actual capacity and use D_local≥sH from proper score. Then
 δ≥−a0 log(a_x b_x)−q+log(1−b_x)−q−log(1−a_x)−s H(a0,q+,q−).
 Minimizing over a_x,b_x gives f(q+)+f(q−), f(q)=(a0+q)log(a0+q)−a0 log a0−qlogq. Concavity and f(0)=0 imply ≥f(1−a0)=h(a0). Thus δ≥(1−s)h(a0)−s(1−a0)log2≥h(a0)/2≥(c_H/2)(1−a0) for small s depending H. Singleton has gap zero. Together δ≥c'_H ξ(1−ρ_max).

## Genuine residual module cleanup
Use original stationarity s log1/m+log uv=η−ξ log p+ξ(pθ−1) and π(T)=Σ_{x∈T}p m_x θ_x. For actual proper T of mass w, exact old-price score under m_T ≤0; y_T≤1/(pw) yields
 π(T)≤w[1+(t/ξ)log(1/w)]
where t=s+ξ. Equality π(V)=1. Let X actual deleted, f=m(X), U=V\X,w=1−f. Suppose U has a literal modular partition C, each m(C)≤1/p. Choose ONE actual representative per module, so quotient Q is actual induced H-free graph, old red radius≤1/(pw) (including atom cap). The usual exact rank-entropy factorization on substitution (R23 §1): H_U=H_Q+Σ q_C H_C and D_U=D_Q+Σq_C D_C, for fixed conditional priors and both log optima. D_U≤−E_{m_U}log(uv). Q proper if X nonempty or any genuine contraction. Its proper score≤0 but from stationarity and factorization at least η+t log w+ξ(f−π(X))/w+Σ q_C(D_C−sH_C). Multiply w, −w log w≤f:
 Σ_C m(C)(D_C−sH_C)≤s f+ξπ(X)−wη.
 Applying uniform gap (each C proper; whole U proper when f>0) gives
 Σ_C[m(C)−max_{x∈C}m_x] ≤ C_H[(s/ξ)f+π(X)] ≤ C_H f[1+λ+(1+λ)log1/f].
 Therefore if a tiny actual deletion produces an exact partition into small modules, picking true dominant representatives loses only tiny additional OLD mass, even at extremely ancient scales. No minimum atom. With f=0 and any nontrivial small module partition, exact positive η contradicts. Crucial: approximate row-purity alone does NOT give such actual modules; mismatched majority rows and minority×minority native errors must be resolved first.

## Strengthening/clarifying CP01 hierarchical statement
No graph entropy convention ambiguity needed. For a finite actual exact modular hierarchy with each nonleaf quotient graph certified EH exponent δ uniform and leaves singletons, prove directly Σ_x (u_x v_x)^k≤1 for any globally feasible u,v. At node S let a_S=α_u(S), b_S=ω_v(S). Child normalized ranks a_C/a_S,b_C/b_S feasible on true quotient: for stable/clique selection of children join actual witness sets, cross signs exact. CP01 product moment gives sum over children (a_C b_C)^k≤(a_S b_S)^k. Iterate to leaves. Root moment ≤1. Hard floor gives for ANY actual support T with such hierarchy and positive old mass r: Σ_{x∈T}(u_xv_x)^k≥K^k r M^{ks−1}, vastly >1 when r polynomial. More generally if ν≤p^A m^{1-gs} supports T, its mass one forces Σ_{x∈T}m_x^{1-gs}≥p^-A; compare to m_x^{ks} using M exponent. No local score approximation or per-level loss. The income in CP01 refers to log selection **relative to child prior** (occupancy q_i/a_i, gain log(1/a_i)), not negative log raw inclusion probability. This direct product proof is stronger and avoids any relative-invoice convention. Still no proof cyclic no-J forces such a hierarchy.