# Round 2 · Exclude the simultaneous array (40.19)

**Status: PARTIAL.** Universal positivity, Strict Overlap, and general Erdős–Hajnal remain open. The array (40.19) is excluded on several elementary host classes, and the ultra-cold light-shore gap is localised, but the array is not excluded for general \(H\).

This directory records an attack on Astra R40 (40.19) on the original R35 optimizer.

- [MANUSCRIPT.md](MANUSCRIPT.md) — synchronization, new exclusion theorems, and the remaining light-shore gap.
- [AUDIT.md](AUDIT.md) — constant checks and non-claims.
- [checks/](checks/) — exact `fractions.Fraction` verification scripts.

Run the checks with:

```bash
python3 grok-eh/r2-01-exclude-array-40-19/checks/run_all.py
```

Read-only inputs: `research/grok-general-eh` at `b3ec4a4`, `research/astra-general-eh` at `ecf48ad`, `research/dot1-general-eh` at `e9a2c04`, and `research/dot3-general-eh` at `b57c2b6`.
