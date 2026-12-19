import Lean

namespace StableTraceRound16

def countBits (i j b c : Nat) : Nat :=
  ((List.range 16).filter (fun x =>
    ((if x.testBit i then 1 else 0) : Nat) == b &&
    ((if x.testBit j then 1 else 0) : Nat) == c)).length

def orderedPairs := ([0,1,2,3] : List Nat).flatMap (fun i =>
  (([0,1,2,3] : List Nat).filter (· != i)).map (fun j => (i,j)))

def binaryWords : List (Nat × Nat) := [(0,0),(0,1),(1,0),(1,1)]

theorem pairCover :
    (orderedPairs.flatMap (fun p =>
      binaryWords.map (fun q => countBits p.1 p.2 q.1 q.2))) = List.replicate 48 4 :=
  by decide

theorem confinement_rank (A s r : Nat) (hs : s ≤ A) (h : r + (A-s) ≤ A) : r ≤ s :=
  by omega

theorem optional_zero_difference (a00 a01 a11 : Int) :
    (a00+a01)-(a01+a11) = a00-a11 := by omega

theorem packet_matching_surplus (k d n : Nat)
    (h : 4*d ≤ k) (hm : k ≤ n+d) : 3*k ≤ 4*n := by omega

#print axioms pairCover
#print axioms confinement_rank
#print axioms optional_zero_difference
#print axioms packet_matching_surplus

end StableTraceRound16
