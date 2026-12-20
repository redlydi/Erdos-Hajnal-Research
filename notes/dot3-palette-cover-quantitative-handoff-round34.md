# Quantitative handoff: optimize the physical socket cover

See [Round 34](dot3-sparse-theta-and-pivotal-permutation-fans-round34.md) for the actual sparse-theta proof with no Gibbs or target-embedding assumption, the prism-side orientation issue, and the arbitrary-H exact socket hypothesis. The following sharpenings were independently checked after preparing it.

**Palette sizes need not be polynomial for the raw inequality.** In the general socket test with \(d>0\) fixed, write \(s_i=|P_i|\ge1\), \(M=\prod_i s_i\), and \(\delta=\max_{v\in\cup P_i}|N(v)\cap C|/z\), with all symbols as in §5. In each singleton-thinned layer, discard actual cells of width \(<\beta\). They lose at most \(zM\beta\), and the maximal matching cover has at most \(d\beta^{-t}\) actual labels. Thus the singleton layer has width at most \(M\beta+d\delta\beta^{-t}\), for every \(\beta\in(0,1]\). If \(0<d\delta\le M\), choose \(\beta=(d\delta/M)^{1/(1+t)}\), then sum over the actual dyadic trace-size bins:
\[
 \frac{|B_C|}{z}\ \le\ O_d\!\left[\prod_i(1+\log s_i)\right](\delta M^t)^{1/(1+t)} .
\]
When \(\delta=0\) there are no double-touched vertices; when the right-hand side is larger than one use the trivial bound. This uses the original hard rank floor on even the extremely thin real heavy-cell scopes (not a \(p\)-window degree assumption extrapolated there).

In the prism case \(d=2,\delta\le1/p\), so a quantitative untrimmed bound for two true complete stable palettes is
\[
 O\!\left[(1+\log s_1)(1+\log s_2)\right]
       \left[\frac{(s_1s_2)^t}{p}\right]^{1/(1+t)} .
\]
If \((1+\log A)^2[A^{2t}/p]^{1/(1+t)}\le p^{-\epsilon}\) for fixed \(\epsilon>0\), this remains useful even when \(A=\alpha(G)\) is superpolynomial in \(p\). For example \(t\log A \le (\tfrac12-\epsilon')\log p\) and \(\log A=p^{o(1)}\) suffice. No such inequality is guaranteed by the general normalization.

**No union-bound restriction on the number of tested palette pairs.** Let \(J\) be any index graph on \(k\) disjoint actual stable palettes \(S_i\); for each edge of \(J\) the physical palette pair is genuinely complete. Suppose \(|N(S_i)|/z\ge\mu\) uniformly, and all actual edge-pair double-touch widths are at most \(\delta_1\). On a uniform actual label \(v\), form the touched index set \(T_v=\{i:v\in N(S_i)\}\). Its induced \(J\)-edges average at most \(k(k-1)\delta_1/2\), by the physical overlap estimates (no joint coupling). Turán on each \(J[T_v]\) and Jensen give
\[
 \frac{(k\mu)^2}{\alpha(J)}-k \ \le\ k(k-1)\delta_1 .
\]
This handles all index pairs at once; no \(k^2\delta_1=o(\mu)\) union bound is needed. The bound also applies if \(J\) merely records some certified complete interfaces and other signs are unspecified.

If \(J\) is a true pure quotient of inverse-power-wide cells, the old stable-rank witness addition gives \(\alpha(J)\le p^{o(1)}\); choose \(S_i\) maximum independent in each corresponding bank, so \(\mu\ge p^{-o(1)}\) by the true closed-neighborhood rank inequality \(|N[S_i]|/z\ge |S_i|/A\) and the negligible labels themselves. Then \(k=p^\gamma\), \(\gamma>0\) fixed, contradicts the displayed inequality whenever the optimized palette-pair bound gives \(\delta_1\le p^{-\epsilon}\). This recovers the polynomial-\(A\) pure-quotient obstruction without restricting \(\gamma<1/2\), and extends it into the stated superpolynomial-\(A\) window. For approximate tables this argument still needs certified actual complete palette pairs; small global mismatch density alone need not supply them.

The broad-scope \(\Theta_r\) theorem and the socket cover account for opposite geometries. One yields many real rungs in the sparse sign with both individual hard and degree floors; the other pays comparable traces on a **common already physical socket system**. The first unclosed prism step is a sufficiently wide actual switch/double-touch scope after the same mandatory positive conditioning. The first general step remains producing that socket system or an alternative charge for the actual mixed defect. General EH and single-\(C_6\) EH remain OPEN. No Lean compilation.
