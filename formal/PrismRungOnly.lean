import Std

/-! Exact two-vertex extension of an induced triangular prism in a simple
graph. This checks only a local obstruction, not an extraction theorem. -/
namespace PrismRungOnly

/-- Adjacency of the ordinary six-cycle in cyclic order. -/
def cycleAdj (i j : Fin 6) : Bool :=
  (i.val + 1) % 6 == j.val || (j.val + 1) % 6 == i.val

/-- Vertices 0,1,2 and 3,4,5 are the two triangles, with 0–3,1–4,2–5
as rungs. Vertices 6,7 see respectively exactly the first and second
rungs. This completion includes the putative edge 6–7. -/
def completion (i j : Fin 8) : Bool :=
  let a := min i.val j.val
  let b := max i.val j.val
  if a == b then false
  else if b < 6 then a / 3 == b / 3 || a % 3 == b % 3
  else if b == 6 then a == 0 || a == 3
  else a == 1 || a == 4 || a == 6

abbrev freePair (i j : Fin 8) : Prop :=
  (i = 6 ∧ j = 7) ∨ (i = 7 ∧ j = 6)

/-- The cyclic witness is u,v,a₂,a₃,b₃,b₁. -/
private def witness (i : Fin 6) : Fin 8 :=
  match i.val with
  | 0 => 6
  | 1 => 7
  | 2 => 1
  | 3 => 2
  | 4 => 5
  | _ => 3

private theorem witness_inj :
    ∀ i j : Fin 6, witness i = witness j → i = j := by decide

private theorem witness_exact :
    ∀ i j : Fin 6, completion (witness i) (witness j) = cycleAdj i j := by decide

private theorem freePair_adj :
    ∀ i j : Fin 8, freePair i j → completion i j = true := by decide

abbrev InducedSixCycle {V : Type} (E : V → V → Prop) : Prop :=
  ∃ g : Fin 6 → V, (∀ i j, g i = g j → i = j) ∧
    (∀ i j, E (g i) (g j) ↔ cycleAdj i j = true)

/-- The eight named vertices are distinct, and the local graph is
prescribed on every ordered pair *except* the pair of outsiders.
In any induced-six-cycle-free graph, that pair cannot be an edge. -/
theorem rung_only_anticomplete {V : Type} (E : V → V → Prop)
    (symm : ∀ a b, E a b → E b a) (noCycle : ¬ InducedSixCycle E)
    (p : Fin 8 → V) (inj : ∀ i j, p i = p j → i = j)
    (types : ∀ i j, ¬ freePair i j → (E (p i) (p j) ↔ completion i j = true)) :
    ¬ E (p 6) (p 7) := by
  intro edge
  have full : ∀ i j, E (p i) (p j) ↔ completion i j = true := by
    intro i j
    by_cases h : freePair i j
    · have yes := freePair_adj i j h
      rcases h with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩
      · exact ⟨fun _ => yes, fun _ => edge⟩
      · exact ⟨fun _ => yes, fun _ => symm _ _ edge⟩
    · exact types i j h
  apply noCycle
  refine ⟨fun i => p (witness i), ?_, ?_⟩
  · intro i j h
    exact witness_inj i j (inj _ _ h)
  · intro i j
    change E (p (witness i)) (p (witness j)) ↔ cycleAdj i j = true
    rw [full, witness_exact]

#print axioms rung_only_anticomplete
end PrismRungOnly
