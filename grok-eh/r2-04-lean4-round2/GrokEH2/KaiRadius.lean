/-
Kai Theorem 2: exact hereditary radius monotonicity.

`y_S(μ_S)` is the maximum of the largest conditional atom and the smaller of
the two maximum open conditional row masses. Restricting to `J ⊆ S` divides
every mass by `μ_S(J)` and can only shrink neighbourhoods, so
`y_J(μ_J) ≤ y_S(μ_S) / μ_S(J)`.
-/
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Finset.Lattice.Fold
import Mathlib.Data.Rat.Lemmas
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

set_option maxHeartbeats 800000

namespace GrokEH2.KaiRadius

variable {n : ℕ}

def mass (μ : Fin n → ℚ) (S : Finset (Fin n)) : ℚ :=
  ∑ i ∈ S, μ i

def cond (μ : Fin n → ℚ) (S : Finset (Fin n)) (i : Fin n) : ℚ :=
  μ i / mass μ S

def rowMass (μ : Fin n → ℚ) (S : Finset (Fin n))
    (N : Fin n → Finset (Fin n)) (i : Fin n) : ℚ :=
  mass μ (N i ∩ S) / mass μ S

def maxOn (S : Finset (Fin n)) (f : Fin n → ℚ) : ℚ :=
  if h : S.Nonempty then S.sup' h f else 0

def radius (μ : Fin n → ℚ) (S : Finset (Fin n))
    (Npos Nneg : Fin n → Finset (Fin n)) : ℚ :=
  max (maxOn S (cond μ S))
    (min (maxOn S (rowMass μ S Npos)) (maxOn S (rowMass μ S Nneg)))

lemma cond_restrict {μ : Fin n → ℚ} {S J : Finset (Fin n)}
    (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J) (i : Fin n) :
    cond μ J i = cond μ S i / (mass μ J / mass μ S) := by
  have hSJ : mass μ S ≠ 0 := ne_of_gt hμS
  have hJJ : mass μ J ≠ 0 := ne_of_gt hμJ
  unfold cond
  field_simp [hSJ, hJJ]

lemma row_restrict_le {μ : Fin n → ℚ} (hμ : ∀ i, 0 ≤ μ i)
    {S J : Finset (Fin n)} (hJS : J ⊆ S)
    (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J)
    (N : Fin n → Finset (Fin n)) (i : Fin n) :
    rowMass μ J N i ≤ rowMass μ S N i / (mass μ J / mass μ S) := by
  have hsub : N i ∩ J ⊆ N i ∩ S := by
    intro k hk
    exact mem_inter.2 ⟨(mem_inter.1 hk).1, hJS (mem_inter.1 hk).2⟩
  have hmass : mass μ (N i ∩ J) ≤ mass μ (N i ∩ S) :=
    sum_le_sum_of_subset_of_nonneg hsub fun k _ _ => hμ k
  have hratio : 0 < mass μ J / mass μ S := div_pos hμJ hμS
  unfold rowMass
  have hleft : mass μ (N i ∩ J) / mass μ J =
      (mass μ (N i ∩ J) / mass μ S) / (mass μ J / mass μ S) := by
    field_simp [ne_of_gt hμS, ne_of_gt hμJ]
  rw [hleft]
  exact div_le_div_of_nonneg_right
    (div_le_div_of_nonneg_right hmass hμS.le) hratio.le

