import Mathlib.Analysis.MeanInequalitiesPow
import ProductDeletionNat

/-!
# Product-critical deletion at a fractional-power threshold

The natural factors can be instantiated by independence and clique numbers.
The strict old upper bound and the weak new lower bound are the two
criticality inequalities. With remaining size `m` and deleted size `d`,
the old size is `m + d`.
-/

namespace ErdosHajnal.Critical

/-- Preservation for an arbitrary real threshold, with an exact weak bound
on its drop. -/
theorem first_preserved_of_real_threshold {a a' w w' : ℕ} {lower upper : ℝ}
    (ha : a' ≤ a) (hw : w' ≤ w)
    (old : (a : ℝ) * (w : ℝ) < upper)
    (new : lower ≤ (a' : ℝ) * (w' : ℝ))
    (slack : upper ≤ lower + (w : ℝ)) : a' = a := by
  by_cases same : a' = a
  · exact same
  · have less : a' < a := lt_of_le_of_ne ha same
    have caught : ((a' * w' + w : ℕ) : ℝ) ≤ ((a * w : ℕ) : ℝ) :=
      Nat.cast_le.mpr (product_gap_if_first_drops less hw)
    have gap : (a' : ℝ) * (w' : ℝ) + (w : ℝ) ≤ (a : ℝ) * (w : ℝ) := by
      simpa only [Nat.cast_add, Nat.cast_mul] using caught
    exact False.elim ((not_lt_of_ge ((add_le_add_right new (w : ℝ)).trans gap)) (old.trans_le slack))

/-- The dual real-threshold lemma. -/
theorem second_preserved_of_real_threshold {a a' w w' : ℕ} {lower upper : ℝ}
    (ha : a' ≤ a) (hw : w' ≤ w)
    (old : (a : ℝ) * (w : ℝ) < upper)
    (new : lower ≤ (a' : ℝ) * (w' : ℝ))
    (slack : upper ≤ lower + (a : ℝ)) : w' = w :=
  first_preserved_of_real_threshold hw ha (by simpa only [mul_comm] using old)
    (by simpa only [mul_comm] using new) slack

/-- In a product-critical deletion, independence number is unchanged when
`d^c ≤ ω`, for `0 ≤ c ≤ 1`. Here `m` is the remaining size and `d` the
deleted size. -/
theorem preserve_alpha_of_small_deletion {a a' w w' m d : ℕ} {c : ℝ}
    (hc0 : 0 ≤ c) (hc1 : c ≤ 1) (ha : a' ≤ a) (hw : w' ≤ w)
    (old : (a : ℝ) * (w : ℝ) < ((m : ℝ) + (d : ℝ)) ^ c)
    (new : (m : ℝ) ^ c ≤ (a' : ℝ) * (w' : ℝ))
    (small : (d : ℝ) ^ c ≤ (w : ℝ)) : a' = a :=
  first_preserved_of_real_threshold ha hw old new
    ((Real.rpow_add_le_add_rpow (Nat.cast_nonneg _) (Nat.cast_nonneg _) hc0 hc1).trans
      (add_le_add_left small ((m : ℝ) ^ c)))

/-- The clique number is unchanged when `d^c ≤ α` under the same conditions. -/
theorem preserve_omega_of_small_deletion {a a' w w' m d : ℕ} {c : ℝ}
    (hc0 : 0 ≤ c) (hc1 : c ≤ 1) (ha : a' ≤ a) (hw : w' ≤ w)
    (old : (a : ℝ) * (w : ℝ) < ((m : ℝ) + (d : ℝ)) ^ c)
    (new : (m : ℝ) ^ c ≤ (a' : ℝ) * (w' : ℝ))
    (small : (d : ℝ) ^ c ≤ (a : ℝ)) : w' = w :=
  second_preserved_of_real_threshold ha hw old new
    ((Real.rpow_add_le_add_rpow (Nat.cast_nonneg _) (Nat.cast_nonneg _) hc0 hc1).trans
      (add_le_add_left small ((m : ℝ) ^ c)))

#print axioms first_preserved_of_real_threshold
#print axioms second_preserved_of_real_threshold
#print axioms preserve_alpha_of_small_deletion
#print axioms preserve_omega_of_small_deletion

end ErdosHajnal.Critical
