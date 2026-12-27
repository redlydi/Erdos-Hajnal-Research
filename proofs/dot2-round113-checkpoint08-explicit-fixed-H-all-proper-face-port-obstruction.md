# R113 CP08 — explicit arbitrary-arity fixed-H obstruction with exact KKT, full common unaries and every proper face

**OBSTRUCTION to weaker port closure, NOT hard R35 or EH.** Parent 76441e3a21474beb916a57a9579412de309708a4. Independent audit lane discovered explicit polynomial/Vandermonde construction; rank lane independent verification of pairwise-independent stable bound, coordinator checks all extensions below. Same inputs as CP07. This shows why even arbitrarily many physical both-sign native pair laws and consistent ALL proper faces cannot resolve unbounded port alphabets from fixed-prior old data plus fixed-H exclusion alone.

Fix missing arity h≥4, any fixed t≥h however large, d=h−3, prime q≥t tending to infinity. Choose distinct z_1,...,z_t∈F_q. Actual stable bank T_i consists of all degree≤d polynomials L_i(z) in F_q[z]. Put n=q^(d+1). Between i,j define actual red iff
   L_i(z_j)−L_j(z_i)=c_ij,
   c_ij = z_i^(d+1) z_j^(d+2) − z_i^(d+2) z_j^(d+1).
This is an exhaustive union of literal complete biclique matched port components for RED (not necessarily BLUE). Every sign can be selected by a true port equality with appropriate offset: red difference c_ij, blue difference c_ij+1 for i<j.

## 1. No h-role red clique, but every proper pattern exact

On h selected nodes, invert the h×h Vandermonde matrix for degrees 0,...,h−1=d+2 to obtain vectors α,β annihilating degrees 0,...,d, with evaluations on degrees d+1,d+2 equal respectively (1,0) and (0,1). If all h red constraints held, sum over i,j with coefficient α_iβ_j. LHS zero (first sum over β annihilates each polynomial L_i, second sum over α annihilates L_j), RHS 1. Contradiction, including in characteristic 2. Thus no K_h on ANY h free or prescribed original banks.

For r≤h−1 chosen roles, each local polynomial is specified at r−1≤d+1 distinct evaluation nodes. Assign one independent uniform symbol to each unordered pair and set the facing partner symbol to satisfy the desired difference c or c+1. At each role choose uniform degree≤d polynomial conditioned on these actual evaluation values. The physical law realizes every prescribed r-role sign pattern, each unary uniform 1/n. Restriction to a smaller set gives exactly the corresponding law (integrate independent uniform omitted-pair values; uniform polynomial conditional on internal evaluations). In particular all red proper faces jointly consistent, and both signs share the same old unary on ALL partners. All actual labels distinct by banks. For any proper r-list the probability density relative to product of the r uniform bank priors is q^{binom(r,2)} on its chosen actual relation (independent evaluations within each row, each pair constraint probability 1/q).

## 2. Exact old stable and clique KKT

Take u_i=1/n on every vertex. Let an actual stable S have fraction f_i of bank i. For i,j used with positive f on both, the allowed i→j port set among S∩T_i has uniform fraction a_ij; after facing offset alignment, a_ij+a_ji≤1, both a∈(0,1). On a uniform polynomial in bank i, evaluations at two distinct partner nodes are independent because d≥1. Centered indicators for the individual allowed-port events are mutually orthogonal in L². The indicator of membership in S∩T_i implies all these events. Bessel applied to its centered version yields
    f_i² Σ_j(1−a_ij)/a_ij ≤ f_i(1−f_i).
The sum can be restricted to active partner roles. Put b_ij=(1−a_ij)/a_ij, so b_ij b_ji≥1. Then
    Σ_i f_i ≥ Σ_i f_i²(1+Σ_{j≠i}b_ij)
             ≥ (Σ_i f_i)²
by AM-GM across unordered active pairs. Thus α_u≤1, whole banks exactly saturate. Clique number h−1 by §1; take constant v=1/(h−1), feasible exactly. Uniform prior m=1/(tn) has BOTH exact fixed-prior optimal witnesses: uniform actual stable bank, and choose uniform (h−1)-subset of roles then actual red proper law. Inclusion weighted by u or v gives m in either case. Hence these are true fixed-prior joint-price optima, not just numerical feasible costs.

## 3. Physical sparsity, tiny atoms, exact original native caps on prescribed banks

First replace each label by q true clique twins, assign each u unchanged, v→v/q and m→m/q. Stable law chooses one uniform twin per previously selected label; clique law includes every twin of each previously selected clique member, retaining both exact fixed-prior KKT. Next replace each twin by B independent false twins, assign u→u/B, m→m/B, v unchanged. Stable law takes all B false twins of each selected twin; clique law selects uniformly one of B for each previously selected twin. Original stable/clique budgets remain one by projection, same KKT. The full physical module of an original polynomial is a complete q-partite graph with parts B.

Designated bank i includes all B false twins of the first true twin of every original polynomial. It is actual stable, disjoint, u-rank exactly 1; its prescribed unary ν_i=u|T_i=tq m on it (ordinary polynomial cap). Lift every proper pattern law by uniform false twin choice within that designated twin. Same proper projections and real signs, all native pair controls: each selected pair law density q wrt ν_iν_j, and max old u≤1/q, max old v≤1/q, so q ν_iν_j≤ν_iν_j/max(original compatible price). Every proper face r has ordinary product cap (tq)^r q^{binom(r,2)}, polynomial since h,t fixed. Distinct by actual bank. No actual rainbow K_h across these prescribed banks.

True ordinary red row mass between each pair of ORIGINAL banks under m is 1/(tq), plus inside one polynomial module at most 1/(tn). Therefore y=maxatom or min sign max row is Θ_t(1/q) (blue rows broad) and p=Θ_t(q). Final M=1/(t q n B). Choose arbitrary B large to enforce M≤p^{−(1-o(1))/s} or stronger; p unaffected up to constants. Thus tiny atoms, sparse rows, fixed H and exact native/common-unary/proper-face data, including actual old fixed-prior optimization, do NOT imply the universal gate in isolation.

Fix H_0=complement(P_{2h−1}), which is prime and contains K_h (the path's h odd positions). The base graph is K_h-free. Path P_n for n≥4 is prime: any proper nonsingleton module has crossing edge by connectedness; outside neighbor forces size≤2 by degree ≤2, and two vertices at distance two cannot have identical outside neighbors unless n=3. Complement same modules. If an induced H_0 in expanded graph meets a polynomial module in ≥2 but not all labels, that intersection is nontrivial module of H_0. Entirely inside one complete multipartite module impossible (complement would be disjoint union of cliques, not P_{2h−1}). Otherwise project injectively to base, impossible. Thus one fixed H_0 excluded globally.

## 4. EXACT failure of hard original R35
After both expansions on every physical label uv=(t/(h−1))m. Therefore original LOG score at the above fixed-prior optimum
    η=−(1−s)H(m)+log(t/(h−1))+ξ log p
is strictly negative in hard regime. Original pointwise mandatory uv≥K m^s fails by arbitrarily large factor (choose enormous B). This explicitly identifies the missing full original step; the construction is NOT a hard positive/minimal R35 optimizer and NOT an EH counterexample. In particular CP06 yields a real repeated-role P4 in these banks; the construction is consistent with that theorem.

The counterexample rules out claiming completion merely from pair/common-marginal native flows, every proper face including all H−1 roles, fixed forbidden prime H and both exact fixed-prior price laws. The full variable-reference score and rank comparisons must actually be used to forbid this mechanism or route the exposed splitter on the same histories.