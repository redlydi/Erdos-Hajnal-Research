# Localization attempt without Strict Overlap

**Status: PARTIAL.** One original-owner distinction lemma is proved under explicit hypotheses. Balanced pair-tester alignment remains possible and is realized by a finite weighted configuration. Guard-word localization is only partial. No Strict Overlap claim, no general EH claim, no LOGCARD/Gibbs substitution as original-optimizer closure.

Read-only sources, via `git show`:

- Dot3 R150, arbitrary-prior native-or-paid-exterior descent
- Dot2 R67 handoff and tagged significant splitter gadget
- Dot1 R83 prescribed-direction splitter; Dot1 R82 original-rank synthesis
- Dot3 R143 relative Hardy / common-cofiber re-entry

The original owner throughout is the Astra R35 physical graph: positive probability \(m=\mu\), original feasible prices \(u,v\), sparse positive row cap \(1/p\), hereditary rank floor, and original score. Width-credit at a descent node is the original R83 form, not a transplanted power-Gibbs comparison.

---

## 1. Unpaid implication, stated uniformly

All cited branches produce testers or splitters, and all leave the same localization gap.

| Source | What exists | What is unpaid |
|---|---|---|
| Dot2 R67 | Significant group tester \(z\) with two literal sign cells of polynomial \(m\)-width, attached to a rounded weak-pair group | \(z\) need not distinguish the same marked pair \((x,a)\), may be foreign to the history word, and both sign wings may sit in one shore |
| Dot3 R150 | Native warmth, width credit, rank drop, or a paid foreign tester on the same weak tag | The foreign tester lies outside the prescribed banks; the second endpoint sign is free, so the tester may be a common blocker rather than a distinguisher |
| Dot1 R83 splitter | Directed splitter of every positive native edge, ordinary unary \(\le 64Dm\) | The splitter distinguishes that positive pair by definition, and need not land in the named bank or satisfy the history guards |
| Dot1 R83 original descent | Native-or-tester alternative on the original owner | A tester may be foreign or an unboosted self-tester; native conversion of an opposite-bank tester changes the old partner |
| Dot1 R82 | Splitters paid at original prices; one obscure named bank | None of the receipts is forced into the required bank at the same history |
| Dot3 R143 | Common-cofiber discriminator on one stock | Distinct pinned cofibers \(X_h,Y_h\) are outside the Hamming argument |

The present note attacks that gap on the original owner. It does **not** assume Strict Overlap.

---

## 2. Exact statement of the new lemma

Work at one actual original-owner history. Let \(X,Y\) be disjoint nonempty shores, \(B=X\cup Y\), and let \(f\) be a normalized weak ordered-pair law on \(X\times Y\) with shore marginals \(\pi_X,\pi_Y\). Write \(\mu_X,\mu_Y\) for normalized original \(m\) on the two shores, and \(\mu_B\) for normalized \(m\) on \(B\). Let \(\beta=1/8\).

**Node hypothesis (original R83 width credit).** The current node is a no-width-step node: for each shore \(i\in\{X,Y\}\) and every proper nonempty \(C\subset X_i\),
\[
\pi_i(C)<\mu_i(C)^\beta.
\]
Consequently, as in R83 §1, every shore subset satisfies
\[
\pi_i(C)\le\mu_i(C)^\beta,\qquad
\pi_i(C)\ge 1-\bigl(1-\mu_i(C)\bigr)^\beta\ge\beta\,\mu_i(C).
\]

**Tester hypothesis.** A tester \(z\) is drawn from a law \(Q\) that is independent of the actual weak pair \((x,y)\) given the two shores. The tester is significant \(m\)-mixed on the union: both literal sign cells of \(z\) in \(B\) have \(\mu_B\)-width at least \(t\), with \(0<t\le 1/4\).

**Distinction.** \(z\) distinguishes \((x,y)\) when the two literal signs differ.

### Lemma L (pair-conditioned distinction dichotomy)

Under the node and tester hypotheses, exactly one of the following holds.

1. **Monochromatic-shore distinction.** At least one shore is \(t\)-monochromatic for \(z\): one sign cell on that shore has \(\mu\)-width \(<t\). Then
   \[
   \Pr\bigl(z\text{ distinguishes }(x,y)\bigr)\;\ge\;\beta t.
   \]
