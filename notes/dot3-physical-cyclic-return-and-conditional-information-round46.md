# Physical cyclic return and the price of a missing same-apex corner

**PARTIAL.** This does not turn a path into an edge. It gives exact old-label tests for cycles and a quantitative conditional information test for the first overlap, with explicit limitations.

## 1. Cyclic return with actual chords and repeated labels charged

For roles \(1,\ldots,\ell\), each with an actual bank and a specified old conditional probability \(\rho_i\), suppose every cyclic edge has a true successful sublaw with density \(k_i(x_i,x_{i+1})\) relative to \(\rho_i\otimes\rho_{i+1}\), supported on its REQUIRED actual sign. Both marginals of this successful part are dominated by their specified priors (e.g. from exact full transports with marked failure), and assume actual finite density caps \(L_i\). Cyclic indices are interpreted modulo \(\ell\). Define the true product-integral weight
\[
   Z=\int \prod_i k_i(x_i,x_{i+1})\,\prod_i d\rho_i(x_i).
\]
For \(i,j\) define the two actual directed arc kernels \(K_{i\to j},K_{j\to i}\) by integrating out their interior labels. The unnormalized pair marginal of the product is exactly
\[
       K_{i\to j}(x,y)K_{j\to i}(y,x)\,d\rho_i(x)d\rho_j(y).       \tag{1}
\]
This is finite Fubini, not an independence assertion. Thus an immediately sufficient exact criterion for one genuine cycle realization is
\[
 \sum_{\text{all tested pairs }i,j}
      \int_{\mathcal E_{ij}} K_{i\to j}(x,y)K_{j\to i}(y,x)
                               d\rho_i d\rho_j < Z .             \tag{2}
\]
Here \(\mathcal E_{ij}\) consists of their ACTUAL unwanted chord bits and/or actual label equalities. Intended equality of shared endpoints is handled by ONE variable, not by neglecting a collision test; two different roles that draw from the same bank must actually be distinct. For each arc its density is at most \(\min_{e\in\mathrm{arc}} L_e\), by sub-Markov propagation of a bounded middle transition forward/backward under the prescribed dominating old marginals. This gives a simpler sufficient bound using actual pair error densities. If priors are p-wide conditional original measures, equal-label error is \(p^{-\omega(1)}\) under polynomial caps. The same-bank wrong ADJACENCY bill is separate and generally not negligible.

In a return-zero example, exact unary marginals do not imply \(Z>0\). The equality/equality/shift token example from [Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1fa831688331afe7904c44e6f92301bd9f50e5eb/notes/dot2-round27-forest-coupling-and-cyclic-return.md) has \(Z=0\) already on the true supports, although each arc works separately.

## 2. Two real reversible returns: lower bound without a mixing claim

A useful noncommuting case: let U and V be two possibly different actual successful path operators, ending on the SAME old bank/prior. Reverse each by its adjoint in the specified Hilbert spaces, with distinct copies of interior role labels in the roundtrip calculation. Then \(A=UU^*, C=VV^*\) are positive semidefinite sub-Markov kernels on that terminal space (interchange direction of U,V if needed). Put \(a=\langle1,A1\rangle\), \(c=\langle1,C1\rangle\). If \(a,c>0\), PSD Cauchy implies \(A\succeq (A1)(A1)^*/a\) and its dual. Trace positivity against PSD operators gives
\[
      \operatorname{tr}(AC)\ge \frac{\langle A1,C1\rangle^2}{ac}
                        \ge \frac{(a+c-1)_+^2}{ac}.             \tag{3}
\]
The last step follows from \(0\le A1,C1\le1\) and pointwise product ≥sum minus one. For lossless exact marginals, \(a=c=1\) and return ≥1, regardless of commutation. The same path on both arcs has the squared overlap bound directly by Cauchy. These are genuine positivities on actual weighted role laws and apply before conditioning on an actual closed record. Additional unwanted chord/collision events must still be paid by (2). In an arbitrary demanded short cycle the two arcs need not have this reversible construction, and inserting a roundtrip changes the demanded edges. It cannot certify the original cycle.

## 3. What quantitative transport domination would buy in old rank

One checkable rank-to-return interface, not currently supplied by the known upper-cap flows: take true disjoint A,B and a full exact-marginal positive coupling \(\pi\) whose support is the true positive relation. Suppose for ALL such edges
\[
  \pi(x,y)\ge \kappa\,\frac{\rho_A(x)\rho_B(y)}{\max(u_x,u_y)}.    \tag{4}
\]
For actual \(U\subseteq A,V\subseteq B\) of relative masses \(c_U,c_V\), sample independent true stable packets with equalized expected original ranks \(b_U,b_V\). Deleting the cheaper old u endpoint of each true cross edge costs in expectation at most \(b_U b_V\pi(U,V)/(\kappa c_U c_V)\). Thus if \(b_U+b_V\ge1+\Delta\), the old stable cap forces
\(\pi(U,V)\ge\kappa c_U c_V\Delta\), since \(b_U b_V\le1\). This is a true vertex charge.

