# Grok strict-overlap attack

**Status: PARTIAL.** Universal positivity, Strict Overlap, and general Erdős–Hajnal remain open.

This directory records an independent attack on the Astra R40 obstructions, on the original R35 optimizer.

- [MANUSCRIPT.md](MANUSCRIPT.md) — synchronization, audit, shore exclusion theorem, and the remaining light-shore obstruction.
- [AUDIT.md](AUDIT.md) — constant checks and non-claims.
- [experiments/](experiments/) — exact `fractions.Fraction` verification scripts.

Run the checks with:

```bash
python3 grok-eh/01-strict-overlap/experiments/verify_r40_algebra.py
python3 grok-eh/01-strict-overlap/experiments/verify_rank_price_threshold.py
python3 grok-eh/01-strict-overlap/experiments/verify_audit_examples.py
python3 grok-eh/01-strict-overlap/experiments/verify_fingerprint_and_income.py
python3 grok-eh/01-strict-overlap/experiments/verify_two_cofiber_quantifiers.py
```

Read-only inputs: `research/dot1-general-eh` at R83, `research/dot2-general-eh` at R67, `research/dot3-general-eh` at R150, and `research/astra-general-eh` at R40.
