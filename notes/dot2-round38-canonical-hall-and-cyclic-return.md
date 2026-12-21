# Round 38 — exact canonical Hall dual and an actual cyclic alternative

Fix actual history h=(a,b), X⊂the actual D 00 word, and three disjoint true canonical wings W_i, i=1,2,3 (11,10,01). Write w_i=mu(W_i)>0, tau_i=mu_Wi. Use only actual positive edges x~y from X to W_i, with capacities
    c_i(x,y)=m_x tau_i(y)/max(u_x,u_y) 1_{xy edge}.
Endpoint capacity on y is tau_i(y); common x receiver <=m_x. Let
    f_0(S)=mu(S), f_i(S)=sum_{y∈W_i}min(tau_i(y),sum_{x∈S}c_i(x,y)).
These are actual old-rank interfaces, not arbitrary bipartite choices.

## 1. Exact dual and rounded failed classes

For a specified nonnegative receiver r, a true arm with source<=tau_i and receiver r exists iff r(S)<=f_i(S) for every S⊂X. The source→y capacity is tau_i, y→x c_i, x→sink r(x). Fix receiver subset S on sink side, minimize the source contribution of each y independently; mincut is min_S[r(X\S)+f_i(S)]. This proves the equivalence. Each f_i normalized monotone submodular (sum of concave truncations of modular functions).

Common max mass M equals
    min_{h_i:X→[0,1], sum_{i=0}^3 h_i(x)=1}
             sum_i ∫_0^1 f_i({x:h_i(x)>=t}) dt.          (MH)
Proof. Finite LP maximize sum_x r(x) subject r(S)<=f_i(S). Dual nonnegative prices z_i(S) cover each x to total>=1. Put h_i(x)=sum_{S∋x}z_i(S). Sort h_i descending; greedy increments g_j=f_i(P_j)-f_i(P_{j-1}) for prefixes P_j are nonnegative and g(S)<=f_i(S) by submodularity, and h_i dot g is exactly the layer integral. Thus dual cost of arm i >=h_i dot g. Conversely nested superlevel coefficients realize layer integral exactly. Decrease h pointwise to sum=1 using monotonicity. This gives MH. Receiver cap is f_0; all actual arm flows share one r, so conditional on SAME x disintegrate and choose each true donor. Different wings ensure distinct donors. Nothing is glued on independent x's.

Round any minimizing h by assigning x to a maximal h_i(x)≥1/4 (fixed tie). Gives disjoint partition S0..S3 of X with
    M <= sum_i f_i(S_i) <=4M.                           (MF)
Every partition gives first inequality; rounded one gives second by monotonicity of f_i and integral. If M>0, discard x with r(x)<M m_x/2 costing at most M/2 receiver mass. On retained X mass≥M/2 and each n(x,W_i)≥w_i r(x)/m_x≥w_i M/2 by pair cap (since 1/max≤1/u_y). Thus actual J(h)>=(M/2)^4 product_i w_i. This links genuine joint capacity to ordinary canonical moment, not merely unweighted existence.

## 2. Integrate with SM: actual guard escape or a literal signed return cycle

Assume all w_i≥w_* polynomial, each ≤1/p; M<=epsilon≤1/16. Use MF. For i≥1 choose mask B_i={y:tau_i(y)<=sum_{x∈S_i}c_i(x,y)} (arbitrary tie), let C_i=W_i\B_i, e_i=tau_i(B_i), d_i=sum_{S_i×C_i}c_i. Then
    mu(S0)+sum_i(e_i+d_i)<=4epsilon,
    mu(C_i)=w_i(1−e_i)>=3w_*/4.
Take true original SM1 on every C_i and each actual r∈C_i with common feasible mass a_*>0, a_*≤min mu(C_i), chosen at its stated lower bound (reduce constants to cover all sizes). We need clipped positive cap <=L_s m_x mu_Ci(y)/max(u_x,u_y), not unrestricted beta. Obtain it by the same SM proof using clipped beta or trim source local-price ratio >L_s in the unmodified matching, losing <=w_i/L_s. For common retained mass a_* choose L_s adequate, polynomially bounded because original SM lower is pwide; rename a_* to half initial lower. The latter trimming is valid by exact local matched E_muCi(u/u^Ci)≤1. For each r take true matching of this mass; average r~mu_Ci. Make literal triple (x,z_i+,z_i−) from matched y and its disagreeing r; x positive to z_i+, negative to z_i−. Each donor marginal<=mu+a_* mu_Ci<=2mu, x marginal<=mu.

