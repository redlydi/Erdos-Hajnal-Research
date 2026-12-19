import Lean

namespace EH.PosteriorFibres

/-- Kőnig gives a matching size and hence an actual wrong-edge budget. -/
theorem wrong_cut_budget (r s rank matching edges : Nat)
    (hRank : r + s ≤ rank + matching) (hCut : matching ≤ edges) :
    r + s - rank ≤ edges := by
  omega

/-- Half the small rank survives the large bank's absolute deficit. -/
theorem asymmetric_budget (r s rank e : Nat)
    (hRank : r + s ≤ rank + e) (hDeficit : 2 * rank ≤ 2 * r + s) :
    s ≤ 2 * e := by
  omega

/-- Reverse-ordered actual blocker payments, with no density approximation. -/
theorem retained_bank (size lost budget kept : Nat)
    (split : size = kept + lost) (payment : lost ≤ budget)
    (room : 2 * budget ≤ size) : size ≤ 2 * kept := by
  omega

/-- Integer AM-GM used by the exact-zero posterior cap. -/
theorem zero_pair_product (x y R : Int) (hx : 0 ≤ x) (hy : 0 ≤ y)
    (h : x + y ≤ R) : 4 * (x * y) ≤ R * R := by
  have ha : 0 ≤ (R - (x+y)) * (R + (x+y)) :=
    Int.mul_nonneg (by omega) (by omega)
  have hb : 0 ≤ (x-y) * (x-y) := by
    by_cases hxy : y ≤ x
    · exact Int.mul_nonneg (by omega) (by omega)
    · have hp : 0 ≤ -(x-y) := by omega
      simpa only [Int.neg_mul_neg] using Int.mul_nonneg hp hp
  simp only [Int.sub_mul, Int.mul_sub, Int.add_mul, Int.mul_add] at ha hb
  rw [Int.mul_comm y x] at ha hb
  rw [Int.mul_comm R x, Int.mul_comm R y] at ha
  omega

#print axioms wrong_cut_budget
#print axioms asymmetric_budget
#print axioms retained_bank
#print axioms zero_pair_product

end EH.PosteriorFibres
