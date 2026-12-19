import Std

namespace Round08

/-- Two empty lines and two complete lines cannot all be certified by
one core: summing the same four attachment degrees gives different totals. -/
theorem one_core_no_rectangle
    (a b c d k : Int)
    (r₁ : a + b = k - 1) (r₂ : c + d = k - 1)
    (c₁ : a + c = k) (c₂ : b + d = k) : False := by omega

/-- The arithmetic obstruction for all alternating incidence cycles. -/
theorem alternating_cycle
    (attachmentSum k d : Int) (hk : k > 0)
    (hrow : attachmentSum = k * (d - 1))
    (hcol : attachmentSum = k * d) : False := by
  rw [Int.mul_sub, Int.mul_one] at hrow
  omega

/-- If a common core certifies all but (potentially) one of four
    interfaces, the missing assertion really is required for a cycle. -/
theorem fourth_cannot_be_certified
    (a b c d k : Int)
    (r₁ : a + b = k - 1) (r₂ : c + d = k - 1)
    (c₁ : a + c = k) : b + d ≠ k := by
  intro c₂
  exact one_core_no_rectangle a b c d k r₁ r₂ c₁ c₂

/-- The numeric constraint on a square fully occupied physical array. -/
theorem square_grid_count
    (cells width n : Nat) (h : cells * width ≤ n)
    (d : Nat) :
    cells * (width - d) ≤ n := by
  exact Nat.le_trans (Nat.mul_le_mul_left cells (Nat.sub_le width d)) h

#print axioms one_core_no_rectangle
#print axioms alternating_cycle
#print axioms fourth_cannot_be_certified
#print axioms square_grid_count

end Round08
