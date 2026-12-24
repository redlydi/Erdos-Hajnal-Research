# Lean 4 Audit and Formalization Report

**Status of the general Erdős–Hajnal conjecture: OPEN.**  
**Status of Strict Overlap: OPEN.**  
**Status of the Narrow-Role Width broad-source hypothesis: OPEN.**

No Lean file on the four research branches proves Erdős–Hajnal, Strict Overlap, or a global original-optimizer descent. Conditional paper theorems are not a complete solution.

This report audits every `formal/*.lean` file on the synchronized heads below, records machine-check results, and lists the new unconditional modules written for this pass.

## 1. Synchronized heads

| Branch | Requested SHA | Actual HEAD at audit | Formal files |
|---|---|---|---|
| `research/dot1-general-eh` | `72b9660` | `c73223ce012bacfa5f22edc2662846449ea1189d` | 15; identical to `72b9660` |
| `research/dot2-general-eh` | `c55babb` | `c55babbb21dccf959f87891b66cedc0208049362` | 9 |
| `research/dot3-general-eh` | `0dc4cdd` | `0dc4cddc9694062481eb2f35be2382ed4c95d70c` | 20 |
| `research/astra-general-eh` | `ecf48ad` | `ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b` | 3 |
| `research/grok-general-eh` | — | `5eebcd4846d7ea668d984d5d1015afffff741f85` | none before this pass |

Dot1 advanced from the requested `72b9660` through `466c126` to `c73223c` (R83 notes). The `formal/` tree did not change. Grok advanced from the empty initial commit to `5eebcd4` with localization notes and still no Lean files.

Shared files `MatchingEnergy.lean`, `Robust.lean`, and `SimultaneousPaths.lean` are byte-identical on astra, dot1, and dot2.

There is no `lakefile`, `lean-toolchain`, or project-wide Lean CI on these heads. Dot3 carries two GitHub workflows that check selected C₆ files with Lean 4.34.1.

## 2. Toolchain used in this audit

| Tool | Version | Role |
|---|---|---|
| Lean | 4.37.1 (`6be762c`) | Primary re-check of every file |
| Lean | 4.34.1 | Matches the existing Dot3 CI |
| Lean | 4.19.0 | Original target of the Astra/Dot3 Mathlib and many core files |
| Mathlib | v4.19.0 | Compiles the original Mathlib modules |
| Mathlib | v4.37.1 | Compiles the API-ported copies in this folder |

`sorry`, `admit`, `axiom`, `native_decide`, `@[extern]`, `implemented_by`, and `sorryAx` do **not** occur in any of the 41 distinct source files. A comment in `RoleCutComponent.lean` contains the English word “constant”; that is not a Lean `constant` declaration.

Allowed Lean axioms that do appear are the standard three: `propext`, `Classical.choice`, `Quot.sound`. Several finite `decide` proofs use only `propext` and `Classical.choice`. Several local graph lemmas use **no** axioms.

## 3. Keyword and compilation summary

Unique files audited: **41**.  
File instances across the four heads: **47** (three files repeated).

| Check | Result |
|---|---|
| `sorry` / `admit` / user `axiom` | none |
| `native_decide` / `@[extern]` | none |
| Core files on Lean 4.37.1 | 38/39 compile; `EHTraceDensity.lean` proves its theorems but fails `-DwarningAsError=true` because of one unused `simp` argument |
| Core files on Lean 4.34.1 | same `EHTraceDensity` warning; all other core files compile |
| Core files on Lean 4.19.0 | all compile except `PrismP3Partners.lean` (decidability synthesis for a `Fin 64` decide proof) |
| `MatchingEnergy.lean` / `SimultaneousPaths.lean` on Lean 4.19.0 + Mathlib v4.19.0 | compile; only standard axioms |
| Same two files on Lean 4.37.1 + Mathlib v4.37.1, unported | **fail** (Mathlib API drift) |
| API-ported copies in this folder | compile on Lean 4.37.1 + Mathlib v4.37.1; only standard axioms |

The Mathlib failures are name changes, not mathematical gaps:

- `Finset.card_insert_of_not_mem` → `card_insert_of_notMem`
- `Finset.exists_mem_not_mem_of_card_lt_card` → `exists_mem_notMem_of_card_lt_card`
- `Finset.eq_empty_iff_forall_not_mem` → `eq_empty_iff_forall_notMem`
- `G.symm` is no longer a function; use `G.adj_symm`
- `dif_pos` deprecated to `dite_eq_left`

## 4. Classification scheme

Each file is placed in exactly one primary class.

