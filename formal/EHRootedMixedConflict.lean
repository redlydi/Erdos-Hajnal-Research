import Lean

namespace EHRootedMixedConflict

def adjacencyMasks : List Nat :=
  [6, 1537, 1473, 720, 1768, 720, 1340, 1852, 1732, 1466, 982]

def neighbors (v : Nat) : Nat := adjacencyMasks[v]?.getD 0
def adjacent (v w : Nat) : Bool := (neighbors v).testBit w

def support (mask : Nat) : List Nat :=
  (List.range 11).filter (fun i => mask.testBit i)

def nextComponent (mask seen : Nat) : Nat :=
  (support seen).foldl (fun acc i => acc ||| (neighbors i &&& mask)) seen

def connectedMask (mask : Nat) : Bool :=
  match support mask with
  | [] => false
  | v :: _ =>
    let seen := (List.range 6).foldl (fun u _ => nextComponent mask u) (2^v)
    seen == mask

def pathPattern (mask : Nat) : Bool :=
  let vs := support mask
  let d := vs.map (fun v => (support (neighbors v &&& mask)).length)
  vs.length == 6 && (d.filter (fun y => y == 1)).length == 2 &&
    (d.filter (fun y => y == 2)).length == 4 && connectedMask mask

def negativeArms : List (Nat × Nat × Nat) :=
  [(10,4,3), (8,9,3), (6,3,9), (3,4,5), (8,6,3), (6,3,7)]

def isNegativeArm (p : Nat × Nat × Nat) : Bool :=
  let (a,b,c) := p
  a != b && b != c && c != a &&
    !adjacent 0 a && !adjacent 0 b && !adjacent 0 c &&
    adjacent a b && adjacent b c && !adjacent a c

def signature (p : Nat × Nat × Nat) : List Bool :=
  let (a,b,c) := p
  [1,2].flatMap (fun x => [a,b,c].map (adjacent x))

def target : List Bool := [false,false,false,true,false,false]

def flipAt (l : List Bool) (i : Nat) : List Bool :=
  l.zipIdx |>.map (fun (b,j) => if i == j then !b else b)

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem finite_path_obstruction : (List.range 2048).all (fun mask => !pathPattern mask) = true := by
  decide

theorem positive_arm : (adjacent 0 1 && adjacent 0 2 && !adjacent 1 2) = true := by
  decide

theorem negative_arms : negativeArms.all isNegativeArm = true := by
  decide

theorem exactly_all_single_errors :
    negativeArms.map signature = (List.range 6).map (flipAt target) := by
  decide

#print axioms finite_path_obstruction
#print axioms positive_arm
#print axioms negative_arms
#print axioms exactly_all_single_errors

end EHRootedMixedConflict
