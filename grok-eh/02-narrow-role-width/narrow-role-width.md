# Narrow-role width and alternative structural methods on the original optimizer

**Status: PARTIAL. Narrow-role width OPEN. General Erdős–Hajnal OPEN.**

This note is the Cloud Agent 2 manuscript for the original global optimizer. It does not restart the four research branches, and it does not replace that optimizer by a LOGCARD-only or fixed-reference Gibbs model. Conditional native-or-tester theorems are recorded as such. No claim below is a full solution of the general conjecture.

Checker: `grok-eh/02-narrow-role-width/check_narrow_role_width.py`.

---

## 0. Synchronized heads

Read-only fetch, after the mission start heads had already moved on Dot-1:

| Branch | Head | Latest recorded round |
|---|---|---|
| `research/dot1-general-eh` | `c73223c` | R83 original-log native-or-tester descent, constant-step refinement, same-mate redraw |
| `research/dot2-general-eh` | `c55babb` | R67 significant actual splitters, localization barrier, cycles \(\ge 4\) |
| `research/dot3-general-eh` | `0dc4cdd` | R150 arbitrary-prior native-or-paid-exterior descent |
| `research/astra-general-eh` | `ecf48ad` | R40; narrow-role width remains the R28 broad-source / \(J_d\) problem |
| `research/grok-general-eh` | starts from the localization commit `5eebcd4` | this manuscript |

The mission brief named Dot-1 `72b9660` / R82. The live Dot-1 head is later: R83 now contains an original R35 log-optimal descent, distinct from R150.

Official finite checkers, re-run from the pinned sources:

- Astra R28: `(4096, 2397, 896, 1764, 180)`, returns `[10, 21, 32, 45]`, `(32, 58/41)`, `511` envelopes, `(506, 189888, 63168)`.
- Dot-1 narrow banks: `20630` guard-incidence tests, `120` House-free frames, `2` split-twin orientations.

`formal/EHNarrowBanks.lean` formalizes only the exterior-budget arithmetic and one House-row implication. It does not formalize narrow-role width or general EH.

---

## 1. Original owner and the unpaid implication

The owner is the Astra R35 graph: positive probability \(m=\mu\), original prices \(u,v\), sparse positive row cap \(1/p\), hereditary rank floor, and original score \(\eta\). In the sparse branch,
\[
p\to\infty,\qquad s,\xi,\lambda=s/\xi\to 0,\qquad K=e^{-\xi}p^{-\xi},\qquad M\le p^{-(1-o(1))/s}.
\]
Saturation gives \(m_i\le u_i,v_i\) and \(u_iv_i\ge K m_i^s\). The positive price also obeys the closed-row cap \(u_j\le m(N[j])\le 1/p+M\).

Narrow-role width, in the Astra R28 sense, asks for usable width of prescribed narrow roles, with capacity \(\mathcal C_d\) and same-apex integral \(J_d\). The broad-source hypothesis for arbitrary prescribed banks remains open. Dot-1 narrow banks add exterior rank budgets and the necessity of common guards; conductance produces induced minors, not the missing literal edges. Dot-2 R67 produces significant actual splitters and leaves the localization barrier: a tester need not distinguish the marked weak pair, and cycles of length at least \(4\) are unsolved. Dot-3 R150 produces, on the logcard power-Gibbs owner, native warmth or a paid foreign tester. That theorem is not an automatic R35 transplant.

Dot-1 R83 now supplies the corresponding original-owner alternative, conditional on the R35 owner and genuine ordinary conditional input:

- width credit at \(\beta=1/8\);
- constant-step native warmth, or a both-polar rank drop, or a paid tester;
- the tester may lie in the unboosted own bank or outside both banks.

The unpaid implication is the same localization step on every branch: an optimizer-forced tester or splitter need not land in the prescribed banks, need not repeat the history guards, and need not distinguish the marked pair.

---

## 2. Independent constant audit

All identities in this section are checked by the accompanying script.

