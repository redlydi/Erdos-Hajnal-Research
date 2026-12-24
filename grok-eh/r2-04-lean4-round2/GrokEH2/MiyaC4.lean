/-
Miya Theorem 3(a)-(b): non-complete decoupling core and the diagonal-preserving
`C₄` nine-pattern identity.
-/
import Mathlib.Algebra.BigOperators.Field
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.Order.BigOperators.Ring.Finset
import Mathlib.Data.Fin.Basic
import Mathlib.Data.Fintype.Basic
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.FinCases
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH2.MiyaC4

/-- Finite Cauchy--Schwarz, the summation core of Theorem 3(a). -/
theorem finite_cauchy {ι : Type*} [Fintype ι] (f g : ι → ℝ) :
    (∑ i, f i * g i) ^ 2 ≤ (∑ i, f i ^ 2) * ∑ i, g i ^ 2 :=
  sum_mul_sq_le_sq_mul_sq _ _ _

/-- Weighted second-moment bound `(∑ μ ρ)^2 ≤ (∑ μ) (∑ μ ρ^2)`. -/
theorem weighted_sq_sum {σ : Type*} [Fintype σ] (μ ρ : σ → ℝ) (hμ : ∀ s, 0 ≤ μ s) :
    (∑ s, μ s * ρ s) ^ 2 ≤ (∑ s, μ s) * ∑ s, μ s * ρ s ^ 2 := by
  -- Apply Cauchy--Schwarz to `f s = sqrt (μ s)` and `g s = sqrt (μ s) * ρ s`
  -- by clearing squares through the finite form on the products `μ s`.
  let f : σ → ℝ := fun s => μ s
  let g : σ → ℝ := fun s => ρ s
  -- `(∑ f g)^2 ≤ (∑ f) * (∑ f g^2)` follows from Cauchy on a duplicated index
  -- only in special cases. Prove it from nonnegativity of the quadratic form
  -- `∑_{s,t} μ s μ t (ρ s - ρ t)^2 ≥ 0`.
  have hquad :
      0 ≤ ∑ s, ∑ t, μ s * μ t * (ρ s - ρ t) ^ 2 :=
    sum_nonneg fun s _ => sum_nonneg fun t _ =>
      mul_nonneg (mul_nonneg (hμ s) (hμ t)) (sq_nonneg _)
  have h1 : ∑ s, ∑ t, μ s * μ t * ρ s ^ 2 =
      (∑ s, μ s * ρ s ^ 2) * ∑ t, μ t := by
    calc
      ∑ s, ∑ t, μ s * μ t * ρ s ^ 2
          = ∑ s, (μ s * ρ s ^ 2) * ∑ t, μ t := by
            refine sum_congr rfl ?_
            intro s _
            have hre : ∑ t, μ s * μ t * ρ s ^ 2 = ∑ t, (μ s * ρ s ^ 2) * μ t :=
              sum_congr rfl fun t _ => by ring
            rw [hre, ← mul_sum]
      _ = (∑ s, μ s * ρ s ^ 2) * ∑ t, μ t := by rw [← sum_mul]
  have h2 : ∑ s, ∑ t, μ s * μ t * ρ t ^ 2 =
      (∑ s, μ s) * ∑ t, μ t * ρ t ^ 2 := by
    calc
      ∑ s, ∑ t, μ s * μ t * ρ t ^ 2
          = ∑ s, μ s * ∑ t, μ t * ρ t ^ 2 := by
            refine sum_congr rfl ?_
            intro s _
            have hre : ∑ t, μ s * μ t * ρ t ^ 2 = ∑ t, μ s * (μ t * ρ t ^ 2) :=
              sum_congr rfl fun t _ => by ring
            rw [hre, ← mul_sum]
      _ = (∑ s, μ s) * ∑ t, μ t * ρ t ^ 2 := by rw [← sum_mul]
  have h3 : ∑ s, ∑ t, μ s * μ t * (2 * ρ s * ρ t) =
      2 * (∑ s, μ s * ρ s) ^ 2 := by
    calc
      ∑ s, ∑ t, μ s * μ t * (2 * ρ s * ρ t)
          = ∑ s, ∑ t, 2 * ((μ s * ρ s) * (μ t * ρ t)) := by
            refine sum_congr rfl ?_
            intro s _
            refine sum_congr rfl ?_
            intro t _
            ring
      _ = 2 * ∑ s, ∑ t, (μ s * ρ s) * (μ t * ρ t) := by
            simp [mul_sum]
      _ = 2 * (∑ s, μ s * ρ s) ^ 2 := by
            simp_rw [← mul_sum, ← sum_mul]
            ring
  have hexpand :
      ∑ s, ∑ t, μ s * μ t * (ρ s - ρ t) ^ 2 =
        2 * (∑ s, μ s) * (∑ s, μ s * ρ s ^ 2) -
          2 * (∑ s, μ s * ρ s) ^ 2 := by
    have hsplit :
        ∑ s, ∑ t, μ s * μ t * (ρ s - ρ t) ^ 2 =
          (∑ s, ∑ t, μ s * μ t * ρ s ^ 2) -
            (∑ s, ∑ t, μ s * μ t * (2 * ρ s * ρ t)) +
            (∑ s, ∑ t, μ s * μ t * ρ t ^ 2) := by
      simp_rw [sub_sq]
      simp [sum_add_distrib, sum_sub_distrib, mul_sub, mul_add]
    rw [hsplit, h1, h2, h3]
    ring
  nlinarith [hquad, hexpand]

