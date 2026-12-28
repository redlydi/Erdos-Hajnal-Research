# R310b — actual original rank pays broad signed cuts, while narrow cold cuts force exterior shadows

**PROVEN.** On a true full R35 owner, both literal signs have polynomial raw joint capacity on any two balanced banks whose total original mass pays a precise entropy budget; no weak master law or atom comparability is assumed. The proof uses real independent *local homogeneous packets* only to bound the old rank price by a feasible actual homogeneous set. It is not a gluing proof. A separate exact original-packet invoice shows why an arbitrary narrow cold cut must reach a large physical exterior shadow. Neither theorem removes the exterior entropy obstruction for all fixed narrow banks.

## 1. Hypotheses, signs and capacities

Let V be a finite actual original owner, original positive atom masses m_z summing to one, feasible old stable and clique prices u_z,v_z in (0,1], t_z=u_z v_z>=K m_z^s. Here K=e^-xi p^-xi, actual y=1/p is the maximum of the original sparse open row and singleton masses, t=s+xi (use t only for this coefficient; t_z denotes individual product), full LOG eta>0. Every nonempty proper induced support has LOG<=0 for every feasible prior and feasible old-type rank prices. The original owner has both saturated rank witness laws as in R35; the proof in §2-3 does not need its original prior Euler, only proper comparisons and the original atom-price floor.

Fix disjoint nonempty actual A,B and let a=m(A), b=m(B), w=a+b, alpha=a/w, Z=V\(A union B). Let e(x,y) indicate the **literal required sign** on A x B (all actual legal pairs, not an arbitrary extra mask). For requested EDGE choose the stable rank and denote its old price by c_z=u_z; for requested NONEDGE choose the clique rank and denote its old price by c_z=v_z. Thus two homogeneous sets of this chosen type, one in each bank, fail to join only through actual e-conflicts. This wording works in either graph orientation. The actual original radius always uses the same fixed original sparse orientation; it is not recomputed in a complementary orientation.

Write Q(A,B) = sum_{(x,y) legal} (m_x m_y)^(1-s), assume 0<s<1. Hence raw pair cap on literal allowed arcs is (m_x m_y)^(1-s).

## 2. Original rank price loss from independent local packets

Choose 0<zeta<=1/e_math. Independently optimize ONLY the selected rank prices on each proper bank for its actual conditional original mass. Denote local optimum c_i^* and ratio r_i=c_i/c_i^*. Concave logarithmic price optimization over the actual homogeneous-set polytope, with all weights positive, gives first variation E_{m|A} r<=1 (old restriction feasible) and similarly B. It also gives actual local saturated homogeneous-set laws by finite KKT: inclusion probability of i equals m_i/(a c_i^*) in A, or m_i/(b c_i^*) in B, supported on actual rank-saturating sets. These local prices are used solely for genuine proper-support comparisons; none is silently identified with the original global price.

Bad labels have r_i>1/zeta. Their conditional mass in each bank is e_A,e_B<=zeta by the first variation. At every good label c_i^*>=zeta c_i>=zeta K m_i^s since the other old price is <=1. Draw the two real local packets independently (only as a device to estimate a real rank). Delete bad labels, then resolve each actual e-conflict by deleting one of its endpoints, counting a repeatedly deleted vertex no more than once. The result is a genuine homogeneous set of the selected type in the original graph, so its OLD c-weight is <=1. Its expected old weight before resolving conflicts is
    R_A+R_B,  R_A=E_{m|A}[r 1_good],  R_B=E_{m|B}[r 1_good].
The expected number of actual conflicting pairs of good endpoints is at most
    E0 = Q(A,B)/(a b zeta^2 K^2),
by the product probabilities of the independently drawn local packets and the individual good inclusion bounds m_x^(1-s)/(a zeta K), m_y^(1-s)/(b zeta K). Each deleted weight <=1, hence R_A+R_B<=1+E0. No independence between different conflicts is needed.

Normalize the two-bank prior by w; its two bank masses are alpha and beta=1-alpha. Let alpha_g=alpha(1-e_A), beta_g=beta(1-e_B), e=1-alpha_g-beta_g<=zeta, and h(x)=-x ln x -(1-x)ln(1-x). On good labels, weighted Jensen with ratio r_i/alpha for A or r_i/beta for B gives
    E_{m|A union B}[1_good ln r]
      <= alpha_g ln alpha + beta_g ln beta + (1-e) ln((1+E0)/(1-e))
      <= -(1-zeta) h(alpha)+E0+zeta.
