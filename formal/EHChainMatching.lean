import Std

namespace EHChainMatching

/-- Two full off-row/off-column classes exhaust at most four labels;
    the two original rows/columns cover all but two labels each. -/
theorem opposite_cells_small (n a b uncovered : Nat)
    (hcover : n ≤ a + b + uncovered)
    (ha : a ≤ 2) (hb : b ≤ 2) (hu : uncovered ≤ 4) : n ≤ 8 := by
  omega

/-- Arithmetic step in selecting an edge of a matching after excluding
    endpoints in two different banks. -/
theorem edge_survives (m a b : Nat) (h : a + b < m) :
    0 < m - (a + b) := by
  omega

/-- A uniformly capped cross degree and a budget of h earlier labels
    guarantee a surviving edge in a sufficiently long matching. -/
theorem greedy_threshold (m a b h D : Nat)
    (ha : a ≤ h * (D + 1)) (hb : b ≤ h * (D + 1))
    (hm : 2 * (h * (D + 1)) < m) : 0 < m - (a + b) := by
  omega

end EHChainMatching

#print axioms EHChainMatching.opposite_cells_small
#print axioms EHChainMatching.edge_survives
#print axioms EHChainMatching.greedy_threshold
