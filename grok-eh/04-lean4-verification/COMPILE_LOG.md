# Compile log for this audit pass

Date: 2026-12-24.  
Primary compiler: Lean 4.37.1.  
Mathlib ports: Mathlib v4.37.1.

## New core modules

All five core modules compiled with `lean -DwarningAsError=true`.

```
GrokEH.FiniteSets.card_union_add_card_inter          [propext, Classical.choice, Quot.sound]
GrokEH.FiniteSets.majority_intersect                 [propext, Classical.choice, Quot.sound]
GrokEH.FiniteSets.two_large_halves_intersect         [propext, Classical.choice, Quot.sound]
GrokEH.FiniteSets.subset_card                        [propext]
GrokEH.FiniteSets.card_diff_add_card_inter           [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.banks_overlap_of_card_sum       [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.overlap_card_ge_excess          [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.strict_majority_overlap         [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.surviving_overlap               [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.paid_deletion_leaves_overlap    [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.common_core_overlap             [propext, Classical.choice, Quot.sound]
GrokEH.StrictOverlap.wrong_cut_budget                [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.width_after_deletion          [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.cannot_spend_width_twice      [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.opposite_cell_width           [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.four_cells_width              [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.surviving_width_pos           [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.inj_fin_le                    [propext, Classical.choice, Quot.sound]
GrokEH.NarrowRoleWidth.distinct_roles_le_traces      [propext, Classical.choice, Quot.sound]
GrokEH.OriginalOptimizerDescent.descent_drop         [propext, Classical.choice, Quot.sound]
GrokEH.OriginalOptimizerDescent.no_long_strict_descent [propext, Classical.choice, Quot.sound]
GrokEH.OriginalOptimizerDescent.threshold_covers_edge [propext, Classical.choice, Quot.sound]
GrokEH.OriginalOptimizerDescent.product_budget       [propext]
GrokEH.OriginalOptimizerDescent.exists_ge_average    [propext, Classical.choice, Quot.sound]
GrokEH.OriginalOptimizerDescent.rank_price_rearrangement [propext, Classical.choice, Quot.sound]
GrokEH.InducedC6Forcing.private_buckets_joined       (no axioms)
GrokEH.InducedC6Forcing.path_cannot_close            (no axioms)
GrokEH.InducedC6Forcing.opposite_rectangles          (no axioms)
```

## Mathlib ports on Lean 4.37.1 + Mathlib v4.37.1

```
MatchingEnergy.matching_bound     [propext, Classical.choice, Quot.sound]
MatchingEnergy.deficit            [propext, Classical.choice, Quot.sound]
MatchingEnergy.fractional_cap     [propext, Classical.choice, Quot.sound]
MatchingEnergy.stable_loss        [propext, Classical.choice, Quot.sound]
SimultaneousPaths.select          [propext, Classical.choice, Quot.sound]
```

## Original Mathlib files on Lean 4.19.0 + Mathlib v4.19.0

The unported `MatchingEnergy.lean` and `SimultaneousPaths.lean` compiled, with the same standard axioms.

## Existing corpus

Every core `formal/*.lean` file on the four heads compiled on Lean 4.37.1, except `EHTraceDensity.lean`, which proves its three theorems and emits one unused-`simp` warning. No compiled theorem depended on `sorryAx`.
