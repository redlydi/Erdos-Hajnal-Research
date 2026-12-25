# R86 CP08 — arbitrary finite role multigraph common native marginals

PROVEN independently entropy and gluing lanes, root checked. Strictly generalizes R85 CP20/21 from cycles to ANY fixed finite pair-incidence graph, including both prescribed signs on every pair simultaneously. Solves the SHARED PAIR MARGINALS problem at moderate old width, not global joint realization.

## Exact LP theorem independent of optimizer
Let k≥2 real role banks A_i with probability priors μ_i. Fix connected finite role multigraph E (parallel incidence tests allowed; distinct endpoints each). Each incidence e=ij has actual nonnegative physical pair capacities C_e(x,y), zero outside its genuine specified sign. Let D=max degree (count parallel), n=|E|. Assume for any subsets X⊂A_i,Y⊂A_j of μ_i(X),μ_j(Y)≥δ, every incidence cap satisfies C_e(X,Y)>U. Given 0<d≤.1 take δ=d/(4D), U=4n/d. Then there are common exact submarginals b_i≤μ_i, each mass g≥1−d, and for EVERY incidence e an actual f_e≤C_e with exactly b_i,b_j as its two marginals. No condition on atom sizes needed here.

Proof. Primal LP maximizes (1/k)Σ_i|b_i| over b_i∈[0,μ_i], f_e∈[0,C_e], and real pair marginal equalities for all incidences. Connectivity gives same total g. Dual variables h_i(x)≥0, a_e(x,y)≥0, and free f_{i,e}(x) (use distinct letter for dual potentials in following formula) with
```
h_i(x)+Σ_{e∋i} φ_{i,e}(x)≥1/k,
a_e(x,y)≥φ_{i,e}(x)+φ_{j,e}(y)
```
and objective Σ_i E_{μ_i} h_i+Σ_e Σ_{xy} C_e(x,y)a_e(x,y). This standard finite dual follows from multipliers of actual cap and marginal inequalities. If optimum<1−d, choose feasible dual with cost<1−d. For each endpoint incidence take actual upper δ-quantile M_{i,e} such that μ_i({φ≥M})≥δ and μ_i({φ>M})≤δ (finite ties harmless). If M_{i,e}+M_{j,e}>1/U, their two literal superlevel sets yield edge dual term at least (M_i+M_j)C_e(X,Y)>1, contradiction. Thus for each incidence sum of its two thresholds≤1/U. Outside union of at most D upper tails in role i, μ_i-mass≥1−Dδ, all relevant φ≤M. Therefore
 E_{μ_i}h_i≥(1−Dδ)[1/k−Σ_{e∋i}M_{i,e}]_+.
Summing and dropping positive parts only lowers right side, obtaining objective≥(1−Dδ)(1−n/U)=(1−d/4)^2>1−d. Contradiction. Strong LP duality proves claim. All actual edge caps and label marginals exactly honored.

## Original R35 physical specialization
Disjoint original actual A_i, μ_i=m|A_i/m(A_i); every tested pair has width w_{ij}=m(A_i∪A_j) with balance [.48,.52]. Define h_*=h_bin(.4δ), c_*=h_*^4/(2·10^7). Impose t≤.02 and for every incidence t[log(1/(δ w_{ij}))+1]≤h_*/2. For actual retained X,Y relative masses≥δ, old union width≥δ w_{ij}, normalized balance each≥.48δ>.4δ. CP15 final global native seam inequality with γ0=1/2 and γ=δ_floor=h_*/100 gives normalized native E_σ(X,Y)>c_* for either actual sign. Set L=2U/(δ² c_*) and
 C_e(x,y)=L μ_i(x)μ_j(y) 1_{specified literal sign}/max(w_σ(x),w_σ(y)).
Then each cap cross area >2U, so LP theorem gives nearfull exact same physical marginals on ALL tested signed pairs. In particular use complete role multigraph with two opposite sign tests per unordered pair. This avoids separate-layer marginal mismatch and doesn't require SCC or max-atom cut hypotheses. Constants polynomial in inverse d for fixed role graph; actual old width inequality must be checked. For ancient priors not ordinary old restrictions, this specialization not claimed.

Critical audit: common exact marginals do not imply any actual tuple where multiple signs on DIFFERENT pairs hold simultaneously; opposite signs on SAME pair obviously never simultaneously imposed in a single tuple, they are alternative pair laws. No multivariate gluing claim. This is the strongest pairwise matching interface, so next use actual tree cut / two-cut complement exclusion or force positive full partition. The aperiodic high-degree holonomy diagnostic remains possible outside full hard original floor; no EH counterexample.

Synced inputs: R85 CP15 6ed892b7cba24f220a29b50e03522ebdddf48623, CP20 b577e30, CP21 decd026b, R86 CP03 ee6a815, Dot1 R100 CP06 80cd4d6, Dot3 R198 de93b93 (distinct LOGCARD).
