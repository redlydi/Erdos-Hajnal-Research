# Round 3 Lean audit

**General Erdős–Hajnal: OPEN.**  
**Strict Overlap: OPEN.**  
**Narrow-Role Width: OPEN.**

This folder formalizes the structural and analytic cores listed in `README.md`. It does not prove Erdős–Hajnal.

## What is proved

- Fixed-μ LOG optimality `(0.2)`, including the linear moment bound obtained from maximality and convexity.
- Hereditary clamping of the no-deletion repair LP.
- The R84 §4 blend and Miya's tangent bound `P ≥ μ(C) log(17/16) > μ(C)/17`.
- The dual-mass chain `L ≥ 32 c_k a₀ / (51 U) ≥ c_k a₀ / (2U)`.
- Vanishing of the KL, radius, and activity defects at `λ = μ`, which is the structural reason branches `(3a)` and `(3b)` are not generated.
- Exact dual column `≤ m_v / L_*`.
- Repaired U3 constants `c_k = (200(k-1))^{-4k}` and `J_k = k(k+1)2^{k_roots}`.
- Theorem G1-1, both sign cases.
- Miya Theorem R2-3, the prime guard-cell modular obstruction.
- Kai Theorem R2-1, the vacuum of the G1 trigger, and the `μ_*(p)` identity.
- Local 2 Theorem 1.2, exact `θ`-cancellation.
- Alex's repairs `S ≤ 1/20000` and `r ≤ 1/8`.

## Scope

The formal statements keep the source hypotheses. External inputs, such as primality of a minimal counterexample or the R35 stationarity and comparison inequalities, appear as explicit hypotheses. The correspondence is recorded in `CORRESPONDENCE.md`.

`./compile.sh` exits with `ALL_ROUND3_MODULES_CHECKED` under `-DwarningAsError=true`, with zero `sorry`, zero `admit`, and zero extra axioms.
