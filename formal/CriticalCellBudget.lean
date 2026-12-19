import Std

/-!
# Exact arithmetic of the critical anticomplete-cell reduction

A graph application supplies the local critical lower bounds and
`sum α_i ≤ α` from the union of stable sets in anticomplete cells.
The threshold can be any natural-valued function, including rounded powers.
-/

namespace ErdosHajnal.Critical

structure CellStats where
  size : Nat
  alpha : Nat
  omega : Nat

/-- Turn local lower bounds on the cell products into one bound charged to
the sum of local independence numbers and the global clique number. -/
theorem sum_cell_thresholds_le_alpha_sum_mul_omega
    (threshold : Nat → Nat) (w : Nat) (cells : List CellStats)
    (local_threshold : ∀ b ∈ cells, threshold b.size ≤ b.alpha * b.omega)
    (clique_bound : ∀ b ∈ cells, b.omega ≤ w) :
    (cells.map (fun b => threshold b.size)).sum ≤ (cells.map CellStats.alpha).sum * w := by
  induction cells with
  | nil => simp
  | cons b cells ih =>
    have head : threshold b.size ≤ b.alpha * w :=
      Nat.le_trans (local_threshold b (by simp)) (Nat.mul_le_mul_left b.alpha (clique_bound b (by simp)))
    have tail := ih (fun c hc => local_threshold c (by simp [hc]))
      (fun c hc => clique_bound c (by simp [hc]))
    simp only [List.map_cons, List.sum_cons, Nat.add_mul]
    exact Nat.add_le_add head tail

/-- Criticality forces a strict power-sum budget for any family of mutually
anticomplete proper cells, given their graph-theoretic alpha-sum bound.
No monotonicity of the threshold is needed for this exact form. -/
theorem critical_anticomplete_cells_threshold_budget
    (threshold : Nat → Nat) (n a w : Nat) (cells : List CellStats)
    (old : a * w < threshold n)
    (local_threshold : ∀ b ∈ cells, threshold b.size ≤ b.alpha * b.omega)
    (clique_bound : ∀ b ∈ cells, b.omega ≤ w)
    (alpha_sum_bound : (cells.map CellStats.alpha).sum ≤ a) :
    (cells.map (fun b => threshold b.size)).sum < threshold n := by
  exact Nat.lt_of_le_of_lt (Nat.le_trans (sum_cell_thresholds_le_alpha_sum_mul_omega threshold w cells
    local_threshold clique_bound) (Nat.mul_le_mul_right w alpha_sum_bound)) old

#print axioms sum_cell_thresholds_le_alpha_sum_mul_omega
#print axioms critical_anticomplete_cells_threshold_budget

end ErdosHajnal.Critical
