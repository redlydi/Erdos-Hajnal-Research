import Lean

namespace GridPayment10

def pillarAdj (cols rows : List Nat) (isBridge : Nat → Nat → Bool)
    (u v : Nat) : Bool :=
  if u = v then false
  else if cols[u]! = cols[v]! then decide (rows[u]! ≠ rows[v]!)
  else isBridge (min u v) (max u v)

def adj7 := pillarAdj [0,1,1,2,2,0,0] [0,0,1,1,0,0,1]
  (fun u v => ((u == 0) && (v == 1)) || ((u == 2) && (v == 3)) || ((u == 4) && (v == 5)))

def adj8 := pillarAdj [0,1,1,2,2,3,3,0] [0,0,1,1,0,0,1,1]
  (fun u v => (u % 2 == 0) && (v == u+1))

def cyclesAdj (n u v : Nat) : Bool :=
  decide (u ≠ v ∧ ((u+1)%n = v ∨ (v+1)%n = u))

theorem mixed_pillars_cycle7 :
    ∀ u v : Fin 7, adj7 u.val v.val = cyclesAdj 7 u.val v.val := by decide

theorem mixed_pillars_cycle8 :
    ∀ u v : Fin 8, adj8 u.val v.val = cyclesAdj 8 u.val v.val := by decide

theorem disjoint_event_budget (s q : Nat) (h : s ≤ q) : q - s + s = q := by omega

theorem double_count_deleted (d outside internal : Nat) (h : d = outside + 2 * internal) :
    d ≤ 2 * (outside + internal) := by omega

#print axioms mixed_pillars_cycle7
#print axioms mixed_pillars_cycle8
#print axioms disjoint_event_budget
#print axioms double_count_deleted

end GridPayment10
