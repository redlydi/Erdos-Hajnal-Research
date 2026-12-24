# Round 3 Lean 4 formalization

This folder machine-checks the structural and analytic cores named in the Round 3 Lean mission.

- Toolchain: Lean 4.37.1 and Mathlib v4.37.1.
- Compile: `./compile.sh` (`-DwarningAsError=true`).
- Sources live only in this directory.

General Erdős–Hajnal, Strict Overlap, and Narrow-Role Width remain open. The modules prove the local theorems listed below, not those global statements.

| File | Content |
|---|---|
| `GrokEH3/R35LogOptimality.lean` | Fixed-μ LOG optimality `(0.2)`, including the linear moment bound |
| `GrokEH3/HereditaryTruncation.lean` | Hereditary clamping redundancy and dual weak duality |
| `GrokEH3/BlendRepair.lean` | R84 §4 blend, tangent bound, Miya dual mass `L ≥ 32 c_k a₀ / (51 U)` |
| `GrokEH3/LocalizationElimination.lean` | Vanishing of KL, radius, and activity defects at `λ = μ` |
| `GrokEH3/DualColumn.lean` | Exterior dual column and ordinary tester column `≤ m_v / L_*` |
| `GrokEH3/TransferCore.lean` | Assembled R151-to-R35 transfer core |
| `GrokEH3/U3Repair.lean` | `c_k = (200(k-1))^{-4k}`, `J_k = k(k+1)2^{k_roots}`, repaired `B_k` |
| `GrokEH3/G1RankProduct.lean` | Theorem G1-1 3-block rank-product sub-additivity |
| `GrokEH3/PrimeModule.lean` | Miya Theorem R2-3, prime guard-cell obstruction |
| `GrokEH3/SingletonFloor.lean` | Kai Theorem R2-1 and vacuum of `μ_*(p)` |
| `GrokEH3/ThetaCancellation.lean` | Local 2 Theorem 1.2, exact `θ`-cancellation |
| `GrokEH3/AlexRepairs.lean` | R150 `S ≤ 1/20000` and Miya `r ≤ 1/8` |

Hypothesis-by-hypothesis correspondence with the source theorems is in `CORRESPONDENCE.md`.
