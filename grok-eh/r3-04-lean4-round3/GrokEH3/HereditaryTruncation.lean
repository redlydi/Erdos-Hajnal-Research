/-
Hereditary clamping redundancy for the R84 / R83 no-deletion repair LP.

Compatible packets are downward closed. Clipping a feasible repair `ℓ` to
`ℓ̃_i = min(ℓ_i, a_i)` preserves every covering constraint and does not
increase the objective. The upper bounds `ℓ_i ≤ a_i` are therefore redundant.
-/
import Mathlib.Basic.Real.Basic
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Finset.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.HereditaryTruncation

variable {V : Type*}

/-- A packet family is hereditary when every subset of a packet is a packet. -/
def Hereditary (packets : Finset (Finset V)) : Prop :=
  ∀ ⦃J⦄, J ∈ packets → ∀ ⦃J'⦄, J' ⊆ J → J' ∈ packets

/-- Covering constraint of the repair LP, using the positive part of `a(J)-1`. -/
def Covers (packets : Finset (Finset V)) (a ℓ : V → ℝ) : Prop :=
  ∀ J ∈ packets, max (∑ i ∈ J, a i - 1) 0 ≤ ∑ i ∈ J, ℓ i

/-- Objective of the repair LP. -/
noncomputable def objective [Fintype V] (m w ℓ : V → ℝ) : ℝ :=
  ∑ i, m i / w i * ℓ i

/-- Pointwise clamp `ℓ̃_i = min(ℓ_i, a_i)`. -/
def clamp (a ℓ : V → ℝ) : V → ℝ := fun i => min (ℓ i) (a i)

theorem clamp_nonneg {a ℓ : V → ℝ} (ha : ∀ i, 0 ≤ a i) (hℓ : ∀ i, 0 ≤ ℓ i) :
    ∀ i, 0 ≤ clamp a ℓ i :=
  fun i => le_min (hℓ i) (ha i)

theorem clamp_le_raw {a ℓ : V → ℝ} : ∀ i, clamp a ℓ i ≤ a i :=
  fun _ => min_le_right _ _

theorem clamp_le_ell {a ℓ : V → ℝ} : ∀ i, clamp a ℓ i ≤ ℓ i :=
  fun _ => min_le_left _ _

/-- Split of a packet into the saturated part and its complement. -/
theorem clamp_sum_split [DecidableEq V] (J : Finset V) (a ℓ : V → ℝ) :
    ∑ i ∈ J, clamp a ℓ i =
      ∑ i ∈ J.filter (fun i => a i ≤ ℓ i), a i +
        ∑ i ∈ J.filter (fun i => ¬ a i ≤ ℓ i), ℓ i := by
  let J1 := J.filter fun i => a i ≤ ℓ i
  let J2 := J.filter fun i => ¬ a i ≤ ℓ i
  have hdisj : Disjoint J1 J2 := disjoint_filter.2 fun _ _ hp hq => hq hp
  have hunion : J1 ∪ J2 = J := by
    ext i
    constructor
    · intro hi
      rcases mem_union.1 hi with h | h
      · exact (mem_filter.1 h).1
      · exact (mem_filter.1 h).1
    · intro hi
      by_cases h : a i ≤ ℓ i
      · exact mem_union_left _ (mem_filter.2 ⟨hi, h⟩)
      · exact mem_union_right _ (mem_filter.2 ⟨hi, h⟩)
  have h1 : ∑ i ∈ J1, clamp a ℓ i = ∑ i ∈ J1, a i :=
    sum_congr rfl fun i hi => min_eq_right (mem_filter.1 hi).2
  have h2 : ∑ i ∈ J2, clamp a ℓ i = ∑ i ∈ J2, ℓ i :=
    sum_congr rfl fun i hi => min_eq_left (le_of_not_ge (mem_filter.1 hi).2)
  calc
    ∑ i ∈ J, clamp a ℓ i = ∑ i ∈ J1 ∪ J2, clamp a ℓ i := by rw [hunion]
    _ = ∑ i ∈ J1, clamp a ℓ i + ∑ i ∈ J2, clamp a ℓ i := sum_union hdisj
    _ = ∑ i ∈ J1, a i + ∑ i ∈ J2, ℓ i := by rw [h1, h2]

/-- Hereditary clamping preserves every covering constraint. -/
theorem clamp_covers [DecidableEq V]
    {packets : Finset (Finset V)} (hHer : Hereditary packets)
    {a ℓ : V → ℝ} (ha : ∀ i, 0 ≤ a i) (hℓ : ∀ i, 0 ≤ ℓ i)
    (hcov : Covers packets a ℓ) :
    Covers packets a (clamp a ℓ) := by
  intro J hJ
  let J1 := J.filter fun i => a i ≤ ℓ i
  let J2 := J.filter fun i => ¬ a i ≤ ℓ i
  have hJ2 : J2 ∈ packets := hHer hJ (filter_subset _ _)
  have hsplit := clamp_sum_split J a ℓ
  have hdisj : Disjoint J1 J2 := disjoint_filter.2 fun _ _ hp hq => hq hp
  have hunion : J1 ∪ J2 = J := by
    ext i
    constructor
    · intro hi
      rcases mem_union.1 hi with h | h
      · exact (mem_filter.1 h).1
      · exact (mem_filter.1 h).1
    · intro hi
      by_cases h : a i ≤ ℓ i
      · exact mem_union_left _ (mem_filter.2 ⟨hi, h⟩)
      · exact mem_union_right _ (mem_filter.2 ⟨hi, h⟩)
  have ha_split : ∑ i ∈ J, a i = ∑ i ∈ J1, a i + ∑ i ∈ J2, a i := by
    rw [← hunion, sum_union hdisj]
  have hnn : 0 ≤ ∑ i ∈ J, clamp a ℓ i :=
    sum_nonneg fun i _ => le_min (hℓ i) (ha i)
  -- The second disjunct of `max` is immediate; the deficit is the content.
  refine max_le ?_ hnn
  by_cases hdef : 1 < ∑ i ∈ J2, a i
  · have hcov2 := hcov J2 hJ2
    have hℓ2 : ∑ i ∈ J2, a i - 1 ≤ ∑ i ∈ J2, ℓ i :=
      le_trans (le_max_left _ _) hcov2
    calc
      ∑ i ∈ J, a i - 1
          = ∑ i ∈ J1, a i + (∑ i ∈ J2, a i - 1) := by rw [ha_split]; ring
      _ ≤ ∑ i ∈ J1, a i + ∑ i ∈ J2, ℓ i := by linarith
      _ = ∑ i ∈ J, clamp a ℓ i := hsplit.symm
  · have hle : ∑ i ∈ J2, a i ≤ 1 := le_of_not_gt hdef
    have hJ2ℓ : 0 ≤ ∑ i ∈ J2, ℓ i := sum_nonneg fun i _ => hℓ i
    have : ∑ i ∈ J, a i - 1 ≤ ∑ i ∈ J1, a i := by
      rw [ha_split]; linarith
    have hclamp : ∑ i ∈ J1, a i ≤ ∑ i ∈ J, clamp a ℓ i := by
      linarith [hsplit]
    linarith

