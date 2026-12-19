# Follow-up against the final Dot-1/Dot-2 heads: spectral grid conflicts

Read-only updates fetched after the multirole report: [Dot-1 545ea50](https://github.com/redlydi/Erdos-Hajnal-Research/blob/545ea505ae3c63dd079580e24c1e9d495a4d9cce/notes/dot1-final-gap-coherence-and-obstructions.md) and [Dot-2 dac8f9d](https://github.com/redlydi/Erdos-Hajnal-Research/blob/dac8f9d8d076ba8ac7d6a7d19c9576645b14c870/notes/dot2-rank-extraction-handoff-to-dot1.md). The following is a joint cover/conflict statement for their grid; it does not demand a complete signed \(W_q\) quotient. The sampled induced-matching cover estimate in round 11 is independently present in Dot-2's final handoff; use its more refined line-wise spectral factors when available.

**PROVEN.** Use disjoint physical cells \(B_{ij}\), width \(m_{ij}\); test only stable rows and clique columns. Let \(F\) have exactly the actual wrong edges on those tests (a host edge in a row, a host nonedge in a column), without claiming other signs. Work at one chosen real core whenever a rooted guard is used. Assume the relative product inheritance \(P(U)/P(G)\ge (|U|/n)^c\) on the retained cells, \(0<c\le1\). Pick nonnegative unit row and column vectors \(x,y\) and set
\[
 a_{ij}=x_i y_j(m_{ij}/n)^{c/2},\qquad A_*=\sum_{ij}a_{ij}.
\]
The maximum possible \(A_*\) is the spectral norm of the matrix with entries \((m_{ij}/n)^{c/2}\).

For any physical \(F\)-independent \(J\), let \(r_{ij},s_{ij}\) be the stable and clique ratios of the actual retained cell. Row and column signs now hold exactly, hence \(\sum_j r_{ij}\le1\) and \(\sum_i s_{ij}\le1\). Then
\[
 \Phi(J)=\sum_{ij}x_i y_j(|J\cap B_{ij}|/n)^{c/2}
 \le\sum_{ij}x_i y_j\sqrt{r_{ij}s_{ij}}\le1
\]
by relative inheritance and Cauchy–Schwarz. This uses exactly the tested lines, no assumption on diagonal interactions.

Here are two alternatives implied by the same rank algebra.

1. For any requested \(\eta_{ij}\in[0,1]\), a global fractional wrong-cover vector with bank charges \(\le \eta_{ij}m_{ij}/2\) rounds once to actual \(d_{ij}\le\eta_{ij}m_{ij}\). If \(\sum a_{ij}(1-\eta_{ij})^{c/2}>1\), this contradicts inheritance. The exact feasibility oracle is (B) of [round 11](general-eh-round-11.md), now on the row/column wrong graph only.
2. With no such cost assumption, the uniform within-cell prices \(a_{ij}/m_{ij}\) certify \(p(J)\le\Phi(J)\) by the power chord. Or arbitrarily permute the actual within-cell slope increments \(x_i y_j[(\ell/n)^{c/2}-((\ell-1)/n)^{c/2}]\), for which the same pointwise inequality holds. The double-cover Hall identity from round 11 then forces a *single actual line-wrong fractional flow* of total mass at least \((A_*-1)/2\) at each such set of prices, whenever \(A_*>1\). Every bank subfamily inherits the scalar test. Moreover, defining strong pairs by a matching of size at least \(\lceil\gamma\min(m_u a_v,m_v a_u)\rceil\) on those actual tested interfaces gives the same maximal-bank-matching bound, covering row/column cells of aggregate \(a\)-mass \(>A_*-2/(1+\sqrt{1-2\gamma})\) for \(0<\gamma\le1/2\). Untested pairs simply have no wrong edges in \(F\); one cannot call them exact in the host.

For \(R\times C\) equal cells of width \(m\), uniform unit test vectors give \(A_*=\sqrt{RC}(m/n)^{c/2}\). Thus the forced physical conflict structure, or the possibility of a paid exact grid contradiction, starts at the true grid threshold \(\beta>c(1-\alpha)\) when \(RC=n^\beta\) and \(m=n^\alpha\), without paying a complete quotient exponent. A concrete sufficient full-cell budget comes from an actual induced-*bipartite* wrong matching cap \(R_{uv}\) on each tested interface: the full cover is at most \(\sqrt{2R_{uv} e(F[B_u,B_v])}\), so \(\eta_u\) may be taken as the sum of \(\sqrt{2R_{uv}\delta_{uv}m_v/m_u}\) over its **tested line neighbors** only, whenever \(\eta_u\le1\). A bound on induced matchings only on separately sampled rank witnesses is not a full-cell bound; for that situation use Dot-2's sampled spectral factors instead.

**Unchanged open extraction.** This forces conflicts on tested physical lines when the grid score has surplus, not the existence of the grid from arbitrary \(H\). Wrong-line supports do not entail two preassigned signs rooted at one true vertex, guard compatibility on untested lines, or the \(>2/5\) pointwise dense no-triangle fan in Dot-1's new synchronization theorem. Conversely that fan or a genuinely switchable complete system supplies an alternative rank mechanism; neither comes from the forest criterion or the weighted matching merely by renaming roles. No general EH proof.
