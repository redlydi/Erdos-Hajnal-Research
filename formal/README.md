# Local Lean verification

Lean 4.19.0 (`6caaee842e94`), Mathlib `c44e0c8ee63ca166450922a373c7409c5d26b00b`.

From this directory, with elan installed: `lake update`, `lake exe cache get`, then `lake build` or `lake env lean C6Nesting.lean`. The round was independently replayed by compiling that exact source to an olean with Lean 4.19 and the pinned prebuilt Mathlib import closure. It was not a fresh remote CI run.

- `ErdosHajnal.C6.inducedC6Free_iff_localNesting`: original local equivalence for arbitrary vertex types.
- `ErdosHajnal.C6.nestedRectangle`: general finite nested rectangle lemma.
- `ErdosHajnal.C6.inducedC6Free_crossPair`: complete or anticomplete cross-pair with ceilings of half the original size on both sides.

All three print only `[propext, Classical.choice, Quot.sound]`. Source SHA256: `e1efa1e5ace697a347a1607aa50c9eebfd12ce9444c35bea6285343862a29558`. The global polynomial bound is not formalized or proved here.

## Round 2

`lake build` includes `CutWitnesses` and `C6RootedMatching`. Replay of the exact source files against Lean 4.19.0 and the pinned Mathlib import closure is in [verification-round-02.log](verification-round-02.log). The new checks cover private witnesses for a minimum union subcover and induced-P4-freeness of both rooted matching shores, not the numerical cograph bound or the global conjecture.

## Round 3

`C6PrismNearFrame` checks the local prism witness and opposite-trace implication in Mathlib; `PrismFinitePattern` checks the same relational shape independently in Std. See [verification-round-03.log](verification-round-03.log). The quantitative exact-frame factory, density argument and global conjecture are not Lean conclusions.

## Round 4

ProductDeletionNat and ProductDeletionPower verify integer and real-power deletion thresholds for product criticality. JoinedCographCells verifies cograph preservation under exact joins. See [verification-round-04.log](verification-round-04.log) for the exact-source Lean replay. No global proof is claimed.

## Round 5

`SingletonContactPrism` proves exact anticompleteness between different selected contact cells and between different rows AND columns of the singleton grid. `CriticalCellBudget` checks the arithmetic threshold budget once the graph-theoretic independence-sum inequality is given. [Verified replay](verification-round-05.log). Cut-norm and spectral estimates are not Lean conclusions.

## Round 6

`JoinedHaloPalette` verifies the induced embedding of two exact matching-linked triangles and its joined-halo triangle-free/stable consequences (four public theorems). See [independent verification](verification-round-06.log). The quantitative splitter and criticality argument are paper proofs, not Lean conclusions.

## Round 7

`RobustTrianglePacking` proves that two robust arm tuples must share a coordinate, using a finite disjoint-packing avoidance lemma. [Replayed exact source](verification-round-07.log). Rooted-house counts, the one-sided peel and global density claims are not Lean conclusions.

## Round 8

`C6HouseOppositeSigns`, `NestedSignRectangles` and `HouseCliqueBankRectangles` certify the local induced prism witness and simultaneous pure rectangles for exact nested banks (including the clique-bank case). The shared row retention is exponential in the bank count, not a global density theorem. [Lean replays and regression outputs](verification-round-08.log).