- **G — Genuine encoded theorem.** The Lean statement quantifies over the graph, relation, or finite structure named in the comments. A successful check is a machine-checked proof of that local statement.
- **F — Finite exhaustive certificate.** The theorem is a `decide` check of one explicit finite table, mask, or small graph. It does not generalize by itself.
- **A — Algebraic skeleton.** The Lean theorem is a `Nat`/`Int`/`Bool` identity. The graph interpretation lives only in comments or companion notes.
- **C — Conditional certificate.** The Lean theorem is valid, but a hypothesis (peeling certificate, zero-rectangle cap, clash bound, …) is not constructed from a graph inside the file.

A file may contain both G and A lemmas; the primary class is the strongest encoded content.

**None of these classes is a proof of Erdős–Hajnal.**

## 5. File-by-file audit

### 5.1 Astra / shared (`research/astra-general-eh`, also on dot1 and dot2)

| File | Class | What is actually checked | What is not checked |
|---|---|---|---|
| `MatchingEnergy.lean` | G+C | `charge`, `matching_bound`, Hall `deficit`, `fractional_cap`, `stable_loss` | The zero-rectangle hypothesis and identity-minor cap are inputs. No EH extraction. Compiles on 4.19.0; needs the API port on 4.37.1. |
| `Robust.lean` | C | `collision` and `robust` from an abstract `Peel` certificate and cograph `Pattern` | The graph-to-peel construction, random packing, and perfect-graph extension are outside Lean. |
| `SimultaneousPaths.lean` | G+C | `select`: simultaneous induced matching across requests under clash and degree hypotheses | Those hypotheses are inputs. Compiles on 4.19.0; needs the API port on 4.37.1. |

Printed axioms on a successful compile: only `propext`, `Classical.choice`, `Quot.sound`.

### 5.2 Dot1 (`research/dot1-general-eh` at `466c126`)

| File | Class | Encoded content | Gap |
|---|---|---|---|
| `EHChainMatching.lean` | A | Three `Nat` inequalities about covering and surviving edges | No matching, bank, or graph is defined. |
| `EHFinalRank.lean` | G/A | Slot relations `FineRow`/`FineCol`; `no_new_wrong_pair`; split-product inequalities | Not a rank theorem for graphs. |
| `EHGlobalBreakthrough.lean` | G/A | Boolean switch/Gram identities; `2 * min ≤ sum` | Clone-cost integration is not formalized. |
| `EHGlobalRank.lean` | F/A | Numeric certificate constants; Boolean rectangle decomposition; pruning arithmetic | The surrounding rank argument is paper-only. |
| `EHMatchingHolonomy.lean` | A | Four `Nat` inequalities named as holonomy caps | No permutation, cycle, or matching is defined. |
| `EHMomentGrowth.lean` | G | Boolean spin cancellation on 3- and 4-cycles; odd-incidence pairing | Moment growth for traces is not formalized. |
| `EHMultiCell.lean` | G/A | Fan XOR identity; two integer phase inequalities | Product-law sampling is not formalized. |
| `EHNarrowBanks.lean` | G/A | Exterior/guard arithmetic; `house_row_direction` from a `House`-free hypothesis | Narrow-bank width for arbitrary roles is not proved. |
| `EHPosteriorFibres.lean` | A | König-style `Nat` budgets; integer AM-GM | No fibre, matching, or posterior is defined. |
| `EHRefreshParity.lean` | G | Rectangle XOR cancellation; exact separability of a Boolean table | Physical refresh of a graph is not formalized. |
| `EHTraceComposition.lean` | A | Four `Nat` inequalities | Trace composition is not formalized. |
| `EHTraceDensity.lean` | A | Square-sum, triangular-number, and monotonicity inequalities | Unused `simp` argument; theorems still check. |
| `MatchingEnergy.lean` | G+C | See §5.1 | See §5.1 |
| `Robust.lean` | C | See §5.1 | See §5.1 |
| `SimultaneousPaths.lean` | G+C | See §5.1 | See §5.1 |

Dot1 comments repeatedly describe rank, banks, and traces. In most of these files the Lean code never mentions a graph.

### 5.3 Dot2 (`research/dot2-general-eh` at `c55babb`)

| File | Class | Encoded content | Gap |
|---|---|---|---|
| `RankExtraction07.lean` | G/F/A | Injective traces from separators; threshold exclusion; width arithmetic; 15-vertex distinguisher count | Rank extraction from a graph is not formalized. |
| `SpectralGrid08.lean` | A | Integer obstructions to a one-core rectangle / alternating cycle; grid count | Spectral grid forcing is paper-only. |
| `GridPayment09.lean` | F/A | Explicit 6-path in the theta graph; cover/mass arithmetic | Payment for a general grid is not formalized. |
| `GridPayment10.lean` | F/A | Explicit 7- and 8-cycles from pillar tables; deletion arithmetic | Same. |
| `PhysicalTraces11.lean` | A | Three integer inequalities | Physical traces are not defined. |
| `BlockerPayment12.lean` | F/A | Capacity arithmetic; explicit `C₅` and bull witnesses | Blocker payment is not formalized. |
| `MatchingEnergy.lean` | G+C | Shared | Shared |
| `Robust.lean` | C | Shared | Shared |
| `SimultaneousPaths.lean` | G+C | Shared | Shared |