/-- Theorem 3(a), finite form. -/
theorem theorem3a
    {σ : Type*} [Fintype σ]
    (μ ρ nx ny : σ → ℝ) (L : ℝ)
    (hL : 0 < L)
    (hμ : ∀ s, 0 ≤ μ s)
    (hμ1 : ∑ s, μ s = 1)
    (hρ : ∀ s, 0 ≤ ρ s)
    (hnx : ∀ s, ρ s / L ≤ nx s)
    (hny : ∀ s, ρ s / L ≤ ny s)
    (hmass : ∑ s, μ s * ρ s = 1) :
    (1 : ℝ) / L ^ 2 ≤ ∑ s, μ s * nx s * ny s := by
  have hterm : ∀ s, (μ s * ρ s ^ 2) / L ^ 2 ≤ μ s * nx s * ny s := by
    intro s
    have hx := hnx s
    have hy := hny s
    have hdiv : 0 ≤ ρ s / L := div_nonneg (hρ s) hL.le
    have hprod : (ρ s / L) * (ρ s / L) ≤ nx s * ny s :=
      mul_le_mul hx hy hdiv (hdiv.trans hx)
    have hmul := mul_le_mul_of_nonneg_left hprod (hμ s)
    have heq : μ s * ((ρ s / L) * (ρ s / L)) = (μ s * ρ s ^ 2) / L ^ 2 := by
      field_simp [ne_of_gt hL]
    have hmul' : (μ s * ρ s ^ 2) / L ^ 2 ≤ μ s * (nx s * ny s) := by
      rwa [← heq]
    simpa [mul_assoc] using hmul'
  have hsum : (∑ s, μ s * ρ s ^ 2) / L ^ 2 ≤ ∑ s, μ s * nx s * ny s := by
    have := sum_le_sum fun s (_ : s ∈ univ) => hterm s
    rwa [← sum_div] at this
  have hcs := weighted_sq_sum μ ρ hμ
  have hsecond : (1 : ℝ) ≤ ∑ s, μ s * ρ s ^ 2 := by
    have := hcs
    rw [hmass, hμ1] at this
    simpa using this
  have hL2 : 0 < L ^ 2 := sq_pos_of_pos hL
  have : (1 : ℝ) / L ^ 2 ≤ (∑ s, μ s * ρ s ^ 2) / L ^ 2 :=
    div_le_div_of_nonneg_right hsecond hL2.le
  exact this.trans hsum

/-- The algebraic identity used to split the `C₄` correlation. -/
theorem alpha_beta_split (α β : ℝ) :
    α * β = (α + β - 1) + (1 - α) * (1 - β) := by
  ring

/-- A five-bit pattern on the edges `{ab, bc, cd, da, bd}`. The diagonal `ac`
is held fixed. -/
structure Pattern where
  ab : Bool
  bc : Bool
  cd : Bool
  da : Bool
  bd : Bool
deriving DecidableEq, Repr

def patterns : List Pattern :=
  (List.range 2).flatMap fun ab =>
  (List.range 2).flatMap fun bc =>
  (List.range 2).flatMap fun cd =>
  (List.range 2).flatMap fun da =>
  (List.range 2).map fun bd =>
    { ab := ab = 1, bc := bc = 1, cd := cd = 1, da := da = 1, bd := bd = 1 }

def inNine (p : Pattern) : Bool :=
  (!p.bd) && !(p.ab && p.bc) && !(p.cd && p.da)

/-- The conditioning family `𝓕_bd(C₄)` has exactly nine elements. -/
theorem nine_patterns :
    (patterns.filter inNine).length = 9 := by
  decide

/-- Constant reduction for the averaged `C₄` switch at `δ = 1/2`. -/
theorem averaged_constant {L tF t9 : ℝ} (hL : 1 ≤ L)
    (h : (1 / 4 : ℝ) ≤ 6 * L ^ 4 * (tF + t9)) :
    (1 : ℝ) / (24 * L ^ 4) ≤ tF + t9 := by
  have hL4 : 0 < L ^ 4 := by
    have : 0 < L := lt_of_lt_of_le (by norm_num) hL
    positivity
  have h24 : 0 < 24 * L ^ 4 := mul_pos (by norm_num) hL4
  have : (1 / 4 : ℝ) / (6 * L ^ 4) ≤ tF + t9 :=
    (div_le_iff₀ (mul_pos (by norm_num) hL4)).2 (by linarith)
  have heq : (1 / 4 : ℝ) / (6 * L ^ 4) = 1 / (24 * L ^ 4) := by
    field_simp
    ring
  rwa [heq] at this

/-- Constant reduction for the root-retaining `C₄` switch at `δ = 1/2`. -/
theorem rooted_constant {L tF t9 : ℝ} (hL : 1 ≤ L)
    (h : (1 / 4 : ℝ) ≤ 20 * L ^ 4 * (tF + t9)) :
    (1 : ℝ) / (80 * L ^ 4) ≤ tF + t9 := by
  have hL4 : 0 < L ^ 4 := by
    have : 0 < L := lt_of_lt_of_le (by norm_num) hL
    positivity
  have : (1 / 4 : ℝ) / (20 * L ^ 4) ≤ tF + t9 :=
    (div_le_iff₀ (mul_pos (by norm_num) hL4)).2 (by linarith)
  have heq : (1 / 4 : ℝ) / (20 * L ^ 4) = 1 / (80 * L ^ 4) := by
    field_simp
    ring
  rwa [heq] at this

end GrokEH2.MiyaC4
