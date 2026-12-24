# Round 3 — Global rank contradiction on the exact original R35 objective

**Status: PARTIAL.** General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**. Narrow-role width remains **OPEN**. This note does **not** obtain an unconditional strict improvement of the original global R35 rank or objective. It does obtain a genuine multi-shore, variable-reference curvature criterion that strictly improves the original score whenever a balanced active-row decrease exists, and it proves that the Round 2 Hall, dual-budget, and ultra-cold data do not force that decrease.

**Repository discipline.** All new files live under `grok-eh/r3-02-global-rank-contradiction/`. The starting commit is `46e8026aa2ae20d61701eb34b3f0e65cc57ad38b` on `research/grok-general-eh`. No other branch is modified.

**Synchronized sources read.**
- `grok-eh/00-ROUND2-MASTER-SYNTHESIS.md`
- `origin/research/dot1-general-eh` at `25959c0` (measured original rank payments, common stationary receiver, same-tag nearfull nonconvertible Hall)
- `origin/research/dot3-general-eh` at `e3eb8c0` (R152 fixed-price obstruction)
- `grok-eh/r2-09-local2-rank-contradiction/eh-r2-local2-rank-contradiction.md`
- `grok-eh/r2-07-alex-audit-r150fix/eh-r2-alex-stage2-audit.md`
- Astra R35, Cloud 2 PR #5, Miya Round 2 dual bound, repaired U3 constants

**Verification.** Every displayed rational comparison is checked by `checks/run_all.py`. All six scripts use `fractions.Fraction` and exit `0`.

---

## 0. Exact original optimizer

Work throughout on a finite simple graph \(G=(V,E)\) carrying an exact original global R35 optimizer \((\mu,u,v)\). Write \(m_i=\mu(\{i\})>0\), \(1/p=y_V(\mu)\), \(t=s+\xi\), \(\lambda=s/\xi\), and \(K=e^{-\xi}p^{-\xi}\). The original objective on a support \(T\) is
\[
\mathcal L(T,\rho;a',b')
=
s H(\rho)+\mathbb E_\rho\log(a'b')-\xi\log y_T(\rho).
\]
The global score is \(\eta=\mathcal L(V,\mu;u,v)>0\). Every nonempty proper support has score at most zero for every prior and every feasible price pair. No LOGCARD surrogate, no fixed-reference power-Gibbs law, and no local score optimizer is substituted for this objective.

