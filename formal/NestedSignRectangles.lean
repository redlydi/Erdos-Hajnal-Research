import C6HouseOppositeSigns

/-!
# Simultaneous pure rectangles from finite nested sign banks

Nesting is an explicit hypothesis on each bank. It is not inferred merely
from many edges, wide private traces, or one-sided degree floors.
-/

namespace ErdosHajnal.PrismFinitePattern

variable {U W : Type} (R : U → W → Prop)

/-- The row of `a` on `B` is contained in the row of `c` on `B`. -/
def RowContained (B : List W) (a c : U) : Prop :=
  ∀ b ∈ B, R a b → R c b

/-- All rows on this bank form a chain under inclusion. -/
def NestedRows (A : List U) (B : List W) : Prop :=
  ∀ a ∈ A, ∀ c ∈ A, RowContained R B a c ∨ RowContained R B c a

def PureCross (A : List U) (B : List W) : Prop :=
  (∀ a ∈ A, ∀ b ∈ B, R a b) ∨ (∀ a ∈ A, ∀ b ∈ B, ¬ R a b)

private theorem pure_mono {A A' : List U} {B : List W} (h : A'.Sublist A)
    (pure : PureCross R A B) : PureCross R A' B :=
  pure.elim (fun h₁ => Or.inl fun a ha => h₁ a (h.subset ha))
    (fun h₀ => Or.inr fun a ha => h₀ a (h.subset ha))

private theorem filter_lengths {α : Type} (p : α → Bool) (L : List α) :
    (L.filter p).length + (L.filter (fun x => !p x)).length = L.length := by
  induction L with
  | nil => simp
  | cons x L ih => cases h : p x <;> simp [h] <;> omega

private theorem chain_minimum {α : Type} (le : α → α → Prop)
    (refl : ∀ a, le a a) (trans : ∀ a b c, le a b → le b c → le a c)
    (s : List α) (nonempty : s ≠ [])
    (total : ∀ a ∈ s, ∀ b ∈ s, le a b ∨ le b a) :
    ∃ a ∈ s, ∀ b ∈ s, le a b := by
  induction s with
  | nil => exact False.elim (nonempty rfl)
  | cons x xs ih =>
    by_cases empty : xs = []
    · subst xs
      refine ⟨x, by simp, ?_⟩
      intro y hy
      have e : y = x := by simpa using hy
      rw [e]
      exact refl x
    · obtain ⟨m, hm, hmin⟩ := ih empty
        (fun a ha b hb => total a (by simp [ha]) b (by simp [hb]))
      have hx : x ∈ x :: xs := by simp
      have hm' : m ∈ x :: xs := by simp [hm]
      rcases total x hx m hm' with hxm | hmx
      · refine ⟨x, hx, ?_⟩
        intro b hb
        rcases List.mem_cons.mp hb with rfl | hb
        · exact refl _
        · exact trans x m b hxm (hmin b hb)
      · refine ⟨m, hm', ?_⟩
        intro b hb
        rcases List.mem_cons.mp hb with rfl | hb
        · exact hmx
        · exact hmin b hb

