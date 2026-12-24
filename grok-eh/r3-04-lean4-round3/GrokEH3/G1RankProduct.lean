/-
Theorem G1-1: robust 3-block rank-product sub-additivity on exact R35.

The algebraic core is the two-case estimate (G1.2). Lemma 2.1's elementary
comparisons `r - 1 - log r ≥ r/4` for `r ≥ 4` and `log(r/R) ≤ r/(e R)` are
the thinning estimates.
-/
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Analysis.SpecialFunctions.Exp
import Mathlib.Analysis.Complex.ExponentialBounds
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Positivity

namespace GrokEH3.G1RankProduct

/-- `min(x,y)/(x y) = 1 / max(x,y)` for positive prices. -/
theorem min_div_mul_eq_inv_max {x y : ℝ} (hx : 0 < x) (hy : 0 < y) :
    min x y / (x * y) = 1 / max x y := by
  rcases le_total x y with h | h
  · rw [min_eq_left h, max_eq_right h]
    field_simp [ne_of_gt hx, ne_of_gt hy]
  · rw [min_eq_right h, max_eq_left h]
    field_simp [ne_of_gt hx, ne_of_gt hy]

/-- Pairwise merge: feasible union after deletion of cost at most `ε`. -/
theorem pairwise_merge_bound
    {αA αB del ε : ℝ} (hfeas : αA + αB - del ≤ 1) (hdel : del ≤ ε) :
    αA + αB ≤ 1 + ε := by
  linarith

/-- Same-sign case of G1-1. -/
theorem three_block_same_sign
    {αX αY αW ωX ωY ωW ε1 ε2 ε3 : ℝ}
    (hαW : αW ≤ 1)
    (hωW0 : 0 ≤ ωW) (hωX0 : 0 ≤ ωX)
    (hε1 : 0 ≤ ε1)
    (hsumα : αX + αY ≤ 1 + ε1)
    (hX : ωX + ωW ≤ 1 + ε2)
    (hY : ωY + ωW ≤ 1 + ε3)
    (hαX0 : 0 ≤ αX) (hαY0 : 0 ≤ αY) :
    αX * ωX + αY * ωY + αW * ωW ≤ (1 + ε1) * (1 + max ε2 ε3) := by
  set M := 1 + max ε2 ε3
  have hMX : ωX ≤ M - ωW := by
    have : ωX ≤ 1 + ε2 - ωW := by linarith
    have : ε2 ≤ max ε2 ε3 := le_max_left _ _
    linarith
  have hMY : ωY ≤ M - ωW := by
    have : ωY ≤ 1 + ε3 - ωW := by linarith
    have : ε3 ≤ max ε2 ε3 := le_max_right _ _
    linarith
  have hres : 0 ≤ M - ωW := le_trans hωX0 hMX
  have h1 : αX * ωX + αY * ωY ≤ (αX + αY) * (M - ωW) := by
    have := mul_le_mul_of_nonneg_left hMX hαX0
    have := mul_le_mul_of_nonneg_left hMY hαY0
    linarith
  have h2 : (αX + αY) * (M - ωW) ≤ (1 + ε1) * (M - ωW) :=
    mul_le_mul_of_nonneg_right hsumα hres
  have h3 : αW * ωW ≤ ωW := by
    simpa using mul_le_mul_of_nonneg_right hαW hωW0
  have h4 : (1 + ε1) * (M - ωW) + ωW ≤ (1 + ε1) * M := by
    nlinarith
  linarith

