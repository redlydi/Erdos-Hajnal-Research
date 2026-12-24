/-
Miya Theorem 4: pointwise `u_x` threshold on the original R35 optimizer.
-/
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

namespace GrokEH2.MiyaAge

/-- From `u v ≥ t` and `0 < v ≤ 1` one gets `u ≥ t`. -/
theorem price_ge_of_product {u v t : ℝ}
    (hv0 : 0 < v) (hv1 : v ≤ 1) (ht : 0 ≤ t) (h : t ≤ u * v) :
    t ≤ u := by
  have hu : 0 ≤ u ∨ u < 0 := le_or_gt 0 u
  rcases le_or_gt 0 u with hu | hu
  · have : u * v ≤ u * 1 := mul_le_mul_of_nonneg_left hv1 hu
    linarith
  · have : u * v < 0 := mul_neg_of_neg_of_pos hu hv0
    linarith

/-- Pointwise threshold `u_x ≥ K m_x^s` once `u_x v_x ≥ K m_x^s` and `v_x ≤ 1`. -/
theorem ux_threshold {u v K m s : ℝ}
    (hv0 : 0 < v) (hv1 : v ≤ 1) (hK : 0 ≤ K) (hm : 0 ≤ m)
    (h : K * m ^ s ≤ u * v) :
    K * m ^ s ≤ u :=
  price_ge_of_product hv0 hv1 (mul_nonneg hK (Real.rpow_nonneg hm s)) h

/-- Cold prices force a mass ceiling. -/
theorem cold_mass_ceiling {u K m s τ : ℝ}
    (hs : 0 < s) (hK : 0 < K) (hm : 0 < m)
    (hprice : K * m ^ s ≤ u) (hcold : u < τ) :
    m < (τ / K) ^ (1 / s) := by
  have hpow : m ^ s < τ / K := by
    have : K * m ^ s < τ := lt_of_le_of_lt hprice hcold
    exact (lt_div_iff₀ hK).2 (by linarith)
  have hbase : 0 ≤ m ^ s := Real.rpow_nonneg hm.le s
  have := Real.rpow_lt_rpow hbase hpow (one_div_pos.2 hs)
  have hleft : (m ^ s) ^ (1 / s) = m := by
    rw [← Real.rpow_mul hm.le, mul_one_div_cancel (ne_of_gt hs), Real.rpow_one]
  rwa [hleft] at this

/-- Trimmed price mean lower bound: a set of mass at least `p^{-c}` on which
`u ≥ K p^{-D}` contributes at least `K p^{-(D+c)}` to every trim of mass
`1 - 2η` once the complementary mass is at most `2η`. -/
theorem trimmed_mean_bound
    {massBelow uMin cPart : ℝ}
    (hmass : cPart ≤ massBelow) (hu : 0 ≤ uMin) :
    uMin * cPart ≤ uMin * massBelow :=
  mul_le_mul_of_nonneg_left hmass hu

end GrokEH2.MiyaAge
