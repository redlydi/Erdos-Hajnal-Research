import Mathlib.Combinatorics.SimpleGraph.Circulant
import Mathlib.Data.Fin.VecNotation
import Mathlib.Data.Finset.Max

/-!
# Opposite vertices of an induced six-cycle

The graph embedding used below preserves AND reflects adjacency. The global
Erdős–Hajnal conjecture for the six-cycle is not a conclusion of this file.
-/

namespace ErdosHajnal.C6

open SimpleGraph

variable {V : Type*} (G : SimpleGraph V)

/-- Independence; allowing the same vertex twice is harmless in a simple graph. -/
def Independent (A : Set V) : Prop := ∀ u ∈ A, ∀ v ∈ A, ¬ G.Adj u v

/-- The row of the adjacency matrix at `a`, restricted to its columns in `B`. -/
def row (B : Set V) (a : V) : Set V := {b | b ∈ B ∧ G.Adj a b}

/-- For opposite roots, the rows on every pair of independent wings are nested. -/
def LocalNesting : Prop :=
  ∀ x y : V, x ≠ y → ¬ G.Adj x y → ∀ A B : Set V,
    A ⊆ G.neighborSet x \ G.neighborSet y → B ⊆ G.neighborSet y \ G.neighborSet x →
    Independent G A → Independent G B →
    ∀ a ∈ A, ∀ c ∈ A, row G B a ⊆ row G B c ∨ row G B c ⊆ row G B a

-- C₆ has no distinct vertices with the same open neighborhood. Thus checking
-- the fifteen adjacencies/nonadjacencies also gives injectivity of the labelling.
private theorem separate :
    ∀ i j : Fin 6, (∀ k, (cycleGraph 6).Adj i k ↔ (cycleGraph 6).Adj j k) → i = j := by
  decide

private theorem embeds_of_pattern (x a b y d c : V)
    (exa : G.Adj x a) (eab : G.Adj a b) (eyb : G.Adj y b) (eyd : G.Adj y d)
    (ecd : G.Adj c d) (exc : G.Adj x c)
    (nxb : ¬ G.Adj x b) (nxy : ¬ G.Adj x y) (nxd : ¬ G.Adj x d)
    (nya : ¬ G.Adj y a) (nad : ¬ G.Adj a d) (nac : ¬ G.Adj a c)
    (nbd : ¬ G.Adj b d) (ncb : ¬ G.Adj c b) (nyc : ¬ G.Adj y c) :
    Nonempty (cycleGraph 6 ↪g G) := by
  let f : Fin 6 → V := ![x,a,b,y,d,c]
  have hmap (i j : Fin 6) : G.Adj (f i) (f j) ↔ (cycleGraph 6).Adj i j := by
    fin_cases i <;> fin_cases j <;> first
      | exact iff_of_true (by first | assumption | apply G.symm; assumption) (by decide)
      | exact iff_of_false (by first | assumption | exact G.loopless _ | intro h; solve_by_elim [G.symm]) (by decide)
  refine ⟨{ toFun := f, inj' := ?_, map_rel_iff' := hmap _ _ }⟩
  intro i j h
  apply separate i j
  intro k
  rw [← hmap, ← hmap, h]