2. **Both shores mixed.** Both shores have both \(z\)-sign cells of \(\mu\)-width \(\ge t\). Write \(\gamma=\Pr(z\text{ distinguishes }(x,y))\). Then either \(\gamma\ge\beta^2 t^2\), or the weak law is \(\beta^2 t^2\)-aligned with the cut of \(z\):
   \[
   f\bigl(\{(x,y):\operatorname{sign}(z,x)=\operatorname{sign}(z,y)\}\bigr)\;>\;1-\beta^2 t^2.
   \]
   In the aligned subcase the two aligned sectors
   \[
   S_b=\bigl\{(x,y):x\in X,\,y\in Y,\,\operatorname{sign}(z,x)=\operatorname{sign}(z,y)=b\bigr\}
   \]
   satisfy \(\max_b f(S_b)\ge(1-\beta^2 t^2)/2\). Dominating alignment is impossible at a no-width-step node: for each shore cell \(C\) of \(\mu\)-width \(\le 1-t\),
   \[
   \pi(C)\le(1-t)^\beta.
   \]
   In particular a single aligned sector of pair mass \(>(1-t)^\beta\) cannot occur. Balanced alignment, with each aligned sector of mass about \(1/2\), remains compatible with the node hypothesis because
   \[
   \tfrac12<(1-t)^\beta
   \]
   for every \(t\le 1/4\) and \(\beta=1/8\).

**Constants.** For the R83 value \(\beta=1/8\) and a typical significant-cell threshold \(t=1/4\),
\[
\beta t=\tfrac1{32},\qquad
\beta^2 t^2=\tfrac1{1024},\qquad
(1-t)^\beta=(3/4)^{1/8}\approx 0.9647,\qquad
(1/2)^{1/8}\approx 0.9170.
\]
The monochromatic-shore branch therefore distinguishes with probability at least \(1/32\). The both-shores-mixed branch distinguishes with probability at least \(1/1024\), or else records a measured aligned sector of mass at least \((1-1/1024)/2\).

**What this pays.** Case 1, and the high-distinction half of Case 2, give pair-conditioned distinction with polynomial probability. The aligned half of Case 2 is a measured exceptional sector. Dominating alignment is paid by the existing width-credit step: it cannot survive at a no-width-step node. Balanced alignment is recorded, not paid.

---

## 3. Proof of Lemma L

### 3.1. Width-credit comparison of \(m\)-cells and weak marginals

The displayed lower and upper bounds are the original R83 §1 consequences of the no-width-step alternative. They use the actual conditional shore priors. They do not assume that those priors equal normalized \(m\).

### 3.2. Union mixing leaves three shore patterns

Let \(C_1,C_0\) be the two sign cells of \(z\) in \(B\), each of \(\mu_B\)-width \(\ge t\).

If both shores were monochromatic, then either they carry the same sign, in which case one cell of \(B\) would have \(\mu_B\)-width \(0\), or they carry opposite signs. The same-sign subcase contradicts union mixing. The opposite-sign subcase distinguishes every cross pair, so the distinction probability equals \(1\ge\beta t\).

If exactly one shore is monochromatic, the mixed shore carries the entire minority cell of the union. That minority cell has \(\mu_B\)-width \(\ge t\), hence the mixed shore is itself mixed with minority \(\mu\)-width \(\ge t\). The monochromatic shore contributes one fixed sign \(s\) to every partner. Distinction occurs precisely when the mixed-shore endpoint has sign \(\ne s\). The no-width-step lower bound gives mixed-shore marginal mass at least \(\beta t\) on that minority cell. Independence of \(z\) and \((x,y)\) therefore yields distinction probability at least \(\beta t\).

The clean statement uses exact \(t\)-monochromaticity of at least one shore. Approximate monochromaticity is left out of the lemma, because the two shore endpoints of a weak pair need not be independent.

### 3.3. Both shores mixed: product distinction versus alignment

Assume both shores are mixed with minority \(\mu\)-width \(\ge t\). The no-width-step lower bound gives, for each shore and each sign cell \(C\),
\[
\pi(C)\ge\beta t.
\]
If the weak pair were the product of its shore marginals, the distinction probability would be at least \(2(\beta t)(\beta t)=2\beta^2 t^2\). For the actual correlated law \(f\),
\[
\gamma=\Pr_f\bigl(\operatorname{sign}(z,x)\ne\operatorname{sign}(z,y)\bigr).
\]
If \(\gamma\ge\beta^2 t^2\), the polynomial-distinction alternative holds. If \(\gamma<\beta^2 t^2\), the complementary aligned mass is \(>1-\beta^2 t^2\), and the heavier aligned sector has mass at least half of that.

