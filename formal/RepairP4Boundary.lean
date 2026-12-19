namespace EH.Round22

universe u

-- Exact opposite-sign rectangles cannot share opposite diagonal corners.
theorem oppositeRectangles
    {V : Type u} (r : V → V → Bool)
    (A B C D : V → Prop)
    (red : ∀ {x y}, A x → B y → r x y = true)
    (blue : ∀ {x y}, C x → D y → r x y = false)
    {x y : V} (a : A x) (c : C x) (b : B y) (d : D y) : False := by
  have h : true = false := (red a b).symm.trans (blue c d)
  contradiction

def key (a b : Nat) : Nat := 8 * min a b + max a b
def fixtureEdges : List Nat :=
  [(0,1),(1,2),(2,3),(3,4),(3,5),(3,6),(1,5),(1,6),
    (0,6),(4,6),(5,6),(0,7),(2,7),(4,7),(6,7)].map (fun (a,b) => key a b)
def e (a b : Nat) : Bool := fixtureEdges.contains (key a b)

def maskMembers (mask : Nat) : List Nat :=
  (List.range 8).filter (fun j => (mask / (2^j)) % 2 == 1)

set_option maxHeartbeats 0 in
set_option maxRecDepth 8192 in
theorem eightLabelNoTwoRegularFive :
    ((List.range 256).any fun mask =>
      let S := maskMembers mask
      (S.length == 5) && (S.all fun a => ((S.filter (e a)).length == 2))) = false := by decide

def yCorner (y : Nat) : Nat := (if e 1 y then 2 else 0) + (if e 0 y then 1 else 0)
theorem exactStarCube :
    ((([4,5,6] : List Nat).map yCorner == [0,2,3]) &&
      ([4,5,6].all fun y => e 3 y && ! e 2 y)) = true := by decide

def minusSupport (a b : Nat) : Bool :=
  a != b && ([[0,4,5],[1,3,7]] : List (List Nat)).any (fun row => row.contains a && row.contains b)
def plusSupport (a b : Nat) : Bool :=
  (a == 6 && [1,3,7].contains b) || (b == 6 && [1,3,7].contains a)

theorem tableHasNoWiredP4 :
    ((List.range 8).any fun a => (List.range 8).any fun b =>
      (List.range 8).any fun c => (List.range 8).any fun d =>
        ([a,b,c,d].eraseDups.length == 4) &&
        plusSupport a b && plusSupport b c && plusSupport c d &&
        minusSupport a c && minusSupport a d && minusSupport b d) = false := by decide

theorem cutBudget (m a b k0 k1 : Nat)
    (cover : m ≤ k0+k1) (bound0 : k0+2 ≤ 2*a) (bound1 : k1+2 ≤ 2*b) :
    m+4 ≤ 2*(a+b) := by omega

#print axioms cutBudget
#print axioms oppositeRectangles
#print axioms eightLabelNoTwoRegularFive
#print axioms exactStarCube
#print axioms tableHasNoWiredP4
end EH.Round22
