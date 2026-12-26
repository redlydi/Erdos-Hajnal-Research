# DOT-1 R108 CP06 — Full profile radius gate and stationary two-step native cap

PARTIAL. R35 original LOG only. Prior CP05 d2a8b586e8ca96b1a5094eb18f2bc28c902991cb. Six initial Astra lanes contributed and independently checked CP01–05. Latest Astra CP36 297a984a35e51107dba501bb8eba1b10ed0bcddf, Dot2 R90 CP15 51599f9 (relative Hall shared frame); no transfer from separately chosen minimizer.

## 1. Full density-capped profile center gate, common across all sources

Strengthen CP04 tagged radius mixture to EVERY prior ν≤D_i m on each retained actual source S_i, not just normalized original m_Si; D_i fixed polynomial. Fix true trial price product e constant e_i on S_i, e≥−l on T0=clean Y plus selected indirect sources. Use general κ=kp in original proper entropy dual. Put
 C_i=(η+e_i)/ξ+ln k, d_i(ν)=p E_ν θ0+C_i−λ D(ν||m).
For each extra actual G⊂T0 with m(G)≤δ, g=ν(G)≤D_iδ<1, original proper dual on U=T0\G, Jensen on normalized ν|U and extend same actual center rows back to T0, gives
 κ E_ν θ_ext ≥ d_i(ν)−D_i Π(δ)−D_iδ(C_i)_+−λδ/e_nat−λD_iδ.          (108.6)
Exact loss before bounding is ∫_G pθ0 dν +g C_i−λ∫_G ν ln(ν/m)−λ(1−g)ln(1−g). Use ν≤D_i m, old pressure Π, x ln x≥−1/e_nat, and (1−g)ln(1−g)≥−g. Also C_i≤κ+λ ln D_i if such prior class nonempty by same proper comparison without deletion and nonnegative θ0, so no implicit bound on 1/ξ needed to choose a fixed polynomial δ deep enough. Important: one θ_U pays ALL priors on that U by entropy variational inequality, not a separately optimized θ per ν.

The identical shifted exponential moment gives total p-row activity
 k z_U ≥ 1−π0(F)+∫_U m e/ξ +(1−f)(η/ξ+ln k)−λ f,
so using e≥−l obtain k z_U≥1+ln k−Π(b)−l/ξ−λ b−b|ln k| (b=f0+δ, drop positive eta). All inequalities linear in extended actual row mixture; common conservative bounds independent of G. Same surcharge cap minimax CP04 now applies to compact family intersecting ALL ν tests, even continuum: ONE τ≤m/δ retaining the FULL capped-profile demands (108.6) and common activity. Exact old centers, no relative TV amplification. 

For one source S and feasible trial prices, suppose external field κθ_ext(a)≤e0 pointwise on S, internal center mass h. For any actual ν∈Prob(S), exact old Euler cancellation gives D_ν=1+P+ln k+[sH(ν)+E_ν ln(u'v')]/ξ, P=ln p, so necessary
 h≥sup_{ν∈Prob(S)} [D_ν−e0]_+/(κ y^+_S(ν)).
Here y^+ is max over actual sparse-sign open rows in S and atom. In relaxed subproblem with uniform external allowance e0 this is exact minimum feasible internal row mass: finite entropy minimax over θ∈conv actual S rows gives max_ν[D_ν−e0−κ h y^+_S(ν)]≤0 iff restricted exponential moment can be paid. Real external field bounded above by e0 gives necessity, not sufficiency for actual owner. Under cap construction restrict ν≤D_i m and subtract (108.6) error. For several source tags with negligible cross-field, sum these required masses and compare to common source-center upper bound from CP04 (or exact κ correction above). This exposes ENTIRE feasible-profile payer, not a scalar uniform source prior. But proper comparisons alone imply D_ν≤1+ln(κ y^+_S(ν)), so profile cost can be very cheap for all useful priors with y^+_S≫1/p; no guarantee of near-flat rank/entropy at small actual radius. Optimizing k≈1+1/A' costs only O(1/p) possible improvement when A'≈p and actual omitted-mass correction can exceed that. No unconditional internal center suppression.

## 2. A stationary PSD two-step native return kernel with no squared middle tariff