/-- Opposite-sign case of G1-1. -/
theorem three_block_opposite
    {αX αY αW ωX ωY ωW ε1 ε2 ε3 : ℝ}
    (hωYle : ωY ≤ 1)
    (hαY0 : 0 ≤ αY)
    (hαX0 : 0 ≤ αX) (_hαW0 : 0 ≤ αW)
    (hε2 : 0 ≤ ε2)
    (hsumω : ωX + ωW ≤ 1 + ε2)
    (hXY : αX + αY ≤ 1 + ε1)
    (hWY : αW + αY ≤ 1 + ε3)
    (hωX0 : 0 ≤ ωX) (hωW0 : 0 ≤ ωW) :
    αX * ωX + αW * ωW + αY * ωY ≤ (1 + max ε1 ε3) * (1 + ε2) := by
  set M := 1 + max ε1 ε3
  have hMX : αX ≤ M - αY := by
    have : αX ≤ 1 + ε1 - αY := by linarith
    have : ε1 ≤ max ε1 ε3 := le_max_left _ _
    linarith
  have hMW : αW ≤ M - αY := by
    have : αW ≤ 1 + ε3 - αY := by linarith
    have : ε3 ≤ max ε1 ε3 := le_max_right _ _
    linarith
  have hres : 0 ≤ M - αY := le_trans hαX0 hMX
  have h1 : αX * ωX + αW * ωW ≤ (M - αY) * (ωX + ωW) := by
    have hx := mul_le_mul_of_nonneg_right hMX hωX0
    have hw := mul_le_mul_of_nonneg_right hMW hωW0
    linarith
  have h2 : (M - αY) * (ωX + ωW) ≤ (M - αY) * (1 + ε2) :=
    mul_le_mul_of_nonneg_left hsumω hres
  have h3 : αY * ωY ≤ αY * 1 := mul_le_mul_of_nonneg_left hωYle hαY0
  have h4 : (M - αY) * (1 + ε2) + αY ≤ M * (1 + ε2) := by
    nlinarith
  linarith

/-- Lemma 2.1: `r - 1 - log r ≥ r/4` for `r ≥ 4`. -/
theorem thinning_gap {r : ℝ} (hr : 4 ≤ r) :
    r / 4 ≤ r - 1 - Real.log r := by
  have hrpos : 0 < r := by linarith
  have htan : Real.log r ≤ Real.log 4 + (r - 4) / 4 := by
    have hdiv : Real.log (r / 4) = Real.log r - Real.log 4 :=
      Real.log_div (ne_of_gt hrpos) (by norm_num)
    have : Real.log (r / 4) ≤ r / 4 - 1 := by
      have := Real.log_le_sub_one_of_pos (div_pos hrpos (by norm_num : (0 : ℝ) < 4))
      linarith
    linarith
  have hlog4_le_two : Real.log 4 ≤ 2 := by
    have h2 : Real.log 2 < 0.6931471808 := Real.log_two_lt_d9
    have : (4 : ℝ) = 2 ^ 2 := by norm_num
    rw [this, Real.log_pow]
    norm_num
    linarith
  have : Real.log 4 + (r - 4) / 4 ≤ (3 / 4) * r - 1 := by linarith
  have hgoal : Real.log r ≤ (3 / 4) * r - 1 := le_trans htan this
  linarith

/-- Lemma 2.1 tail: `log(r/R) ≤ r/(e R)`. -/
theorem log_ratio_le_div_e {r R : ℝ} (hr : 0 < r) (hR : 0 < R) :
    Real.log (r / R) ≤ r / (Real.exp 1 * R) := by
  set t := r / R
  have ht : 0 < t := div_pos hr hR
  have hmain : Real.log t ≤ t / Real.exp 1 := by
    have h := Real.log_le_sub_one_of_pos (div_pos ht (Real.exp_pos 1))
    have : Real.log (t / Real.exp 1) = Real.log t - 1 := by
      rw [Real.log_div (ne_of_gt ht) (ne_of_gt (Real.exp_pos 1)), Real.log_exp]
    linarith
  have : t / Real.exp 1 = r / (Real.exp 1 * R) := by
    have htR : t * R = r := by
      simp [t]
      field_simp [ne_of_gt hR]
    field_simp [ne_of_gt hR, ne_of_gt (Real.exp_pos 1)]
    rw [htR]
  linarith

end GrokEH3.G1RankProduct
