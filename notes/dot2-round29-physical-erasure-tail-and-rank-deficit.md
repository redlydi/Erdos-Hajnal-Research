# Round 29 — polynomial-tail positive redundancy and exact three-wing constraints

**PROVEN.** A stronger quantitative version of ordinary physical erasure follows directly from actual rank-weighted projection flow AF1, without public-probe entropy transfer. It is special to strict overlap (with repeated guards) here; the general fixed independent-miss profile analogue follows with a fixed-power cutoff from the Dot-3 tight-shadow theorem. General closure is OPEN.

## 1. Polynomial tail for actual ordinary common-neighborhood ratios

Use the hypotheses of AF1 and fixed K_A,K_B repeated markers. Let w=mu(D), A-side tuple u and B-side tuple v. Denote the actual individual common-stock masses by
    A(u)=mu(D cap intersection_{a in u} N(a)),
    B(v)=mu(D cap intersection_{b in v} N(b)),
    W(u,v)=mu(D cap all N(a),N(b)).
The genuine common-row law P on (u,v) is obtained from the SAME donor X~mu_D and conditionally independent true guard samples. Its density relative to Q=pi_A^K_A × pi_B^K_B is bounded above by W/(w d_A^K_A d_B^K_B) and below by this divided by 2^(K_A+K_B).

For ANY 0<delta<1, let Bad be the set of actual tuples with W>0 and W/A(u)<=delta AND W/B(v)<=delta. Then

    P(Bad) <= C^K (K+1) K0^(-1) delta^(1-s)
       [ (w d_A^K_A)^(-s) + (w d_B^K_B)^(-s) ],                     (PT1)
where K=K_A+K_B, K0=e^(-xi)p^(-xi), C absolute. In particular for fixed K, p-wide D and dyadic rates, the failure probability is <=p^o(1) delta^(1-s). If delta=p^-eta for any fixed eta>0, the failure is polynomially small p^(-eta+o(1)), materially stronger than the qualitative Markov bound from S4. The "erased side" may depend on the pair, but one full actual side common stock loses at most delta inverse factor except with the stated probability.

Proof. Apply actual rank-weighted projection Hall AF1 to Bad alone, supply b(u,v)Q(u,v), where b=alpha_u(C(u,v))>=K0 W^s. Split each supply to its retained A or retained B face, with pointwise capacity for the A face <=C^K(K+1)d_B^K_B Q_A(u), and dual for B. On Bad, W/b<=K0^-1 W^(1-s)<=K0^-1 delta^(1-s) A(u)^(1-s) if the flow is assigned to A. Therefore
    ∫_Bad W dQ <= K0^-1 delta^(1-s) C^K(K+1)
                  [d_B^K_B E_{Q_A} A^(1-s) + d_A^K_A E_{Q_B} B^(1-s)].
By Jensen and the actual dyadic hit law integrated over D, E_{Q_A} A^(1-s) <= (E A)^(1-s) <= (w (2d_A)^K_A)^(1-s), and similarly B. Divide by the genuine positive sampling denominator w d_A^K_A d_B^K_B, absorbing powers of 2. This gives PT1. NO assumption about independent unconditional positive markers, and no Markov/entropy continuity loss. Microscopic positive overlaps also counted because AF1 had no width cutoff.

More specifically choose the AF1 weighted assignment on ALL actual positive tuples. Lift its split fractions b_face/b to the true size-biased tuple law P as a stochastic flag (b_face=allocated rank supply divided by Q, with zero unused allocations ignored). In the component retaining A, condition on fixed actual u. Its mass of tuples with W/A(u)<=delta divided by the TRUE unflagged P_A(u) is <=C^K(K+1) K0^-1 delta^(1-s) A(u)^(-s). Indeed use the same pointwise capacity and P_A(u)/Q_A(u)>=A(u)/(w (2d_A)^K_A). The dual holds for retaining B. Thus the directional error estimate is uniform marker-by-marker on ordinary p-wide stocks, not an expectation that mixes directions. Conditional probability after conditioning FURTHER on the flag must also divide by its actual success probability.

For arbitrary fixed independent missed-profile with r guards use Dot-3's actual projection flow on R_tau (width>=tau) rather than AF1: for the above Bad with W>=tau, use supply Q (not bQ), capacity O(d_j Q_-j/b_tau), W≤delta W_-j. It follows P(Bad)≤O_H(delta/b_tau) plus P(W<tau)≤tau/(w prod d_j). Choose fixed inverse-power tau sufficiently small for any prescribed fixed eta. Thus ordinary single-guard S4 likewise has polynomial failure p^(-eta+o(1)), not just 1-o(1), under same finite hypotheses. It is a positive overlap result, not a simultaneous exclusive contact.

