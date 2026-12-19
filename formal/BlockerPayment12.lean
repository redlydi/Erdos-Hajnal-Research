import Lean

namespace BlockerPayment12

theorem capacity_budget (A owned context rankVal : Nat)
    (h₁ : owned ≤ A) (h₂ : context ≤ owned)
    (physicalLift : rankVal + (owned-context) ≤ A) :
    rankVal ≤ A - owned + context := by omega

theorem simultaneous_debit (A m d rankVal : Nat)
    (physicalLift : rankVal + m + d ≤ A) : rankVal ≤ A - (m+d) := by omega

theorem thin_survival_budget (hi lo mass total : Nat)
    (h₁ : total * lo + mass ≤ total * hi) :
    mass ≤ total * hi := by omega

def anchoredAdj (uv pq : Bool) (i j : Nat) : Bool :=
  let a := min i j
  let b := max i j
  ((a==0) && ((b==1)||(b==2))) ||
  ((a==1) && ((b==3)||((b==2)&&uv))) ||
  ((a==2) && (b==4)) ||
  ((a==3) && (b==4) && pq)

def cyclic (n a b : Nat) : Bool := ((a+1)%n==b)||((b+1)%n==a)
def bull (i j : Nat) : Bool :=
  let a := min i j
  let b := max i j
  ((a < 2) && (b < 3) && (a < b)) ||
  ((a==1)&&(b==3)) || ((a==2)&&(b==4))

theorem witness_C5 : ∀ i j : Fin 5,
    anchoredAdj false true ([0,1,3,4,2][i.val]!) ([0,1,3,4,2][j.val]!) =
    cyclic 5 i.val j.val := by decide

theorem witness_bull : ∀ i j : Fin 5, anchoredAdj true false i.val j.val = bull i.val j.val := by decide

#print axioms capacity_budget
#print axioms simultaneous_debit
#print axioms thin_survival_budget
#print axioms witness_C5
#print axioms witness_bull
end BlockerPayment12
