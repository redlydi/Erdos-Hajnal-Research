namespace EH.Round21
universe u v
variable {Role : Type u} {Vertex : Type v}

-- The Boolean-certified relation is kept separate from whether a graph
-- vertex pair is a true edge or a true nonedge.
theorem joinChecks (side : Role → Bool)
    (want : Role → Role → Option Bool)
    (w : Role → Vertex) (cert : Bool → Vertex → Vertex → Prop)
    (b : Bool)
    (same : ∀ i j s, i ≠ j → side i = side j → want i j = some s → cert s (w i) (w j))
    (crossPattern : ∀ i j s, side i ≠ side j → want i j = some s → s = b)
    (crossCert : ∀ i j, side i ≠ side j → cert b (w i) (w j)) :
    ∀ i j s, i ≠ j → want i j = some s → cert s (w i) (w j) := by
  intro i j s hij desired
  by_cases sameSide : side i = side j
  · exact same i j s hij sameSide desired
  · rw [crossPattern i j s sameSide desired]
    exact crossCert i j sameSide

-- Local quantitative logic used after independent sampling from genuine
-- disjoint packs. The actual probability proof is in the companion note.
theorem finiteBadBudget {n bad : Nat} (h : bad < n)
    (total : n ≤ bad) : False := Nat.not_lt_of_ge total h

def boolBit (m k : Nat) : Bool := ((m / (2^k)) % 2 == 1)
def pairs4 : List (Nat × Nat) := [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
def ids4 : List Nat := [0,1,2,3,4,5]

def goodCut4 (m cut : Nat) : Bool :=
  (([false,true] : List Bool).any fun s =>
    ids4.all fun e =>
      let (a,b) := pairs4[e]!
      if boolBit cut a == boolBit cut b then true else boolBit m e == s)
def hasCut4 (m : Nat) : Bool :=
  (List.range 15).drop 1 |>.any (goodCut4 m)

-- Cycle 0-1-2-3-0 corresponds to indices 0,3,5,2.
def extendsCycle4 (m pat : Nat) : Bool :=
  (boolBit m 0 == boolBit pat 0) && (boolBit m 3 == boolBit pat 1) &&
  (boolBit m 5 == boolBit pat 2) && (boolBit m 2 == boolBit pat 3)

theorem cycleFourEverySigningHasCutCompletion :
    ((List.range 16).all fun pat =>
      (List.range 64).any fun m => extendsCycle4 m pat && hasCut4 m) = true := by
  decide

theorem pathFourFullPatternHasNoUniformCut :
    hasCut4 (2^0+2^3+2^5) = false := by decide

#print axioms joinChecks
#print axioms finiteBadBudget
#print axioms cycleFourEverySigningHasCutCompletion
#print axioms pathFourFullPatternHasNoUniformCut
end EH.Round21
