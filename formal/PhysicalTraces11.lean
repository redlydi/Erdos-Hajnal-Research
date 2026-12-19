import Lean
namespace PhysicalTraces11

theorem first_stop_room (m s d before added : Nat)
    (wide : m ≥ 2*s-1+d) (prior : before < s) (one : added ≤ d) :
    m - (before+added) ≥ s := by omega

theorem cubic_word_lengths (len : Nat) (long : len ≥ 5) :
    let t := (len+2)/3
    let d := 3*t-len
    2 ≤ t ∧ d ≤ 2 ∧ d < t ∧ 3*t-d = len := by omega

theorem wedge_coefficients (a b c : Int)
    (condition : (a=0 ∧ b=0 ∧ c=0) ∨
       (a+b+c=0 ∧ ((a=0 ∧ b=0) ∨ (a=0 ∧ c=0) ∨ (b=0 ∧ c=0)))) :
    a=0 ∧ b=0 ∧ c=0 := by omega

#print axioms first_stop_room
#print axioms cubic_word_lengths
#print axioms wedge_coefficients
end PhysicalTraces11
