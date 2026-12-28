# R310c — exact entropy-gap signed width and the original debt test for arbitrary AP priors

**PROVEN.** Strengthens R310b's balanced-bank theorem to its full natural entropy-gap range, including very unbalanced whole-carrier cuts. Also isolates the exact original debt for arbitrary nonuniform AP priors on narrow fixed banks. The latter requires a measured debt bound and is not an unconditional closure of the narrow regime.

Use precisely the actual original R35 hypotheses and notation of R310b, including K=e^-xi p^-xi, t=s+xi, constant positive full score eta and ALL proper comparisons. The requested sign may be either actual edge or actual nonedge; original sparse orientation and weights are not switched.

## 1. Sharp interface in terms of the positive entropy gap (all legal signs)

For arbitrary nonempty disjoint A,B, original masses a,b, w=a+b, alpha=a/w, binary natural entropy h, define
    g=(1-t)h(alpha)-t h(w)/w.
If g>0, the actual all-legal signed network with normalized original unaries m_x/a,m_y/b and arcs (m_x m_y)^(1-s) has maxflow
    F > 10^(-9) a b K^2 g^5.                               (310c.1)
No preexisting legal joint W, bounded atom ages, fixed forbidden graph structure or extra masks are assumed. In particular w=1 gives g=(1-t)h(a)>0 for every nontrivial split when t<1; if both original masses are inverse-polynomial in p and t bounded away from 1, (310c.1) is polynomial even with arbitrary imbalance.

