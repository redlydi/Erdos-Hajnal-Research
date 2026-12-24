/-
Exact fixed-μ LOG price optimality on the original R35 optimizer.

Holding the prior `m` fixed, the R35 objective reduces to maximising
`∑ m_x log w_x` over feasible packing prices. Maximality is the log-ratio
inequality (0.2). Concavity of `log` upgrades that inequality to the linear
moment bound `∑ m_x (w'_x / w_x) ≤ 1`.

The same file records that the three extra terms of the full variational
inequality (0.1) vanish identically at `λ = μ` on the full support.
-/
import Mathlib.Analysis.Calculus.Deriv.Add
import Mathlib.Analysis.Calculus.Deriv.Mul
import Mathlib.Analysis.Calculus.LocalExtr.Basic
import Mathlib.Analysis.Convex.Jensen
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.R35LogOptimality

variable {V : Type*} [Fintype V]

/-- A probability prior with strictly positive atoms. -/
structure PositivePrior (m : V → ℝ) : Prop where
  nonneg : ∀ x, 0 ≤ m x
  sum_one : ∑ x, m x = 1
  pos : ∀ x, 0 < m x

/-- Feasible packing prices are strictly positive on the support. -/
def PositivePrice (w : V → ℝ) : Prop := ∀ x, 0 < w x

