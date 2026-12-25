# Round 178 — Exact fixed-prior Nash slack recursion; native coldness pays real local score entropy

**PROVEN:** a direct conditional native gate using the actual local fixed-prior score slack, and a cumulative original-score inequality on any supplied real cold-cut hierarchy. It removes the separate inherited local maximum-rank normalization and clipping error in the earlier R67 relative gap. The cost of merging actual compatible packets across a cold cut is at most O(b log(1/b)) in the two-sign log-incidence objective, where R177 bounds b by the square root of the actual old native capacity. Narrow-role width OPEN: original full comparisons have not yet been shown to force small slack or a continuing cold hierarchy on arbitrary specified cofiber histories.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 c2cda9483e206c3ae76707d344221423a6569a14; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Read actual Dot2 R67 sharp relative two-bank gap and R64 logcard comparison; use R173 Nash packets and R177 independent packet maxflow. No new agents, Codex or Lean.

## 1. True fixed-prior local optimum in original incidence coordinates

On any nonempty actual T with a probability pi positive on its support, restrict to that actual support. For w=u or v (original unit-feasible prices) let
    N_w(T,pi)=max_{a in real weighted packet hull} E_pi log(a_z/pi_z),
    N=N_u+N_v.
As in R173 the maximum occurs at positive incidence a, and with d_z=a_z/pi_z the actual t_z=w_z/d_z is unit feasible, and its actual Nash packet law has expected t-incidence exactly pi. Every packet of positive probability is t-saturated. This also proves t is the fixed-prior log-optimal FEASIBLE price vector on that actual stock: for any genuine feasible price t'>0,
    E_pi log(t'/t)<=E_pi(t'/t-1)
       =E_actual_packet sum_{z in J} t'_z -1<=0.