### 2.1 Width credit

At a no-width-step node, every shore subset satisfies
\[
\pi_i(C)\le\mu_i(C)^{1/8},\qquad
\pi_i(C)\ge 1-(1-\mu_i(C))^{1/8}\ge\frac18\mu_i(C).
\]
The rational samples \((1-x/8)^8\ge 1-x\) for \(x=k/16\) are consistent with the lower bound. Balanced mass \(1/2\) on a cell of width \(1-t\), \(t\le 1/4\), is compatible with the upper bound because
\[
\bigl(\tfrac12\bigr)^8=\tfrac1{256}<\tfrac34\le 1-t.
\]
Dominating mass \(1\) on a half-shore cell violates the same upper bound. Width credit therefore excludes dominating alignment and is silent on balanced alignment.

The small-cell credit test does not fire at every positive threshold. For \(t=1/100\), \(\delta=1/250\), \(\pi=249/250\), \(\mu=99/100\), one has \(\pi^8<\mu\), so a high-set of prior mass \(249/250\) need not be a width step. The R83 high-set lower bound uses the complementary form \(\mu(C)\ge(1-\delta)^8\).

### 2.2 Dot-1 R83 constant-step descent

The printed constant-step parameters are
\[
\delta=2^{-24},\qquad L_{\mathrm{cap}}=128/\delta,\qquad \gamma_N=1/(64 L_{\mathrm{cap}}^2).
\]
The cold high-set loss satisfies \(\gamma_N+8/L_{\mathrm{cap}}\le\delta\), since \(8/L_{\mathrm{cap}}=\delta/16\). Two packet means of \(21/32\) and a conflict invoice of \(1/64\) give
\[
\frac{21}{16}-\frac1{64}=\frac{83}{64}>1.
\]
The raw boost \((9/8)w\) on a source of rank \(<3U/4\) has boosted rank \(<27U/32\), so \(\rho=27/32\) and \(\Delta=5/32\).

The repair lower bound uses \(\log(17/16)\ge 31/512>1/20\). With \(m(C)\ge m(X)/2\),
\[
m(C)\log(17/16)\ge m(X)/40.
\]
The polar rank ratio at this \(\Delta\) is
\[
\frac{27/32+2\cdot(5/32)^2/128}{1-(5/32)/4}=\frac{55321}{62976}\le\frac{59}{64}=1-\Delta/2.
\]
The same comparison
\[
\frac{1-\Delta+\Delta^2/64}{1-\Delta/4}\le 1-\Delta/2
\]
holds on the rational grid \(\Delta=i/256\), \(1\le i\le 255\).

A tester in the boosted shore \(X\setminus C\) costs at most \(320\delta U\). At \(\delta=2^{-24}\) this is exactly one tenth of \(g_F=\Delta^2 U/128\). The opposite-bank conversion \(m_v\le\pi_Y(v)/\beta\) is the singleton case of the no-width-step lower bound on a bank of width at most \(1\).

The earlier R83 log-descent imbalance case is also consistent: for \(z_0\le 1/64\),
\[
\log(1+z_0/2)\ge z_0/4,
\]
and \(m(C)\ge r/8\) then pays the printed repair floor \(r z_0/32\).

These checks support the printed R83 arithmetic. They do not re-prove the packet-hull dual, the original log repair, or the global stopping argument.

### 2.3 R83 activity threshold

Under the printed hypotheses \(s\le\xi\), \(t=s+\xi\), \(\tau=c/16\),
\[
\Bigl(\frac{\xi\tau c}{16t}\Bigr)^2\ge\frac{c^4}{2^{18}}.
\]
The comparison \(f(1+\log(1/f))\le 2\sqrt f\) holds on a \(1/2000\) grid of \((0,1)\). Atom rows miss the high-center threshold when \(pM\le 1/2\): \(17/32<7/8\). The conversion \((1-2\tau)/(1+\tau)\ge 1-3\tau\) holds at \(\tau=1/16\).

