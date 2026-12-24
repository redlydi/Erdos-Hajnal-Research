/-
Kai Theorem R2-1 and Local 2 Theorem 1.1: exact singleton-floor upper bound
on shore mass, and the vacuum of the heavy-shore threshold `μ_*(p)`.

From the R35 singleton floor `u_z v_z ≥ K m_z^s` and `v_z ≤ 1` one gets
`m_z ≤ (u_z / K)^{1/s}`. Summing over a shore of cardinality `n` yields
`K μ(S)^s ≤ n^s max_{z ∈ S} u_z`. Whenever `n^s ≤ 2p²+2`, the G1 trigger
`K μ(S)^s > (2p²+2) max u_z` is therefore impossible.
-/
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Finset.Max
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring
import Mathlib.Tactic.FieldSimp

open Finset
open scoped BigOperators

namespace GrokEH3.SingletonFloor

variable {V : Type*}

/-- Singleton price floor extracted from `u v ≥ K m^s` and `v ≤ 1`. -/
theorem singleton_price_floor
    {u v K m s : ℝ} (hv : v ≤ 1) (_hu : 0 ≤ u)
    (hfloor : K * m ^ s ≤ u * v) :
    K * m ^ s ≤ u := by
  have : u * v ≤ u * 1 := mul_le_mul_of_nonneg_left hv _hu
  linarith

/-- Inversion of the singleton floor: `m ≤ (u / K)^{1/s}`. -/
theorem atom_le_price_root
    {u K m s : ℝ} (hs : 0 < s) (hK : 0 < K) (hm : 0 ≤ m) (_hu : 0 ≤ u)
    (hfloor : K * m ^ s ≤ u) :
    m ≤ (u / K) ^ (1 / s) := by
  have hms : m ^ s ≤ u / K := by
    have := (le_div_iff₀ hK).2 (by linarith : m ^ s * K ≤ u)
    simpa [mul_comm] using this
  have hroot := Real.rpow_le_rpow (Real.rpow_nonneg hm _) hms (by positivity : 0 ≤ 1 / s)
  have hleft : (m ^ s) ^ (1 / s) = m := by
    rw [← Real.rpow_mul hm, mul_one_div_cancel (ne_of_gt hs), Real.rpow_one]
  rwa [hleft] at hroot

/-- Local 2 form: `μ(S) ≤ n (U / K)^{1/s}`. -/
theorem shore_mass_le
    (S : Finset V) {m u : V → ℝ} {K s U : ℝ}
    (hs : 0 < s) (hK : 0 < K)
    (hm : ∀ z ∈ S, 0 ≤ m z) (hu : ∀ z ∈ S, 0 ≤ u z)
    (hU : ∀ z ∈ S, u z ≤ U) (hU0 : 0 ≤ U)
    (hfloor : ∀ z ∈ S, K * m z ^ s ≤ u z) :
    ∑ z ∈ S, m z ≤ (S.card : ℝ) * (U / K) ^ (1 / s) := by
  have _hU0 := hU0
  have hpt : ∀ z ∈ S, m z ≤ (U / K) ^ (1 / s) := by
    intro z hz
    have hmz := atom_le_price_root hs hK (hm z hz) (hu z hz) (hfloor z hz)
    have hmono : (u z / K) ^ (1 / s) ≤ (U / K) ^ (1 / s) := by
      refine Real.rpow_le_rpow (div_nonneg (hu z hz) (le_of_lt hK)) ?_ (by positivity)
      exact div_le_div_of_nonneg_right (hU z hz) (le_of_lt hK)
    exact le_trans hmz hmono
  have := sum_le_sum hpt
  simpa [sum_const, nsmul_eq_mul] using this

