# Round 27 — exact joint coupling for repeated physical ports on forests

**PROVEN conditional coupling theorem; arbitrary H OPEN.** This handles repeated incidence of a literal role on a forest when appropriate true conditional flow caps have actually been established. It does NOT assume that unary diffusion from Dot3 gives those caps or that pairwise couplings close cycles.

Let fixed finite true role banks \(B_i\) be pairwise disjoint, priors \(\rho_i\) on their actual labels. Let T be a specified forest on indices, each tree edge assigned desired actual sign σ. For each required pair ij suppose a genuine full joint probability \(\pi_{ij}\) on \(B_i\times B_j\) has EXACT marginals \(\rho_i,\rho_j\); a marked successful subprobability \(\pi^g_{ij}\le\pi_{ij}\) supported on actual pairs with required sign, failure mass≤ε_ij; and a genuine uniform capacity \(\pi^g_{ij}(x,y)≤L_{ij}\rho_i(x)\rho_j(y)\). Marks can be chosen by conditional randomization given the actual pair; failed residual coupling may have arbitrary sign and capacity.

**Joint law:** Root each forest component, draw root according to its prior, then for every child use the actual pair conditional kernel given its SAME already chosen parent label (zero-mass parent irrelevant). Components independent. By induction on rooted forest, every actual edge law exactly its given π, every marginal exactly ρ, repeated incidences share the SAME real vertex; mark success along each edge using its conditional successful subkernel. The full joint law of labels does not reduce to independent records per edge.

For any pair i,j in one component, the sublaw restricted to all edges of its unique path succeeding satisfies
\[
 P(X_i=x,X_j=y,\text{path good})\le
 \min_{e\in path(i,j)}L_e\,\rho_i(x)\rho_j(y).
 \tag{F}
\]
Proof: root path at i (tree gluing law invariant under re-rooting since exact marginals, and integrate offpath branches). If one successful edge kernel is bounded by L_e times destination prior, all earlier successful kernels push initial prior to a subprobability dominated by corresponding exact prior (both marginals of each successful law dominated by prior). Likewise later successful kernels push the destination prior to a subprobability dominated by terminal prior. Integrating middle bounded kernel gives (F) pointwise including endpoints. Across two components use independent product (factor1); no assumptions about a cap on failed edges.

For each required non-tree pair ij let δ_ij be ACTUAL wrong-sign density under independent original \(\rho_i\otimes\rho_j\). Then a sufficient condition for real global realization, including all desired actual nonedges, is
\[
 \sum_{ij\in T}\epsilon_{ij}+
 \sum_{ij\notin T}\delta_{ij}
 \begin{cases}
 \min_{e\in path(i,j)} L_e & \text{same component},\\
 1 & \text{different components}
 \end{cases}<1.
 \tag{G}
\]
Use union bound first on all tree failure marks, then non-tree error while all tree edges succeed (a subset of path success). All labels distinct by bank disjointness. Thus arbitrary repeated ports on a forest can be handled without independent per-edge endpoint draws. This also applies to tree of genuine hyperrecords if intersections are exactly one actual variable and compatible conditional marginals; if two variables shared, must enforce SAME JOINT separator law, not separate marginals.

Nonuniform path refinement: if first successful edge kernel bounded by \(L(x)\rho_j(y)\) for given actual source label x, (F) upper bound \(L(x)\rho_i(x)\rho_j(y)\) follows identically. Reverse using last edge if available; integrate actual wrong density with smaller endpoint cap. Then (G) uses genuine weighted pair-error energy, rather than a fictitious uniform cap. Rank-capped Hall from Round26/27 supplies such caps conditional on receiving packet ranks and actual donor prior being in usable range; e.g. on exact local θ-rank minimizer T, for true donor bank A relative mass a>0 and any stable target packet J rank b, low-contact source set L for a J subset of weight j has α(L)≤1−j/2, hence \(\mu_A(L)≤a^{-1}e^{-j/(2\theta)}\). With threshold \(r_0=2\theta \log(1/(a\epsilon))/b\), Hall cap argument splits j/b≤r0 (cost r0) and larger j/b (low source mass≤ε); actual capacity flow mincut deficiency ≤max(γ,r0,ε). Averaging target packet law yields caps at failure O(θ log(1/(aε))/S_B)+γ+ε. This is useful only when real receiving rank S_B large enough, not automatically for p-wide tiny Cartesian banks. Literal Dot3 expected matching support alone gives unary marginal inflation but NOT joint density bound or exact full pair marginals with negligible failure; those remain necessary input here.

## Cyclic return obstruction

For a cycle actual joint law cannot in general be obtained by conditional tree glue. Exact-diffuse token fixture: split three actual banks A,B,C into q≥2 equally weighted token classes; AB and BC positives precisely token equality, CA positives precisely token(C)=token(A)+1 mod q. Each required pair has exact perfect transport with uniform conditional marginal and positive fibers mass 1/q; all two-link paths through a single actual port feasible. Yet no actual positive triangle on these three banks, since equality around AB,BC contradicts shift. A single conditional-kernel composition around a requested cycle must have genuine positive diagonal (return) somewhere; nonzero one-step flows do not guarantee it. This fixture violates full normalized hereditary rank (and is not an EH counterexample); it demonstrates the precise joint input missing from per-edge transport.

Even removing cycles is not sufficient with unary cap only: at fixed q token layers equality interfaces everywhere, all target edge records diffuse and complete support yet any two positive links through one true port land in a triangle, not induced P3. A pair cap bound plus density error as in (G) is what pays the missing chord. Dot3's recent actual induced P3 theorem supplies an independent physical route for its specific atlas without generic pair-cap guarantee.

No full EH proof: the remaining arbitrary-H target needs cycles AND prescribed internal F signs at universally narrow role widths. Top-level score has not yielded the required simultaneous cyclic return or a rank debit in its absence.