Fixed-\(\mu\) logarithmic optimality is the restriction of the same objective to the slice \(\rho=\mu\):
\[
\sum_i m_i\log\frac{w_i'}{w_i}\le 0
\qquad(w\in\{u,v\}).
\tag{0.2}
\]
Stationarity of the full variable-reference problem supplies a mixture \(\theta\) of active atoms and open rows with \(\mathbb E_\mu\theta=1/p\) and
\[
s\log\frac1{m_i}+\log(u_i v_i)
=
\eta-\xi\log p+\xi(p\theta_i-1).
\tag{1}
\]
The comparison budget on a proper support is Astra R35 (2). The hereditary floors are Astra R35 (3), including \(y_T\ge(ep)^{-1}\mu(T)^\lambda\).

Two Round 2 barriers are respected as constraints on the search, not as optional remarks.

1. **Local 2 Theorem 1.2.** Combining (1) with R35 (2) cancels \(\theta\) identically on every proper shore. The resulting pure rank floor is at most \(|S|^t U\), so it cannot contradict a numerical rank ceiling unless \(|S|^t\) already exceeds that ceiling.
2. **Cloud 2 PR #5.** A single-shore convex tilt onto a Hall witness cell has proper-support KL cost \(\log(1/\mu(W))\). The radius floor cancels that cost down to a width-independent remainder of order \(\xi\). Polynomial Hall width therefore does not force the proper budget negative.

Any successful perturbation in this note must therefore be full-support, variable-reference, and genuinely multi-shore.

---

## 1. BORROWED

The following statements are used as inputs. They are not re-proved here.

1. **Astra R35 (`ecf48ad`).** Exact objective, stationarity (1), comparison (2), floors (3), and the multi-restriction common-price dual.
2. **Dot-1 R84 at `25959c0`.** Simultaneous tree native-or-tester descent; stationary-packet replacement; common stationary receiver; same-tag nearfull nonconvertible Hall on the actual deficient edge; measured closed-neighbourhood rank payment
   \[
   (1-f)(-\log(1-a))+\eta\le t\,h_2(f)
   \]
   for a stable packet of rank \(a\) and closed-neighbourhood mass \(f\).
3. **Dot-3 R152 at `e3eb8c0`.** Exact fixed-reference joint power comparison, inherited rank floors, tiny atoms, and fixed \(H\)-freeness do not force positive native mass on a cold matching cut. R152 itself records that the examples are not claimed to be full variable-reference R35 optimizers.
4. **Round 2 transfer of nearfull nonconvertible Hall onto exact R35.** Ordinary Hall columns \(\le C m_v\) and Hall mass \(\ge 1-\varepsilon\) force witness width \(\mu(W)\ge(1-\varepsilon)/C\).
5. **Miya Theorem R2-1.** Fixed-\(\mu\) repair with the blend \(w_{\mathrm{blend}}=\frac12 w+\frac12(a-\ell)\) eliminates the sparse-hub and active-row localization branches and yields the dual bound
   \[
   L\ge\frac{32 c_k a_0}{51 U}\ge\frac{c_k a_0}{2U}.
   \]
6. **Alex Stage 2 repair of U3.** The missing tree factor is \(c_k=(200(k-1))^{-4k}\), and the \(k\)-bank cell count is \(J_k=k(k+1)2^{k_{\mathrm{roots}}}\).
7. **Local 2 Theorems 1.1–1.2 and Cloud 2 PR #5 §2.** Heavy-shore vacuum, exact \(\theta\)-cancellation, and single-shore KL/radius cancellation.

---

## 2. PROVEN

### Theorem 2.1 (Multi-shore variable-reference score identity)

Let \(S_1,\dots,S_q\) be a partition of \(V\) into nonempty shores of original masses \(w_j=\mu(S_j)\). Let \(\alpha\) be a probability on the shore index set, and define the full-support reweighted prior
\[
\rho_i=\alpha_j\,\frac{m_i}{w_j}\qquad(i\in S_j).
\]
Then, at the original prices,
\begin{equation}
\mathcal L(V,\rho;u,v)-\eta
=
-s\,D(\alpha\|w)
-\xi\log\bigl(p\, y_V(\rho)\bigr)
+\xi p\Bigl(\mathbb E_\rho\theta-\frac1p\Bigr).
\tag{2.1}
\end{equation}

**Proof.** On the partition, \(H(\rho)=H(\alpha)+\sum_j\alpha_j H(\mu_{S_j})\) and
\[
D(\rho\|\mu)=D(\alpha\|w).
\]
Average (1) against \(\rho\):
\[
\mathbb E_\rho\log(uv)
=
\eta-\xi\log p+\xi\bigl(p\mathbb E_\rho\theta-1\bigr)
-s H(\rho)-s D(\rho\|\mu).
\]
Substitute into the original objective. The internal shore entropies cancel, and
\[
s H(\alpha)+s\sum_j\alpha_j\log w_j=-s D(\alpha\|w).
\]
The remaining radius and activity terms are exactly (2.1). \(\square\)

The two-shore tilt of PR #5 is the special case \(q=2\). A three-shore or four-shore reweighting is genuinely multi-shore: at least two shore masses change in opposite directions, and the activity change is the \(\alpha\)-weighted deviation of the shore activities. The identity is checked in `checks/check_01_multishore_identity.py`.

Identity (2.1) is an identity for the original prices. Reoptimizing prices for the new prior can only increase the score. A certified positive right-hand side is therefore already a contradiction to global optimality. A non-positive right-hand side does not prove that reoptimized prices fail.

### Theorem 2.2 (Balanced multi-row curvature improves the original score)

Assume the strict sparse branch: atoms are strictly smaller than \(1/p\), and the sparse-sign maximum open row equals \(1/p\) and is strictly smaller than the opposite-sign maximum. Let \(h\) be a feasible mean-zero direction such that, for every active sparse centre \(v\),
\[
\sum_{j\in N_{\mathrm{sp}}(v)}h_j=-a
\]
with one common rate \(a>0\). Write \(\rho_t=\mu+t h\) for small \(t>0\), and assume the opposite-sign maximum stays at least as large as the sparse maximum, so that \(y_V(\rho_t)=1/p-at\). Then \(\mathbb E_{\rho_t}\theta=1/p-at\), the linear terms in (2.1) cancel, and
\[
\mathcal L(V,\rho_t;u,v)-\eta
\ge
-s\,\chi^2(\rho_t\|\mu)
+\frac\xi2\,(p a t)^2,
\tag{2.2}
\]
where \(\chi^2(\rho\|\mu)=\sum_i(\rho_i-m_i)^2/m_i\). Consequently, if
\[
\xi p^2 a^2>2s\sum_i\frac{h_i^2}{m_i},
\tag{2.3}
\]
every sufficiently small \(t>0\) strictly improves the original global score.

**Proof.** The activity mixture \(\theta\) is a convex combination of the active row indicators, so a common row decrement \(at\) changes \(\mathbb E\theta\) by \(-at\). The radius change is the same. In (2.1) the linear activity loss \(-\xi p a t\) cancels the linear lower bound \(\xi\cdot(p a t)\) coming from \(-\log(1-pat)>pat\). The quadratic surplus satisfies
\[
-\log(1-x)-x>\frac{x^2}2\qquad\bigl(x=pat\in(0,1/2]\bigr),
\]
because \(t/(1-t)-t=t^2/(1-t)\ge t^2\). Finally \(D\le\chi^2\), since \(\log r\le r-1\). This gives (2.2). Under (2.3) the right-hand side is positive for small \(t\). \(\square\)

The analytic bounds and one fully rational instance with positive certified gap are checked in `checks/check_04_curvature_criterion.py`. In the hard window \(s\to 0\) and \(p\to\infty\), inequality (2.3) holds as soon as the balanced rate \(a\) is bounded below by a fixed inverse power of \(p\) and the direction has polynomial chi-square. The theorem is a genuine variable-reference, multi-row statement: a single Hall shore does not appear in the hypothesis, and a two-part tilt is balanced only when every active row drops at the same rate.

This is a **conditional** strict improvement of the original objective. It becomes an unconditional contradiction only after the balanced direction is forced by the hard-owner data.

### Theorem 2.3 (Regular active coverage blocks the curvature move)

Let \(A\) be the set of active sparse centres, and let
\[
\deg_A(j)=\#\{v\in A:j\in N_{\mathrm{sp}}(v)\}.
\]
For every mean-zero direction \(h\),
\[
\sum_{v\in A}\sum_{j\in N_{\mathrm{sp}}(v)}h_j
=
\sum_j h_j\deg_A(j).
\]
If \(\deg_A\) is constant, the left-hand side vanishes, so the active rows cannot all strictly decrease. In particular, constant activity \(\theta\equiv 1/p\) with a uniform mixture on the active centres forces constant coverage and blocks Theorem 2.2.

**Proof.** The displayed identity is a change of summation. If every row change were negative, the sum would be negative, contradicting constancy of \(\deg_A\). \(\square\)

The 4-cycle regular cover and the star irregular cover are checked in `checks/check_05_coverage_obstruction.py`. On the star, moving mass onto the hub decreases every leaf row at the common rate required by Theorem 2.2. That graph is not a hard R35 owner; the computation only shows that irregular coverage is the exact combinatorial gate for the curvature move.

### Theorem 2.4 (Repaired Hall width and dual constants)

For every \(k\ge 2\),
\[
c_k=\Bigl(\frac{\eta_0}2\Bigr)^{4k}=(200(k-1))^{-4k},
\]
with \(\eta_0=1/(100(k-1))\). In particular \(c_2=200^{-8}\) and \(c_3=400^{-12}\). The Miya dual bound satisfies
\[
L\ge\frac{32 c_k a_0}{51 U}>\frac{c_k a_0}{2U}>\frac{c_k a_0}{20}.
\]
The elementary estimate \(\log(17/16)>1/17\) is the only transcendental input, and it is certified by \(\log(1+x)>x/(1+x)\). With the repaired tester mass
\[
B_k^{\mathrm{rep}}(D')=\frac{5c_k}{2^{19}k}K\,\ell(D')\,a_0(D')^{1+s}
\]
and Hall constant \(C=2/(\varepsilon B)\), the witness width is at least \((1-\varepsilon)/C\). Omitting \(c_k\) overstates \(B_k\) by the factor \(1/c_k\), equal to \(200^8\) at \(k=2\).

These identities are checked in `checks/check_03_constants_hall_dual.py`.

### Theorem 2.5 (Recovered Round 2 barriers)

The coefficient cancellation in Local 2 Theorem 1.2 is exact: after substituting the shore average of (1) into R35 (2), the surviving rank floor is
\[
\log\bigl(\alpha_u(S)\omega_v(S)\bigr)
\ge
s H(\rho)+\mathbb E_\rho\log(uv)-\xi\log y_S(\rho).
\]
The PR #5 width cancellation is likewise exact at the level of the radius floor: the Hall mass cancels between \(s\log(1/w)\) and \(\xi\lambda\log w\), leaving a remainder independent of the Hall constant \(C\). A two-shore tilt onto a low-activity Hall shore has negative activity change in (2.1) and is not forced to improve the score. Radius floors lower-bound \(y\) and therefore cannot certify a score improvement; a certified improvement needs an upper bound on the perturbed radius.

These recoveries are checked in `checks/check_02_barriers_theta_kl.py`.

### Theorem 2.6 (Fixed-reference data do not determine the original score)

Two graphs can carry the same prior and the same price products while carrying different original radii \(y_V(\mu)\). A change of prior changes both \(H(\rho)\) and \(y_V(\rho)\). Therefore a fixed-reference power comparison of the R152 type does not control the original variable-reference objective. This is a separation statement, not a claim that the R152 family satisfies the hard R35 axioms.

The 4-cycle / path comparison is checked in `checks/check_06_r152_and_rank_payments.py`.

### Theorem 2.7 (Closed-neighbourhood payment, rational envelope)

If a stable packet of rank \(a\in(0,1)\) has closed-neighbourhood mass \(f\in(0,1)\), Dot-1’s payment applies on the original optimizer. The elementary bound \(-\log(1-a)>a\) produces the rational envelope
\[
(1-f)a+\eta\le t
\]
whenever \(h_2(f)<1\). On the sample \(a=1/2\), \(f=1/4\), \(\eta=1/10\), \(t=1/5\), the left side is at least \(19/40>1/5\), so that sample is incompatible with the payment. The payment becomes weak when \(a\) is ultra-cold.

The sample is checked in `checks/check_06_r152_and_rank_payments.py`.

---

## 3. REFUTED

The following candidate closures are false on the evidence now in hand.

1. **Fixed-reference closure of the cold cut.** Dot-3 R152 constructs fixed-\(H\)-free families satisfying exact fixed-reference joint power comparison, inherited floors, and tiny atoms, while the required native mass tends to zero. Those hypotheses do not close the tester branch. The present note adds only that the same fixed-reference data also fail to determine \(y_V\) or \(H(\rho)\).

2. **Single-shore Hall tilt as a certified score improvement.** PR #5’s proper-support budget is not forced negative, and the full-support two-shore identity (2.1) is not forced positive by Hall width alone. A low-activity witness shore makes the activity term negative.

3. **Pure proper-shore rank floor.** Local 2 Theorem 1.2 remains in force. After \(\theta\)-cancellation, no pure R35 rank floor on a sampled shore beats the numerical ceiling unless \(|S|^t\) already exceeds that ceiling.

4. **Ultra-cold prices force low activity.** Local 2’s stationary witness has constant activity \(\theta=1/p\) together with ultra-cold prices \(u=10^{-4}\). Tiny atoms compensate the price term in (1). Ultra-coldness therefore does not by itself produce irregular active coverage.

5. **Hall width forces irregular active coverage.** A positive-mass Hall shore can sit inside a regular active cover. Regular coverage blocks every simultaneous strict decrease of the active rows, so Theorem 2.2 does not fire.

6. **Unrepaired U3 tester mass.** The constant \(B_k\) without \(c_k=(200(k-1))^{-4k}\) is not the original R84 mass. All Hall widths in this note use the repaired constant.

---

## 4. OPEN

The unconditional goal of this round is not reached.

1. **Force a balanced active-row decrease from Hall.** Theorem 2.2 strictly improves the original score once a common-rate decrease of every active sparse row exists and (2.3) holds. Nearfull nonconvertible Hall, the repaired dual bound, the closed-neighbourhood payment, and fixed-\(\mu\) optimality (0.2) have not been shown to produce that direction on a hard owner.

2. **Force irregular active coverage.** Theorem 2.3 shows that constant coverage blocks the curvature move. It remains open whether a hard R35 owner carrying a nearfull nonconvertible Hall law must have non-constant active coverage, and whether any such irregularity can be balanced across every active row rather than merely on average.

3. **Variable-price gain after a multi-shore tilt.** Identity (2.1) uses the original prices. After mass is moved, the fixed-\(\mu\) optimal prices need not remain optimal. A certified lower bound on the reoptimized price gain, large enough to beat the prior cost in (2.1), would also contradict global optimality. No such bound is proved here. Fixed-\(\mu\) optimality only constrains price changes on the original slice \(\rho=\mu\).

4. **Prime-\(H\) multi-cell completion.** Same-tag nonconvertible Hall still produces wrong-word cells whose witnesses are twins relative to the frozen roots. For prime \(H\), one cell remains modular. A multi-cell embedding, or a score contradiction replacing that embedding, is still required.

5. **Global rank contradiction.** No argument in this note raises a hereditary rank product above the packing budget on the exact original optimizer. The curvature theorem improves the original objective only under an undischarged direction hypothesis.

The first unpaid implication is therefore:

> On a hard original R35 owner carrying Dot-1’s same-tag nearfull nonconvertible Hall law, either produce a balanced decrease of every active sparse row with rate large enough for (2.3), or produce a multi-shore prior whose reoptimized original score exceeds \(\eta\).

Until one of those two outputs is forced, the original global rank / objective has not been strictly improved.

---

## 5. What the multi-shore perturbation is, and what it is not

The perturbation analysed here is the full-support shore reweighting of Theorem 2.1, specialised in Theorem 2.2 to a direction that decreases every active sparse row at one common rate. It changes the reference measure, the entropy, the activity average, and the original radius. It is not a local surrogate optimizer, not a proper-support restriction, and not the single-shore Hall tilt of PR #5.

The star model in `checks/check_05_coverage_obstruction.py` shows that the combinatorial pattern exists on an irregular cover. The 4-cycle and 8-cycle models show that Hall width and regular coverage can coexist. The gap between those models is exactly the open forcing step.

---

## 6. Artifact index

- `MANUSCRIPT.md` — this note
- `README.md` — short guide
- `checks/exact_r35.py` — rational helpers
- `checks/check_01_multishore_identity.py` — Theorem 2.1
- `checks/check_02_barriers_theta_kl.py` — Theorem 2.5
- `checks/check_03_constants_hall_dual.py` — Theorem 2.4
- `checks/check_04_curvature_criterion.py` — Theorem 2.2
- `checks/check_05_coverage_obstruction.py` — Theorem 2.3 and the coverage barriers
- `checks/check_06_r152_and_rank_payments.py` — Theorems 2.6–2.7
- `checks/run_all.py` — runs every checker
