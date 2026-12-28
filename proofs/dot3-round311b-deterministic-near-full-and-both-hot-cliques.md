# R311b — deterministic near-full atlas cannot be mixed-all-cold; free both-hot cliques

**PROVEN.** On hard original full R35 owners, any fixed near-full partition into tiny ordinary banks (each below half the original radius) with polynomial mass must have at least one actual pair paid for BOTH signs. No assumption on their internal radii is needed. A second theorem obtains a freely selected fixed-size BOTH-hot bank clique by an actual random partition and scrub. This strengthens R311 and R310e, but does not force any chosen pair of arbitrarily narrow banks or a joint all-role record.

Use precisely the original hypotheses and actual graph/price notation of R311. Late assume t=s+xi->0, s/xi->0, M=max m_z=p^-omega(1), K=p^-o(1), and xi>=p^-Cxi for some fixed Cxi. The selected true full original owners of R308d with xi=Theta(sqrt(s)) satisfy the stronger xi=p^-o(1) from ln p>=c s^-1/4 there. No such bound on arbitrary parameter choices is silently assumed.

## 1. Exact power smoothing for the mixed quotient prices

In R311 §2, for each selected rank and bank let e_i<=zeta be the actual bad conditional mass and R_i=E_i(r 1_good). Since e_i<1 and actual old and local prices positive, 0<R_i<=1 (the upper bound is E_i r<=1). For each actual homogeneous set I in the literal quotient J, sum_{i in I} R_i<=1+E0 via the physical packet deletion argument. Instead of additive smoothing, define the actual feasible trial quotient price
    P_i=R_i^(1-e_i)/(k^zeta(1+E0)^(1-zeta)).
Indeed R_i^(1-e_i)<=R_i^(1-zeta), and concavity on the index set I gives
    sum_{i in I} R_i^(1-zeta) <= |I|^zeta (sum_{i in I} R_i)^(1-zeta)
                            <= k^zeta (1+E0)^(1-zeta).
Both vectors for the two ranks are feasible on the SAME actual J; the e_i may differ by rank. Jensen on the good labels and then on the bad labels using E_i r<=1 gives exactly
    E_i ln r <=(1-e_i) ln R_i+h(e_i)
              <= ln P_i + zeta ln k + E0+h(zeta)
for zeta<=1/2. Thus U in R311 (311.1)-(311.2) may be replaced by
    U_pow=zeta ln k+E0+h(zeta).
Every log and power at an arbitrarily small R_i is valid; the normalization is a genuine feasible trial quotient price, not an ordinary price-ratio lower bound. In particular no additive k*zeta expense.

## 2. Arbitrary preassigned near-full tiny-bank atlas: at least one BOTH-hot pair

Fix C>=1, Cxi>=0. Let A_i be any preassigned disjoint bank partition of the actual original V with initial exterior mass e_ext<=p^-A0 for a fixed sufficiently large A0 (zero allowed). Suppose k<=p^C and all initial masses in [p^-C,1/(2p)]. For example take
    L=2C+Cxi+8,
    D=4C+2L+Cxi+2C+20,
    delta=p^-D, zeta=p^-L, tau=p^-(C+3),
    A0>=7C+2Cxi+26.
These constants are loose and fixed, not varying with atom ages. Claim there exists an actual index pair with BOTH literal all-legal signed raw AP flow values >delta, at exact original normalized unary ceilings on these two banks and full arc cap (m_x m_y)^(1-s).

Suppose contrary, every pair has a cold actual sign with F_ij<=delta. Perform common union of actual pairwise mincuts as R311 §1, leaving all bank masses at least p^-C(1-k delta) and every cold area Q_ij<=delta. Define on the residual actual bank vertices
    err(x)=m({foreign-bank labels y having the WRONG literal sign for the quotient preference on their bank pair}).
Then sum_x m_x err(x)=2 times the total old ordinary mass product of those wrong cross pairs <=2 binom(k,2) delta<=k^2 delta, since the raw arc capacity dominates ordinary m_xm_y. Delete actual x with err(x)>tau/p; total new original deletion <=p k^2 delta/tau. All bank masses still >=p^-C/2 late. After this scrub (and only this actual deletion) residual error of every remaining row <=tau/p, because foreign deletions can only decrease wrong-degree mass. Each original pair's residual Q_ij still <=delta. Actual induced representative J exists by the R311 union bound since sum Q_ij/(a_i a_j)<=O(p^(4C-D))<1. The actual representative set is proper since k polynomial and M=p^-omega(1).

Use residual masses now; w is their sum, with 1-w<=e_ext+k delta+p k^2 delta/tau<=p^(-min(A0,D-3C-4)+o(1)). They each remain <=1/(2p). For our actual intended sparse-sign index graph put
    d_i=sum_{j neighbor i in J} a_j, beta=p max_i d_i.
EVERY actual x in residual bank i has true sparse cross degree into the other banks >=d_i-err(x)>=d_i-tau/p. Its whole actual old sparse row <=1/p, so
    beta<=1+tau,
    true sparse internal row mass inside A_i <= (1-p d_i+tau)/p.
Consequently the actual conditional R35 radius on that bank satisfies
    y_i<=max(M/a_i,(1-p d_i+tau)/(p a_i)),
and the actual index radius satisfies
    p w y_J(alpha)<=max(1/2,beta).
These estimates do not require the representative to be a typical internal row; they hold via the explicit physical row scrub.