### 5.4 Dot3 (`research/dot3-general-eh` at `0dc4cdd`)

| File | Class | Encoded content | Gap |
|---|---|---|---|
| `CliqueCluster.lean` | G | No induced hexagon in a clique-plus-cluster graph | Only this local exclusion. |
| `InducedForcing.lean` | G | Triangle-free lift forces an induced copy of a triangle-free pattern | Ordinary-to-induced forcing only; no EH. |
| `ExclusiveContact.lean` | G | Two local `C₆`-free forcing lemmas | Aggregation is paper-only. Axioms: none. |
| `PrismRungOnly.lean` | G | An 8-vertex rung-only completion cannot add the free edge in a `C₆`-free graph | Local obstruction only. |
| `PrismP3Partners.lean` | G/F | Partner replacement; prism diameter 2; mixed traces on one prism | Needs Lean ≥ 4.34.1 for the large `decide`. |
| `RoleCutComponent.lean` | G | No-fork components are modules; prime cuts are stable; odd-cycle even windows are constant | SPGT / extraction remain paper-only. |
| `SignedRepairWiring.lean` | G/F | Near-frame repair bit; signed wiring contradiction; two prism tables | No global embedding. |
| `PrivateTraceSwitch.lean` | G | Two `C₆`-free private-trace implications; a hitting gate | Product-Ramsey is not formalized. |
| `MatchingCutThreeCommonNeighbors.lean` | G | Three common neighbours force the same matching-cut side | Crown exclusion only. |
| `StableWordMass.lean` | G | Stable-set mass tensors as `cap^k` in lexicographic powers | Type-class / EH equivalence not formalized. |
| `EHSpectralConflict.lean` | G/F/A | Minimal-cover private anchor; integer gauge cancellation; one 3×4 table | Two-sign peeling is not formalized. |
| `EHGlobalCompatibility.lean` | A/G | Half-threshold bank charge; three-role equality cycle | Forest criterion not formalized. |
| `EHRootedMixedConflict.lean` | F | One 11-vertex mask table and arm signatures | Asymptotics not formalized. |
| `CyclicRepairWiring.lean` | G/F | Cut-completion join; two 4-vertex cut tables | Probability argument is paper-only. |
| `RepairP4Boundary.lean` | G/F/A | Opposite rectangles; three explicit tables; cut budget | Boundary extraction not formalized. |
| `MixedEdgeRound14.lean` | F | Walsh zeros; one `P₆` bank table | Rank-price calculus not formalized. |
| `NongridRound18.lean` | A/F | Cell-width arithmetic; one Boolean clause table | Non-grid structure not formalized. |
| `ScopedBlockerRound15.lean` | A | Tutte-style integer accounting | Tutte–Berge is not formalized. |
| `StableTraceRound16.lean` | F/A | Pair-cover table; three arithmetic lemmas | Stable-trace theorem not formalized. |
| `TraceCovarianceRound17.lean` | F/A | One moment table; two integer rearrangements | Covariance for traces not formalized. |

## 5.5 What is genuinely machine-checked

The following are real local theorems, not merely renamed arithmetic. Each was recompiled in this audit with no `sorry` and no extra axioms.

1. Induced `C₆` exclusion for clique-plus-clusters (`CliqueCluster.no_induced_hexagon`).
2. Triangle-free ordinary copies lift to induced copies (`InducedForcing.lift_forces_induced`).
3. Local `C₆`-free forcing: private buckets, path closure, private-pair cover (`ExclusiveContact`, `PrivateTraceSwitch`).
4. Prism local obstructions (`PrismRungOnly`, `PrismP3Partners`).
5. No-fork components are modules; prime cuts are stable (`RoleCutComponent`).
6. Near-frame repair and signed wiring contradiction (`SignedRepairWiring`).
7. Matching-cut three-neighbour gate (`MatchingCutThreeCommonNeighbors`).
8. Lexicographic stable-mass tensorization (`StableWordMass.stable_mass_le_power`).
9. Hall deficit, matching energy, and fractional caps (`MatchingEnergy`, after the recorded toolchain).
10. Simultaneous selection from overlapping matching pools (`SimultaneousPaths.select`).
11. Cograph rank transfer (`Robust.transfer`); the two-sign `robust` bound is conditional on `Peel`.
12. Finite table certificates listed as class F.