## 2. Decoder tradeoff (actual quantitative boundary)

For one A marker a in a directional class where B can be erased, define L_a=mu(D cap N(a))/u_a. Suppose conditional directional failure below delta costs small enough relative to 1/L_a, and orientation mass near one on the relevant actual row stock. For most actual x in N(a), posterior B|a sampled from common-row law has actual hit probability at least c delta (the factor is the true overlap ratio times the conditional true B|x hit weight). Draw ell=O(delta^-1 log(C L_a)) actual posterior references; expected leftover degree_D(a) is then O(u_a) plus the measured failure leakage. Markov gives an actual list with residual <=epsilon u_a when failures are <=c/L_a. Use a single polynomial public raw B-list with rejection samples (posterior B|a density <=C/d_B relative to raw law) to realize references for many a by Fubini, whenever ell polynomially bounded. Then the old rank coupon CF4 closes if ell=o(1/s).

PT1 improves failure from unknown o(1) to an explicit power of delta; it does NOT make ell small for general L_a or force enough mass in one orientation conditional on a. Choosing delta small enough for a large L_a increases ell. This is the quantitative obstacle, not a hidden need to pigeonhole the same list. In particular a highly aligned system with atom-scale private tails can still defeat the relative residual condition at all cheap list lengths.

## 3. Exact three-wing rank bound and legitimate scope

Fix actual guard pair and three disjoint actual wings W_i, all outside eligible apex source X (X misses both guards). Suppose no eligible apex touches all three. Partition X into true classes X_i, each anticomplete to its assigned wing. Put w_i=mu(X_i), b_i=alpha_u(W_i), rho=1-mu(X). For every nonempty X_i real stable addition gives alpha_u(X_i)+b_i<=1. Original inherited floors therefore imply

    b_i <= 1-e^-xi w_i^s max(w_i,y)^xi.

In particular at least one class has w_i>=mu(X)/3. If X nearfull, then some wing has rank O(t), t=s+xi (use sharper w_i>=constant floor). This can be strengthened via exact original entropy stationarity: write active prior pi_i=mu_i theta_i/y, 0<=pi(S)<=mu(S)[1+(1+lambda)log(1/mu(S))], lambda=s/xi. The latter follows from actual active-row score comparison as established in prior weighted entropy notes; if available (or take just the first unconditional floor otherwise), the E_old/P(T) comparison yields
    log(P_rank(X_i)) >= logPsi/q + t log(w_i)
                       +xi[(1-w_i)-pi(V\X_i)]/w_i.
Since P_rank(X_i)<=1-b_i, this gives
    b_i < t h(1-w_i)/w_i,
    w_i <= exp(1-b_i/t).
Here h is binary entropy, using logPsi>0 and -log(1-b_i)>=b_i. This refined estimate is conditional only on the stated active measure estimate (not a replacement for it). If two b_j≥c t log(1/t), the remaining w_i is at least 1-rho-O(t^c), hence remaining b_i<=O(t (rho+t^c)log(e/(rho+t^c))). The three-wing deficit cannot be paid independently using the same stable witness twice. Even the sharper bound allows all ranks o(t).

A local unconditional variant useful for repeated refinement: if D itself has exact local product rank floor of exponent theta (normalized by its actual old P(D)), and at least one missed class of mass >=(mu(D)-2y)/3 is chosen, then original rank of D union of that wing is >=alpha(W_i)+alpha(D)[(1-2y/mu(D))/3]^theta. Saving the missed wing and continuing inside the actual miss class yields physically pairwise anticomplete saved wings provided all later wings lie inside that class. It is legitimate to sum their original ranks, not their local renormalized ranks. Current near-full wing proof does not ensure recurrence inside each class, and individual inherited ranks can be much smaller than the entropy loss theta. This is an exact diagnostic for amortization attempts rather than a full proof.

## Status

PT1 is a new clean polynomial-tail improvement of the previous actual S4 and block erasure statements. It gives a quantitative target for the rank-relative decoder and removes a qualitative information-loss obstruction. The genuine conditional apex/common-wing flows and private wing law are separately proved. Neither a cheap true decoder nor the common apex touching both negative wings has yet been forced from the full normalized assumptions.
