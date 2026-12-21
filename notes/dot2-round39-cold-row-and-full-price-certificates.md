# Round 39 — actual distributed cold-row laws and full price tests

PROVEN conditional on the original full optimizer (Astra35); worker A, worker D independent derivation, root audit. Not an exclusion of all marked failures. Not a new owner.

## 1. Diffuse RP1 row law (DCR)

Let physical proper E have w=mu(E)>0 and assume every true S⊂E has alpha(S)omega(S)<=e^{-g}, g>=0 (e.g. original failed target class, use rank monotonicity). Fix a sign separately; use actual open rows in that sign and singleton rows. Set
    k=p exp(1-g/xi) w^{-lambda} exp(a), lambda=s/xi,
where a>=0 is a freely chosen slack. For every real nonempty S⊂E choose actual feasible prices u/alpha(E),v/omega(E) restricted to S (or normalize on S) with original log uplift >=g. Original RP1 implies a single actual row mixture q on S with
    sum_{i in S} (m_i/w) exp[(1+a+p theta_i+eta/xi-k q_i)/lambda] <=1.
For c∈(0,1/2), the mass in S failing k q_i>=1- c+p theta_i+eta/xi is <=w exp(-(a+c)/lambda). Singleton-row incidence has total old mu integral<=M; stripping it loses <=kM/c in old mass for additive c. On the other physical labels, k q_open_i>=1-2c+p theta_i+eta/xi. If nonzero normalize the remaining actual open-center law, increasing coverage. No row invented.

Cap centers by L mu_E, L>1. Greedily accumulate open-center laws from S=E minus already saturated centers; the saturated set has relative old mass <=1/L. Every step has exceptional relative mass <= L^{-1}+exp(-(a+c)/lambda)+kM/(cw), including the excluded saturated labels. Provided this is <1, choose a nonzero open-row law by the previous argument and add maximum amount until another center saturates or total probability=1. Finitely many steps (at most |E|+1) since each unfinished step saturates a new label. The final physical center probability sigma<=L mu_E satisfies, except relative mass at most
    [L^{-1}+exp(-(a+c)/lambda)+kM/(cw)]/d,
    k sigma(N_sign(i) intersect E)>=(1-d)(1-2c+p theta_i+eta/xi),    (DCR)
for any 0<d<1, by Markov on the total weight of histories in which i was bad. All choices of old price ratio and active theta are the SAME optimizer, singleton strip explicitly paid. Repeating for the other sign and intersecting true good sets doubles only the error. For w>=p^-D fixed and p-wide endpoint laws, choose a=(A+3)lambda log p, L=p^(A+3), c=1/4,d=1/2. Then relative exception O(p^(-A-3)+kM/w), ordinary centers poly-dominated. Conditional real sign neighbors sampled from this center law have cap <=4 k L mu_E on retained labels. In particular high cold-class radius cannot be explained only by a few isolated high-row hubs under full RP1. Backward choose real live subsets for finitely many signed forest steps to keep all endpoint distributions; each conditional cap sets a larger fixed power for the next backwards error. No arbitrary foreign chords.

### Ordinary near-stationary internal flows

One can also derive directly from (2) and full old prices (no RP row-selection requirement). For any actual probability rho<=L0 mu on E and real U⊂E of rho-mass a0>0, the original proper comparison at rho_U and either sign gives
    y_U(rho_U)>= exp(g/xi-1)/(p L0^lambda) a0^lambda.
Indeed actual rank uplift >=g and D(rho_U||mu)<=log(L0/a0). Drop favorable eta and active term. Let d0=exp(g/xi-1)/(p L0^lambda). If L0 M << d0 (delta/4)^(1+lambda), then on every actual U of rho-mass a0>=delta/2 each sign has open row >=d0 a0^lambda under rho_U. Peel only row centers until half the mass is removed; count actual edges once at first deletion. Ordered internal sign-pair mass >=d0 (a0/2)^(2+lambda). In two copies of E make true maxflow with endpoint caps rho and pair cap
    Kcap rho_x rho_y, Kcap=2^(2+lambda) d0^{-1} delta^{-(1+lambda)}.
