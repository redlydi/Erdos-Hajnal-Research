# Independent audit notes for the Round 2 array exclusion

**PARTIAL.** This audit checks the constants and the scope of the theorems in `MANUSCRIPT.md`. It is not a proof that the array (40.19) is impossible for general \(H\).

## Optimizer

The manuscript uses the original R35 score \(sH(\lambda)+\mathbb E_\lambda\log(u'v')-\xi\log y_{\operatorname{supp}\lambda}(\lambda)\). No LOGCARD or power-Gibbs substitution is made. Dot-3 R151 is recorded as a power-Gibbs theorem and is not imported.

## New exclusions

| Item | Finding |
|---|---|
| Theorem 3.1 | The comparison is an exponent comparison: \(k-(C_0-o(1))/s<(4-2J_0)/s\) once \(C_0>2J_0\) and \(s\) is small. The scripts check rational stand-ins for \(s=1/8,\ldots,1/128\). |
| Theorem 4.1 | Same three inputs as Cloud 1 Theorem G1, applied to an arbitrary vertex set. |
| Corollary 4.2 | Follows from Theorem 4.1 and the definition of a maximum-mass \(\alpha\le R\) core. Sample-miss uses domination of the donor law by \(p^{C_*}\mu\). |
| Theorem 5.1 | Elementary: \(\alpha\ge\Delta\) and \(\alpha\ge n/(\Delta+1)\) in a triangle-free graph. For \(k\ge 5\), \(n>(2p^2+2)^2\). |
| Theorem 5.2 | KST cherry count, then Caro–Wei. For \(k\ge 6\), \(\sqrt n\ge p^3\) dominates \(O(p^2)\). Exhaustive check on all \(C_4\)-free graphs of order at most five. |
| Theorem 6.1 | Minimality supplies \(\delta_F>0\); the shore bound \(R=O(p^2)\) is beaten by choosing \(k>2/\delta_F\). |
| Lemma 6.2 | Direct chord check on the five-cycle \(a_i-z_i-z_j-z_k-a_k\). |
| Lemma 6.3 | Cluster graphs on \(n\) vertices have \(\alpha\omega\ge n\), so \(\alpha,\omega\le R\) forces an induced \(P_3\) once \(n>R^2\). |

## Non-claims

- The light-shore obstruction is not a constructed hard owner.
- The Cartesian product \(G_0\square P_3\) remains a \(C_5\)-free realisation of the array pattern.
- A single ultra-cold neighbour can meet the native-degree lower bound; extra interface edges are not forced by \(D_A(z)\ge d\) alone.
- R84 reconstructs a simultaneous tree law and leaves a tester branch; it does not exclude (40.19).
- Theorems 5.1 and 5.2 do not apply to a general \(H\)-free host.

## Refuted shortcuts not reused

- The union test \(\frac12\mu_{T'}+\frac12\mu_{X'}\).
- Purely \(H\)-free exclusion of the sampled matching graph \(M_3\).
- Naive \(q=2\) transfer of a mutually cold bank estimate.
