import Lean

namespace EHFinalRank

structure Slot where
  row : Nat
  col : Nat
  inRow : Nat
  inCol : Nat

def SameParent (a b : Slot) : Prop := a.row = b.row ∧ a.col = b.col
def OldRow (a b : Slot) : Prop := a.row = b.row ∧ a.col ≠ b.col
def OldCol (a b : Slot) : Prop := a.col = b.col ∧ a.row ≠ b.row
def FineRow (a b : Slot) : Prop :=
  a.row = b.row ∧ a.inRow = b.inRow ∧ (a.col ≠ b.col ∨ a.inCol ≠ b.inCol)
def FineCol (a b : Slot) : Prop :=
  a.col = b.col ∧ a.inCol = b.inCol ∧ (a.row ≠ b.row ∨ a.inRow ≠ b.inRow)

theorem row_origin {a b : Slot} (h : FineRow a b) : OldRow a b ∨ SameParent a b := by
  by_cases e : a.col = b.col
  · exact Or.inr ⟨h.1, e⟩
  · exact Or.inl ⟨h.1, e⟩

theorem col_origin {a b : Slot} (h : FineCol a b) : OldCol a b ∨ SameParent a b := by
  by_cases e : a.row = b.row
  · exact Or.inr ⟨e, h.1⟩
  · exact Or.inl ⟨h.1, e⟩

theorem no_new_wrong_pair {a b : Slot} {E : Prop}
    (hlocal : SameParent a b → (FineRow a b → ¬ E) ∧ (FineCol a b → E))
    (hwrong : (FineRow a b ∧ E) ∨ (FineCol a b ∧ ¬ E)) :
    (OldRow a b ∧ E) ∨ (OldCol a b ∧ ¬ E) := by
  rcases hwrong with ⟨hr, he⟩ | ⟨hc, hn⟩
  · rcases row_origin hr with ho | hs
    · exact Or.inl ⟨ho, he⟩
    · exact False.elim ((hlocal hs).1 hr he)
  · rcases col_origin hc with ho | hs
    · exact Or.inr ⟨ho, hn⟩
    · exact False.elim (hn ((hlocal hs).2 hc))

def binarySlot (i j k : Nat) (complete : Bool) : Slot :=
  ⟨i, j, if complete then k else 0, if complete then 0 else k⟩

theorem children_empty {i j a b : Nat} (h : a ≠ b) :
    FineRow (binarySlot i j a false) (binarySlot i j b false) ∧
    ¬ FineCol (binarySlot i j a false) (binarySlot i j b false) := by
  simp [binarySlot, FineRow, FineCol, h]

theorem children_complete {i j a b : Nat} (h : a ≠ b) :
    FineCol (binarySlot i j a true) (binarySlot i j b true) ∧
    ¬ FineRow (binarySlot i j a true) (binarySlot i j b true) := by
  simp [binarySlot, FineRow, FineCol, h]

theorem stable_split_product (a b u v : Nat) :
    a * u + b * v ≤ (a+b) * max u v := by
  rw [Nat.add_mul]
  exact Nat.add_le_add (Nat.mul_le_mul_left a (Nat.le_max_left u v))
    (Nat.mul_le_mul_left b (Nat.le_max_right u v))

theorem clique_split_product (a b u v : Nat) :
    a * u + b * v ≤ max a b * (u+v) := by
  rw [Nat.mul_add]
  exact Nat.add_le_add (Nat.mul_le_mul_right u (Nat.le_max_left a b))
    (Nat.mul_le_mul_right v (Nat.le_max_right a b))

#print axioms no_new_wrong_pair
#print axioms children_empty
#print axioms children_complete
#print axioms stable_split_product
#print axioms clique_split_product

end EHFinalRank