Proof: g>0 implies t<1 and 0<g<=ln2. Suppose F=delta<=10^-9 a b K^2 g^5. A genuine mincut leaves residual A',B' with a'>=(1-delta)a, b'>=(1-delta)b and legal arc sum Q'<=delta. Write w'=(1-d)w, 0<=d<=delta, alpha'=a'/(a'+b'), so |alpha'-alpha|<=2delta. For binary entropy, |h(alpha')-h(alpha)|<=h(2delta)<=2 sqrt(2delta). Write f(w)=h(w)/w. By thinning the Bernoulli event of mass w by relative d, h(w')<=h(w)+w h(d) (joint entropy bounds the entropy of its thinned indicator). Thus
    f(w') <= (f(w)+h(d))/(1-d),
    t (f(w')-f(w)) <= [delta ln2+2 sqrt(delta)]/(1-delta),
using t f(w)<(1-t)h(alpha)<=ln2 and t<1. Hence the residual gap g'=(1-t)h(alpha')-t f(w') exceeds g-6 sqrt(delta)>g/2, since delta<=2.5e-10 g^5 and 0<g<1. No bound on ln(1/w) separately is used here.

Take zeta=g^2/1024, which is positive and less than 1/e_math. In the actual residual rank inequality (310b.2), the error E0=Q'/(a'b' zeta^2 K^2) is bounded by
    E0 <= 10^-9 * 1024^2 * g/(1-delta)^2 <.002 g.
The remaining error terms after moving zeta h(alpha') to the right satisfy
    zeta[h(alpha')+1+ln(1/zeta)]
      <= 2 zeta+(2/e_math) sqrt(zeta) < g/16.
We used x ln(1/x)<= (2/e_math) sqrt(x), verified by maximizing sqrt(x) ln(1/x). Inequality (310b.2) therefore implies g' + eta/w' < .002g+g/16 <g/2, contradiction. All gates and original comparisons concern actual residual subsets of the original graph. This establishes (310c.1), sharpening (310b.3). The derived valid law has its two original marginal ceilings and raw full face cap; it need not preserve an arbitrary supplied W.

## 2. Arbitrary historical AP distributions on the same banks

Let sigma,tau be any actual probabilities on disjoint banks A,B (support on the designated roles, not necessarily comparable to original conditional m). Suppose sigma_x<=D m_x^(1-B0 s) and tau_y<=D m_y^(1-B0 s) for fixed exponent B0>=0 and D>=1. Use network unaries precisely sigma,tau and full legal arcs cap (m_x m_y)^(1-(B0+1)s), late with (B0+1)s<1. Assume its value delta<=1/2. A real mincut leaves physical residual banks A',B' with sigma(A'),tau(B')>=1-delta; the residual legal arc sum Q'<=delta. Put sigma',tau' the separately normalized restrictions, rho=(sigma'+tau')/2 on T=A' union B'. Thus rho is an actual prior on the same original graph, supported on both retained banks.

Run the exact local rank packet argument of R310b §2, now optimizing the corresponding local rank with respect to sigma' or tau'. Good local price c_i^*>=zeta c_i>=zeta K m_i^s as before; good inclusion probabilities are at most D m_i^(1-(B0+1)s)/(zeta K(1-delta)). The exact same union deletion produces a genuine homogeneous set of the opposite sign in the original graph and hence R_A+R_B<=1+E0 with
    E0<= D^2 delta/(zeta^2 K^2(1-delta)^2).
Jensen with mixture weights 1/2,1/2 gives old-to-local chosen-log-rank difference <=-(1-zeta)ln2+E0+zeta(1+ln(1/zeta)). The other rank has nonpositive old-to-local log difference. Use the two actual proper scores (sigma',tau' on their two respective supports) and the true radii y_A'(sigma'),y_B'(tau')<=2 y_T(rho). Entropy and radius terms therefore imply
    LOG(T,rho;old u,v) <= -(1-t-zeta)ln2+E0+zeta(1+ln(1/zeta)).

By exact original Euler with the original active-row mixture theta, on ANY actual trial rho (including this measured one),
    LOG(T,rho;old u,v)
      = eta - s D_KL(rho||m) + xi(p E_rho theta-1) -xi ln(p y_T(rho)).
All signs and prices in this formula are original. Define the original score debt
    Debt(rho) = s D_KL(rho||m)+xi[1-p E_rho theta+ln(p y_T(rho))].
Combining proves the necessary same-cut cold-flow certificate
    Debt(rho) >= eta+(1-t)ln2
                 - E0 - zeta[ln2+1+ln(1/zeta)].             (310c.2)
The actual residual historical banks and the precise prior are exhibited by the mincut. No unmeasured reference or radius change is omitted.

For example, suppose a measured uniform bound Debt((sigma|A'+tau|B')/2 normalized separately) <=(1-t)ln2-g0 is available for EVERY pair of actual unary restrictions retaining at least 1-d0 of each unary, with d0>0 and 0<g0<=ln2. Then the full legal maxflow has
    F > min(d0, 10^-9 K^2 g0^5 / D^2)
(with d0 replaced by min(d0,1/2) if necessary). Indeed take zeta=g0^2/1024 and suppose F does not exceed this threshold; the preceding mincut yields E0<.005 g0 and the other error <g0/16, contradicting (310c.2) and eta>0. If d0 and g0 are inverse-polynomial in p and D polynomial, the true law has polynomial mass and preserves the exact original unary ceilings and required sign. This is a sufficient quantified low-debt interface, not a derivation of the hypothesis.

## 3. What remains

For ordinary original conditional marginals the partition comparison of R310b gives the entirely unconditional gap test (310c.1). For arbitrary historical AP priors the entropy and radius may offset each other at very ancient scales; one cannot bound Debt of all retained priors from merely a small amount of discarded mass or a pointwise proper AP projection estimate. Thus (310c.2) is a measured quantitative obligation on the SAME original fixed banks. The missing full narrow-role implication is to force this debt below the positive budget, or a new strict original-score gain, also in the case g<=0 of the ordinary test. The opposite-sign matching fixture R310 shows why a general forbidden-graph-only matching moment cannot do it; it does not satisfy all original comparisons.

Independent retained Astra 6.2 MAX lane audited and proposed both refinements; coordinator independently verified the binary thinning inequality, entropy continuity, explicit residual constants, proper conditional comparison and exact original Euler formula. No Lean compilation claimed.
