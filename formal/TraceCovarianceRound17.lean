import Lean

namespace TraceCovarianceRound17

def rows : List Nat := [1,3,6,4]
def sensors := List.range 3
def rowPairs := rows.flatMap (fun x => rows.map (fun y => (x,y)))

def supporters (p : Nat × Nat) : Nat :=
  (sensors.filter (fun i => p.1.testBit i && !p.2.testBit i)).length

def firstMoment := (rowPairs.map supporters).foldl (· + ·) 0
def secondMoment := (rowPairs.map (fun p => (supporters p)^2)).foldl (· + ·) 0
def hits := (rowPairs.filter (fun p => supporters p > 0)).length

theorem finite_moments : (firstMoment,secondMoment,hits) = (12,16,10) :=
  by decide

theorem finite_support_bound : firstMoment^2 ≤ hits * secondMoment :=
  by decide

theorem rank_price_rearrangement
    (total contacts base m d x c : Int)
    (htotal : total ≤ x*(m-d))
    (hbase : base ≥ (m-d)*(x-c))
    (hcost : contacts + base ≤ total) :
    contacts ≤ c*(m-d) := by
  calc
    contacts ≤ x*(m-d)-(m-d)*(x-c) := by omega
    _ = c*(m-d) := by
      rw [Int.mul_comm x (m-d), Int.mul_sub, Int.mul_comm (m-d) c]
      omega

theorem trapped_odd_deficit (ports donors h d X Y : Int)
    (e : ports = donors+h)
    (hh : ports-X ≤ donors+Y+2*d) : h-2*d ≤ X+Y := by omega

#print axioms finite_moments
#print axioms finite_support_bound
#print axioms rank_price_rearrangement
#print axioms trapped_odd_deficit

end TraceCovarianceRound17