For a true cut with excess z=rho(A)+rho(B)-1>=delta, intersection A∩B mass>=z, the internal-edge lower bound makes crossing capacity>=z. All other cuts have deficit<=delta. Thus a real sign subtransport mass>=1-delta exists, symmetrize to exact equal submarginals. This can act on SAME actual classified receiver incidence law (rho polynomial dominated), with the exponential discount e^{-g/xi}. It is internal: it does NOT make actual edges between different failed classes or a designated missing wing.

## 2. MH failure produces these cold classes with old g

Round38 MH with common capacity<=epsilon yields actual mask E_i/S_i and source trim C_i=W_i minus mask; normalized trimmed source loss e_i and original true rank-relative cross cut bill d_i; sum(e_i+d_i)<=4epsilon. Delete actual x in failed S_i having
    sum_{y~x} mu_Ci(y)/max(u_x,u_y)>v0
at cost <=d_i/((1-e_i)v0). Let E_i remain. Take actual equalized old stable packet on C_i, income b_i (LR); weighted inclusion b_i mu_Ci. For every real stable I in E_i independently sample packet and delete cheaper endpoints of each cross conflict. Expected charge <=b_i v0 u(I). Thus
    alpha(E_i)<= (1-b_i)/(1-b_i v0);
    g_i=log((1-b_i v0)/(1-b_i)) <= -log alpha(E_i).
Same bound for subsets. DCR and the true reversible internal law therefore apply to the actual return centers after the MH trim, not a renormalized owner. An escape/cycle may be followed by extra true internal signed edges with this ordinary cap. There is no proof these returns meet the other assigned narrow wings.

## 3. Diluted original partition price

Disjoint real wing stocks S_i of masses m_i, remaining W of mass w=1-sum m_i. Partition W into real failed classes E_i of masses e_i and dummy E_0 (m_0=0). Set r_i=e_i/w. If S_i anticomplete to E_i, the exact old proper/full entropy score necessarily obeys for EVERY 0<=z<=1,
    eta + sum_i m_i Delta(S_i,mu_i)
      + sum_i (m_i+z e_i) h(m_i/(m_i+z e_i))
    <= s H((m_i),w)+xi(sum_i m_i)log p+xi w log(1/w)
          + t z w H(r).                                             (DC)
Here h is binary entropy, empty parts omitted, Delta=D-sH. Proof: actual mixture with merged contexts S_i∪E_i selecting old priors with masses m_i,z e_i, leftover (1-z)w on W, dummy z e_0. Old global feasible stable prices have budgets A+B<=1 across literal anticomplete pair; clique prices restrict independently. Logsum gives exactly the binomial toll. Apply proper score to actual S_i (retain its Delta), E_i,W (use y_T<=1/(p mu(T))), and original entropy chain. Selector entropy for E_i is charged on only z fraction of W. No independent reranking. Optimize z=m/(t w H(r)) capped at1, m=sum m_i; e_i>0 where m_i>0. If uncapped then toll less extra selector yields at least
    m[log(1/(t H(r)))-D((m_i/m)||r)-1].
This is genuinely cheaper than full E-partition. It is not automatically >xi m log p at the hard scale.

Robust MH-cut alternative with actual nonzero cross edges: define
    d_i=sum_{y∈S_i,x∈E_i,y~x} mu_Si(y)m_x/max(u_y,u_x).
For any L>=1 add to RHS of DC
    sum_i(m_i+z e_i)[1/(e L)+log(1+L^2 d_i/e_i)]
