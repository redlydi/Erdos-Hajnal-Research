import Lean

namespace MixedEdgeRound14

def oddFourMasks : List Nat :=
  (List.range 16).filter (fun n => (List.range 4).foldl
    (fun s i => s + (if n.testBit i then 1 else 0)) 0 % 2 == 1)

def walsh (t n : Nat) : Int :=
  (List.range 4).foldl (fun s i =>
    if t.testBit i && n.testBit i then -s else s) 1

theorem proper_walsh_zero :
    ((List.range 14).map (fun i =>
      (oddFourMasks.map (walsh (i+1))).foldl (· + ·) 0)) = List.replicate 14 0 :=
  by decide

theorem even_target_not_realized : ¬ 9 ∈ oddFourMasks := by decide

def p6BankBit (a b : Nat) : Bool :=
  let v := if a / 5 == b / 5 then a % 5 else a / 5
  let w := if a / 5 == b / 5 then b % 5 else b / 5
  (v-w == 1) || (w-v == 1) || (v-w == 4) || (w-v == 4)

def fixedGuards : List Nat := [5,0,15,16]

def bankWithTrace (tr : List Bool) : List Nat :=
  (List.range 25).filter (fun u =>
    !fixedGuards.contains u && fixedGuards.map (p6BankBit u) == tr)

theorem p6_positive_bank : bankWithTrace [false,true,false,false] = [7,8] :=
  by decide

theorem p6_negative_bank : bankWithTrace [false,false,true,false] = [19] :=
  by decide

theorem p6_mixed_cut : p6BankBit 7 19 = false ∧ p6BankBit 8 19 = false :=
  by decide

#print axioms proper_walsh_zero
#print axioms even_target_not_realized
#print axioms p6_positive_bank
#print axioms p6_negative_bank
#print axioms p6_mixed_cut

end MixedEdgeRound14
