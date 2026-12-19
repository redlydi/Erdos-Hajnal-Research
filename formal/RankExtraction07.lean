import Std

namespace Round07

/-- Different physical bank representatives need different traces when
    every between-bank pair is distinguished by some real pin. -/
theorem injective_trace {I Q : Type} (trace : I → Q → Bool)
    (hsep : ∀ i j, i ≠ j → ∃ q, trace i q ≠ trace j q) :
    ∀ i j, trace i = trace j → i = j := by
  intro i j heq
  rcases Classical.em (i = j) with he | hne
  · exact he
  · obtain ⟨q, hq⟩ := hsep i j hne
    exact False.elim (hq (congrFun heq q))

/-- Integer-scaled complementary thresholds certify all retained pairs
    against a pointwise wrong-pair score upper bound. -/
theorem no_wrong_of_thresholds {L R : Type} (wrong : L → R → Prop)
    (sL : L → Int) (sR : R → Int) (tL tR cap : Int)
    (ht : tL + tR = cap)
    (hwrong : ∀ u v, wrong u v → sL u + sR v ≤ cap)
    (u : L) (v : R) (hu : tL < sL u) (hv : tR < sR v) :
    ¬ wrong u v := by
  intro h
  have hh := hwrong u v h
  omega

/-- A common physical deletion budget, charged once in a bank. -/
theorem width_after_budget (m b d : Nat)
    (hbank : b ≤ m) (hdelete : d < b) :
    m - b + 1 ≤ m - d := by omega

def bit (a : Nat) (k : Nat) : Nat := if a.testBit k then 1 else 0

def inner4 (a b : Nat) : Nat :=
  (bit a 0 * bit b 0 + bit a 1 * bit b 1 +
   bit a 2 * bit b 2 + bit a 3 * bit b 3) % 2

def distinguishers (u v : Fin 15) : Nat :=
  ((List.range 15).filter (fun w =>
    decide (w ≠ u.val ∧ w ≠ v.val ∧ inner4 (u.val + 1) (w + 1) ≠
      inner4 (v.val + 1) (w + 1)))).length

set_option maxHeartbeats 0

/-- Six external distinguishing vertices for every pair in the
    fifteen-vertex binary dot-product graph. -/
theorem six_distinguishers :
    ∀ u v : Fin 15, u ≠ v → 6 ≤ distinguishers u v := by
  decide

#print axioms injective_trace
#print axioms no_wrong_of_thresholds
#print axioms width_after_budget
#print axioms six_distinguishers

end Round07
