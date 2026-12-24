/-
Finite Boolean sets on `Fin n`. This module uses only Lean core.
Counting is ordinary list recursion, so the later files do not need Mathlib.
-/

namespace GrokEH.FiniteSets

def count {α : Type} (p : α → Bool) : List α → Nat
  | [] => 0
  | x :: xs => if p x then (count p xs).succ else count p xs

def card {n : Nat} (s : Fin n → Bool) : Nat :=
  count s (List.finRange n)

def inter {n : Nat} (s t : Fin n → Bool) : Fin n → Bool :=
  fun i => s i && t i

def union {n : Nat} (s t : Fin n → Bool) : Fin n → Bool :=
  fun i => s i || t i

def diff {n : Nat} (s t : Fin n → Bool) : Fin n → Bool :=
  fun i => s i && !t i

def compl {n : Nat} (s : Fin n → Bool) : Fin n → Bool :=
  fun i => !s i

def Subset {n : Nat} (s t : Fin n → Bool) : Prop :=
  ∀ i, s i = true → t i = true

theorem count_nil {α : Type} (p : α → Bool) : count p [] = 0 := rfl

theorem count_cons {α : Type} (p : α → Bool) (x : α) (xs : List α) :
    count p (x :: xs) = if p x then (count p xs).succ else count p xs :=
  rfl

theorem count_cons_bit {α : Type} (p : α → Bool) (x : α) (xs : List α) :
    count p (x :: xs) = (if p x then 1 else 0) + count p xs := by
  rw [count_cons]
  cases hp : p x
  · simp
  · simp [Nat.succ_eq_add_one, Nat.add_comm]

theorem count_le_length {α : Type} (p : α → Bool) :
    ∀ xs : List α, count p xs ≤ xs.length
  | [] => Nat.le_refl _
  | x :: xs => by
    rw [count_cons]
    cases hp : p x
    · simp
      exact Nat.le_succ_of_le (count_le_length p xs)
    · simp
      exact count_le_length p xs

theorem card_le {n : Nat} (s : Fin n → Bool) : card s ≤ n := by
  simpa [card, List.length_finRange] using count_le_length s (List.finRange n)

theorem count_pos_iff {α : Type} (p : α → Bool) :
    ∀ xs : List α, 0 < count p xs ↔ ∃ x ∈ xs, p x = true
  | [] => by simp [count_nil]
  | x :: xs => by
    rw [count_cons]
    cases hp : p x
    · simp [hp, count_pos_iff p xs]
    · simp [hp]

theorem card_pos_iff {n : Nat} (s : Fin n → Bool) :
    0 < card s ↔ ∃ i, s i = true := by
  constructor
  · intro h
    obtain ⟨i, _, hi⟩ := (count_pos_iff s (List.finRange n)).1 h
    exact ⟨i, hi⟩
  · intro ⟨i, hi⟩
    exact (count_pos_iff s (List.finRange n)).2 ⟨i, List.mem_finRange i, hi⟩

theorem bit_union_add_inter (a b : Bool) :
    (if a || b then 1 else 0) + (if a && b then 1 else 0) =
      (if a then 1 else 0) + (if b then 1 else 0) := by
  cases a <;> cases b <;> decide

theorem count_union_add_inter {n : Nat} (s t : Fin n → Bool) :
    ∀ xs : List (Fin n),
      count (union s t) xs + count (inter s t) xs =
        count s xs + count t xs
  | [] => rfl
  | x :: xs => by
    have ih := count_union_add_inter s t xs
    have hb := bit_union_add_inter (s x) (t x)
    rw [count_cons_bit, count_cons_bit, count_cons_bit, count_cons_bit]
    simp [union, inter] at hb ⊢
    omega

theorem card_union_add_card_inter {n : Nat} (s t : Fin n → Bool) :
    card (union s t) + card (inter s t) = card s + card t :=
  count_union_add_inter s t (List.finRange n)

