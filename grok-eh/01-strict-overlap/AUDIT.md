# Independent audit notes for the Grok strict-overlap attack

**PARTIAL.** This audit checks the constants used in `MANUSCRIPT.md` against Astra R40 and the original R35 floor. It is not a proof of Strict Overlap.

## R40 constants

| Item | Finding |
|---|---|
| Seven resources, dual threshold \(1/7\) | Confirmed. \(\min\mathcal C\le 7L\). |
| Partition bound \(L(\mu_X)\le 4F\) | Confirmed. Factor \(2\) from the two-system terminal split, factor \(2\) from mass at least \(1/2\). |
| Cover cost \(h\le 28p^{-D_*}\) | Confirmed as \(7\times 4\). |
| Degree loss factor \(2\) in (40.7) | Confirmed when \(d\le f/2\). |
| Rectangle division (40.9)–(40.10) | Confirmed on the rational grid in `experiments/verify_r40_algebra.py`. |
| Rank denominator \(252\) | Not derived. The direct denominator is \(112\). |
| §5.2 heavy-set notation | The printed set uses \(G_Z\) and \(z\in X\). The mass bound after that line matches R35 (20). |
| §5 title “unconditional” | Overstated. The theorem assumes stabilized planting and joint-success failure. |
| Optimizer substitution | None found in R40. The score remains the R35 objective. |

## Audit examples

For the history-ceiling example, the exact ratio \(u_z/(u_a u_x)\) equals \(1/(2c)\). For \(d=4\), this ratio is \(2/3\). The triple factor \(1/(n^2 u_z)\) equals \(8/c\). The triple-ceiling example satisfies the stable weight bound \((2n-j-1)a_*+j u_z\le c\) for every \(1\le j\le n\).

## New exclusion

Theorem G1 uses only the R35 floor \(\alpha\omega\ge K\mu^s\), the clique budget \(\omega\le 1\), and the elementary comparison \(\alpha\le\alpha_{\mathrm{num}}\max u\). The mass threshold (G4) is sufficient for the price cap \(p^{-2J_0}\) and the homogeneous cap \(2p^2+2\). The scripts check the exponent comparison between that threshold and the atom-ceiling maximum \(p^{k-(1-o)/s}\).

## Non-claims

- The light-shore obstruction is not a constructed hard owner.
- Dot-3 R150 is not used as an R35 theorem.
- The general bound \(\exp(c\sqrt{\log n})\) is not treated as a proof of a positive-power homogeneous set.
