import Std

namespace EHTraceComposition

/-- Arithmetic paid by the complement partition: deleted internal nonedges
    and the gap above the optimal within-parts edge count bound the crossing edges. -/
theorem crossing_le_two_deficits (inside cross missing minimum deficit : Nat)
    (hmin : minimum ≤ inside + missing)
    (htotal : inside + cross = minimum + deficit)
    (hmiss : missing ≤ deficit) : cross ≤ 2 * deficit := by
  omega

/-- Numerator check for the degree-tail exponent used in the codegree argument. -/
theorem degree_tail_slack (r L : Nat) (hr : 1 ≤ r) (hL : 100 * r ≤ L) :
    200 * L < 210 * (L - 1) := by
  omega

/-- Numerator check for the endpoint of the cross-trace exponent with all roots shared. -/
theorem common_roots_loss (r L : Nat) (hL : 100 * r ≤ L) :
    40 * L + 100 * r ≤ 42 * L := by
  omega

/-- If k privately attached anchor bundles exist, the homogeneous-set
    witnesses paid inside a single bank yield this basic stable-rank debit. -/
theorem private_bank_rank (R k b outsiders : Nat)
    (hk : k = outsiders + 1) (h : outsiders + b ≤ R) :
    k + b ≤ R + 1 := by
  omega

end EHTraceComposition

#print axioms EHTraceComposition.crossing_le_two_deficits
#print axioms EHTraceComposition.degree_tail_slack
#print axioms EHTraceComposition.common_roots_loss
#print axioms EHTraceComposition.private_bank_rank
