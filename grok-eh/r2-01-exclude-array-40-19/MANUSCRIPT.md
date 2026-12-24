# Round 2 · Exclusion of the simultaneous array (40.19) on the original R35 optimizer

**PARTIAL.** Universal positivity, Strict Overlap, and general Erdős–Hajnal remain open. This note does not replace the original R35 optimizer by LOGCARD or power-Gibbs. It does not declare a conditional lemma to be a full elimination of (40.19).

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
with maximum \(\eta>0\) at \((\mu,u,v)\) on the full vertex set, and with maximum at most zero on every proper induced support. Every comparison below uses this owner.

## 1. Synchronization

Read-only heads, fetched before the attack:

| Branch | HEAD | Latest round read |
|---|---|---|
| `research/grok-general-eh` | `b3ec4a4736d8bab4fc5b0ad15a841625ae454a83` | Round 1 master synthesis |
| `research/astra-general-eh` | `ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b` | R40, array (40.19) |
| `research/dot1-general-eh` | `e9a2c04f3c47340fe1470877223dea6cb79d1051` | R84, simultaneous nearfull tree descent |
| `research/dot3-general-eh` | `b57c2b6d8f94e210ef4d6b7b5b848be17102f7c8` | R151, nearfull nonconvertible Hall |

Imported as already proved, on the original owner unless marked otherwise:

- Astra R35 §1: the score, stationarity (1), the proper-support comparison (2), and the rank/radius floors (3).
- Astra R40: the transported triple test, (40.8), (40.16)–(40.18), and the simultaneous array (40.19).
- Round 1 Cloud 1, Theorem G1 and Corollary G2: heavy-shore exclusion above \(\mu_*(p)=p^{(4-2J_0)/s}\).
- Round 1 Kai, Theorem 1, Corollary 1.1, Theorem 2, and Theorem 3.
- Round 1 Miya, Theorem 2: moderate-range array exclusion for minimal bad \(H\) with \(\delta(H)\le 1\).
- Round 1 Miya, Refutation 3: \(G_0\square P_3\) is \(C_5\)-free whenever \(G_0\) is \(C_5\)-free.

Not imported as R35 theorems:

- Dot-3 R148–R151. R151 is stated on the logarithmic-cardinality power-Gibbs owner. Its Hall theorem is not used here.
- Dot-1 R84 is on the original fixed-prior logarithmic owner, but it produces a native-or-tester alternative. The tester branch remains open, and the direct branch reconstructs a simultaneous tree law of the same kind that R40 already extracts. R84 is audited in Section 7 and is not treated as an exclusion of (40.19).

## 2. The array and the two Round 1 barriers

In the moderate range \(\limsup(s+\xi)\xi\log p<\log 2\), a failed joint test forces, for every fixed \(k\ge 4\), an array of \(n=\lceil p^k\rceil\) triples \((a_i,z_i,x_i)\) with
\[
a_i z_j+\iff i=j,\qquad
z_i x_j+\iff i=j,\qquad
a_i x_j-\quad\text{for all }i,j,
\tag{40.19}
\]
and with both homogeneous numbers at most \(R:=2p^2+2\) on each of the three shores.

Two barriers from Round 1 remain in force.

1. **Matching-cut equivalence.** For matching-cut-free \(H\), the sampled three-shore graph \(M_3(G_0)\) is \(H\)-free if and only if \(G_0\) is \(H\)-free. A purely \(H\)-free homogeneous estimate on the sampled array is therefore full Erdős–Hajnal for that \(H\). Any exclusion must use \(H\)-freeness on the full interfaces \((A,Z)\) and \((Z,X)\), or a quantitative consequence of the R40 homogeneous bound that is already elementary for the host class under consideration.
2. **Light shores.** Theorem G1 excludes a shore only when its original mass is at least \(\mu_*(p)\). The sampling law is dominated by a polynomial multiple of \(\mu\), and that domination is an upper bound. A realized shore of \(n\) labels may have original mass below \(\mu_*(p)\).

The attack below does not close the array for general \(H\). It records four unconditional exclusions, a precise ultra-cold form of the light-shore gap, and the reasons the new R84/R151 descents do not fill that gap.

## 3. Ultra-cold prices force the remaining shores to be light

Kai’s Corollary 1.1 supplies, for every fixed \(C_0\ge 1\), the ultra-cold bounds
\[
u_z,u_x\le p^{-C_0},
\qquad
m_z,m_x\le p^{-(C_0-\xi)/s}e^{\xi/s}
\]
on \(1-o(1)\) of both planted shores, after the R40 preparation and after failure of polynomial joint success.

