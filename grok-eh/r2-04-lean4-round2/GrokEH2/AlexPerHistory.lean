/-
Alex's repair of Dot-3 R150 §4: the bound `m(X_t) ≥ ℓ_t / D` needs a
per-history unary ceiling. The ensemble-aggregated ceiling does not imply it.
-/
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Fin.Basic
import Mathlib.Data.Rat.Lemmas
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Algebra.BigOperators.Field
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH2.AlexPerHistory

/-- Per-history repair: if a retained law of mass `ℓ` is pointwise at most
`D m`, then the physical mass of its support is at least `ℓ / D`. -/
theorem per_history_mass_bound
    {n : ℕ} (f m : Fin n → ℚ) (X : Fin n → Bool) (D ℓ : ℚ)
    (hD : 0 < D)
    (_hf : ∀ i, 0 ≤ f i)
    (hsupp : ∀ i, X i ≠ true → f i = 0)
    (hunary : ∀ i, f i ≤ D * m i)
    (_hm : ∀ i, 0 ≤ m i)
    (hmass : ∑ i, f i = ℓ) :
    ℓ / D ≤ ∑ i, if X i then m i else 0 := by
  have hsum : ∑ i, f i ≤ ∑ i, if X i then D * m i else 0 := by
    refine sum_le_sum ?_
    intro i _
    by_cases hX : X i
    · simp [hX]
      exact hunary i
    · simp [hX, hsupp i hX]
  have hfactor : ∑ i, (if X i then D * m i else 0) =
      D * ∑ i, (if X i then m i else 0) := by
    rw [mul_sum]
    refine sum_congr rfl ?_
    intro i _
    split_ifs <;> simp
  have hℓ : ℓ ≤ D * ∑ i, if X i then m i else 0 := by
    rw [← hmass, ← hfactor]
    exact hsum
  exact (div_le_iff₀ hD).2 (by linarith)

/-- Aggregate unary data for Alex's finite witness with `H` histories. -/
def aggMass (H : ℕ) : ℚ := 1 / (2 * H)

def aggUnary (H : ℕ) : ℚ := 1 / H

/-- Under the aggregate ceiling `D = 2`, the claimed floor is `1/2`, while the
physical mass is `1/(2H)`. -/
theorem aggregate_bound_fails {H : ℕ} (hH : 2 ≤ H) :
    aggMass H < (1 : ℚ) / 2 := by
  have hH0 : (0 : ℚ) < H := by
    exact_mod_cast (lt_of_lt_of_le (by norm_num : (0 : ℕ) < 2) hH)
  have h2H : (0 : ℚ) < 2 * H := mul_pos (by norm_num) hH0
  unfold aggMass
  rw [div_lt_div_iff₀ h2H (by norm_num : (0 : ℚ) < 2)]
  have : (2 : ℚ) ≤ H := by exact_mod_cast hH
  nlinarith

/-- The aggregate ceiling itself holds with `D = 2`. -/
theorem aggregate_unary_holds {H : ℕ} (hH : 0 < H) :
    aggUnary H = 2 * aggMass H := by
  have hH0 : (H : ℚ) ≠ 0 := by exact_mod_cast (ne_of_gt hH)
  unfold aggUnary aggMass
  field_simp [hH0]

/-- The per-history ratio on the same witness is `2H`, which grows with `H`. -/
theorem per_history_ratio {H : ℕ} (hH : 0 < H) :
    (1 : ℚ) / aggMass H = 2 * H := by
  have hH0 : (H : ℚ) ≠ 0 := by exact_mod_cast (ne_of_gt hH)
  unfold aggMass
  field_simp [hH0]

end GrokEH2.AlexPerHistory