(e=Euler). At fixed ORIGINAL optimal u,v, optimal local stable weights a^S,a^E give matched packets. Thin true label inclusions to min(mu_C/a^C,L mu_C/u). Log expected old weight >= E_C log(u/a^C)-1/(eL), since E_C(u/a^C)<=1 and log_+(r/L)<=r/(eL). Independent packet pair cheaper-endpoint bill <=L^2 d_i/e_i; surviving stable weight<=1. Weighted logsum recovers the above binomial toll minus explicit losses. Clique price restriction is exact. Treat tiny E_i by dummy if needed. No per-vertex tiny u division of an ordinary error. DC remains an inequality to check, not a forced violating partition.

## 4. Prior-free ILR and exact limitation of Jensen RP1

For ANY actual proper support T and any probability rho there (positive on support), set A=max rho_i. Round38 ILR strengthens to
    Delta(T,rho)>= [1-min(1,A exp(C_H/(s lambda)))] c_H/lambda-s.       (PILR)
Proof: for any true feasible a',b', use levels Z=log(a'b'/rho_i^s). For any actual U in an upper level z, normalizing true restricted prices and using proper score at rho_U yields alpha'(U)omega'(U)>=e^z rho(U)^s y_U(rho_U)^(-xi). Round37 LR descent uses only that hereditary floor, true finite-age omission, and actual relative atom buffer. Apply if log(rho(level)/A)>=C_H/(s lambda), otherwise use trivial bound. Integrate quantiles exactly as ILR, now with total rho mass 1. No inherited optimality or old-prior assumption.

For any true feasible prices a',b', any real rho and scale k, Jensen RP1 cancels the original KKT terms exactly:
    E_rho q >= (1+log k-Delta(T,rho;a',b')/xi)/k.
For fixed numerical Delta the largest scalar lower bound over k is exp(-Delta/xi); q itself depends on k. For genuinely atom-diffuse rho (including all polynomial dominated actual laws), PILR implies even the best scalar demand is <=exp(-c_H/(2s)) eventually. This is a rigorous limitation of naive sum-of-three ordinary arm occupancies vs a Frechet cap of 2. Does NOT imply full RP1 is feasible under no apex. Full Gibbs/minimax on ONE true T gives
    inf_q s log sum_i m_i exp[(eta+ell_i+xi p theta_i-xi k q_i+xi log(k/p))/s]
      = sup_rho [-Delta(T,rho;a',b')+xi(1+log k-k y_T^sign(rho))].
Optimizing k and true feasible prices recovers sup_rho [xi log(1/y_T^sign(rho))-Delta(T,rho)]. Thus the missing strict optimizer contradiction requires an actual prior whose TRUE row radius beats its whole intrinsic Delta, not a small sum of rooted benefits. A diffuse certificate necessarily needs row radius <exp(-c_H/(2s)); 1/p itself may be even smaller in the hard window. No universal violation shown.

## 5. Dot-1 covariance update and synthesis

During this round Dot1 advanced to 6a917706e700d5c861eac3c8f1c7d92db6dc6b4b. Read actual notes/dot1-recurrence-countermodel-and-covariance-price.md: exact matched two ranks and all-scale weak recurrence do not replace full original comparison; three macro donor components are truly anticomplete with exact J=0, but not fixed-H-free, and normalized radius-sensitive floor fails. The valid covariance certificate for any one actual outside stable packet I of expected old rank kappa and every z on S uses h(z)=E min(1,u(I∩N(z))/u_z). For any true S and any prior rho therein, expected h<=e gives full local stable log gain >=D_Ber^-(e||kappa) by the actual feasible price u_z(1-b h(z))/(1-b kappa), 0<=b<1. This follows by deletion of z or all its neighbors, averaging true stable witnesses. It applies immediately to worker F's uniform whole-donor-packet failure (see companion note), since h(z)<=Pr(N(z)∩I nonempty). DCR then improves the ACTUAL distributed centers on the resulting low-rank actual stock when a bound on original ranks is available. If just covariance log gain, use the same test by inserting its feasible prices (pointwise ell) into RP1; do not identify an averaged gain with a pointwise uplift. Cold classes and literal packet certificate are integrated; remaining missing step is forcing enough jointly charged mass or assigning an actual missing positive arm. None of these tests alone closes it.
