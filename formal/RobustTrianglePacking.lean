import JoinedHaloPalette

/-!
# Robust transversal triangles in three frames

The first proof isolates the exact prism obstruction. The remaining proofs
show how a list of vertex-disjoint triangles supplies a witness avoiding
all six possible off-diagonal contacts. No graph sparsity theorem is used.
-/

namespace ErdosHajnal.PrismFinitePattern

variable {V I : Type} (R : V → V → Prop)

/-- Distinct coordinates of an ordered triangle are adjacent. -/
def IsTriangle3 (p : Fin 3 → V) : Prop :=
  ∀ i j, i ≠ j → R (p i) (p j)

/-- In each of the three frames, every pair of distinct arms is joined. -/
def OwnFrameJoins (arm : Fin 3 → I → V → Prop) : Prop :=
  ∀ k a b, a ≠ b → ∀ u v, arm k a u → arm k b v → R u v

/-- Two transversal triangles with no off-diagonal contact must share one of
their three arm coordinates in a prism-free host. The labeled induced
embedding used in the proof also certifies that the six vertices are
distinct if all three coordinates differ. -/
theorem triangle_armTuples_agree_of_offDiagonal_nonadjacent
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {arm : Fin 3 → I → V → Prop} (joins : OwnFrameJoins R arm)
    {s t : Fin 3 → I} {p q : Fin 3 → V}
    (hp : ∀ k, arm k (s k) (p k)) (hq : ∀ k, arm k (t k) (q k))
    (pTriangle : IsTriangle3 R p) (qTriangle : IsTriangle3 R q)
    (off : ∀ i j, i ≠ j → ¬ R (p i) (q j)) : ∃ k, s k = t k := by
  classical
  apply Classical.byContradiction
  intro hn
  have diag (k : Fin 3) : R (p k) (q k) :=
    joins k (s k) (t k) (fun eq => hn ⟨k, eq⟩) (p k) (q k) (hp k) (hq k)
  refine hfree ⟨triangleMatchSlot (p 0) (p 1) (p 2) (q 0) (q 1) (q 2), ?_⟩
  exact triangle_matching_induced_embedding R loopless symm
    (pTriangle 0 1 (by decide)) (pTriangle 0 2 (by decide)) (pTriangle 1 2 (by decide))
    (qTriangle 0 1 (by decide)) (qTriangle 0 2 (by decide)) (qTriangle 1 2 (by decide))
    (diag 0) (diag 1) (diag 2)
    (off 0 1 (by decide)) (off 0 2 (by decide)) (off 1 0 (by decide))
    (off 1 2 (by decide)) (off 2 0 (by decide)) (off 2 1 (by decide))

/-- A list of vertex-disjoint pieces longer than a forbidden list has a piece
avoiding that entire list. Lists need not be duplicate-free: only the packing
condition matters, and repetitions in the forbidden list are harmless. -/
theorem vertexDisjointPacking_avoids_shortList {P : Type} (contains : P → V → Prop)
    (pack : List P) (bad : List V) (size : bad.length < pack.length)
    (disjoint : pack.Pairwise (fun p q => ∀ x, contains p x → ¬ contains q x)) :
    ∃ p ∈ pack, ∀ x, contains p x → x ∉ bad := by
  classical
  letI : DecidableEq V := fun x y => Classical.propDecidable (x = y)
  induction pack generalizing bad with
  | nil => simp at size
  | cons p tail ih =>
    by_cases ok : ∀ x, contains p x → x ∉ bad
    · exact ⟨p, by simp, ok⟩
    · have blocked : ∃ x ∈ bad, contains p x := by
        apply Classical.byContradiction
        intro n
        apply ok
        intro x h hx
        exact n ⟨x, hx, h⟩
      obtain ⟨x, hx, inP⟩ := blocked
      obtain ⟨away, tailDisjoint⟩ := List.pairwise_cons.mp disjoint
      have small : (bad.erase x).length < tail.length := by
        rw [List.length_erase_of_mem hx]
        have pos : 0 < bad.length := by
          cases bad with
          | nil => simp at hx
          | cons => simp
        simp only [List.length_cons] at size
        omega
      obtain ⟨q, hq, avoid⟩ := ih (bad.erase x) small tailDisjoint
      refine ⟨q, by simp [hq], ?_⟩
      intro y hqy hy
      have yne : y ≠ x := by
        intro eq
        subst y
        exact away q hq x inP hqy
      exact avoid y hqy ((List.mem_erase_of_ne yne).mpr hy)

private theorem cases3 (i : Fin 3) : i = 0 ∨ i = 1 ∨ i = 2 := by omega