For example, consider the centered second singular pair \(f,g\) of the conditional transition with singular value \(\sigma>0\), normalized in their old priors and bounded \(|f|,|g|\le M_0\). (If the joint density is bounded by L, conditional Cauchy gives \(M_0\le\sqrt L/\sigma\).) Each positive/negative threshold shore at thresholds \(t\in[-1/(4M_0),1/(4M_0)]\) has at least \(1/(4M_0^2)\) mass since \(E f^+=E f^-\ge1/(2M_0)\), dual for g. Coarea and \(E_\pi(f-g)^2=2(1-\sigma)\) give a t with
\[
 \pi(f>t,\ g\le t)\le 2M_0\sqrt{2(1-\sigma)} .
\]
If all such shore pairs have old inherited rank sum \(b_U+b_V\ge1+\Delta\), the lower transport test forces \(1-\sigma\ge c\kappa^2\Delta^2/M_0^{10}\). This would rule out exact or sufficiently near token separation in this hypothesis class. It is not a real proof of mixing for narrow exact banks: usual Hall flows only give an UPPER cap, and an actual edge can be unusable in any lossless full transport when a Hall cut is tight. Even a small positive gap pays long-time mixing, not a demanded fixed short arc.


### Centered-mixing certificate, and a connected zero-return guardrail

For lossless actual-edge kernels write \(K_i=P_i+T_i\), where \(P_i\) takes the mean to the constant function on the source space and \(T_i\) is the centered part. Exact marginals make all mixed products with a single adjoining centered factor vanish. Thus
\[
  Z=1+\operatorname{tr}(T_1\cdots T_\ell),\qquad
  |Z-1|\le \sqrt{(L_i-1)(L_j-1)}
                      \prod_{e\notin\{i,j\}}\|T_e\|_{\rm op}
\]
for any two differentiated edges i,j. The trace bound is cyclic Hilbert–Schmidt Cauchy with all other factors bounded in operator norm; exact marginal normalization gives \(\|T_i\|_{\rm HS}^2\le L_i-1\). These identities also work for exact full kernels obtained by adding failed residual couplings. If \(L_i'\) are the full caps, subtract \(\sum_i\epsilon_i\min_{e\ne i}L_e'\) from this lower bound to bound the all-successful return: cut the cycle at a failed edge of mass \(\epsilon_i\) and use the actual cap on its complementary arc. One can complete any residual by its true product normalized by its total mass, preserving the old marginals and giving residual density cap \(1/\epsilon_i\) when the mass is positive. Other unwanted signs still pay separately by (2).

Strictly subunit centered norm, or even a fixed positive gap, does not itself meet this quantitative condition. Take 3 actual banks on \(\mathbb Z/q\), q≥5, with uniform priors. Positives along A→B and B→C have increment 0 or 1, and along C→A increment 1 or 2. Use probability 1/2 for each allowed increment. All three pair incidence graphs are connected 2-regular bipartite graphs, with **all** their real edges carrying mass; their centered norms are \(\cos(\pi/q)<1\) by the Fourier eigenvalues of two consecutive shifts. Yet the sum of the three increments is an integer in [1,4], never 0 modulo q: there is no true positive triangle and \(Z=0\). At q=5 this even has an absolute fixed gap; as q grows it is p-sparse with an inverse-polynomial gap if p=q. Making stable actual clones keeps the counterexample and can make atoms tiny. This is not a normalized-optimizer counterexample; it separates the correct trace threshold from arguments using only support connectivity or some spectral gap. In the actual normalized problem the lower-domination rank criterion above would need to earn a sufficiently strong bound AT THE FIXED requested length, not only convergence after a long substituted route.

## 4. Conditional information is exact for the first strict overlap

Fix one true apex x and its actual doubly-off neighbor stock under the two ONE-hit probes. Let \(P_{ab}\) be the actual conditional code law there (when nonempty) with marginals \(r_a,s_b\). For three independent draws from THIS SAME actual neighbor stock the \((a,b'),(a,b),(a',b)\) corner probability is exactly
\[
                \sum_{ab}P_{ab}(r_a-P_{ab})(s_b-P_{ab}).       \tag{5}
\]
The conditions \(a'\ne a,b'\ne b\) are the true forbidden bits, not an independent old marginal replacement. If (5) is zero, the support is a star forest. Its component C is known from EITHER coordinate, and conditional on C one coordinate is constant. Thus
\[
                         I(A;B\mid x)=H(C\mid x).              \tag{6}
\]
If both conditional coordinate atom caps are ≤η, every such component has mass ≤η, so no-corner costs ≥\(\log(1/\eta)\) of SAME-apex conditional information. For a quantitative converse, let \(0<\delta<1\). On the bad event where \(P_{ab}/r_a\ge\delta\) or \(P_{ab}/s_b\ge\delta\), relative density \(P_{ab}/(r_as_b)\ge\delta/\eta\). The negative log-density expectation under P is at most \(1/e\), from \(u\log(1/u)\le1/e\) integrated against the product marginals. Thus that event's true mass is at most
\[
                       (I(A;B\mid x)+1/e)/\log(\delta/\eta).
\]
If I is at most \((1-\varepsilon)\log(1/\eta)\), with fixed ε>0 and η→0, fixed δ gives a positive fraction of good pairs. For polynomially many physical codes (≤\(p^D\)), discard coordinate masses below \(p^{-D-2}\), costing at most \(2p^{-2}\). On the remaining good pairs both factors in (5) are at least \((1-\delta)p^{-D-2}\); hence actual corner probability is a fixed positive multiple of \(p^{-2D-4}\). Conditional norms and caps matter here: the [full-grid polarity obstruction](dot3-polarity-full-grid-unliftable-fixture-round46.md) has independent OLD coordinates and near-uniform averaged coordinates, but SAME-apex information \(\log(q-O(1))\), exactly at (6)'s barrier. No result here bounds it below that from old degree alone.

**Status:** exact positive criteria and explicit limits; no proof that an arbitrary normalized H-free owner meets the required chord or conditional information conditions. No Lean compilation.

