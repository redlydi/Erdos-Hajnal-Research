import Std

/-! Integer-weight tensorization for feasible stable-set masses in lexicographic
powers. Applying the same lemma to the complement bounds clique masses too.
This is the graph step used for the type-class obstruction, not the global
Erdos-Hajnal assertion. The vertex list may have repetitions; feasibility
uses the same list. In applications enumerate the finite vertex set once. -/
namespace StableWordMass

def sumBy {V : Type} : List V → (V → Nat) → Nat
  | [], _ => 0
  | i :: l, f => f i + sumBy l f

theorem sumBy_mono {V : Type} (l : List V) (f g : V → Nat)
    (h : ∀ i, f i ≤ g i) : sumBy l f ≤ sumBy l g := by
  induction l with
  | nil => exact Nat.le_refl _
  | cons i l ih => exact Nat.add_le_add (h i) ih

theorem sumBy_mul {V : Type} (l : List V) (f : V → Nat) (b : Nat) :
    sumBy l (fun i => f i * b) = sumBy l f * b := by
  induction l with
  | nil => simp [sumBy]
  | cons i l ih => simp [sumBy, ih, Nat.add_mul]

def Word (V : Type) : Nat → Type
  | 0 => Unit
  | k+1 => V × Word V k

def lexEdge {V : Type} (E : V → V → Prop) :
    (k : Nat) → Word V k → Word V k → Prop
  | 0, _, _ => False
  | k+1, x, y => E x.1 y.1 ∨ (x.1 = y.1 ∧ lexEdge E k x.2 y.2)

noncomputable def restrictWeight (P : Prop) (w : Nat) : Nat := by
  classical
  exact if P then w else 0

noncomputable def mass {V : Type} (l : List V) (w : V → Nat) :
    (k : Nat) → (Word V k → Prop) → Nat
  | 0, S => restrictWeight (S ()) 1
  | k+1, S =>
    sumBy l (fun i => restrictWeight (∃ x : Word V k, S (i,x)) (w i) *
      mass l w k (fun x => S (i,x)))

def Stable {V : Type} (E : V → V → Prop) (S : V → Prop) : Prop :=
  ∀ x y, S x → S y → ¬ E x y

theorem stable_mass_le_power {V : Type} (E : V → V → Prop)
    (l : List V) (w : V → Nat) (cap : Nat)
    (feasible : ∀ S : V → Prop, Stable E S →
      sumBy l (fun i => restrictWeight (S i) (w i)) ≤ cap) :
    ∀ (k : Nat) (S : Word V k → Prop), Stable (lexEdge E k) S →
      mass l w k S ≤ cap ^ k := by
  intro k
  induction k with
  | zero =>
    intro S _
    classical
    by_cases h : S ()
    · simp [mass, restrictWeight, h]
    · simp [mass, restrictWeight, h]
  | succ k ih =>
    intro S hs
    let A : V → Prop := fun i => ∃ x : Word V k, S (i,x)
    have hA : Stable E A := by
      intro i j hi hj e
      obtain ⟨x,hx⟩ := hi
      obtain ⟨y,hy⟩ := hj
      exact hs (i,x) (j,y) hx hy (Or.inl e)
    have hS (i : V) : Stable (lexEdge E k) (fun x => S (i,x)) := by
      intro x y hx hy e
      exact hs (i,x) (i,y) hx hy (Or.inr ⟨rfl,e⟩)
    calc
      mass l w (k+1) S ≤ sumBy l (fun i => restrictWeight (A i) (w i) * cap^k) := by
        apply sumBy_mono
        intro i
        exact Nat.mul_le_mul_left _ (ih _ (hS i))
      _ = sumBy l (fun i => restrictWeight (A i) (w i)) * cap^k :=
        sumBy_mul l _ _
      _ ≤ cap * cap^k := Nat.mul_le_mul_right _ (feasible A hA)
      _ = cap^(k+1) := by rw [Nat.pow_succ, Nat.mul_comm cap]
#print axioms stable_mass_le_power
end StableWordMass
