# Computational counterexample and stress-test lab

This directory is the Grok computational lab for the four open General Erdős–Hajnal gates recorded on

- `origin/research/astra-general-eh` at `ecf48ad` (R40)
- `origin/research/dot2-general-eh` at `c55babb` (R67)
- `origin/research/dot1-general-eh` at `72b9660` (R82), with the later R83 note on the same branch read as well
- `origin/research/dot3-general-eh` at `0dc4cdd` (R150)

General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**. Nothing in this lab is a counterexample to the conjecture.

## What is tested

The lab tests the **original** R35 objective

```
s H(ρ) + E_ρ log(u v) − ξ log y_T(ρ)
```

with feasible stable/clique prices, exact graph enumeration, `fractions.Fraction` arithmetic, and exact rational LP / max-flow. Simplified models are labelled as such when they are used as negative controls.

## Layout

| Path | Role |
|---|---|
| `lib/` | Exact graphs, Fraction LP/max-flow, original optimizer |
| `scripts/00_self_test.py` | Library sanity checks |
| `scripts/01_original_optimizer.py` | Original-score census |
| `scripts/02_astra_r40.py` | Matching arrays, two-cofiber scaling, R40 audit hosts, LP (40.2) |
| `scripts/03_dot2_r67.py` | Triangle / C4 / C5 / cactus / geometric proper-face tests |
| `scripts/04_dot1_r82.py` | Persistent, intrastar, named-bank direction, preorder, splitters |
| `scripts/05_dot3_r150.py` | Width credit, native vs exterior, R35 transfer, temperature constants |
| `scripts/06_strengthenings.py` | FALSE / SURVIVES / OPEN classification |
| `scripts/run_all.py` | Full pipeline |
| `outputs/` | JSON produced by those scripts |
| `REPORT.md` | Human-readable synthesis |

## Reproduce

```bash
cd grok-eh/03-computational-lab
python3 scripts/run_all.py
```

Python 3.12 standard library is sufficient. Every rational quantity in the JSON files is an exact fraction string produced by the corresponding script.
