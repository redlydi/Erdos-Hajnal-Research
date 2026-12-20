# Fixed-exponent typed root laws on a moving owner

**A normalization tool, not an embedding theorem.** This is a fixed-window refinement of [round 28](dot3-typed-root-normalization-round28.md). The true law of an entire known-EH motif has one fixed width power, even arbitrarily near full width. It is not a law of independently chosen role labels on prescribed separate banks.

Start with the original normalized Q0 of order z0, inverse-degree p0, rank-product P0, y0=1/p0, and inherited powers t0,λ0→0. Let R_i be finitely many graphs with known EH exponents c_i>0; include complements if changing orientation later. Write r_i=|R_i|, r*=Σr_i, and d_i(U) for injective labelled induced-copy count divided by |U|^r_i.

**Uniform count on the old window.** For every fixed K, and each actual U of width ≥p0^-K, d_i(U)≥p0^-D_i for all sufficiently late owners, with D_i independent of K. Take an ambient p0^B-probe with B>K+3/c_i+3. Hypergeometric concentration gives many labels of U, and by raw replay both sample ranks are ≤p0² with probability 1−o(1). Uniformly select m=ceil(p0^(2/c_i+1)) labels of the intersection, whose marginal is a genuine uniform m-subset of U on the event that the intersection is large. It contains R_i with probability 1−o(1) by its EH exponent. Expected number of copies in this uniform subset is at least that probability; double counting bounds d_i(U) below by (1−o(1))/m^r_i, with the harmless finite population factors. The rank/probe estimates depend only on width, so this applies to every such U, not a simultaneous unproven sample statement. A diagonal choice K(p0)→∞ slowly makes all these deterministic inequalities true throughout one window. Put D=ΣD_i.

**Second tilt.** Fix ε>0 and desired degree-floor slope λ*>0. Choose constants C>2+2D/ε and C'>(C+r*)/λ*. On the old window, at width β=|U|/z0 minimize
~~~
(P(U)/P0) (y(U)/y0)^(C't0) · ∏_i d_i(U)^t0 / β^(Ct0).
~~~
At Q0 this is at most 1; the old floors and uniform counts lower bound it by
~~~
β^[ t0(1+C'λ0−C) ] p0^(−D t0).
~~~
For large p0 we have C−1−C'λ0≥C/2. Therefore the selected actual owner Z has width at least p0^(−2D/C)≥p0^-ε. In particular it lies well above the minimization boundary. The original sparse orientation remains sparse, since its max degree relative to Z is at most p0^-1/β. Use ε<1 if needed. The new inverse degree p is between p0^(1−ε) and p0^(1+o(1)), by the upper and lower old degree bounds, and the original size/ranks are still in the subpolynomial-rank regime.

Rewrite the density factors as monotone raw counts in the numerator and exponent (C+r*)t0 on order in the denominator. For actual W⊆Z still in the old window, write w=|W|/|Z|. Comparing with the minimum and using monotonicity of the other factors and y(W)≤y(Z)/w where needed gives EXACTLY
~~~
P(W)/P(Z) ≥ w^(L t0),     y(W)/y(Z) ≥ w^((C+r*)/C'),
Pr(one uniform genuine R_i-copy of Z lies entirely in W) ≥ w^L,
L=C+C'+r* .
~~~
The product-rank inequality gives both individual ones by monotonicity. The degree slope is arbitrarily small FIXED, not o(1) for fixed parameters; the old o(1) floor in Q0 remains available in absolute old coordinates. Every fixed inverse-p-power width relative to Z is eventually inside the chosen old window. For any narrow physical T whose complement is in the window, the same actual copy law has hit probability ≤1−(1−|T|/|Z|)^L≤L|T|/|Z|. No smoothed or diagonal mass is used; there is one literal common-owner law per proper type and the marginal bound has fixed constant L. At widths w≤p^-δ with fixed δ, fixed-power copy mass was already accessible from the old count bound; the improvement is uniform near-full/intermediate width and the linear small-hit estimate. The constant L and new degree slope cannot both independently be made small by this proof.

The old recurrence of ordinary known-EH motifs was used accurately, but earlier selected pivot histories, marked rectangles and actual stocks are not automatically carried over. To combine with such a history, rerun its proof on the chosen owner with the parameters it needs or retain its original carrier. In particular a diagonal law for entire motif copies on one bank does not lower-bound its genuinely role-separated density on a specified Cartesian frame.

**Audit example.** For H=C5, take long alternating lexicographic products of P5 and its complement in p equal sparse components, with depth/log p→∞. All factors avoid C5; since C5, P5 and its complement are prime, a crossing induced copy must use distinct children at its first differing factor. A true pair appearing in one of the opposite repairs has its first differing factor prescribed by that repair and cannot appear in the other, although on every inverse-power scope one can extract a broad full repair product from both types. The example fails rank floors; it tests treating whole-motif abundance as polarized support, not the normalized claim. For a stronger simultaneous-expansion fixture on the same pair of known-EH repairs see [the repair-support note](dot3-full-trace-rank-and-repair-support-expansion-round29.md).
