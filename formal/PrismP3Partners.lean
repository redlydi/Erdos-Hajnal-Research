import Std

/-! Local verification for the edge-rooted P3 replacement using exactly
a P4 or a paw. Neither the global weighted estimate nor the extraction
theorem is assumed or formalized in this file. -/
namespace PrismP3Partners

set_option maxRecDepth 100000
set_option maxHeartbeats 4000000
set_option synthInstance.maxSize 8192

def FourDistinct {V : Type} (p q a b : V) : Prop :=
  p ≠ q ∧ p ≠ a ∧ p ≠ b ∧ q ≠ a ∧ q ≠ b ∧ a ≠ b

/-- Two distinct vertices distinguish the two ends of the same edge.
Their pair is an edge exactly when they see the same end. Thus the
induced four-vertex graph is a paw or a four-vertex path. -/
def Partners {V : Type} (E : V → V → Bool) (p q : V) : Prop :=
  ∃ a b, FourDistinct p q a b ∧ E a b = true ∧
    E p a ≠ E p b ∧ E q a ≠ E q b ∧ E p q = (E p a == E q a)

private instance finPartnerDecidable {n : Nat} (E : Fin n → Fin n → Bool) (p q : Fin n) :
    Decidable (Partners E p q) := by
  unfold Partners FourDistinct
  infer_instance

/-- Suppose t, a newly added replacement, sees a but not b on the old
edge ab. A vertex z uniform on a,b but not on t is itself a partner of b
over the edge at. Distinctness is explicit; nothing is inferred merely
from an ordered labeling. -/
theorem first_change_is_partner {V : Type} (E : V → V → Bool)
    (sym : ∀ i j, E i j = E j i) (z b a t : V)
    (dist : FourDistinct z b a t) (ab : E a b = true)
    (ta : E t a = true) (tb : E t b = false)
    (old : E z a = E z b) (changeBit : E z t ≠ E z a) :
    Partners E z b := by
  have ba : E b a = true := (sym b a).trans ab
  have bt : E b t = false := (sym b t).trans tb
  refine ⟨a, t, dist, (sym a t).trans ta, Ne.symm changeBit, ?_, ?_⟩
  · simp [ba, bt]
  · rw [← old, ba]
    cases E z a <;> rfl

/-- Rungs link i to i+3 and the two faces are the triples 0..2, 3..5. -/
private def prismNat (i j : Nat) : Bool :=
  i != j && (i / 3 == j / 3 || i % 3 == j % 3)

private def prism (i j : Fin 6) : Bool := prismNat i.val j.val

/-- Witness all six base vertices belong to one replacement component:
in fact every pair is at distance at most two. -/
theorem prism_partner_diameter_two : ∀ i j : Fin 6,
    i = j ∨ Partners prism i j ∨ ∃ k, Partners prism i k ∧ Partners prism k j := by
  decide

/-- Vertex 6 is an outsider with a six-bit trace on the prism. -/
private def adjoin (m : Fin 64) (i j : Fin 7) : Bool :=
  if i.val < 6 then
    if j.val < 6 then prismNat i.val j.val else m.val.testBit i.val
  else if j.val < 6 then m.val.testBit j.val else false

/-- All 62 nonconstant masks yield a genuine partner on the original
prism; all four vertices of the witness are distinct. -/
theorem mixed_prism_trace_has_partner : ∀ m : Fin 64, m.val ≠ 0 → m.val ≠ 63 →
    ∃ i : Fin 7, i ≠ 6 ∧ Partners (adjoin m) 6 i := by
  decide

#print axioms first_change_is_partner
#print axioms prism_partner_diameter_two
#print axioms mixed_prism_trace_has_partner
end PrismP3Partners
