import Std

/-! Any triangle-free graph Q can be forced as an induced subgraph of a
triangle-free host by requesting an ordinary copy of a triangle-free extension.
Two ordered witnesses for the same unordered nonedge do no harm. -/
namespace InducedForcing

abbrev Miss {A : Type} (Q : A → A → Prop) :=
  {p : A × A // p.1 ≠ p.2 ∧ ¬ Q p.1 p.2}

abbrev Inc {A : Type} {Q : A → A → Prop} (x : A) (p : Miss Q) : Prop :=
  x = p.val.1 ∨ x = p.val.2

def Lift {A : Type} (Q : A → A → Prop) : (A ⊕ Miss Q) → (A ⊕ Miss Q) → Prop
  | .inl a, .inl b => Q a b
  | .inl a, .inr p => Inc a p
  | .inr p, .inl a => Inc a p
  | .inr _, .inr _ => False

abbrev TriangleFree {V : Type} (E : V → V → Prop) : Prop :=
  ∀ x y z, E x y → E y z → E z x → False

private theorem quiet {A : Type} (Q : A → A → Prop)
    (irr : ∀ a, ¬ Q a a) (symm : ∀ a b, Q a b → Q b a)
    (p : Miss Q) (a b : A) (ha : Inc a p) (hb : Inc b p) : ¬ Q a b := by
  rcases ha with rfl | rfl <;> rcases hb with rfl | rfl
  · exact irr _
  · exact p.property.2
  · exact fun h => p.property.2 (symm _ _ h)
  · exact irr _

theorem lift_triangleFree {A : Type} (Q : A → A → Prop)
    (irr : ∀ a, ¬ Q a a) (symm : ∀ a b, Q a b → Q b a)
    (ht : TriangleFree Q) : TriangleFree (Lift Q) := by
  intro x y z xy yz zx
  cases x with
  | inl a =>
    cases y with
    | inl b =>
      cases z with
      | inl c => exact ht a b c xy yz zx
      | inr p => exact quiet Q irr symm p a b zx yz xy
    | inr p =>
      cases z with
      | inl b => exact quiet Q irr symm p b a yz xy zx
      | inr _ => exact yz
  | inr p =>
    cases y with
    | inl a =>
      cases z with
      | inl b => exact quiet Q irr symm p a b xy zx yz
      | inr _ => exact zx
    | inr _ => exact xy

/-- Restricting the ordinary embedding to original vertices yields an induced
embedding of Q. Thus this result does not assume the desired induced copy. -/
theorem lift_forces_induced {A V : Type} (Q : A → A → Prop) (E : V → V → Prop)
    (irr : ∀ x, ¬ E x x) (ht : TriangleFree E) (f : A ⊕ Miss Q → V)
    (inj : ∀ x y, f x = f y → x = y)
    (map : ∀ x y, Lift Q x y → E (f x) (f y)) :
    ∃ g : A → V, (∀ a b, g a = g b → a = b) ∧ ∀ a b, E (g a) (g b) ↔ Q a b := by
  refine ⟨fun a => f (.inl a), ?_, ?_⟩
  · intro a b eq
    exact Sum.inl.inj (inj _ _ eq)
  · intro a b
    constructor
    · intro hab
      by_cases good : Q a b
      · exact good
      · exfalso
        by_cases eq : a = b
        · subst b
          exact irr _ hab
        · let p : Miss Q := ⟨(a,b), eq, good⟩
          apply ht (f (.inl a)) (f (.inl b)) (f (.inr p)) hab
          · exact map _ _ (show Inc b p from Or.inr rfl)
          · exact map _ _ (show Inc a p from Or.inl rfl)
    · exact fun q => map (.inl a) (.inl b) q

#print axioms lift_triangleFree
#print axioms lift_forces_induced
end InducedForcing
