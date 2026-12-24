# Hypothesis correspondence

Each Lean theorem is listed with the source statement and every hypothesis. No source hypothesis is dropped silently. Where a paper step is an external citation rather than a local deduction, the Lean statement takes that step as an explicit hypothesis.

## 1. R151-to-R35 transfer core

Source: Miya Theorem R2-1 and Kai Lemma R2-2, on the exact original R35 optimizer.

| Source hypothesis | Lean name | Where |
|---|---|---|
| Positive prior `m`, `∑ m = 1`, `m_x > 0` | `PositivePrior` | `R35LogOptimality` |
| `w` maximises `∑ m log w` among feasible prices | `LogMaximizer` | `log_ratio_nonpos` |
| Convex combinations of feasible prices remain feasible | `hconv` | `linear_moment_le_one` |
| Compatible packets are hereditary | `Hereditary` | `clamp_covers` |
| Repair `ℓ ≥ 0` covers every packet deficit | `Covers` | `clamp_covers` |
| Raw prices `a = (9/8)w` on `C` and `a = w` off `C` | `rawPrice` | `BlendRepair` |
| Clipped repair `0 ≤ ℓ_i ≤ a_i` | `hℓC`, `hℓoff` | `blend_cost_lower_bound` |
| Fixed-μ log optimality of the blend | `hopt` | `blend_cost_lower_bound` |
| `μ(C) > 0` | `hC` | `blend_cost_gt_mu_div_seventeen` |
| Dual packet bound `a(J)-1 ≤ (3/32)U` and complementary slackness | `hdual` | `TransferCore` |
| `μ(C) ≥ c_k a₀`, `0 < U ≤ 1` | `hμC`, `hU`, `hU1` | `miya_dual_mass_ck` |
| Dual mass `L_* ≤ L` and tester column `≤ m_v / L` | `hL`, `hcol` | `tester_column_chain` |
| `y_V(μ) = 1/p` | `hy` | `radius_term_vanishes` |

The Lean proof of the blend uses the same tangent argument as Miya R2-1: `g_C'(x) ≥ -1` on `[0, 9/8]`, hence `log(17/16 - x/2) ≥ log(17/16) - x`. The dual bound is the paper chain `P ≥ μ(C)/17` and `L ≥ P / ((3/32)U)`, giving `L ≥ 32 μ(C)/(51 U)`.

Localization branches (3a) and (3b) are generated only by a tilted comparison `λ ≠ μ`. At `λ = μ` the Lean theorems `kl_self_eq_zero`, `radius_term_vanishes`, and `activity_term_vanishes` show that the three extra terms of `(0.1)` are identically zero. The exterior dual column is then exactly `m_x / w_x`, with no `(ξ/s) π_v` distortion.

## 2. Repaired Theorem U3 and Theorem G1-1

Source: Alex Stage 2 repair of U3, and Local 1 Theorem G1-1.

| Source hypothesis | Lean name |
|---|---|
| `k ≥ 2` | `hk` in `ck_eq_eta_half_pow` |
| `η₀ = 1/(100(k-1))`, `β = 1/(4k)` | `eta0`, `beta` |
| `c_k = (η₀/2)^{1/β}` | `ck_eq_eta_half_pow` |
| Cell type = side × bank status × adjacency word | `Jk_eq_card` |
| `L_* = c_k a₀ / 20`, `g_* = (25/(2^{17} k)) K a₀^s` | `Lstar`, `gstar` |
| `B_k^{rep} = ℓ · L_* · g_*` | `BkRep_eq_product` |
| Same-sign block inequalities of `(G1.2)` | hypotheses of `three_block_same_sign` |
| Opposite-sign block inequalities of `(G1.2)` | hypotheses of `three_block_opposite` |
| Nonnegative thinned rank weights | `hωX0`, `hωW0`, `hαX0`, `hαY0` |

The unrepaired U3 formula omitted `c_k`. The Lean identity records the missing factor exactly. The cell count is the cardinality of `Fin k × Fin (k+1) × (Fin k_roots → Bool)`.

## 3. Miya Theorem R2-3

Source: Miya Theorem R2-3.

| Source hypothesis | Lean name |
|---|---|
| `H` is prime | `hPrime : Prime H` |
| `2 ≤ \|V(F)\|` | `hFcard` |
| `\|V(F)\| < \|V(H)\|` | `hFproper` |
| `V(F)` disjoint from the root set `R` | `hdisjR` |
| Every root is complete or anticomplete to `V(F)` | `hcell : GuardCell` |
| Induced copy on `W` containing `V(F)` and at least one root | `hWsub`, `hFsub`, `hroot` |
| Adjacency-preserving bijection `G[W] ≃ H` | `e`, `hiso` |

The proof constructs `S = W \ V(F)`, shows `V(F)` is a module of `G[W]`, transports the module across the isomorphism, and contradicts primality.

## 4. Kai Theorem R2-1 and Local 2 Theorem 1.2

| Source hypothesis | Lean name |
|---|---|
| Singleton floor `K m_z^s ≤ u_z` | `hfloor` |
| `s > 0`, `K > 0`, `m_z ≥ 0`, `u_z ≥ 0` | `hs`, `hK`, `hm`, `hu` |
| `u_z ≤ U` on the shore | `hU` |
| `n^s ≤ 2p²+2` | `hns` in `g1_trigger_vacuous` |
| Stationarity `(1.1)` on every atom of `S` | `hstat` |
| Proper-subset comparison `(1.3)` | `hcmp` |
| `ρ` a positive probability on `S` | `hρ`, `hρsum` |
| `p > 0`, `y > 0` | `hp`, `hy` |

`kai_singleton_shore_bound` is `(R2-1.1)`. `g1_trigger_vacuous` is the negation of the G1 trigger under `n^s ≤ 2p²+2`. `mu_star_identity` is the exact algebraic comparison of the singleton ceiling with `μ_*(p)`. `theta_cancellation` is the identity that cancels `θ`, `D(ρ‖μ)`, and `ξ log p`. `necessary_card_pow_gt` is the necessary condition `|S|^t > α_num` for a pure-R35 rank contradiction.

## 5. Alex repairs

| Source claim | Lean theorem |
|---|---|
| `D_128 = 14 + 200 log 2 + 2 log 5` | `D128` |
| `S = 1/100` violates `(T3)` | `S_one_hundred_fails` |
| `S = 1/20000` satisfies `(T1)`, `(T2)`, `(T3)` | `S_repair_T1`, `S_repair_T2`, `S_repair_T3` |
| `r ≤ 1/4` permits `exp(5/8) - 1 > 3/4` | `miya_r_quarter_fails` |
| `r ≤ 1/8` forces `Z-1 ≤ 1/2` and `exp(5/16)-1 < 3/8` | `radius_repair_forces_half`, `miya_r_eighth_gap` |
| `exp((5/8)x) - 1 ≤ (3/4)x` on `[0, 1/2]` | `exp_repair_increment` |

The logarithm and exponential bounds are proved from Mathlib's decimal bounds on `log 2` and `exp 1`, together with Taylor estimates. No floating-point oracle is used.