The internal row-deletion bound and the assembled score \(B_T\) are the Dot-1 R83 §2 argument. This note checks the printed threshold algebra; it does not replace that proof, and it does not treat the ordinary simulation of the active field as named-bank localization. R83 itself records that the simulating law may avoid a narrow marker wing.

### 2.4 Dot-3 R150 temperature

R150 prints three temperature constraints, including
\[
S\le 1/100,\qquad
S\bigl[14+2\log(2^{100})+2\log 5\bigr]\le 1/128.
\]
At \(S=1/100\) the second left-hand side is approximately \(1.558\), while \(1/128=0.0078125\). The first constraint alone permits \(S\) up to about \(0.01403\). The binding printed constraint forces
\[
S\le 5.012887\times 10^{-5}.
\]
The imbalance comparison \(b^{1-9S}\le 2^{-91}\) at the printed cut \(b=2^{-100}\) remains true for every smaller positive \(S\), including this corrected range. The printed ceiling \(S\le 1/100\) is therefore incompatible with the third temperature constraint. R150 remains a logcard theorem after the correction; the correction does not transplant R150 to R35.

---

## 3. Capacity \(\mathcal C_d\) and the same-apex integral

Use the R28 capacity
\[
\mathcal C_d(\mathcal R)=\max\bigl\{\pi(\mathcal R):\pi_A\le\nu_d^{\otimes A}\bigr\},
\qquad\nu_d(x)=m_x^{1-ds}.
\]
For a two-bank required-sign relation \(\mathcal R_e(X,Y)\), write \(\delta_e(X,Y)\) for ordinary product mass.

**Comparison.** If \(0\le ds<1/2\) and \(m_z\le 1\), the ordinary packing \(\pi(x,y)=m_x m_y\mathbf 1_{\mathcal R}\) is feasible, and every feasible law is at most \(\sum_{\mathcal R}m_x^{1-ds}m_y^{1-ds}\). On atoms bounded below by \(p^{-A}\),
\[
\delta_e(X,Y)\le\mathcal C_d(\mathcal R_e)\le p^{2Ads}\,\delta_e(X,Y).
\]
In the hard window \(s\to 0\) the factor is \(p^{o(1)}\). A polynomial lower bound on \(\mathcal C_d\) is then equivalent to a polynomial lower bound on ordinary product mass. The factor \(M^{-2ds}\) is the wrong direction: \(m\mapsto m^{-ds}\) is largest on the smallest atoms.

**Native warmth.** A native required-sign law of mass \(p^{-E}\) on banks of width at least \(p^{-A}\) forces ordinary mass, hence \(\mathcal C_d\), at least an inverse polynomial. Native warmth is already a paid two-bank law; the capacity conversion does not create warmth.

**Dense sign.** If the required sign is the dense sign and \(\mu(N(x))\le 1/p\), then
\[
\delta_{\mathrm{dense}}(X,Y)\ge\mu(X)\mu(Y)-\mu(X)/p.
\]
Two banks of width at least \(2/p\) have dense-sign capacity at least half the bank product. The sparse-sign capacity on the same banks is the unpaid quantity.

**Thin support.** A required-sign projection meeting at most \(r\le p^{O(1)}\) labels has \(\mathcal C_d\le r M^{1-ds}=p^{-\omega(1)}\) in the hard atom window. A perfect matching on polynomially many uniform atoms is likewise superpolynomially thin for \(\mathcal C_d\). These are capacity upper bounds, not original-optimizer constructions.

**What remains open.** Original optimality, the rank floor, and native coldness on two prescribed banks do not currently yield \(\mathcal C_d(\mathcal R_e)\ge p^{-D}\). The same-apex integral \(J_d\) of R28 (17) likewise has no original-owner lower bound here. R28 already converts \(J_d\ge p^{-E}\) into reusable wings; the missing statement is the lower bound itself.

The sparse \(C_5\) circulant blow-up realises empty sparse-sign capacity on macroscopic bags. It is not a hard R35 optimizer.