Consequently
    N_w(T,pi) = E_pi log w_z - max_{t' feasible on T} E_pi log t'_z. (178.1)
This identity only describes true allowed price tests on T. It does not assert local t' to inherit global optimization, stationarity in pi, or old rank on another carrier. N_w<=0 also follows directly by Jensen and original unit feasibility.

## 2. A sharp cold-cut composition in the original Nash incidence objective

Fix disjoint actual X,Y with unaries sigma,tau, actual required sign e, corresponding conflict old price w (u for e=1, v for e=0), and actual parent probability pi=lambda sigma+(1-lambda)tau on W=X union Y, 0<lambda<1. Use genuine single-sign local Nash packet laws on the two banks of Theorem 177.1. Sample those auxiliary actual packets independently, and let b be the expected true required-sign maxflow between them with their literal saturated t-endpoint capacities. R177.1 gives on EXACTLY these same banks and unaries the native old cap bound Gamma>=b^2/(b+2)>=b^2/3. No hypothesis about any supplied weak law's joint distribution is used.

Theorem 178.1. For 0<=b<=1/2,
    N(W,pi) >= lambda N(X,sigma)+(1-lambda)N(Y,tau)
                   + h(lambda) - Psi(b),           (178.2)
where h is binary entropy in natural logs, Psi(0)=0, and Psi(b)=b log(1/b)+3b for b>0. If b>1/2, the trivial mixture gives the same statement with error h(lambda). In particular for old native Gamma<=1/12 we may use the explicit error Psi(sqrt(3 Gamma)); Psi is increasing on [0,1/2].

Proof. For every actual packet pair choose a minimum true weighted vertex cover of the e-conflict graph using the t-capacities. Its t-weight equals that pair's maxflow by finite bipartite flow-cover duality. Remove those actual endpoints, paying each deleted vertex once; the remaining union is a genuinely w-compatible packet on W. Write the expected deleted t-incidence at z in X as sigma_z eps_z, and at z in Y as tau_z eps_z, 0<=eps_z<=1. Thus
    B_X=E_sigma eps, B_Y=E_tau eps, B_X+B_Y=b.
This follows from actual t-incidence=sigma or tau, not from an independence assumption about deleted events. The weighted OLD incidence of the merged repaired packet at z equals a_X(z)(1-eps_z), or a_Y(z)(1-eps_z), since w_z=d_z t_z. If b=0 this already proves the w gain h(lambda). Otherwise mix this real repaired packet law with probability 1-theta and the child-packet mixture (pick X with lambda, Y with 1-lambda) with probability theta, for 0<theta<1. For a child i with probability p_i=lambda or 1-lambda, its true new weighted incidence equals a_i(z)[(1-theta)(1-eps_z)+theta p_i]. It is positive even on a formerly fully deleted row, and is a feasible original packet hull vector on W. Its log-density gain above the child objective is
    h(lambda)+sum_i p_i E_pi_i log[(1-theta)(1-eps_z)+theta p_i].
By concavity of log, the inner log is at least the chord between eps=0 and eps=1, so that total log LOSS below h is at most
    -log(1-theta) + sum_i p_i B_i log(1/(theta p_i)).
Indeed log(1-theta+theta p_i)>=log(1-theta), and replacing its nonnegative coefficient by one only weakens the lower bound. Since sum B_i=b, p_i<=1 and p_i log(1/p_i)<=1/e, this cost is <=-log(1-theta)+b log(1/theta)+b/e. Choose theta=b<=1/2; cost <=b log(1/b)+3b. For the other old sign simply mix the two genuine child Nash packet laws in proportions lambda,1-lambda, without attempting to combine their packets. Their density relative to the parent is exactly their child density, proving the weighted average lower bound for N_bar with no entropy gain and no loss. Add the two inequalities and use the true maximum N >= the constructed feasible incidence objectives. QED.

The reserve mixture is a REAL homogeneous packet choice on the SAME original vertices. In particular it fixes rows where a minimum cover removed every occurrence, rather than silently taking log zero or assuming a small pointwise relative error. No bound on old rank maxima of either bank or on relative atom size. Unlike R67, the gain is expressed directly in the actual optimized fixed-prior log objective (178.1), at the given original mass split without a bounded local price/ref clipping surcharge.

## 3. Exact original-score slack and an explicit same-cut G(C) criterion

Now use the ACTUAL R64 logcard original owner, with S,c,E=S-c, f(k), xi, eta, old m, reference lambda_old, original old Gibbs identity, original allowed proper and full comparisons. To avoid a notation collision write p_i for the split prior masses in this section. On actual T, with actual positive prior pi and genuinely allowed reference nu there, define the fixed-prior score
    V(T,pi,nu)= S H(pi) + max_feasible E_pi log(t'_u t'_v)
                + c E_pi log nu - xi log Y(T,nu) - E log f(|T|),
    Z(T,pi,nu)=eta - V(T,pi,nu).
Feasible means two actual independent unit-rank price constraints on this true induced graph, not abstract rank inheritance. Exact original comparisons imply Z>=0 for all actual T (and Z>=eta on proper T), Z(V,m,lambda_old)=0. The score allows both old orientations according to its original radius definition; no transfer to a different owner. By (178.1), V equals the score evaluated at ORIGINAL u,v on T minus N(T,pi). Thus differences of this local slack can be compared using the same Nash composition.

For a real split W=X disjoint-union Y, pi as in section 2, reference nu on W with actual child masses ell_i=nu(child)>0, and child conditional priors pi_i and references nu_i, set
    J(W;X,Y)=(1-E)h(p_X)
               + c D((p_X,p_Y)||(ell_X,ell_Y))
               + E[log f(|W|)-sum_i p_i log f(|T_i|)]
               + xi[log Y(W,nu)-sum_i p_i log Y(T_i,nu_i)].
Here all cardinalities and radii are actual. Direct expansion of H(pi), log nu and original Gibbs score, using (178.2), gives
    Z(W,pi,nu) >= sum_i p_i Z(T_i,pi_i,nu_i)
                                  + J(W;X,Y) - Psi(b). (178.3)
For clarity the old u,v expected log terms cancel by the actual mass mixture. The entropy terms give -S h(p_X), reference terms give -c sum p_i log ell_i=c h(p_X)+c D(p||ell), and Nash composition gives +h(p_X); together these equal (1-E)h+cD. The exact cardinal and radius terms have the displayed signs. This calculation uses no approximate geometric prior transfer.

Let the MEASURED local slack margin
    g=J(W;X,Y) - [Z(W,pi,nu)-sum_i p_i Z(T_i,pi_i,nu_i)].
If 0<g<=1 then the actual OLD native capacity on the exact same prescribed cut satisfies the explicit bound
    Gamma >= g^2 / (192 log^2(8/g)).               (178.4)
Indeed if b>1/2, (177.1) is stronger. Otherwise (178.3) implies Psi(b)>=g. Put t=g/[8 log(8/g)]; since log(8/g)>=log 8, t<=1/2 and Psi(t)=g (log(8/g)+log log(8/g)+3)/(8 log(8/g))<g. The increasing Psi then gives b>=t; (177.1) gives (178.4). One may replace g by min(g,1) if the measured positive margin is larger. Thus a polynomial positive local slack margin depending only on p and the weak-law density parameter D is sufficient for the required G(C') gate, with no age loss. This is a true conditional gate: full original comparison only supplies nonnegativity and the proper-support threshold on Z, NOT a universal UPPER bound on Z(W) at arbitrary narrow cofibers.

## 4. Cumulative payment on a genuine cold hierarchy

Suppose an actual disjoint binary splitting tree of an original real root stock T0 is supplied; at each node use the conditional probabilities of the SAME root prior pi0,nu0, and an actual chosen required sign (may vary by node). Let mass t_A=pi0(A) for node or leaf A; let leaf distribution t=(t_L) and reference masses l_L=nu0(L). Use the actual b_A of section 2 for that node's prescribed split and Psi_A as in (178.2). Multiply (178.3) by t_A and add over nonterminal actual nodes. Telescoping exactly gives
    Z(T0,pi0,nu0) + sum_A t_A Psi_A
       >= sum_L t_L Z(L,pi_L,nu_L)
            +(1-E)H(t)+c D(t||l)
            + E[log f(|T0|)-sum_L t_L log f(|L|)]
            + xi[log Y(T0,nu0)-sum_L t_L log Y(L,nu_L)]. (178.5)
This uses conditional entropy and KL chain identities for the actual partition, not independent path probabilities or inherited local old rank on a changed measure. Every cold-node bill is controlled by its own true same-cut Gamma_A through R177. This differs from R169/R170 product-rank recursions because the gap is now a log-optimal price slack and the explicit node bill requires only actual native coldness (no nearly additive old rank upper estimate, no measured local maximum-rank surplus). It gives a strict contradiction if an actual sufficiently rich cold hierarchy with cheap sum and limited terminal radius cost is supplied, even when individual stocks are very ancient. At full root T0=V, original pi0=m,nu0=lambda_old, the root slack is exactly zero. For proper roots the actual root slack must be paid. Crucially a split may destroy the available crossing weak-law histories: (178.5) does not assert the tree exists or that the original obligation survives on either child.

## 5. Sharpness fixture and audit

Use the exact R177 P5-free component A of k actual disjoint matched pairs of k-cliques, with X,Y the banks, m_A uniform, u=c/(2k), v=1/k. The local fixed-prior optimal stable prices on either bank are 1/k and on A are 1/(2k), as witnessed by the actual uniform saturated laws on single choices per clique or the two distinct matched labels per component. The respective clique price optima are all 1/k. Thus N(X)=N(Y)=log(c/2) and N(A)=log c for balanced priors, giving the full log 2 increment EXACTLY. R177 gives b=1/k and old native Gamma=2/(ck). This shows that a genuine local price improvement from a cold cut does not by itself imply an original global score violation; a proper stock can have large slack. This fixed-price-optimum model fails the full singleton original power comparison as in R177, and is not an EH counterexample.

Analytic audit: (178.1) uses feasible true local selectors and their actual saturated law, not a local hard optimizer. Conflict cover duality on actual selected packet pairs is exact; same old w=t d used in incidence deletion; eps and reserve mixture calculated row by row, and the log chord bound is in the correct direction. Opposite-sign mixture needs no cross compatibility. R177 quadratic conversion explicitly uses old arc caps. In (178.3) only actual priors/reference restrictions are used; logcard and radius terms are telescoped, not dropped. In (178.5) tree weights are conditional masses of one root prior. No new agents, Lean or full-optimizer existence experiment.

First OPEN implication: show that the full original comparison and fixed H force positive polynomial slack margin g on arbitrary required fixed cofibers, or supply a paid continuing physical cold hierarchy satisfying (178.5), or otherwise force the actual native packet receipt of R177. All these estimates retain the specified original cut but none alone proves its requisite width in the arbitrary tiny-mass regime. Narrow-role width OPEN; general EH OPEN.
