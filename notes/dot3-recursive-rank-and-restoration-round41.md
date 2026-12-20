# Finite-height rank payment with an exact cumulative threshold

**OPEN.** This is an independent rank-only audit of the small-s window in [the main atlas note](dot3-atlas-lift-and-small-exponent-gate-round41.md). It uses the original atomic measure and both fixed weighted ranks throughout. It neither introduces a new owner nor invokes a relaxed lift at the last step. Input: the same-owner fixed-history exact-product theorem and weighted replay stated there, with true one-step width exponent
    b_next ≤ b + D(1+λ b)
for a fixed allowed quotient J. Here p=1/y, s=c/q, ξ=ζ/q=s/λ, t=s+ξ and the stronger original product floor is P(U)=α_u(U)ω_v(U)≥μ(U)^s max(μ(U),1/p)^ξ. The prime threshold gives this floor for the PRODUCT; it is not obtained by multiplying two individual copies of the lower bound. Dot-2's original gauge has an extra constant B=b₀^(a/q), whose logarithm is o(1) and has no effect on the limit below.

## 1. Exact score of a fixed nominal quotient

For just one finite J, define
    T(J) = 1 / max{ min_i a_i b_i : α_a(J)≤1 and ω_b(J)≤1 }.
This is a finite positive constant by compactness, with both weights on actual indices. It is at least 2 for |J|≥2: for any pair, one of the two rank constraints requires the sum of its weights at most 1, so at least one product is ≤1/2. For a clique or stable J, T(J)=|J| by the sum bound and constant feasible weights. On a TRUE Cartesian J-product in one physical parent U with actual child banks B_i,
    P(U) ≥ T(J) min_i P(B_i).
Indeed normalizing the actual α_u(B_i),ω_v(B_i) by the true ranks of U gives feasible stable/clique weights on J; every nominal homogeneous subset lifts literally with no duplicate label because the children are disjoint and every cross bit is genuine. The parent comparison then follows from the definition. This does not assume a rank on unions with incorrect signs.

## 2. Iterating only the fixed history; exact budget rather than an unspecified loss

Iterate the fixed J-product through h levels, starting at b=0 on the original carrier. The worst leaf exponent is at most
    b_h = ((1+Dλ)^h−1)/λ.
All extraction failures on the width side are explicitly checked for h=floor(1/(Dλ)): λb_h≤e−1+o(1), so the probe's relative effective inverse degree stays p^{O(1)}; also s b_h≤(e−1+o(1))ξ=o(1). The atom bound from the prime normalizer has log_p(1/μ_max)≥(1−ξ)/s, hence μ_max is negligible relative to every live bank times every fixed-power probe. The corresponding bounds from the original cardinality optimizer work under the recorded diagonal scale. Every step uses ONE fixed horizon and actual bounded history; no small error or rank estimate is repeatedly transferred to a tilted owner.

At the bottom use P≥p^{-s b_h−ξ}; at each node use the exact finite factor above. Since global P≤1,
    0 ≥ log P(Z) ≥ h log T(J) − ξ log p − s b_h log p.
Equivalently the necessary inequality is
    s log p ≥ [λ h log T(J)]/(1+Dλ)^h.
At h as above it gives
    liminf s log p ≥ log T(J)/(e D) > 0.
One can simply take an allowed two-vertex pure template, so this audit does not use a colored core or any claim that a general H embeds by itself into the iterative output. All gains and width costs occur on the same true partition tree. The constant 1/e expresses the optimal stage of this particular exponential-width certificate: writing z=h log(1+Dλ), its right side equals [λ log T(J)/log(1+Dλ)] z exp(−z), maximized at z=1. Continuing the same recurrence indefinitely after that stage cannot improve it.

## 3. What changing the schedule can and cannot buy

One can repeat the argument for any fixed present J under its own exact-history bound D_J. Taking multiple stages with different allowed J may improve a certified numerical constant; it cannot be claimed to reverse the sign for a hard sequence where s log p grows without bound. At such a scale, what is missing is one of:
* an actual growing quotient whose log rank factor per unit of width loss grows comparably to s log p;
* an atlas with sufficient density/control to trigger the weighted contraction-or-defect theorem or the common-apex lift theorem;
* a different global contradiction that need not repeatedly pay this width exponent.

The normalization parameters cannot simply be declared to sit in the excluded range: a failure for exponent tending to zero does not bound the order of its least threshold-one graph in terms of those exponents. The inequality is a restriction on hypothetical failures, not a proof of nonexistence. No Lean compilation.


## 4. Exact restoration test after reconstruction (prime score)

Let X be a truly deleted subset, and partition the real surviving induced graph into literal modules C_i, allowing singleton modules. Fix one actual representative r_i per module, giving induced J, and put w_i=μ(C_i), P_i=α_u(C_i)ω_v(C_i) from the ORIGINAL weights. This need not be a module partition of the pre-deletion graph. Set caps
    C_i^cap = min(y,(P_i^q/F_*)^(1/c)).
For this fixed quotient and maximum proposed lift weights, the following LP is the exact test for keeping the old numerator F_* and old chosen-sign degree bound y, with some reconstructed probability measure:
    ν_i≥0,   ∑ν_i=1,   ν_i≤C_i^cap,
    ∑_{i∈N^open_J(j)}ν_i≤y for all quotient rows j.
If feasible, choose quotient stable and clique weights no larger than their true local maxima and product-to-q F_* ν_i^c, deleting zero atoms. Every nominal witness really lifts on the surviving labels using true modules. Thus the original weighted constraints imply the new feasible budgets on the SMALLER actual graph, with score ≥M_*>1. No rank inheritance under ν is used. Conversely, these inequalities are necessary to realize exactly these bounds with these allowed local weights. By LP duality infeasibility has a concrete certificate: nonnegative row prices h_j and cap prices g_i with
    g_i+∑_{j∈N^open_J(i)}h_j≥1 for every i,
    y∑h_j+∑ C_i^cap g_i<1.
So total capacity alone is not the price of restoring mass: it is a linear packing against genuine row neighborhoods.

One explicit sufficient restoration condition requires C_i^cap≥w_i for every module. Route the actual deleted mass at x only to receivers i for which every representative r_j adjacent to i in J was genuinely adjacent to x before deletion. Give receivers spare capacities C_i^cap−w_i. Fractional Hall on this literal route graph decides feasibility: each X′⊂X needs at least μ(X′) total spare capacity in the union of its eligible receivers. If it holds, the newly restored mass charged to row r_j is at most the actual old mass of its deleted neighbors. That row's surviving external degree was ≤y minus this very mass, so all LP row bounds hold simultaneously, with no reuse of lost mass. This works even if the minimal score exceeds 1 only infinitesimally. It exposes another exact open extraction condition: H-freeness does not yet force eligible receivers or prevent the dual obstruction.
