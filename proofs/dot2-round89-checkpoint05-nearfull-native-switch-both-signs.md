# R89 CP05 — Original optimizer forces nearfull *each-sign* physical switches, with vanishing pair atoms

**PROVEN original R35, no finite-lift or H-free input beyond actual hard atom assumptions.** Strengthens R88 CP18/23: old original unaries nearfull, separately both directions; actual switch endpoints occupy true stable microcells (or true clique cells in complement). No prescribed pair of different bank profiles or extra chords inferred. Uses R35 §1, R88 CP04 inverse-survival, CP18 actual rank dual.

## 1. Nearfull homogeneous microscopic partition
Let N=floor(1/(4s)), grade ratio 1+s. Partition by grades of old m,u,v and all exact bits to any fixed real guards, plus any finite supplied types. Exclude guard labels. In each grade greedily remove actual stable N-sets until leftover stable cardinal<N. On m-grade m≈a, old singleton product floor uv≥K m^s and u≤1 imply v≥K(a/(1+s))^s; old clique cardinal bound≤K^−1(a/(1+s))^−s. Elementary Ramsey R(N,k+1)≤(k+1)^(N−1) then bounds leftover cardinal by [2+K^−1(a/(1+s))^−s]^(N−1). At this m-grade possible u,v grade pairs at most O(s^−2(1+ξ(P+1)+s log(1/a))²), by singleton floor and u,v≤1. Summing geometric m grades from max M, finite guard/type factors, gives total leftover ≤poly(1/s,P,log(1/M)) exp[O(N)+ξ(P+1)N] M^(1−sN). From M≤p^(−(1−o(1))/s), sN≤1/4, this is exp(−Ω(P/s)); same with clique N-sets in opposite sign. Thus exceptional masses smaller than any fixed power of s or inverse p in the surviving hard sequence. Each cell has N actual distinct stable vertices, comparable old prices and atoms; leftover singleton. Cell max ≤NM and pNM negligible (even after fixed or slowly growing guard profiles with log type count=o(P/s)). No assumed homogeneity between distinct cells.

## 2. One-sign blend sharply limits missing matching mass
Draw actual r_i~m_Ci independently, giving literal induced proper quotient. For stable rank take A_i=u(C_i), full deterministic stable packet; v_r remains old feasible and unaltered. Let θ=s log N, θ∈(0,1/2) late. For stable quotient index set S put b_S=Σ_{i∈S}A_i, a_S=α_u(∪_{i∈S}C_i), D_S=b_S−a_S≥0. Use exact CP18 LP min Σ w_i d_i with d(S)≥D_S,d≥0 (automatic clipping d_i≤A_i), where
 U_i=(1−θ)u_{r_i}+θ A_i,
 ℓ_i=log[U_i/((1−θ)u_{r_i})], w_i=c_i ℓ_i/A_i, c_i=m(C_i).
Feasible actual blended price (1−θ)u_r+θ(A_i−d_i) has log ≥log U_i−w_i d_i/c_i by concavity. Let W=Σ c_i ℓ_i and L=min invoice=dual optimum Σ λ_S D_S with λ≥0, Σ_{S∋i}λ_S≤w_i. Set W'=Σ λ_S b_S≤W, so W'−L=Σ λ_S a_S≥0.

Exact original CP04 inverse survival (row cutoff D=(1+(pNM)^(1/3))/p, retention e0≥1−(pNM)^(1/3)) gives
 E L ≥ e0 [η+E W+log(1−θ)−s H_*−I_radius],
 H_*=Σ c_i H(m_Ci)≤logN,
 I_radius=o(poly(s)) in hard sequence.
Therefore E(W−L)≤O(s log N), and EΣ λ_S a_S≤O(s logN), not O(1). On every full stable grade, A_i/u_r∈[N/(1+s),N(1+s)], hence ℓ_i=ℓ+O(s) where ℓ=log(1+θ N/(1−θ))∼log log N. Singleton exterior mass negligible, so EW=ℓ+O(s)+negligible, and each true cell normalized packet inclusion u_x/A_i≤(1+s)² m_Ci(x). This is an actual same-original rank invoice, using only one price sign; no contribution assumed from CP08 diffuse shelves.

