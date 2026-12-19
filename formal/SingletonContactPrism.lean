import PrismFinitePattern

/-!
# Private contact cells in an exact stable frame

Claims are for an arbitrary symmetric irreflexive vertex relation, with an
induced prism defined through the verified complement-of-C6 edge table.
-/

namespace ErdosHajnal.PrismFinitePattern

variable {V I : Type} (R : V → V → Prop)

/-- Induced prism exclusion, not merely exclusion of a non-induced copy. -/
def PrismFree : Prop :=
  ¬ ∃ f : Fin 6 → V, (∀ ⦃i j⦄, f i = f j → i = j) ∧
    ∀ i j, R (f i) (f j) ↔ complementCycle i j = true

/-- An outside vertex belongs to a selected contact cell if it sees both
tips of that contact and misses both tips of each other selected contact. -/
def SingletonContactCell (A B : V → Prop) (selected : I → Prop)
    (left right : I → V) (i : I) (v : V) : Prop :=
  selected i ∧ (¬ A v) ∧ (¬ B v) ∧ R v (left i) ∧ R v (right i) ∧
    ∀ j, selected j → i ≠ j → ¬ R v (left j) ∧ ¬ R v (right j)

/-- Two occupied private-contact cells belonging to different selected
contacts are anticomplete in an exact frame with stable shores. The lemma
does not require a separate matching assumption: sharing a tip would
already make the relevant cells empty. -/
theorem distinct_singletonContactCells_anticomplete
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {A B : V → Prop}
    (stableA : ∀ a a', A a → A a' → ¬ R a a') (stableB : ∀ b b', B b → B b' → ¬ R b b')
    (frame : ∀ a b, A a → B b → R a b)
    {selected : I → Prop} {left right : I → V}
    (left_mem : ∀ i, selected i → A (left i)) (right_mem : ∀ i, selected i → B (right i))
    {i j : I} (different : i ≠ j) {v w : V}
    (hv : SingletonContactCell R A B selected left right i v)
    (hw : SingletonContactCell R A B selected left right j w) : ¬ R v w := by
  obtain ⟨hi, _, _, hviL, hviR, hvAway⟩ := hv
  obtain ⟨hj, _, _, hwjL, hwjR, hwAway⟩ := hw
  obtain ⟨nvjL, nvjR⟩ := hvAway j hj different
  obtain ⟨nwiL, nwiR⟩ := hwAway i hi (fun e => different e.symm)
  have ai := left_mem i hi
  have aj := left_mem j hj
  have bi := right_mem i hi
  have bj := right_mem j hj
  intro vw
  exact hfree (nearFrame_relational_certificate R loopless symm (left i) (left j)
    (right i) (right j) v w
    (frame _ _ ai bi) (frame _ _ ai bj) (frame _ _ aj bi) (frame _ _ aj bj)
    (stableA _ _ ai aj) (stableB _ _ bi bj) vw
    hviL hviR nvjL nvjR hwjL hwjR nwiL nwiR)

/-- A grid cell with exactly one neighbor among the selected tips on each
side; the two selected tip sets can be sampled independently. -/
def SingletonGridCell (A B tipsA tipsB : V → Prop) (a b v : V) : Prop :=
  tipsA a ∧ tipsB b ∧ (¬ A v) ∧ (¬ B v) ∧
    (∀ x, tipsA x → (R v x ↔ x = a)) ∧ (∀ y, tipsB y → (R v y ↔ y = b))

/-- Vertices in distinct rows AND distinct columns of the singleton grid
are anticomplete. No claim is made for distinct cells sharing a row or column. -/
theorem distinct_singletonGridCells_anticomplete
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {A B tipsA tipsB : V → Prop}
    (stableA : ∀ a a', A a → A a' → ¬ R a a') (stableB : ∀ b b', B b → B b' → ¬ R b b')
    (frame : ∀ a b, A a → B b → R a b)
    (subA : ∀ a, tipsA a → A a) (subB : ∀ b, tipsB b → B b)
    {a a' b b' v w : V} (rows : a ≠ a') (cols : b ≠ b')
    (hv : SingletonGridCell R A B tipsA tipsB a b v)
    (hw : SingletonGridCell R A B tipsA tipsB a' b' w) : ¬ R v w := by
  obtain ⟨ha, hb, _, _, hAv, hBv⟩ := hv
  obtain ⟨ha', hb', _, _, hAw, hBw⟩ := hw
  have aa := subA a ha
  have aa' := subA a' ha'
  have bb := subB b hb
  have bb' := subB b' hb'
  intro vw
  exact hfree (nearFrame_relational_certificate R loopless symm a a' b b' v w
    (frame _ _ aa bb) (frame _ _ aa bb') (frame _ _ aa' bb) (frame _ _ aa' bb')
    (stableA _ _ aa aa') (stableB _ _ bb bb') vw
    ((hAv a ha).mpr rfl) ((hBv b hb).mpr rfl)
    (fun e => rows ((hAv a' ha').mp e).symm) (fun e => cols ((hBv b' hb').mp e).symm)
    ((hAw a' ha').mpr rfl) ((hBw b' hb').mpr rfl)
    (fun e => rows ((hAw a ha).mp e)) (fun e => cols ((hBw b hb).mp e)))

#print axioms distinct_singletonContactCells_anticomplete
#print axioms distinct_singletonGridCells_anticomplete

end ErdosHajnal.PrismFinitePattern
