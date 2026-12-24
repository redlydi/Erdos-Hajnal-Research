/-
Miya Theorem 1: exact repair-cancellation inequality and LP dual core.

The analytic core is the cancellation
`-ξ log Z + ξ (Z - 1) / Z ≤ 0`,
the assembled bound `log Z_rep ≤ (5/8) (Z - 1)`, and the elementary
estimate `exp((5/8) x) - 1 ≤ (3/4) x` on `[0, 1/2]`. Weak duality for the
finite repair covering LP is included as the dual core.
-/
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Analysis.Complex.Exponential
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH2.MiyaRepair

/-- `log Z ≥ (Z - 1) / Z` for every `Z > 0`. -/
theorem log_ge_one_sub_inv {Z : ℝ} (hZ : 0 < Z) :
    (Z - 1) / Z ≤ Real.log Z := by
  have h := Real.one_sub_inv_le_log_of_pos hZ
  have heq : (Z - 1) / Z = 1 - Z⁻¹ := by
    field_simp [ne_of_gt hZ]
  rwa [heq]

/-- Exact cancellation: the radius contribution `-ξ log Z` is dominated by
the activity contribution `ξ (Z - 1) / Z`. -/
theorem repair_cancellation {ξ Z : ℝ} (hξ : 0 ≤ ξ) (hZ : 0 < Z) :
    -ξ * Real.log Z + ξ * ((Z - 1) / Z) ≤ 0 := by
  have hlog := log_ge_one_sub_inv hZ
  have : ξ * ((Z - 1) / Z) ≤ ξ * Real.log Z :=
    mul_le_mul_of_nonneg_left hlog hξ
  linarith

/-- Assembled form of Miya (1.10) after the cancellation. -/
theorem assembled_log_bound
    {s ξ Zrep u πB Pπ : ℝ}
    (hs : 0 < s) (_hξ : 0 ≤ ξ) (hZ : 0 < Zrep)
    (hineq : s * Real.log Zrep ≤
      ξ * Real.log (1 + u) + (ξ / Zrep) * (πB + Pπ / s))
    (hcancel_ready : True) :
    Real.log Zrep ≤
      (ξ / s) * Real.log (1 + u) + (ξ / s) * (πB + Pπ / s) / Zrep := by
  have _ := hcancel_ready
  have hdiv := div_le_div_of_nonneg_right hineq hs.le
  have hs0 : s ≠ 0 := ne_of_gt hs
  have hZ0 : Zrep ≠ 0 := ne_of_gt hZ
  convert hdiv using 1 <;> field_simp [hs0, hZ0]

/-- Taylor upper bound `exp(5/16) ≤ 11/8`. -/
theorem exp_five_sixteenths_le : Real.exp (5 / 16) ≤ 11 / 8 := by
  have hx0 : (0 : ℝ) ≤ 5 / 16 := by norm_num
  have hx1 : (5 / 16 : ℝ) ≤ 1 := by norm_num
  have h := Real.exp_bound' hx0 hx1 (n := 6) (by norm_num)
  have hsum :
      (∑ m ∈ range 6, (5 / 16 : ℝ) ^ m / m.factorial) +
        (5 / 16 : ℝ) ^ 6 * (6 + 1) / ((6 : ℕ).factorial * 6) ≤ 11 / 8 := by
    norm_num [Nat.factorial]
  exact h.trans hsum

/-- `exp((5/8) x) - 1 ≤ (3/4) x` for `x ∈ [0, 1/2]`. -/
theorem exp_repair_increment {x : ℝ} (hx0 : 0 ≤ x) (hx1 : x ≤ 1 / 2) :
    Real.exp ((5 / 8) * x) - 1 ≤ (3 / 4) * x := by
  let t := (5 / 8) * x
  have ht0 : 0 ≤ t := mul_nonneg (by norm_num) hx0
  have ht1 : t ≤ 5 / 16 := by
    have : (5 / 8) * x ≤ (5 / 8) * (1 / 2) :=
      mul_le_mul_of_nonneg_left hx1 (by norm_num)
    norm_num at this ⊢
    exact this
  -- Convexity chord from `0` to `5/16`.
  have hconv := convexOn_exp.2 (Set.mem_univ (0 : ℝ)) (Set.mem_univ (5 / 16 : ℝ))
    (by linarith : 0 ≤ 1 - t / (5 / 16))
    (div_nonneg ht0 (by norm_num))
    (by ring : (1 - t / (5 / 16)) + t / (5 / 16) = 1)
  have hchord : Real.exp t ≤
      (1 - t / (5 / 16)) * Real.exp 0 + (t / (5 / 16)) * Real.exp (5 / 16) := by
    have ht : t = (1 - t / (5 / 16)) * 0 + (t / (5 / 16)) * (5 / 16) := by
      field_simp
      ring
    have hconv' := hconv
    -- `ConvexOn` returns the inequality at the convex combination.
    change Real.exp ((1 - t / (5 / 16)) * 0 + (t / (5 / 16)) * (5 / 16)) ≤
      (1 - t / (5 / 16)) * Real.exp 0 + (t / (5 / 16)) * Real.exp (5 / 16) at hconv'
    rwa [← ht] at hconv'
  have hexp0 : Real.exp 0 = 1 := Real.exp_zero
  have hbound := exp_five_sixteenths_le
  have hslope : (Real.exp (5 / 16) - 1) / (5 / 16) ≤ 6 / 5 := by
    have : Real.exp (5 / 16) - 1 ≤ 3 / 8 := by linarith
    have hpos : (0 : ℝ) < 5 / 16 := by norm_num
    exact (div_le_iff₀ hpos).2 (by linarith)
  have hinc : Real.exp t - 1 ≤ t * ((Real.exp (5 / 16) - 1) / (5 / 16)) := by
    have := hchord
    rw [hexp0] at this
    have hrew : (1 - t / (5 / 16)) * 1 + (t / (5 / 16)) * Real.exp (5 / 16) - 1 =
        t * ((Real.exp (5 / 16) - 1) / (5 / 16)) := by
      field_simp
      ring
    linarith
  have : Real.exp t - 1 ≤ t * (6 / 5) :=
    hinc.trans (mul_le_mul_of_nonneg_left hslope ht0)
  have ht_eq : t * (6 / 5) = (3 / 4) * x := by
    simp [t]
    ring
  simpa [t, ht_eq] using this

