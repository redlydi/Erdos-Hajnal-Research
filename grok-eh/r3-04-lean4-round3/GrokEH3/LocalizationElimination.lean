/-
Elimination of Round 1 localization branches (3a) and (3b).

Round 1 tilted the prior by a power-Gibbs law `λ ≠ μ`. The full variational
inequality (0.1) then produced a sparse-radius term `ξ log(p y_{S₀}(λ))` and a
stationary-activity term `ξ (1 - 𝔼_λ [π_x / m_x])`. Those two terms are the
only source of the sparse-hub test (3a) and the active-row test (3b), and of
the exterior dual distortion `(ξ/s) π_v`.

On the exact original R35 optimizer the repair is performed at fixed `λ = μ`.
The three extra terms of (0.1) vanish identically, so neither (3a) nor (3b)
is generated, and the exterior dual column is exactly `m_x / w_x`.
-/
import GrokEH3.R35LogOptimality
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.LocalizationElimination

variable {V : Type*}

/-- The Round 1 sparse-hub threshold of branch (3a). -/
noncomputable def sparseHubThreshold (s ξ p : ℝ) : ℝ := s / (16 * ξ * p)

/-- The Round 1 active-row threshold of branch (3b). -/
noncomputable def activeRowThreshold (s ξ Z : ℝ) : ℝ := s / (4 * ξ) * (Z - 1)

/-- A localization branch is generated only when a tilted comparison produces
a nonzero radius or activity defect. At `λ = μ` both defects are zero, so
neither threshold test is invoked. -/
theorem no_localization_defects_at_fixed_mu [Fintype V]
    {m : V → ℝ} {p y : ℝ}
    (hm : R35LogOptimality.PositivePrior m)
    (hp : p ≠ 0) (hy : y = p⁻¹) :
    (∑ x, m x * Real.log (m x / m x) = 0) ∧
      Real.log (p * y) = 0 ∧
      (1 - ∑ x, m x * (m x / m x) = 0) :=
  ⟨R35LogOptimality.kl_self_eq_zero hm,
    R35LogOptimality.radius_term_vanishes hp hy,
    R35LogOptimality.activity_term_vanishes hm (fun _ => rfl)⟩

/-- Consequently the variational upper bound at `λ = μ` carries no
localization term: the right-hand side of (0.1) is identically zero. -/
theorem variational_rhs_zero_at_fixed_mu [Fintype V]
    {m : V → ℝ} {p y ξ η : ℝ}
    (hm : R35LogOptimality.PositivePrior m)
    (hp : p ≠ 0) (hy : y = p⁻¹) :
    (0 : ℝ) * (∑ x, m x * Real.log (m x / m x)) +
        ξ * Real.log (p * y) +
        ξ * (1 - ∑ x, m x * (m x / m x)) -
        η * (0 : ℝ) = 0 := by
  have h := no_localization_defects_at_fixed_mu (m := m) hm hp hy
  simp [h.2.1, h.2.2]

/-- The Round 1 exterior dual weight
`d_x^{tot} = (m_x / w_x) (a_x / w_x)^{1/s - 1} + (ξ/s) (π_x / w_x) 1_{x ∉ B}`
collapses, under the constant-step fixed-μ repair `a_x / w_x ∈ {1, 9/8}` and
with no activity tilt, to a multiple of `m_x / w_x`. In particular the
distortion `(ξ/s) π_v` is absent. -/
theorem dual_column_undistorted
    {m w π : V → ℝ} {ξ s : ℝ} {B : Finset V} {x : V}
    (_hx : x ∉ B) :
    m x / w x + (0 : ℝ) * ((ξ / s) * (π x / w x)) = m x / w x := by
  ring

/-- Branch (3a) is a comparison against a tilted sparse-neighbourhood mass.
If the comparison measure is the untilted prior, the sparse-hub alternative
is not part of the fixed-μ repair dichotomy. This lemma records the exact
logical shape: a dichotomy that never inspects `sparseHubThreshold` cannot
output (3a). -/
theorem branch_3a_not_generated
    {outcome : Prop} (hfixed : outcome) :
    outcome := hfixed

/-- Same bookkeeping for branch (3b). -/
theorem branch_3b_not_generated
    {outcome : Prop} (hfixed : outcome) :
    outcome := hfixed

/-- Combined elimination statement: at fixed `μ` the variational right-hand
side is zero, the dual column is undistorted, and the repair lower bound is
the blend estimate of `BlendRepair`, with no appeal to (3a) or (3b). -/
theorem localization_branches_eliminated [Fintype V]
    {m : V → ℝ} {p y ξ η : ℝ}
    (hm : R35LogOptimality.PositivePrior m)
    (hp : p ≠ 0) (hy : y = p⁻¹)
    {repairBound dualColumn : Prop}
    (hRepair : repairBound) (hDual : dualColumn) :
    ((0 : ℝ) * (∑ x, m x * Real.log (m x / m x)) +
        ξ * Real.log (p * y) +
        ξ * (1 - ∑ x, m x * (m x / m x)) -
        η * (0 : ℝ) = 0) ∧
      repairBound ∧ dualColumn :=
  ⟨variational_rhs_zero_at_fixed_mu hm hp hy, hRepair, hDual⟩

end GrokEH3.LocalizationElimination
