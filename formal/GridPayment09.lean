import Std

namespace GridPayment09

def thetaThree (u v : Nat) : Bool :=
  if u == v then false
  else if u == 0 then decide (2 ≤ v ∧ v ≤ 4)
  else if v == 0 then decide (2 ≤ u ∧ u ≤ 4)
  else if u == 1 then decide (5 ≤ v ∧ v ≤ 7)
  else if v == 1 then decide (5 ≤ u ∧ u ≤ 7)
  else decide (u + 3 = v ∨ v + 3 = u)

def pathLabels (i : Fin 6) : Nat := [2,0,3,6,1,7][i.val]!

/-- The selected six roles are all different. -/
theorem path_labels_distinct :
    ∀ i j : Fin 6, i ≠ j → pathLabels i ≠ pathLabels j := by
  decide

/-- All chords are ruled out for the indicated six-vertex path. -/
theorem theta_has_path :
    ∀ i j : Fin 6, thetaThree (pathLabels i) (pathLabels j) =
      decide (i.val + 1 = j.val ∨ j.val + 1 = i.val) := by
  decide

/-- Cardinality comparison inside a genuine stable-cover budget. -/
theorem cover_deficit (before after removed rank : Nat)
    (hloss : before ≤ after + removed) (hstable : after ≤ rank) :
    before - rank ≤ removed := by omega

/-- Deletion arithmetic used in the paired row/column supports. -/
theorem protected_mass (old loss₁ loss₂ reserve : Nat)
    (h : loss₁ + loss₂ + reserve ≤ old) :
    reserve ≤ old - loss₁ - loss₂ := by omega

#print axioms path_labels_distinct
#print axioms theta_has_path
#print axioms cover_deficit
#print axioms protected_mass

end GridPayment09
