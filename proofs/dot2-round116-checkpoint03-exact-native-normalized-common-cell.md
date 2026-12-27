# R116 CP03 — exact common native column in one actual normalized cell

**PROVED, PARTIAL.** Original R35 LOG only. Joint lane derived and independent audit PASS; parent 7b86bc8d43e7cb58b758f4ded7fe196d0bba2979. Input actual SAT I and trace chart R115 CP03; Dot3 R280d 0db5e51b8fedc4337ea7ec93b11b7ebafcad092e same-cell condition is the intended interface, not assumed conclusion. Keep actual q∈I and marker bank disjoint I, a/2<u(S_y)≤a≤p^-1/2, σ probability ≤D m/a^r0, r0 fixed and D≤a^-fixed. All quantities below use original m,u. Let t=s+xi (s,xi,lambda→0), r=1−2t, B=a^-10.

For actual nonempty A in this chart, h=σ(A)>0, set
 w_z(A)=u_z min(1,B h^-r Σ_{y∈A:z~y} σ_y/u_y), z∈I,
 R(A)=Σ_z w_z(A)≤1.
By actual original stable rank floor α(C)≥e^-xi m(C)^t for C⊂A, flat witness dual gives a law of actual stable packets J⊂A with u_y Pr(y∈J)=γ_A σ_y/h, where γ_A=(1−t)e^-xi(a^r0 h/D)^t. For completeness use layer cake of rank bound on positive weight thresholds and separate downward old weighted incidence convex hull (R115 CP03 §2). By original SAT insertion u(N_I(J))≥u(J); union bound for each actual donor implies
 γ_A ≤ E u(N_I(J)) ≤ Σ_z u_z min(1,γ_A/h Σ_{y∈A:z~y}σ_y/u_y)
 ≤max(1,γ_A h^(r−1)/B) R(A).
So R(A)≥min(γ_A,B h^(1−r))≥c_a h^(2t), c_a=(1−t)e^-xi(a^r0/D)^t.

Choose an actual nonempty T minimizing R(A)/σ(A)^(3t), finite minimum. At full chart comparison ratio≤1, so if h0=σ(T),
 h0 ≥ c_a^(1/t) = (1−t)^(1/t)e^(-xi/t) a^r0/D.
This is a genuine age-polynomial width, uniform including superancient a. Let ν=σ_T, R0=R(T), ρ_z=w_z(T)/R0, L=B h0^(1−r)/R0. Both are actual probabilities, R0≥c_a h0^(2t)>0. L≤a^-fixed (with r0,D fixed-power bounds). No rank reoptimization on T.

**Theorem.** A genuine red sublaw F on T×I has mass 1/(1+t), first marginal ≤ν, second marginal EXACTLY ρ/(1+t) at every physical donor, and each true arc
 F(y,z) ≤ max(1,L) ν_y u_z/max(u_y,u_z).
For ν-except a^(10−o(1)) source labels, ρ(N_I(y))≥a/(4R0)≥a/4, with this contact mass already on donors having w_z(T)=u_z.

Proof. Use real bipartite flow row caps (1+t)ν_y, donor caps ρ_z, red arc ceilings Lν_y u_z/u_y. For A⊂T, h=ν(A), pointwise w_z(T)≥h^r w_z(A). Also total incoming cap from A to z≥h^r w_z(A)/R0 by direct substitution. Thus crossing contribution summed as min(donor cap,incoming cap)≥h^r R(A)/R0≥h^(r+3t)=h^(1+t), using minimality of T. For h=0 the bound is trivial (flow from empty). Every mincut cost≥(1+t)(1−h)+h^(1+t)≥1 by the convex tangent inequality at h=1. Exact maxflow of mass1 therefore saturates ALL donors, with original source row caps enlarged only 1+t. Divide by 1+t. Combine scaled arc cap Lν_yu_z/u_y with row cap ν_y for claimed symmetric native cap. No column loss of order t at individual ancient donors: exact proportional target at each physical label.

For inactive z with w_z(T)<u_z, one has Σ_{y∈T:z~y}σ_y/u_y<h0^r/B. Since u_y≤a, ν(N_T(z))≤a h0^(r−1)/B. Hence E_ν u(S_y intersect inactive donors)≤a h0^-2t/B=a^(11−o(1)), since width h0≥a^fixed times bounded factor and t→0. By Markov all but a^(10−o(1)) ν mass has inactive rank≤a/4. Actual total trace rank>a/2, so active weighted sum≥a/4, giving ρ contact bound as stated. This persists for scaled true donor marginal ρ/(1+t) and any actual source ≤(1+t)ν. □

Audit: exact maxflow, h0 lower bound, all old ranks and native arc bound independently checked. Inactive columns do NOT satisfy a cap with ν_y ρ_z/maxu uniformly; their ρ_z may be much smaller than original u_z. On active columns ρ=u_z/R0 the corresponding scaled bound follows. Two source banks optimized separately may produce different T,ρ; no claim of joint cell extraction for arbitrary pins.

**Use toward CP02:** if absence of correctly signed external apex on T, all actual S_y have frozen cores E_y missing ≤a^J u_y for almost all ν, every fixed J by CP02 §2. Hence true F has mass at most max(1,L) a^J on arcs outside E_y (except negligible rows), while ρ contact lower and exact common column survive with measured small loss. This gives a nearfull native law on literal core incidence. It does NOT force two independent private wings to share one t. Different terminal core masks can receive disjoint pieces even with exact ρ. The new exact normalization removes the t-column-loss objection to further common-cell arguments, not the global coupling obstruction itself.
