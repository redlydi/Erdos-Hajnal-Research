/-
Unconditional arithmetic lemmas for original-optimizer descent.

The original score itself is **not** formalized here. These theorems check
only the finite comparison, rounding, averaging, and well-founded descent
steps that a genuine original-score argument would invoke. They do **not**
prove a global score increase, Strict Overlap, or Erdős–Hajnal.
-/

namespace GrokEH.OriginalOptimizerDescent

/-- A natural-number potential that strictly decreases at every step of a
finite run drops by at least the number of steps. -/
theorem descent_drop (Φ : Nat → Nat) (N : Nat)
    (h : ∀ i, i < N → Φ (i + 1) < Φ i) :
    Φ N + N ≤ Φ 0 := by
  induction N with
  | zero => simp
  | succ N ih =>
    have hN : ∀ i, i < N → Φ (i + 1) < Φ i := fun i hi =>
      h i (Nat.lt_succ_of_lt hi)
    have ih' := ih hN
    have hstep : Φ (N + 1) < Φ N := h N (Nat.lt_succ_self N)
    omega

/-- No infinite strictly descending run of a `Nat` potential exists:
after `Φ 0 + 1` steps the potential would be negative. -/
theorem no_long_strict_descent (Φ : Nat → Nat)
    (h : ∀ i, i < Φ 0 + 1 → Φ (i + 1) < Φ i) : False := by
  have := descent_drop Φ (Φ 0 + 1) h
  omega

/-- Half-threshold rounding: if two endpoint weights sum to at least `den`,
at least one endpoint is heavy. -/
theorem threshold_covers_edge {den x y : Nat} (h : den ≤ x + y) :
    den ≤ 2 * x ∨ den ≤ 2 * y := by
  omega

/-- Product budget for two pairs of capped factors. -/
theorem product_budget (u v w z r s : Nat)
    (h₁ : u ≤ r) (h₂ : v ≤ r) (h₃ : w ≤ s) (h₄ : z ≤ s) :
    u * w + v * z ≤ (r + r) * s := by
  rw [Nat.add_mul]
  exact Nat.add_le_add (Nat.mul_le_mul h₁ h₃) (Nat.mul_le_mul h₂ h₄)

def sumList : List Nat → Nat
  | [] => 0
  | x :: xs => x + sumList xs

def sumWeights {n : Nat} (w : Fin n → Nat) : Nat :=
  sumList ((List.finRange n).map w)

theorem sumWeights_le_of_lt {n : Nat} (w : Fin n → Nat) (b : Nat)
    (h : ∀ i, w i ≤ b) : sumWeights w ≤ n * b := by
  have hlist : ∀ xs : List (Fin n),
      (∀ i ∈ xs, w i ≤ b) → sumList (xs.map w) ≤ xs.length * b := by
    intro xs
    induction xs with
    | nil => intro; simp [sumList]
    | cons x xs ih =>
      intro hall
      have hx : w x ≤ b := hall x (by simp)
      have ih' := ih (fun i hi => hall i (by simp [hi]))
      simp [sumList, Nat.succ_mul]
      omega
  simpa [sumWeights, List.length_finRange] using
    hlist (List.finRange n) (fun i _ => h i)

/-- Integer averaging: if `n` natural weights sum to at least `n * t` and
`n > 0`, some weight is at least `t`. -/
theorem exists_ge_average (n t : Nat) (w : Fin n → Nat) (hn : 0 < n)
    (hsum : n * t ≤ sumWeights w) :
    ∃ i, t ≤ w i := by
  apply Classical.byContradiction
  intro hnone
  have hlt : ∀ i, w i < t := by
    intro i
    exact Nat.lt_of_not_ge (fun hi => hnone ⟨i, hi⟩)
  have hbound : sumWeights w ≤ n * (t - 1) :=
    sumWeights_le_of_lt w (t - 1) (fun i => by
      have := hlt i
      omega)
  have hmul : n * t ≤ n * (t - 1) := Nat.le_trans hsum hbound
  have ht : 0 < t := by
    cases t with
    | zero =>
      have i0 : Fin n := ⟨0, hn⟩
      exact (Nat.not_lt_zero _ (hlt i0)).elim
    | succ _ => exact Nat.succ_pos _
  have : t ≤ t - 1 := Nat.le_of_mul_le_mul_left hmul hn
  omega

/-- Rank-price rearrangement used by trace covariance: contacts are paid by
the leftover price gap. -/
theorem rank_price_rearrangement
    (total contacts base m d x c : Int)
    (htotal : total ≤ x * (m - d))
    (hbase : base ≥ (m - d) * (x - c))
    (hcost : contacts + base ≤ total) :
    contacts ≤ c * (m - d) := by
  calc
    contacts ≤ x * (m - d) - (m - d) * (x - c) := by omega
    _ = c * (m - d) := by
      rw [Int.mul_comm x (m - d), Int.mul_sub, Int.mul_comm (m - d) c]
      omega

#print axioms descent_drop
#print axioms no_long_strict_descent
#print axioms threshold_covers_edge
#print axioms product_budget
#print axioms exists_ge_average
#print axioms rank_price_rearrangement

end GrokEH.OriginalOptimizerDescent
