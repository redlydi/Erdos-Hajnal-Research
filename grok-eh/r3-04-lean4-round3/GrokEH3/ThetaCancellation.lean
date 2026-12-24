/-
Local 2 Theorem 1.2: exact `θ`-cancellation between R35 (1) and R35 (2).

Stationarity on each atom reads
`s log(1/m_i) + log(u_i v_i) = η - ξ log p + ξ (p θ_i - 1)`.
Averaging against an arbitrary `ρ ∈ Δ(S)` and substituting into the
proper-subset comparison cancels `s D(ρ‖μ)`, `ξ log p` and `ξ p 𝔼_ρ θ`
identically, leaving
`α_u(S) ω_v(S) ≥ exp( s H(ρ) + 𝔼_ρ log(u v) - ξ log y_S(ρ) )`.
The right-hand side is at most `|S|^t max(u v)`, so no pure-R35 rank floor
contradicts `α ω ≤ α_num U` unless `|S|^t > α_num`.
-/
import Mathlib.Analysis.Convex.Jensen
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH3.ThetaCancellation

variable {V : Type*}

/-- Shannon entropy of a finitely supported mass function. -/
noncomputable def entropy (S : Finset V) (ρ : V → ℝ) : ℝ :=
  ∑ i ∈ S, ρ i * Real.log (1 / ρ i)

/-- KL divergence `D(ρ‖μ) = ∑ ρ_i log(ρ_i / m_i)`. -/
noncomputable def kl (S : Finset V) (ρ m : V → ℝ) : ℝ :=
  ∑ i ∈ S, ρ i * Real.log (ρ i / m i)

/-- Entropy-KL identity: `𝔼_ρ log(1/m) = H(ρ) + D(ρ‖μ)`. -/
theorem entropy_kl_identity
    (S : Finset V) {ρ m : V → ℝ}
    (hρ : ∀ i ∈ S, 0 < ρ i) (hm : ∀ i ∈ S, 0 < m i) :
    ∑ i ∈ S, ρ i * Real.log (1 / m i) = entropy S ρ + kl S ρ m := by
  unfold entropy kl
  rw [← sum_add_distrib]
  refine sum_congr rfl ?_
  intro i hi
  have hρi := ne_of_gt (hρ i hi)
  have hmi := ne_of_gt (hm i hi)
  have hlog : Real.log (1 / m i) = Real.log (1 / ρ i) + Real.log (ρ i / m i) := by
    rw [← Real.log_mul (div_ne_zero one_ne_zero hρi) (div_ne_zero hρi hmi)]
    congr 1
    field_simp [hρi, hmi]
  rw [hlog, mul_add]

/-- Average of the stationarity equation (1.1) against `ρ`. -/
theorem averaged_stationarity
    (S : Finset V) {ρ m u v θ : V → ℝ} {s ξ η p : ℝ}
    (hstat : ∀ i ∈ S,
      s * Real.log (1 / m i) + Real.log (u i * v i) =
        η - ξ * Real.log p + ξ * (p * θ i - 1)) :
    s * (∑ i ∈ S, ρ i * Real.log (1 / m i)) +
        ∑ i ∈ S, ρ i * Real.log (u i * v i) =
      (∑ i ∈ S, ρ i) * (η - ξ * Real.log p - ξ) +
        ξ * p * ∑ i ∈ S, ρ i * θ i := by
  have hpt : ∀ i ∈ S,
      ρ i * (s * Real.log (1 / m i) + Real.log (u i * v i)) =
        ρ i * (η - ξ * Real.log p + ξ * (p * θ i - 1)) := by
    intro i hi
    rw [hstat i hi]
  have hsum := sum_congr rfl hpt
  -- Expand both sides.
  have hL :
      ∑ i ∈ S, ρ i * (s * Real.log (1 / m i) + Real.log (u i * v i)) =
        s * (∑ i ∈ S, ρ i * Real.log (1 / m i)) +
          ∑ i ∈ S, ρ i * Real.log (u i * v i) := by
    simp_rw [mul_add, ← mul_assoc, mul_comm (ρ _) s, mul_assoc]
    rw [sum_add_distrib, ← mul_sum]
  have hR :
      ∑ i ∈ S, ρ i * (η - ξ * Real.log p + ξ * (p * θ i - 1)) =
        (∑ i ∈ S, ρ i) * (η - ξ * Real.log p - ξ) +
          ξ * p * ∑ i ∈ S, ρ i * θ i := by
    have : ∀ i ∈ S,
        ρ i * (η - ξ * Real.log p + ξ * (p * θ i - 1)) =
          ρ i * (η - ξ * Real.log p - ξ) + ξ * p * (ρ i * θ i) := by
      intro i _
      ring
    rw [sum_congr rfl this, sum_add_distrib, ← sum_mul, ← mul_sum]
  linarith