Draw three independent actual original saturated stable witnesses I_L,I_mid,I_R. For each realized pair (I_L,I_mid) use a real old weighted Hall matching H_L from I_L onto I_mid along CLOSED red; same algorithm independently on (I_R,I_mid), H_R. Both total old weights one, all genuine rows and columns exactly saturated. Define actual triple law
 P(a,y,x)=E[H_L(a,y) H_R(x,y)/u_y],
zero unless the physical labels occur in those witnesses. This is a true common y, not a product of separate unconditional couplings. All three original m marginals exact (sum over the matched full rows/columns). Conditional on middle witness and y, endpoints iid with identical algorithm, so P_AX is symmetric, stationary and PSD on L2(m).

For fixed outer witnesses and a,x in them, sum_y H_L(a,y)H_R(x,y)/u_y≤min(u_a,u_x) ·1{I_mid∩N[a]∩N[x]≠empty}, because each matching column≤u_y, each row exact. Average over independent witnesses using Pr(a∈I_L)=m_a/u_a, Pr(x∈I_R)=m_x/u_x to get
 P_AX(a,x) ≤ m_a m_x/max(u_a,u_x) · Pr_old(I_mid∩N[a]∩N[x]≠empty)
 ≤ m_a m_x/max(u_a,u_x) min(1,Σ_{y∈N[a]∩N[x]}m_y/u_y).            (108.7)
No product of two inverse middle prices. For literal indirect P3 test restrict to middle y∈Y', ax− and distinctness; closed/equality events are tested, do not claim new marginal equality after restriction. Bound by the corresponding actual Y' inventory. Thus row-only CP36 hot test directly controls an EXTRA factor in this native endpoint kernel. With σ_i ordinary, weighted by sqrt(u_a u_x) the symmetric inverse endpoint tariff cancels in inequality, but those weights can be arbitrarily tiny. No proof that native two-step mass entering cold E is necessarily small in unweighted ordinary endpoint terms.

## 3. Linear global native binary cut floor and common K

For actual partition V=T∪R, r=m(R)≤1/2, true positive arcs cap m_x m_y/maxu and row/cols m, maxflow from R to T≥r/8 late. Proof: if mincut f<r/8, lose source and target domains≤f each, leaving R',T' with native area≤f. Flat packet on R' weighted incidence c m(R')^{t−1}m, rank b=c m(R')^t with c=(1−t)e^-ξ by layer cake. Old saturated witness restricted T' exact incidence m, expected rank≥1−r−f. Combine independent actual packets, cheaper-endpoint deletion≤c m(R')^{t−1} f≤b/7. For t,ξ small, b−r−f≥.2 b uniformly r≤1/2 (check worst r=1/2, b~1; ratio (r+f)/b bounded by (9/8)r/[c(7r/8)^t] increasing in r for t<1). Contradiction. Mirror with v for sign complement using the original same hereditary product floor. Genuine native conductance, not ordinary density or bounded-length direct return.

Conditional on CP36 cold failure, same original nearunit first-leg P_i from flat source witness into saturated K has P_i2(N(x))≤ell at EVERY indirect cold x by literal row-only R_i test, no need to divide by u_x. Existing endpoint width yields actual U_i={y∈Y:P_i2(y)≥m_y/2} with m(U_i)≥b_i/3 and every cold x satisfies m(N(x)∩U_i)≤2ell. Use normalized exact flat packet for arbitrary ordinary σ≤D m, b_i=(1−t)e^-ξ D^-t. This follows by layer-cake with m≥σ/D, not changing original owner. U_i∩cold class mass≤p^-2L by hereditary radius. Uniform ordinary separator cannot replace native row bound at ancient atoms.

## 4. Audit

Astra CP36 no duplicate payer proof verified; no row-only scalar claim that common saturated receiver set yields common receiver vertex. CP03 age-ordered two-cone join counting independently audited by R107c (ties split once, layer-cake small atom bound, actual induced omission), CP04 cross-vector finite LP audited; generic face scaling requires full capped sublaw on each large relation bin and is supplied by its independent Bernoulli proof. R231/R90 CP06 prime path diagnostic finite 8–24 vertices exhaustive modules/K3,3 checks passed; old fixed KKT and every proper-support comparison, but fails full positive/hard floor. Protected source gain + new Hall price operator are exact, and all sign errors explicitly tested. Actual positive rank/row pressure contradiction not derived. Main gap: force polynomial common rooted private return or suppress internal-center payout/cold ancient native interface. No EH or Strict Overlap closure.