Use (311.1) with its sharper U_pow and y_Z<=y/z, retaining exact index radius:
    eta/w <= t h(w)/w +2U_pow +xi[ ln(p w y_J(alpha)) + sum alpha_i ln y_i ].   (311b.1)
If beta<=1-tau then ln(p w y_J)<=ln(1-tau)<=-tau (tau<1/2) and all y_i<=1, so the bracket<=-tau.
Otherwise choose an actual bank attaining beta; its internal sparse row fraction is <=2tau/(p a_i)<=4tau p^(C-1)=4 p^-4. The atom term M/a_i is superpoly small, hence y_i<=p^-3 late and alpha_i>=p^-C/2. Every other y_j<=1. Thus
    sum alpha_i ln y_i <= -(3/2)p^-C ln p,
    ln(p w y_J)<=ln(1+tau)<=tau,
so the bracket is again <=-tau late.

The exact proper-score errors cannot hide this strict gain: E0<=O(p^(4C+2L-D) K^-2)=p^(-2C-Cxi-20+o(1)); U_pow<=p^(-L+o(1))=o(xi tau). Also t h(w)/w=o(xi tau), since t/xi=1+s/xi stays bounded and the old mass of the exterior and deletions is much smaller than tau divided by ln p. Therefore (311b.1) gives eta/w<0, contradiction. The original owner, both ranks, actual signs and radius all remain the same. This proves the claimed both-hot pair for ANY such preassigned near-full partition; no local-radius gap premise.

The theorem identifies only some pair in the given atlas, NOT any designated pair A_i,A_j. A stock whose exterior is sizable (rather than p^-A0 tiny) cannot use this radius saturation argument to erase its exterior entropy cost automatically.

## 3. Freely selected polynomial atlas with arbitrary fixed h BOTH-hot clique

Fix an integer h>=2 and let epsilon=1/(10h). Let k=ceil(p^(1+epsilon)). Assign each actual vertex independently and uniformly to one of these k banks. Individual bank mass has mean 1/k and variance<=M/k. Chebyshev and union bound give simultaneously masses in [.9/k,1.1/k] with probability >=1-100 M k^2=1-o(1). For a fixed actual x conditional on its own index, sparse-row mass to its own bank has mean<=1/(kp), variance<=M/(kp); the probability it exceeds 2/(kp) is <=M k p. Expected TOTAL original mass of such bad assigned labels is <=M k p=p^-omega(1). Hence there is ONE assignment with those bank mass bounds and bad total mass p^-omega(1) (Markov at its square-root scale). Scrub only those bad labels. All actual banks retain at least .89/k late and at most 1.1/k; their normalized original R35 radii satisfy y_i<=3/p, since every retained actual original sparse row numerator <=2/(kp) and largest atom M/.89*k is superpoly tiny. No union bound over the astronomically large vertex count is needed. These are freely selected real banks in the same full owner with an old negligible exterior.

Use C=2 (all original bank masses >=p^-2 late, k<=p^2), L,D large as in §2 and flow threshold delta=p^-D. Define J_both on these actual banks, joining a pair IFF BOTH literal signs' own network flows exceed delta. Suppose J_both possesses an independent set of ell>=p^(2epsilon) banks. On this actual subfamily each pair has some cold sign, choose it and use common union of genuine mincuts. Then every residual bank loses o(1) relative mass, a_max<=1/(2p), w>=c p^(-1+epsilon), and y_i<=4/p still (actual restrictions can inflate normalized radii by at most 1/(1-o(1))). The actual literal quotient exists and p w y_J<=1+o(1) by the R311 conditional averaged true sparse row bound p D0<=O(p^(1+2C-D))=o(1). Equation (311.1), with y_Z<=y/z and U_pow=o(xi), gives
    eta/w <= t h(w)/w +2U_pow+xi ln(p w y_J)+xi sum alpha_i ln y_i
           <= t[(1-epsilon) ln p+O(1)] -xi ln p +o(xi ln p)
           < -(epsilon/2) xi ln p
late because t/xi->1. Contradiction. Thus alpha(J_both)<p^(2epsilon). If J_both had no clique of size h, the elementary graph Ramsey recursion R(h,L)<=binom(h+L-2,h-1) would yield an independent set of size c_h k^(1/(h-1))>>p^(2epsilon) for fixed h. Hence there are h distinct actual freely constructed banks, each of polynomial original mass, on which EVERY pair has both actual sign flows of polynomial mass, with true original unaries and full pair AP caps.

This is not a joint law across the h banks; the two signs are paid separately, and even same-sign pairs need not glue (R301 already gives an actual exact marginal/forest counterexample). It improves the input supply for independent pair tests only. It also may not replace an arbitrary narrow fixed role bank by a freely selected one.

## Audit and scope

The retained Astra 6.2 MAX lane independently proposed and audited the deterministic row-saturation argument, the free random bank selection, literal quotient and fixed-h both-hot clique conclusion, and the exact power smoothing without tiny denominators. Coordinator checked the explicit exponents for xi>=p^-Cxi, row scrub deletion mass, original y_i from actual maximal rows in the same sparse orientation and the strict inequalities. No Lean compilation claimed. The first open implication remains prescribed-bank width or strict original score gain for a specified genuinely cold pair in the ultra-narrow regime with exterior. General affirmative EH remains independently kernel-refuted.
