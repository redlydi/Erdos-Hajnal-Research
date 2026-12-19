import Lean

namespace EHGlobalCompatibility

/-- Fixed physical shore: the deletion threshold at one half of a common denominator. -/
def heavyCount (den : Nat) : List Nat → Nat
  | [] => 0
  | x :: xs => (if den ≤ 2 * x then 1 else 0) + heavyCount den xs

def bankMass : List Nat → Nat
  | [] => 0
  | x :: xs => x + bankMass xs

/-- Every wrong pair covered fractionally is hit by rounding both endpoint weights at one half. -/
theorem threshold_covers_edge {den x y : Nat} (h : den ≤ x + y) :
    den ≤ 2 * x ∨ den ≤ 2 * y := by
  omega

/-- One rounding operation respects the scaled charge on each entire bank. -/
theorem threshold_bank_budget (den : Nat) (xs : List Nat) :
    den * heavyCount den xs ≤ 2 * bankMass xs := by
  induction xs with
  | nil => simp [heavyCount, bankMass]
  | cons x xs ih =>
    by_cases h : den ≤ 2 * x <;>
      simp [heavyCount, bankMass, h, Nat.mul_add] <;> omega

/-- Integer budget form; the physical list has one entry for each actual label. -/
theorem threshold_bank_integer_budget {den budget : Nat} (xs : List Nat)
    (h : bankMass xs ≤ den * budget) (hd : 0 < den) :
    heavyCount den xs ≤ 2 * budget := by
  have h₁ := threshold_bank_budget den xs
  have h₂ : 2 * bankMass xs ≤ 2 * (den * budget) := Nat.mul_le_mul_left 2 h
  have h₃ : den * heavyCount den xs ≤ den * (2 * budget) := by
    calc
      den * heavyCount den xs ≤ 2 * bankMass xs := h₁
      _ ≤ 2 * (den * budget) := h₂
      _ = den * (2 * budget) := by ac_rfl
  exact Nat.le_of_mul_le_mul_left h₃ hd

/-- Three real role types with an inconsistent equality/equality/inequality cycle. -/
def onAB (a b : Bool) : Prop := a = b
def onBC (b c : Bool) : Prop := b = c
def onCA (c a : Bool) : Prop := c ≠ a

theorem every_two_checks_have_a_witness :
    (∃ a b c, onAB a b ∧ onBC b c) ∧
    (∃ a b c, onAB a b ∧ onCA c a) ∧
    (∃ a b c, onBC b c ∧ onCA c a) := by
  exact ⟨⟨false, false, false, rfl, rfl⟩,
         ⟨false, false, true, rfl, by intro h; cases h⟩,
         ⟨false, true, true, rfl, by intro h; cases h⟩⟩

theorem no_joint_witness : ¬ (∃ a b c, onAB a b ∧ onBC b c ∧ onCA c a) := by
  rintro ⟨a, b, c, hab, hbc, hca⟩
  exact hca (Eq.trans hbc.symm hab.symm)

#print axioms threshold_covers_edge
#print axioms threshold_bank_budget
#print axioms threshold_bank_integer_budget
#print axioms every_two_checks_have_a_witness
#print axioms no_joint_witness

end EHGlobalCompatibility