/-- Robustness at integral remote neighbor budget `d`: more than `6*d`
vertex-disjoint transversal triangles in this arm tuple. -/
def RobustTriangleTuple (arm : Fin 3 → I → V → Prop) (s : Fin 3 → I) (d : Nat) : Prop :=
  ∃ pack : List (Fin 3 → V), 6 * d < pack.length ∧
    pack.Pairwise (fun p q => ∀ i j, p i ≠ q j) ∧
    ∀ q ∈ pack, IsTriangle3 R q ∧ ∀ k, arm k (s k) (q k)

/-- Two robust arm tuples must share one of their three coordinates in a
prism-free host. The remote-neighbor hypothesis needs only a finite list
cover of length at most `d` for each ordered pair of different frames.
The first tuple in fact needs only one transversal triangle. -/
theorem robustTriangleTuples_share_coordinate
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {arm : Fin 3 → I → V → Prop} (joins : OwnFrameJoins R arm)
    {s t : Fin 3 → I} {d : Nat}
    (remote : ∀ i j, i ≠ j → ∀ x, arm i (s i) x →
      ∃ L : List V, L.length ≤ d ∧ ∀ y, arm j (t j) y → R x y → y ∈ L)
    (first : RobustTriangleTuple R arm s d) (second : RobustTriangleTuple R arm t d) :
    ∃ k, s k = t k := by
  classical
  obtain ⟨firstPack, lFirst, _, goodFirst⟩ := first
  obtain ⟨pack, lPack, packDisjoint, goodPack⟩ := second
  have hasFirst : ∃ p, IsTriangle3 R p ∧ ∀ k, arm k (s k) (p k) := by
    cases firstPack with
    | nil => simp at lFirst
    | cons hd tl => exact ⟨hd, goodFirst hd (by simp)⟩
  obtain ⟨p, pTriangle, hp⟩ := hasFirst
  have cov (i j : Fin 3) : ∃ L : List V, L.length ≤ d ∧
      ∀ y, i ≠ j → arm j (t j) y → R (p i) y → y ∈ L := by
    by_cases eq : i = j
    · exact ⟨[], Nat.zero_le _, fun _ ne => False.elim (ne eq)⟩
    · obtain ⟨L, ls, lc⟩ := remote i j eq (p i) (hp i)
      exact ⟨L, ls, fun y _ => lc y⟩
  let near (i j : Fin 3) := Classical.choose (cov i j)
  have sizeNear (i j : Fin 3) : (near i j).length ≤ d := (Classical.choose_spec (cov i j)).1
  have memNear (i j : Fin 3) (y : V) :
      i ≠ j → arm j (t j) y → R (p i) y → y ∈ near i j := (Classical.choose_spec (cov i j)).2 y
  let bad := near 0 1 ++ near 0 2 ++ near 1 0 ++ near 1 2 ++ near 2 0 ++ near 2 1
  have sizeBad : bad.length < pack.length := by
    have d01 := sizeNear 0 1
    have d02 := sizeNear 0 2
    have d10 := sizeNear 1 0
    have d12 := sizeNear 1 2
    have d20 := sizeNear 2 0
    have d21 := sizeNear 2 1
    simp only [bad, List.length_append]
    omega
  have packDisjoint' :
      pack.Pairwise (fun u v => ∀ x, (∃ i, u i = x) → ¬ ∃ j, v j = x) := by
    apply packDisjoint.imp
    intro u v disj x hu hv
    obtain ⟨i, hi⟩ := hu
    obtain ⟨j, hj⟩ := hv
    exact disj i j (hi.trans hj.symm)
  obtain ⟨q, hq, avoid⟩ := vertexDisjointPacking_avoids_shortList
    (fun q : Fin 3 → V => fun x => ∃ k, q k = x) pack bad sizeBad packDisjoint'
  obtain ⟨qTriangle, hqArm⟩ := goodPack q hq
  apply triangle_armTuples_agree_of_offDiagonal_nonadjacent R loopless symm hfree joins
    hp hqArm pTriangle qTriangle
  intro i j ne e
  have hit := memNear i j (q j) ne (hqArm j) e
  apply avoid (q j) ⟨j, rfl⟩
  rcases cases3 i with rfl | rfl | rfl <;> rcases cases3 j with rfl | rfl | rfl <;>
    first | exact False.elim (ne rfl) | simp [bad, List.mem_append, hit]

#print axioms triangle_armTuples_agree_of_offDiagonal_nonadjacent
#print axioms vertexDisjointPacking_avoids_shortList
#print axioms robustTriangleTuples_share_coordinate

end ErdosHajnal.PrismFinitePattern
