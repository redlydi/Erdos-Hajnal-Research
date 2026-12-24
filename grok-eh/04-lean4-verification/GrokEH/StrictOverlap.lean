/-
Unconditional finite counting lemmas for Strict Overlap.

These statements are fully encoded: they speak about Boolean subsets of a
finite universe, not about an informal packet model. They do **not** prove
the Strict Overlap implication isolated in the R82/R83 notes, and they do
**not** prove Erdős–Hajnal.
-/
import GrokEH.FiniteSets

namespace GrokEH.StrictOverlap
open GrokEH.FiniteSets

/-- If two banks together use more labels than the universe, they share a label. -/
theorem banks_overlap_of_card_sum {n : Nat} (A B : Fin n → Bool)
    (h : n < card A + card B) : 0 < card (inter A B) :=
  majority_intersect A B h

/-- Quantitative overlap: the intersection is at least the excess over the universe. -/
theorem overlap_card_ge_excess {n : Nat} (A B : Fin n → Bool) :
    card A + card B - n ≤ card (inter A B) := by
  have hunion := card_union_add_card_inter A B
  have hle := card_le (union A B)
  omega

/-- Two strict majority banks share a label. This is the finite core of a
strict-overlap cut; it does not identify a named marker bank. -/
theorem strict_majority_overlap {n : Nat} (A B : Fin n → Bool)
    (hA : n < 2 * card A) (hB : n < 2 * card B) :
    0 < card (inter A B) :=
  two_large_halves_intersect A B hA hB

/-- A deletion set smaller than the overlap leaves a surviving overlap label. -/
theorem surviving_overlap {n : Nat} (A B Z : Fin n → Bool)
    (h : card Z < card (inter A B)) :
    0 < card (diff (inter A B) Z) := by
  have hsplit := card_diff_add_card_inter (inter A B) Z
  have hinter := card_inter_le_right (inter A B) Z
  omega

/-- If a paid deletion set has size at most `d` and the overlap has size `> d`,
some overlap label survives. -/
theorem paid_deletion_leaves_overlap {n : Nat} (A B Z : Fin n → Bool) (d : Nat)
    (hZ : card Z ≤ d) (hover : d < card (inter A B)) :
    0 < card (diff (inter A B) Z) :=
  surviving_overlap A B Z (Nat.lt_of_le_of_lt hZ hover)

/-- Two banks contained in a common core overlap as soon as their sizes exceed the core. -/
theorem common_core_overlap {n : Nat} (A B U : Fin n → Bool)
    (hA : Subset A U) (hB : Subset B U)
    (h : card U < card A + card B) :
    0 < card (inter A B) := by
  have hunion := card_union_add_card_inter A B
  have hle := card_union_le_core hA hB
  have : 0 < card (inter A B) := by omega
  exact this

/-- Wrong-cut budget used by posterior fibres: ranks paid by a matching. -/
theorem wrong_cut_budget (r s rank matching edges : Nat)
    (hRank : r + s ≤ rank + matching) (hCut : matching ≤ edges) :
    r + s - rank ≤ edges := by
  omega

#print axioms banks_overlap_of_card_sum
#print axioms overlap_card_ge_excess
#print axioms strict_majority_overlap
#print axioms surviving_overlap
#print axioms paid_deletion_leaves_overlap
#print axioms common_core_overlap
#print axioms wrong_cut_budget

end GrokEH.StrictOverlap