For bad labels in each bank, conditional Jensen and E r<=1 give at most e_A ln(1/e_A) and e_B ln(1/e_B); their weighted mean is <=zeta ln(1/zeta). Consequently the old selected log price minus the weighted local optimal log price is at most
    -(1-zeta) h(alpha)+E0+zeta(1+ln(1/zeta)).                 (310b.1)

This proves a real joint rank bound without claiming the two packet draws satisfy the required sign. In fact their wrong pairs were explicitly deleted to produce a homogeneous set of the OPPOSITE sign.

## 3. Full original partition inequality with exact exterior entropy cost

Use the proper supports A,B and, if nonempty, Z. Optimize both ranks on each at its actual conditional prior. The other rank has old-to-local log difference <=0 because the restricted old prices are feasible. Entropy decomposes as H(m)=H(a,b,z)+sum m(T) H(m|T); the true local radius satisfies y_T<=y/m(T). Averaging their nonpositive proper LOGs therefore yields the original exact upper bound
    eta <= (s+xi) H(a,b,z) + w[-(1-zeta)h(alpha)+E0+zeta(1+ln(1/zeta))].
This uses the original full LOG and feasible actual local witnesses for its proper comparisons, not a local replacement optimizer. As H(a,b,z)=h(w)+w h(alpha), we obtain
    eta + (1-t-zeta) w h(alpha)
       <= t h(w) + w [ E0 + zeta(1+ln(1/zeta)) ].             (310b.2)
The formula includes Z empty by h(1)=0. No bounds on atom ages, no assumed local compatibility, no independent multiple-condition inference.

## 4. Explicit unconditional both-sign AP gate on balanced entropy-broad fixed banks

Assume
    a/w in [1/3,2/3],  t<=0.05,  t ln(1/w)<=0.2.
Use the actual bipartite flow network with unary capacities m_x/a, m_y/b (unit sums), and every literal legal arc capacity (m_x m_y)^(1-s). There is no assumption of a preexisting legal weak W. We claim its maximum value F satisfies
    F > 10^(-7) a b K^2.                                    (310b.3)

