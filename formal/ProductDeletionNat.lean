import Std

/-!
# Exact integer loss in a monotone two-factor product

For graph deletion the two factors are the old and new independence and clique
numbers. This module isolates the arithmetic, with no graph prerequisites.
-/

namespace ErdosHajnal.Critical

/-- If the first integer factor falls and the second cannot increase, the
product falls by at least the entire old second factor. -/
theorem product_gap_if_first_drops {a a' w w' : Nat}
    (first : a' < a) (second : w' ≤ w) :
    a' * w' + w ≤ a * w := by
  calc
    a' * w' + w ≤ a' * w + w := Nat.add_le_add_right (Nat.mul_le_mul_left a' second) w
    _ = (a' + 1) * w := by rw [Nat.add_mul, Nat.one_mul]
    _ ≤ a * w := Nat.mul_le_mul_right w (Nat.succ_le_of_lt first)

/-- The same integer loss with the factors interchanged. -/
theorem product_gap_if_second_drops {a a' w w' : Nat}
    (first : a' ≤ a) (second : w' < w) :
    a' * w' + a ≤ a * w := by
  simpa only [Nat.mul_comm] using product_gap_if_first_drops second first

/-- The deletion preserves the first factor if the drop of threshold is
at most the old second factor. Equality of the threshold drop is allowed:
the old product is strictly below its threshold. -/
theorem first_preserved_of_nat_threshold {a a' w w' lower upper : Nat}
    (ha : a' ≤ a) (hw : w' ≤ w) (old : a * w < upper) (new : lower ≤ a' * w')
    (slack : upper ≤ lower + w) : a' = a := by
  by_cases same : a' = a
  · exact same
  · have less : a' < a := by omega
    have gap := product_gap_if_first_drops less hw
    omega

/-- Dual deletion preservation for the second factor. -/
theorem second_preserved_of_nat_threshold {a a' w w' lower upper : Nat}
    (ha : a' ≤ a) (hw : w' ≤ w) (old : a * w < upper) (new : lower ≤ a' * w')
    (slack : upper ≤ lower + a) : w' = w := by
  simpa only [Nat.mul_comm] using
    (first_preserved_of_nat_threshold hw ha (by simpa only [Nat.mul_comm] using old)
      (by simpa only [Nat.mul_comm] using new) slack)

#print axioms product_gap_if_first_drops
#print axioms product_gap_if_second_drops
#print axioms first_preserved_of_nat_threshold
#print axioms second_preserved_of_nat_threshold

end ErdosHajnal.Critical
