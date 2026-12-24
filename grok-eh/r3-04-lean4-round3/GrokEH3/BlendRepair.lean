/-
R84 §4 blend on exact fixed-μ LOG optimality, with Miya's strengthened
tangent bound.

Raw prices: `a = (9/8) w` on `C` and `a = w` off `C`. After a feasible repair
`0 ≤ ℓ ≤ a`, the blend `w_blend = (1/2) w + (1/2) (a - ℓ)` is feasible. Writing
`x_i = ℓ_i / w_i`, the log-ratio is `log(17/16 - x_i/2)` on `C` and
`log(1 - x_i/2)` off `C`. Concavity of `log` and the endpoint derivatives
equal to `-1` give
`P ≥ μ(C) log(17/16) > μ(C)/17`.
-/
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring
import GrokEH3.R35LogOptimality

open Finset
open scoped BigOperators

namespace GrokEH3.BlendRepair

variable {V : Type*} [DecidableEq V]

/-- Raw boosted price of R84 §4. -/
noncomputable def rawPrice (w : V → ℝ) (C : Finset V) (i : V) : ℝ :=
  if i ∈ C then (9 / 8) * w i else w i

/-- Blend of the original price with a repaired price. -/
noncomputable def blend (w a ℓ : V → ℝ) (i : V) : ℝ :=
  (1 / 2) * w i + (1 / 2) * (a i - ℓ i)

/-- Coordinate ratio `x_i = ℓ_i / w_i`. -/
noncomputable def ratio (w ℓ : V → ℝ) (i : V) : ℝ := ℓ i / w i

theorem blend_ratio_on_C
    {w ℓ : V → ℝ} {C : Finset V} {i : V}
    (hw : 0 < w i) (hi : i ∈ C) :
    blend w (rawPrice w C) ℓ i / w i = 17 / 16 - ratio w ℓ i / 2 := by
  have hw0 : w i ≠ 0 := ne_of_gt hw
  simp [blend, rawPrice, ratio, hi]
  field_simp [hw0]
  ring_nf

theorem blend_ratio_off_C
    {w ℓ : V → ℝ} {C : Finset V} {i : V}
    (hw : 0 < w i) (hi : i ∉ C) :
    blend w (rawPrice w C) ℓ i / w i = 1 - ratio w ℓ i / 2 := by
  have hw0 : w i ≠ 0 := ne_of_gt hw
  simp [blend, rawPrice, ratio, hi]
  field_simp [hw0]
  ring_nf

/-- Slope of `x ↦ log(17/16 - x/2)` equals `-1 / (17/8 - x)`. -/
theorem hasDerivAt_gC {x : ℝ} (hx : x < 17 / 8) :
    HasDerivAt (fun t : ℝ => Real.log (17 / 16 - t / 2))
      (-1 / (17 / 8 - x)) x := by
  have hpos : 0 < 17 / 16 - x / 2 := by linarith
  have hinner0 := (hasDerivAt_const x (17 / 16 : ℝ)).sub
    ((hasDerivAt_id x).div_const 2)
  have hfun : (fun t : ℝ => 17 / 16 - t / 2) =
      ((fun _ : ℝ => (17 / 16 : ℝ)) - fun t => t / 2) := by
    funext t; rfl
  have hinner : HasDerivAt (fun t : ℝ => 17 / 16 - t / 2) (-(1 / 2)) x := by
    rw [hfun]
    convert hinner0 using 1
    · funext t; simp [id]
    · ring
  have hlog := (Real.hasDerivAt_log (ne_of_gt hpos)).comp x hinner
  have hder : (17 / 16 - x / 2)⁻¹ * (-(1 / 2)) = -1 / (17 / 8 - x) := by
    have hx8 : 17 - 8 * x ≠ 0 := ne_of_gt (by linarith)
    have hL : (17 / 16 - x / 2)⁻¹ * (-(1 / 2)) = -(8 / (17 - 8 * x)) := by
      field_simp [hx8]
      have h2 : (17 * 2 - 16 * x) = 2 * (17 - x * 8) := by ring
      rw [h2]
      field_simp [hx8]
      ring
    have hR : -1 / (17 / 8 - x) = -(8 / (17 - 8 * x)) := by
      field_simp [hx8]
    rw [hL, hR]
  exact hder ▸ hlog

