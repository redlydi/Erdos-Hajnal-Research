# R58: selectable graph-only smooth radius and deterministic full-incidence tariff
PARTIAL. Kraft worker, root audit. A NEW selectable hard owner, not a simultaneous extra constraint on R57/R35. Must reselect before banks. This eliminates active-row prior compensation and supports a much sharper true old packet tail.

## 1. Selection and true sparsity
Fix parameters 0<eps=s-c≪xi≪s≪1 and a0=1/p0≤1/4. For actual G of order n, each sign e, define a_ij=a0+1_{i=j or e-adjacent}, D_i=Σ_j a_ij, q=q_n=max(2,log n), y_e=[n^-1 Σ_i(D_i/n)^q]^(1/q), Y_G=min_e y_e. Score F=sH(m)+E_m log(uv)-c log n-xi log Y_G for actual feasible homogeneous prices. Positive exists for hypothesized fixed-H EH failure: uniform small homogeneous ranks and bounded graph-only penalty Y∈[a0,1+a0], eps log n eventually dominates. Take least order n of a positive graph and maximize full score there. n=1 negative. Zero priors can be excluded: removing zero-mass vertices may raise Y by at most (n/k)^(1+1/q_n), as below; c>xi(1+1/q_n) strictly covers its worse penalty and decreases cardinal fee. Both old prices actual log optima at full common m with saturated packet incidence. Let η=F>0. Exact stationarity log(uv)=s log m+η+c log n+xi log Y_G, for EVERY label; no active row. D=-E log uv>=H log2/logn by R57 elementary bound, and H>=(c−xi)/s log n since Y>=1/n. Hence log n≥(1−o(1))log2/(eps+xi). M<=p0^(xi/s)n^(-1+eps/s).

Fix actual winning sign at G, remove F to k≥1 labels. Since q_k<=q, monotonic power means on actual T and removing rows give Y_T/Y_G<=(n/k)^(1+1/q). Singleton proper comparison with old prices yields s log1/(1-m_i)≥[c−xi(1+1/q)]log(n/(n−1)); concavity or power inequality gives m_i≥a/n, a=[c−xi(1+1/q)]/s→1. Total variation from uniform≤1−a. Choose p0 first then s small, xi/s→0, eps/xi→0, on diagonal. Ordinary fixed-H Rödl yields actual T with k≥rho_H(a0)n and max e-open degree ≤a0 k/10, diagonal negligible, Y_T≤1.2 a0. If T=V done; otherwise exact old comparison gives
 η+eps log r+c log(r/(k/n))+xi log(Y_G/Y_T)≤0, r=m(T)≥a rho.
Thus xi log(Y_G/Y_T)≤eps log1/(a rho)+c log1/a, so Y_G≤1.2 exp(1+o(1))a0. Every true weighted sparse open row≤n^(1/q)Y_G+TV≤e Y_G+TV=O(a0) by taking TV≪a0. Graph-only effective p=1/Y_G comparable p0. For every actual stock T mass r, rank improvement G≤slog1/r−c log(n/k)+xi log(Y_T/Y_G)−η; actual old price product rank ≥K r^eps with K=e^η a^c(Y_G/(1+a0))^xi. This yields the all-label age floor as R58, with no imported active-row formula.

## 2. Explicit deterministic full-incidence deletion tariff
Fix the winning sign and q=q_n. Put ω_i=D_i^q/Σ D^q, β_z=Σ_i ω_i a_iz/D_i (both probability). For true deleted F let f=|F|/n≤1/2, d=m(F), r=1−d, x_i=Σ_{z∈F} a_iz/D_i≤2p0 f, Σ_i ω_i x_i=β(F). Real row restriction and q_k≤q give
 log(Y_T/Y_G) ≤(1+1/q)log(1/(1−f))+q^-1 log Σ_{i∉F}ω_i(1−x_i)^q.
Taylor (1−x)^q≤1−qx+q²x²/2, sum omitted rows separately (addback ≤2p0 f ω(F)), log z≤z−1 and log(1/(1−f))≤f+f² yield
 log ratio≤L_F+1.5 f²+2p0 f ω(F)+q p0 f β(F),
 L_F=(1+1/q)f−ω(F)/q−β(F).
Define exact budget B_F=slog1/r−c log(n/k)+xi log(Y_T/Y_G)−η. For actual local u,v log optimizers at ρ=m_T/r, total old-price gain G_F≤B_F. In particular B_F≥0. Write
 t_i=s m_i−c/n+xi[(1+1/q)/n−ω_i/q−β_i], Σ t_i=eps.
Multiply previous bound by r, −r log r≤d, −c r log(1/(1−f))≤−cf+cdf. Hence
 rB_F≤Σ_F t_i+cdf+xi d(ω(F)/q+β(F))+xi[1.5f²+2p0 fω(F)+q p0 fβ(F)].
Singleton B_F≥0 implies t_i≥−e_i, where
 e_i=c m_i/n+xi m_i(ω_i/q+β_i)+xi[1.5/n²+2p0 ω_i/n+q p0 β_i/n].
