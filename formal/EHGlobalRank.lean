import Lean

namespace EHGlobalRank

theorem certificate_constants :
    (283 : Nat)^2 > 2 * 200^2 ∧
    2 * 906^7 > 1000^7 ∧
    10 * 951^7 > 7 * 1000^7 ∧
    10 * 843^7 > 3 * 1000^7 ∧
    11^7 < 2 * 10^7 ∧
    2415 * 906 < 2200000 ∧
    14 * 951 * 1000 + 3415 * 3 * 843 < 22000000 ∧
    4*7000 > (6*2415 + 2*8*700) := by
  decide

theorem rectangle_decomposes {A B : Type} (f : A → B → Bool) (x₀ : A) (y₀ : B)
    (h : ∀ x y, Bool.xor (Bool.xor (f x y) (f x₀ y))
                         (Bool.xor (f x y₀) (f x₀ y₀)) = false) :
    ∀ x y, f x y = Bool.xor (f x y₀) (Bool.xor (f x₀ y) (f x₀ y₀)) := by
  intro x y
  have hh := h x y
  cases h₁ : f x y <;> cases h₂ : f x₀ y <;>
    cases h₃ : f x y₀ <;> cases h₄ : f x₀ y₀ <;>
    simp only [h₁, h₂, h₃, h₄] at hh ⊢ <;> (first | decide | simp at hh)

/-- Removing at most this total charge cannot spoil more than that many banks. -/
theorem aggregate_pruning (g bad total cut : Nat)
    (hbad : bad * cut ≤ total) (hbudget : total < g * cut) :
    bad < g := by
  exact Nat.lt_of_not_ge (fun h =>
    (Nat.not_lt_of_ge (Nat.le_trans (Nat.mul_le_mul_right cut h) hbad)) hbudget)

theorem product_budget (u v w z r s : Nat)
    (h₁ : u ≤ r) (h₂ : v ≤ r) (h₃ : w ≤ s) (h₄ : z ≤ s) :
    u*w + v*z ≤ (r+r)*s := by
  rw [Nat.add_mul]
  exact Nat.add_le_add (Nat.mul_le_mul h₁ h₃) (Nat.mul_le_mul h₂ h₄)

#print axioms certificate_constants
#print axioms rectangle_decomposes
#print axioms aggregate_pruning
#print axioms product_budget

end EHGlobalRank
