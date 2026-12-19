import Lean

namespace NongridRound18

-- Local logic of a shared part of a critical mixed clause.
theorem opposite_pair_blocks (x y b : Bool) (hx : x = b) (hy : y = b) :
    ¬ (x = true ∧ y = false) := by
  cases b <;> simp_all

def assignments : List (Bool × Bool) :=
  [(false,false),(false,true),(true,false),(true,true)]

-- Two different mixed clauses may exclude both off-diagonal rows.
theorem two_clauses_leave_only_equal :
    assignments.filter (fun p => !(p.1 && !p.2) && !(!p.1 && p.2)) =
    [(false,false),(true,true)] := by decide

-- Both colors have local cap one across opposite cells of a double cut.
theorem opposite_cell_width (n e f : Nat) (parts : n = e+f)
    (edgeCap : e ≤ 1) (nonedgeCap : f ≤ 1) : n ≤ 2 := by omega

theorem four_cells_width (n a b c d : Nat) (parts : n = a+b+c+d)
    (ha : a ≤ 2) (hb : b ≤ 2) (hc : c ≤ 2) (hd : d ≤ 2) : n ≤ 8 := by omega

-- A small separator is charged once against a disjoint removed component.
theorem paid_separator (s loss k : Nat) (h : 4*k ≤ s) (h₁ : loss + k ≥ s) : k*3 ≤ loss := by omega

#print axioms opposite_pair_blocks
#print axioms two_clauses_leave_only_equal
#print axioms opposite_cell_width
#print axioms four_cells_width
#print axioms paid_separator

end NongridRound18
