import C6Nesting
import CutWitnesses

/-!
# An induced cross matching in exclusive neighborhoods has P₄-free shores

This checks the two applications of the local C₆ obstruction in the proof
of the rooted matching bound. It does not formalize cograph perfectness or
the numerical bound by clique number.
-/

namespace ErdosHajnal.C6

open SimpleGraph

variable {V : Type*} (G : SimpleGraph V)

private theorem independent_pair {a c : V} (h : ¬ G.Adj a c) :
    Independent G ({a,c} : Set V) := by
  intro u hu v hv
  simp only [Set.mem_insert_iff, Set.mem_singleton_iff] at hu hv
  rcases hu with hu | hu <;> rcases hv with hv | hv <;> subst u <;> subst v
  · exact G.loopless _
  · exact h
  · exact fun he => h (G.symm he)
  · exact G.loopless _

/-- Two diagonal edges and two missing off-diagonal edges in opposite
exclusive neighborhoods force an edge on at least one shore. -/
theorem rooted_diagonals_force_right_edge (hfree : ¬ Nonempty (cycleGraph 6 ↪g G))
    {x y a c b d : V} (hne : x ≠ y) (nxy : ¬ G.Adj x y)
    (ha : a ∈ G.neighborSet x \ G.neighborSet y)
    (hc : c ∈ G.neighborSet x \ G.neighborSet y)
    (hb : b ∈ G.neighborSet y \ G.neighborSet x)
    (hd : d ∈ G.neighborSet y \ G.neighborSet x)
    (eab : G.Adj a b) (ecd : G.Adj c d) (nad : ¬ G.Adj a d) (ncb : ¬ G.Adj c b)
    (nac : ¬ G.Adj a c) : G.Adj b d := by
  classical
  by_contra nbd
  have hX : ({a,c} : Set V) ⊆ G.neighborSet x \ G.neighborSet y := by
    intro z hz
    rcases (show z = a ∨ z = c by simpa using hz) with hz | hz
    · exact hz.symm ▸ ha
    · exact hz.symm ▸ hc
  have hY : ({b,d} : Set V) ⊆ G.neighborSet y \ G.neighborSet x := by
    intro z hz
    rcases (show z = b ∨ z = d by simpa using hz) with hz | hz
    · exact hz.symm ▸ hb
    · exact hz.symm ▸ hd
  have cmp := (inducedC6Free_iff_localNesting G).mp hfree x y hne nxy
    ({a,c} : Set V) ({b,d} : Set V) hX hY (independent_pair G nac) (independent_pair G nbd)
    a (by simp) c (by simp)
  rcases cmp with h | h
  · exact ncb (h (show b ∈ row G {b,d} a from ⟨by simp, eab⟩)).2
  · exact nad (h (show d ∈ row G {b,d} c from ⟨by simp, ecd⟩)).2

/-- The left shore of a rooted exact cross matching is P₄-free. Since
diagonal edges exist and off-diagonal edges are absent, distinct labels
automatically map to distinct vertices on both shores. -/
theorem rootedMatching_no_inducedP4_left (hfree : ¬ Nonempty (cycleGraph 6 ↪g G))
    {ι : Type*} {x y : V} (hne : x ≠ y) (nxy : ¬ G.Adj x y) (a b : ι → V)
    (ha : ∀ i, a i ∈ G.neighborSet x \ G.neighborSet y)
    (hb : ∀ i, b i ∈ G.neighborSet y \ G.neighborSet x)
    (cross : ∀ i j, G.Adj (a i) (b j) ↔ i = j) :
    ¬ Nonempty (pathGraph 4 ↪g G.comap a) := by
  rintro ⟨f⟩
  have path (i j : Fin 4) : G.Adj (a (f i)) (a (f j)) ↔
      (i.val + 1 = j.val ∨ j.val + 1 = i.val) := by
    change (G.comap a).Adj (f i) (f j) ↔ _
    exact f.map_rel_iff'.trans pathGraph_adj
  have diag (i : Fin 4) : G.Adj (a (f i)) (b (f i)) := (cross _ _).mpr rfl
  have off (i j : Fin 4) (hij : i ≠ j) : ¬ G.Adj (a (f i)) (b (f j)) :=
    fun h => hij (f.injective ((cross _ _).mp h))
  have n03 : ¬ G.Adj (a (f 0)) (a (f 3)) := fun h => (by decide : ¬ _) ((path 0 3).mp h)
  have e03 : G.Adj (b (f 0)) (b (f 3)) :=
    rooted_diagonals_force_right_edge G hfree hne nxy (ha _) (ha _) (hb _) (hb _)
      (diag 0) (diag 3) (off 0 3 (by decide)) (off 3 0 (by decide)) n03
  have roots_ne : a (f 0) ≠ a (f 3) := by
    intro he
    exact off 0 3 (by decide) (he.symm ▸ diag 3)
  have a1 : a (f 1) ∈ G.neighborSet (a (f 0)) \ G.neighborSet (a (f 3)) :=
    ⟨(path 0 1).mpr (by decide), fun h => (by decide : ¬ _) ((path 3 1).mp h)⟩
  have b0 : b (f 0) ∈ G.neighborSet (a (f 0)) \ G.neighborSet (a (f 3)) :=
    ⟨diag 0, off 3 0 (by decide)⟩
  have a2 : a (f 2) ∈ G.neighborSet (a (f 3)) \ G.neighborSet (a (f 0)) :=
    ⟨(path 3 2).mpr (by decide), fun h => (by decide : ¬ _) ((path 0 2).mp h)⟩
  have b3 : b (f 3) ∈ G.neighborSet (a (f 3)) \ G.neighborSet (a (f 0)) :=
    ⟨diag 3, off 0 3 (by decide)⟩
  exact off 2 3 (by decide)
    (rooted_diagonals_force_right_edge G hfree roots_ne n03 a1 b0 a2 b3
      ((path 1 2).mpr (by decide)) e03 (off 1 3 (by decide))
      (fun h => off 2 0 (by decide) (G.symm h)) (off 1 0 (by decide)))

/-- Both shores of a rooted exact cross matching are P₄-free. -/
theorem rootedMatching_no_inducedP4 (hfree : ¬ Nonempty (cycleGraph 6 ↪g G))
    {ι : Type*} {x y : V} (hne : x ≠ y) (nxy : ¬ G.Adj x y) (a b : ι → V)
    (ha : ∀ i, a i ∈ G.neighborSet x \ G.neighborSet y)
    (hb : ∀ i, b i ∈ G.neighborSet y \ G.neighborSet x)
    (cross : ∀ i j, G.Adj (a i) (b j) ↔ i = j) :
    (¬ Nonempty (pathGraph 4 ↪g G.comap a)) ∧ (¬ Nonempty (pathGraph 4 ↪g G.comap b)) :=
  ⟨rootedMatching_no_inducedP4_left G hfree hne nxy a b ha hb cross,
    rootedMatching_no_inducedP4_left G hfree hne.symm (fun e => nxy (G.symm e)) b a hb ha
      (fun i j => (G.adj_comm _ _).trans ((cross j i).trans eq_comm))⟩

#print axioms rooted_diagonals_force_right_edge
#print axioms rootedMatching_no_inducedP4_left
#print axioms rootedMatching_no_inducedP4

end ErdosHajnal.C6
