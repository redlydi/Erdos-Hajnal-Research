# R3-03 — Prime-piece bypass after warm-price collapse

**Status: PARTIAL.** General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**.

This folder continues Round 2 Cloud 3 on the exact original R35 optimizer. After the unrestricted warm-price collapse and the fixed modular-width exclusion, it proves that every graph of order at most \(k\) is weakly EH-valid with exponent \(\log 2/\log k\), and that R67 leaf entropy therefore excludes hard optimizers whose modular width \(k\) satisfies \(r(k)\,s\le 1/2\). Extraction of such a cover on prime pieces of order \(\exp(\Omega(1/s))\) remains open.

- Manuscript: [`MANUSCRIPT.md`](MANUSCRIPT.md)
- Exact `fractions.Fraction` checks: [`checks/`](checks/)
- Run: `PYTHONDONTWRITEBYTECODE=1 python3 grok-eh/r3-03-prime-bypass-eh/checks/run_all.py`
