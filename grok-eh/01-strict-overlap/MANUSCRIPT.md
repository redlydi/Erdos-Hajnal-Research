# Strict Overlap and the universal positivity gate

**PARTIAL.** Universal positivity, Strict Overlap, and general Erdős–Hajnal remain open. This note does not replace the original R35 optimizer by a logarithmic-cardinality, Gibbs, or fixed-reference surrogate.

The original objective on a finite graph is
\[
\mathcal L(\lambda;u',v')
=
s H(\lambda)
+
\mathbb E_\lambda\log(u'v')
-
\xi\log y_{\operatorname{supp}\lambda}(\lambda),
\]
with maximum \(\eta>0\) at \((\mu,u,v)\) on the full vertex set, and with maximum at most zero on every proper induced support. All comparisons below use this owner.

## 1. Synchronization

Read-only heads, fetched before the attack:

| Branch | HEAD | Latest round read |
|---|---|---|
| `research/dot1-general-eh` | `466c12693ad6960b158f01e5a7dae7bbcb88832c` | R83, past the R82 snapshot named in the launch note |
| `research/dot2-general-eh` | `c55babbb21dccf959f87891b66cedc0208049362` | R67 |
| `research/dot3-general-eh` | `0dc4cddc9694062481eb2f35be2382ed4c95d70c` | R150 |
| `research/astra-general-eh` | `ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b` | R40 |

Imported as already proved, on the original owner unless marked otherwise:

- Astra R35 §1 and (3): the score, the rank floor \(\alpha(T)\omega(T)\ge K\mu(T)^s\), and the radius floor.
- Astra R35 Theorem 4, on the stabilized copy class: if \(b_L\ge 2t\), the averaged planted integral is at least \(p^{-J_0}\). The R35 handoff records this as the base result. The remaining R35 obligations are the low-income range and part of the one-thin range.
- Astra R36–R39: the planted cut, the moderate-range income test, and the original-price joint tests.
- Astra R40: the joint transported test, (40.8), (40.16)–(40.18), and the simultaneous array (40.19).
- Dot-3 R62 §1: the distinct-label fingerprint from the original radius floor.
- Dot-1 R83: a prescribed-direction splitter on actual positive native edges. The same note states that the named bank and the same-context eligibility are not obtained.

Not imported:

- Dot-3 R148–R150. Those rounds work at the logarithmic-cardinality power-Gibbs owner. R150 states that the R35 owner does not supply the Gibbs premise.
- Any matching certificate for an arbitrary forbidden graph. Dot-2 R41 and Dot-3 R62 leave that certificate open.

## 2. The three R40 obstructions

Astra R40 leaves exactly three gaps.

1. In the moderate range \(\limsup(s+\xi)\xi\log p<\log 2\), exclude the simultaneous array (40.19) together with the quantitative obstruction on the actual owner, or force a homogeneous set of size \(c n^\gamma\) on one shore.
2. Outside that range, the sampled-side cut and the restrictions in (40.8) can have too little stable income.
3. The arbitrary two-cofiber gate asks for native mass at least \((pD)^{-C}\) uniformly in a density ceiling \(D\) that may be superpolynomial.

The attack below does not close these gaps. It adds one exclusion theorem, one sharp mass obstruction, and an audit of the constants on which the gaps depend.

## 3. Audit of the R40 constants

The finite packing algebra is consistent with the printed factors.

- There are seven ceilings in (40.2). Dual rounding at \(1/7\) gives \(\min\mathcal C\le 7L\).
- The common terminal partition and the half-mass renormalization give \(L(\mu_X)\le 4F\).
- Theorem 40.3 uses \(h\le 28 p^{-D_*}\). This is \(7\times 4\), the cover factor times the partition factor. The printed constant is the correct product.
- In (40.7), \(d\le f/2\) produces the factor \(2\).
- The rectangle inequalities (40.9)–(40.10) follow from \(b_z c_z\le\varepsilon u_z+\delta\min(b_z,c_z)\) by dividing by the smaller mass.

Three corrections are required before the later sections are quoted.