/-- Kai form (R2-1.1): `K μ(S)^s ≤ n^s max u_z`. -/
theorem kai_singleton_shore_bound [DecidableEq V]
    (S : Finset V) (hS : S.Nonempty) {m u : V → ℝ} {K s : ℝ}
    (hs : 0 < s) (hK : 0 < K)
    (hm : ∀ z ∈ S, 0 ≤ m z) (hu : ∀ z ∈ S, 0 ≤ u z)
    (hfloor : ∀ z ∈ S, K * (m z) ^ s ≤ u z) :
    K * (∑ z ∈ S, m z) ^ s ≤ (S.card : ℝ) ^ s * S.sup' hS u := by
  let U := S.sup' hS u
  have hU : ∀ z ∈ S, u z ≤ U := fun z hz => le_sup' u hz
  have hU0 : 0 ≤ U := le_trans (hu hS.choose (hS.choose_spec)) (hU _ hS.choose_spec)
  have hmass := shore_mass_le S hs hK hm hu hU hU0 hfloor
  have hμ0 : 0 ≤ ∑ z ∈ S, m z := sum_nonneg hm
  have hpow : (∑ z ∈ S, m z) ^ s ≤ ((S.card : ℝ) * (U / K) ^ (1 / s)) ^ s :=
    Real.rpow_le_rpow hμ0 hmass (le_of_lt hs)
  have hcard0 : 0 ≤ (S.card : ℝ) := Nat.cast_nonneg _
  have hUK0 : 0 ≤ U / K := div_nonneg hU0 (le_of_lt hK)
  have hexpand :
      ((S.card : ℝ) * (U / K) ^ (1 / s)) ^ s =
        (S.card : ℝ) ^ s * (U / K) := by
    rw [Real.mul_rpow hcard0 (Real.rpow_nonneg hUK0 _)]
    rw [← Real.rpow_mul hUK0, one_div_mul_cancel (ne_of_gt hs), Real.rpow_one]
  have hKmul : K * (∑ z ∈ S, m z) ^ s ≤ K * ((S.card : ℝ) ^ s * (U / K)) :=
    mul_le_mul_of_nonneg_left (hpow.trans_eq hexpand) (le_of_lt hK)
  have hsimp : K * ((S.card : ℝ) ^ s * (U / K)) = (S.card : ℝ) ^ s * U := by
    field_simp [ne_of_gt hK]
  exact hKmul.trans_eq hsimp

