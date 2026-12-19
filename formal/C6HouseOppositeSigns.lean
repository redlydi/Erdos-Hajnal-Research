import RobustTrianglePacking

/-!
# Opposite private traces at an edge-rooted house

Take the exclusive sides of an actual edge uv. An edge ab on the v side
forces anticompleteness between its opposite private traces on the u side.
The proof gives the exact induced prism if a forbidden cross edge exists.
-/

namespace ErdosHajnal.PrismFinitePattern

variable {V : Type} (R : V → V → Prop)

/-- The side `N(u) \ N[v]`: adjacency to u, no adjacency to v, and unlike
an open-neighborhood difference the other root v itself is excluded. -/
def rootExclusiveSide (u v x : V) : Prop := R u x ∧ (¬ R v x) ∧ x ≠ v

/-- The private trace of a against b, restricted to an ambient side. -/
def privateTraceOn (X : V → Prop) (a b x : V) : Prop := X x ∧ R a x ∧ ¬ R b x

/-- The ordered negative/positive trace witnesses complete the two triangles
`(u,x,y)` and `(v,a,b)`, with exactly rungs `u-v,x-a,y-b`. The output checks
distinctness of all six labels and reflects all adjacencies, not just edges. -/
theorem rooted_oppositeSign_prismEmbedding
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x)
    {u v a b x y : V} (uv : R u v)
    (pa : rootExclusiveSide R v u a) (pb : rootExclusiveSide R v u b) (ab : R a b)
    (hx : privateTraceOn R (rootExclusiveSide R u v) a b x)
    (hy : privateTraceOn R (rootExclusiveSide R u v) b a y) (xy : R x y) :
    (∀ ⦃i j⦄, triangleMatchSlot u x y v a b i = triangleMatchSlot u x y v a b j → i = j) ∧
    (∀ i j, R (triangleMatchSlot u x y v a b i) (triangleMatchSlot u x y v a b j) ↔
      complementCycle i j = true) := by
  exact triangle_matching_induced_embedding R loopless symm
    hx.1.1 hy.1.1 xy pa.1 pb.1 ab uv (symm hx.2.1) (symm hy.2.1)
    pa.2.1 pb.2.1 (fun e => hx.1.2.1 (symm e)) (fun e => hx.2.2 (symm e))
    (fun e => hy.1.2.1 (symm e)) (fun e => hy.2.2 (symm e))

/-- If a,b form an edge on v's exclusive side, their opposite private
traces on u's exclusive side are anticomplete. -/
theorem rootEdge_oppositePrivateTraces_anticomplete
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {u v a b : V} (uv : R u v)
    (pa : rootExclusiveSide R v u a) (pb : rootExclusiveSide R v u b) (ab : R a b) :
    ∀ x y, privateTraceOn R (rootExclusiveSide R u v) a b x →
      privateTraceOn R (rootExclusiveSide R u v) b a y → ¬ R x y := by
  intro x y hx hy xy
  exact hfree ⟨triangleMatchSlot u x y v a b,
    rooted_oppositeSign_prismEmbedding R loopless symm uv pa pb ab hx hy xy⟩

/-- The dual assertion is obtained by reversing the actual root edge. -/
theorem rootEdge_oppositePrivateTraces_anticomplete_dual
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {u v a b : V} (uv : R u v)
    (pa : rootExclusiveSide R u v a) (pb : rootExclusiveSide R u v b) (ab : R a b) :
    ∀ x y, privateTraceOn R (rootExclusiveSide R v u) a b x →
      privateTraceOn R (rootExclusiveSide R v u) b a y → ¬ R x y :=
  rootEdge_oppositePrivateTraces_anticomplete R loopless symm hfree (symm uv) pa pb ab

/-- In particular, if a tested subset of one exclusive shore is a clique,
the opposite-shore traces of the ends of every edge are nested on it. -/
theorem rootEdge_traces_nested_on_clique
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {u v a b : V} (uv : R u v)
    (pa : rootExclusiveSide R v u a) (pb : rootExclusiveSide R v u b) (ab : R a b)
    {X : V → Prop} (subset : ∀ x, X x → rootExclusiveSide R u v x)
    (clique : ∀ x y, X x → X y → x ≠ y → R x y) :
    (∀ x, X x → R a x → R b x) ∨ (∀ x, X x → R b x → R a x) := by
  classical
  apply Classical.byContradiction
  intro hn
  have wx : ∃ x, X x ∧ R a x ∧ ¬ R b x := by
    apply Classical.byContradiction
    intro no
    apply hn
    left
    intro x hX ha
    apply Classical.byContradiction
    intro hb
    exact no ⟨x, hX, ha, hb⟩
  have wy : ∃ y, X y ∧ R b y ∧ ¬ R a y := by
    apply Classical.byContradiction
    intro no
    apply hn
    right
    intro y hX hb
    apply Classical.byContradiction
    intro ha
    exact no ⟨y, hX, hb, ha⟩
  obtain ⟨x, hx, eax, nbx⟩ := wx
  obtain ⟨y, hy, eby, nay⟩ := wy
  have ne : x ≠ y := fun eq => nay (eq ▸ eax)
  exact rootEdge_oppositePrivateTraces_anticomplete R loopless symm hfree uv pa pb ab
    x y ⟨subset x hx, eax, nbx⟩ ⟨subset y hy, eby, nay⟩ (clique x y hx hy ne)

#print axioms rooted_oppositeSign_prismEmbedding
#print axioms rootEdge_oppositePrivateTraces_anticomplete
#print axioms rootEdge_oppositePrivateTraces_anticomplete_dual
#print axioms rootEdge_traces_nested_on_clique

end ErdosHajnal.PrismFinitePattern
