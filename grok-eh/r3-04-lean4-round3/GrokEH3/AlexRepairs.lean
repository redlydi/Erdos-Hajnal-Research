/-
Alex's Round 2 repairs of Dot-3 R150 and Miya Round 1 Theorem 1.

R150 temperature: `S = 1/100` violates `S · D_128 ≤ 1/128` with
`D_128 = 14 + 200 log 2 + 2 log 5`. The repair `S ≤ 1/20000` restores
(T1)–(T3).

Miya radius: `r ≤ 1/4` permits `Z - 1 = 1`, at which
`exp(5/8) - 1 > 3/4`. The repair `r ≤ 1/8` forces `Z - 1 ≤ 1/2` and
`exp(5/16) - 1 < 3/8`.
-/
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Analysis.Complex.Exponential
import Mathlib.Analysis.Complex.ExponentialBounds
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.AlexRepairs

/-- Coarse but rigorous upper bound `log 2 < 7/10`. -/
theorem log_two_lt_seven_tenths : Real.log 2 < 7 / 10 := by
  have h := Real.log_two_lt_d9
  linarith

/-- Coarse lower bound `log 2 > 69/100`. -/
theorem log_two_gt_sixty_nine : (69 / 100 : ℝ) < Real.log 2 := by
  have h := Real.log_two_gt_d9
  linarith

