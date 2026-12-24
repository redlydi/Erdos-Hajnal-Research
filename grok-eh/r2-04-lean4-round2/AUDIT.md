# Round 2 Lean audit

**General Erdős–Hajnal: OPEN.**  
**Strict Overlap: OPEN.**  
**Narrow-Role Width: OPEN.**

## Newly added `formal/*.lean` files

| Branch | Requested SHA | `formal/*.lean` change versus the Round 1 audit head |
|---|---|---|
| `research/dot1-general-eh` | `e9a2c04` (R84) | none. The only new file is `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md`. The 15 Lean files are byte-identical to `466c126`. |
| `research/dot3-general-eh` | `b57c2b6` (R151) | none. The only new file is `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md`. The 20 Lean files are byte-identical to `0dc4cdd`. |

There is therefore no new Lean file on either head to compile. The Round 1 classification of the existing corpus still applies: no `sorry`, `admit`, user `axiom`, `native_decide`, or `@[extern]` was present in those files, and most general-EH files remain arithmetic skeletons or finite `decide` tables.

## What this folder proves

The new modules prove the local statements listed in `README.md`. They do not prove Erdős–Hajnal.

## Correction recorded with Kai Theorem 1

Under the actual Astra R40 (40.2) pair ceilings, the finite-sum argument gives the stronger bound

```
∑ J max(u_a, u_z, u_x) ≤ h
```

and therefore also the paper's `≤ 2h`. The two-vertex witness printed in the Round 1 note uses `P = Q = diag(1/2, 1/2)` together with marker price `1`. The corresponding pair ceiling is `1/4`, so that witness is not admissible and does not show that the constant `2` is sharp. An admissible witness with all prices equal to `1` achieves ratio `1`.
