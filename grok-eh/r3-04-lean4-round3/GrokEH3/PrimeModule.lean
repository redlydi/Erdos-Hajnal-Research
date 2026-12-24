/-
Miya Theorem R2-3: prime-`H` single-cell modular obstruction.

A guard-word cell relative to a root set `R` is a set of vertices with a
common adjacency word to every root. Any nonempty set of roots therefore
sees `V(F)` uniformly, so `V(F)` is a nontrivial module in the induced
subgraph on `V(F) ∪ S`. A prime host cannot contain such a module, so no
induced copy of a prime `H` can be assembled from a proper witness `F`
inside one guard-word cell together with at least one root.
-/
import Mathlib.Data.Finset.Basic
import Mathlib.Data.Fintype.Basic
import Mathlib.Data.Fintype.Card
import Mathlib.Data.Finset.Card
import Mathlib.Logic.Equiv.Basic
import Mathlib.Tactic.Linarith

open Finset

namespace GrokEH3.PrimeModule

variable {V : Type*}

/-- Finite simple graphs, recorded by a decidable adjacency relation. -/
structure Graph (V : Type*) where
  Adj : V → V → Prop
  decAdj : DecidableRel Adj
  symm : ∀ {x y}, Adj x y → Adj y x
  loopless : ∀ x, ¬ Adj x x

attribute [instance] Graph.decAdj

/-- Every vertex of `S` is adjacent to `z`, or none is. -/
def UniformTo (G : Graph V) (z : V) (S : Finset V) : Prop :=
  (∀ x ∈ S, G.Adj z x) ∨ (∀ x ∈ S, ¬ G.Adj z x)

/-- `M` is a module: every external vertex is uniform to `M`. -/
def IsModule (G : Graph V) (M : Finset V) : Prop :=
  ∀ z, z ∉ M → UniformTo G z M

/-- Nontrivial module: size at least 2 and not the whole vertex set. -/
def NontrivialModule [Fintype V] (G : Graph V) (M : Finset V) : Prop :=
  IsModule G M ∧ 2 ≤ M.card ∧ M ≠ univ

/-- Prime graphs have no nontrivial module. -/
def Prime [Fintype V] (G : Graph V) : Prop :=
  ∀ M : Finset V, IsModule G M → M.card ≤ 1 ∨ M = univ