**Rank denominator.** After (40.18), R40 says that both transition matrices have rank at least \(p^{D_*-o(1)}/252\) when less than half the mass of (40.13) lies on the price alternative. The direct comparison is
\[
\frac g2\le \sqrt{h\cdot\operatorname{rank}},
\qquad
h\le 28 p^{-D_*},
\]
hence
\[
\operatorname{rank}\ge \frac{g^2}{4h}\ge \frac{p^{D_*-o(1)}}{112}.
\]
The constant \(252\) is a safe replacement for \(112\), and it is not derived in the text. The exclusion arguments below do not use either denominator.

**Shore notation in §5.2.** The heavy set is written
\[
C=\{z\in X:G_Z(z)\ge M\nu_z/2\}.
\]
The marginal under discussion is the marker–apex projection on the apex stock \(X\). The set should be the heavy apices of that projection. The subsequent mass bound is the correct assembly of R35 (20):
\[
\frac M2\sum_{x,z\in C}\nu_x\nu_z\mathbf 1_{zx+}
\ge
\frac{M\,\mu(X)^{s/\xi}}{2ep}(M/4)^{2+s/\xi}.
\]
The displayed inequality is the one used to force the diagonal mass below \(p^{-J_0}\).

**Status line of §5.** Theorem 40.3 is conditional on the stabilized R36 planting and on failure of polynomial joint success. The section title “unconditional implication” overstates the quantifiers. The round header, which says PARTIAL, is the accurate label.

The two audit examples in the R40 audit note match their budget arithmetic. In the history-ceiling example the exact price ratio in (40.11) is \(1/(2c)\). Both examples fail positive full optimality, so neither is a hard-owner counterexample.

## 4. Income arithmetic on the planted stocks

R40 compares fixed relative restrictions \(S\) of the exterior stocks by
\[
-\log b_S^*\le t(\xi+Ls)\log p+O\bigl(t\log(2+H_*\log p)+t\bigr).
\]
The preparation exponent \(L\) and the list exponent \(H_*\) are fixed before the limit. The hard limit includes \(s/\xi\to 0\) and \(t\sim\xi\). Therefore
\[
t\,Ls\log p
=
L\cdot\frac s\xi\cdot\bigl(t\xi\log p\bigr)\cdot\bigl(1+o(1)\bigr).
\]
Inside (40.15), \(t\xi\log p\) stays bounded, and the preparation term tends to \(0\). The printed reduction to \(t\xi\log p+o(1)\) is valid. There is no extra gap, inside (40.15), between that hypothesis and the income estimate actually used in Theorem 40.3.

Outside (40.15) the same estimate does not force \(b_S^*>1/2\). On a subsequence with \(\limsup t\xi\log p\ge\log 2\), the flat incomes of two fixed relative restrictions can sum to at most \(1\). Then (40.13) supplies no positive two-edge mass, and (40.8) can hold with a left side smaller than \(1\). Strengthening the floor from \(\mu(S)^t\) to the active-mixture form (40.1) does not repair this: the stocks still have absolute mass \(p^{-o(1)}\), and the radius term does not create a fixed positive income once \(t\xi\log p\) is large.

R35 Theorem 4 closes a different range. On the stabilized class, \(b_L\ge 2t\) already gives polynomial planted mass. Every R40 failure on that class therefore satisfies \(b_L<2t\). This does not empty the unrestricted range, because \(b_L<2t\) constrains \((\xi+Ls)\log p\), while (40.15) constrains \(t\xi\log p\). The two conditions are independent on the hard-limit scale.

## 5. A rank-price exclusion on one shore

The original floor is the R35 product bound, not a homogeneous-number bound:
\[
\alpha_u(S)\,\omega_v(S)\ge K\mu(S)^s,
\qquad
K=e^{-\xi}p^{-\xi}.
\tag{G1}
\]
The clique budget gives \(\omega_v(S)\le 1\). If \(S\) has independence number \(\alpha_{\mathrm{num}}(S)\) and every label of \(S\) has stable price at most \(U\), then
\[
\alpha_u(S)\le \alpha_{\mathrm{num}}(S)\,U.
\tag{G2}
\]
The same comparison with the complementary prices bounds \(\omega_v(S)\) by the clique number times the largest clique price.

**Theorem G1 (shore exclusion).** Let \(S\) be a nonempty shore of an array (40.19), or any subset of such a shore. Assume
\[
\alpha_{\mathrm{num}}(S)\le 2p^2+2,
\qquad
\max_{z\in S}u_z\le U,
\]
and
\[
K\mu(S)^s>(2p^2+2)U.
\tag{G3}
\]
Then (G1) fails on \(S\). Consequently no hard R35 owner contains such a shore.

