# Round 2 Lean 4 formalization

This folder machine-checks the unconditional finite and analytic cores named in the Round 2 Lean mission.

- Toolchain: Lean 4.37.1 and Mathlib v4.37.1.
- Compile: `./compile.sh` (`-DwarningAsError=true`).
- Sources live only in this directory.

General Erdős–Hajnal, Strict Overlap, and Narrow-Role Width remain open. The modules below prove local theorems, not those global statements.

| File | Content |
|---|---|
| `GrokEH2/KaiPriceForcing.lean` | Per-pair finite-sum bounds under the (40.2) ceilings |
| `GrokEH2/KaiCut.lean` | Cut-cost theorem: each shore sum and the max-price sum are at most `h` |
| `GrokEH2/KaiWitness.lean` | Paper witness arithmetic, its pair-cap violation, and an admissible ratio-1 witness |
| `GrokEH2/KaiRadius.lean` | Hereditary radius monotonicity |
| `GrokEH2/KaiMatchingCut.lean` | `M₃(G₀)` is `H`-free iff `G₀` is `H`-free, for matching-cut-free `H` |
| `GrokEH2/MiyaRepair.lean` | Repair cancellation, gap estimate, and LP weak duality |
| `GrokEH2/MiyaC4.lean` | Theorem 3(a) finite form and the 9-pattern / constant core of 3(b) |
| `GrokEH2/MiyaAge.lean` | Pointwise `u_x` threshold |
| `GrokEH2/AlexPerHistory.lean` | Per-history mass bound and the aggregate-unary counterexample |