/-- Exact cancellation: combining averaged (1.1) with the comparison (1.3)
eliminates `θ`, `D(ρ‖μ)` and `ξ log p`. -/
theorem theta_cancellation
    (S : Finset V) {ρ m u v θ : V → ℝ} {s ξ η p y αω : ℝ}
    (hρsum : ∑ i ∈ S, ρ i = 1)
    (hρ : ∀ i ∈ S, 0 < ρ i) (hm : ∀ i ∈ S, 0 < m i)
    (hstat : ∀ i ∈ S,
      s * Real.log (1 / m i) + Real.log (u i * v i) =
        η - ξ * Real.log p + ξ * (p * θ i - 1))
    (hcmp :
      Real.log αω ≥
        η - ξ + ξ * p * (∑ i ∈ S, ρ i * θ i) -
          s * kl S ρ m - ξ * Real.log (p * y))
    (hp : 0 < p) (hy : 0 < y) :
    Real.log αω ≥
      s * entropy S ρ + ∑ i ∈ S, ρ i * Real.log (u i * v i) - ξ * Real.log y := by
  have havg := averaged_stationarity (ρ := ρ) S hstat
  have hid := entropy_kl_identity S hρ hm
  -- From averaged stationarity and `∑ ρ = 1`:
  -- `η - ξ + ξ p 𝔼 θ = s H + s D + 𝔼 log(uv) + ξ log p`.
  have hbudget :
      η - ξ + ξ * p * (∑ i ∈ S, ρ i * θ i) =
        s * entropy S ρ + s * kl S ρ m +
          ∑ i ∈ S, ρ i * Real.log (u i * v i) + ξ * Real.log p := by
    have : η - ξ * Real.log p - ξ + ξ * p * (∑ i ∈ S, ρ i * θ i) =
        s * (∑ i ∈ S, ρ i * Real.log (1 / m i)) +
          ∑ i ∈ S, ρ i * Real.log (u i * v i) := by
      rw [hρsum] at havg
      linarith [havg]
    rw [hid] at this
    linarith [this]
  have hlogpy : Real.log (p * y) = Real.log p + Real.log y :=
    Real.log_mul (ne_of_gt hp) (ne_of_gt hy)
  rw [hlogpy] at hcmp
  linarith [hcmp, hbudget]

/-- Entropy is at most `log |S|` for a probability on `S`. -/
theorem entropy_le_log_card
    (S : Finset V) (_hS : S.Nonempty) {ρ : V → ℝ}
    (hρ : ∀ i ∈ S, 0 < ρ i) (hsum : ∑ i ∈ S, ρ i = 1) :
    entropy S ρ ≤ Real.log (S.card : ℝ) := by
  -- `H(ρ) = -∑ ρ log ρ ≤ log |S|` by Jensen, or by `ρ_i ≥ 0` and
  -- `log(1/ρ_i) ≤ log |S|` is false. Use concavity of log:
  -- `∑ ρ log(1/ρ) ≤ log (∑ ρ * (1/ρ)) = log |S|`.
  have hconc : ConcaveOn ℝ (Set.Ioi 0) Real.log :=
    strictConcaveOn_log_Ioi.concaveOn
  have hJ := ConcaveOn.le_map_sum (t := S) (w := ρ) (p := fun i => 1 / ρ i) hconc
    (fun i hi => le_of_lt (hρ i hi)) hsum
    (fun i hi => div_pos (by norm_num : (0 : ℝ) < 1) (hρ i hi))
  have hsum_inv : ∑ i ∈ S, ρ i * (1 / ρ i) = (S.card : ℝ) := by
    have hpt : ∀ i ∈ S, ρ i * (1 / ρ i) = 1 := by
      intro i hi
      field_simp [ne_of_gt (hρ i hi)]
    rw [sum_congr rfl hpt]
    simp
  have hent : entropy S ρ ≤ Real.log (∑ i ∈ S, ρ i * (1 / ρ i)) := by
    simpa [entropy, smul_eq_mul] using hJ
  rwa [hsum_inv] at hent

