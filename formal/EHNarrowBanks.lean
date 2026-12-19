import Lean

namespace EH.NarrowBanks

/-- Two packet ranks and one common exterior packet consume one capacity. -/
theorem exterior_budget (rX rY exterior rank matching : Nat)
    (h : rX + rY + exterior ≤ rank + matching) :
    rX + rY + exterior - rank ≤ matching := by omega

theorem cannot_spend_one_guard_twice (rX rY rank own common : Nat)
    (h : rX + rY + common ≤ rank) (hTooLarge : rank < rX + rY + own) :
    common < own := by omega

/-- The ten pair signs of a house, in the designated role order. -/
def House {V : Type} (E : V → V → Prop) (a b v s r : V) : Prop :=
  [a,b,v,s,r].Nodup ∧ E a b ∧ E a v ∧ E v s ∧ E r a ∧ E r b ∧ E r s ∧
  ¬ E b v ∧ ¬ E a s ∧ ¬ E b s ∧ ¬ E r v

theorem house_row_direction {V : Type} {E : V → V → Prop}
    (free : ∀ a b v s r, ¬ House E a b v s r)
    {a b v s r : V} (dist : [a,b,v,s,r].Nodup)
    (ab : E a b) (av : E a v) (vs : E v s)
    (ra : E r a) (rb : E r b) (rs : E r s)
    (as' : ¬ E a s) (bs : ¬ E b s) (rv : ¬ E r v) :
    E b v := by
  classical
  by_cases bv : E b v
  · exact bv
  · exact False.elim (free a b v s r ⟨dist,ab,av,vs,ra,rb,rs,bv,as',bs,rv⟩)

#print axioms exterior_budget
#print axioms cannot_spend_one_guard_twice
#print axioms house_row_direction
end EH.NarrowBanks