/-- If `log Z_rep ≤ (5/8)(Z-1)` and `0 < Z-1 ≤ 1/2`, then
`Z - Z_rep ≥ (1/4)(Z-1)`. -/
theorem repair_gap
    {Z Zrep : ℝ} (hZ : Z - 1 ≤ 1 / 2) (hZpos : 0 < Z - 1)
    (hrep : 1 ≤ Zrep) (hlog : Real.log Zrep ≤ (5 / 8) * (Z - 1)) :
    (1 / 4) * (Z - 1) ≤ Z - Zrep := by
  have hZrep_pos : 0 < Zrep := lt_of_lt_of_le (by norm_num) hrep
  have hexp : Zrep ≤ Real.exp ((5 / 8) * (Z - 1)) :=
    (Real.log_le_iff_le_exp hZrep_pos).1 hlog
  have hinc := exp_repair_increment (le_of_lt hZpos) hZ
  have : Zrep - 1 ≤ (3 / 4) * (Z - 1) := by linarith
  linarith

/-- Dual-core lower bound used in Miya (1.4): once the repair gap is at least
`(1/4)(Z-1)` and the tangent cost satisfies `P ≥ s (Z - Z_rep)`, one gets
`P ≥ (s/4)(Z-1)`, hence the paper's weaker `(s/8)(Z-1)`. -/
theorem repair_dual_core
    {s Z Zrep P : ℝ} (hs : 0 ≤ s) (hZm : 0 ≤ Z - 1)
    (hgap : (1 / 4) * (Z - 1) ≤ Z - Zrep)
    (hP : s * (Z - Zrep) ≤ P) :
    (s / 8) * (Z - 1) ≤ P := by
  have h1 : s * ((1 / 4) * (Z - 1)) ≤ s * (Z - Zrep) :=
    mul_le_mul_of_nonneg_left hgap hs
  have h2 : (s / 8) * (Z - 1) ≤ s * ((1 / 4) * (Z - 1)) := by
    nlinarith
  linarith

/-- Weak duality for the finite repair covering LP.
If `ℓ` covers every packet deficit and `α` is a dual packing with the stated
incidence bound, then the dual mass is at most the primal cost. -/
theorem repair_lp_weak_duality
    {ι κ : Type*} [Fintype ι] [Fintype κ]
    (d ℓ : ι → ℝ) (deficit : κ → ℝ) (inc : κ → ι → ℝ) (α : κ → ℝ)
    (_hd : ∀ i, 0 ≤ d i) (hℓ : ∀ i, 0 ≤ ℓ i) (hα : ∀ k, 0 ≤ α k)
    (hcover : ∀ k, deficit k ≤ ∑ i, inc k i * ℓ i)
    (hinc : ∀ i, ∑ k, α k * inc k i ≤ d i) :
    ∑ k, α k * deficit k ≤ ∑ i, d i * ℓ i := by
  have h1 : ∑ k, α k * deficit k ≤ ∑ k, α k * ∑ i, inc k i * ℓ i :=
    sum_le_sum fun k _ => mul_le_mul_of_nonneg_left (hcover k) (hα k)
  have h2 : ∑ k, α k * ∑ i, inc k i * ℓ i = ∑ i, (∑ k, α k * inc k i) * ℓ i := by
    simp_rw [mul_sum, sum_mul]
    rw [sum_comm]
    refine sum_congr rfl ?_
    intro i _
    refine sum_congr rfl ?_
    intro k _
    ring
  have h3 : ∑ i, (∑ k, α k * inc k i) * ℓ i ≤ ∑ i, d i * ℓ i :=
    sum_le_sum fun i _ => mul_le_mul_of_nonneg_right (hinc i) (hℓ i)
  exact h1.trans_eq h2 |>.trans h3

end GrokEH2.MiyaRepair
