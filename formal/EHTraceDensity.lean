import Lean

namespace EHTraceDensity

/-- Finite pair-rank arithmetic used when different rooted trace constraints
are charged only at their first discarded component. -/
theorem square_sum_two (a b : Int) :
    (a+b)*(a+b) ≤ 2*(a*a+b*b) := by
  have hh : 0 ≤ (a-b)*(a-b) := by
    by_cases h : 0 ≤ a-b
    · exact Int.mul_nonneg h h
    · have h' : a-b ≤ 0 := by omega
      exact Int.mul_nonneg_of_nonpos_of_nonpos h' h'
  simp only [Int.sub_mul, Int.mul_sub, Int.add_mul, Int.mul_add] at hh ⊢
  rw [Int.mul_comm b a] at *
  omega

def tri : Nat → Nat
 | 0 => 0
 | k+1 => tri k + (k+1)

theorem twice_tri (n : Nat) : 2 * tri n = n * (n + 1) := by
  induction n with
  | zero => decide
  | succ n ih =>
    rw [tri, Nat.mul_add, ih]
    simp only [Nat.succ_eq_add_one, Nat.add_mul, Nat.mul_add, Nat.one_mul]
    omega

/-- An empty tail at the earlier broad-rank threshold cannot be improved
merely by replacing one positive width factor by a larger one. -/
theorem monotone_scale_product (s a l : Int) (hs : 0 ≤ s) (h : l ≤ a) :
    s*l ≤ s*a := Int.mul_le_mul_of_nonneg_left h hs

#print axioms square_sum_two
#print axioms twice_tri
#print axioms monotone_scale_product

end EHTraceDensity
