# Random exclusive-code panels: common-mass inverse theorem

Status: PROVEN quantitative implication under the balanced-hit bin hypothesis. Canonical three-wing placement in general and general EH remain OPEN. This extends [the physical sheet theorem](dot1-unique-code-sheet-canonical-apex.md) to a necessary condition under the ORIGINAL pair law.

Use the same original graph, probability measure, stable floor and stable exchange assumptions as the sheet theorem. Let A,B be disjoint true marker banks outside D, with conditional original laws mu_A,mu_B. Let U subset D have original mass u>0. Fix integers r,c>=2, and assume every y in U hits fractions h_A(y) in [1/(2r),1/r] and h_B(y) in [1/(2c),1/c] of the respective unaltered bank priors. Draw the original planted pair law R by taking y~mu_U then independently drawing one true neighbor from each bank under its conditional hit law. Write q_ab=mu_U(N(a) intersect N(b)), and j=E_R J(a,b) for the actual three-wing integral on D used in the sheet theorem.

Take tau>0, g=K(tau/2)^s/2, epsilon=tau*g/16, and assume mu(D^c)+3/p<=g/4. For every q>=0,
```
R(q_ab<=q)
  <=64 [ rc tau/u + (2q/g)(r+c+(u/tau) epsilon^(-3) j) ].
```

**Proof.** Independently sample r markers with replacement from mu_A and c from mu_B. Define unique-code cells by exactly one hit by POSITION in each list. A position whose label repeats cannot have a nonempty exclusive cell. Thus all nonempty cells still use mutually distinct physical labels where distinct row/column positions are involved in a path. Let L consist of cells restricted to U of original mass >=tau whose pair is light (q_ab<=q).

For each (i,j) in L the proof in the sheet theorem shows that at least g/2 original mass of apices x actually miss a_i,b_j and have n(x,C_ij intersect U)>=epsilon. For each same real x form that graph of good cells, restricted to L. Every edge with original x-graph degree at least two at BOTH endpoints is central in a true three-edge path. Deleting all such edges leaves a star forest: every surviving edge already had an endpoint of degree one. There are at most r+c residual edges. Each deleted edge has J integrand >=epsilon^3 at x for its own pair. Integrating gives
```
  (g/2)|L| <= r+c+epsilon^(-3) sum_{(i,j) in L} J(a_i,b_j).
```
Under the product prior Pi=mu_A x mu_B, the density of R equals the mu_U integral on common hits of 1/(h_A h_B); thus rc q_ab<=dR/dPi<=4rc q_ab. Membership in L implies q_ab>=tau/u. Consequently E sum_L J <= rc E_Pi[1_{q_ab>=tau/u}J] <= (u/tau)j. This expectation is for the original unrestricted random panel, not a resampled favorable panel.

Deterministically the total conditional mu_U mass of the light exclusive cells is at most rc tau/u + q|L|. In expectation it is at least R(q_ab<=q)/64: for fixed y its expected light-hit contribution is r c h_A h_B times the light probability under the two true neighbor priors, times the probability all other sampled positions miss y. The latter is (1-h_A)^(r-1)(1-h_B)^(c-1)>=1/16 and rc h_A h_B>=1/4. Integrate and combine the bounds.

Thus, at polynomial scales, a fixed fraction of pairs with common mass much smaller than approximately g/(r+c) pays a polynomial lower bound on the ORIGINAL integral j, even with no refined income threshold. In particular with s=o(1), K=p^(-o(1)), r,c and 1/u bounded by fixed powers, tau can be taken to be a sufficiently small fixed inverse power (subject to the displayed degree condition). If j is superpolynomially small, common mass cannot generically remain at order 1/(rc): for q<=p^-eta/(r+c) the displayed bound is a polynomial tail, taking tau sufficiently small. This is a lower bound on actual ordinary common mass, not structural alignment and not a lower bound on j in the remaining high-overlap regime.

Missing: use the forced large common mass together with the original weighted ranks to pay approximate alignment, or force simultaneously accessible private arms on the same apex. A balanced bin cannot be substituted for an arbitrary near-full carrier without checking its width, the hit ranges and the source-law comparisons. An actual countermodel to a stronger inference from ordinary redundancy alone is discussed in Dot-3 6ae701b; no counterexample to the full normalized claim is asserted.

Proof from an independent Astra 6.2 Ultra investigation, audited for literal repeated-marker sampling, original planting density and the star-forest count. No Lean compilation.