## 3. Vanishing pair cap via actual conflict flow
For each stable S of quotient its old physical cross-conflict graph on ∪ C_i has actual red edges, compatible independent rank a_S, vertex capacities u_x and total b_S. Construct oriented bipartite double cover with capacities u_x for both role marginals, and actual red edge capacity d min(u_x,u_y), d∈(0,1). Its maximal mass≥b_S−a_S/d. Proof: any cut source subset P and sink subset Q has demand u(P)+u(Q)−b_S≤u(I) for I=P∩Q. Include labels of I independently with probability d, delete lower-weight endpoint from every actual conflict; a_S≥d u(I)−d² Σ_{xy∈E[I]}min(u_x,u_y). Oriented cut capacity includes both directions on I, ≥2[u(I)−a_S/d] when positive. Thus every cut deficit≤a_S/d; max-flow theorem proves. Symmetrize if necessary. No assumption that matched endpoints independent.

Aggregate these flows with SINGLE original dual weights λ_S. Total oriented mass≥W'−d^−1Σ λ_S a_S. For actual labels x∈C_i,y∈C_j, all active flows have red xy while r_i r_j blue. Per endpoint cap≤w_i u_x≤(1+O(s))m_x(ℓ+O(s)); per directed pair cap≤d min(u_x,u_y) min(w_i,w_j)≤(1+O(s))d ℓ min(m_x,m_y). For reps at fixed sampling assignment cell incident mass≤c_i ℓ_i. Averaging over all real reps gives each representative label marginal≤(1+O(s))ℓ m_r. Moreover for any fixed actual endpoint x and ANY fixed displayed rep r, measure of that pair ≤(1+O(s))ℓ m_x m_{C(r)}(r): condition on all sampled reps, use fixed x endpoint bound, then integrate event that r was selected. Independence of different representative choices is not needed for this last one-label calculation beyond true sampling. Cells with singleton exterior can be discarded at total O(ℓ m(exceptional)); collision of own representative with endpoint costs O(ℓ/N) by same bound. Distinct cells disjoint.

Choose d=s^(1/4). Normalize by ℓ(1+O(s)+O(s/ℓ)), and reduce constant if necessary to ensure caps exactly m. Result genuine four-label ordered switch law of mass
 1−O(s + s^(3/4) logN/ℓ + 1/N)−negligible,
with all four marginals≤m, actual endpoint pair sublaw ≤O(d) min(m_x,m_y), each endpoint–rep pair ≤O(1/N)m_x. Its signs on actual distinct labels (x,y;r_x,r_y):
 xy RED, r_x r_y BLUE, x r_x BLUE, y r_y BLUE.
Also exact guard/type equivalence x↔r_x, y↔r_y. Other two cross bits free. In complement do identical argument using actual clique N-cells, only v blend, u unchanged, old stable-cardinality bound from u≥K m^s; obtains equally nearfull reverse switch xy BLUE, r_x r_y RED, x r_x RED, y r_y RED. Physical graph, old labels, signs, all projected unaries retained.

This proves BOTH separate nearunit signs with diffuse-in-conditional-mass actual pair cap o(1) min(m_x,m_y), not ordinary product native cap. No use of arbitrary fixed-bank width, no H-free hypothesis beyond original hard normalization. Next: use same actual endpoint marginal and guarded direction to couple many switches (CP06) and force needed cross chords or stronger original rank invoice.

R89 rank lane supplied microscopic partition, one-sign blend and double-cover cut proof; coordinator checked Ramsey exponent, exact entropy/blend accounting, weight normalization and all projection bounds. Independent review requested. Source heads CP01, R88 CP18/23. No altered optimizer.
