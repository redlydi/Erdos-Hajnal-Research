import Mathlib.Data.Finset.Powerset
import Mathlib.Data.Finset.Max

/-!
# Private columns for a minimum union subcover

The two shores are typed independently and the cross-relation is arbitrary.
The extracted cross relation is exactly an identity matrix on the chosen
rows, with an injective map to the original set of columns.
-/

namespace ErdosHajnal.Cut

variable {U W : Type*} (R : U → W → Prop)

/-- On the column set `B`, the subfamily `C` has the same union as `A`. -/
def SameNeighborhoodUnion (A : Finset U) (B : Finset W) (C : Finset U) : Prop :=
  ∀ b ∈ B, (∃ a ∈ A, R a b) ↔ (∃ c ∈ C, R c b)

/-- A subcover of minimum cardinality always exists, even for empty shores. -/
theorem exists_minimum_union_subcover (A : Finset U) (B : Finset W) :
    ∃ C ⊆ A, SameNeighborhoodUnion R A B C ∧
      ∀ D ⊆ A, SameNeighborhoodUnion R A B D → C.card ≤ D.card := by
  classical
  let P := A.powerset.filter (SameNeighborhoodUnion R A B)
  have memP {D} : D ∈ P ↔ D ⊆ A ∧ SameNeighborhoodUnion R A B D := by
    simp [P]
  have hP : P.Nonempty := ⟨A, memP.mpr ⟨fun _ h => h, fun _ _ => Iff.rfl⟩⟩
  obtain ⟨C, hC, hmin⟩ := P.exists_min_image Finset.card hP
  exact ⟨C, (memP.mp hC).1, (memP.mp hC).2, fun D hD hc => hmin D (memP.mpr ⟨hD, hc⟩)⟩

/-- Deleting a row of a minimum subcover loses a column covered by that
row alone. In particular this lemma does not use any forbidden subgraph. -/
theorem private_column_of_minimum {A : Finset U} {B : Finset W} {C : Finset U}
    (hC : C ⊆ A) (cover : SameNeighborhoodUnion R A B C)
    (minimum : ∀ D ⊆ A, SameNeighborhoodUnion R A B D → C.card ≤ D.card)
    (c : U) (hc : c ∈ C) :
    ∃ b ∈ B, R c b ∧ ∀ d ∈ C, d ≠ c → ¬ R d b := by
  classical
  by_contra hn
  have erased : C.erase c ⊆ A := (Finset.erase_subset _ _).trans hC
  have erasedCover : SameNeighborhoodUnion R A B (C.erase c) := by
    intro b hb
    constructor
    · intro seen
      by_contra hnone
      obtain ⟨d, hd, hdb⟩ := (cover b hb).mp seen
      have hdc : d = c := by
        by_contra hne
        exact hnone ⟨d, Finset.mem_erase.mpr ⟨hne, hd⟩, hdb⟩
      subst d
      exact hn ⟨b, hb, hdb, fun e he hne heb =>
        hnone ⟨e, Finset.mem_erase.mpr ⟨hne, he⟩, heb⟩⟩
    · rintro ⟨d, hd, hr⟩
      exact ⟨d, erased hd, hr⟩
  exact Nat.not_le_of_lt (Finset.card_erase_lt_of_mem hc) (minimum _ erased erasedCover)

/-- A private witness can be selected simultaneously for every row of any
minimum subcover. The iff proves there are no off-diagonal cross edges. -/
theorem minimum_union_subcover_exact_matching {A : Finset U} {B : Finset W} {C : Finset U}
    (hC : C ⊆ A) (cover : SameNeighborhoodUnion R A B C)
    (minimum : ∀ D ⊆ A, SameNeighborhoodUnion R A B D → C.card ≤ D.card) :
    ∃ f : {c // c ∈ C} ↪ {b // b ∈ B}, ∀ c d, R c.val (f d).val ↔ c = d := by
  classical
  have hw (d : {c // c ∈ C}) :
      ∃ b : {b // b ∈ B}, R d.val b.val ∧ ∀ c : {c // c ∈ C}, c ≠ d → ¬ R c.val b.val := by
    obtain ⟨b, hb, hdb, hpriv⟩ := private_column_of_minimum R hC cover minimum d.val d.property
    exact ⟨⟨b, hb⟩, hdb, fun c hne => hpriv c.val c.property (fun e => hne (Subtype.ext e))⟩
  choose f hf using hw
  have exactMatch (c d : {c // c ∈ C}) : R c.val (f d).val ↔ c = d := by
    constructor
    · intro h
      by_contra hne
      exact (hf d).2 c hne h
    · rintro rfl
      exact (hf c).1
  refine ⟨⟨f, ?_⟩, exactMatch⟩
  intro c d h
  apply (exactMatch c d).mp
  rw [← h]
  exact (hf c).1

/-- One-step existence statement for a minimum union certificate and its
exact cross matching. For graph cuts specialize `R` to adjacency. -/
theorem exists_minimum_union_subcover_exact_matching (A : Finset U) (B : Finset W) :
    ∃ C ⊆ A, SameNeighborhoodUnion R A B C ∧
      (∀ D ⊆ A, SameNeighborhoodUnion R A B D → C.card ≤ D.card) ∧
      ∃ f : {c // c ∈ C} ↪ {b // b ∈ B}, ∀ c d, R c.val (f d).val ↔ c = d := by
  obtain ⟨C, hC, hU, hmin⟩ := exists_minimum_union_subcover R A B
  exact ⟨C, hC, hU, hmin, minimum_union_subcover_exact_matching R hC hU hmin⟩

#print axioms exists_minimum_union_subcover
#print axioms private_column_of_minimum
#print axioms minimum_union_subcover_exact_matching
#print axioms exists_minimum_union_subcover_exact_matching

end ErdosHajnal.Cut
