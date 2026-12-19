import Lean

namespace EH.MatchingHolonomy

/-- A nontrivial d-cycle of the permutation becomes a 3d-cycle of labels. -/
theorem nontrivial_cycle_bonus (d : Nat) (hd : 2 ≤ d) :
    4 * d ≤ 3 * ((3 * d) / 2) := by
  omega

/-- The arithmetic reduction: a stable set with a moved-label bonus,
minus an explicitly paid deletion budget, forces a moved-label cap. -/
theorem movement_cap (L moved bonus budget slack stable : Nat)
    (gain : moved ≤ 3 * bonus)
    (kept : L + bonus ≤ stable + budget)
    (cap : stable ≤ L + slack) :
    moved ≤ 3 * (slack + budget) := by
  omega

/-- An edge-cap and a matching-size certificate control surplus edges. -/
theorem surplus_cap (edges matched L err defic : Nat)
    (h₁ : edges ≤ L + err) (h₂ : L ≤ matched + defic) :
    edges - matched ≤ err + defic := by
  omega

/-- With padded bijections, the fourth defect pays for a fake projection. -/
theorem aligned_pair_cap (moved fake err defic slack : Nat)
    (h₁ : moved ≤ 3 * (slack + 3 * (err + defic)))
    (h₂ : fake ≤ 3 * defic) :
    moved + fake ≤ 3 * slack + 9 * err + 12 * defic := by
  omega

#print axioms nontrivial_cycle_bonus
#print axioms movement_cap
#print axioms surplus_cap
#print axioms aligned_pair_cap

end EH.MatchingHolonomy
