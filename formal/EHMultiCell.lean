import Lean

namespace EHMultiCell

def bx (a b : Bool) : Bool := if a then !b else b
infixl:65 " ⊻ᵦ " => bx

/-- Two anchored fan discrepancies exactly recover the total sign error. -/
theorem fan_identity (f f_anchor col row a b : Bool) :
    (f ⊻ᵦ f_anchor ⊻ᵦ a ⊻ᵦ b) =
      ((f ⊻ᵦ col ⊻ᵦ a) ⊻ᵦ (col ⊻ᵦ row ⊻ᵦ b) ⊻ᵦ (row ⊻ᵦ f_anchor)) := by
  cases f <;> cases f_anchor <;> cases col <;> cases row <;>
    cases a <;> cases b <;> decide

/-- If the wrong sign remains after both masks, it was a discrepancy. -/
theorem kept_wrong_was_error (trueBit leftBit rightBit desired : Bool)
    (h : leftBit ⊻ᵦ rightBit = desired) (err : trueBit ≠ desired) :
    trueBit ≠ (leftBit ⊻ᵦ rightBit) := by
  simpa only [h] using err

/-- Product-law wrong mass pays either minority deletion when the majority
endpoint bits agree (the second bound is obtained by swapping a,b). -/
theorem phase_same (n a b : Int) (hb : 0 ≤ b) (ha : 2*a ≤ n) :
    n*a ≤ a*(n-b)+(n-a)*b := by
  have hh : 0 ≤ b*(n-2*a) := Int.mul_nonneg hb (by omega)
  rw [show 2*a = a+a by omega] at hh
  simp only [Int.mul_sub, Int.mul_add] at hh
  simp only [Int.mul_sub, Int.sub_mul]
  rw [Int.mul_comm a n, Int.mul_comm b n, Int.mul_comm b a] at *
  omega

/-- Opposite majority phases can instead pay for one fair common toss. -/
theorem phase_opposite (n a b : Int) (ha : 2*a ≤ n) (hb : n ≤ 2*b) :
    n*n ≤ 2*(a*(n-b)+(n-a)*b) := by
  have hh : 0 ≤ (n-2*a)*(2*b-n) := Int.mul_nonneg (by omega) (by omega)
  have ha' : 2*a = a+a := by omega
  have hb' : 2*b = b+b := by omega
  rw [ha',hb'] at hh
  simp only [Int.mul_sub, Int.sub_mul, Int.mul_add, Int.add_mul] at hh ⊢
  rw [Int.mul_comm a n] at *
  omega

#print axioms fan_identity
#print axioms kept_wrong_was_error
#print axioms phase_same
#print axioms phase_opposite
end EHMultiCell