/-- Induced adjacency on a vertex subset. -/
def induceAdj (G : Graph V) (W : Finset V) (x y : {v // v ∈ W}) : Prop :=
  G.Adj x.1 y.1

def induce (G : Graph V) (W : Finset V) : Graph {v // v ∈ W} where
  Adj := induceAdj G W
  decAdj := fun x y => G.decAdj x.1 y.1
  symm := fun h => G.symm h
  loopless := fun x => G.loopless x.1

/-- Guard-word cell hypothesis: every root is uniform to `VF`. -/
def GuardCell (G : Graph V) (R VF : Finset V) : Prop :=
  ∀ r ∈ R, UniformTo G r VF

/-- In the induced subgraph on `VF ∪ S`, the set `VF` is a module whenever
every vertex of `S` is uniform to `VF` in the ambient graph. -/
theorem uniform_block_is_module [DecidableEq V]
    (G : Graph V) (VF S : Finset V)
    (_hdisj : Disjoint VF S)
    (hunif : ∀ z ∈ S, UniformTo G z VF) :
    IsModule (induce G (VF ∪ S))
      ((VF.subtype fun v => v ∈ VF ∪ S)) := by
  intro z hz
  -- `z` lies in the subtype of `VF ∪ S` and is not in the subtype of `VF`,
  -- hence its underlying vertex lies in `S`.
  have hzW : z.1 ∈ VF ∪ S := z.2
  have hzS : z.1 ∈ S := by
    have : z.1 ∉ VF := by
      intro hVF
      apply hz
      exact mem_subtype.2 hVF
    exact (mem_union.1 hzW).resolve_left this
  have hu := hunif z.1 hzS
  -- Translate uniformity to the induced graph.
  cases hu with
  | inl hall =>
    left
    intro x hx
    have hxVF : x.1 ∈ VF := mem_subtype.1 hx
    exact hall x.1 hxVF
  | inr hnone =>
    right
    intro x hx
    have hxVF : x.1 ∈ VF := mem_subtype.1 hx
    exact hnone x.1 hxVF

/-- A guard-word cell supplies the uniformity hypothesis for every subset of
the root set. -/
theorem guard_cell_uniform_subset
    (G : Graph V) (R VF S : Finset V)
    (hcell : GuardCell G R VF) (hS : S ⊆ R) :
    ∀ z ∈ S, UniformTo G z VF :=
  fun z hz => hcell z (hS hz)

/-- Cardinality of the subtype module equals `VF.card` when `VF ⊆ VF ∪ S`. -/
theorem subtype_card_eq [DecidableEq V] (VF S : Finset V) :
    ((VF.subtype fun v => v ∈ VF ∪ S)).card = VF.card := by
  refine card_bij (fun x _ => x.1) (fun x hx => mem_subtype.1 hx)
    (fun x y _ _ h => Subtype.ext h) ?_
  intro y hy
  exact ⟨⟨y, mem_union_left S hy⟩, mem_subtype.2 hy, rfl⟩

/-- If `G[W] ≅ H` and `VF` is a nontrivial module of the induced graph, then
`H` has a nontrivial module, contradicting primality. The isomorphism is
recorded as a bijection of vertex types preserving adjacency. -/
theorem iso_preserves_module [DecidableEq V]
    {VH : Type*} [DecidableEq VH]
    (H : Graph VH) (G : Graph V) (W : Finset V)
    (e : {v // v ∈ W} ≃ VH)
    (hiso : ∀ x y, (induce G W).Adj x y ↔ H.Adj (e x) (e y))
    (M : Finset {v // v ∈ W}) (hM : IsModule (induce G W) M) :
    IsModule H (M.image e) := by
  intro z hz
  -- Pull `z` back along `e`.
  let z' := e.symm z
  have hz' : z' ∉ M := by
    intro hmem
    apply hz
    exact mem_image.2 ⟨z', hmem, e.apply_symm_apply z⟩
  have hu := hM z' hz'
  cases hu with
  | inl hall =>
    left
    intro x hx
    obtain ⟨x', hx', rfl⟩ := mem_image.1 hx
    have := hall x' hx'
    have hadj := (hiso z' x').1 this
    simpa [z', e.apply_symm_apply] using hadj
  | inr hnone =>
    right
    intro x hx
    obtain ⟨x', hx', rfl⟩ := mem_image.1 hx
    have := hnone x' hx'
    have hadj : ¬ H.Adj (e z') (e x') := mt (hiso z' x').2 this
    simpa [z', e.apply_symm_apply] using hadj

/-- Image cardinality equals the original cardinality. -/
theorem image_equiv_card
    {α β : Type*} [DecidableEq α] [DecidableEq β]
    (e : α ≃ β) (M : Finset α) :
    (M.image e).card = M.card :=
  card_image_of_injective M e.injective

/-- Main obstruction: a proper witness inside one guard-word cell cannot be
completed by roots to an induced copy of a prime graph. -/
theorem no_prime_embedding_in_guard_cell
    [Fintype V] [DecidableEq V] {VH : Type*} [Fintype VH] [DecidableEq VH]
    (G : Graph V) (H : Graph VH) (hPrime : Prime H)
    (VF R S : Finset V)
    (hFcard : 2 ≤ VF.card)
    (hFproper : VF.card < Fintype.card VH)
    (hS : S ⊆ R) (_hSne : S.Nonempty)
    (hdisj : Disjoint VF S)
    (hcell : GuardCell G R VF)
    (e : {v // v ∈ VF ∪ S} ≃ VH)
    (hiso : ∀ x y, (induce G (VF ∪ S)).Adj x y ↔ H.Adj (e x) (e y)) :
    False := by
  let W := VF ∪ S
  let M := VF.subtype fun v => v ∈ W
  have hmod : IsModule (induce G W) M :=
    uniform_block_is_module G VF S hdisj (guard_cell_uniform_subset G R VF S hcell hS)
  have hmodH : IsModule H (M.image e) :=
    iso_preserves_module H G W e hiso M hmod
  have hcardM : M.card = VF.card := subtype_card_eq VF S
  have hcardIm : (M.image e).card = VF.card := by
    rw [image_equiv_card, hcardM]
  have hprime := hPrime (M.image e) hmodH
  cases hprime with
  | inl hle =>
    have : VF.card ≤ 1 := by simpa [hcardIm] using hle
    linarith
  | inr huniv =>
    have hcardU : (M.image e).card = Fintype.card VH := by
      simp [huniv]
    have : VF.card = Fintype.card VH := by
      rw [← hcardIm, hcardU]
    linarith

/-- Existential form matching the paper: no induced subgraph of
`G[V(F) ∪ R]` containing `V(F)` and at least one root is isomorphic to a
prime `H`. -/
theorem theorem_R2_3
    [Fintype V] [DecidableEq V] {VH : Type*} [Fintype VH] [DecidableEq VH]
    (G : Graph V) (H : Graph VH) (hPrime : Prime H)
    (VF R : Finset V)
    (hFcard : 2 ≤ VF.card)
    (hFproper : VF.card < Fintype.card VH)
    (hdisjR : Disjoint VF R)
    (hcell : GuardCell G R VF)
    (W : Finset V)
    (hWsub : W ⊆ VF ∪ R)
    (hFsub : VF ⊆ W)
    (hroot : ∃ r ∈ R, r ∈ W)
    (e : {v // v ∈ W} ≃ VH)
    (hiso : ∀ x y, (induce G W).Adj x y ↔ H.Adj (e x) (e y)) :
    False := by
  let S := W \ VF
  have hSsubR : S ⊆ R := by
    intro z hz
    have hzW : z ∈ W := (mem_sdiff.1 hz).1
    have hzNotF : z ∉ VF := (mem_sdiff.1 hz).2
    have := hWsub hzW
    exact (mem_union.1 this).resolve_left hzNotF
  have hSne : S.Nonempty := by
    obtain ⟨r, hrR, hrW⟩ := hroot
    refine ⟨r, mem_sdiff.2 ⟨hrW, ?_⟩⟩
    intro hrF
    exact (disjoint_left.1 hdisjR hrF) hrR
  have hdisj : Disjoint VF S := disjoint_sdiff_self_right
  have hWeq : VF ∪ S = W := by
    ext z
    constructor
    · intro hz
      cases mem_union.1 hz with
      | inl hF => exact hFsub hF
      | inr hS => exact (mem_sdiff.1 hS).1
    · intro hzW
      by_cases hzF : z ∈ VF
      · exact mem_union_left _ hzF
      · exact mem_union_right _ (mem_sdiff.2 ⟨hzW, hzF⟩)
  -- Transport the isomorphism across `VF ∪ S = W`.
  let e' : {v // v ∈ VF ∪ S} ≃ VH :=
    (Equiv.subtypeEquivRight (fun v => by simp [hWeq])).trans e
  have hiso' : ∀ x y, (induce G (VF ∪ S)).Adj x y ↔ H.Adj (e' x) (e' y) := by
    intro x y
    have hx : x.1 ∈ W := by simpa [hWeq] using x.2
    have hy : y.1 ∈ W := by simpa [hWeq] using y.2
    let xW : {v // v ∈ W} := ⟨x.1, hx⟩
    let yW : {v // v ∈ W} := ⟨y.1, hy⟩
    have hxy := hiso xW yW
    have hx' : e' x = e xW := rfl
    have hy' : e' y = e yW := rfl
    simpa [induce, induceAdj, hx', hy'] using hxy
  exact no_prime_embedding_in_guard_cell G H hPrime VF R S
    hFcard hFproper hSsubR hSne hdisj hcell e' hiso'

end GrokEH3.PrimeModule