/-- `w` maximises the fixed-prior LOG score among a feasible class `Feas`. -/
def LogMaximizer (m w : V → ℝ) (Feas : (V → ℝ) → Prop) : Prop :=
  Feas w ∧ ∀ w', Feas w' → ∑ x, m x * Real.log (w' x) ≤ ∑ x, m x * Real.log (w x)

/-- Exact fixed-μ LOG price optimality, logarithmic form of (0.2). -/
theorem log_ratio_nonpos
    {m w : V → ℝ} {Feas : (V → ℝ) → Prop}
    (hmax : LogMaximizer m w Feas)
    {w' : V → ℝ} (hw' : Feas w')
    (hw : PositivePrice w) (hw'pos : PositivePrice w') :
    ∑ x, m x * Real.log (w' x / w x) ≤ 0 := by
  have hle := hmax.2 w' hw'
  have hsplit :
      ∑ x, m x * Real.log (w' x / w x) =
        ∑ x, m x * Real.log (w' x) - ∑ x, m x * Real.log (w x) := by
    simp_rw [Real.log_div (ne_of_gt (hw'pos _)) (ne_of_gt (hw _)), mul_sub]
    rw [sum_sub_distrib]
  linarith

/-- Weighted Jensen for `log`: `∑ m log r ≤ log (∑ m r)`. -/
theorem jensen_log_moment
    {m r : V → ℝ} (hm : PositivePrior m) (hr : ∀ x, 0 < r x) :
    ∑ x, m x * Real.log (r x) ≤ Real.log (∑ x, m x * r x) := by
  have hconc : ConcaveOn ℝ (Set.Ioi 0) Real.log :=
    strictConcaveOn_log_Ioi.concaveOn
  have h := ConcaveOn.le_map_sum (t := (univ : Finset V)) (w := m) (p := r)
    hconc (fun x _ => hm.nonneg x) hm.sum_one (fun x _ => hr x)
  simpa [smul_eq_mul] using h

/-- `log (1 + u) ≥ u / (1 + u)` whenever `1 + u > 0`. -/
theorem log_one_add_ge {u : ℝ} (hu : -1 < u) :
    u / (1 + u) ≤ Real.log (1 + u) := by
  have hpos : 0 < 1 + u := by linarith
  have h := Real.one_sub_inv_le_log_of_pos hpos
  have : 1 - (1 + u)⁻¹ = u / (1 + u) := by
    field_simp [ne_of_gt hpos]
    ring
  linarith

/-- First-order form of fixed-μ LOG optimality. Convexity of the feasible
class and maximality of `w` imply the linear moment bound of (0.2). -/
theorem linear_moment_le_one
    {m w w' : V → ℝ} {Feas : (V → ℝ) → Prop}
    (hm : PositivePrior m)
    (hmax : LogMaximizer m w Feas)
    (hconv : ∀ t : ℝ, 0 ≤ t → t ≤ 1 →
      Feas (fun x => (1 - t) * w x + t * w' x))
    (hw : PositivePrice w) (hw'pos : PositivePrice w') :
    ∑ x, m x * (w' x / w x) ≤ 1 := by
  let r : V → ℝ := fun x => w' x / w x
  let u : V → ℝ := fun x => r x - 1
  by_contra hnot
  have hδ : 0 < ∑ x, m x * u x := by
    have : ¬ ∑ x, m x * r x ≤ 1 := hnot
    have hsplit : ∑ x, m x * u x = ∑ x, m x * r x - 1 := by
      simp [u, mul_sub, sum_sub_distrib, hm.sum_one]
    linarith
  let Q : ℝ := ∑ x, m x * (u x) ^ 2
  have hQ : 0 ≤ Q := sum_nonneg fun x _ => mul_nonneg (hm.nonneg x) (sq_nonneg _)
  let t : ℝ := min (1 / 2) ((∑ x, m x * u x) / (4 * (Q + 1)))
  have htpos : 0 < t := by
    refine lt_min (by norm_num) ?_
    exact div_pos hδ (by nlinarith)
  have ht_half : t ≤ 1 / 2 := min_le_left _ _
  have ht1 : t ≤ 1 := le_trans ht_half (by norm_num)
  have hfeas := hconv t (le_of_lt htpos) ht1
  have hline_pos : ∀ x, 0 < (1 - t) * w x + t * w' x := by
    intro x
    have : 0 < 1 - t := by linarith
    exact add_pos_of_pos_of_nonneg (mul_pos this (hw x))
      (mul_nonneg (le_of_lt htpos) (le_of_lt (hw'pos x)))
  have hlog := log_ratio_nonpos hmax hfeas hw hline_pos
  have hratio : ∀ x,
      ((1 - t) * w x + t * w' x) / w x = 1 + t * u x := by
    intro x
    have hw0 : w x ≠ 0 := ne_of_gt (hw x)
    simp [u, r]
    field_simp [hw0]
    ring
  have hlog' : ∑ x, m x * Real.log (1 + t * u x) ≤ 0 := by
    convert hlog using 2
    rename_i x
    rw [hratio]
  have hu_lb : ∀ x, -1 < t * u x := by
    intro x
    have : -t ≤ t * u x := by
      have : -1 ≤ u x := by
        have : 0 < r x := div_pos (hw'pos x) (hw x)
        simp [u]; linarith
      nlinarith
    linarith
  have hterm : ∀ x, t * (u x / (1 + t * u x)) ≤ Real.log (1 + t * u x) := by
    intro x
    have h := log_one_add_ge (hu_lb x)
    have hden : 0 < 1 + t * u x := by linarith [hu_lb x]
    -- `t * (u / (1 + t u)) = (t u) / (1 + t u)`
    have : t * (u x / (1 + t * u x)) = (t * u x) / (1 + t * u x) := by ring
    linarith
  have hsum_lb :
      ∑ x, m x * (t * (u x / (1 + t * u x))) ≤
        ∑ x, m x * Real.log (1 + t * u x) :=
    sum_le_sum fun x _ => mul_le_mul_of_nonneg_left (hterm x) (hm.nonneg x)
  have hleft :
      ∑ x, m x * (t * (u x / (1 + t * u x))) =
        t * ∑ x, m x * (u x / (1 + t * u x)) := by
    simp_rw [← mul_assoc, mul_comm (m _) t, mul_assoc, ← mul_sum]
  have hgap : ∀ x,
      u x - t * (u x) ^ 2 / (1 + t * u x) ≤ u x / (1 + t * u x) := by
    intro x
    have hden : 0 < 1 + t * u x := by linarith [hu_lb x]
    have hden0 : 1 + t * u x ≠ 0 := ne_of_gt hden
    have hid : u x / (1 + t * u x) = u x - t * (u x) ^ 2 / (1 + t * u x) := by
      rw [eq_comm, sub_eq_iff_eq_add, ← add_div, eq_div_iff hden0]
      ring
    linarith [hid]
  have hden_ge : ∀ x, (1 / 2 : ℝ) ≤ 1 + t * u x := by
    intro x
    have : -1 ≤ u x := by
      have : 0 < r x := div_pos (hw'pos x) (hw x)
      simp [u]; linarith
    nlinarith
  have hquad : ∀ x, t * (u x) ^ 2 / (1 + t * u x) ≤ 2 * t * (u x) ^ 2 := by
    intro x
    have hden : 0 < 1 + t * u x := by linarith [hden_ge x]
    have hinv : 1 / (1 + t * u x) ≤ 2 := by
      have := hden_ge x
      exact (div_le_iff₀ hden).2 (by linarith)
    have : t * (u x) ^ 2 / (1 + t * u x) =
        t * (u x) ^ 2 * (1 / (1 + t * u x)) := by ring
    rw [this]
    have hnn : 0 ≤ t * (u x) ^ 2 := mul_nonneg (le_of_lt htpos) (sq_nonneg _)
    nlinarith
  have havg :
      ∑ x, m x * u x - 2 * t * Q ≤ ∑ x, m x * (u x / (1 + t * u x)) := by
    have hpt : ∀ x, m x * (u x - 2 * t * (u x) ^ 2) ≤
        m x * (u x / (1 + t * u x)) := by
      intro x
      refine mul_le_mul_of_nonneg_left ?_ (hm.nonneg x)
      have := hgap x
      have := hquad x
      linarith
    have := sum_le_sum (s := (univ : Finset V)) fun x _ => hpt x
    have hL : ∑ x, m x * (u x - 2 * t * (u x) ^ 2) =
        ∑ x, m x * u x - 2 * t * Q := by
      simp [Q, mul_sub, sum_sub_distrib]
      have : ∑ x, m x * (2 * t * u x ^ 2) = 2 * t * ∑ x, m x * u x ^ 2 := by
        have hpt : ∀ x, m x * (2 * t * u x ^ 2) = (2 * t) * (m x * u x ^ 2) := by
          intro x; ring
        simp_rw [hpt, ← mul_sum]
      linarith
    linarith
  have htQ : 2 * t * Q ≤ (∑ x, m x * u x) / 2 := by
    have htbound : t ≤ (∑ x, m x * u x) / (4 * (Q + 1)) := min_le_right _ _
    have : 2 * t * Q ≤ 2 * ((∑ x, m x * u x) / (4 * (Q + 1))) * Q := by
      nlinarith
    have hQ1 : Q / (Q + 1) ≤ 1 := by
      have : 0 < Q + 1 := by linarith
      exact (div_le_one this).2 (by linarith)
    have : 2 * ((∑ x, m x * u x) / (4 * (Q + 1))) * Q =
        (∑ x, m x * u x) / 2 * (Q / (Q + 1)) := by
      field_simp
      ring
    nlinarith
  have hposavg : 0 < ∑ x, m x * (u x / (1 + t * u x)) := by
    have : (∑ x, m x * u x) / 2 ≤
        ∑ x, m x * u x - 2 * t * Q := by linarith
    linarith
  have : 0 < ∑ x, m x * (t * (u x / (1 + t * u x))) := by
    rw [hleft]
    exact mul_pos htpos hposavg
  linarith

/-- KL divergence of a prior against itself vanishes. -/
theorem kl_self_eq_zero {m : V → ℝ} (hm : PositivePrior m) :
    ∑ x, m x * Real.log (m x / m x) = 0 := by
  refine sum_eq_zero ?_
  intro x _
  have : m x / m x = 1 := div_self (ne_of_gt (hm.pos x))
  simp [this]

/-- If `y_V(μ) = 1/p`, the sparse-radius logarithm `log (p y_V(μ))` vanishes. -/
theorem radius_term_vanishes {p y : ℝ} (hp : p ≠ 0) (hy : y = p⁻¹) :
    Real.log (p * y) = 0 := by
  simp [hy, hp]

/-- Stationary activity identity: if `π_x = m_x`, then `𝔼_μ [π_x / m_x] = 1`. -/
theorem activity_term_vanishes
    {m π : V → ℝ} (hm : PositivePrior m)
    (hstat : ∀ x, π x = m x) :
    1 - ∑ x, m x * (π x / m x) = 0 := by
  have hsum : ∑ x, m x * (π x / m x) = ∑ x, m x := by
    refine sum_congr rfl ?_
    intro x _
    have : π x / m x = 1 := by
      rw [hstat x, div_self (ne_of_gt (hm.pos x))]
    simp [this]
  simp [hsum, hm.sum_one]

/-- Full-support evaluation of (0.1) at `λ = μ`. The KL, radius, activity and
proper-support indicator terms are all identically zero. -/
theorem variational_collapses_at_fixed_mu
    {m u v u' v' : V → ℝ} {p y η ξ : ℝ}
    (hm : PositivePrior m)
    (hp : p ≠ 0) (hy : y = p⁻¹)
    (hVI :
      ∑ x, m x * Real.log ((u' x * v' x) / (u x * v x)) ≤
        (0 : ℝ) * (∑ x, m x * Real.log (m x / m x)) +
          ξ * Real.log (p * y) +
          ξ * (1 - ∑ x, m x * (m x / m x)) -
          η * (0 : ℝ)) :
    ∑ x, m x * Real.log ((u' x * v' x) / (u x * v x)) ≤ 0 := by
  have hrad := radius_term_vanishes hp hy
  have hact : 1 - ∑ x, m x * (m x / m x) = 0 :=
    activity_term_vanishes hm (fun _ => rfl)
  rw [hrad, hact] at hVI
  simpa using hVI

end GrokEH3.R35LogOptimality
