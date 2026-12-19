import Std

/-! No graph on a clique and a cluster graph has an induced hexagon.
The cross edges are arbitrary. No finite vertex or graph-library assumptions
are needed: an induced hexagon is an injective map preserving and reflecting
the explicit adjacency relation of the six-cycle. -/
namespace CliqueCluster

abbrev ringEdge (i j : Fin 6) : Prop :=
  (i.val + 1) % 6 = j.val ∨ (j.val + 1) % 6 = i.val

def InducedHexagon {V : Type} (E : V → V → Prop) : Prop :=
  ∃ v : Fin 6 → V, (∀ i j, v i = v j → i = j) ∧
    ∀ i j, E (v i) (v j) ↔ ringEdge i j

private abbrev allowed (t : Fin 6 → Bool) : Prop :=
  (∀ i j, i ≠ j → t i = true → t j = true → ringEdge i j) ∧
  (∀ i j k, i ≠ k → t i = false → t j = false → t k = false →
    ringEdge i j → ringEdge j k → ringEdge i k)

private theorem forbidden (t : Fin 6 → Bool) (h : allowed t) : False := by
  have far (i j : Fin 6) (ne : i ≠ j) (no : ¬ ringEdge i j) :
      ¬ (t i = true ∧ t j = true) := fun h' => no (h.1 i j ne h'.1 h'.2)
  have path (i j k : Fin 6) (ne : i ≠ k) (ij : ringEdge i j)
      (jk : ringEdge j k) (no : ¬ ringEdge i k) :
      ¬ (t i = false ∧ t j = false ∧ t k = false) :=
    fun h' => no (h.2 i j k ne h'.1 h'.2.1 h'.2.2 ij jk)
  have f02 := far 0 2 (by decide) (by decide)
  have f03 := far 0 3 (by decide) (by decide)
  have f04 := far 0 4 (by decide) (by decide)
  have f13 := far 1 3 (by decide) (by decide)
  have f14 := far 1 4 (by decide) (by decide)
  have f15 := far 1 5 (by decide) (by decide)
  have f24 := far 2 4 (by decide) (by decide)
  have f25 := far 2 5 (by decide) (by decide)
  have f35 := far 3 5 (by decide) (by decide)
  have p0 := path 0 1 2 (by decide) (by decide) (by decide) (by decide)
  have p1 := path 1 2 3 (by decide) (by decide) (by decide) (by decide)
  have p2 := path 2 3 4 (by decide) (by decide) (by decide) (by decide)
  have p3 := path 3 4 5 (by decide) (by decide) (by decide) (by decide)
  have p4 := path 4 5 0 (by decide) (by decide) (by decide) (by decide)
  have p5 := path 5 0 1 (by decide) (by decide) (by decide) (by decide)
  grind

theorem no_induced_hexagon {V : Type} (E : V → V → Prop)
    (t : V → Bool)
    (clique : ∀ x y, x ≠ y → t x = true → t y = true → E x y)
    (cluster : ∀ x y z, x ≠ z → t x = false → t y = false → t z = false →
      E x y → E y z → E x z) : ¬ InducedHexagon E := by
  rintro ⟨v, inj, adj⟩
  apply forbidden (fun i => t (v i))
  refine ⟨?_, ?_⟩
  · intro i j h ti tj
    exact (adj i j).mp (clique _ _ (fun h' => h (inj _ _ h')) ti tj)
  · intro i j k h ti tj tk ij jk
    exact (adj i k).mp (cluster _ _ _ (fun h' => h (inj _ _ h')) ti tj tk
      ((adj i j).mpr ij) ((adj j k).mpr jk))
#print axioms no_induced_hexagon
end CliqueCluster
