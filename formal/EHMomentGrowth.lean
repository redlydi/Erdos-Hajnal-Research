import Lean

namespace EHMomentGrowth

def bx (a b : Bool) : Bool := if a then !b else b
infixl:65 " ⊻ᵦ " => bx

/-- Spin factors around a tested triangle cancel exactly. -/
theorem triangle_spin_cancel (a b c : Bool) :
    (a ⊻ᵦ b) ⊻ᵦ (b ⊻ᵦ c) ⊻ᵦ (c ⊻ᵦ a) = false := by
  cases a <;> cases b <;> cases c <;> decide

/-- Spin factors around a tested four-cycle likewise cancel. -/
theorem four_cycle_spin_cancel (a b c d : Bool) :
    (a ⊻ᵦ b) ⊻ᵦ (b ⊻ᵦ c) ⊻ᵦ (c ⊻ᵦ d) ⊻ᵦ (d ⊻ᵦ a) = false := by
  cases a <;> cases b <;> cases c <;> cases d <;> decide

def spin (a : Bool) : Int := if a then -1 else 1

/-- Pair signings by flipping one odd-incidence vertex. -/
theorem odd_incidence_pair (a : Bool) (remaining : Int) :
    spin a * remaining + spin (!a) * remaining = 0 := by
  cases a <;> simp [spin] <;> omega

#print axioms triangle_spin_cancel
#print axioms four_cycle_spin_cancel
#print axioms odd_incidence_pair

end EHMomentGrowth