/-- Single-bank chain rectangle: both retained lists have at least half the
entries of the corresponding original list (integer rounding up). -/
theorem nestedRows_pure_half_rectangle (A : List U) (B : List W) (nested : NestedRows R A B) :
    ∃ S : List U, ∃ T : List W, S.Sublist A ∧ T.Sublist B ∧
      A.length ≤ 2 * S.length ∧ B.length ≤ 2 * T.length ∧ PureCross R S T := by
  classical
  by_cases empty : A = []
  · subst A
    exact ⟨[], B, List.Sublist.refl _, List.Sublist.refl _, by simp, by omega, Or.inl (by simp)⟩
  let row (a : U) := B.filter (fun b => decide (R a b))
  have inRow {a b} : b ∈ row a ↔ b ∈ B ∧ R a b := by simp [row]
  let dense (a : U) : Bool := decide (B.length ≤ 2 * (row a).length)
  let D := A.filter dense
  let L := A.filter (fun a => !dense a)
  have size_partition : D.length + L.length = A.length := filter_lengths dense A
  have subD : D.Sublist A := List.filter_sublist
  have subL : L.Sublist A := List.filter_sublist
  have aPos : 0 < A.length := by
    cases A with
    | nil => exact False.elim (empty rfl)
    | cons => simp
  have rowRefl : ∀ a, RowContained R B a a := fun _ _ _ e => e
  have rowTrans : ∀ a c d, RowContained R B a c → RowContained R B c d → RowContained R B a d :=
    fun _ _ _ h₁ h₂ b hb e => h₂ b hb (h₁ b hb e)
  by_cases major : A.length ≤ 2 * D.length
  · have notEmpty : D ≠ [] := by
      intro e
      have z : D.length = 0 := by simp [e]
      omega
    obtain ⟨m, hm, hmin⟩ := chain_minimum (RowContained R B) rowRefl rowTrans D notEmpty
      (fun a ha c hc => nested a (subD.subset ha) c (subD.subset hc))
    have large : B.length ≤ 2 * (row m).length :=
      of_decide_eq_true (List.mem_filter.mp hm).2
    exact ⟨D, row m, subD, List.filter_sublist, major, large,
      Or.inl (fun a ha b hb => hmin a ha b (inRow.mp hb).1 (inRow.mp hb).2)⟩
  · have lMajor : A.length ≤ 2 * L.length := by omega
    have notEmpty : L ≠ [] := by
      intro e
      have z : L.length = 0 := by simp [e]
      omega
    obtain ⟨m, hm, hmax⟩ := chain_minimum (fun a c => RowContained R B c a)
      rowRefl (fun a c d h₁ h₂ => rowTrans d c a h₂ h₁) L notEmpty
      (fun a ha c hc => (nested a (subL.subset ha) c (subL.subset hc)).symm)
    let T := B.filter (fun b => !decide (R m b))
    have inT {b} : b ∈ T ↔ b ∈ B ∧ ¬ R m b := by simp [T]
    have small : ¬ B.length ≤ 2 * (row m).length := by
      intro h
      have e : dense m = true := decide_eq_true h
      have nh := (List.mem_filter.mp hm).2
      simp [e] at nh
    have tPartition : (row m).length + T.length = B.length :=
      filter_lengths (fun b => decide (R m b)) B
    refine ⟨L, T, subL, List.filter_sublist, lMajor, by omega, Or.inr ?_⟩
    intro a ha b hb e
    exact (inT.mp hb).2 (hmax a ha b (inT.mp hb).1 e)

/-- One common row sublist is simultaneously pure to a retained half of every
bank, with possibly different polarity for different banks. For k banks the
common row sublist retains at least a 2^(-k) fraction. -/
theorem simultaneous_nested_pure_rectangles (A : List U) (banks : List (List W))
    (nested : ∀ B ∈ banks, NestedRows R A B) :
    ∃ S : List U, S.Sublist A ∧ A.length ≤ 2 ^ banks.length * S.length ∧
      ∀ B ∈ banks, ∃ T : List W, T.Sublist B ∧ B.length ≤ 2 * T.length ∧ PureCross R S T := by
  induction banks generalizing A with
  | nil => exact ⟨A, List.Sublist.refl _, by simp, by simp⟩
  | cons B banks ih =>
    obtain ⟨A', T, hA', hT, halfA, halfB, pure⟩ :=
      nestedRows_pure_half_rectangle R A B (nested B (by simp))
    have nestTail : ∀ C ∈ banks, NestedRows R A' C := by
      intro C hc a ha b hb
      exact nested C (by simp [hc]) a (hA'.subset ha) b (hA'.subset hb)
    obtain ⟨S, hS, keep, tail⟩ := ih A' nestTail
    have size : A.length ≤ 2 ^ (B :: banks).length * S.length := by
      calc
        A.length ≤ 2 * A'.length := halfA
        _ ≤ 2 * (2 ^ banks.length * S.length) := Nat.mul_le_mul_left 2 keep
        _ = 2 ^ (B :: banks).length * S.length := by
          simp [List.length_cons, Nat.pow_succ, Nat.mul_assoc, Nat.mul_comm, Nat.mul_left_comm]
    refine ⟨S, hS.trans hA', size, ?_⟩
    intro C hc
    rcases List.mem_cons.mp hc with rfl | hc
    · exact ⟨T, hT, halfB, pure_mono R hS pure⟩
    · exact tail C hc

#print axioms nestedRows_pure_half_rectangle
#print axioms simultaneous_nested_pure_rectangles

end ErdosHajnal.PrismFinitePattern
