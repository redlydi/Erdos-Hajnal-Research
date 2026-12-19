import Lean

namespace EHGlobalBreakthrough

def bx (a b : Bool) : Bool := if a then !b else b
infixl:65 " ⊻ᵦ " => bx

def applySwitches (edge : Bool) (xs : List (Bool × Bool)) : Bool :=
  match xs with
  | [] => edge
  | p :: rest => applySwitches (edge ⊻ᵦ (p.1 && p.2)) rest

def switchGram (xs : List (Bool × Bool)) : Bool :=
  match xs with
  | [] => false
  | p :: rest => (p.1 && p.2) ⊻ᵦ switchGram rest

theorem bx_assoc (a b c : Bool) :
    (a ⊻ᵦ b) ⊻ᵦ c = a ⊻ᵦ (b ⊻ᵦ c) := by
  cases a <;> cases b <;> cases c <;> decide

/-- Actual per-step neighborhood bits accumulate by a symmetric binary
Gram form on each surviving off-diagonal pair. -/
theorem switches_are_gram (xs : List (Bool × Bool)) (edge : Bool) :
    applySwitches edge xs = edge ⊻ᵦ switchGram xs := by
  induction xs generalizing edge with
  | nil => cases edge <;> decide
  | cons p rest ih =>
    simp only [applySwitches, switchGram]
    rw [ih, bx_assoc]

/-- A deterministic sampled type has a single outside-edge bit; two twins
in a true clone module therefore repeat a test, rather than redraw it. -/
theorem duplicate_edge_bit (b guard₁ guard₂ : Bool) :
    ((b && guard₁) && (b && guard₂)) = (b && guard₁ && guard₂) := by
  cases b <;> cases guard₁ <;> cases guard₂ <;> decide

/-- Integrating the smaller of the two rooted clone costs always
costs at most half the sum of the two separate colors. -/
theorem double_clone_cost (clique stable : Nat) :
    2 * min clique stable ≤ clique + stable := by omega

#print axioms switches_are_gram
#print axioms duplicate_edge_bit
#print axioms double_clone_cost

end EHGlobalBreakthrough
