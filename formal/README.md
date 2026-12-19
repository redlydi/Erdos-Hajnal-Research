# Local Lean verification

Lean 4.19.0 (`6caaee842e94`), Mathlib `c44e0c8ee63ca166450922a373c7409c5d26b00b`.

From this directory, with elan installed: `lake update`, `lake exe cache get`, then `lake build` or `lake env lean C6Nesting.lean`. The round was independently replayed by compiling that exact source to an olean with Lean 4.19 and the pinned prebuilt Mathlib import closure. It was not a fresh remote CI run.

- `ErdosHajnal.C6.inducedC6Free_iff_localNesting`: original local equivalence for arbitrary vertex types.
- `ErdosHajnal.C6.nestedRectangle`: general finite nested rectangle lemma.
- `ErdosHajnal.C6.inducedC6Free_crossPair`: complete or anticomplete cross-pair with ceilings of half the original size on both sides.

All three print only `[propext, Classical.choice, Quot.sound]`. Source SHA256: `e1efa1e5ace697a347a1607aa50c9eebfd12ce9444c35bea6285343862a29558`. The global polynomial bound is not formalized or proved here.

## Round 2

`lake build` includes `CutWitnesses` and `C6RootedMatching`. Replay of the exact source files against Lean 4.19.0 and the pinned Mathlib import closure is in [verification-round-02.log](verification-round-02.log). The new checks cover private witnesses for a minimum union subcover and induced-P4-freeness of both rooted matching shores, not the numerical cograph bound or the global conjecture.
