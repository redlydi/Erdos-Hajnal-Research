/-
Assembled R151-to-R35 transfer core.

The chain is:
1. fixed-μ LOG optimality (0.2), with the three extra terms of (0.1)
   vanishing at `λ = μ`;
2. hereditary truncation of the repair LP;
3. the R84 §4 blend and Miya's tangent bound `P ≥ μ(C) log(17/16)`;
4. dual mass `L ≥ 32 c_k a₀ / (51 U)`;
5. exact dual column `≤ m_v / L_*`;
6. elimination of localization branches (3a)–(3b).
-/
import GrokEH3.R35LogOptimality
import GrokEH3.HereditaryTruncation
import GrokEH3.BlendRepair
import GrokEH3.DualColumn
import GrokEH3.LocalizationElimination

open Finset
open scoped BigOperators

namespace GrokEH3.TransferCore

variable {V : Type*} [Fintype V] [DecidableEq V]

/-- End-to-end transfer core on a finite vertex type. Every hypothesis is
listed: positive prior, positive prices, hereditary packets, clipped repair,
fixed-μ log optimality of the blend, dual packet bound, and the dual-mass
threshold `L_*`. -/
theorem r151_to_r35_transfer_core
    {m w ℓ : V → ℝ} {C : Finset V} {U L Lstar ck a0 mv col : ℝ}
    {packets : Finset (Finset V)}
    (hm : R35LogOptimality.PositivePrior m)
    (hw : ∀ i, 0 < w i)
    (hHer : HereditaryTruncation.Hereditary packets)
    (hℓ0 : ∀ i, 0 ≤ ℓ i)
    (hℓC : ∀ i ∈ C, ℓ i ≤ (9 / 8) * w i)
    (hℓoff : ∀ i, i ∉ C → ℓ i ≤ w i)
    (hcov : HereditaryTruncation.Covers packets
      (BlendRepair.rawPrice w C) ℓ)
    (hopt :
      ∑ i, m i * Real.log (BlendRepair.blend w (BlendRepair.rawPrice w C) ℓ i / w i) ≤ 0)
    (hC : 0 < ∑ i ∈ C, m i)
    (hU : 0 < U) (hU1 : U ≤ 1)
    (hck : 0 ≤ ck) (ha0 : 0 ≤ a0)
    (hμC : ck * a0 ≤ ∑ i ∈ C, m i)
    (hdual : BlendRepair.repairCost m w ℓ ≤ (3 / 32) * U * L)
    (hLstar : 0 < Lstar) (hL : Lstar ≤ L)
    (hmv : 0 ≤ mv)
    (hcol : col ≤ mv / L)
    (p y : ℝ) (hp : p ≠ 0) (hy : y = p⁻¹) :
    -- hereditary truncation
    HereditaryTruncation.Covers packets (BlendRepair.rawPrice w C)
        (HereditaryTruncation.clamp (BlendRepair.rawPrice w C) ℓ) ∧
      -- blend cost
      (∑ i ∈ C, m i) / 17 < BlendRepair.repairCost m w ℓ ∧
      -- Miya dual mass
      (32 * ck * a0 / (51 * U) ≤ L) ∧
      -- ordinary tester column
      (col ≤ mv / Lstar) ∧
      -- localization defects vanish
      (Real.log (p * y) = 0) := by
  have hraw_nonneg : ∀ i, 0 ≤ BlendRepair.rawPrice w C i := by
    intro i
    unfold BlendRepair.rawPrice
    split_ifs
    · exact mul_nonneg (by norm_num) (le_of_lt (hw i))
    · exact le_of_lt (hw i)
  have htrunc := HereditaryTruncation.truncation_redundant hHer
    (m := m) (w := w) (a := BlendRepair.rawPrice w C) (ℓ := ℓ)
    hm.nonneg hw hraw_nonneg hℓ0 hcov
  have hP := BlendRepair.blend_cost_gt_mu_div_seventeen hm hw hℓ0 hℓC hℓoff hopt hC
  have hPge : (∑ i ∈ C, m i) / 17 ≤ BlendRepair.repairCost m w ℓ := le_of_lt hP
  have hμ0 : 0 ≤ ∑ i ∈ C, m i := le_of_lt hC
  have hmass := BlendRepair.miya_dual_mass hU hμ0 hPge hdual
  have hmass' : 32 * (ck * a0) / (51 * U) ≤ L := by
    have hcmp : 32 * (ck * a0) / (51 * U) ≤ 32 * (∑ i ∈ C, m i) / (51 * U) := by
      have hden : 0 < 51 * U := mul_pos (by norm_num) hU
      refine div_le_div_of_nonneg_right ?_ (le_of_lt hden)
      exact mul_le_mul_of_nonneg_left hμC (by norm_num)
    exact le_trans hcmp hmass
  have hckmass := BlendRepair.miya_dual_mass_ck hU hU1 hck ha0 hmass'
  have hcolumn := DualColumn.tester_column_chain hmv hLstar hL hcol
  have hrad := LocalizationElimination.no_localization_defects_at_fixed_mu hm hp hy
  exact ⟨htrunc.1, hP, hckmass.1, hcolumn, hrad.2.1⟩

end GrokEH3.TransferCore
