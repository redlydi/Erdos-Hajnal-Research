# R51 — Joint tag age, exact packet coupling and actual two-view mismatch tests

Status: PROVEN quantitative constraints, OPEN arbitrary fixed-bank native gate. Not a claim that external context tags exist or that original stable/clique packets are disjoint from any prescribed bank.

## 1. A multi-view old-atom projection bill

Let X have actual law σ on paid vertices, σ_x ≤ p^{A_X} m_x^{1-d_X s}, maximum old atom M; min of its two old prices w_min(x)≥K m_x^s. Let C_1,...,C_k be actual context records, k fixed, with disjoint named coordinate positions in the projection (no duplicated-coordinate product assumption). Write k_j(x)=Pr(X=x|C_j). Suppose the full joint *tag* projection is dominated by p^{A_T} times the product of the old atom powers m^{1-d_T s} on its actual coordinates. No full (X,tags) cap is assumed. Fix threshold τ. For any one view, the heavy list contains x only if k_j(x)>τ times the relevant old price, in particular >τ w_min(x). Under its actual marginal tag law, the probability of this event is ≤σ_x/(τ w_min(x)). Therefore under the PRODUCT of tag marginals its k-view probability is ≤(σ_x/(τ w_min(x)))^k.

This product law is an auxiliary counting device, NOT an assertion of independence of the true records. For each j, remove tag values with marginal density below r relative to the product of their OLD atom masses. This loses ≤r per view, since the total product measure ≤1. On the surviving true records for which d_T s times the sum of ALL coordinate log(1/m_tag) is ≤log b_x, the joint tag density relative to the product of actual marginals is ≤p^{A_T} b_x/r^k. Although x depends on tags, bound the mass by summing separately over all possible x; the projection bound applies to each such event. The true event all views heavy with this age cap has mass at most
    kr + p^{A_T}/(r τ)^k sum_x b_x σ_x^k / w_min(x)^k.
No factor for the number of possible x is hidden. For any fixed C>0 choose b_x=m_x^{-[(k−1)-((k−1)d_X+k+C)s]}. Then σ_x^k≤σ_x p^{(k−1)A_X} m_x^{(k−1)(1-d_Xs)} gives
    ≤kr + p^{A_T+(k−1)A_X} K^{-k} M^{Cs}/(rτ)^k.
On the R69 high probability all-trial price-floor stock (use a common retained actual source), the improved w_min≥K e^{c_H/s} m^s multiplies the second term by e^{-kc_H/s}; discarded exceptional source mass must be added explicitly. For k=2, if the two predicted bits require opposite prices, the product denominator is exactly u_x v_x when both heavy; sum over the two possible assignments gives factor at most 2. This gives a stronger charge than using w_min².

Consequently, when the second term is small, accurate heavy lists in two or more views force true summed tag age of order log(1/m_X)/s on much of their common accurate mass, OR violate the claimed proper joint tag projection. This uses actual tag ages, not the age of a chosen independent tester. R98.3 bounds each missed heavy-list mass in terms of actual same-context distortion; union bound is legitimate only on one actual combined law.

## 2. Two real mismatch cuts and a simultaneous record trim

Suppose each of two literal per-context mismatch maxflows, as in R51 rounded packets §1, has averaged value ≤f. Take true mincuts, removing from both copies the union of their cut source and target labels. For each context view the lost actual posterior mass is ≤f; delete all original records failing either view, losing ≤2f. Peel low surviving context values in either view whose current mass is <θ times their original mass, repeating until stable; total additional loss ≤2θ, because each context value is deleted at most once and its old marginal mass sums to one per view. Retained total q≥1−2f−2θ. Each surviving marginal context has unnormalized mass ≥θ old context mass. After conditioning on survival, k'_j ≤ k_j/θ pointwise, and averaging the remaining literal mismatch distortion gives D'_j≤f/(θ q) by the true residual cut edge capacity (the original posterior product mismatch charge on the retained labels). Original joint tag caps grow only by 1/q; original joint source-tag age tests are evaluated on the surviving true law. Any bound involving two normalized copies loses at most q^{-2} when deduced directly from the original pair law.

Apply §1 to the surviving law with the correct aged caps and R98.3. In the actual R97 comparable tag-age regime (total age O(log 1/m_X) with fixed constants, s→0), diffuse paid source and polynomial tag caps, the two tiny mismatch budgets cannot both hold with high accurate mass: e.g. f≤10^{-4}, θ=.1, τ=r=.02, in the asymptotic thin-atom regime. Here the two-view heavy list misses tend to their threshold bounds, and the age upper limit is strictly below log b_x/(d_T s); the term M^{Cs} beats fixed polynomial losses in the hard regime. Thus one actual conditional tag-native mismatch flow has nonnegligible mass in that regime. It is not necessarily a pooled UNIT-cost native flow, nor a direct X–Y edge. This is the first missing transport after the conditional contradiction.