theorem majority_intersect {n : Nat} (s t : Fin n → Bool)
    (h : n < card s + card t) : 0 < card (inter s t) := by
  have hunion := card_union_add_card_inter s t
  have hle := card_le (union s t)
  omega

theorem two_large_halves_intersect {n : Nat} (s t : Fin n → Bool)
    (hs : n < 2 * card s) (ht : n < 2 * card t) :
    0 < card (inter s t) := by
  apply majority_intersect
  omega

theorem count_mono {α : Type} {p q : α → Bool}
    (h : ∀ x, p x = true → q x = true) :
    ∀ xs : List α, count p xs ≤ count q xs
  | [] => Nat.le_refl _
  | x :: xs => by
    have ih := count_mono h xs
    rw [count_cons, count_cons]
    cases hp : p x
    · simp
      cases hq : q x
      · simp
        exact ih
      · simp
        exact Nat.le_succ_of_le ih
    · have hq : q x = true := h x hp
      simp [hq]
      exact ih

theorem subset_card {n : Nat} {s t : Fin n → Bool} (h : Subset s t) :
    card s ≤ card t :=
  count_mono h (List.finRange n)

theorem count_inter_le_left {n : Nat} (s t : Fin n → Bool) (xs : List (Fin n)) :
    count (inter s t) xs ≤ count s xs :=
  count_mono (fun i hi => by
    simp [inter] at hi
    exact hi.1) xs

theorem card_inter_le_left {n : Nat} (s t : Fin n → Bool) :
    card (inter s t) ≤ card s :=
  count_inter_le_left s t (List.finRange n)

theorem card_inter_le_right {n : Nat} (s t : Fin n → Bool) :
    card (inter s t) ≤ card t := by
  have hcomm : inter s t = inter t s := by
    funext i
    simp [inter, Bool.and_comm]
  simpa [hcomm] using card_inter_le_left t s

theorem count_diff_add_inter {n : Nat} (s t : Fin n → Bool) :
    ∀ xs : List (Fin n),
      count (diff s t) xs + count (inter s t) xs = count s xs
  | [] => rfl
  | x :: xs => by
    have ih := count_diff_add_inter s t xs
    rw [count_cons_bit, count_cons_bit, count_cons_bit]
    cases hs : s x <;> cases ht : t x <;> simp [diff, inter, hs, ht] <;> omega

theorem card_diff_add_card_inter {n : Nat} (s t : Fin n → Bool) :
    card (diff s t) + card (inter s t) = card s :=
  count_diff_add_inter s t (List.finRange n)

theorem count_union_le_of_subset {n : Nat} {A B U : Fin n → Bool}
    (hA : Subset A U) (hB : Subset B U) :
    ∀ xs : List (Fin n), count (union A B) xs ≤ count U xs
  | [] => Nat.le_refl _
  | x :: xs => by
    have ih := count_union_le_of_subset hA hB xs
    rw [count_cons, count_cons]
    cases hu : U x
    · have hAx : A x = false := by
        cases hA' : A x
        · rfl
        · have := hA x hA'
          simp [hu] at this
      have hBx : B x = false := by
        cases hB' : B x
        · rfl
        · have := hB x hB'
          simp [hu] at this
      simp [union, hAx, hBx]
      exact ih
    · simp
      cases hUn : union A B x
      · simp
        exact Nat.le_succ_of_le ih
      · simp
        exact ih

theorem card_union_le_core {n : Nat} {A B U : Fin n → Bool}
    (hA : Subset A U) (hB : Subset B U) :
    card (union A B) ≤ card U :=
  count_union_le_of_subset hA hB (List.finRange n)

#print axioms card_union_add_card_inter
#print axioms majority_intersect
#print axioms two_large_halves_intersect
#print axioms subset_card
#print axioms card_diff_add_card_inter

end GrokEH.FiniteSets