**Proof.** By (G2) and \(\omega_v(S)\le 1\),
\[
\alpha_u(S)\,\omega_v(S)\le (2p^2+2)U.
\]
The hypothesis (G3) makes the right side strictly smaller than \(K\mu(S)^s\), contradicting (G1). Restriction to a subset can only decrease both homogeneous numbers, so the same comparison applies to any subset on which the price cap and the mass lower bound survive. \(\square\)

**Corollary G2.** Fix \(k\ge 4\) and \(J_0=8(k+1)\), as in R40 §5.2. Suppose a shore \(S\) of the resulting array satisfies
\[
\max_{z\in S}u_z\le p^{-2J_0}
\qquad\text{and}\qquad
\mu(S)\ge \mu_*(p),
\]
where \(\mu_*(p)\) is any quantity with
\[
K\mu_*(p)^s\ge p^{3-2J_0}
\]
for all sufficiently large \(p\). Then (G3) holds eventually, because \(2p^2+2\le p^3\) and \(p^{3-2J_0}\to 0\) while the right side of (G3) is at most that quantity. Such a shore is impossible on the hard owner.

A concrete choice is
\[
\mu_*(p)=p^{(4-2J_0)/s}.
\tag{G4}
\]
Indeed \(K=p^{-o(1)}\) and \(\mu_*(p)^s=p^{4-2J_0}\), so \(K\mu_*(p)^s=p^{4-2J_0+o(1)}\), which dominates \(p^{3-2J_0}\). Since \(s\to 0\) and \(J_0\ge 40\), the threshold (G4) is smaller than every fixed inverse power of \(p\).

**Where the price cap comes from.** On the good donor set of (40.16), R40 gives \(u_z\le p^{-2J_0}\). The exceptional donor mass is \(o(1)\), and the inverse-polynomial part of that exception is \(p^{-7J_0+o(1)}\). For \(n=\lceil p^k\rceil\) samples, the union bound removes the inverse-polynomial exception. The remaining \(o(1)\) exception need not be inverse polynomial: the proof that the low-degree mass \(q\) tends to zero does not give a rate. Deleting the bad samples leaves an array of size \(n(1-o(1))\) as soon as the bad sampling probability tends to zero. Homogeneous numbers only decrease on the retained shore. The mass hypothesis in Corollary G2 must be checked on that retained shore.

## 6. The light-shore obstruction

Theorem G1 does not exclude every array (40.19). The missing input is a lower bound on the original mass of a shore.

The hard atom ceiling is \(\max_i m_i\le p^{-(1-o(1))/s}\). Any set of \(n=\lceil p^k\rceil\) labels therefore has mass at most
\[
n\max_i m_i\le p^{k-(1-o(1))/s}.
\]
For the exponents in Corollary G2 this upper bound is still far above \(\mu_*(p)\), because
\[
\frac{4-2J_0}{s}
<
k-\frac1s
\]
once \(2J_0-4>1\). A shore whose mass is comparable with the atom-ceiling maximum is excluded by Corollary G2, provided the price cap holds on that shore.

The sampling law does not force the mass up to that maximum. R40 dominates each shore law by \(p^{C_*}\mu\) for a fixed \(C_*\). Domination converts sampling mass into original mass only after a lower bound on the sampling mass of the realized shore. A set of \(n\) distinct labels can carry arbitrarily small sampling mass if the law is spread over a much larger support, and the original atoms on those labels can be far smaller than the global atom ceiling. In that case \(\mu(S)<\mu_*(p)\), the floor \(K\mu(S)^s\) falls below the combinatorial cap \((2p^2+2)p^{-2J_0}\), and Theorem G1 does not apply.

This is the sharp remaining obstruction on the moderate-range array:

> After the R40 preparation, a failed joint test may still produce an array (40.19) in which every shore of \(n=\lceil p^k\rceil\) labels has original mass below \(\mu_*(p)\) in (G4), while the homogeneous numbers stay at most \(2p^2+2\) and the good donors obey \(u_z\le p^{-2J_0}\).

