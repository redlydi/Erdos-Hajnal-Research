import Std

/-! A dependency-free six-slot certificate independent of the Mathlib graph API.
There is no global Erdős–Hajnal claim. Positions from the rooted configuration
are a,a',v,b',b,v'. Slots 0,2,4 and 1,3,5 are the two triangles. -/
namespace ErdosHajnal.PrismFinitePattern

def prism (i j : Fin 6) : Bool :=
  i != j && ((i.val % 2 == j.val % 2) ||
    ((i.val + 3) % 6 == j.val))

def complementCycle (i j : Fin 6) : Bool :=
  i != j && !(((i.val + 1) % 6 == j.val) || ((j.val + 1) % 6 == i.val))

theorem pattern_eq_complementCycle : ∀ i j, prism i j = complementCycle i j := by
  decide

theorem distinct_rows :
    ∀ i j : Fin 6, (∀ k : Fin 6, prism i k = prism j k) → i = j := by
  decide

private theorem eq_of_true_iff :
    ∀ a b : Bool, ((a = true) ↔ (b = true)) → a = b := by
  decide

/-- A labeled relation realizing the triangle-and-matching table is injective
and preserves and reflects the entire cyclic-complement edge relation. -/
theorem six_slot_embedding {V : Type} (R : V → V → Prop) (f : Fin 6 → V)
    (h : ∀ i j, R (f i) (f j) ↔ prism i j = true) :
    (∀ ⦃i j⦄, f i = f j → i = j) ∧
      (∀ i j, R (f i) (f j) ↔ complementCycle i j = true) := by
  constructor
  · intro i j hij
    apply distinct_rows i j
    intro k
    apply eq_of_true_iff
    calc
      prism i k = true ↔ R (f i) (f k) := (h i k).symm
      _ ↔ R (f j) (f k) := by rw [hij]
      _ ↔ prism j k = true := h j k
  · intro i j
    simpa only [pattern_eq_complementCycle i j] using h i j

private def label {V : Type} (a a' b b' v w : V) (i : Fin 6) : V :=
  match i.val with
  | 0 => a
  | 1 => a'
  | 2 => v
  | 3 => b'
  | 4 => b
  | _ => w

private theorem fin_cases_six (i : Fin 6) :
    i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 ∨ i = 4 ∨ i = 5 := by omega

/-- The actual two-frame witness pattern gives an injective complement-C6
embedding for any symmetric irreflexive relation. -/
theorem nearFrame_relational_certificate {V : Type} (R : V → V → Prop)
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x)
    (a a' b b' v w : V)
    (ab : R a b) (ab' : R a b') (a'b : R a' b) (a'b' : R a' b')
    (aa' : ¬ R a a') (bb' : ¬ R b b') (vw : R v w)
    (va : R v a) (vb : R v b) (va' : ¬ R v a') (vb' : ¬ R v b')
    (wa' : R w a') (wb' : R w b') (wa : ¬ R w a) (wb : ¬ R w b) :
    ∃ f : Fin 6 → V, (∀ ⦃i j⦄, f i = f j → i = j) ∧
      ∀ i j, R (f i) (f j) ↔ complementCycle i j = true := by
  refine ⟨label a a' b b' v w, six_slot_embedding R _ ?_⟩
  have ba : R b a := symm ab
  have b'a : R b' a := symm ab'
  have ba' : R b a' := symm a'b
  have b'a' : R b' a' := symm a'b'
  have a'a : ¬ R a' a := fun h => aa' (symm h)
  have b'b : ¬ R b' b := fun h => bb' (symm h)
  have wv : R w v := symm vw
  have av : R a v := symm va
  have bv : R b v := symm vb
  have a'v : ¬ R a' v := fun h => va' (symm h)
  have b'v : ¬ R b' v := fun h => vb' (symm h)
  have a'w : R a' w := symm wa'
  have b'w : R b' w := symm wb'
  have aw : ¬ R a w := fun h => wa (symm h)
  have bw : ¬ R b w := fun h => wb (symm h)
  intro i j
  rcases fin_cases_six i with rfl | rfl | rfl | rfl | rfl | rfl <;>
    rcases fin_cases_six j with rfl | rfl | rfl | rfl | rfl | rfl <;>
    simp [label, prism, *] <;> decide

/-- The two exclusive trace differences on one side of a complete frame
must be completely joined, in the absence of an induced prism. -/
theorem one_opposite_cut_complete {V : Type} (R : V → V → Prop)
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x)
    (hfree : ¬ ∃ f : Fin 6 → V, (∀ ⦃i j⦄, f i = f j → i = j) ∧
      ∀ i j, R (f i) (f j) ↔ complementCycle i j = true)
    (A B : V → Prop) (v w : V) (vw : R v w)
    (hjoin : ∀ a b, A a → B b → R a b) :
    (∀ a a', A a → A a' → R v a → ¬ R w a → R w a' → ¬ R v a' → R a a') ∨
    (∀ b b', B b → B b' → R v b → ¬ R w b → R w b' → ¬ R v b' → R b b') := by
  classical
  apply Classical.byContradiction
  intro hn
  have ha : ∃ a a', A a ∧ A a' ∧ R v a ∧ (¬ R w a) ∧
      R w a' ∧ (¬ R v a') ∧ ¬ R a a' := by
    apply Classical.byContradiction
    intro hh
    apply hn
    left
    intro a a' ha ha' va wa wa' va'
    apply Classical.byContradiction
    intro ne
    exact hh ⟨a, a', ha, ha', va, wa, wa', va', ne⟩
  have hb : ∃ b b', B b ∧ B b' ∧ R v b ∧ (¬ R w b) ∧
      R w b' ∧ (¬ R v b') ∧ ¬ R b b' := by
    apply Classical.byContradiction
    intro hh
    apply hn
    right
    intro b b' hb hb' vb wb wb' vb'
    apply Classical.byContradiction
    intro ne
    exact hh ⟨b, b', hb, hb', vb, wb, wb', vb', ne⟩
  obtain ⟨a,a',ha,ha',va,wa,wa',va',aa'⟩ := ha
  obtain ⟨b,b',hb,hb',vb,wb,wb',vb',bb'⟩ := hb
  exact hfree (nearFrame_relational_certificate R loopless symm a a' b b' v w
    (hjoin a b ha hb) (hjoin a b' ha hb') (hjoin a' b ha' hb) (hjoin a' b' ha' hb')
    aa' bb' vw va vb va' vb' wa' wb' wa wb)

#print axioms pattern_eq_complementCycle
#print axioms distinct_rows
#print axioms six_slot_embedding
#print axioms nearFrame_relational_certificate
#print axioms one_opposite_cut_complete

end ErdosHajnal.PrismFinitePattern