/-- Vacuum of Theorem G1: if `n^s ≤ 2p²+2` and `max u ≤ U`, then
`K μ(S)^s ≤ (2p²+2) U`, so the strict trigger never holds. -/
theorem g1_trigger_vacuous [DecidableEq V]
    (S : Finset V) (hS : S.Nonempty) {m u : V → ℝ} {K s U p : ℝ}
    (hs : 0 < s) (hK : 0 < K)
    (hm : ∀ z ∈ S, 0 ≤ m z) (hu : ∀ z ∈ S, 0 ≤ u z)
    (hU : ∀ z ∈ S, u z ≤ U) (hU0 : 0 ≤ U)
    (hfloor : ∀ z ∈ S, K * (m z) ^ s ≤ u z)
    (hns : (S.card : ℝ) ^ s ≤ 2 * p ^ 2 + 2) :
    ¬ (K * (∑ z ∈ S, m z) ^ s > (2 * p ^ 2 + 2) * U) := by
  have hkai := kai_singleton_shore_bound S hS hs hK hm hu hfloor
  have hsup : S.sup' hS u ≤ U := by
    refine (sup'_le_iff hS u).2 hU
  have hbound : K * (∑ z ∈ S, m z) ^ s ≤ (S.card : ℝ) ^ s * U := by
    have : (S.card : ℝ) ^ s * S.sup' hS u ≤ (S.card : ℝ) ^ s * U :=
      mul_le_mul_of_nonneg_left hsup (Real.rpow_nonneg (Nat.cast_nonneg _) _)
    exact le_trans hkai this
  have hcmp : (S.card : ℝ) ^ s * U ≤ (2 * p ^ 2 + 2) * U :=
    mul_le_mul_of_nonneg_right hns hU0
  exact not_lt_of_ge (le_trans hbound hcmp)

/-- Exact algebraic identity relating the singleton ceiling to `μ_*(p)`.
`μ_* = p^{(4-2 J0)/s}` and `K = e^{-ξ} p^{-ξ}` give
`n (p^{-2 J0} / K)^{1/s} = μ_* · n · exp( (ξ + (ξ-4) log p) / s )`. -/
theorem mu_star_identity
    {n p ξ s J0 : ℝ}
    (hp : 0 < p) (hs : 0 < s) :
    n * ((p ^ (-2 * J0) / (Real.exp (-ξ) * p ^ (-ξ))) ^ (1 / s)) =
      p ^ ((4 - 2 * J0) / s) *
        (n * Real.exp ((ξ + (ξ - 4) * Real.log p) / s)) := by
  have hK : Real.exp (-ξ) * p ^ (-ξ) = Real.exp (-ξ) * Real.exp (Real.log p * (-ξ)) := by
    rw [Real.rpow_def_of_pos hp]
  -- Work in exp/log form.
  have hpne : p ≠ 0 := ne_of_gt hp
  have hpowK : (p ^ (-2 * J0) / (Real.exp (-ξ) * p ^ (-ξ))) =
      p ^ (-2 * J0 + ξ) * Real.exp ξ := by
    have hdiv : p ^ (-2 * J0) / p ^ (-ξ) = p ^ (-2 * J0 - (-ξ)) := by
      rw [← Real.rpow_sub hp]
    calc
      p ^ (-2 * J0) / (Real.exp (-ξ) * p ^ (-ξ))
          = (p ^ (-2 * J0) / p ^ (-ξ)) / Real.exp (-ξ) := by
            field_simp [ne_of_gt (Real.exp_pos (-ξ)),
              ne_of_gt (Real.rpow_pos_of_pos hp (-ξ))]
      _ = p ^ (-2 * J0 + ξ) / Real.exp (-ξ) := by
            rw [hdiv]; ring_nf
      _ = p ^ (-2 * J0 + ξ) * Real.exp ξ := by
            rw [div_eq_mul_inv, ← Real.exp_neg, neg_neg]
  rw [hpowK]
  have hbase0 : 0 ≤ p ^ (-2 * J0 + ξ) * Real.exp ξ :=
    mul_nonneg (Real.rpow_nonneg (le_of_lt hp) _) (le_of_lt (Real.exp_pos _))
  rw [Real.mul_rpow (Real.rpow_nonneg (le_of_lt hp) _) (le_of_lt (Real.exp_pos _))]
  rw [← Real.rpow_mul (le_of_lt hp)]
  rw [Real.rpow_def_of_pos hp, ← Real.exp_mul, Real.rpow_def_of_pos hp]
  -- Compare exponents.
  have hexp :
      Real.exp (Real.log p * ((4 - 2 * J0) / s)) *
          (n * Real.exp ((ξ + (ξ - 4) * Real.log p) / s)) =
        n * (Real.exp (Real.log p * ((-2 * J0 + ξ) * (1 / s))) *
          Real.exp (ξ * (1 / s))) := by
    -- Combine the two `p`-powers on the right and match the left.
    have hL :
        Real.log p * ((4 - 2 * J0) / s) + (ξ + (ξ - 4) * Real.log p) / s =
          Real.log p * ((-2 * J0 + ξ) * (1 / s)) + ξ * (1 / s) := by
      field_simp [ne_of_gt hs]
      ring
    calc
      Real.exp (Real.log p * ((4 - 2 * J0) / s)) *
          (n * Real.exp ((ξ + (ξ - 4) * Real.log p) / s))
          = n * Real.exp (Real.log p * ((4 - 2 * J0) / s) +
              (ξ + (ξ - 4) * Real.log p) / s) := by
            rw [Real.exp_add]; ring
      _ = n * Real.exp (Real.log p * ((-2 * J0 + ξ) * (1 / s)) + ξ * (1 / s)) := by
            rw [hL]
      _ = n * (Real.exp (Real.log p * ((-2 * J0 + ξ) * (1 / s))) *
            Real.exp (ξ * (1 / s))) := by
            rw [Real.exp_add]
  -- The left-hand side after the rewrites is
  -- `n * (exp(log p * ((-2 J0+ξ)*(1/s))) * exp(ξ*(1/s)))`.
  convert hexp.symm using 2

end GrokEH3.SingletonFloor