---

## 4. Distinction on the original owner

### 4.1 Independent testers

Work at a no-width-step node with shore priors \(\pi_X,\pi_Y\) and normalized original shore measures \(\mu_X,\mu_Y\). Let \(z\) be independent of the weak pair \((x,y)\) and significant on the union: both sign cells of \(z\) in \(B=X\cup Y\) have \(\mu_B\)-width at least \(t\), with \(0<t\le 1/4\).

**Lemma L.** Exactly one of the following holds.

1. At least one shore is \(t\)-monochromatic for \(z\). Then the distinction probability is at least \(\beta t\).
2. Both shores are mixed. Then either the distinction probability is at least \(\beta^2 t^2\), or the weak law is \(\beta^2 t^2\)-aligned with the cut of \(z\).

At \(t=1/4\), \(\beta t=1/32\) and \(\beta^2 t^2=1/1024\). Dominating alignment is a width step. Balanced alignment, with each aligned sector of mass about \(1/2\), remains compatible with the node hypothesis.

Independence is essential. The R83 descent tester is attached through the selected endpoint and need not be independent of the weak pair. Lemma L therefore applies to an independent attachment, including the R67 group-Hall pattern on its own owner, and not automatically to the R83 native kernel.

The eight-vertex aligned matching realises the residual: marked distinction \(0\), product distinction \(1/2\), no-width-step shore priors, and no in-bank distinguisher. Its maximum positive row mass is \(1/2\), so it is not a late sparse owner.

### 4.2 Ordinary conditional kernels

**Lemma S.** Assume \(\mu(N(v))\le 1/p\). Let \(f\) be a law on ordered positive pairs, and let \(K(\,\cdot\mid x,y)\) be a conditional tester kernel supported on positive contacts of \(x\), with ordinary domination \(K(v\mid x,y)\le L m_v\). Then
\[
K\bigl(N(y)\mid x,y\bigr)\le L/p.
\]
If the kernel is a probability and \(L\le p/2\), the tester distinguishes the pair with conditional probability at least \(1/2\).

The R83 receipt has the native cap
\[
Q(x,y,v)\le f(x,y)\,m_v\big/\bigl(L\max(w_x,w_v)\bigr)
\]
and an ordinary column bound \(\sum_{x,y}Q(x,y,v)\le m_v/L\). The column bound is marginal. It does not give conditional ordinary domination on each pair.

**Diagnostic T, pair-private positive triangles.** Take \(n\) disjoint triples \(\{x_i,y_i,z_i\}\), each a positive triangle, and attach tester \(z_i\) to the marked pair \((x_i,y_i)\). Distinction is \(0\). On the checked instance \(n=6\), the maximum positive row mass is \(1/9\), so a sparse cap \(1/p\) with \(p\le 9\) is available, and the ordinary marginal tester ratio is \(L=3\). The same \(L\) does not dominate the conditional Dirac kernel. Sparsity plus a marginal ordinary unary therefore does not force distinction of an endpoint-native positive tester.

### 4.3 Saturation form of the positive blocker budget

On the original owner the positive saturated law satisfies \(u_v\Pr(v\in I)=m_v\). Hence, for every label \(y\),
\[
\sum_{v\sim y}\frac{m_v}{u_v}=\mathbb E\bigl|I\cap N(y)\bigr|.
\]
Adjacent labels never co-occur in a stable set. The identity is checked on \(C_5\) with the uniform law on maximum stable sets.

If a positive native tester obeys the joint R83 cap, the non-distinguishing mass is at most
\[
\frac1L\sum_y f_Y(y)\sum_{v\sim y}\frac{m_v}{\max(u_x,u_v)}
\le\frac1L\sum_y f_Y(y)\,\mathbb E\bigl|I\cap N(y)\bigr|,
\]
because \(\max(u_x,u_v)\ge u_v\). A polynomial bound on \(\max_y\mathbb E|I\cap N(y)|\) would make this error smaller than a terminal tester mass for late \(p\). No such original-owner bound is proved here. The trivial estimate \(\mathbb E|I\cap N(y)|\le|N(y)|\) is too weak, and Diagnostic T shows that a positive-mass blocker sector can exist on a sparse graph.

