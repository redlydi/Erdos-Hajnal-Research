/-
Unconditional finite lemmas for Narrow-Role Width.

Width here is ordinary cardinality of a Boolean set of labels. These theorems
do **not** prove the open broad-source hypothesis for arbitrary prescribed
narrow roles, and they do **not** prove Erdős–Hajnal.
-/
import GrokEH.FiniteSets

namespace GrokEH.NarrowRoleWidth
open GrokEH.FiniteSets

/-- Deleting at most `d` labels from a bank leaves width at least `card - d`. -/
theorem width_after_deletion {n : Nat} (bank deleted : Fin n → Bool) (d : Nat)
    (hd : card deleted ≤ d) :
    card bank - d ≤ card (diff bank deleted) := by
  have hsplit := card_diff_add_card_inter bank deleted
  have hinter := card_inter_le_right bank deleted
  omega

/-- A width budget charged once cannot be spent twice. -/
theorem cannot_spend_width_twice (rX rY rank own common : Nat)
    (h : rX + rY + common ≤ rank) (hTooLarge : rank < rX + rY + own) :
    common < own := by
  omega

/-- Opposite cells of a double cut, each of local cap one, have width at most two. -/
theorem opposite_cell_width (n e f : Nat) (parts : n = e + f)
    (edgeCap : e ≤ 1) (nonedgeCap : f ≤ 1) : n ≤ 2 := by
  omega

/-- Four cells of local width at most two have total width at most eight. -/
theorem four_cells_width (n a b c d : Nat) (parts : n = a + b + c + d)
    (ha : a ≤ 2) (hb : b ≤ 2) (hc : c ≤ 2) (hd : d ≤ 2) : n ≤ 8 := by
  omega

/-- After a common deletion budget, remaining width is positive once the bank
exceeds the budget. -/
theorem surviving_width_pos {n : Nat} (bank deleted : Fin n → Bool)
    (h : card deleted < card bank) :
    0 < card (diff bank deleted) := by
  have hsplit := card_diff_add_card_inter bank deleted
  have hinter := card_inter_le_right bank deleted
  omega

/-- Skipping a forbidden value is injective on the remaining naturals. -/
theorem skip_val_eq (img y z : Nat) (hy : y ≠ img) (hz : z ≠ img)
    (hg : (if y < img then y else y - 1) = (if z < img then z else z - 1)) :
    y = z := by
  by_cases hyi : y < img <;> by_cases hzi : z < img
  · simp [hyi, hzi] at hg; exact hg
  · simp [hyi, hzi] at hg; omega
  · simp [hyi, hzi] at hg; omega
  · simp [hyi, hzi] at hg
    have hy0 : 1 ≤ y := Nat.succ_le_of_lt (Nat.pos_of_ne_zero fun h0 => by
      have : y < img := h0 ▸ Nat.pos_of_ne_zero (fun himg => hy (h0.trans himg.symm))
      exact hyi this)
    have hz0 : 1 ≤ z := Nat.succ_le_of_lt (Nat.pos_of_ne_zero fun h0 => by
      have : z < img := h0 ▸ Nat.pos_of_ne_zero (fun himg => hz (h0.trans himg.symm))
      exact hzi this)
    omega

/-- Injective maps `Fin n → Fin k` force `n ≤ k`. This is the finite
narrow-role distinguishability bound: distinct roles need distinct traces. -/
theorem inj_fin_le {n k : Nat} (f : Fin n → Fin k)
    (hinj : ∀ i j, f i = f j → i = j) : n ≤ k := by
  induction n generalizing k with
  | zero => exact Nat.zero_le _
  | succ n ih =>
    cases k with
    | zero =>
      exact nomatch f ⟨0, Nat.succ_pos _⟩
    | succ k =>
      let last : Fin (n + 1) := ⟨n, Nat.lt_succ_self n⟩
      let img := f last
      let skipDom : Fin n → Fin (n + 1) := fun i =>
        ⟨i.val, Nat.lt_succ_of_lt i.isLt⟩
      have hnot : ∀ i : Fin n, f (skipDom i) ≠ img := by
        intro i hi
        have heq : skipDom i = last := hinj _ _ hi
        exact Nat.ne_of_lt i.isLt (congrArg Fin.val heq)
      let g : Fin n → Fin k := fun i =>
        let y := f (skipDom i)
        if hlt : y.val < img.val then
          ⟨y.val, Nat.lt_of_lt_of_le hlt (Nat.le_of_lt_succ img.isLt)⟩
        else
          ⟨y.val - 1, by
            have hyk : y.val ≤ k := Nat.le_of_lt_succ y.isLt
            have hne : y.val ≠ img.val := fun eq =>
              hnot i (Fin.eq_of_val_eq eq)
            have himg : img.val < y.val :=
              Nat.lt_of_le_of_ne (Nat.le_of_not_gt hlt) (Ne.symm hne)
            omega⟩
      have ginj : ∀ i j, g i = g j → i = j := by
        intro i j hg
        have hgi : (g i).val =
            (if (f (skipDom i)).val < img.val then (f (skipDom i)).val
             else (f (skipDom i)).val - 1) := by
          simp [g]
          split <;> rfl
        have hgj : (g j).val =
            (if (f (skipDom j)).val < img.val then (f (skipDom j)).val
             else (f (skipDom j)).val - 1) := by
          simp [g]
          split <;> rfl
        have hskip :
            (if (f (skipDom i)).val < img.val then (f (skipDom i)).val
             else (f (skipDom i)).val - 1) =
            (if (f (skipDom j)).val < img.val then (f (skipDom j)).val
             else (f (skipDom j)).val - 1) := by
          rw [← hgi, ← hgj, hg]
        have sameVal : (f (skipDom i)).val = (f (skipDom j)).val :=
          skip_val_eq img.val (f (skipDom i)).val (f (skipDom j)).val
            (fun eq => hnot i (Fin.eq_of_val_eq eq))
            (fun eq => hnot j (Fin.eq_of_val_eq eq))
            hskip
        have same : f (skipDom i) = f (skipDom j) := Fin.eq_of_val_eq sameVal
        have hdom : skipDom i = skipDom j := hinj _ _ same
        have hval : (skipDom i).val = (skipDom j).val :=
          congrArg (fun z : Fin (n + 1) => z.val) hdom
        simp [skipDom] at hval
        exact Fin.eq_of_val_eq hval
      exact Nat.succ_le_succ (ih g ginj)

/-- Distinct roles with distinct traces cannot outnumber the trace set. -/
theorem distinct_roles_le_traces {n k : Nat} (trace : Fin n → Fin k)
    (hsep : ∀ i j, i ≠ j → trace i ≠ trace j) : n ≤ k :=
  inj_fin_le trace (fun i j heq =>
    Classical.byContradiction fun hne => hsep i j hne heq)

#print axioms width_after_deletion
#print axioms cannot_spend_width_twice
#print axioms opposite_cell_width
#print axioms four_cells_width
#print axioms surviving_width_pos
#print axioms inj_fin_le
#print axioms distinct_roles_le_traces

end GrokEH.NarrowRoleWidth