No hard owner realizing this array has been constructed. The obstruction is a gap in the exclusion, not a counterexample to Erdős–Hajnal. The general \(H\)-free lower bound \(\exp\bigl(c\sqrt{\log n}\bigr)\) does not close it: for \(n=p^k\) that quantity is \(p^{o(1)}\), while the encoding permits homogeneous numbers up to \(2p^2+2\).

The fingerprint itself must keep the factor \(ep\). With \(w=(Dn^3)^{-1}\) and \(\lambda=0\), the recorded list has length on the order of \(ep\log(1/w)\), which is larger than \(p\) and smaller than \(p^2\). Omitting \(ep\) produces a false list length on the order of \(\log p\). The printed bound \(R\le p^2\) is valid for small \(\lambda\); the limit \(\lambda\to 0\) does not by itself improve the list length to \(O(\log p)\).

## 7. The unrestricted range

Outside (40.15), two mechanisms remain unavailable.

- A sampled-side cut of native cost at most \(4p^{-D_*}\) need not violate the stable budget, because the flat income of a fixed relative restriction can be smaller than \(1/2\).
- On a transported cut, (40.8) is an upper bound on a left side that may already be smaller than \(1\). The inequality can hold with a positive low-degree mass \(q'\).

Dot-1 R83 attaches a directed splitter to a positive native edge, with ordinary output unary controlled by the input density. The splitter need not land in the prescribed apex stock, and it does not raise the flat income of the R40 cut. It does not close (40.8).

The remaining unrestricted statement is therefore the same comparison R40 isolated, now restricted by Section 4 to the low-income range \(b_L<2t\) on the stabilized class: either produce a strict original-score improvement from the sampled cut or from (40.8) using the full bound (40.1), including the active mixture and the opposite-price gain, or exhibit a hard owner on which those tests pass.

## 8. The two-cofiber gate

Dot-3 R62 defines \(G(C)\): for every \(D\ge 1\), every reached cofiber pair, and every real mincut trim supporting a weak sign law dominated by \(D\mu\), the native maximum is at least \((pD)^{-C}\), or the original optimizer is strictly contradicted. Theorem 62.1 proves \(G(C)\) only under an either-shore homogeneous certificate on matched arrays. That certificate is not available for arbitrary \(H\).

A bound proved only for \(D\le p^A\) does not imply \(G(C)\). The grade transfer in R62 (62.5) produces density ceilings \(D(a)=2h\exp\bigl(d(h-1)\bigr)L a^{-Es}\), which can be superpolynomial. The planted R40 shores have polynomial density, so the superpolynomial quantifier is stronger than the planted problem. Even a proof of \(G(C)\) would not by itself prove Strict Overlap: the planted obstruction is the three-shore array (40.19) and the income test (40.8), while \(G(C)\) is a two-bank native lower bound used for narrow-role replay.

Dot-3 R150 gives a native-or-foreign alternative at the logarithmic-cardinality owner. It is not a proof of \(G(C)\) on the R35 owner, and its foreign branch is not a direct return on the prescribed banks.

## 9. What remains

The following statements are the current boundary of this attack.

1. **Moderate range.** Theorem G1 and Corollary G2 exclude every array shore that obeys the R40 homogeneous bound, the (40.16) price cap, and the mass threshold (G4). The unexcluded arrays are exactly the light shores of Section 6. A proof that the R40 sampling law puts mass at least \(\mu_*(p)\) on one shore would close the moderate range. No such mass bound is proved here.
2. **Unrestricted range.** The income comparison still requires either a stronger original-score test than the flat floor, or a hard-owner example in which (40.8) and the sampled cut both survive.
3. **Two-cofiber gate.** \(G(C)\) remains open for superpolynomial \(D\) on the original owner.
4. **Global claim.** None of these partial results is a proof of Strict Overlap, universal positivity, or general Erdős–Hajnal.

## 10. Verification

The scripts in `experiments/` use `fractions.Fraction` for the algebraic identities and exact rational witnesses. They check the cover factor \(7\), the product \(28\), the rectangle division, the audit price ratio \(1/(2c)\), the fingerprint factor \(ep\), the income identity under (40.15), the threshold comparison (G4), and the separation between polynomial and superpolynomial density ceilings. They do not certify the asymptotic extraction of the planted stocks.