/-- Taylor lower bound for `exp`. -/
theorem exp_ge_taylor (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    ∑ m ∈ range n, x ^ m / m.factorial ≤ Real.exp x :=
  Real.sum_le_exp_of_nonneg hx n

/-- `log 5 < 161/100`, via `5 < exp(161/100)`. -/
theorem log_five_lt : Real.log 5 < 161 / 100 := by
  have hpos : (0 : ℝ) < 5 := by norm_num
  rw [Real.log_lt_iff_lt_exp hpos]
  have h := exp_ge_taylor (161 / 100) (by norm_num) 10
  have hsum :
      (5 : ℝ) < ∑ m ∈ range 10, (161 / 100 : ℝ) ^ m / m.factorial := by
    norm_num [Nat.factorial]
  exact lt_of_lt_of_le hsum h

/-- `log 5 > 16/10`. -/
theorem log_five_gt : (16 / 10 : ℝ) < Real.log 5 := by
  have hpos : (0 : ℝ) < 5 := by norm_num
  rw [Real.lt_log_iff_exp_lt hpos]
  -- `exp(1.6) < 5`. Use the Round 2 style remainder bound.
  -- `8/5 > 1`, so split `exp(8/5) = exp(1) * exp(3/5)`.
  have hsplit : Real.exp (8 / 5) = Real.exp 1 * Real.exp (3 / 5) := by
    rw [← Real.exp_add]; ring_nf
  have he1 : Real.exp 1 < 2.7182818286 := Real.exp_one_lt_d9
  have h35 := Real.exp_bound' (x := (3 / 5 : ℝ)) (by norm_num) (by norm_num)
    (n := 8) (by norm_num)
  have hsum :
      (∑ m ∈ range 8, (3 / 5 : ℝ) ^ m / m.factorial) +
        (3 / 5 : ℝ) ^ 8 * (8 + 1) / ((8 : ℕ).factorial * 8) < 1.8222 := by
    norm_num [Nat.factorial]
  have hexp35 : Real.exp (3 / 5) < 1.8222 := lt_of_le_of_lt h35 hsum
  have : Real.exp (8 / 5) < 2.7182818286 * 1.8222 := by
    rw [hsplit]
    exact mul_lt_mul he1 (le_of_lt hexp35) (Real.exp_pos _) (by norm_num)
  have : (2.7182818286 : ℝ) * 1.8222 < 5 := by norm_num
  linarith

/-- `log 3 < 11/10`. -/
theorem log_three_lt : Real.log 3 < 11 / 10 := by
  have hpos : (0 : ℝ) < 3 := by norm_num
  rw [Real.log_lt_iff_lt_exp hpos]
  have h := exp_ge_taylor (11 / 10) (by norm_num) 8
  have hsum : (3 : ℝ) < ∑ m ∈ range 8, (11 / 10 : ℝ) ^ m / m.factorial := by
    norm_num [Nat.factorial]
  exact lt_of_lt_of_le hsum h

/-- `log 3 > 1`. -/
theorem log_three_gt : (1 : ℝ) < Real.log 3 := by
  have hpos : (0 : ℝ) < 3 := by norm_num
  rw [Real.lt_log_iff_exp_lt hpos]
  have := Real.exp_one_lt_d9
  linarith

/-- The R150 constant `D_128 = 14 + 200 log 2 + 2 log 5`. -/
noncomputable def D128 : ℝ := 14 + 200 * Real.log 2 + 2 * Real.log 5

theorem D128_lt : D128 < 156 := by
  have h2 := Real.log_two_lt_d9
  have h5 := log_five_lt
  simp [D128]
  linarith

theorem D128_gt : (155 : ℝ) < D128 := by
  have h2 := Real.log_two_gt_d9
  have h5 := log_five_gt
  simp [D128]
  linarith

/-- Failure of the unrepaired temperature: `S = 1/100` violates (T3). -/
theorem S_one_hundred_fails :
    (1 / 100 : ℝ) * D128 > 1 / 128 := by
  have h := D128_gt
  have : (1 / 100 : ℝ) * 155 > 1 / 128 := by norm_num
  nlinarith

/-- Repaired temperature satisfies (T1). -/
theorem S_repair_T1 : (1 / 20000 : ℝ) ≤ 1 / 100 := by norm_num

/-- Repaired temperature satisfies (T3): `S · D_128 ≤ 1/128`. -/
theorem S_repair_T3 :
    (1 / 20000 : ℝ) * D128 ≤ 1 / 128 := by
  have h := D128_lt
  have : (1 / 20000 : ℝ) * 156 ≤ 1 / 128 := by norm_num
  nlinarith

/-- Repaired temperature satisfies (T2):
`S (log 3 + 28 log 2) ≤ log(4/3)`. -/
theorem S_repair_T2 :
    (1 / 20000 : ℝ) * (Real.log 3 + 28 * Real.log 2) ≤ Real.log (4 / 3) := by
  have hL : Real.log 3 + 28 * Real.log 2 < 11 / 10 + 28 * (7 / 10) := by
    have := log_three_lt
    have := log_two_lt_seven_tenths
    linarith
  have hLHS : (1 / 20000 : ℝ) * (Real.log 3 + 28 * Real.log 2) <
      (1 / 20000) * (11 / 10 + 28 * (7 / 10)) :=
    mul_lt_mul_of_pos_left hL (by norm_num)
  have hnum : (1 / 20000 : ℝ) * (11 / 10 + 28 * (7 / 10)) < 1 / 500 := by
    norm_num
  have hlog : (1 / 500 : ℝ) < Real.log (4 / 3) := by
    have hpos : (0 : ℝ) < 4 / 3 := by norm_num
    rw [Real.lt_log_iff_exp_lt hpos]
    have hx0 : (0 : ℝ) ≤ 1 / 500 := by norm_num
    have hx1 : (1 / 500 : ℝ) ≤ 1 := by norm_num
    have h := Real.exp_bound' hx0 hx1 (n := 3) (by norm_num)
    have hsum :
        (∑ m ∈ range 3, (1 / 500 : ℝ) ^ m / m.factorial) +
          (1 / 500 : ℝ) ^ 3 * (3 + 1) / ((3 : ℕ).factorial * 3) < 4 / 3 := by
      norm_num [Nat.factorial]
    exact lt_of_le_of_lt h hsum
  linarith

/-- Combined R150 temperature repair. -/
theorem r150_temperature_repair :
    (1 / 20000 : ℝ) ≤ 1 / 100 ∧
      (1 / 20000 : ℝ) * (Real.log 3 + 28 * Real.log 2) ≤ Real.log (4 / 3) ∧
      (1 / 20000 : ℝ) * D128 ≤ 1 / 128 ∧
      (1 / 100 : ℝ) * D128 > 1 / 128 :=
  ⟨S_repair_T1, S_repair_T2, S_repair_T3, S_one_hundred_fails⟩

/-- Taylor lower bound `exp(5/8) > 7/4`. -/
theorem exp_five_eighths_gt : (7 / 4 : ℝ) < Real.exp (5 / 8) := by
  have h := exp_ge_taylor (5 / 8) (by norm_num) 8
  have hsum : (7 / 4 : ℝ) < ∑ m ∈ range 8, (5 / 8 : ℝ) ^ m / m.factorial := by
    norm_num [Nat.factorial]
  exact lt_of_lt_of_le hsum h

/-- The unrepaired radius `r ≤ 1/4` permits `x = Z - 1 = 1`, where
`exp((5/8) x) - 1 > (3/4) x`. -/
theorem miya_r_quarter_fails :
    Real.exp ((5 / 8) * (1 : ℝ)) - 1 > (3 / 4) * (1 : ℝ) := by
  have := exp_five_eighths_gt
  linarith

/-- Round 2 upper bound `exp(5/16) ≤ 11/8`. -/
theorem exp_five_sixteenths_lt : Real.exp (5 / 16) < 11 / 8 := by
  have hx0 : (0 : ℝ) ≤ 5 / 16 := by norm_num
  have hx1 : (5 / 16 : ℝ) ≤ 1 := by norm_num
  have h := Real.exp_bound' hx0 hx1 (n := 8) (by norm_num)
  have hsum :
      (∑ m ∈ range 8, (5 / 16 : ℝ) ^ m / m.factorial) +
        (5 / 16 : ℝ) ^ 8 * (8 + 1) / ((8 : ℕ).factorial * 8) < 11 / 8 := by
    norm_num [Nat.factorial]
  exact lt_of_le_of_lt h hsum

theorem exp_five_sixteenths_le : Real.exp (5 / 16) ≤ 11 / 8 :=
  le_of_lt exp_five_sixteenths_lt

/-- Repaired radius gap: `exp(5/16) - 1 < 3/8`. -/
theorem miya_r_eighth_gap :
    Real.exp (5 / 16) - 1 < 3 / 8 := by
  have := exp_five_sixteenths_lt
  linarith

/-- Structural content of the radius repair: `r ≤ 1/8` forces
`Z - 1 ≤ 4 r ≤ 1/2`. -/
theorem radius_repair_forces_half {r Z : ℝ}
    (hr : r ≤ 1 / 8) (hZ : Z - 1 ≤ 4 * r) :
    Z - 1 ≤ 1 / 2 := by
  linarith

/-- The chord estimate `exp((5/8) x) - 1 ≤ (3/4) x` on `[0, 1/2]`, which is
exactly the range restored by `r ≤ 1/8`. -/
theorem exp_repair_increment {x : ℝ} (hx0 : 0 ≤ x) (hx1 : x ≤ 1 / 2) :
    Real.exp ((5 / 8) * x) - 1 ≤ (3 / 4) * x := by
  let t := (5 / 8) * x
  have ht0 : 0 ≤ t := mul_nonneg (by norm_num) hx0
  have ht1 : t ≤ 5 / 16 := by
    have : (5 / 8) * x ≤ (5 / 8) * (1 / 2) :=
      mul_le_mul_of_nonneg_left hx1 (by norm_num)
    norm_num at this ⊢
    exact this
  have hconv := convexOn_exp.2 (Set.mem_univ (0 : ℝ)) (Set.mem_univ (5 / 16 : ℝ))
    (by linarith : 0 ≤ 1 - t / (5 / 16))
    (div_nonneg ht0 (by norm_num))
    (by ring : (1 - t / (5 / 16)) + t / (5 / 16) = 1)
  have hchord : Real.exp t ≤
      (1 - t / (5 / 16)) * Real.exp 0 + (t / (5 / 16)) * Real.exp (5 / 16) := by
    have ht : t = (1 - t / (5 / 16)) * 0 + (t / (5 / 16)) * (5 / 16) := by
      field_simp
      ring
    change Real.exp ((1 - t / (5 / 16)) * 0 + (t / (5 / 16)) * (5 / 16)) ≤
      (1 - t / (5 / 16)) * Real.exp 0 + (t / (5 / 16)) * Real.exp (5 / 16) at hconv
    rwa [← ht] at hconv
  have hbound := exp_five_sixteenths_le
  have hslope : (Real.exp (5 / 16) - 1) / (5 / 16) ≤ 6 / 5 := by
    have : Real.exp (5 / 16) - 1 ≤ 3 / 8 := by linarith
    exact (div_le_iff₀ (by norm_num : (0 : ℝ) < 5 / 16)).2 (by linarith)
  have hinc : Real.exp t - 1 ≤ t * ((Real.exp (5 / 16) - 1) / (5 / 16)) := by
    have := hchord
    rw [Real.exp_zero] at this
    have hrew : (1 - t / (5 / 16)) * 1 + (t / (5 / 16)) * Real.exp (5 / 16) - 1 =
        t * ((Real.exp (5 / 16) - 1) / (5 / 16)) := by
      field_simp
      ring
    linarith
  have : Real.exp t - 1 ≤ t * (6 / 5) :=
    hinc.trans (mul_le_mul_of_nonneg_left hslope ht0)
  have ht_eq : t * (6 / 5) = (3 / 4) * x := by
    simp [t]; ring
  simpa [t, ht_eq] using this

/-- Combined Miya radius repair. -/
theorem miya_radius_repair :
    (Real.exp ((5 / 8) * (1 : ℝ)) - 1 > (3 / 4) * (1 : ℝ)) ∧
      (Real.exp (5 / 16) - 1 < 3 / 8) ∧
      (∀ r Z : ℝ, r ≤ 1 / 8 → Z - 1 ≤ 4 * r → Z - 1 ≤ 1 / 2) ∧
      (∀ x : ℝ, 0 ≤ x → x ≤ 1 / 2 →
        Real.exp ((5 / 8) * x) - 1 ≤ (3 / 4) * x) :=
  ⟨miya_r_quarter_fails, miya_r_eighth_gap,
    fun _ _ hr hZ => radius_repair_forces_half hr hZ,
    fun _ hx0 hx1 => exp_repair_increment hx0 hx1⟩

end GrokEH3.AlexRepairs