### 4.4 Sign asymmetry

The sparse cap controls positive rows only.

- If the required tester sign is positive, a common blocker of a positive pair is a common positive neighbour. For a fixed pair that neighbourhood has mass at most \(1/p\), which is the content of Lemma S under a conditional ordinary kernel.
- If the required tester sign is negative, a common blocker of a negative pair is a common non-neighbour. Two sparse positive rows leave common non-neighbour mass at least \(1-2/p-2M\). On the checked parameters \(p=16\), \(n=64\), this lower bound is \(27/32\).

Negative-direction distinction is therefore the hard orientation. Positive-direction splitters already exist on native positive edges by Dot-1 R83; their unpaid cost is bank and guard placement, not the mere existence of a distinguisher.

### 4.5 Guard words

A tester law with ordinary unary \(\le Lm\) pays a failed negative guard bit at cost at most \(L(1/p+M)\). A required positive guard bit has eligible mass at most \(L/p\), with no matching floor. The \(2^k\) guard words contain some class of mass at least \(2^{-k}\) times the tester mass; that class need not be the prescribed shore word. Guard-word localization remains partial.

---

## 5. Cycles of length at least four

Dot-2 R67 flips triangles and cactus blocks of triangles. Cycles of length at least \(4\) are unsolved. A Goodman-style replacement fails already at the level of pair densities.

**Witness.** Four banks of size \(3\), with cycle-pair densities
\[
\frac13,\ \frac59,\ \frac49,\ \frac23,
\]
and with both monochromatic \(C_4\) counts equal to \(0\) among all \(81\) transversals. The explicit cross edges are recorded in the checker. Every cycle pair is mixed, so the missing monochromatic cycles are not caused by an empty or complete pair.

Dense cycle-pair densities therefore do not force positive monochromatic \(C_4\) density. Any cycle-flip argument for general EH still needs a paid face, a coldness hypothesis, or a different motif. The witness is a finite graph, not an original optimizer and not an EH counterexample.

The fixed-\(K_{r+1}\) diagnostic of Dot-2 R67 likewise shows that proper-face caps do not imply full motif density without the hard rank floor. That diagnostic is not reused here as an optimizer counterexample.

---

## 6. Exterior packets, self-testers, and quotient attempts

On the original R83 terminal the remaining tester branches are:

1. a foreign tester outside the current union;
2. a self-tester in the unboosted shore.

An opposite-bank tester converts to a direct native law after the \(\beta\) scaling, possibly changing the old partner. A boosted-side self-tester is absorbed by the \(320\delta U\) cost. The unboosted self-tester is an internal contact of one shore. It distinguishes the marked pair only when its sign to the other endpoint differs, which is the distinction problem of §4.

The following statements are local and do not close the gate.

- The foreign receipt splits into a splitter sublaw and a common-blocker sublaw. At least one has half the foreign mass. A splitter record is a 3-vertex path in the required sign; a blocker record is a triangle in that sign. For general forbidden \(H\), neither motif is forbidden.
- A both-cold heavy compatible packet, including one outside the repair dual, still permits the both-polar rank drop. Dual incidence is used to convert tester columns into ordinary mass, not to run the polar restriction. After this observation, the residual obstruction is warmth of every heavy exterior packet.
- A one-sided polar restriction need not preserve \(\ell/(R W^\beta)\) and need not drop union rank. It is not a new descent step.
- Iterating a foreign tester produces a third stock. Common warmth of both banks to that stock does not manufacture a native law on the original cut. A cold opposite cut is a new instance, possibly in the compatible sign.
- Dot-1 exterior inequality (1) needs a common guard. Endpoint-specific guards are insufficient, as the \(C_5^{\circ K}\) equality case already records. A warm exterior packet is not a common polar guard.
- Quotient prices repaired by conflict area need not stay positive under foreign warmth, because native maxflow does not cap conflict area.

