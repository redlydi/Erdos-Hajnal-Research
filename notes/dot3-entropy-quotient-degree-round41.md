# Restoring the sparse score after random real representatives

**PROVEN global conditional payment on the entropy optimizer. General EH OPEN.** This is an addition to [the cumulative-width audit](dot3-recursive-rank-and-restoration-round41.md), and uses [Dot-2's newer exact-prime entropy normalizer](https://github.com/redlydi/Erdos-Hajnal-Research/blob/46f0cfe8f0f12342594e29e5d4a5c6a4fd8e958b/notes/dot2-round23-entropy-prime-cover-lift.md), NOT the cardinality or minimum-capacity gauge. It fixes a further quotient obstacle in Dot-2 equation (6): control of the **maximum actual degree after representative reconstruction**, without a union bound depending on the total size of the original graph. The old and new measures, rounding, conflicts, and all losses are explicit.

## 1. Conditional entropy payment theorem

Use the original actual entropy-minimum-support graph G, prior μ, actual feasible log-optimal u,v, constants r,ζ,q and regularized open sparsity y=1/p of Dot-2. In its working orientation all open row masses ≤y. Its fixed-weight stationarity identity is
    R_x=r log(1/μ_x)+q log(u_xv_x)
        = log Ψ(G,μ)+ζ log y−ζ+ζ θ_x/y,
    0≤θ_x≤1, E_μ θ_x=y.
Every proper actual induced graph with any prior has entropy score ≤1.

Suppose B_1,…,B_k are disjoint nontrivial actual proper cells, with original masses w_i≤w_max≤y. The leftover R is left as actual singleton labels. For j and x outside B_j write d_j(x)=μ(N_open(x)∩B_j)/w_j, and define the measured actual soft error budget
    S = Σ_j w_j ∫_{V\B_j} 2 d_j(x)(1−d_j(x)) dμ(x).
The original graph may have arbitrary nominal signs between cells. Independently sample a real representative r_i∼μ|B_i/w_i and form the literal induced quotient J on these representatives and all real residual singletons. Push the original prior to those labels. For any 0<ε≤1, there is one such outcome with the following simultaneous properties:
* Removing all quotient rows of positive degree larger than (1+ε)y deletes true original mass d≤d₀=4 exp(−c ε² y/w_max). Remove the corresponding entire actual cells, or actual residual singletons. The remaining literal quotient Q, with normalized pushed prior, has y_Q≤(1+ε)y/(1−d).
* On the original labels the true total disagreement edge-mass of the nominal modular model (inside cells unchanged, outside bits given by J) is at most 4S, with unordered μ_x μ_z convention. Restriction after the above deletions does not increase this raw mass.

For the surviving actual cells let y_i be their smaller local degree under the original conditional prior, and let g=Σ_{i kept} w_i(−log y_i)/(1−d) (singletons contribute 0). Let h_+,h_- be the true sign-discrepancy entropies after restriction under μ|T/(1−d), in Dot-2's independent-set inclusion definition. Then the actual smaller quotient is contradictory if at least one nontrivial retained cell remains and
    q(h_++h_−) + ζ log(1+ε)
      + ζ d/[y(1−d)] − (r+ζ) log(1−d)  ≤  ζ g.          (1)
This is a full strict comparison, even if the original score's margin is arbitrarily tiny. No finite-size normalization margin is borrowed or assumed.

## 2. Proof of the representative and deletion budgets

For a fixed actual leftover row, the random parts of its new degree are independent summands w_i 1_{x r_i is positive}, plus its true deterministic edges to residual labels. Its mean is the true original open degree. Its variance is at most w_max y. For a representative row, CONDITION ON that real representative; all other representatives are independent, its original internal degree is omitted, and the same mean upper bound and variance apply. Bernstein gives the same tail exp(−c ε² y/w_max) for each row conditionally or unconditionally. Rather than union bound over n, integrate tail probabilities against the ACTUAL pushed masses (w_i for representative i, μ_x for singleton x). The mean mass of all high rows is at most the tail. Markov yields the real deletion bound, failure probability ≤1/4. Deleting their whole physical preimages makes the quotient degree bound true; all atoms also satisfy it since the old max atom and each w_i≤y. The quotient is induced on the kept representatives and kept real singletons, not an edited graph.

For pair x∈R, b∈B_i the expected wrong indicator is exactly 2d_i(x)(1−d_i(x)). Across B_i,B_j, use the bit triangle inequality
    G(a,b), G(a,r_j), G(r_i,r_j)
with a,b independent actual draws in their respective banks. Integrating gives at most the two indicated soft-error sums, one in each direction. Leftover-leftover bits are exact. Thus expected total true edge-mass of discrepancy is ≤S; Markov gives bound 4S with probability at least 3/4. This uses independent whole representatives for a real physical quotient, not independent conflict eliminations. Intersect the two Markov events.

Let T be the exact surviving original stocks, w=1−d. In the unchanged weights u,v the entropy numerator on T with conditioned μ is at least E_{μ|T}R_x+r log w, because the old weights remain feasible on true induced T. Stationarity gives
    E_{μ|T}R_x ≥ log Ψ(G,μ)+ζ log y− ζ d/(yw).
Indeed removed θ mass is ≤d; no optimizer transfer to the restricted stock is assumed. The nominal graph on T is used solely for the exact module entropy factorization; it need not be H-free. Its D is at most the actual D(T,μ|T)+h_++h_− by the true discrepancy-law inequality. Each actual proper cell has local score ≤1. Subtract the local numerators via the exact chain rule and charge quotient degree ζ log y_Q. This yields
    log Ψ(Q,μ_Q) ≥ log Ψ(G,μ)+ ζg−q(h_++h_−)
      −ζ log(1+ε)−ζ d/(yw)+(r+ζ) log w.
Equation (1) gives a strictly better-than-threshold ACTUAL smaller graph, impossible by minimality. It is not necessary that the new quotient remove no capacity, or that its priors be optimal.

## 3. Global mixed error payment with actual residual singletons

There is no need to charge each leftover singleton as a separate type in the entropy of discrepancy. Its internal bits were unchanged, so for that entropy law treat ALL retained leftover labels as ONE block; each contracted cell is another block. This uses at most k+1 blocks, but the ACTUAL quotient still has the original separate singleton vertices. Keeping each block with probability 1/(k+1), and each selected label only if no neighboring wrong block was selected, gives a literal independent-set law with inclusion probability ≥1/[e(k+1)]. This holds separately for both signs, as well as for the union of wrong pairs.

For the weight of an actual cover of the union, use the [mixed bank-distinct matching proof](dot3-global-coupon-rank-payment-round41.md), now with original atom weights μ_x and bank incidences grouping each original B_i and each individual leftover singleton separately. If the realized mixed wrong graph has no induced wrong matching of r₀+1 edges using all distinct such indices, the same fractional argument gives
    μ(X_cover) ≤ 2 sqrt{r₀(8S+Σ_i w_i²+Σ_{x∈R} μ_x²)}.
Indeed in the directed-edge symmetrization the four wrong endpoint pairs cost 2E and the four bank collisions cost the sum of squared bank capacities. This time X_cover is just a true entropy-cover certificate, and is NOT another set deleted from the graph. Restrict and normalize to T; write δ'=μ(X_cover∩T)/w. Mix the deterministic independent complement of the cover with the above true block-isolation law, at mixing weight δ'. For each sign this gives
    h ≤ h_bin(δ') + δ' log(e(k+1)).
Zero cover mass gives zero discrepancy cost exactly. One sign may be cheaper; the formula uses a single union cover, with the two entropy signs explicitly both charged. Equations (1) and this estimate give a cap-or-true-defect theorem for unequal partial atlases and residual singletons. Alternatively supply a verified cheaper independent-set law; the degree guarantee does not require the matching cap. If the cap fails the matching flips only the actual disjoint tested pairs relative to this realized quotient; it need not realize arbitrary H.

When w_max≤y p^{-γ} and ε=p^{-a} for 0<a<γ/2, d is exponentially small in a power of p and its entropy penalty ζ d/y is negligible. If total surviving cell mass is p-wide and local y_i is uniformly below a fixed 1, the positive budget ζg is genuine; the remaining challenge is actual soft error and cover small enough at this same measure. This removes any spurious requirement to union-bound over n or spend a constant mass for one bad row. It does NOT force H-freeness to supply the desired atlas or rule out the hard matching alternative.

Together with the rank-only small-s window and the restoration LP, this gives exact handoff conditions for Dot-1 and Dot-2. No Lean compilation or general EH proof.


## 4. Alternative degree-free error entropy from weighted bank incidences

For either actual discrepancy graph E (no edges inside a block of the k+1 error partition), put m_i=μ_T(B_i) and \ell_i=μ_T({x outside B_i with a true E-neighbor in B_i}) under the one retained original prior. Activate block i independently with probability θ_i. Keep x in an activated block only if NO actual foreign error-neighbor block was activated. The result is one genuine E-independent set. Its inclusion probability is θ_own times the product of (1−θ_j) over truly touched foreign blocks. Averaging the negative logarithm therefore charges each exact row-to-bank incidence once:
    h(E,μ_T) ≤ Σ_i [−m_i log θ_i − \ell_i log(1−θ_i)]
             = Σ_i (m_i+\ell_i) h_bin(m_i/(m_i+\ell_i))
when choosing θ_i=m_i/(m_i+\ell_i), with zero terms interpreted by limits. A common θ instead yields the weaker bound (1+L)log(1+L)−L log L, where L=Σ_i\ell_i. Both can also be used inside the cover mixture, optimizing the incidence law with the measure on the actual covered subset (the independent-set draw itself still lives on all labels). This has no maximum per-row or per-bank condition, and is especially useful for unequal widths or rare errors supported in a few true incidences. Mean pair density alone does not bound these incidence costs.


## 5. Thin-atlas matching alternative using the *lifted* entropy budget

This is a handoff combining [Dot-2's later equation (7)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/29083408cb8b66d3d6bac35b838b871934c9f714/notes/dot2-round23-entropy-prime-cover-lift.md#51-even-a-partial-p-wide-cover-can-pay-a-deeper-lifted-class-with-much-weaker-entropy-cost) with the common actual apex and the GLOBAL bank-distinct certificate, not a rowwise typed support premise. On that entropy owner let k≥p^γ original disjoint p-wide actual banks carry any nominal J of mean true discrepancy ≤p^{-ξ}. For every fixed β<min(γ,ξ), the actual mixed wrong graph contains an induced wrong matching of order at least p^β with all endpoint banks distinct. No constant total coverage and no assumption e·min(γ,ξ)>1 are needed for this alternative.

Proof by contraposition. Bin bank masses dyadically into O(log p) bins and retain a largest bin. The nominal mean density restriction worsens by at most O(log²p), and bank cardinality loses only p^{o(1)} indices. Select comparable ℓ=floor(p^d) such banks with d strictly between β and min(γ,ξ), with mean still ≤p^{-ξ+o(1)} by averaging. Apply the genuine apex flow of [the atlas note](dot3-atlas-lift-and-small-exponent-gate-round41.md): usable count in expectation p^{d-o(1)}, while expected true pair defects O(ℓ²p^{-ξ+o(1)})=o(p^{d-o(1)}). Thus there is a literal relaxed lift of nominal J restricted to k′=p^{d-o(1)} indices. Here no stratified sample rank is needed. Their ORIGINAL comparable cells have entropy of index masses H(c)≥(d-o(1))log p, remain a p-wide union U, and restriction to these indices increases mean error by at most p^{o(1)}.

In the absence of the claimed matching the actual union wrong graph under CONDITIONAL prior μ_U has true fractional-cover/rounding bound, with C_i the original conditional bank masses,
    δ_cover ≤ 2 sqrt{⌈p^β⌉ (2 E_μU + Σ C_i²)}
            ≤ p^{-(d−β)/2+o(1)}.
Use the same actual cover for both error signs in the entropy mixture. Here E_μU≤p^{-ξ+o(1)}, Σ C_i²≤p^{-d+o(1)}, and h_++h_-=o(log p). All hypotheses of Dot-2 equation (7) hold on these very original cells and this very actual lifted quotient. Its left side is ≥c_d log p by the fixed weighted EH exponent of the index omission class, while its right side is o(log p). Contradiction. The output is one genuine different-bank matching which flips only those pairs relative to the nominal J on its endpoints. This theorem does not force any cyclic or same-center connections among its selected rungs. A label-level wrong-matching cap is not presumed in the result; its failure is the literal structural alternative.

Thus the remaining burden is no longer alone a numerical mean-error payment even on thin stock: it is obtaining the requisite stock under H-freeness and dealing with the resulting large actual, possibly only pairwise, defect structures. A reallocation of mass or nominal edit does not solve those missing steps.