## 3. Exact whole-owner pivot law from old saturated packets

In the full optimizer let q_I and q_C be the actual KKT mixtures of old-saturated stable sets and cliques, and m_x=μ_x. Their inclusion laws satisfy Pr_I(x∈I)=m_x/u_x and Pr_C(x∈C)=m_x/v_x. Construct a true joint law by sampling Z~μ, then an actual stable and clique independently CONDITIONAL ON Z, in each case from the old mixture conditioned on membership of Z. Their intersection is literally {Z}: two distinct common labels cannot be simultaneously adjacent and nonadjacent. The posterior law of Z given I is u_z on I, and similarly v_z on C. Thus
    I(Z;I)=H(μ)+E log u,
    I(Z;C)=H(μ)+E log v,
    I(I;C)=H(μ)+E log(uv).
With the old score identity this last expression is (1−s)H(μ)+η−ξ log p. This uses actual saturated mixtures on the SAME owner; not arbitrary local certificates.

More generally, under independent packet bases q_I q_C, true common pivot z has mass R_z=m_z²/(u_z v_z). Conditional on this event the two packets have exactly the conditional kernels just described. Under any prescribed genuine tilted pivot prior ν and the unchanged conditional kernels the likelihood on a pair with common z is ν_z/R_z. Therefore
    D(P^ν_{IC} || q_I q_C)=sum_z ν_z log(ν_z/R_z)
                         =log(1/R_total)+D(ν||R/R_total).
Since uv≥K m^s, R_total≤K^{-1} M^{1−s}. Polynomially many independent old packet trials, or joint laws dominated by a polynomial times the product, cannot give a polynomial true-pivot mass in the diffuse hard regime. Canonical exact old codes genuinely have large shared information, not merely an artifact of a weak surrogate fixture. They are actual SET-valued tags; do not apply §1's old vertex-atom projection to them without proving the requisite tag bound.

Tilt formulas: write A_I=sum_{z∈I} u_z ν_z/m_z, likewise B_C. Then H_ν(Z|I)=E_ν log(1/u)−D(ν||μ)+D(P_I^ν||q_I) and analogously for clique. Since the intersection determines Z and the two packets are conditionally independent given Z,
    I_ν(I;C)=H(ν)+E_ν log(uv)+2 D(ν||μ)
                −D(P_I^ν||q_I)−D(P_C^ν||q_C).
These are exact, even in the strongly atomic grades; no entropy measured on an unrelated tester.

## 4. Refined actual packet rounding and cheaper priced disclosure

Improve constants of the R51 earlier rounding proof. On one self-bit class with ordered mismatch energy D_b, threshold τ on posterior/old-price ratio. Light mass q obeys D_l≥q²−τq; heavy greedy deletion loss ≤D_h/(2τ), with D_l+D_h≤D_b. Thus total deletion ≤9τ/8+D_b/(2τ), minimized at τ=(2/3)√D_b to (3/2)√D_b. For unrestricted bits remove minority class (mass ≤√D_cross since true cross mismatch pays at least the product), then Cauchy yields loss ≤√13/2 sqrt D. With a true mismatch mincut f, captured mass ≥1−f−√13/2 sqrt f (one given sign: 1−f−1.5 sqrt f). For a real common context on an injective motif J, D≥(4/13)(1−hom(J)/|J|)^2. The bounds apply to normalized true posterior; rescale subprobabilities with their actual masses.

The earlier cross-tag criterion can use a smaller leakage than P(C|Y)/P(C). On captured records define r_X(x,y,c)=P(C=c|Y=y) P(X=x|C=c,Y=y)/P(C=c). Thinning by min(1,1/r_X) yields F_xy≤τ_y h_x (sum only c with x in genuine packet), with exact old unaries, not an independence approximation. As proved in R51 cross-tag §2, on w_x≥w_y a further old-price thinning gives native≥b²/(1+b) where b retained. The charged log_+ r_X is actual cross information density MINUS within-packet posterior surprisal. Symmetric simultaneous thinning gives both half-caps when available. Thus a high gross code rate by itself is not a strict contradiction or even an obstruction if the actual conditional density is diffuse.

Audit: all four sections use actual real labels; §1 disjoint tag coordinates and the stated joint tag projection are indispensable, §2 does not transport its mismatch flow elsewhere, §3 uses true old saturation and an exact singleton intersection, §4 uses genuine packet feasibility rather than label lists. No new-law theorem on arbitrary X×Y follows.