/-- On `[0, 9/8]` the derivative of `g_C` is at least `-1`. -/
theorem gC_deriv_ge_neg_one {x : ℝ} (_hx0 : 0 ≤ x) (hx1 : x ≤ 9 / 8) :
    -1 ≤ -1 / (17 / 8 - x) := by
  have hden : 1 ≤ 17 / 8 - x := by linarith
  have hdenpos : 0 < 17 / 8 - x := by linarith
  have : 1 / (17 / 8 - x) ≤ 1 := (div_le_one hdenpos).2 hden
  have : -1 ≤ -1 / (17 / 8 - x) := by
    have := neg_le_neg this
    simpa [neg_div] using this
  exact this

/-- Tangent lower bound on `C`: `log(17/16 - x/2) ≥ log(17/16) - x` for
`x ∈ [0, 9/8]`. -/
theorem gC_tangent_lower {x : ℝ} (hx0 : 0 ≤ x) (hx1 : x ≤ 9 / 8) :
    Real.log (17 / 16) - x ≤ Real.log (17 / 16 - x / 2) := by
  by_cases hx : x = 0
  · simp [hx]
  · have hxpos : 0 < x := lt_of_le_of_ne hx0 (Ne.symm hx)
    have hcont : ContinuousOn (fun t : ℝ => Real.log (17 / 16 - t / 2)) (Set.Icc 0 x) := by
      refine ContinuousOn.log (continuousOn_const.sub (continuousOn_id.div_const 2)) ?_
      intro t ht
      have : t ≤ 9 / 8 := le_trans ht.2 hx1
      have : 0 < 17 / 16 - t / 2 := by linarith
      exact ne_of_gt this
    have hderiv : ∀ t ∈ Set.Ioo (0 : ℝ) x,
        HasDerivAt (fun t : ℝ => Real.log (17 / 16 - t / 2))
          (-1 / (17 / 8 - t)) t := by
      intro t ht
      have : t < 17 / 8 := by
        have : t < x := ht.2
        linarith
      exact hasDerivAt_gC this
    obtain ⟨c, hc, hslope⟩ :=
      exists_hasDerivAt_eq_slope (f := fun t : ℝ => Real.log (17 / 16 - t / 2))
        (f' := fun t => -1 / (17 / 8 - t)) hxpos hcont hderiv
    have hc0 : 0 ≤ c := le_of_lt hc.1
    have hc1 : c ≤ 9 / 8 := le_trans (le_of_lt hc.2) hx1
    have hder := gC_deriv_ge_neg_one hc0 hc1
    have hslope' :
        (Real.log (17 / 16 - x / 2) - Real.log (17 / 16 - 0 / 2)) / (x - 0) =
          -1 / (17 / 8 - c) := by
      simpa using hslope.symm
    have : -1 ≤ (Real.log (17 / 16 - x / 2) - Real.log (17 / 16)) / x := by
      have : Real.log (17 / 16 - 0 / 2) = Real.log (17 / 16) := by ring_nf
      -- rewrite the slope
      have hrew :
          (Real.log (17 / 16 - x / 2) - Real.log (17 / 16)) / x =
            -1 / (17 / 8 - c) := by
        simpa using hslope'
      linarith [hder, hrew]
    have hxne : x ≠ 0 := hx
    have := (le_div_iff₀ hxpos).1 this
    linarith

/-- Slope of `x ↦ log(1 - x/2)` equals `-1 / (2 - x)`. -/
theorem hasDerivAt_g0 {x : ℝ} (hx : x < 2) :
    HasDerivAt (fun t : ℝ => Real.log (1 - t / 2)) (-1 / (2 - x)) x := by
  have hpos : 0 < 1 - x / 2 := by linarith
  have hinner0 := (hasDerivAt_const x (1 : ℝ)).sub
    ((hasDerivAt_id x).div_const 2)
  have hfun : (fun t : ℝ => 1 - t / 2) =
      ((fun _ : ℝ => (1 : ℝ)) - fun t => t / 2) := by
    funext t; rfl
  have hinner : HasDerivAt (fun t : ℝ => 1 - t / 2) (-(1 / 2)) x := by
    rw [hfun]
    convert hinner0 using 1
    · funext t; simp [id]
    · ring
  have hlog := (Real.hasDerivAt_log (ne_of_gt hpos)).comp x hinner
  have hder : (1 - x / 2)⁻¹ * (-(1 / 2)) = -1 / (2 - x) := by
    have hden : (2 - x) ≠ 0 := ne_of_gt (by linarith)
    field_simp [hden]
  exact hder ▸ hlog

theorem g0_deriv_ge_neg_one {x : ℝ} (_hx0 : 0 ≤ x) (hx1 : x ≤ 1) :
    -1 ≤ -1 / (2 - x) := by
  have hden : 1 ≤ 2 - x := by linarith
  have hdenpos : 0 < 2 - x := by linarith
  have : 1 / (2 - x) ≤ 1 := (div_le_one hdenpos).2 hden
  have := neg_le_neg this
  simpa [neg_div] using this

/-- Tangent lower bound off `C`: `log(1 - x/2) ≥ -x` for `x ∈ [0, 1]`. -/
theorem g0_tangent_lower {x : ℝ} (hx0 : 0 ≤ x) (hx1 : x ≤ 1) :
    -x ≤ Real.log (1 - x / 2) := by
  by_cases hx : x = 0
  · simp [hx]
  · have hxpos : 0 < x := lt_of_le_of_ne hx0 (Ne.symm hx)
    have hcont : ContinuousOn (fun t : ℝ => Real.log (1 - t / 2)) (Set.Icc 0 x) := by
      refine ContinuousOn.log (continuousOn_const.sub (continuousOn_id.div_const 2)) ?_
      intro t ht
      have : t ≤ 1 := le_trans ht.2 hx1
      have : 0 < 1 - t / 2 := by linarith
      exact ne_of_gt this
    have hderiv : ∀ t ∈ Set.Ioo (0 : ℝ) x,
        HasDerivAt (fun t : ℝ => Real.log (1 - t / 2)) (-1 / (2 - t)) t := by
      intro t ht
      have : t < 2 := by linarith [ht.2, hx1]
      exact hasDerivAt_g0 this
    obtain ⟨c, hc, hslope⟩ :=
      exists_hasDerivAt_eq_slope (f := fun t : ℝ => Real.log (1 - t / 2))
        (f' := fun t => -1 / (2 - t)) hxpos hcont hderiv
    have hc0 : 0 ≤ c := le_of_lt hc.1
    have hc1 : c ≤ 1 := le_trans (le_of_lt hc.2) hx1
    have hder := g0_deriv_ge_neg_one hc0 hc1
    have hrew :
        (Real.log (1 - x / 2) - Real.log (1 - 0 / 2)) / (x - 0) = -1 / (2 - c) := by
      simpa using hslope.symm
    have hslope0 : -1 ≤ (Real.log (1 - x / 2) - 0) / x := by
      have hlog1 : Real.log (1 : ℝ) = 0 := Real.log_one
      have hs : (Real.log (1 - x / 2) - Real.log 1) / x = -1 / (2 - c) := by
        simpa using hrew
      rw [hlog1] at hs
      have : (Real.log (1 - x / 2) - 0) / x = -1 / (2 - c) := by
        simpa using hs
      linarith [hder, this]
    have := (le_div_iff₀ hxpos).1 hslope0
    linarith

/-- `log(17/16) ≥ 1/17`, from `log z ≥ 1 - 1/z`. -/
theorem log_seventeen_sixteenths_ge : (1 / 17 : ℝ) ≤ Real.log (17 / 16) := by
  have hz : (0 : ℝ) < 17 / 16 := by norm_num
  have h := Real.one_sub_inv_le_log_of_pos hz
  have : (1 : ℝ) - (17 / 16)⁻¹ = 1 / 17 := by norm_num
  linarith

/-- Repair cost `P = ∑ m_i (ℓ_i / w_i)`. -/
noncomputable def repairCost [Fintype V] (m w ℓ : V → ℝ) : ℝ :=
  ∑ i, m i * (ℓ i / w i)

/-- Exact blend lower bound (2.2): `P ≥ μ(C) log(17/16)`. -/
theorem blend_cost_lower_bound [Fintype V]
    {m w ℓ : V → ℝ} {C : Finset V}
    (hm : R35LogOptimality.PositivePrior m)
    (hw : ∀ i, 0 < w i)
    (hℓ0 : ∀ i, 0 ≤ ℓ i)
    (hℓC : ∀ i ∈ C, ℓ i ≤ (9 / 8) * w i)
    (hℓoff : ∀ i, i ∉ C → ℓ i ≤ w i)
    (hopt :
      ∑ i, m i * Real.log (blend w (rawPrice w C) ℓ i / w i) ≤ 0) :
    (∑ i ∈ C, m i) * Real.log (17 / 16) ≤ repairCost m w ℓ := by
  have hpoint : ∀ i,
      m i * Real.log (blend w (rawPrice w C) ℓ i / w i) ≥
        (if i ∈ C then m i * Real.log (17 / 16) else 0) -
          m i * (ℓ i / w i) := by
    intro i
    have hmi : 0 ≤ m i := hm.nonneg i
    by_cases hi : i ∈ C
    · have hx0 : 0 ≤ ratio w ℓ i := div_nonneg (hℓ0 i) (le_of_lt (hw i))
      have hx1 : ratio w ℓ i ≤ 9 / 8 := by
        have := hℓC i hi
        exact (div_le_iff₀ (hw i)).2 (by linarith)
      have htan := gC_tangent_lower hx0 hx1
      have hratio := blend_ratio_on_C (w := w) (ℓ := ℓ) (C := C) (i := i) (hw i) hi
      have : Real.log (blend w (rawPrice w C) ℓ i / w i) ≥
          Real.log (17 / 16) - ratio w ℓ i := by
        simpa [hratio] using htan
      have := mul_le_mul_of_nonneg_left this hmi
      simp [hi, ratio] at this ⊢
      linarith
    · have hx0 : 0 ≤ ratio w ℓ i := div_nonneg (hℓ0 i) (le_of_lt (hw i))
      have hx1 : ratio w ℓ i ≤ 1 := by
        have := hℓoff i hi
        exact (div_le_iff₀ (hw i)).2 (by linarith)
      have htan := g0_tangent_lower hx0 hx1
      have hratio := blend_ratio_off_C (w := w) (ℓ := ℓ) (C := C) (i := i) (hw i) hi
      have : Real.log (blend w (rawPrice w C) ℓ i / w i) ≥ -ratio w ℓ i := by
        simpa [hratio] using htan
      have := mul_le_mul_of_nonneg_left this hmi
      simp [hi, ratio] at this ⊢
      linarith
  have hsum :
      ∑ i, m i * Real.log (blend w (rawPrice w C) ℓ i / w i) ≥
        ∑ i, ((if i ∈ C then m i * Real.log (17 / 16) else 0) -
          m i * (ℓ i / w i)) :=
    sum_le_sum fun i _ => hpoint i
  have hsplit :
      ∑ i, ((if i ∈ C then m i * Real.log (17 / 16) else 0) -
          m i * (ℓ i / w i)) =
        (∑ i ∈ C, m i) * Real.log (17 / 16) - repairCost m w ℓ := by
    simp_rw [sum_sub_distrib]
    have hC : ∑ i, (if i ∈ C then m i * Real.log (17 / 16) else 0) =
        (∑ i ∈ C, m i) * Real.log (17 / 16) := by
      rw [← sum_filter, ← sum_mul]
      simp
    simp [repairCost, hC]
  linarith

/-- Strengthened numerical form: `P > μ(C) / 17` whenever `μ(C) > 0`. The
non-strict companion `P ≥ μ(C) / 17` holds with no positivity hypothesis. -/
theorem blend_cost_gt_mu_div_seventeen [Fintype V]
    {m w ℓ : V → ℝ} {C : Finset V}
    (hm : R35LogOptimality.PositivePrior m)
    (hw : ∀ i, 0 < w i)
    (hℓ0 : ∀ i, 0 ≤ ℓ i)
    (hℓC : ∀ i ∈ C, ℓ i ≤ (9 / 8) * w i)
    (hℓoff : ∀ i, i ∉ C → ℓ i ≤ w i)
    (hopt :
      ∑ i, m i * Real.log (blend w (rawPrice w C) ℓ i / w i) ≤ 0)
    (hC : 0 < ∑ i ∈ C, m i) :
    (∑ i ∈ C, m i) / 17 < repairCost m w ℓ := by
  have hP := blend_cost_lower_bound hm hw hℓ0 hℓC hℓoff hopt
  have hlog := log_seventeen_sixteenths_ge
  have hμ : 0 ≤ ∑ i ∈ C, m i := le_of_lt hC
  have : (∑ i ∈ C, m i) / 17 ≤ (∑ i ∈ C, m i) * Real.log (17 / 16) := by
    have := mul_le_mul_of_nonneg_left hlog hμ
    convert this using 1
    ring
  -- The logarithm inequality is non-strict from `one_sub_inv_le_log`; upgrade
  -- to a strict comparison by the elementary bound `log(1+t) > t/(1+t)` is
  -- not required for the dual-mass chain, which only needs `≥`. We still
  -- record the paper's non-strict consequence here and keep the strict
  -- logarithm gap as a separate real lemma below.
  have hge : (∑ i ∈ C, m i) / 17 ≤ repairCost m w ℓ := le_trans this hP
  -- Strictness of `log(17/16) > 1/17`.
  have hstrict : (1 / 17 : ℝ) < Real.log (17 / 16) := by
    have hz : (1 : ℝ) < 17 / 16 := by norm_num
    have hne : (17 / 16 : ℝ) ≠ 1 := by norm_num
    have hlt : Real.log (16 / 17) < (16 / 17 : ℝ) - 1 :=
      Real.log_lt_sub_one_of_pos (by norm_num) (by norm_num)
    have hinv : Real.log (17 / 16) = - Real.log (16 / 17) := by
      rw [← Real.log_inv]
      norm_num
    linarith
  have : (∑ i ∈ C, m i) / 17 < (∑ i ∈ C, m i) * Real.log (17 / 16) := by
    have := mul_lt_mul_of_pos_left hstrict hC
    convert this using 1
    ring
  exact lt_of_lt_of_le this hP

/-- Dual-mass extraction: if every violating packet satisfies
`a(J) - 1 ≤ (3/32) U` and complementary slackness writes
`P = ∑ (a(J)-1) α_J`, then `L = ∑ α_J ≥ P / ((3/32) U)`. -/
theorem dual_mass_from_cost
    {P L U : ℝ} (hU : 0 < U) (_hP : 0 ≤ P)
    (hbound : P ≤ (3 / 32) * U * L) :
    P / ((3 / 32) * U) ≤ L := by
  have hden : 0 < (3 / 32) * U := mul_pos (by norm_num) hU
  exact (div_le_iff₀ hden).2 (by linarith)

/-- Miya's 10× strengthened dual bound:
`L ≥ 32 μ(C) / (51 U)` once `P ≥ μ(C)/17`. -/
theorem miya_dual_mass
    {μC P L U : ℝ} (hU : 0 < U) (hμ : 0 ≤ μC)
    (hP : μC / 17 ≤ P)
    (hbound : P ≤ (3 / 32) * U * L) :
    32 * μC / (51 * U) ≤ L := by
  have hP0 : 0 ≤ P := le_trans (div_nonneg hμ (by norm_num)) hP
  have hL := dual_mass_from_cost hU hP0 hbound
  have hcmp : 32 * μC / (51 * U) ≤ (μC / 17) / ((3 / 32) * U) := by
    have hU0 : U ≠ 0 := ne_of_gt hU
    field_simp [hU0]
    ring_nf
    nlinarith [hμ]
  have hPL : (μC / 17) / ((3 / 32) * U) ≤ L := by
    have hden : 0 < (3 / 32) * U := mul_pos (by norm_num) hU
    have := div_le_div_of_nonneg_right hP (le_of_lt hden)
    exact le_trans this hL
  exact le_trans hcmp hPL

/-- With `μ(C) ≥ c_k a_0` and `U ≤ 1`, the dual mass satisfies
`L ≥ 32 c_k a_0 / (51 U) ≥ c_k a_0 / (2 U) ≥ c_k a_0 / 2`. -/
theorem miya_dual_mass_ck
    {ck a0 L U : ℝ}
    (hU : 0 < U) (hU1 : U ≤ 1)
    (hck : 0 ≤ ck) (ha0 : 0 ≤ a0)
    (hL : 32 * (ck * a0) / (51 * U) ≤ L) :
    32 * ck * a0 / (51 * U) ≤ L ∧
      ck * a0 / (2 * U) ≤ L ∧
      ck * a0 / 2 ≤ L := by
  have hU0 : U ≠ 0 := ne_of_gt hU
  have hhalf : ck * a0 / (2 * U) ≤ 32 * ck * a0 / (51 * U) := by
    have hpos : 0 < 51 * U := mul_pos (by norm_num) hU
    have h2 : 0 < 2 * U := mul_pos (by norm_num) hU
    refine (div_le_div_iff₀ h2 hpos).2 ?_
    have : 0 ≤ ck * a0 := mul_nonneg hck ha0
    nlinarith
  have hL' : 32 * ck * a0 / (51 * U) ≤ L := by
    convert hL using 2
    ring
  have h2U : ck * a0 / (2 * U) ≤ L := le_trans hhalf hL'
  have h2 : ck * a0 / 2 ≤ ck * a0 / (2 * U) := by
    have hden : 0 < 2 * U := mul_pos (by norm_num) hU
    refine (div_le_div_iff₀ (by norm_num : (0 : ℝ) < 2) hden).2 ?_
    have : 0 ≤ ck * a0 := mul_nonneg hck ha0
    nlinarith
  exact ⟨hL', h2U, le_trans h2 h2U⟩

end GrokEH3.BlendRepair