lemma maxOn_cond_mul {μ : Fin n → ℚ} {S J : Finset (Fin n)}
    (hJ : J.Nonempty) (hJS : J ⊆ S) (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J) :
    maxOn J (cond μ J) * (mass μ J / mass μ S) ≤ maxOn S (cond μ S) := by
  have hS : S.Nonempty := hJ.mono hJS
  have hratio : 0 < mass μ J / mass μ S := div_pos hμJ hμS
  simp only [maxOn, hJ, hS, ↓reduceDIte]
  have hsup : J.sup' hJ (cond μ J) =
      J.sup' hJ (fun i => cond μ S i / (mass μ J / mass μ S)) :=
    sup'_congr hJ rfl fun i _ => cond_restrict hμS hμJ i
  rw [hsup]
  have hdiv :
      J.sup' hJ (fun i => cond μ S i / (mass μ J / mass μ S)) =
        J.sup' hJ (cond μ S) / (mass μ J / mass μ S) := by
    apply le_antisymm
    · exact Finset.sup'_le hJ _ fun i hi =>
        div_le_div_of_nonneg_right (le_sup' (cond μ S) hi) hratio.le
    · obtain ⟨i, hi, hieq⟩ := exists_mem_eq_sup' hJ (cond μ S)
      have hle := le_sup' (fun i => cond μ S i / (mass μ J / mass μ S)) hi
      rwa [← hieq] at hle
  rw [hdiv, div_mul_cancel₀ _ (ne_of_gt hratio)]
  exact Finset.sup'_le hJ _ fun i hi => le_sup' (cond μ S) (hJS hi)

lemma maxOn_row_mul {μ : Fin n → ℚ} (hμ : ∀ i, 0 ≤ μ i)
    {S J : Finset (Fin n)} (hJ : J.Nonempty) (hJS : J ⊆ S)
    (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J)
    (N : Fin n → Finset (Fin n)) :
    maxOn J (rowMass μ J N) * (mass μ J / mass μ S) ≤ maxOn S (rowMass μ S N) := by
  have hS : S.Nonempty := hJ.mono hJS
  have hratio : 0 ≤ mass μ J / mass μ S := (div_pos hμJ hμS).le
  simp only [maxOn, hJ, hS, ↓reduceDIte]
  have hbound : ∀ i ∈ J,
      rowMass μ J N i * (mass μ J / mass μ S) ≤ rowMass μ S N i := by
    intro i _hi
    have hle := row_restrict_le hμ hJS hμS hμJ N i
    exact (le_div_iff₀ (div_pos hμJ hμS)).1 hle
  have hscale :
      J.sup' hJ (rowMass μ J N) * (mass μ J / mass μ S) =
        J.sup' hJ (fun i => rowMass μ J N i * (mass μ J / mass μ S)) := by
    apply le_antisymm
    · obtain ⟨i, hi, hieq⟩ := exists_mem_eq_sup' hJ (rowMass μ J N)
      rw [hieq]
      exact le_sup' (fun i => rowMass μ J N i * (mass μ J / mass μ S)) hi
    · exact Finset.sup'_le hJ _ fun i hi =>
        mul_le_mul_of_nonneg_right (le_sup' (rowMass μ J N) hi) hratio
  rw [hscale]
  refine Finset.sup'_le hJ _ fun i hi => ?_
  exact (hbound i hi).trans (le_sup' (rowMass μ S N) (hJS hi))

/-- Kai Theorem 2, multiplicative form. -/
theorem radius_restrict_mul
    {μ : Fin n → ℚ} (hμ : ∀ i, 0 ≤ μ i)
    {S J : Finset (Fin n)} (hJ : J.Nonempty) (hJS : J ⊆ S)
    (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J)
    (Npos Nneg : Fin n → Finset (Fin n)) :
    radius μ J Npos Nneg * (mass μ J / mass μ S) ≤ radius μ S Npos Nneg := by
  have hatom := maxOn_cond_mul (μ := μ) hJ hJS hμS hμJ
  have hpos := maxOn_row_mul hμ hJ hJS hμS hμJ Npos
  have hneg := maxOn_row_mul hμ hJ hJS hμS hμJ Nneg
  have hmin :
      min (maxOn J (rowMass μ J Npos)) (maxOn J (rowMass μ J Nneg)) *
          (mass μ J / mass μ S) ≤
        min (maxOn S (rowMass μ S Npos)) (maxOn S (rowMass μ S Nneg)) := by
    have hratio0 : 0 ≤ mass μ J / mass μ S := (div_pos hμJ hμS).le
    refine le_min ?_ ?_
    · exact (mul_le_mul_of_nonneg_right (min_le_left _ _) hratio0).trans hpos
    · exact (mul_le_mul_of_nonneg_right (min_le_right _ _) hratio0).trans hneg
  unfold radius
  rcases le_total (maxOn J (cond μ J))
      (min (maxOn J (rowMass μ J Npos)) (maxOn J (rowMass μ J Nneg))) with h | h
  · rw [max_eq_right h]
    exact hmin.trans (le_max_right (maxOn S (cond μ S))
      (min (maxOn S (rowMass μ S Npos)) (maxOn S (rowMass μ S Nneg))))
  · rw [max_eq_left h]
    exact hatom.trans (le_max_left (maxOn S (cond μ S))
      (min (maxOn S (rowMass μ S Npos)) (maxOn S (rowMass μ S Nneg))))

/-- Kai Theorem 2: `y_J(μ_J) ≤ y_S(μ_S) / μ_S(J)`. -/
theorem radius_restrict
    {μ : Fin n → ℚ} (hμ : ∀ i, 0 ≤ μ i)
    {S J : Finset (Fin n)} (hJ : J.Nonempty) (hJS : J ⊆ S)
    (hμS : 0 < mass μ S) (hμJ : 0 < mass μ J)
    (Npos Nneg : Fin n → Finset (Fin n)) :
    radius μ J Npos Nneg ≤ radius μ S Npos Nneg / (mass μ J / mass μ S) :=
  (le_div_iff₀ (div_pos hμJ hμS)).2
    (radius_restrict_mul hμ hJ hJS hμS hμJ Npos Nneg)

end GrokEH2.KaiRadius
