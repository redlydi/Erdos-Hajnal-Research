import Mathlib.Combinatorics.SimpleGraph.Circulant
import Mathlib.Data.Fin.VecNotation

/-!
# An exact two-trace certificate for an induced triangular prism
-/

namespace ErdosHajnal.C6

open SimpleGraph

variable {V : Type*} (G : SimpleGraph V)

-- The prism has no distinct vertices with identical open neighborhoods.
private theorem separate :
    ∀ i j : Fin 6, (∀ k, ((cycleGraph 6)ᶜ).Adj i k ↔ ((cycleGraph 6)ᶜ).Adj j k) → i = j := by
  decide

/-- The nonedges of the six-vertex pattern occur precisely in the cycle
`a,a',v,b',b,w,a`. The graph embedding proves all six vertices are distinct,
as well as checking every edge and nonedge. -/
theorem nearFrame_prismEmbedding (a a' b b' v w : V)
    (eab : G.Adj a b) (eab' : G.Adj a b') (ea'b : G.Adj a' b) (ea'b' : G.Adj a' b')
    (naa' : ¬ G.Adj a a') (nbb' : ¬ G.Adj b b')
    (evw : G.Adj v w)
    (eva : G.Adj v a) (evb : G.Adj v b) (nva' : ¬ G.Adj v a') (nvb' : ¬ G.Adj v b')
    (ewa' : G.Adj w a') (ewb' : G.Adj w b') (nwa : ¬ G.Adj w a) (nwb : ¬ G.Adj w b) :
    ∃ f : ((cycleGraph 6)ᶜ) ↪g G,
      f 0 = a ∧ f 1 = a' ∧ f 2 = v ∧ f 3 = b' ∧ f 4 = b ∧ f 5 = w := by
  let f : Fin 6 → V := ![a,a',v,b',b,w]
  have hmap (i j : Fin 6) : G.Adj (f i) (f j) ↔ ((cycleGraph 6)ᶜ).Adj i j := by
    fin_cases i <;> fin_cases j <;> first
      | exact iff_of_true (by first | assumption | apply G.symm; assumption) (by decide)
      | exact iff_of_false (by first | assumption | exact G.loopless _ | intro h; solve_by_elim [G.symm]) (by decide)
  have hinj : Function.Injective f := by
    intro i j h
    apply separate i j
    intro k
    rw [← hmap, ← hmap, h]
  exact ⟨{ toFun := f, inj' := hinj, map_rel_iff' := hmap _ _ }, rfl, rfl, rfl, rfl, rfl, rfl⟩

/-- Vertices of a shore that see `v` and do not see `w`. -/
def oppositeTrace (A : Set V) (v w : V) : Set V :=
  {u | u ∈ A ∧ G.Adj v u ∧ ¬ G.Adj w u}

/-- If both shores supply a nonedge across the opposite traces of an adjacent
exterior pair, at least one of the four frame cross edges is absent. -/
theorem nearFrame_missingCrossEdge (hfree : ¬ Nonempty (((cycleGraph 6)ᶜ) ↪g G))
    {A B : Set V} {v w a a' b b' : V} (evw : G.Adj v w)
    (ha : a ∈ oppositeTrace G A v w) (ha' : a' ∈ oppositeTrace G A w v)
    (hb : b ∈ oppositeTrace G B v w) (hb' : b' ∈ oppositeTrace G B w v)
    (naa' : ¬ G.Adj a a') (nbb' : ¬ G.Adj b b') :
    ¬ (G.Adj a b ∧ G.Adj a b' ∧ G.Adj a' b ∧ G.Adj a' b') := by
  rintro ⟨eab, eab', ea'b, ea'b'⟩
  obtain ⟨f, _⟩ := nearFrame_prismEmbedding G a a' b b' v w eab eab' ea'b ea'b' naa' nbb'
    evw ha.2.1 hb.2.1 ha'.2.2 hb'.2.2 ha'.2.1 hb'.2.1 ha.2.2 hb.2.2
  exact hfree ⟨f⟩

/-- For a complete frame and two adjacent vertices, the two opposite traces
must be completely joined on at least one of the shores. -/
theorem completeFrame_oneTraceCutComplete (hfree : ¬ Nonempty (((cycleGraph 6)ᶜ) ↪g G))
    {A B : Set V} {v w : V} (evw : G.Adj v w) (frame : ∀ a ∈ A, ∀ b ∈ B, G.Adj a b) :
    (∀ a ∈ oppositeTrace G A v w, ∀ a' ∈ oppositeTrace G A w v, G.Adj a a') ∨
    (∀ b ∈ oppositeTrace G B v w, ∀ b' ∈ oppositeTrace G B w v, G.Adj b b') := by
  classical
  by_contra hn
  have nA : ∃ a ∈ oppositeTrace G A v w, ∃ a' ∈ oppositeTrace G A w v, ¬ G.Adj a a' := by
    by_contra n
    apply hn
    left
    intro a ha a' ha'
    by_contra ne
    exact n ⟨a, ha, a', ha', ne⟩
  have nB : ∃ b ∈ oppositeTrace G B v w, ∃ b' ∈ oppositeTrace G B w v, ¬ G.Adj b b' := by
    by_contra n
    apply hn
    right
    intro b hb b' hb'
    by_contra ne
    exact n ⟨b, hb, b', hb', ne⟩
  obtain ⟨a, ha, a', ha', naa'⟩ := nA
  obtain ⟨b, hb, b', hb', nbb'⟩ := nB
  exact nearFrame_missingCrossEdge G hfree evw ha ha' hb hb' naa' nbb'
    ⟨frame a ha.1 b hb.1, frame a ha.1 b' hb'.1, frame a' ha'.1 b hb.1, frame a' ha'.1 b' hb'.1⟩

#print axioms nearFrame_prismEmbedding
#print axioms nearFrame_missingCrossEdge
#print axioms completeFrame_oneTraceCutComplete

end ErdosHajnal.C6
