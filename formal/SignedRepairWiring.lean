namespace EH.Round20
universe u v
variable {Role : Type u} {Vertex : Type v}

def Induced (H : Role → Role → Bool) (G : Vertex → Vertex → Bool)
    (w : Role → Vertex) : Prop :=
  (∀ a b, w a = w b → a = b) ∧ ∀ i j, i ≠ j → G (w i) (w j) = H i j

def NearFrame (H : Role → Role → Bool) (G : Vertex → Vertex → Bool)
    (f : Role → Vertex) (a b : Role) : Prop :=
  (∀ i j, f i = f j → i = j) ∧
  ∀ i j, i ≠ j → ¬ (i = a ∧ j = b) → ¬ (i = b ∧ j = a) →
    G (f i) (f j) = H i j

theorem repairBit
    {H : Role → Role → Bool} {G : Vertex → Vertex → Bool}
    (symH : ∀ i j, H i j = H j i) (symG : ∀ x y, G x y = G y x)
    (free : ∀ w, ¬ Induced H G w)
    {f : Role → Vertex} {a b : Role} (near : NearFrame H G f a b) :
    G (f a) (f b) = !H a b := by
  classical
  by_cases e : G (f a) (f b) = H a b
  · have emb : Induced H G f := by
      refine ⟨near.1, ?_⟩
      intro i j ij
      by_cases ha : i = a ∧ j = b
      · rcases ha with ⟨rfl,rfl⟩
        exact e
      by_cases hb : i = b ∧ j = a
      · have rev : G (f b) (f a) = H b a :=
          (symG (f b) (f a)).trans (e.trans (symH a b))
        simpa [hb.1, hb.2] using rev
      exact near.2 i j ij ha hb
    exact False.elim (free f emb)
  · cases hg : G (f a) (f b) <;> cases hh : H a b <;> simp_all

theorem signedWiringContradiction
    {H : Role → Role → Bool} {G : Vertex → Vertex → Bool}
    (symH : ∀ i j, H i j = H j i) (symG : ∀ x y, G x y = G y x)
    (free : ∀ f, ¬ Induced H G f)
    (w : Role → Vertex) (distinct : ∀ i j, w i = w j → i = j)
    (wires : ∀ i j, i ≠ j →
      (G (w i) (w j) = H i j) ∨
      ∃ (f : Role → Vertex) (a b : Role), NearFrame H G f a b ∧
        f a = w i ∧ f b = w j ∧ (!H a b) = H i j) : False := by
  apply free w
  refine ⟨distinct, ?_⟩
  intro i j ij
  rcases wires i j ij with h | ⟨f,a,b,frame,ha,hb,sign⟩
  · exact h
  · have bit := (repairBit symH symG free frame).trans sign
    simpa [ha,hb] using bit

def prism (a b : Fin 6) : Bool :=
  (a != b) && ((a.val / 3 == b.val / 3) || (a.val % 3 == b.val % 3))

def levels : List (List Nat) :=
  [[0,0,0,1,2,3], [0,1,2,3,3,3], [0,1,2,0,3,4], [0,2,3,1,2,4], [0,1,4,2,3,4]]

-- 0,1,2 and 3,4,5 are the two triangles. Each edge has one equality
-- coordinate, and every other coordinate respects the same DAG order.
theorem prismCliqueSlots :
    ((List.finRange 6).all fun a => (List.finRange 6).all fun b =>
      if a.val < b.val then
        ((levels.filter (fun row => row[a.val]! == row[b.val]!)).length ==
            (if prism a b then 1 else 0)) &&
        (!prism a b || levels.all (fun row => row[a.val]! ≤ row[b.val]!))
      else true) = true := by decide

theorem prismResidualP4 :
    let a : Fin 6 := 1; let b : Fin 6 := 2; let c : Fin 6 := 5; let d : Fin 6 := 3
    (prism a b && prism b c && prism c d &&
      !prism a c && !prism a d && !prism b d && !prism 0 4) = true := by decide

#print axioms repairBit
#print axioms signedWiringContradiction
#print axioms prismCliqueSlots
#print axioms prismResidualP4
end EH.Round20