**Theorem 3.1 (ultra-cold arrays are light).** Fix \(k\ge 4\) and \(J_0=8(k+1)\). Choose \(C_0>2J_0\). Then every array shore whose labels obey the ultra-cold atom ceiling satisfies
\[
\mu(S)
\le
n\cdot p^{-(C_0-\xi)/s}e^{\xi/s}
<
\mu_*(p)
\]
for all sufficiently large \(p\) in the hard limit \(s\to 0\). Consequently Corollary G2 does not apply to the ultra-cold array.

**Proof.** The shore has \(n=\lceil p^k\rceil\) labels, so the mass is at most \(n\) times the atom ceiling. In logarithmic scale the upper bound is \(k-(C_0-o(1))/s\). The G2 threshold is \((4-2J_0)/s\). For \(C_0>2J_0\) and \(s\) small enough that \(ks< C_0-2J_0+4-o(1)\), the first exponent is strictly smaller. The same comparison with the ultra-cold price cap \(U=p^{-C_0}\) shows that the \(n\)-atom ceiling also lies below the G1 threshold adapted to that smaller cap. Ultra-cold prices therefore make G1 silent; they do not enlarge its range. \(\square\)

This is a localization of the remaining gap, not an exclusion. The light-shore obstruction of Round 1 is exactly the ultra-cold regime that Kai’s forcing produces.

## 4. Heavy \(\alpha\)-bounded cores of the full donor stock

Theorem G1 was stated for a shore of the array. The same rank-price comparison applies to any subset of the host.

**Theorem 4.1 (heavy core exclusion).** Let \(W\) be any nonempty vertex set in a hard R35 owner. Assume \(\alpha_{\mathrm{num}}(W)\le R\), \(\max_{z\in W}u_z\le U\), and \(K\mu(W)^s>R U\). Then the floor \(\alpha_u(W)\omega_v(W)\ge K\mu(W)^s\) fails. In particular, on the ultra-cold donor stock with \(U=p^{-C_0}\), every set of original mass larger than the corresponding G1 threshold must have combinatorial independence number greater than \(R\).

**Proof.** Identical to Theorem G1: \(\alpha_u(W)\le\alpha_{\mathrm{num}}(W)\,U\le R U\) and \(\omega_v(W)\le 1\). \(\square\)

**Corollary 4.2 (maximum-mass cores are light).** Let \(Z_{\mathrm{cold}}\) be the ultra-cold part of the donor stock, of conditional mass \(1-o(1)\). Let \(W_R\subseteq Z_{\mathrm{cold}}\) maximize original mass subject to \(\alpha_{\mathrm{num}}(W_R)\le R\). Then \(\mu(W_R)\) is at most the G1 threshold for the cap \(p^{-C_0}\), hence superpolynomially small after \(C_0\) is chosen large.

The R40 sampling law on donors is dominated by \(p^{C_*}\mu\) for a fixed \(C_*\). For \(n=\lceil p^k\rceil\) and \(C_0\) large enough that the core mass is \(p^{-\omega(1)}\) of every polynomial scale, a sample of \(n\) donors misses \(W_R\) with probability \(1-o(1)\). The realized shore therefore lies in the complement of a maximum-mass \(\alpha\le R\) core.

This still does not exclude the array. A sample lying in the complement of \(W_R\) may itself have independence number at most \(R\), provided its labels have sufficiently small total mass. Light shores are exactly such samples. The missing implication is a lower bound on the original mass of an \(\alpha\le R\) sample, or a proof that no such sample can be drawn from the ultra-cold donor law.

## 5. Elementary shore exclusions for sparse host classes

The R40 conclusion already supplies a polynomial homogeneous bound on each shore. For some host classes that bound is incompatible with an elementary independence estimate. These exclusions use \(H\)-freeness of the shore as an induced subgraph of the host. They do not use a homogeneous lower bound for a matching-cut-free unknown \(H\), so they do not collide with Kai’s Theorem 3.

**Theorem 5.1 (triangle-free and co-triangle-free hosts).** Let \(k\ge 5\) and \(n=\lceil p^k\rceil\). If the host is triangle-free, every \(n\)-vertex shore has \(\alpha\ge\sqrt n/2>R\) for large \(p\). If the host is co-triangle-free, every \(n\)-vertex shore has \(\omega\ge\sqrt n/2>R\). In either case the array (40.19) is impossible.

