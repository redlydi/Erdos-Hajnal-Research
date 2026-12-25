# R85 CP10 — exact joint entropy/radius failed-role dual

PROVEN by independent audit lane; root checked finite minimax and signs. Strengthens CP08 by optimizing a SINGLE physical selector for both information and radius, not taking unrelated minimizing selectors. Still requires a decisive R35 gain.

Keep actual fail family F(y), old m and original row family R (all working red open rows, atom rows). Fixed role rank receipts ℓ_i from CP08, residual role included where needed. For any λ supported on F put I=I(Y;I), R(λ)=Σ_i max_{r∈R} E_m[λ_i(Y) r(Y)], with actual indicator r. CP08 implies necessary inequality
 S:=sup_λ {E_m Σ_i λ_i ℓ_i − s I − ξ log(p R(λ))}≤0,
even dropping favorable strict η term (can include η in ℓ_i for supports known proper for all selectors). Define actual convex row polytopes C_i=conv(R). Exact variational representation:
 S = sup_{a>0} [ ξ(1+log a) +
       min_{θ_i∈C_i} max_{q∈Δ_k}
          s E_m log( Σ_{i∈F(Y)} q_i exp((ℓ_i−ξ a p θ_i(Y))/s) ) ].
All row mixtures use original physical labels. This yields a joint dual test for the failure cut, not only max total rank versus log k.

Proof. For z>0, −log z=sup_{a>0}(1+log a−az); R(λ)>0 by atom rows. Also −I=sup_q −E_m KL(λ(.|Y)||q) by KL chain rule. For fixed a use −R(λ)=min_θ −E_mΣλ_i θ_i, choosing one actual row mixture per role. Finite polytopes: the objective for (λ,q) versus θ is concave in (λ,q) by joint convexity of KL, affine in θ. To avoid extended values, first restrict q_i≥ε>0, use finite compact continuous minimax, then ε↓0 (any finite-value maximizing q approximable by (1−kε)q+ε, uniformly losing at most −s log(1−kε); also Gibbs expression has same uniform approximation). Sup over a commutes with sup λ,q; exact minimax for each a gives min_θ max_{λ,q}. Maximizing λ pointwise on actual F(y) using log-sum gives stated log-partition expression. No change of reference measure beyond CP08 priors, no fictional rows.

Parametric significance: for fixed θ and q the optimizing actual assignment is entropy-regularized Gibbs over ONLY allowed failure roles. This exposes the joint multi-source obstruction as a true original row-price minimax with single selector, rather than a family of independently optimized cuts. A strict positive S forces actual original optimization contradiction.

Limitation: when every receiver has only one allowed failing role and all ℓ_i extremely small, entropy/radius costs can exceed the deficit; the LP alone does not force S>0. CP02's finite fixed-H diagnostics illustrate this outside hard optimizer. Need an additional actual invariant forcing higher rank receipts, many failure roles, or low row bias. CP09 supplies one distinct low-gain regime but not arbitrary narrow sources. Dependencies CP08 a25baba1, CP02 f2233605; exact R35 score, no optimizer transfer.