/-- Characterization for arbitrary vertex types, with no finiteness hypothesis. -/
theorem inducedC6Free_iff_localNesting :
    (¬ Nonempty (cycleGraph 6 ↪g G)) ↔ LocalNesting G := by
  classical
  constructor
  · intro hfree x y _ nxy A B hA hB iA iB a ha c hc
    by_cases hac : row G B a ⊆ row G B c
    · exact Or.inl hac
    right
    by_contra hca
    obtain ⟨b, hb, hb'⟩ := Set.not_subset.mp hac
    obtain ⟨d, hd, hd'⟩ := Set.not_subset.mp hca
    obtain ⟨hbB, eab⟩ := hb
    obtain ⟨hdB, ecd⟩ := hd
    exact hfree (embeds_of_pattern G x a b y d c (hA ha).1 eab (hB hbB).1 (hB hdB).1
      ecd (hA hc).1 (hB hbB).2 nxy (hB hdB).2 (hA ha).2 (fun h => hd' ⟨hdB,h⟩)
      (iA a ha c hc) (iB b hbB d hdB) (fun h => hb' ⟨hbB,h⟩) (hA hc).2)
  · rintro hn ⟨f⟩
    let A : Set V := {f 1, f 5}
    let B : Set V := {f 2, f 4}
    have edge {i j : Fin 6} (h : (cycleGraph 6).Adj i j) : G.Adj (f i) (f j) :=
      f.map_rel_iff'.2 h
    have nonedge {i j : Fin 6} (h : ¬ (cycleGraph 6).Adj i j) : ¬ G.Adj (f i) (f j) :=
      fun h' => h (f.map_rel_iff'.1 h')
    have ax : A ⊆ G.neighborSet (f 0) \ G.neighborSet (f 3) := by
      intro v hv
      rcases (show v = f 1 ∨ v = f 5 by simpa [A] using hv) with rfl | rfl <;>
        exact ⟨edge (by decide), nonedge (by decide)⟩
    have by' : B ⊆ G.neighborSet (f 3) \ G.neighborSet (f 0) := by
      intro v hv
      rcases (show v = f 2 ∨ v = f 4 by simpa [B] using hv) with rfl | rfl <;>
        exact ⟨edge (by decide), nonedge (by decide)⟩
    have iA : Independent G A := by
      intro u hu v hv
      rcases (show u = f 1 ∨ u = f 5 by simpa [A] using hu) with rfl | rfl <;>
        rcases (show v = f 1 ∨ v = f 5 by simpa [A] using hv) with rfl | rfl <;>
        exact nonedge (by decide)
    have iB : Independent G B := by
      intro u hu v hv
      rcases (show u = f 2 ∨ u = f 4 by simpa [B] using hu) with rfl | rfl <;>
        rcases (show v = f 2 ∨ v = f 4 by simpa [B] using hv) with rfl | rfl <;>
        exact nonedge (by decide)
    have cmp := hn (f 0) (f 3) (fun h => (by decide : (0 : Fin 6) ≠ 3) (f.injective h))
      (nonedge (by decide)) A B ax by' iA iB (f 1) (by simp [A]) (f 5) (by simp [A])
    rcases cmp with h | h
    · have h' := h (show f 2 ∈ row G B (f 1) from ⟨by simp [B], edge (by decide)⟩)
      exact nonedge (by decide : ¬ (cycleGraph 6).Adj 5 2) h'.2
    · have h' := h (show f 4 ∈ row G B (f 5) from ⟨by simp [B], edge (by decide)⟩)
      exact nonedge (by decide : ¬ (cycleGraph 6).Adj 1 4) h'.2

/-- A chain of finite row neighborhoods has a constant rectangle on *at least
half* of each side (ceiling, not merely floor). This statement is about cross
entries only; it makes no assertion about adjacencies inside either side. -/
theorem nestedRectangle {U W : Type*} (R : U → W → Prop) (A : Finset U) (B : Finset W)
    (chain : ∀ a ∈ A, ∀ c ∈ A,
      (∀ b ∈ B, R a b → R c b) ∨ (∀ b ∈ B, R c b → R a b)) :
    ∃ S ⊆ A, ∃ T ⊆ B, A.card ≤ 2 * S.card ∧ B.card ≤ 2 * T.card ∧
      ((∀ a ∈ S, ∀ b ∈ T, R a b) ∨ (∀ a ∈ S, ∀ b ∈ T, ¬ R a b)) := by
  classical
  by_cases hA : A.Nonempty
  · have hpos := hA.card_pos
    let N (a : U) : Finset W := B.filter (R a)
    have memN {a b} : b ∈ N a ↔ b ∈ B ∧ R a b := Finset.mem_filter
    have subN (a : U) : N a ⊆ B := Finset.filter_subset _ _
    have mono {a c : U} (ha : a ∈ A) (hc : c ∈ A) (hn : (N a).card ≤ (N c).card) :
        N a ⊆ N c := by
      rcases chain a ha c hc with h | h
      · intro b hb
        exact memN.2 ⟨(memN.1 hb).1, h b (memN.1 hb).1 (memN.1 hb).2⟩
      · have rev : N c ⊆ N a := by
          intro b hb
          exact memN.2 ⟨(memN.1 hb).1, h b (memN.1 hb).1 (memN.1 hb).2⟩
        rw [Finset.eq_of_subset_of_card_le rev hn]
    let D := A.filter (fun a => B.card ≤ 2 * (N a).card)
    have subD : D ⊆ A := Finset.filter_subset _ _
    by_cases large : A.card ≤ 2 * D.card
    · obtain ⟨u, hu, hmin⟩ := D.exists_min_image (fun a => (N a).card)
          (Finset.card_pos.mp (by omega))
      refine ⟨D, subD, N u, subN u, large, (Finset.mem_filter.mp hu).2, Or.inl ?_⟩
      intro a ha b hb
      exact (memN.1 (mono (subD hu) (subD ha) (hmin a ha) hb)).2
    · let L := A \ D
      have subL : L ⊆ A := Finset.sdiff_subset
      have sizeL : L.card = A.card - D.card := Finset.card_sdiff subD
      have largeL : A.card ≤ 2 * L.card := by omega
      obtain ⟨u, hu, hmax⟩ := L.exists_max_image (fun a => (N a).card)
          (Finset.card_pos.mp (by omega))
      have small : ¬ B.card ≤ 2 * (N u).card := fun h =>
        (Finset.mem_sdiff.mp hu).2 (Finset.mem_filter.mpr ⟨subL hu, h⟩)
      refine ⟨L, subL, B \ N u, Finset.sdiff_subset, largeL, ?_, Or.inr ?_⟩
      · rw [Finset.card_sdiff (subN u)]
        omega
      · intro a ha b hb hab
        have h := Finset.mem_sdiff.mp hb
        exact h.2 (mono (subL ha) (subL hu) (hmax a ha) (memN.2 ⟨h.1, hab⟩))
  · have he : A = ∅ := Finset.not_nonempty_iff_eq_empty.mp hA
    subst A
    exact ⟨∅, by simp, B, by simp, by simp, by omega, Or.inl (by simp)⟩

/-- Finite consequence of the induced-cycle characterization, for independent
wings inside the two exclusive neighborhoods of distinct nonadjacent roots. -/
theorem inducedC6Free_crossPair (hfree : ¬ Nonempty (cycleGraph 6 ↪g G))
    {x y : V} (hne : x ≠ y) (nxy : ¬ G.Adj x y) (A B : Finset V)
    (hA : (A : Set V) ⊆ G.neighborSet x \ G.neighborSet y)
    (hB : (B : Set V) ⊆ G.neighborSet y \ G.neighborSet x)
    (iA : Independent G (A : Set V)) (iB : Independent G (B : Set V)) :
    ∃ S ⊆ A, ∃ T ⊆ B, A.card ≤ 2 * S.card ∧ B.card ≤ 2 * T.card ∧
      ((∀ a ∈ S, ∀ b ∈ T, G.Adj a b) ∨ (∀ a ∈ S, ∀ b ∈ T, ¬ G.Adj a b)) := by
  apply nestedRectangle G.Adj A B
  intro a ha c hc
  rcases ((inducedC6Free_iff_localNesting G).mp hfree) x y hne nxy A B hA hB iA iB a ha c hc with
    h | h
  · exact Or.inl fun b hb e => (h (show b ∈ row G B a from ⟨hb, e⟩)).2
  · exact Or.inr fun b hb e => (h (show b ∈ row G B c from ⟨hb, e⟩)).2

#print axioms inducedC6Free_iff_localNesting
#print axioms nestedRectangle
#print axioms inducedC6Free_crossPair
end ErdosHajnal.C6
