# Round 140 — Near-full native deficit bound and all-face width on the original graph-only owner

**PARTIAL / Narrow-role width OPEN.** R139's fixed-mass (1/8) gate and Dot2 R62's matched-price and receiver-profile tests admit a stronger formulation: bound the entire missing native mass, not merely certify one positive flow. The resulting gate is linear under receiver-prior mixtures, needs no minimum mass for individual mincut residuals, and tolerates arbitrarily ancient tails of small total mass. On the R58 selectable cardinal owner it gives a direct conditional two-bank replacement paying ALL faces, starting with the appropriate two proper faces, whenever one measured average deficit is small. This average is not forced for arbitrary prescribed ancient cofibers.

Synchronized HEADs: Dot1 e639cc7f0a5749aba00d5ee6310662d2d6cdcce3; Dot2 9f047c7f94cbc71a1b38215f3de82954ffd748b9 (new R62); Dot3 fc339c4f0bece98dd16ec32ec8c74b8f31ca3eec (R139); Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read R62 profile-matched-price-and-native-mincut, paid-power-priors-restored-masks-and-hull-quotient, cardinal-expansion-restoration-and-sharp-hull-product, power-replay-visibility-and-orientable-cold-kernels, one-sided-exact-hall-and-cardinal-grades, free-direction-required-edge-and-component-repair, modular-rigidity, multisource merge and power-repair packet witnesses, and R61 power-stationary. R62's foreign displacement/discriminator results do not assert preservation of the specified pair. No new agents, no Lean.

## 1. Owner and exact native loss identity

Use the NEW Dot2 R58 graph-only positive owner, NOT Astra35 or R57's prior-dependent radius. All vertices actual, prior m positive, old stable/clique prices u,v>0 globally feasible, consumed price w either u or v, the required physical sign e opposite to w-compatible packets. Put
    eps=s-c, gamma=(c-xi(1+1/q))/s in (0,1), q=max(2,log n),
    t_eff=s(1-gamma), Ccap=c log(1/gamma)+xi log(p0+1), K=e^(-Ccap).
R58/R139 give m_z>=gamma/n, M=max m_z<=p0^(xi/s)n^(-1+eps/s), old rank of actual U at least K m(U)^eps for EACH price; in particular w_z>=K m_z^eps. For any globally feasible one-price multiplier Lambda, m{Lambda>=L} <= min(e L^(-1/t_eff), exp((Ccap-log L)/eps)), L>=1. All logs natural; numerical e in bounds is Euler's constant, not the sign.

Take ANY disjoint actual prescribed banks X,Y and probabilities sigma,tau supported there. Define native value Gamma(sigma,tau) by actual finite maxflow with row caps sigma, column caps tau, arc cap sigma_x tau_z/max(w_x,w_z) on the required sign. In particular 0<=Gamma<=1. For a real residual target B subset Y, let d=tau(B); when d>0 set tau_B=tau|B/d and k_B(x)=sum_{z in B: xz has sign e} tau_B(z)/max(w_x,w_z). Let Z_B=(1-k_B)_+. Physical mincut, with residual source A and a=sigma(A), is exactly
    F(A,B)=2-a-d+d Sigma_{x in A} sigma_x k_B(x).
Hence
    1-F(A,B)=d Sigma_A sigma_x(1-k_B(x))-(1-a)(1-d)
             <= d E_sigma Z_B.                        (140.1)
If d=0 the loss is nonpositive. This is the KEY refund: a tiny residual B is multiplied by its own original receiver mass, not divided by it. Equivalently exact maximal deficit over B is
    1-Gamma = max_{B subset Y} [d-1+E_sigma(1-d k_B)_+],
with B empty contributing zero. Nothing requires A or B to have positive fixed relative width.

## 2. Two independent original-price bounds for the mean native deficit

Suppose a real compatible-packet law entirely on B has exact old weighted incidences b tau_B, 0<b<1. The actual Hall mask from R139, w'=w(1-b k_B)_+/(1-b) on X (extend using equality arcs only as true closed Hall bookkeeping on all V), is globally feasible. On Z_B>=r>0 its ratio is >=(1-b+b r)/(1-b), log ratio >= b r (since log((1-b+b r)/(1-b))>=b r for 0<=r<=1). R139's true proper-power tail therefore gives
    m{ x in X : b Z_B(x)>=t } <= min(1,e exp(-t/t_eff), exp((Ccap-t)/eps))