Own-class leakage onto S_i: if rx absent, positive matched pair cap integrates to <=L_s d_i/(1−e_i); if rx present forget matched donor and use per-r receiver<=mu, giving <=∫_Si m_x mu_Ci(N(x))<=d_i/(1−e_i). Thus total own plus S0 ≤4epsilon[(L_s+1)/(1−4epsilon)+1]. Take epsilon<=a_*/[128(L_s+1)] so this <a_*/8. If X is full actual 00 word, flow outside X means either D^c, one of the true nonzero words, or actual guard labels if in exterior (these last can be included in D^c). If outside X mass≥a_*/4, some one of these four categories contributes >=a_*/16: genuine typed donor–donor (+,−) chord law or a real escaping exterior label. If X only a substock of 00, also allow the true residual 00 as a fifth category, with >=a_*/20. No assumption that escape is negligible.

Otherwise for that i total mass on other failed 00 classes≥5a_*/8. One of the two others receives >=a_*/4 (use a_*/8 with slack). If no arm leaks, choose one outgoing arc i→j per i in 3-node digraph, so a simple directed cycle of length 2 or 3 exists. On each arc take normalized **whole triple law**, independently across cycle arms conditional on the SAME fixed actual (a,b). Distinct physical apices across different S_j; donors across different words. For successor j the preceding apex marginal<=8mu/a_* and each successor donor marginal<=16mu/a_*, so unwanted positive x_i~z_j^± probability<=128 w_j d_j/(a_*)² because m_x m_y≤w_j c_j on actual edges. All ≤6 such tests have total <=3072epsilon/(a_*)². Choose epsilon<=(a_*)²/20000 to keep >1/2 of mass. Thus an actual cyclic system exists with:
- all apices negative to SAME original guards;
- each sees its own designated positive donor and misses its own negative donor in one physical word;
- each misses BOTH donors of the successor word.
Other cross bits are FREE. No conclusion that one x sees all 3; in particular this is a quantitatively coherent signed cycle alternative rather than mere failure of independent marginal gluing. The positive MH branch could be integrated over genuine retained histories with polynomial probability; the escape/cycle branches likewise can be pigeonholed without equating different histories.

For finitely many replicated records, the true arc marginals are polynomially dominated. Relative-present motifs may be imposed on a designated coordinate of independently drawn WHOLE records; the finite-age copy floor pays p^-P, and same-guard cross forbidden edges cost above times the number of tested pairs. Set epsilon smaller by that fixed power beforehand. Other untested chords remain free. Such an enriched cycle is not a canonical common apex.

## 3. Averaged guarded quotient comparison (diffuse deletion law)

Here is a separate exact route to pay common forbidden masks jointly. Histories h with probability tau_h, real deleted B_h (including any guard masks), q_h=mu(B_h), e_i=Pr_h(i∈B_h), q=∫e dmu. For surviving actual V\B_h assume disjoint real modules C_hj, widths≤1/p, contracted to genuine representatives in proper induced Q_h. Complete one original-barycenter actual channel: history weight tau_h(1−q_h) and conditional prior mu_{V\B_h}, one dummy mass q with actual rho_D(i)=m_i e_i/q. (If q=0 omit dummy.) Then exact selector information
    I=sum_h tau_h(1−q_h)log(1/(1−q_h))+q KL(rho_D||mu).
Real quotient row cap≤1/[p(1−q_h)]. Apply original RQ (dummy support full allowed with eta omitted for that share), drop nonnegative reprice gains and use (1−q_h)log(1/(1−q_h))≤q_h:
    (1−q)eta+sum_h tau_h sum_j mu(C_hj) Delta_C_hj
      <=t q+s q KL(rho_D||mu)+xi q log(p y_D(rho_D)).    (AH)
All preimages preserve actual labels; no independent subset averages. If e_i≤Cq pointwise (C≥1), then rho_D≤C mu, KL≤log C and y_D≤C/p, hence RHS≤t q(1+log C). This can be much smaller than per-history tH_bin(q). ILR boosts the left for genuinely pwide modules. Still, small per-history Hall masks or raw guard deletion size do NOT promise diffuse combined deletion or exact modules on each surviving support. The required missing implication is precisely a true jointly diffuse deletion cover for the compulsory escaped/cyclic splitters; AH is not that implication.
