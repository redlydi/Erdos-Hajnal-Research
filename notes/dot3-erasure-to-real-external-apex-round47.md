# Adaptive positive erasure buys a real external apex and a broad failed-wing rectangle

**PARTIAL for the strict 110/011 bottleneck.** Combine [Dot-2's adaptive actual guard erasure theorem](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round28-handoff-strict-overlap-and-erasure.md) with an old-rank Hall consequence. The resulting apex is GENUINELY NEGATIVE to both physical guard markers and POSITIVE to the same common-wing donor. It is not the common donor sampled in the erasure law. This supplies one real missing incidence but not the requested two additional hits.

## 1. Inputs in original labels and measure

Use a near-full genuine donor domain \(D\) with \(1-\mu(D)\le p^{-a_0}\) fixed \(a_0>0\). The original owner has \(\mu(N[z])\le y+M\), \(y=1/p\), largest atom \(M\le p^{-(1-o(1))/s}\), and true old matched law and inherited stable floor \(\alpha_u(Z)\ge g(\mu(Z))\), \(g(w)=e^{-\xi}w^s\max(w,y)^\xi\). The two real guard banks are A,B. Each row \(Y\) in the probed donor domain has its genuine old relative hits in those guards at least \(p^{-A_0}\) (and the dyadic hit bins required by S2). More generally if the sampled donor old domain is a genuine subdomain of D of mass at least \(p^{-\beta}\), the proof below may use that conditional law for the source, without changing the near-full D target and without claiming S2 for an arbitrary new source.

Use the actual planted joint law with Y old conditional and literal \(a,b\) drawn independently CONDITIONAL ON Y from their true positive fibers (this is NOT independence unconditionally). The additional real flag J may depend on all labels: write \(B_*=(J,Z_{-J})\) for the retained marker and flag, \(a_*=Z_J\) for the erased one. Assume the PROVED S2 information inequality for that actual law:
\[
          I(Y;a_*\mid B_*)=o(\log p).
\]
The true marker labels are always distinct and in their own actual banks.

## 2. A true Hall kernel from the common donor to a negative-to-retained-guard apex

For each retained state \(b_*=(J,b)\), let \(\rho_{b_*}=\mathcal L(Y\mid b_*)\). It has a bound \(L_{b_*}\mu\) with \(L_{b_*}\) polynomial with probability \(1-o(1)\). Indeed the unflagged actual sampling gives
\[
 R(Y=z,J=j,Z_{-j}=b)\le \mu(z)p^\beta\,\pi_b(b)\,p^{A_0},
\]
where \(\pi_b\) denotes the original conditional bank prior at that retained role. Divide by the actual state probability and sum over its states to obtain \(\mathbb E L_{B_*}\le 2p^{A_0+\beta}\). Discard states of \(L>p^{A_0+\beta+1}\) at probability \(O(1/p)\). This calculation does not pretend the erased label remains independent given the adaptive flag.

Fix a good retained state. Let the actual allowed apex support be \(D\setminus N[b]\), excluding the retained marker's own label as well as all of its literal positive neighbors. Set \(r_0=p^{-(A_0+\beta+3)}\). For any real source set S of \(\rho_{b_*}\)-mass \(>L_{b_*}r_0\), its old mass is \(>r_0\). Trim a real \(T\subset S\) to old mass in \([r_0-M,r_0]\) by whole atoms. The original matched-rank exchange gives \(\mu(N[T])\ge\alpha_u(T)\). Thus the true positive union \(N(S)\) into the allowed target has old mass at least
\[
 g(r_0-M)-r_0-\mu(D^c)-(y+M)\ \ge\ \gamma_p,
 \qquad \gamma_p=\tfrac12g(r_0-M)=p^{-o(1)}
\]
for sufficiently late p. Use target capacities \(\mu(x)/\gamma_p\) there. A finite capacitated Hall network sends all but \(L_{b_*}r_0=O(p^{-2})\) of the real source prior along positive edges from Y to these targets: large source subsets have target capacity ≥1, and all smaller ones can have deficiency at most their own mass. Fill residual failures by independent old \(\mu\), and use that fallback on bad states. This constructs a kernel from \((Y,B_*)\) to an actual label X, NOT depending on \(a_*\), with joint success \(1-o(1)\) of the TRUE bits \(X\sim Y,\ X\not\sim b,\ X\in D,\ X\ne b\). Each \(P(X\mid B_*)\) has pointwise cap at most \((1+\gamma_p^{-1})\mu\).

Data processing for the constructed actual kernel gives \(I(X;a_*\mid B_*)\le I(Y;a_*\mid B_*)=o(\log p)\). Under the independent POSTERIOR product with the actual retained state held fixed, the event \(X\in N[a_*]\) has probability at most \((1+\gamma_p^{-1})(y+M)=p^{-1+o(1)}\); this uses only the old degree cap and the actual X marginal. Binary KL on that event therefore gives in the genuine COUPLED law
\[
 P(X\in N[a_*])
 \le \frac{I(X;a_*\mid B_*)+\log2}{\log(1/[(1+\gamma_p^{-1})(y+M)])}=o(1).
\]
So with probability \(1-o(1)\) the same real X sees the same true common donor Y and misses BOTH original guards. No conditioning on an a-dependent negative filter was inserted into this transport: doing so beforehand could cost \(\log(\deg(Y)/u_Y)\), which can exceed all the claimed information budget.

The proof also works with any fixed additional retained guard exclusion sets of inverse-power old mass, and an erased list of at most \(p^{1-\eta}\) real guards for fixed \(\eta>0\) if their JOINT conditional information about Y is still \(o(\log p)\); in the last step use the union degree bound in the posterior product. This is a conditional interface, not an assertion that the one-flag erasure yields such a longer erased list.

## 3. Broad actual apex stock and an anticomplete failed-wing rectangle

For a fixed actual pair \(a,b\), define \(Q_{ab}=D\cap N(a)\cap N(b)\), and let \(S_{ab}\) be the actual set of x in D outside both actual closed neighborhoods that have a genuine neighbor in \(Q_{ab}\). The above construction proves more than existence of an apex:
\[
     \mu(S_{ab})\ge p^{-o(1)}
        \quad\text{for }1-o(1)\text{ of the ACTUAL planted pair law}.        \tag{2}
\]
Indeed \(E_{a,b,J}D_{\rm KL}(\mathcal L(X\mid B_*,a_*)\Vert\mu)\le
I(X;a_*\mid B_*)+\log(1+\gamma_p^{-1})=o(\log p)\).
True record success gives \(P(X\in S_{ab})=1-o(1)\). For each pair and flag, binary KL of this event gives a lower bound \(P(X\in S_{ab}\mid B_*,a_*)\log(1/\mu(S_{ab}))-\log2\). Two applications of Markov to the failure probability and conditional cost give (2); forgetting the finite flag cannot invalidate a property of the actual pair.

Let \(P_{ab}=D\cap N(a)\setminus N(b)\) and \(R_{ab}=D\cap N(b)\setminus N(a)\). In the strict-overlap setting where the other real required bits have already been paid, no corner forces \(S_{ab}\) to split into rows missing ALL of \(P_{ab}\), or ALL of \(R_{ab}\). At least half the actual stock in (2) is therefore anticomplete to one entire literal exclusive wing. From [the near-full old-rank wing lemma](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-actual-marker-overlap-transport-round46.md#6-near-full-donor-branch-the-two-exclusive-wings-are-real-and-contain-motifs), that wing is of width at least \(\epsilon u_a\) or \(\epsilon u_b\) with high actual pair probability; under atom ordering it holds the fixed justified motifs. The opposite endpoint here is a genuinely broad EXTERNAL apex stock, not the previously sampled common-row donor. The wing may nevertheless be atom-relative and the failed side changes with the actual pair. Old rank has not been paid for a **union** of such wings against one common apex stock. In particular (2) alone is neither an already strict rank contradiction nor a claim that the two exclusive wings meet the same x.

## 4. Honest larger joint interface

If instead a source is a real tuple \((Y_Q,Y_P,Y_R)\) of the three actual desired wing witnesses, the same proof would complete strict overlap, provided that on every true high-probability source subset (after fixing the retained state) the union of **COMMON positive neighborhoods of the entire tuples** into the allowed apex support has old width \(p^{-o(1)}\), that the tuple carries \(o(\log p)\) information about erased guards, and that Hall deficiencies are uniformly o(1). The actual tuple Hall kernel then produces ONE physical x for all wings and pays the true negative guard sign by the same data processing. These hypotheses are NOT the single-coordinate neighborhood union lower bound: they concern intersections within each concrete tuple, and cannot be inferred by adding individual guard capacities. Establishing them or a rank alternative is still the exact unpaid universal step. No Lean compilation or general proof.