Indeed let zeta=.01 and suppose F<=a b K^2 zeta^2/1000 =10^-7 a b K^2. An actual mincut removes unary vertices of total relative bill <=F and leaves a residual actual cut A',B' of arc area Q'<=F. Thus a'>=(1-F)a,b'>=(1-F)b, w'>=(1-F)w, and alpha'=a'/(a'+b') stays in [.32,.68] (F<=10^-7). Its h(alpha')>.6. Apply (310b.2) to these ACTUAL residual banks and their full original exterior V\(A' union B'), not to a newly optimized graph. Its E0<=F/((1-F)^2 a b zeta^2 K^2)<.002. Moreover
    t h(w')/w' <= t ln(1/w') + t <= .2+.05+.05 ln(1/(1-F)) <.251,
and zeta(1+ln(1/zeta))<.057. Dividing by w', the left side in (310b.2) is at least (.94)*.6=.564, since eta>0; the right side is <.251+.002+.057=.310. Contradiction. The resulting legal flow has both EXACT prescribed banks, correct required sign, the normalized original unary ceilings and full pair AP at exponent 1. This covers both signs on the SAME old owner, including the opposite sign where R310 rules out a purely forbidden-graph matching norm.

In particular, when a,b>=p^-C at fixed C, 10^-7 a b K^2 is inverse-polynomial in p. The entropy condition t ln(1/w)<=.2 is independent: for very narrow polynomial banks with t ln p large it need not hold. The theorem does not show both signs have jointly compatible multi-bank records.

## 5. Direct age-free original-packet deletion and exterior shadow certificate

For arbitrary such A,B use the original saturated packet of selected rank c, not local optima. For each x in A let d_x=m({y in B:e(x,y)}), and mirrored for B. Declare bad when d_x>epsilon c_x, 0<epsilon<1. Since c_x>=K m_x^s, the absolute original mass e_del of all bad labels satisfies
    e_del <= (1/epsilon) sum_{x bad} m_x d_x/c_x
          <= 2 Q(A,B)/(epsilon K).                          (310b.4)
Both directions are counted here as explicitly separate incidences, not twice as a purported gain. In the special literal cross matching no area estimate is needed: d_x=m_mate(x), and m_x/c_x<=K^-1 M^(1-s), M=max m, so
    e_del <= K^-1 M^(1-s)/epsilon
since the sum of all matched mate masses over both shores is <=1. This holds regardless of age ratios.

Delete only these actual bad labels. Let A',B' remain, T=A' union B' union Z, and denote normalized residual masses by a',b',z' (original a,b,z before deletion). Assume A',B' nonempty. For any actual selected-type homogeneous I in A', retain I and the original saturated packet on B union Z, erasing from it precisely the physical conflicting neighbors of I. Its expected original weight is >=c(I)+1-a-epsilon c(I)-D_A, where
    D_A = max_{I actual homogeneous of selected type in A'} m( union_{x in I} {z in Z:e(x,z)} ).
Here e(x,z) indicates the literal required sign, also across the exterior (only actual graph signs); every foreign receiver in this union is charged once. This follows from inclusion marginal c_z Pr(z in packet)=m_z and union mass subadditivity for the B conflicts, each good x having d_x<=epsilon c_x. The real homogeneous set rank <=1 gives
    (1-epsilon) Rank_c(A')<=a+D_A
and similarly (1-epsilon) Rank_c(B')<=b+D_B. The other rank is <=1. Let pi be the actual original active row probability from the prior Euler formula of R35. The exact old-score lower estimate from R307 on T is
    LOG(T,m|T;u,v) >= eta+t ln(1-e_del)+xi(e_del-pi(U))/(1-e_del),
    pi(U)<=p e_del,
with U the deleted real labels. This also holds with e_del=0, T=V. Proper comparisons on the residual actual A',B',Z (normalize old weights by their true local ranks and use each conditional prior), applied to the same T, give
    eta+t ln(1-e_del)+xi(e_del-pi(U))/(1-e_del)
     <= t H(a',b',z')+a' ln(a+D_A)+b' ln(b+D_B)
                      -(a'+b') ln(1-epsilon).              (310b.5)
This is the exact original exterior invoice; no assumption that the exterior shadows are disjoint.

If both banks have original polynomial mass a,b>=p^-C, and Q(A,B)=p^-omega(1), choose epsilon=sqrt(2pQ/K) (nonzero; if Q=0 take any superpolynomially small positive epsilon). Then epsilon and p e_del are superpolynomially small. All entropy and log price errors in (310b.5) from replacing a',b',z' by a,b,z are o(w): logs of a+D_A,b+D_B bounded by O(log p) and continuity of finite partition entropy cost O(e_del ln(1/e_del)). Therefore, writing D=D_A+D_B, Jensen gives
    ln(1+D/w) >= (1-t)(ln(1/w)+h(alpha))-t-o(1),
    D >= w^t exp((1-t)h(alpha)-t-o(1))-w.                  (310b.6)
Here z ln(1/z)<=w. Thus if a narrow legal cut is genuinely cold in raw signed capacity, the absence of a joint law requires a collective exterior reach mass from actual old-compatible homogeneous witnesses; for w tending to zero, the required shadow scale is roughly w^t, which is much larger than w. This does NOT convert that shadow into a required direct contact on the same banks.

For the whole two-shore partition V=A union B and literal matching, D_A=D_B=0 and the special deletion bound in (310b.4) applies even without a raw matching norm. Choose epsilon=sqrt(p K^-1 M^(1-s)). On a hard R35 owner this and p e_del are p^-omega(1); two original shores of polynomial masses would give a positive polynomial entropy h(a',b'), whereas (310b.5) with z'=0 and cross entropy a' ln a+b' ln b<=-h(a') contradicts it. This excludes the entire broad paired fixture on a true hard owner **at arbitrary unmatched atom ages**, exactly explaining why the positive fixed-prior fixture in R310 is not yet a full-original counterexample. An exterior is the obstruction left by this argument.

## 6. Status and independent audit

Retained Astra 6.2 MAX lane independently derived and checked the local-packet rank inequality, proper partition comparison and exterior shadow; coordinator derived the explicit all-legal maxflow bound and the age-free original-price deletion improvement, then rechecked both signs, actual mincut residual masses, exact entropy and constants. No newly compiled Lean proof. The first open implication remains: for arbitrary preassigned narrow banks (or AP-weighted laws supported on much tinier banks), force the direct same-bank raw/native width or strict full original-score exit without assuming t ln(1/w) bounded or the absence of adequate physical exterior shadows. This result is complementary to the actual edge-sign matching theorem R301 and the opposite-sign obstruction R310; it does not prove or revive general EH.