### 3.4. Dominating alignment is a width step

Suppose one aligned sector \(S_b\) has pair mass \(\alpha>(1-t)^\beta\). The corresponding shore cell on \(X\) then has marginal mass at least \(\alpha\), because every pair in \(S_b\) has its \(X\)-endpoint in that cell. Both-shore mixing makes that cell proper, with \(\mu_X\)-width \(\le 1-t\). The no-width-step upper bound would then require marginal mass \(\le(1-t)^\beta<\alpha\), a contradiction. Therefore a no-width-step node cannot carry dominating alignment of a shore-mixed tester.

The same comparison with \(\alpha=1\) and a half-shore cell is the numerical check \(1>(1/2)^{1/8}\). Balanced mass \(1/2\) on a half-shore cell satisfies \(1/2<(1/2)^{1/8}\), so the node hypothesis is silent.

### 3.5. Independence is used once

Independence of \(z\) and \((x,y)\) converts a shore-marginal minority bound into a distinction probability. A tester kernel that depends on the actual pair can concentrate on non-distinguishing labels even when the shore marginals are diffuse. Lemma L is therefore an independent-attachment statement, matching the R67 group-Hall attachment of a group kernel to the same old pair tag. It is not an automatic property of the R83 descent tester, whose native kernel is attached through the selected endpoint.

---

## 4. Sparse-row distinction for ordinary positive kernels

Lemma L does not use sparsity. The original owner does.

### Lemma S (ordinary positive-contact distinction)

Assume the original sparse positive row cap \(m(N(v))\le 1/p\). Let \(f\) be a law on ordered positive pairs \((x,y)\). Let \(K(\,\cdot\mid x,y)\) be a conditional tester kernel supported on labels \(v\sim x\) with \(v\notin\{x,y\}\), and assume the ordinary domination
\[
K(v\mid x,y)\le L m_v.
\]
Then, for every pair in the support,
\[
K\bigl(N(y)\mid x,y\bigr)\le L\cdot m\bigl(N(y)\bigr)\le L/p.
\]
If \(K(\,\cdot\mid x,y)\) is a probability, the tester distinguishes \((x,y)\) with conditional probability at least \(1-L/p\).

**Proof.** The kernel mass on \(N(y)\) is at most \(L m(N(y))\). Distinction for a positive contact \(v\sim x\) is exactly \(v\not\sim y\).

**Constants.** If \(L\le p/2\), distinction probability is at least \(1/2\). For polynomial \(L=p^C\) the bound is useful only on the diagonal \(C<1\); for larger \(C\) the ordinary ceiling \(L/p\) is vacuous.

**Scope.** R83 already constructs directed splitters of positive edges, so those splitters distinguish by definition. Lemma S says that any ordinary kernel of positive contacts to one endpoint of a positive pair is almost surely a distinguisher. The R83 original-descent tester has the native cap
\[
Q(x,y,v)\le f(x,y)\,m_v\big/\max(w_x,w_v),
\]
which is an ordinary kernel only after a comparison of prices with \(m\). Tiny original prices make \(m_v/w_v\) large, and a native atom can exceed every fixed ordinary multiple of \(m_v\). Lemma S therefore applies to ordinary attachments, and remains conditional for native descent testers.

The finite obstruction in §6 uses a common positive neighbour of a marked pair. That pattern is compatible with ordinary kernels only when \(L/p\) is large, and it violates the sparse-row cap on the recorded eight-vertex graph, whose maximum positive row mass is \(1/2\).

---

## 5. Guard-word localization: what the original unary actually pays

Let a history word have length \(k\) on guards \(g_1,\dots,g_k\). A foreign tester is eligible for a prescribed shore when it repeats that shore’s guard word. Assume a tester law with ordinary unary \(\le Lm\).

### Lemma G1 (negative guard bits)

If the sparse sign is positive, a required negative bit to a guard \(g\) fails only on \(N[g]\), of mass at most \(1/p+M\). The tester mass on that failure set is at most \(L(1/p+M)\). After \(k\) negative bits, the union bound costs at most \(kL(1/p+M)\).

