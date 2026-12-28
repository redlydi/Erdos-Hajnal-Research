# R303b — fixed-bank edge-sign NRW for the SINGLE forbidden C7

**PROVEN.** No C8 exclusion, no rotation-free assumption. This strengthens R303 to the same fixed forbidden H=C7 as the external negative EH theorem, even on arbitrary C7-free original hard hosts (not merely the explicit counterexample construction). The other sign remains genuinely separate.

## 1. Certified six-vertex motif

Let F have vertices 0,1,2,3,4,z. The 0–1–2–3–4 path is induced, and z is adjacent to 1,2,3,4, not 0. No other edges. This exact graph has the ordinary Erdős–Hajnal property with some fixed exponent delta_F>0.

Here is the complete dependency chain, checked directly in the primary sources, not an assumption of general EH:

* Nguyen–Scott–Seymour, *Induced subgraph density. VII. The five-vertex path*, https://arxiv.org/abs/2312.15333 (published DOI https://doi.org/10.1112/plms.70133), proves P5 has the EH property.
* Bucić–Fox–Pham, *Equivalence between Erdős-Hajnal and polynomial Rödl and Nikiforov conjectures*, Theorem 4, https://arxiv.org/html/2403.08303, proves equivalence of the individual EH property and viral property. Hence P5 is viral.
* Nguyen–Scott–Seymour, *Induced subgraph density. IV. New graphs with the Erdős-Hajnal property*, https://arxiv.org/html/2307.06455v4, paragraph immediately following Theorem 7.8, explicitly deduces the viral property of precisely F from P5 being viral (the vertex added to a path is adjacent to all old vertices except one end). Consequently F has the EH property. No use of the false conjecture for arbitrary H.

The two actual induced paths in F from 0 to 4 are the length-four path 0–1–2–3–4, and the length-three path 0–1–z–4. In the shorter path, 0z,04,14 are all nonedges; the unused vertices 2,3 do not matter to inducedness.

## 2. Structural matching bound under C7-freeness alone

Take any C7-free G and actual cross matching x_i y_i (1<=i<=n), disjoint shores, with every foreign crosspair a nonedge. Let A,B be the induced shore graphs on aligned indices, k=max(alpha(A),omega(A),alpha(B),omega(B)).

If n<2k the bound below is trivial. Otherwise B has average degree at least n/(2k) by the stable-set bound. Draw two independent uniform B vertices, with replacement. Common-neighbor index set U0 has E|U0|>=n/(4k^2). An unordered pair with at most TWO distinct common B neighbors has probability at most (2/n)^2 of belonging to U0, so its contribution to the expected number of bad pairs is bounded by 2 in total. Delete one endpoint for each bad pair. There is an outcome with

    |U| >= n/(4k^2)-2,

and every distinct pair in U having at least THREE common B-neighbors in the actual original B.

Suppose A[U] contains literal F with roles as above; use matched endpoint labels y_0,y_4 where the subscripts denote their actual F indices.

- If y_0 y_4 is an edge, take the actual length-four A path, the two end rungs, and y_0 y_4. This is induced C7, with 4+2+1=7 edges.
- If y_0 y_4 is a nonedge, select a common B-neighbor whose index differs from both internal labels 1,z of the SHORTER A path. This is possible because there are >=3 actual common neighbors. It also differs from the endpoints. The actual length-three A path, two end rungs, and this induced length-two B path have 3+2+2=7 edges and form induced C7.

All real labels selected for each cycle are distinct; there is no foreign cross chord because the only cross edges of the entire scaffold are matched pairs, and the B internal index was chosen outside the A path. All same-shore chords are absent by literal inducedness of the respective paths.

Thus A[U] is induced-F-free. There is a fixed C_F (depending just on delta_F, after shrinking the exponent if necessary to cover finite small N) such that

    n <= C_F k^{d_F},      d_F=2+1/delta_F.

For example, with the convention max homogeneous>=|U|^delta_F for nonempty F-free stocks, the displayed bound is n<=4k^2(k^{1/delta_F}+2)<=12k^{d_F}. Empty U and n<2k satisfy the same final bound.

## 3. Complete old-price gate for the actual edge sign

On every genuine induced cross-edge matching in a C7-free host, put q_i=(u_{x_i} v_{x_i})(u_{y_i} v_{y_i}), using feasible original unit old prices. At threshold q_i>=z each of the four individual weights is >=z, so both shore homogeneous ranks are <=1/z. Section 2 gives the number of such records <=C_F z^{-d_F}, hence for any fixed integer r>d_F,

    sum q_i^r <= C_r=C_F r/(r-d_F).

Use R301 §3 exactly, with no transfer of measure or prices. For arbitrary precisely fixed disjoint X,Y in a C7-free host, a genuine edge probability W dominated by the original unaries sigma,tau<=D m^{1-Bs}, old singleton floor u_x v_x>=K m_x^s, and original hard tiny atoms, there exists a genuine edge sublaw on the SAME banks, respecting the original unary caps and full AP cap

    Gamma(x,y) <= (m_x m_y)^{1-(B+2r)s},

of mass at least

    min{1/4,K^{2r}/(64(C_r+1)D^2)}.

This is polynomial in p at the original hard scales, uniformly over all atom ages. If W is an original polynomial-mass sublaw, use the normalization/rescaling already proved in R301. The hypotheses allow rerouting on all actual required-sign pairs of the same physical banks; arbitrary extra pair-specific eligibility masks are not covered. The theorem is unconditional under these exact inputs, and does not need full proper-support comparisons.

Complementing gives the NONedge sign theorem on co-C7-free graphs. This does NOT give the opposite sign on C7-free graphs: the R303 complete-minus-diagonal join of two external no-rotation hosts remains C7-free yet has a superpolynomial opposite-sign matching norm, and its R302b dual gives exact first-order stationarity and cold width but violates proper-support optimization.

## 4. General two-length template

The argument is not inherently restricted to C7. If for a fixed ell there is a known EH-certified motif F_ell with two literal induced paths between the same endpoints, of lengths ell-3 and ell-4, DRC requiring at least ell-3 common neighbors in the second shore gives the same polynomial matching theorem on single-C_ell-free graphs. Only the number of internal labels of the shorter path plus one is in fact needed. The known C5 motif handles ell=6 (R301); the explicit certified F above handles ell=7. For arbitrary ell no such motif is assumed or asserted. This is a strategy for valid graph-specific width, not a reinstatement of the general false EH conjecture.

## 5. Audit

The retained real Astra 6.2 MAX barrier-audit lane found the certified F and the two-path construction independently. The coordinator checked the three literature inputs in their primary sources (including the exact six-vertex corollary following Theorem 7.8), all numeric DRC constants, both complete induced cycles and the same-bank original-price mincut dependency. Neither a full original two-sign NRW proof nor Lean formalization of this new matching calculation is claimed. This is a mathematically substantive sign-specific closure for one fixed forbidden graph, not universal NRW. General EH remains independently kernel-refuted.
