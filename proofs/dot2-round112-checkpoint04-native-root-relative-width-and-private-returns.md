# R112 CP04 — original native root relative width and simultaneous guarded private returns

**PROVED, PARTIAL.** Parent 4abbb50e2ef77ea505dbe8fd1a03b588d39db2fd. Joint, audit and cycles lanes. Actual R35 (1)–(3), R111 CP08 and CP03 of this round. No local optimizer.

## 1. Native seed admits real same-grade donor neighbors, at all ages

Take H(h,q,x)≤D τ(h)m_q m_x/max(u_q,u_x), actual qx red with fixed Q_h,X_h and Στ<=1. D polynomial; input need not have an ordinary pair cap. Fix h,x and dyadic w with w≤max(u_q,u_x)<2w. Let C_w be the actual eligible q in this grade with H>0. We can demand q′ remain eligible in the SAME grade C_w. For fixed requested σ, set
  B_w={q∈C_w:m(C_w∩N_σ(q))<δ_w}, δ_w=p^-E w^B (B>1+λ, e.g. B=3).
Every σ row in B_w is <=δ_w; each atom there is <=(2w/K)^(1/s), which is <=δ_w for all w<=1/p+M eventually (fixed E,B). Old radius gives m(B_w)≤(ep δ_w)^(1/(1+λ)). Native input there ≤D τ m_x m(B_w)/w. Sum geometric in the OLD grades w, whose exponent B/(1+λ)−1>0, then over h,x. For any fixed A choose E deep to make discarded total p^-A. Thus near-all actual native roots have T=C_w∩N_σ(q) of original mass >=p^-E w^B, and finite old equality bans cost o(δ_w) using the same-grade atom bound. Uniform conditional q′ from T obeys point cap <=2p^E(2/K)^B m_q′^(1−Bs). It supplies qq′=σ and real q′x+, but not a uniform POLYNOMIAL absolute T-width or ordinary joint q′x marginal.

A weighted strengthening preserves the actual native conditional support, not only its ordinary width. Fix r(q)=H(h,q,x)/(D τ(h)m_x) on this grade; r≤m/w. For B={q:r(C_w∩N_σ(q))<g} and d=r(B)>0, apply original full comparison (2) to ρ=r|B/d. Since D_KL(ρ||m)≤ln(1/(dw)), dropping favorable activity/slack yields y_B(ρ)≥(dw)^λ/(ep). But y_B(ρ)≤max(g,(2w/K)^(1/s)/w)/d. Hence
  r(B)≤[ep max(g,(2w/K)^(1/s)/w)/w^λ]^(1/(1+λ)).
Set g=p^-E w^(λ+β) with fixed β>0. The local atom term is <=g eventually for all grades. Summing this bound in w and h,x as above makes loss p^-A. For retained original q,x, drawing q′ by r restricted to the true σ-neighbors in C_w costs at most p^E w^-(λ+β) relative to r, and conditional point cap <=p^E(2/K)^(1+λ+β) m_q′^(1−s(1+λ+β)). Every label ancient enough is valid. No independent old marginal assertion for this reselected q′; the kernel is rooted.

CP03's old packet mincut on T now works at these true ages if m(Z^c)+1/L ≤(1−s)K(εδ_w)^s/2, but the left side includes fixed polynomial exterior and actual guards. This is automatic for w>=p^(-c'/(Bs)) with c' small relative to available guard exponents, NOT for all w. The surviving problem is payment relative to w^(Bs), not existence of a true same-grade neighbor.

## 2. Uniform cold stock and two opposite private receivers

For any actual nearwhole Z with m(Z^c)=d and prescribed source bank disjoint Z put
  C_Z={q: c_Z(q)=Σ_{z∈Z∩N(q)} m_z/max(u_q,u_z)<1/2}.
For every stable S⊂C_Z join it to independent original saturated I restricted Z, deleting a cheaper old endpoint of each actual conflict. Expected charge ≤Σ_{q∈S}u_q c_Z(q)<u(S)/2. Hence α(C_Z)≤2d and m(C_Z)≤(2d/K)^(1/s). This holds uniformly even when Z is formed by arbitrary finitely many actual negative guards; it is not a statement about independently selected marginals.

Given the ORDINARY product root of CP03, first select q′ uniformly by m on T=C_x∩N_σ(q) after excluding the bad low ordinary degree roots as in CP03. Then actual (h,q,q′,x) has product cap polynomial τ m_qm_q′m_x. Let Z_q=X\(N[x]∪N[q′]∪extra guards), Z_q′ similarly excludes N[x],N[q]. For fixed h,x,q′ the cold stock for q has superpoly small m, and mirror with q fixed. Union bound under this TRUE product-capped tuple excludes both cold cases. Now draw z_1 positive to q in Z_q by normalized weight m_z/max(u_q,u_z), and z_0 positive to q′ in Z_q′ mirror. Each conditional density ≤2m_z/max(u_own,u_z); choose independent draws **only on that one good actual tuple**. Both actual private words simultaneously, x negative to both, all guards retained. z_0,z_1 distinct automatically by their opposite q/q′ words. All new-label faces obey conditional AP product, but their mutual sign is free.

## 3. Force the two private receivers actually BLUE to each other on one old stable packet

There is a different law achieving the missing blue chord, not claiming the previous full product face caps. Draw a single ORIGINAL saturated stable I independent of the actual ordinary-product-capped (h,q,q′,x) above. For fixed h,x,q′ let A=I∩X\(N[x]∪N[q′]∪extra guards) and d_I=u(I\A). Its expectation ≤p^-c+O(k/p+kM), uniformly. Reject d_I>p^-a for fixed sufficiently small a>0; mirror for q. For fixed h,x,q′,I with good d_I the stock of q with
  c_I(q)=Σ_{z∈A∩N(q)} u_z/max(u_q,u_z)<1/2
has α≤2d_I: every individual summand must have u_z<u_q, so its neighbor sum in A is <u_q/2. For every stable S in the cold stock insert S into the SAME actual A by deleting actual neighbors, total rank cost ≤u(S)/2; obtain required inequality. Thus m(cold stock)≤(2p^-a/K)^(1/s) uniformly, and the original ordinary-product tuple plus independence of I pays both cold tests on the same packet. On good records select z_1 in A by normalized weights u_z/max(u_q,u_z); z_0 mirror on same I. Both exist and all signs as §2, now z_0z_1 BLUE because one literal I. Before conditioning I on success, its original inclusion identity gives each new conditional unary (integrated over the actual I at fixed old tuple) ≤2m_z/max(u_own,u_z). The same proof works for a fixed number of private receivers to any given ordinary-product-capped actual donor tuple, excluding all other donors' closed neighborhoods and preserving all mutual receiver blue chords on a common I. Finite equality bans may be included in the guards.

However for within-receiver pair (z_0,z_1) the actual bound involves E[u_z0 u_z1 1_{z_0,z_1∈I}] divided by the two individual max-price denominators. No product AP follows solely from original SAT unaries. Red chord and arbitrary mixed receiver chords are not established. The two versions §2 and §3 are different actual measures, not to be identified. No universal cyclic law.