### Lemma G2 (positive guard bits)

A required positive bit to a guard \(g\) holds only on \(N(g)\), of mass at most \(1/p\). The eligible tester mass for that bit is at most \(L/p\). This is a ceiling. The same unary supplies no matching floor: the tester law may sit entirely on \(V\setminus N[g]\).

### Lemma G3 (word pigeonhole)

The \(2^k\) guard words partition the tester mass. Some word class has tester mass at least \(2^{-k}\) times the total tester mass. For fixed \(k\) that mass is polynomial whenever the total tester mass is polynomial. The heavy word need not be the prescribed shore word.

**Conclusion for (B).** Negative bits can be charged at ordinary sparse cost. Positive bits produce an eligible physical ceiling \(L/p\), and the testers that survive every prescribed positive bit need not retain polynomial mass. Pigeonhole produces some eligible word bank of polynomial mass. R150 already records that changing the frozen bank is a different problem from returning the prescribed banks. Lemma G therefore charges only the negative-bit failures, and does not close prescribed-bank localization.

R83 already removes a fixed finite wrong-guard list \(N(b),N(q)\) at ordinary cost. That deletion uses the same sparse-row ceiling and likewise leaves variable positive-guard eligibility unpaid.

A structural remark, not a payment: if a splitter \(z\) of a positive pair \((x,y)\) satisfies \(z\sim x\), and \(x\) has a positive guard bit to \(q\), then a failed bit \(z\not\sim q\) makes \(q\) a distinguisher of \((x,z)\). The original pair remains unmarked by that observation.

---

## 6. Finite obstruction: balanced aligned matching

The residual case of Lemma L is realized by an explicit eight-vertex weighted configuration. It is a diagnostic, not a hard-optimizer counterexample and not an EH counterexample.

**Vertices.** \(\{q,x_0,x_1,y_0,y_1,z,s_0,s_1\}\).

**Positive edges.**
\[
qx_0,\; qx_1,\; x_0 y_0,\; x_1 y_1,\; z x_0,\; z y_0,\; s_0 x_0,\; s_1 x_1.
\]

**Weights and laws.** Uniform \(m_v=1/8\). Marked weak law: \(f(x_0,y_0)=f(x_1,y_1)=1/2\). Prescribed banks \(X=\{x_0,x_1\}\), \(Y=\{y_0,y_1\}\). Guard \(q\) is positive to \(X\) and negative to \(Y\).

**Prices.** Constant feasible prices \(u=1/\alpha=1/5\), \(v=1/\omega=1/3\) are legal for the unit budgets. They are comparison prices, not claimed stationary optimizers.

**Verified properties.**

- \(z\) mixes the union \(B=X\cup Y\): sign cells \(\{x_0,y_0\}\) and \(\{x_1,y_1\}\), each of uniform width \(1/2\).
- \(z\) mixes each shore.
- \(z\) distinguishes neither marked pair.
- The product of the shore marginals would distinguish with probability \(1/2\).
- Each shore prior is uniform on two atoms. Every singleton has \(\pi=1/2<(1/2)^{1/8}\), so the node is a no-width-step node.
- Dominating alignment, obtained by putting all weak mass on one marked pair, produces \(\pi_X(\{x_0\})=1>(1/2)^{1/8}\) and is a width step, in agreement with Lemma L.
- \(s_0,s_1\) are directed splitters of the marked pairs and lie outside the prescribed banks.
- \(q\) distinguishes every marked cross pair, because the two banks have different guard words.
- No vertex of \(X\cup Y\) distinguishes a marked pair in this graph.

**Failed hard hypotheses, listed exactly.**

1. Sparse positive row cap: maximum open positive row mass equals \(1/2\), larger than every late \(1/p\).
2. Original positive score \(\eta>0\) and full R35 stationarity: the constant prices are feasible, not shown optimal.
3. Hereditary rank floor \(K m(T)^s\) on every subset: not imposed.
4. Tiny atoms \(M\le p^{-(1-o(1))/s}\): the instance has \(M=1/8\).
5. Significant-tester Hall hypotheses of R67, including robust local gap and prime-safe comparison: not imposed.
6. Ordinary tester unary of polynomial size on a late sparse owner: \(z\) is a single atom of mass \(1/8\).
7. \(H\)-freeness for a fixed forbidden \(H\): irrelevant on eight vertices and not used.

