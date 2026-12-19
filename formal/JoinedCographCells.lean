import Mathlib.Combinatorics.SimpleGraph.Circulant

/-!
# P₄-free aggregation of completely joined cells

A color is an arbitrary sign profile or other cell label. The graph need
not be finite. For finite simple graphs, P₄-freeness is the cograph
characterization, so this applies to a union of cographs in pure joined cells.
-/

namespace ErdosHajnal.Critical

open SimpleGraph

variable {V K : Type*} (G : SimpleGraph V)

private theorem eq_of_nonedge {color : V → K}
    (join : ∀ u v, color u ≠ color v → G.Adj u v) {u v : V} (hne : ¬ G.Adj u v) :
    color u = color v := by
  classical
  by_contra hd
  exact hne (join u v hd)

/-- Any induced four-vertex path in a completely joined partition must lie
entirely in one cell. The three nonedges 02, 03, 13 of the path suffice. -/
theorem inducedP4_monochromatic_of_join {color : V → K}
    (join : ∀ u v, color u ≠ color v → G.Adj u v) (f : pathGraph 4 ↪g G) :
    ∀ i, color (f i) = color (f 0) := by
  have same {i j : Fin 4} (h : ¬ (i.val + 1 = j.val ∨ j.val + 1 = i.val)) :
      color (f i) = color (f j) :=
    eq_of_nonedge G join (fun he => h (pathGraph_adj.mp (f.map_rel_iff'.mp he)))
  have h20 := same (i := 2) (j := 0) (by decide)
  have h30 := same (i := 3) (j := 0) (by decide)
  have h13 := same (i := 1) (j := 3) (by decide)
  intro i
  fin_cases i
  · rfl
  · exact h13.trans h30
  · exact h20
  · exact h30

/-- A completely joined union of P₄-free cells is P₄-free. For example, take
the vertex type to be the selected union of induced cographs in the pure
sign cells and take `color` to be their sign profiles. -/
theorem p4Free_of_joined_cells (color : V → K)
    (join : ∀ u v, color u ≠ color v → G.Adj u v)
    (cell : ∀ k, ¬ Nonempty (pathGraph 4 ↪g G.comap (fun q : {u // color u = k} => q.val))) :
    ¬ Nonempty (pathGraph 4 ↪g G) := by
  rintro ⟨f⟩
  have h := inducedP4_monochromatic_of_join G join f
  apply cell (color (f 0))
  refine ⟨{ toFun := fun i => ⟨f i, h i⟩, inj' := ?_, map_rel_iff' := f.map_rel_iff' }⟩
  intro i j hij
  exact f.injective (congrArg Subtype.val hij)

#print axioms inducedP4_monochromatic_of_join
#print axioms p4Free_of_joined_cells

end ErdosHajnal.Critical