Σe≤c/n+1.5xi M+xi(1.5+2p0+q p0)/n.
Thus Σ t_i^+≤eps+Σe. For ANY actual F with d≤b≤1/16, f≤2d by atom floor, define fixed nonnegative tariff
 h_i=t_i^++(c b+3xi b)/n+xi b(ω_i/q+β_i)+4xi p0 b ω_i+2xi q p0 b β_i.
Then rB_F≤h(F) and H_tar=Σh≤eps+Σe+b[c+4.5xi+4xi p0+2xi q p0].
Choose micro b depending on actual n sufficiently small (the q term may grow arbitrarily: require b q p0 xi≪eps, not just fixed b independent of n). Every old homogeneous packet has cardinality O(p0 n^eps) and mass at most n^(-1+o(1)) by the singleton floor and M above. Thus all its physical subblockers fit b=n^(-1+o(1)), with b q p0 xi negligible on the diagonal (parameters inverse subpower n). All overlapping actual blockers use SAME h. In particular any fractional family with pointwise occupancy≤1 has weighted rB_F sum≤H_tar. Empty F has B=0 by old prior optimum. Uniform B_F/s≤8b (xi≤s) by simpler graph-only radius bound, dropping favorable terms.

## 3. Exponential Gibbs full-incidence and actual packet tail
Graph penalty independent of prior: for ANY actual feasible price a on T and other old price, proper comparison for arbitrary prior ν on T gives E_ν log(a/w)−sD(ν||ρ)≤B_F. Exact Gibbs implies E_ρ A^(1/s)≤exp(B_F/s), A=a/w. For actual local log optimum A, Eρ log A=G_w≥0. Since B_F/s≤8b≤1/2,
 Eρ φ(log A/s)≤2B_F/s, φ(z)=e^z−1−z.
Real a-saturated packet law Π_F, with a_i Pr(i∈I)=ρ_i, old incidence R_i=ρ_i/A_i. Jensen inside actual a-unit packet gives Σ_{i∈I} a_i A_i^(1/s)≥w(I)^(-1/s) (since Σ a_i/A_i=w(I)). Hence EΠ_F[w(I)^(-1/s)−1]≤2B_F/s. This controls actual retained old packet weights, not only rooted incidence.

For actual Q(x,y), mean source σ, actual opposite old packet J rooted at receiver y and grade h_j/2<q_y=m_y/w_y≤h_j, let F_j(J)=J∩{q_z≤L_o h_j} (optionally actual bank restriction), actual root x outside J by required sign. Use only grades whose physical F_j obey micro b. Define d_x=max(1,σ_x/m_x). For L≥2, bad incidence R_F(x)<e^(-sL)d_x^-s ρ_x implies φ≥d_x e^L/2; bad actual local packet w(I)<e^(-sL)d_x^-s implies w(I)^(-1/s)−1≥d_x e^L/2. Under same-record original old packet conditioning, band density of x,J≤2Π(J)σ_x/h_j. Multiply bad costs by σ_x≤d_x m_x, cancel d_x, sum x, then use fixed h tariff rB_F≤h(F); dyadic geometric occupancy ΣΠ(J)/h_j 1_{z∈F_j}≤2 L_o by true KKT. Each of the two violations for either rebuilt sign has total probability≤16 L_o e^-L H_tar/s. Union≤64 L_o e^-L H_tar/s. Rebuild on the actual superblocker F_j, not an asserted monotonicity of optimizer under deletion. On good records both rebuilt incidence (relative to ρ) and old weight of actual drawn packets ≥e^(-sL)d_x^-s. For ordinary σ≤p^A m, choose L and log d_x=O(log p), s log p→0, making near-unit old packets with exponentially small failure. For atom-power σ≤p^A m^(1-d eps), loss at most symbolic exponent m^(d s eps) p^(-As)e^(-sL) in lower bound; NOT polynomial mass automatically. These are actual packets through same root avoiding own actual blocker.

## 4. Full-prior Gibbs and strict extreme prices
On full owner, same graph-only penalty permits any feasible pair a,b and any prior; old maximality gives exact E_m[(ab/(uv))^(1/s)]≤1. In particular each old price is strictly extreme: if u=t a+(1−t)b with distinct feasible a,b and 0<t<1, strict convexity of x^(1/s) and the two Gibbs bounds imply 1<t E_m(a/u)^(1/s)+(1−t)E_m(b/u)^(1/s)≤1. For any feasible a≠u strict Jensen (or constant ratio less than one) gives E_m(a/u)<1. Thus every nonzero feasible direction has strictly negative old derivative, old tight incidence normals span the whole actual label space and old KKT direction lies in interior normal cone. This statement depends on graph-only penalty; not true by importing row-dependent constraints.

Gap: no conclusion that rebuilt subunit ancient packets touch the assigned receiver bank. Even true exponential tail requires occupancy on micro superblockers, and must not silently use older R57 active-row comparisons. Potential q_n growth can narrow admissible micro range; age adaptation must pay actual tariff errors. Fixed-H required-sign two-bank gate remains open.