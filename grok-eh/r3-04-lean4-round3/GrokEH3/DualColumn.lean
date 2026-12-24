/-
Exact dual column bound on the original R35 optimizer.

The dual of the no-deletion repair LP imposes
`∑_{J ∋ x} α_J ≤ m_x / w_x`. Exterior incidence is a subsum of that sum, so
it obeys the same bound. Averaging by the dual mass `L` and scaling by
`L_* ≤ L` produces the ordinary tester column `≤ m_v / L ≤ m_v / L_*`.
-/
import Mathlib.Basic.Real.Basic
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Finset.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.DualColumn

variable {V : Type*} [DecidableEq V]
variable {κ : Type*} [Fintype κ]

/-- Dual incidence of a vertex in a finite packet family. -/
def incidence (packets : κ → Finset V) (α : κ → ℝ) (x : V) : ℝ :=
  ∑ k, α k * (if x ∈ packets k then (1 : ℝ) else 0)

/-- Exterior incidence: packets that contain `x` outside the repair set `C`. -/
def exteriorIncidence (packets : κ → Finset V) (α : κ → ℝ) (C : Finset V) (x : V) : ℝ :=
  ∑ k, α k * (if x ∈ packets k \ C then (1 : ℝ) else 0)

theorem exterior_le_incidence
    (packets : κ → Finset V) (α : κ → ℝ) (C : Finset V) (x : V)
    (hα : ∀ k, 0 ≤ α k) :
    exteriorIncidence packets α C x ≤ incidence packets α x := by
  refine sum_le_sum ?_
  intro k _
  have hαk := hα k
  by_cases hx : x ∈ packets k \ C
  · have hx' : x ∈ packets k := (mem_sdiff.1 hx).1
    simp [hx, hx']
  · by_cases hx' : x ∈ packets k
    · simp [hx, hx']
      exact hαk
    · simp [hx, hx']

/-- Dual feasibility implies the exact exterior column `≤ m_x / w_x`. -/
theorem exterior_column_le
    (packets : κ → Finset V) (α : κ → ℝ) (C : Finset V)
    (m w : V → ℝ) (x : V)
    (hα : ∀ k, 0 ≤ α k)
    (hdual : incidence packets α x ≤ m x / w x) :
    exteriorIncidence packets α C x ≤ m x / w x :=
  le_trans (exterior_le_incidence packets α C x hα) hdual

/-- Averaging a dual column by the total mass `L`. -/
theorem averaged_column_le
    {col mass L : ℝ} (hL : 0 < L) (hcol : col ≤ mass) :
    col / L ≤ mass / L :=
  div_le_div_of_nonneg_right hcol (le_of_lt hL)

/-- Ordinary tester column after scaling by `L_* ≤ L`:
`m_v / L ≤ m_v / L_*`. -/
theorem ordinary_column_le_Lstar
    {mv L Lstar : ℝ} (hmv : 0 ≤ mv) (hLstar : 0 < Lstar) (hL : Lstar ≤ L) :
    mv / L ≤ mv / Lstar := by
  have hLpos : 0 < L := lt_of_lt_of_le hLstar hL
  exact div_le_div_of_nonneg_left hmv hLstar hL

/-- Combined tester-column chain used in the R151-to-R35 transfer:
exterior dual incidence `≤ m_v / w_v`, ordinary column `≤ m_v / L`, and
`L_* ≤ L` yields ordinary column `≤ m_v / L_*`. The factor `1/w_v` is the
native weight; the ordinary column quoted in R2-1(4) is the unweighted form
`m_v / L` after the native normalisation of R84 §4. -/
theorem tester_column_chain
    {mv L Lstar col : ℝ}
    (hmv : 0 ≤ mv) (hLstar : 0 < Lstar) (hL : Lstar ≤ L)
    (hcol : col ≤ mv / L) :
    col ≤ mv / Lstar :=
  le_trans hcol (ordinary_column_le_Lstar hmv hLstar hL)

/-- Tag-relative cap: after the same scaling, 
`Q(r,v) ≤ f(r) m_v / (L max(w_x, w_v)) ≤ f(r) m_v / (L_* max(w_x, w_v))`. -/
theorem tag_relative_cap
    {fr mv L Lstar maxw Q : ℝ}
    (hfr : 0 ≤ fr) (hmv : 0 ≤ mv) (hmax : 0 < maxw)
    (hLstar : 0 < Lstar) (hL : Lstar ≤ L)
    (hQ : Q ≤ fr * mv / (L * maxw)) :
    Q ≤ fr * mv / (Lstar * maxw) := by
  have hnum : 0 ≤ fr * mv := mul_nonneg hfr hmv
  have hdenL : 0 < L * maxw := mul_pos (lt_of_lt_of_le hLstar hL) hmax
  have hdenS : 0 < Lstar * maxw := mul_pos hLstar hmax
  have hcmp : fr * mv / (L * maxw) ≤ fr * mv / (Lstar * maxw) :=
    div_le_div_of_nonneg_left hnum hdenS (mul_le_mul_of_nonneg_right hL (le_of_lt hmax))
  exact le_trans hQ hcmp

end GrokEH3.DualColumn