The same alignment pattern can be blown up to arbitrary finite order by cloning the two matching sheets. The clone remains a balanced aligned matching, and it continues to violate the sparse-row cap as soon as a tester is complete to a whole sheet of positive mass \(>1/p\).

A second, cheaper diagnostic isolates bank failure rather than distinction failure: keep the marked positive pairs and place every distinguisher/splitter outside \(X\cup Y\). Distinction of the marked pair then holds, and prescribed-bank membership fails. That diagnostic likewise ignores the hard floors.

---

## 7. Proved versus conditional

**Proved on the original owner, finite and unconditional given the stated node data.**

- Lemma L, including the constants \(\beta t\), \(\beta^2 t^2\), and \((1-t)^\beta\).
- Lemma S, including the ceiling \(L/p\).
- Lemmas G1–G3.
- The eight-vertex obstruction and the numerical width-credit comparisons, certified by `check_localization.py`.

**Conditional.**

- Lemma L requires independence of the tester and the weak pair given the shores. R67 supplies that attachment on the logcard owner. The original R83 descent tester is endpoint-native and need not be independent.
- Lemma L requires a no-width-step node. On a width-step node the existing R83/R150 restriction already pays physical width, and the distinction question is asked again on the child node.
- Lemma S requires an ordinary conditional kernel. Native caps do not automatically provide it.
- Applying Lemma L to R67 significant group testers uses the R67 \(m\)-mixing threshold. That threshold is a logcard comparison theorem in the cited proof. This note does not transplant it to the original owner.
- Polynomial distinction probability is not a paid native law on the prescribed banks. After distinction, the tester still has to satisfy the original guard word and land in an eligible shore.

**Unproved, and left as the remaining gap.**

- Balanced aligned weak laws at a no-width-step node, with a shore-mixed independent tester and distinction probability \(0\).
- Conversion of native R83/R150 tester caps into ordinary conditional kernels on the original owner.
- A polynomial mass of foreign testers that repeat the prescribed positive guard bits.
- Any original-score contradiction from the mere existence of significant testers that miss the marked pair.

---

## 8. Remaining gap, stated skeptically

Lemma L removes one false obstruction: at a no-width-step node, an independent union-mixed tester cannot hide from the marked pair merely by cutting one shore, and it cannot hide by dominating alignment. Those alternatives distinguish with probability \(\beta t\) or \(\beta^2 t^2\), or trigger width credit.

The matching-sheet residual is genuine. A weak law can place half its mass on each aligned sheet, keep both shore priors diffuse enough to pass width credit, and make a significant mixed tester see every marked pair with equal signs. The product law on the same shores would distinguish with positive probability; the actual weak coupling need not. R144’s same-history matching atlas is the structural form of this residual on cold native cuts. The present obstruction shows that distinction can fail even when the tester is significant, independent, and shore-mixed.

Guard words add a second residual. Sparse negative bits are cheap. Sparse positive bits make every prescribed positive cofiber thin, and an ordinary tester unary can place all tester mass off those cofibers. Pigeonhole finds some word of polynomial tester mass. The prescribed word is a further condition.

R83 splitters already distinguish their positive pairs. For those receipts the unpaid step is bank and guard localization, which Lemmas G1–G3 do not close.

No argument above uses Strict Overlap, and no argument above yields a general EH bound. The original optimizer is used only through the R83 no-width-step comparison of actual shore priors with original \(m\), and through the sparse positive row cap in Lemmas S and G. Logcard group-Hall existence is cited as the source of independent significant testers, not as an original-owner closure.

---

## 9. Checker

`/tmp/eh-research/check_localization.py` verifies:

- the numerical thresholds \((1-t)^{1/8}\) and \(1/2<(1/2)^{1/8}\);
- the eight-vertex obstruction, including zero marked distinction, product distinction \(1/2\), no-width-step shore priors, and the dominating-alignment width step;
- ordinary sparse-row ceilings on random small positive kernels;
- the native-versus-ordinary atom comparison;
- guard-word ceilings and the \(2^{-k}\) pigeonhole mass;
- monochromatic-shore distinction on random no-width-step shore priors.

The checker is a finite diagnostic. It does not search for a hard original optimizer.