**Proof.** In a triangle-free graph the neighbourhood of a maximum-degree vertex is independent, so \(\alpha\ge\Delta\). Also \(\alpha\ge n/(\Delta+1)\). Hence \(\alpha\ge r\) for \(r=\lfloor\sqrt n\rfloor\), up to replacing the displayed constant \(1/2\) by the exact comparison \(n>(2p^2+2)^2\), which holds for \(k\ge 5\) and large \(p\). The co-triangle-free statement is the complement. \(\square\)

**Theorem 5.2 (\(C_4\)-free and co-\(C_4\)-free hosts).** Let \(k\ge 6\) and \(n=\lceil p^k\rceil\). If the host is \(C_4\)-free, every \(n\)-vertex shore has \(\alpha\ge c\sqrt n>R\) for an absolute \(c>0\) and large \(p\). If the host is co-\(C_4\)-free, every \(n\)-vertex shore has \(\omega\ge c\sqrt n>R\). In either case the array (40.19) is impossible.

**Proof.** In a \(C_4\)-free graph every pair of vertices has at most one common neighbour, so
\[
\sum_v\binom{d(v)}{2}\le\binom n2.
\]
The standard Kővári–Sós–Turán rearrangement gives \(e(G)\le(n/4)\bigl(1+\sqrt{4n-3}\bigr)\) and therefore \(d_{\mathrm{avg}}\le\frac12\bigl(1+\sqrt{4n-3}\bigr)\). Caro–Wei and convexity of \(x\mapsto 1/(x+1)\) give \(\alpha\ge n/(d_{\mathrm{avg}}+1)\ge c\sqrt n\). For \(k\ge 6\) one has \(\sqrt n=p^{k/2}\ge p^3\), which dominates \(R=O(p^2)\). The co-\(C_4\)-free statement is the complement. \(\square\)

**Scope.** Theorems 5.1 and 5.2 exclude the array on hosts that omit \(K_3\), \(\overline{K_3}\), \(C_4\), or \(\overline{C_4}\). They apply in particular when the forbidden graph is one of those four graphs. They do not apply to a general \(H\)-free host: an \(H\)-free graph may contain triangles and 4-cycles as soon as \(H\) is not forced by those configurations. The remaining open hosts are exactly the ones for which no elementary shore bound of this kind is available.

## 6. Minimality saturation and the \(C_5\) path transfer

Let \(H\) be a minimal counter-example to Erdős–Hajnal. Every proper induced subgraph \(F\subsetneq H\) then has an Erdős–Hajnal exponent \(\delta_F>0\).

**Theorem 6.1 (shore saturation).** In the moderate-range array, choose \(k\) large enough that \(c_F n^{\delta_F}>R\) for every proper induced \(F\subsetneq H\). Then each shore contains an induced copy of every such \(F\).

**Proof.** A shore is an induced subgraph of the \(H\)-free host, hence is \(H\)-free. If it omitted some proper \(F\), it would be \(F\)-free, and the Erdős–Hajnal bound for \(F\) would produce a homogeneous set larger than \(R\). \(\square\)

Theorem 6.1 is the existence half of Miya’s Theorem 2. The completion half is available when some vertex of \(H\) has degree at most one: the matching partner of the attachment vertex sees exactly one shore label and realises the missing vertex. When \(\min\bigl(\delta(H),\delta(\overline H)\bigr)\ge 2\), every vertex of \(H\) has degree at least two, and no matching partner can complete \(H-v\). Completion then requires a vertex outside the sampled matching, on the full interface.

The same degree obstruction appears for \(C_5\), even though \(C_5\) has a matching cut. The next lemma records the constraint that \(C_5\)-freeness does impose on the sampled array, and the Cartesian model shows that the constraint is compatible with the array.

**Lemma 6.2 (\(C_5\) induced-path transfer).** Assume the host is \(C_5\)-free and the array (40.19) is present. If \(z_i-z_j-z_k\) is an induced path on the donor shore, then \(a_i\not\sim a_k\) and \(x_i\not\sim x_k\).

**Proof.** If \(a_i\sim a_k\), the five vertices \(a_i,z_i,z_j,z_k,a_k\) form a cycle. The array supplies the four matching and path edges and the non-edges \(a_i z_j\), \(a_i z_k\), \(z_i a_k\), \(z_j a_k\). The induced-path hypothesis supplies \(z_i\not\sim z_k\). No chord remains, so the cycle is an induced \(C_5\). The same argument with the apex shore gives \(x_i\not\sim x_k\). \(\square\)

