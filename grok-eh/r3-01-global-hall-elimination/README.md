# Round 3, Cloud Agent 1 — Global Hall tester elimination on exact original R35

**Status: PARTIAL.** General Erdős–Hajnal, Strict Overlap, Narrow-Role Width, and Glue Lemma G1 remain **OPEN**. No conditional statement in this directory is a full solution. The original R35 optimizer is never replaced by LOGCARD or power-Gibbs.

This packet unifies repaired U1–U3, Dot-1 R84 at `25959c0`, and Dot-3 R152 at `e3eb8c0`. It proves new residual-window exclusions (polynomial-mass homogeneous shores; independent twin cells; R152 hosts outside the sparse window) and records the exact remaining Hall obstruction.

## Files

- `MANUSCRIPT.md` — complete mathematical manuscript with PROVEN / BORROWED / REFUTED / OPEN classification
- `checks/` — exact `fractions.Fraction` scripts; `python3 checks/run_all.py` exits 0

## Reproduce

```bash
python3 grok-eh/r3-01-global-hall-elimination/checks/run_all.py
```
