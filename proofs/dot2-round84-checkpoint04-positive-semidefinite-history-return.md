# R84 CP04 — actual multi-coordinate history return by PSD packet kernels

PARTIAL but a genuine history-level exact simultaneous return theorem, not separate pair gluing. Root derivation; audit requested. It applies to disjoint FIXED banks with measured product domination and sufficiently many actual homogeneous packet members, preserves every internal history sign and imposes all selected vertical signs at once. No arbitrary cyclic/chord closure or arbitrary polynomial width loss claimed.

## Setup

Actual disjoint original banks A_1,...,A_k, genuine role probabilities σ_i. Actual history state set Ω⊂∏A_i with arbitrary required internal literal signs; let ρ be a probability on Ω with ρ≤D σ pointwise, σ=product σ_i. Fix finite menu M of vertical sign vectors b=(b_1,...,b_k). For each role and sign in menu suppose a genuine law on actual L-member homogeneous packets of that sign on A_i, with uniform-member marginal EXACTLY σ_i. This is obtained on a COMMON retained actual role substock by Dot3 R196 balanced-witness proof with F=J=K_L or independent L, original R35 tariffs per Dot1 R98 CP01; all are classically EH-certified for FIXED L by Ramsey. It requires the measured role tariff conditions. If these laws are on retained U_i losing σ_i at most ε_i, discard histories outside ∏U_i (ρ loss ≤D Σ ε_i) and change σ to the product of normalized restricted σ_i; still ρ sublaw≤D σ since removed product mass≤1. We do not renormalize the old ρ sublaw.

Choose δ>0, L≥2kD/δ, Λ=10D²/δ. Optional d>0: discard histories with ρ(h)<d σ(h), loss≤d, so at retained roots denominator ρ≥d σ. When D and δ^{-1} fixed, L fixed; when D or δ^{-1} grows with p this theorem REQUIRES measured actual large packet law, not implied by fixed-size motif theorem.

## Positive semidefinite actual law

For each role/sign, draw its actual homogeneous packet and independently choose two uniform members x_i,y_i within it. Define real joint matrix J_i=E[q_I⊗q_I], q_I uniform on packet. J_i is symmetric PSD, nonnegative, marginal σ_i, all off-diagonal entries literal desired bit. Exact diagonal conditional J_i(x,x)/σ_i(x)=1/L. J_i−σ_i⊗σ_i is PSD (covariance), and product J=⊗_i J_i satisfies J−σ⊗σ PSD: normalized by diagonal σ, each role kernel positive semidefinite with constant stationary eigenvector, tensor product PSD with constant eigenvector eigenvalue1. Consequently for EVERY actual subset T of histories,
  J(T,T)≥σ(T)^2.
Delete arcs where any coordinate repeats. For J', now true literal vertical signs everywhere and all physical labels across the two states distinct because the fixed banks disjoint,
  J'(T,T)≥σ(T)^2−k σ(T)/L.
Indeed per coordinate repetition with first history in T has probability exactly σ(T)/L (second history needn't be in T), union bound. If r=ρ(T)≥δ, σ(T)≥r/D≥2k/L and so
  J'(T,T)≥ r²/(2D²).

## Exact same-history substate, not independent pair gluing

Take symmetric capacity C_b(h,h')=Λ J'_b(h,h') on actual legal Ω states. For every T with ρ(T)≥δ, C_b(T,T)≥ 5r>2r. Apply R83 CP09 exact symmetric chronological peel directly on STATE labels (pure finite mincut, no rank or H-free transfer to state graph). A failed exact row/column constraint yields disjoint I,R in current U with ρ(R)<ρ(I) and C_b(I,U\R)<ρ(I)−ρ(R). Charge I and delete I∪R. The union of charged I for each b has internal cap area <2ρ(T) by symmetry/chronology, hence mass<δ by actual PSD cut veto. Interleave all M layers. Termination yields one actual legal substate Ω* with old ρ mass ≥1−DΣ ε_i−d−2|M|δ, and for EVERY vertical sign vector one actual joint law on two histories, both marginals exactly ρ|Ω*, all required vertical signed edges literal simultaneously, and all required old/new within-state signs literal by Ω. This is stronger than separately having each vertical pair law or arbitrary mixed-sign tree: the entire tuple returns to a genuine legal old-history set. No cross-chords between different coordinates of old/new states unless separately verified.

## Conditional caps

If the actual role packet laws have CP04/R196 projected tariff bounds, for x≠y their J_i(x,y)/σ_i(x)≤C_i σ_i(y)/ell_i(y) (with fixed actual normalization factors), by marginal of labeled packet sum and actual pair cap. In the retained state transition, row denominator is ρ(h) and the true capacity bound Λ product J_i gives
  K_b(h'|h) ≤ (Λ/d) product_i [C_i σ_i(y_i)/ell_i(y_i)].
For proper new subsets, sum the other coordinates using the EXACT probability kernel K_i=J_i/σ_i rather than summing pointwise atom powers, obtaining (Λ/d) product over selected coordinates of their caps. Thus all introduced subset projections and full old+new projections obey original actual tariff bounds when σ_i do, with no division by tiny survival per history. Distinct from adaptive sign switching: fixed menu kernels stationary on one old substate, adaptive choice need not preserve stationary marginal, though per-row signs/caps remain.

## Limit and first gap

For broad measured density D,δ constant, this proves simultaneous actual vertical return and all internal history signs at once with fixed L. For arbitrary polynomial density D=p^C and tiny δ=p^-B, required L≥2kD/δ grows with p. A fixed-H proper motif result does not guarantee such large homogeneous literal packets; cannot assume this. Also even PSD with small diagonal does not give a closed walk of any sign sequence: on [L]^3, three independent-coordinate refresh kernels are nonnegative PSD with exact common uniform marginals and each diagonal 1/L; removing self-loops, a three-step walk changing coordinates 1,2,3 once cannot return. This is an abstract transport obstruction, not claimed for full R35 graphs. Additional arbitrary cross-chords or arbitrary pinned bank-to-bank placement remain open.