**Lemma 6.3 (induced paths exist on large shores).** If \(k\ge 5\), then \(n>R^2\) for large \(p\). A graph on \(n\) vertices with \(\alpha\le R\) and \(\omega\le R\) cannot be a disjoint union of cliques, hence contains an induced \(P_3\).

Lemma 6.2 therefore applies to every sufficiently large \(C_5\)-free array. It does not exclude the array. If \(G_0\) is \(C_5\)-free, the Cartesian product \(G_0\square P_3\) realises (40.19) with identical shore graphs, remains \(C_5\)-free, and satisfies the transfer because the endpoints of an induced \(P_3\) in \(G_0\) are nonadjacent. This is Miya’s Refutation 3, now paired with the explicit path constraint. A \(C_5\) exclusion still needs the quantitative R35 data on the full stocks, which are larger than the sampled shores.

The native-degree lower bound \(D_A(z)\ge d=p^{-o(1)}\) does not by itself force those extra interface edges. A single neighbour of mass \(\tau\) and price \(u\) contributes \(\tau/u\) to \(D_A\), and the rational model \(\tau=1/100\), \(u=1/1000\), \(d=1/20\) already meets the degree bound. Extra neighbours are forced only under a further upper bound on \(\tau/u\).

## 7. Why R84 and R151 do not exclude the array

Dot-1 R84 works on the original fixed-prior logarithmic owner. On three banks \(A,Z,X\) with the path tree of positive signs, a nearfull pair of native flows with a common donor marginal produces a simultaneous two-edge law. R40 already produces such a law \(J\) of mass \(p^{-o(1)}\) in the moderate range, and (40.19) is extracted by sampling \(J\). The R84 tester branch remains a genuine terminal: the tester need not land in a prescribed shore and need not create a missing marker–apex edge. R84 therefore reconstructs the array input; it does not contradict the array.

Dot-3 R151 upgrades the foreign branch to a nearfull nonconvertible Hall law, but only after assuming the logarithmic-cardinality power-Gibbs inequality. That inequality omits the R35 radius and activity terms. Local 1 and Miya already recorded the algebraic obstruction to transferring the R150 repair step to R35. The same obstruction applies to R151. No R151 conclusion is used as an R35 theorem in this note.

The two refuted Round 1 shortcuts remain unused: the union test \(\frac12\mu_{T'}+\frac12\mu_{X'}\), and a purely \(H\)-free exclusion of \(M_3\).

## 8. What remains

The following statements are the current boundary of this attack.

1. **General array.** Theorems 5.1 and 5.2 exclude (40.19) on triangle-free, co-triangle-free, \(C_4\)-free, and co-\(C_4\)-free hosts. Miya’s Theorem 2 excludes the moderate-range array for minimal bad \(H\) with a vertex of degree at most one. For a general minimal bad \(H\) with \(\min\bigl(\delta(H),\delta(\overline H)\bigr)\ge 2\), the array is not excluded.
2. **Light shores.** Theorem 3.1 shows that the ultra-cold forcing of Corollary 1.1 places every remaining shore below the G2 mass threshold. Theorem 4.1 and Corollary 4.2 show that every heavy \(\alpha\le R\) core of the full donor stock is likewise impossible, and that samples miss that core. The unexcluded configurations are light \(\alpha\le R\) samples drawn from the complement of that core.
3. **Full interfaces.** Lemma 6.2 uses \(C_5\)-freeness of the host, including the matching edges of the array, but the Cartesian model shows that this constraint is compatible with (40.19). A completion argument for degree at least two needs a full-interface vertex with a prescribed neighbourhood in an embedded copy of \(H-v\). Native degree alone does not produce that vertex.
4. **Global claim.** None of these results is a proof of Strict Overlap, universal positivity, or general Erdős–Hajnal. The simultaneous array (40.19) remains open for general \(H\).

## 9. Verification

The scripts in `checks/` use `fractions.Fraction` for the algebraic comparisons and exhaustive enumeration for the finite graph bookkeeping. They check the ultra-cold mass exponents against \(\mu_*\), the silence of G1 on the ultra-cold ceiling, the triangle-free and \(C_4\)-free independence bounds, the KST cherry count on every \(C_4\)-free graph of order at most five, the \(C_5\) path-transfer cycle, the Cartesian barrier on every \(C_5\)-free graph of order at most four, the saturation gap, and the rational model in which one neighbour supplies the native degree. They do not certify a hard R35 owner, and they do not certify an asymptotic exclusion of the general array.
