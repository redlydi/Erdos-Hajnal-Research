# Axiom report

Date: 2026-12-24.  
Compiler: Lean 4.37.1 with Mathlib v4.37.1.  
Command: `lake env lean -DwarningAsError=true GrokEH3/PrintAxioms.lean`.

Every main theorem depends only on the three standard Lean axioms `propext`, `Classical.choice`, and `Quot.sound`. No user axiom is declared.

```
'GrokEH3.R35LogOptimality.log_ratio_nonpos' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.R35LogOptimality.linear_moment_le_one' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.R35LogOptimality.kl_self_eq_zero' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.R35LogOptimality.variational_collapses_at_fixed_mu' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.HereditaryTruncation.clamp_covers' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.HereditaryTruncation.truncation_redundant' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.HereditaryTruncation.repair_lp_weak_duality' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.gC_tangent_lower' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.g0_tangent_lower' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.blend_cost_lower_bound' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.blend_cost_gt_mu_div_seventeen' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.miya_dual_mass' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.BlendRepair.miya_dual_mass_ck' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.LocalizationElimination.localization_branches_eliminated' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.DualColumn.exterior_column_le' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.DualColumn.tester_column_chain' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.TransferCore.r151_to_r35_transfer_core' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.U3Repair.ck_eq_eta_half_pow' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.U3Repair.Jk_eq_card' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.U3Repair.BkRep_eq_product' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.G1RankProduct.three_block_same_sign' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.G1RankProduct.three_block_opposite' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.G1RankProduct.thinning_gap' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.G1RankProduct.log_ratio_le_div_e' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.PrimeModule.theorem_R2_3' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.SingletonFloor.kai_singleton_shore_bound' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.SingletonFloor.g1_trigger_vacuous' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.SingletonFloor.mu_star_identity' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.ThetaCancellation.theta_cancellation' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.ThetaCancellation.cancelled_floor_le' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.ThetaCancellation.necessary_card_pow_gt' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.AlexRepairs.r150_temperature_repair' depends on axioms: [propext, Classical.choice, Quot.sound]
'GrokEH3.AlexRepairs.miya_radius_repair' depends on axioms: [propext, Classical.choice, Quot.sound]
```

No source file contains `sorry`, `admit`, a user `axiom`, `native_decide`, or `@[extern]`.