/-- Clamping never increases the repair objective. -/
theorem clamp_objective_le [Fintype V]
    {m w a ℓ : V → ℝ}
    (hm : ∀ i, 0 ≤ m i) (hw : ∀ i, 0 < w i) :
    objective m w (clamp a ℓ) ≤ objective m w ℓ := by
  refine sum_le_sum fun i _ => ?_
  have hcoeff : 0 ≤ m i / w i := div_nonneg (hm i) (le_of_lt (hw i))
  exact mul_le_mul_of_nonneg_left (min_le_left _ _) hcoeff

/-- Adding the hereditary upper bounds `ℓ_i ≤ a_i` does not change the
optimal value: every feasible `ℓ` has a clamped feasible representative of
no larger cost. -/
theorem truncation_redundant [Fintype V] [DecidableEq V]
    {packets : Finset (Finset V)} (hHer : Hereditary packets)
    {m w a ℓ : V → ℝ}
    (hm : ∀ i, 0 ≤ m i) (hw : ∀ i, 0 < w i)
    (ha : ∀ i, 0 ≤ a i) (hℓ : ∀ i, 0 ≤ ℓ i)
    (hcov : Covers packets a ℓ) :
    Covers packets a (clamp a ℓ) ∧
      (∀ i, clamp a ℓ i ≤ a i) ∧
      objective m w (clamp a ℓ) ≤ objective m w ℓ :=
  ⟨clamp_covers hHer ha hℓ hcov, clamp_le_raw, clamp_objective_le hm hw⟩

/-- Weak duality for the covering LP after hereditary redundancy: the dual
has no negative-slack variables. -/
theorem repair_lp_weak_duality [Fintype V] [DecidableEq V]
    {κ : Type*} [Fintype κ]
    (packets : κ → Finset V)
    (m w : V → ℝ) (deficit : κ → ℝ) (α : κ → ℝ) (ℓ : V → ℝ)
    (hα : ∀ k, 0 ≤ α k) (hℓ : ∀ i, 0 ≤ ℓ i)
    (hcover : ∀ k, deficit k ≤ ∑ i ∈ packets k, ℓ i)
    (hinc : ∀ i, ∑ k, α k * (if i ∈ packets k then (1 : ℝ) else 0) ≤ m i / w i) :
    ∑ k, α k * deficit k ≤ ∑ i, (m i / w i) * ℓ i := by
  have h1 : ∑ k, α k * deficit k ≤ ∑ k, α k * ∑ i ∈ packets k, ℓ i :=
    sum_le_sum fun k _ => mul_le_mul_of_nonneg_left (hcover k) (hα k)
  have hrew : ∀ k, ∑ i ∈ packets k, ℓ i =
      ∑ i, (if i ∈ packets k then (1 : ℝ) else 0) * ℓ i := by
    intro k
    have hfilter : ∑ i, (if i ∈ packets k then ℓ i else 0) =
        ∑ i ∈ packets k, ℓ i := by
      rw [← sum_filter]
      simp
    rw [← hfilter]
    refine sum_congr rfl ?_
    intro i _
    split_ifs <;> ring
  have h2 : ∑ k, α k * ∑ i ∈ packets k, ℓ i =
      ∑ i, (∑ k, α k * (if i ∈ packets k then (1 : ℝ) else 0)) * ℓ i := by
    have hL : ∑ k, α k * ∑ i ∈ packets k, ℓ i =
        ∑ k, ∑ i, α k * ((if i ∈ packets k then (1 : ℝ) else 0) * ℓ i) := by
      refine sum_congr rfl ?_
      intro k _
      rw [hrew k, mul_sum]
    rw [hL, sum_comm (s := (univ : Finset κ)) (t := (univ : Finset V))]
    refine sum_congr rfl ?_
    intro i _
    rw [sum_mul]
    refine sum_congr rfl ?_
    intro k _
    ring
  have h3 : ∑ i, (∑ k, α k * (if i ∈ packets k then (1 : ℝ) else 0)) * ℓ i ≤
      ∑ i, (m i / w i) * ℓ i :=
    sum_le_sum fun i _ => mul_le_mul_of_nonneg_right (hinc i) (hℓ i)
  exact (h1.trans_eq h2).trans h3

end GrokEH3.HereditaryTruncation
