import Lean

namespace EHSpectralConflict

/-- Nonzero rectangular gauge difference over the integers. This is the
algebraic cancellation used in the corresponding finite-field example. -/
theorem integer_gauge_cancellation {i i' j j' z z' : Int}
    (hi : i ≠ i') (hj : j ≠ j')
    (h₁ : z - i * j = z' - i' * j)
    (h₂ : z - i * j' = z' - i' * j') : False := by
  have hz : (i - i') * (j - j') = 0 := by
    simp only [Int.sub_mul, Int.mul_sub]
    omega
  rcases Int.mul_eq_zero.mp hz with h | h
  · exact hi (by omega)
  · exact hj (by omega)

def tab : Nat → Nat → Nat
  | 0, 0 => 0
  | 0, 1 => 12
  | 0, 2 => 10
  | 0, _ => 9
  | 1, 0 => 6
  | 1, 1 => 8
  | 1, 2 => 1
  | 1, _ => 3
  | _, 0 => 4
  | _, 1 => 2
  | _, 2 => 7
  | _, _ => 5

def hostAdjacent (x y : Nat) : Bool :=
  let d := (x + 13 - y) % 13
  d == 1 || d == 5 || d == 8 || d == 12

def rWrong (i j k : Nat) : Bool := hostAdjacent (tab i j) (tab i k)
def cWrong (j i k : Nat) : Bool := (i != k) && !(hostAdjacent (tab i j) (tab k j))

def rectangle (i i' j j' : Nat) : Bool :=
  i != i' && j != j' && rWrong i j j' && rWrong i' j j' &&
    cWrong j i i' && cWrong j' i i'

/-- The genuine physical G13 grid has both wrong signs at every cell. -/
theorem grid_local_degrees :
    (List.range 3).all (fun i => (List.range 4).all (fun j =>
      ((List.range 4).filter (rWrong i j)).length == 1 &&
      ((List.range 3).filter (cWrong j i)).length == 2)) = true := by decide

/-- Nevertheless no actual four-cell rectangle alternates the wrong signs. -/
theorem grid_no_alternating_rectangle :
    (List.range 3).all (fun i => (List.range 3).all (fun i' =>
      (List.range 4).all (fun j => (List.range 4).all (fun j' =>
        !(rectangle i i' j j'))))) = true := by decide

/-- A minimal list of actual agreement sets has a private anchor for every type. -/
theorem private_anchor_of_minimal_cover {I B : Type} (active : I → Prop)
    (agrees : I → B → Prop)
    (cover : ∀ x, ∃ j, active j ∧ agrees j x)
    (minimal : ∀ i, active i → ¬ (∀ x, ∃ j, active j ∧ j ≠ i ∧ agrees j x))
    (i : I) (hi : active i) :
    ∃ x, agrees i x ∧ ∀ j, active j → j ≠ i → ¬ agrees j x := by
  classical
  have bad : ∃ x, ¬ (∃ j, active j ∧ j ≠ i ∧ agrees j x) := by
    apply Classical.byContradiction
    intro hn
    apply minimal i hi
    intro x
    apply Classical.byContradiction
    intro hx
    exact hn ⟨x, hx⟩
  rcases bad with ⟨x, hx⟩
  rcases cover x with ⟨j, hj, hjx⟩
  have e : j = i := by
    apply Classical.byContradiction
    intro hne
    exact hx ⟨j, hj, hne, hjx⟩
  subst j
  exact ⟨x, hjx, fun k hk hki hkx => hx ⟨k, hk, hki, hkx⟩⟩

#print axioms private_anchor_of_minimal_cover
#print axioms integer_gauge_cancellation
#print axioms grid_local_degrees
#print axioms grid_no_alternating_rectangle

end EHSpectralConflict