for t>0. Define Z_B=0 off X. Let I=D(sigma||m). Tail integration and entropy variational inequality, for any 0<lambda<1, imply
    b E_sigma Z_B <= A_e(sigma)
    A_e(sigma)=min(
       inf_lambda (t_eff/lambda)[ I+log(1+e lambda/(1-lambda)) ],
       Ccap+inf_lambda (eps/lambda)[ I-log(1-lambda) ] ).   (140.2)
Proof first integrate exp(lambda b Z_B/t_eff) under m, expectation <=1+e lambda/(1-lambda). For second use T=(b Z_B-Ccap)_+, tail m(T>t)<=exp(-t/eps) for t>0, and exp moment <=1/(1-lambda). Apply original relative entropy to each actual function, not an independence bound. In particular choose lambda=1/2 for simple finite constants.

NEW age-free matched-price alternative, using R62.J. On every actual nonempty S subset X with sigma(S)>0 define
    P(S)=exp(-eta/s)(|S|/n)^(c/s)(Y_S/Y_G)^(xi/s),
    U(S;sigma)=max_{J actual opposite-price-compatible in S}
                    sum_{x in J} c_opp(x)(sigma_x/m_x)^s,
    Q(S;sigma)=U(S;sigma)(P(S)/sigma(S))^s,
    A_m(sigma)=sup_S sigma(S)(Q(S;sigma)-1).
Actual proper comparison implies Q>=1 by using the locally feasible price c_opp(x)(sigma_x/m_x)^s/U and leaving w unchanged (so A_m>=0). Empty S contributes zero. Here c_opp is the other original price, not scalar c. Choose C={x in X:k_B(x)<1} intersect support sigma. R62.J applied on EXACT C, with actual mask and actual matched price on C, yields
    E_{sigma|C}(b k_B) >= 1-(1-b)Q(C;sigma)
(the positive-part version also holds). Thus
    b E_sigma Z_B <= (1-b) sigma(C)(Q(C;sigma)-1)
                   <= A_m(sigma).                       (140.3)
If sigma(C)=0 this holds trivially. This imports only the proved R62.J, with the original same owner and no assumed shared new optimizer.

Write A(sigma)=min(A_e,A_m). Both bounds hold on EVERY real receiver residual with exact incidence b tau_B. In particular for the rebuilt power-optimal prior of Dot2 R62, sigma*=m(beta/c_opp)^(1/s)/M_X on X, local true slack Delta_X=s log(P(X)/M_X)>=0, R62 gives Q(S;sigma*)<=exp(Delta_X) sigma*(S)^(-s) for all S within X (P(S)<=P(X) follows from the actual radius restriction, c>xi(1+1/q_X)). Consequently
    A_m(sigma*) <= (exp(Delta_X)-1)+exp(Delta_X) s,
using max_{a in [0,1]} (a^(1-s)-a)=s(1-s)^((1-s)/s)<=s. This is for that NEW prior only, never silently substitutes sigma* for a frozen history. It can be small at arbitrary age when the actual measured local slack is small.

## 3. Main theorem: near-full direct native law, no residual-width threshold

**Theorem 140.1.** Suppose b0 tau is the exact weighted incidence of a true compatible-packet law on the actual Y, 0<b0<1. Then
    Gamma(sigma,tau) >= [1-A(sigma)/b0]_+.                (140.4)
Indeed restrict this ONE actual law to any B: its incidence is b0 d tau_B, so (140.1)-(140.3) imply 1-F(A,B)<=A(sigma)/b0 for EVERY mincut. Finite maxflow yields a true sublaw with all original native and unary caps. No exact preservation of both marginals claimed if mass<1.

In particular for tau<=D m, D>=1, use the actual hereditary floor and downward packet hull:
    Gamma(sigma,tau) >= [1-C(sigma) D^eps]_+,
    C(sigma)= A(sigma)/[(1-eps) K].                      (140.5)