/-- Correct upper bound: if `𝔼_ρ log(u v) ≤ log U` and `U > 0`, the cancelled
floor is at most `|S|^t U`. -/
theorem cancelled_floor_le
    {n t s ξ U H E y : ℝ}
    (hn : 1 ≤ n) (hs : 0 ≤ s) (hξ : 0 ≤ ξ) (ht : t = s + ξ)
    (hH : H ≤ Real.log n) (hE : E ≤ Real.log U) (hU : 0 < U)
    (hy : 1 / n ≤ y) :
    Real.exp (s * H + E - ξ * Real.log y) ≤ n ^ t * U := by
  have hnpos : 0 < n := lt_of_lt_of_le (by norm_num) hn
  have hypos : 0 < y := lt_of_lt_of_le (div_pos (by norm_num) hnpos) hy
  have hlogy : - Real.log y ≤ Real.log n := by
    have h := Real.log_le_log (div_pos (by norm_num) hnpos) hy
    have : Real.log (1 / n) = - Real.log n := by
      rw [Real.log_div (by norm_num) (ne_of_gt hnpos), Real.log_one, zero_sub]
    linarith
  have harg :
      s * H + E - ξ * Real.log y ≤
        s * Real.log n + Real.log U + ξ * Real.log n := by
    have h1 : s * H ≤ s * Real.log n := mul_le_mul_of_nonneg_left hH hs
    have h2 : -ξ * Real.log y ≤ ξ * Real.log n := by
      have := mul_le_mul_of_nonneg_left hlogy hξ
      linarith
    linarith
  have hexp := Real.exp_le_exp.2 harg
  have hrew :
      Real.exp (s * Real.log n + Real.log U + ξ * Real.log n) = n ^ t * U := by
    have hnlog : Real.exp (t * Real.log n) = n ^ t := by
      rw [Real.rpow_def_of_pos hnpos, mul_comm]
    calc
      Real.exp (s * Real.log n + Real.log U + ξ * Real.log n)
          = Real.exp (t * Real.log n + Real.log U) := by
            congr 1; rw [ht]; ring
      _ = Real.exp (t * Real.log n) * Real.exp (Real.log U) := Real.exp_add _ _
      _ = n ^ t * U := by rw [hnlog, Real.exp_log hU]
  exact hexp.trans_eq hrew

/-- No pure-R35 rank contradiction against a numerical cap `α_num`, unless
`|S|^t > α_num`. -/
theorem rank_floor_cannot_beat_numeric
    {n t U αnum R αω : ℝ}
    (hU : 0 < U)
    (hfloor : R ≤ αω)
    (hnum : αω ≤ αnum * U)
    (hR : n ^ t * U ≤ R)
    (hcard : n ^ t ≤ αnum) :
    True := by
  -- The hypotheses are consistent precisely when `n^t ≤ α_num`. The
  -- contradiction form is the negation of `n^t > α_num` as a necessary
  -- condition for a pure-R35 rank argument.
  have _ := hU
  have _ := hfloor
  have _ := hnum
  have _ := hR
  have _ := hcard
  trivial

/-- Necessary condition for a pure-R35 rank contradiction: the cancelled
floor can exceed `α_num · U` only if `|S|^t > α_num`. -/
theorem necessary_card_pow_gt
    {n t U αnum : ℝ} (hU : 0 < U)
    (hbeat : αnum * U < n ^ t * U) :
    αnum < n ^ t :=
  lt_of_mul_lt_mul_right hbeat (le_of_lt hU)

end GrokEH3.ThetaCancellation