These are useful local bricks. They do not assemble into Strict Overlap or general EH.

## 5.6 Algebraic skeletons that must not be cited as graph theorems

The following files compile, but their theorems are integer or Boolean identities. Citing them as proofs of chain matching, holonomy, posterior fibres, trace density, grid payment, physical traces, or blocker payment overstates the Lean content.

`EHChainMatching`, `EHMatchingHolonomy`, `EHPosteriorFibres`, `EHTraceComposition`, `EHTraceDensity`, `SpectralGrid08`, `PhysicalTraces11`, the arithmetic halves of `GridPayment09/10` and `BlockerPayment12`, `ScopedBlockerRound15`, and the arithmetic halves of `NongridRound18`, `StableTraceRound16`, and `TraceCovarianceRound17`.

## 6. Remaining mathematical obstacles (not Lean gaps)

The latest notes on the four heads agree on the global status.

- Dot1 R83 proves an unconditional prescribed-direction splitter for actual positive native laws, and later R83 notes record same-mate native redraw and fixed-type replenishment. Those notes still mark cross-bank Strict Overlap **PARTIAL / OPEN**. The unpaid implication is a same-apex / same-bank return, or a genuine original-score gain.
- Dot2 R67 gives overlap-safe entropy bounds **assuming** an EH-valid quotient; extraction of that quotient is missing.
- Dot3 R150 records a partial native-or-paid-exterior descent.
- Astra Round 40 is explicitly **PARTIAL**. Astra `notes/general-eh.md` states **OPEN**.
- Astra Round 28 leaves the broad-source hypothesis for arbitrary prescribed narrow roles open.

The original global optimizer — original prior, original stable/clique prices, original radius — is not replaced in this audit by a simplified surrogate. No new Lean module claims a descent of that optimizer.

## 7. New verified modules in this folder

All of the following compiled with `-DwarningAsError=true`. None uses `sorry` or a user axiom.

| Module | Depends on | Principal theorems | Scope |
|---|---|---|---|
| `GrokEH/FiniteSets.lean` | Lean core | inclusion-exclusion, majority intersection, subset monotonicity | Boolean subsets of `Fin n` |
| `GrokEH/StrictOverlap.lean` | `FiniteSets` | excess overlap, majority overlap, paid deletion, common-core overlap | Finite counting only; **not** Strict Overlap |
| `GrokEH/NarrowRoleWidth.lean` | `FiniteSets` | width after deletion, cell-width caps, injective roles ≤ traces | Finite width counting only; **not** the broad-source theorem |
| `GrokEH/OriginalOptimizerDescent.lean` | Lean core | `Nat` descent drop, threshold rounding, product budget, integer averaging, rank-price rearrangement | Arithmetic steps only; **not** a score theorem |
| `GrokEH/InducedC6Forcing.lean` | Lean core | private buckets joined; path cannot close; opposite rectangles | Local `C₆`-free forcing; no axioms |
| `GrokEH/MatchingEnergy.lean` | Mathlib | port of the Astra Hall/energy file | Same theorems as the original, current Mathlib names |
| `GrokEH/SimultaneousPaths.lean` | Mathlib | port of the Astra selection file | Same theorem as the original, current Mathlib names |

Reproduce the core checks:

```bash
cd grok-eh/04-lean4-verification
lean -DwarningAsError=true GrokEH/FiniteSets.lean
LEAN_PATH=. lean -DwarningAsError=true GrokEH/StrictOverlap.lean
LEAN_PATH=. lean -DwarningAsError=true GrokEH/NarrowRoleWidth.lean
lean -DwarningAsError=true GrokEH/OriginalOptimizerDescent.lean
lean -DwarningAsError=true GrokEH/InducedC6Forcing.lean
```

Reproduce the Mathlib ports after `lake update` in this folder (Mathlib v4.37.1):

```bash
lake env lean -DwarningAsError=true GrokEH/MatchingEnergy.lean
lake env lean -DwarningAsError=true GrokEH/SimultaneousPaths.lean
```

## 8. Verdict

1. The existing Lean corpus is free of `sorry`, user axioms, `native_decide`, and `@[extern]`.
2. A minority of files machine-check genuine local graph lemmas. Most general-EH files machine-check only arithmetic skeletons or finite tables.
3. Two Mathlib files are genuine and were checked on their original Lean 4.19.0 toolchain; they need a small API port for Lean 4.37.1.
4. The new modules check unconditional finite lemmas used by Strict Overlap, Narrow-Role Width, and original-optimizer comparisons. They do not close those programmes.
5. **General Erdős–Hajnal remains open. Strict Overlap remains open. No unconditional complete proof is claimed.**