For completeness actual H(f)=max_J sum_J w f satisfies H(f)>=t K D^(-eps) tau{f>=t}^eps. Integrate the upper bound min(1,(H/(t K D^(-eps)))^(1/eps)) for tau{f>=t}, finite separation yields actual packet weighted incidence at least (1-eps)K D^(-eps) tau. Thin to equality and apply (140.4). This b0<1 since eps>0,K<=1. Alternatively recompute on tau_B using b_B=(1-eps)K(d/D)^eps; the factor d/b_B<=D^eps/((1-eps)K) gives the same conclusion despite arbitrarily small d. No H-dependent unproved extraction assumed.

Can replace the mass-floor construction by R62 exact cardinal profile: Omega_tau(r)=max{tau(S): S subset Y, R(S)<=r}, empty contributes 0, R(S)=(m(S)/P(S))^s on nonempty S, and L_tau=integral_0^infty Omega_tau(1/t) dt. R62 proves b0 tau attainable for b0<min(1,1/L_tau). Therefore by limits (140.4) holds with loss A(sigma) max(1,L_tau). These are actual finite profile quantities. Reverse the roles freely for the same symmetric pair cap; take the smaller loss of two orientations.

## 4. Exact prior mixture and layer-cake receipt (arbitrary target)

**Theorem 140.2.** For ANY finite decomposition tau=sum_i a_i tau_i (a_i>=0, sum 1), all tau_i supported in original Y, output true maxflows for (sigma,tau_i), scale each by a_i, and add. Result has row<=sigma, column<=tau, and literal full pair cap sigma_x tau_z/max(w_x,w_z) by linearity in tau. Therefore
    1-Gamma(sigma,tau) <= sum_i a_i(1-Gamma(sigma,tau_i)).
If each tau_i<=D_i m, the deficit is at most sum_i a_i min(1,C(sigma) D_i^eps).
The same applies after reversing source and target; no change of physical bank or reference price.

In particular define f_z=tau_z/m_z, S_t={z in Y:f_z>=t}, b(t)=m(S_t) for t>0. Finite layer-cake identity tau=int b(t) (m|S_t/b(t)) dt (zero layers omitted). Split at actual finitely many distinct positive f values, use (140.5):
    1-Gamma(sigma,tau) <=
      integral_0^infty b(t) min(1,C(sigma)b(t)^(-eps)) dt. (140.6)
This is a capped Lorentz-type deficit, not a mean target entropy threshold. Its mass is <=1 automatically. Without truncation it is C(sigma) integral b(t)^(1-eps) dt. One may use the better exact profile bound on individual components.

Example of gain in scope (not an optimizer construction): tau=(1-r)tau_good+r tau_ancient, tau_good<=D0 m, arbitrary ancient part. Loss <=r+(1-r) C(sigma)D0^eps, even with arbitrarily huge target KL. Thus one exceptionally thin target tail no longer contaminates the whole receiver bank. Compare R139's b0 exponentially penalizing the full I_Y before trimming. For simple fixed density caps and small C(sigma), (140.5) gives native mass 1-o(1), strictly more than the R139 fixed 1/8 conclusion. In particular for delta in (0,1) and a chosen R>0, truncate target at actual log(tau/m)>R, losing r<=min(1,(I_Y+1/e)/R). If remaining mass positive, loss <=r+C(sigma)e^(eps R)(1-r)^(1-eps). This avoids the R139 mincut restriction factors 16 and 7/8 and can be optimized in R. No universal finite bound on I_X or I_Y is asserted.

## 5. All-face repair for an actual history on the graph-only owner

Here the task is width, not extraction of a missing sign pattern or cyclic compatibility. Let h=(h_1,...,h_k) be actual distinct physical labels of a fixed already placed history, with original probability p(h). For each history take actual disjoint X_h,Y_h (both disjoint from all guard labels of h), supported on exact required positive/negative cofibers, and probability priors sigma_h,tau_h. They may arise as two proper marginal conditionals of ANY old full record, even when that record's full cap is missing. Assume actual proper caps
    p(h)sigma_h(x)<=L (prod_{i=1}^k m_hi^(1-a)) m_x^(1-a),
    p(h)tau_h(z)<=L (prod_{i=1}^k m_hi^(1-a)) m_z^(1-a),
