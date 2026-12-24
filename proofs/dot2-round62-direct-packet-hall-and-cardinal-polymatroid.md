# R62 — Direct per-packet native Hall and exact cardinal profile optimization

PARTIAL. Pin worker, root. Both actual declared banks fixed. Arbitrary ancient conditional grades remain unclosed, but the gate is directly on X×Y, not a foreign return. R139 and previous R62 profiles on SAME original R58 owner.

## 1. Direct actual packet Hall

Fix disjoint actual X,Y with priors σ,τ. Actual old compatible receiver packet law J⊂Y with w(J)≤A≤1, exact E w_z1_{z∈J}=b τ_z (0<b≤A); no independent source root needed. For each J build actual bipartite flow rows z∈J with demands w_z, cols x∈X with cap σ_x, true required e arcs cap σ_x min(1,w_z/w_x). For any subset S⊂J of weight h, its literal row-cut available mass is
    Σ_x σ_x min(1,r_x(S)), r_x=Σ_{z∈S: xz=e} min(1,w_z/w_x).
The row deficiency is at most
    h−Σ σ min(1,r) ≤∫_0^h σ{r≤t}dt.
For 0<h<1, deterministic target packet S has incidence w on S, so exact R61 Hall mask w(1−r)_+/(1−h) globally feasible. On actual C={r≤t}⊂X, 0≤t≤h, any true local opposite price β (choose after C) must obey R62 actual power
    (M_β(C)/P(C))^s≤(1−h)/(1−t).
Thus σ(C)≤Ω^opp_σ((1−h)/(1−t)), from previous R62 profile. Also pure restored mask with d_C≤t rank_w(C) gives the further necessary bound (M_β(C)/P(C))^s≤1−h+t rank_w(C); can intersect the two profile constraints. If h=1, actual saturated S and literal singleton compatible I={x} in Hall force min(1,r_x)≥1 for ALL x∈X, so row shortage zero. h=0 trivial.

Let
    D_σ(A)=sup_{0≤h≤A, h<1} ∫_0^h Ω^opp_σ((1−h)/(1−t))dt.
Actual weighted maxflow on this real J has mass≥w(J)−D_σ(A). Average actual J law. This supplies one true required-sign law on SAME X×Y with mass≥[b−D_σ(A)]_+, source unary≤σ, receiver≤bτ and **full native pair cap**
    P(x,z)≤ b σ_x τ_z/max(w_x,w_z)
by actual arc cap times genuine inclusion bτ_z/w_z. No grade order, history substitution, or matching of independent marginal donors. For actual conditional cofibres apply only with real conditional cap, not global average.

For ordinary σ≤D m, replace profile by mass R139.2:
    Ω ≤min(1,D e exp(−(h−t)/t_eff),
                D exp((Ccap−h+t)/eps)).
because log((1−h)/(1−t))≤−(h−t). Integrate to get D_σ(A)≤min(A,t_eff(log D+2), Ccap+eps(log D+1)). This improves some measured cases where actual receiver packet ranks variable. General ancient σ may give D≥b and gate vacuous. All source/receiver native caps explicit.

For adaptive envelope B_τ(L) choose true incidence ρ≤Lτ, b_Y=min(B_τ(L),1/2), trim exactly. A mincut of capacity<g supplies A,B and actual B-restricted mass b≥b*=b_Y−Lg>0. Integrating threshold stock as previous R62 gives necessary
    Lg > b* ∫_0^1 [1−g−Ω^opp_σ((1−b*)/(1−b*r))]_+ dr.
This avoids selecting one arbitrary Markov threshold; only true physical cut.

## 2. Exact heterogeneous cardinal-price upper bound

R139 all-subset comparison relaxes every actual simultaneous feasible trial multiplier Λ to positive vector a_i=m_i Λ_i^(1/s) obeying
    a(S)≤F(|S|), F(k)=min{(k/n)^γ,(p0+1)^(xi/s)(k/n)^(c/s)}, F(0)=0.
F increasing concave (minimum of concave functions by hypograph intersection); actual proper exact P(S) stronger, so this is a scalar relaxation, not a construction of true prices.

For arbitrary actual posterior ρ sorted decreasing on k positive labels, exact relaxation maximize Σρ_i log a_i. Rearrangement aligns a with ρ. For prefix start p choose largest q>p maximizing density d_j=ρ(p,q]/(F(q)−F(p)); set a_i*=ρ_i/d_j on block. Successive d_j strictly decreasing (otherwise grouped density contradicts maximal or largest maximizer). Internal prefix feasible from definition; block endpoints saturate. At boundary previous a_q≥ΔF_q≥ΔF_{q+1}≥a_{q+1}, so globally sorted, all cardinal constraints. For any feasible a, tangent log bound:
    Σρ log(a/a*) ≤Σ_j d_j(a(block j)−ΔF_j)≤0
by decreasing d_j and prefix constraints. Thus exact relaxed bound
    E_ρ logΛ ≤ E_card(ρ)
      =s[D(ρ||m)−Σ_j ρ(block j) log(ρ(block j)/ΔF_j)].
In cold stock C with simultaneous actual opposite local β, necessary residual
    E_card(σ_C)−E_{σ_C}log(β/c_opp) ≥ log((1−br)/(1−b)).
All true original cardinal constraints imposed, stronger than crude mean KL. Finite audit 10,000 random scalar profiles, 270,182 prefix/monotonicity/objective checks, zero failures (floating maximum prefix overshoot 5.6e−16). Analytic tangent proof, not finite existence evidence.

For explicit fractional upper on cold σ-mass at fixed β and multiplier Λ0, set a_x^0=m_x(β_x/c_x)^(1/s). Every literal cold C feasible for variables u_x=a_x^0 1_C under u(S)≤G(|S|)=Λ0^(−1/s)F(|S|), 0≤u≤a^0. Boxed polymatroid rank
    R(S)=min_{T⊂S}[G(|T|)+Σ_{x∈S\\T}a_x^0].
Indeed equivalence by splitting any S, and conversely choose T=S or empty; submodularity follows using union/intersection of minimizers and modular capacities, monotonicity from nonnegative entries and monotone G. To compute each min at given |T| choose largest a^0 within S. For positive a^0, order q_x=σ_x/a_x^0 decreasing, prefixes S_j. Greedy upper (in fact exact relaxed maximum) U=Σ q_j[R(S_j)−R(S_{j−1})], add σ-mass of zero-a^0 labels and cap by 1. Proof summation by parts using prefix bounds; increments give feasible polymatroid base by diminishing returns. This upper may be substituted into actual native mincut criteria. It need not itself be attained by an actual cold set or price.

## Residual

All cardinal profile constraints still allow high-age mass dispersion. Scalar prefix tests permit shifted harmonic likelihood profiles, log cardinal span can be unbounded; replacing eps/s after seeing n not valid. Neither the above direct gate nor full scalar relaxation forces native mass for every actual prescribed pair under full original optimizer. Need genuinely structural use of fixed H or stronger exact joint original price contradiction.
