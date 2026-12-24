/- Port of formal/SimultaneousPaths.lean from research/astra-general-eh
   (identical on dot1/dot2). Original target: Lean 4.19.0 + Mathlib v4.19.0.
   This copy updates Mathlib/Lean names (`adj_symm`, `notMem`, `dite_eq_left`)
   so the same proofs check on Lean 4.37.1 + Mathlib v4.37.1.
   No extra axioms. Not a formalization of Erdős–Hajnal. -/
import Mathlib.Combinatorics.SimpleGraph.Clique
import Mathlib.Algebra.Order.BigOperators.Group.Finset

namespace SimultaneousPaths
open Finset
variable {I V : Type*} [DecidableEq V]
variable (G : SimpleGraph V)

-- Each request offers a matching of edges. Requests may repeat a pool.
-- Two different requests may share vertices before selection.
def Clash (a b : Finset V) : Prop :=
  ∃ x ∈ a, ∃ y ∈ b, x = y ∨ G.Adj x y

omit [DecidableEq V] in
theorem flip {a b : Finset V} (h : Clash G a b) : Clash G b a := by
  obtain ⟨x,hx,y,hy,e⟩ := h
  exact ⟨y,hy,x,hx,e.imp Eq.symm (fun p => G.adj_symm p)⟩

open scoped Classical in
theorem hit_count (M : Finset (Finset V)) (a U : Finset V)
    (matching : ∀ b ∈ M, ∀ c ∈ M, ∀ x ∈ b, x ∈ c → b = c)
    (cover : ∀ b ∈ M, Clash G a b → ∃ x ∈ b, x ∈ U) :
    (M.filter (Clash G a)).card ≤ U.card := by
  classical
  let B := M.filter (Clash G a)
  have pick : ∀ b ∈ B, ∃ x ∈ b, x ∈ U :=
    fun b hb => cover b (mem_filter.mp hb).1 (mem_filter.mp hb).2
  by_cases hv : Nonempty V
  · let := hv
    let f : Finset V → V := fun b =>
      if h : b ∈ B then Classical.choose (pick b h) else Classical.choice hv
    have spec : ∀ b ∈ B, f b ∈ b ∧ f b ∈ U := by
      intro b h
      simpa only [f,dite_eq_left h] using Classical.choose_spec (pick b h)
    have inj : Set.InjOn f ↑B := by
      intro b hb c hc eq
      apply matching b (mem_filter.mp hb).1 c (mem_filter.mp hc).1 (f b) (spec b hb).1
      rw [eq]
      exact (spec c hc).1
    have sub : B.image f ⊆ U := by
      intro x hx
      obtain ⟨b,hb,rfl⟩ := mem_image.mp hx
      exact (spec b hb).2
    exact (card_image_of_injOn inj) ▸ card_le_card sub
  · have empty : B = ∅ := by
      apply eq_empty_iff_forall_notMem.mpr
      intro b hb
      exact hv ⟨(pick b hb).choose⟩
    change B.card ≤ _
    simp [empty]

theorem select (pool : I → Finset (Finset V)) (N : Finset V → Finset V)
    (D : ℕ) (jobs : Finset I)
    (large : ∀ i ∈ jobs, jobs.card * D < (pool i).card)
    (matched : ∀ i ∈ jobs, ∀ b ∈ pool i, ∀ c ∈ pool i, ∀ x ∈ b, x ∈ c → b = c)
    (degree : ∀ i ∈ jobs, ∀ a ∈ pool i, (N a).card ≤ D)
    (closed : ∀ i ∈ jobs, ∀ a ∈ pool i, ∀ j ∈ jobs, ∀ b ∈ pool j,
      Clash G a b → ∃ x ∈ b, x ∈ N a) :
    ∃ f : I → Finset V, (∀ i ∈ jobs, f i ∈ pool i) ∧
      ∀ i ∈ jobs, ∀ j ∈ jobs, i ≠ j → ¬ Clash G (f i) (f j) := by
  classical
  induction jobs using Finset.induction_on with
  | empty => exact ⟨fun _ => ∅,by simp⟩
  | @insert i s hi ih =>
    have inc : s ⊆ insert i s := subset_insert _ _
    have atI := mem_insert_self i s
    obtain ⟨f,mem,clean⟩ := ih
      (fun j hj => lt_of_le_of_lt (Nat.mul_le_mul_right _ (card_le_card inc)) (large j (inc hj)))
      (fun j hj => matched j (inc hj))
      (fun j hj => degree j (inc hj))
      (fun j hj a ha l hl => closed j (inc hj) a ha l (inc hl))
    let bad := fun j => (pool i).filter (Clash G (f j))
    have less : (s.biUnion bad).card < (pool i).card := by
      calc
        _ ≤ ∑ j ∈ s, (bad j).card := card_biUnion_le
        _ ≤ ∑ _j ∈ s, D := by
          apply sum_le_sum
          intro j hj
          exact le_trans (hit_count G (pool i) (f j) (N (f j)) (matched i atI)
            (closed j (inc hj) _ (mem j hj) i atI)) (degree j (inc hj) _ (mem j hj))
        _ = s.card * D := by simp
        _ ≤ (insert i s).card * D := Nat.mul_le_mul_right _ (card_le_card inc)
        _ < _ := large i atI
    obtain ⟨a,ha,avoid⟩ := exists_mem_notMem_of_card_lt_card less
    have fresh : ∀ j ∈ s, ¬ Clash G (f j) a := by
      intro j hj e
      exact avoid (mem_biUnion.mpr ⟨j,hj,mem_filter.mpr ⟨ha,e⟩⟩)
    let g := Function.update f i a
    have gi : g i = a := by simp [g]
    have gs : ∀ j ∈ s, g j = f j := by
      intro j hj
      exact Function.update_of_ne (show j ≠ i by rintro rfl; contradiction) _ _
    refine ⟨g,?_,?_⟩
    · intro j hj
      rcases mem_insert.mp hj with rfl|h
      · rwa [gi]
      · rw [gs _ h]; exact mem _ h
    · intro j hj l hl ne
      rcases mem_insert.mp hj with rfl|a' <;> rcases mem_insert.mp hl with rfl|b'
      · exact (ne rfl).elim
      · rw [gi,gs _ b']; exact fun e => fresh _ b' (flip G e)
      · rw [gi,gs _ a']; exact fresh _ a'
      · rw [gs _ a',gs _ b']; exact clean _ a' _ b' ne

#print axioms select
end SimultaneousPaths