where 0<=a<1 (e.g. a=d s). No conditional independence of previous record assumed. Drop actual histories with p(h)<zeta prod_i m_hi, 0<zeta<1; total original mass of dropped histories <=zeta by product prior sum<=1 (distinctness only decreases the sum). For k=0 use empty product=1.

For every remaining h let d_h be the smallest of the explicit loss bounds (140.4)-(140.6), truncated to [0,1], including reversal when helpful. Use its actual native maxflow on X_h,Y_h and attach SAME h. This physical measure P' has mass
    mass(P') >= 1-zeta-sum_h p(h)d_h.                  (140.7)
It satisfies both proper original (h,x), (h,z) caps by genuine flow unaries. Exact actual required sign between x,z, exact guard signs by actual bank membership, all distinct roles by disjointness. No pairwise marginal is treated as a joint old record. The FULL bound follows from new native cap:
    P'(h,x,z) <= p(h) sigma_h(x)tau_h(z)/max(w_x,w_z)
              <= L^2/(zeta K) prod_i m_hi^(1-2a)
                    m_x^(1-a-eps/2)m_z^(1-a-eps/2).      (140.8)
Use w>=K m^eps, 1/max(w_x,w_z)<=K^(-1)(m_x m_z)^(-eps/2). Thus lost full projection paid directly, not inferred from proper projections.

Moreover R58 graph-only scale ALLOWS all nonempty faces to be controlled with fixed exponent blowup. Put r0=k+2, d0=max(2a,a+eps/2), theta0=eps/s<1, and assume d0<1. Sum (140.8) over j omitted labels: sum_z m_z^(1-d0)<=n^d0 by concavity, factor n^(d0 j). For ANY retained actual label y, original M bound gives n^(1-theta0)<=p0^(xi/s)/m_y. Thus all omitted-label factor can be paid on ONE retained label:
    n^(d0 j) <= p0^[(xi/s) d0 j/(1-theta0)] m_y^[-d0 j/(1-theta0)].
Consequently EVERY nonempty projection J of this actual law has the simultaneous cap
    P'_J <= [L^2/(zeta K)] p0^[(xi/s)d0(r0-1)/(1-theta0)]
                        prod_{i in J} m_i^(1-d1),
    d1=d0[1+(r0-1)/(1-theta0)].                          (140.9)
Choose fixed number roles and s small enough that d1<1 if a=O(s) and eps<<s. This argument uses the proven ORIGINAL R58 max-atom scale, not a new measure, or comparability of atoms within an arbitrary old normalizer. Note no rank loss under restriction was postulated: apply original w floor, original cap and original price comparisons only. (140.7) pays actual history pruning once; another fixed number of steps requires separately measured actual losses and correct true cofibers, normalizing retained laws costs inverse measured mass. This is not a claim that arbitrary future cofibers satisfy the gate or that unspecified signs are already paid.

## 6. Audit / first OPEN implication

Proof audit: residual d=0, exact mincut deficit identity, normalized tau_B with correct factor d, true mask and Ccap shift, entropy moment constants, actual positive matched opposite price in C and direction of Jensen, true probability law restriction/actual label thinning, linear mixture cap and finite level sets, original denominator pruning and R58 atom floor/upper bound. Finite JS audit: 3,000 random finite bipartite capacity matrices, exact cut enumeration, target layer decomposition and native concavity under target mixtures, zero failures; 9,980 valid scalar parameter tests for cut cancellation and conversion of n power to original atom power, zero failures. These check arithmetic and finite mincut identities only, not existence of a positive hard owner, not Lean or independent agent verification.

**First remaining implication:** under the full original graph-only optimizer and fixed H, prove adequate measured native deficit on actual required cofibers, e.g.
    sum_h p(h) d_h <= 1-zeta-const_H
(or a polynomial positive margin sufficient for the next physical restriction), OR a strict original score improvement when all measured bounds fail. Formula (140.7) is enough to complete this conditional two-role step including all-face width. High simultaneous disclosure, small genuine receiver hull and large local opposite-price slack can still make d_h=1 on every history; no bound here excludes that regime. Dot2 R62's powerful exact physical discriminator/merge receipts may be foreign to the prescribed cofiber. R140 does not identify a foreign record with a direct return. No claim to solve unrestricted Narrow-role width or general EH.
