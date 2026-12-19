namespace EHRefreshParity

def bx (a b : Bool) : Bool := if a then !b else b
infixl:65 " ⊻ᵦ " => bx

/-- Two legal individual refreshes cancel every full-parity contribution
except the rectangle at their actual intersecting pair of roles. -/
theorem cancel_outside_rectangle
    (c r r' s s' a b d e : Bool) :
    (c ⊻ᵦ r ⊻ᵦ s ⊻ᵦ a) ⊻ᵦ (c ⊻ᵦ r' ⊻ᵦ s ⊻ᵦ b) ⊻ᵦ
      (c ⊻ᵦ r ⊻ᵦ s' ⊻ᵦ d) ⊻ᵦ (c ⊻ᵦ r' ⊻ᵦ s' ⊻ᵦ e) =
      (a ⊻ᵦ b ⊻ᵦ d ⊻ᵦ e) := by
  cases c <;> cases r <;> cases r' <;> cases s <;> cases s' <;>
    cases a <;> cases b <;> cases d <;> cases e <;> decide

/-- The disagreement with the anchored separable word is exactly the
physical odd-rectangle event. -/
theorem anchor_disagreement (f f_row f_col f_anchor : Bool) :
    (f != (f_row ⊻ᵦ (f_col ⊻ᵦ f_anchor))) =
      (f ⊻ᵦ f_row ⊻ᵦ f_col ⊻ᵦ f_anchor) := by
  cases f <;> cases f_row <;> cases f_col <;> cases f_anchor <;> decide

/-- If every real rectangle is even, the same real anchor works everywhere. -/
theorem exact_separable {X Y : Type}
    (f : X → Y → Bool) (x₀ : X) (y₀ : Y)
    (h : ∀ x x' y y', f x y ⊻ᵦ f x' y ⊻ᵦ f x y' ⊻ᵦ f x' y' = false) :
    ∀ x y, f x y = f x y₀ ⊻ᵦ (f x₀ y ⊻ᵦ f x₀ y₀) := by
  intro x y
  have hh := h x x₀ y y₀
  generalize he : f x y = a at hh ⊢
  generalize he' : f x₀ y = b at hh ⊢
  generalize hd : f x y₀ = c at hh ⊢
  generalize hd' : f x₀ y₀ = d at hh ⊢
  cases a <;> cases b <;> cases c <;> cases d <;> simp_all [bx]

#print axioms cancel_outside_rectangle
#print axioms anchor_disagreement
#print axioms exact_separable

end EHRefreshParity