These observations were checked against local fixtures in the parallel exterior audit. Those fixtures use \(\alpha\)-normalised prices on small graphs. They are not R35 optimizers. In particular a full matching with \(w=1/\alpha\) is native-warm even when ordinary density is small: ordinary coldness is not native coldness.

R150 remains the logcard source of the foreign-warm alternative. The original-owner source used here is Dot-1 R83.

---

## 7. What is proved, and what is not

**Proved or independently checked in this note.**

- The synchronized source list, including the later Dot-1 R83 original-owner descent.
- The width-credit comparisons, the R83 constant-step arithmetic of §2.2, the activity threshold algebra of §2.3, and the R150 temperature correction.
- The two-bank capacity comparisons of §3, as reductions from ordinary mass, native warmth, dense-sign sparsity, and thin support.
- Lemma L under independence, Lemma S under conditional ordinary domination, the saturation identity, the sign asymmetry, and the guard-word ceilings.
- Diagnostic witnesses: aligned matching, pair-private positive triangles, and the \(12\)-vertex \(C_4\) density witness.
- The local exterior observations of §6, as structural constraints on any proposed closure.

**Not proved.**

- A polynomial lower bound on \(\mathcal C_d\) or \(J_d\) from original optimality and native coldness.
- Distinction of the marked pair by an endpoint-native R83 tester.
- Placement of that tester in a prescribed bank with the history guards.
- A cycle-flip theorem for length at least \(4\).
- Strict Overlap, narrow-role width, or general EH.

**Not claimed.** Any fixture above is a hard original optimizer. Any logcard theorem is an R35 theorem. Any conditional native-or-tester alternative is a full solution.

---

## 8. Remaining obstruction, exact form

The first unpaid implication on the original owner is:

> Let \(X,Y\) be terminal nested prescribed banks of an original R35 descent node, with ordinary conditional input, no remaining width-credit subset, and native required-sign flow below the R83 warmth threshold. After the constant-step repair, every remaining heavy compatible exterior packet is warm in at least one bank test. The resulting paid tester may be foreign to \(X\cup Y\), or an internal tester of the unboosted shore. Force either a polynomially paid native law on the same banks, with the original guards, or a strict original-score improvement.

Three measured residuals sit inside that implication.

1. **Balanced alignment.** An independent significant tester can see every marked pair with equal signs while both shore priors pass width credit.
2. **Endpoint-native blockers.** A positive tester may be a pair-private common neighbour; a negative tester may be a common non-neighbour. Marginal ordinary unaries do not remove either sector.
3. **Wrong bank or wrong guard word.** Even a distinguisher may miss the prescribed shore.

Narrow-role width remains open for the same reason: native coldness on prescribed narrow banks does not currently produce usable \(\mathcal C_d\) or a same-apex \(J_d\) bound, and the foreign or self-tester receipt is not a same-bank capacity law.

The original global optimizer is used only through the R35 floor, sparse cap, saturation, width credit, and the cited R83 descent. No simplified optimizer is substituted for it.

---

## 9. Checker

`check_narrow_role_width.py` verifies:

- width-credit rational comparisons, including \(1/2<(1-t)^{1/8}\) for \(t\le 1/4\);
- R83 constant-step losses, packet contradiction, repair floor, polar rank drop, and self-tester cost;
- the imbalance logarithm bound and the activity threshold algebra;
- the R150 debit at \(S=1/100\) and the corrected \(S_{\max}\);
- the \(C_4\) witness, the aligned matching, and the pair-private triangle diagnostic;
- the dense common non-neighbour mass, a capacity packing toy, the \(C_5\) saturation identity, and the sign-split mass comparison.

The checker is a finite diagnostic. It does not search for a hard original optimizer.
