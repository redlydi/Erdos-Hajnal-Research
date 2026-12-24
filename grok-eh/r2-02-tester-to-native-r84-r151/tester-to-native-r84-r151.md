# Round 2, Cloud Agent 2 — Paid exterior testers to admissible native returns on the exact original R35 optimizer

**Status: PARTIAL.** General Erdős–Hajnal, Strict Overlap, and Narrow-Role Width remain **OPEN**. No conditional lemma below is a full solution. The original R35 global optimizer is never replaced by LOGCARD / power-Gibbs.

This note answers one localization question. A paid exterior tester is already available on the original owner from three independent descents: Miya’s full-R35 repair dual (Theorem 1), Dot-1 R83/R84 simultaneous nearfull tree descent, and the Round-1 exterior-packet analysis. Dot-3 R151 upgrades a LOGCARD tester into nearfull nonconvertible Hall service and fixed-type witnesses in wrong cells. The question is whether that upgrade, combined with R84, converts the tester into an **admissible native return** on the exact original R35 optimizer, or eliminates the foreign-warm / nonconvertible obstruction unconditionally.

The strongest unconditional conclusion is a dichotomy, not a closure:

1. Every **convertible** paid tester, in the R151 sense made precise below, constructs an admissible native law on the prescribed banks, with a possible partner change.
2. On a sufficiently cold cut, after R151’s Hall amplification is transported to R35 through the R83/R84 LOG repair, the remaining tester service is nearfull and **nonconvertible**. That residual is not an admissible native return, and it is not excluded by the present original-owner inequalities.

---

## 0. Sources, owner, and what “admissible native return” means

Read-only sources, after `git fetch --all --prune`:

| Branch | HEAD | Files used |
|---|---|---|
| `research/dot1-general-eh` | `e9a2c04` | `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md`; R83 `db5682b` audit; `proofs/dot1-round83-original-log-native-or-tester-descent.md`; `proofs/dot1-round83-constant-descent-and-active-row-simulation.md`; `proofs/dot1-round83-same-mate-native-redraw-and-fixed-type-replenishment.md` |
| `research/dot3-general-eh` | `b57c2b6` | `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md`; R150 `0dc4cdd` |
| `research/grok-general-eh` | `b3ec4a4` | `grok-eh/00-MASTER-SYNTHESIS.md`; `02-narrow-role-width/`; `03-localization/`; `06-miya-narrow-role-width/`; Alex R150 §4 in `07-alex-audit-counterexamples/` |

The owner throughout is the Astra R35 graph: positive probability \(m=\mu\), globally feasible prices \(u,v\), sparse positive row cap \(1/p\), hereditary rank-product floor
\[
R(T)=\alpha_u(T)\,\omega_v(T)\;\ge\; K\, m(T)^s,\qquad K=e^{-\xi}p^{-\xi},
\]
and original score \(\eta\). Fixed-prior LOG optimality supplies, for every globally feasible trial \(w'\) in one compatible sign,
\[
\sum_x m_x\frac{w'_x}{w_x}\le 1,\qquad \sum_x m_x\log\frac{w'_x}{w_x}\le 0.
\]
The full variational inequality (Miya (0.1) / Astra (40.1)) additionally contains the radius \(\xi\log(p y_{S_0}(\lambda))\) and the activity \(\xi(1-\mathbb E_\lambda\pi_x/m_x)\). Those two terms are part of the original optimizer. They are used below only when a cited theorem actually uses them.

**Admissible native return.** A law \(N\) on the prescribed banks, at the same history, is an admissible native return when all of the following hold:

- every coordinate lies in the actual prescribed physical banks, so frozen guard signs encoded in those banks remain true;
- every required sign of the requested relation is a literal edge of \(G\);
- rows, columns, and native arcs obey the original caps built from the current priors and old prices \(w\);
- the mass of \(N\) is bounded below by an explicit positive function of the measured node data.

A paid tester attached to the same weak tag is **not** an admissible native return unless it can be projected onto such a law. Partner change is recorded separately: R83, R84, and R151 all allow a converted tester to replace the old opposite endpoint. That produces a native pair law on the prescribed banks. It does not automatically preserve a multi-coordinate old tag.

---

## 1. Three repair engines, and which one can feed Hall

R151’s Hall argument needs four inputs on every large subfamily of old records:

1. a native-or-tester alternative whose native threshold lifts to the original cut;
2. a tester tag cap \(Q(r,v)\le f(r)\, m_v/\max(w_{x_i},w_v)\);
3. an **ordinary** tester column \(\sum_{r,i}Q(r,i,v)\le C m_v\);
4. per-history ordinary unaries, so that bank widths stay \(\ge \ell/D\).

Those inputs are not interchangeable across the three engines that currently produce testers.

### 1.1 Engine G — Dot-3 R150 / R151, LOGCARD power-Gibbs

R150 and R151 work on the logcard owner with
\[
\sum_v m_v\Bigl(\frac{w'_v}{w_v}\Bigr)^{1/S}\le 1.
\]
R150 itself records that this comparison is not established on the R35 owner. Local 1, Theorem 2, and Miya, Refutations 1–2, prove two exact obstructions to importing R150 §2 into R35:

- at \(S=1\), fixed-prior stationarity has zero margin: \(r_s^*+r_l^*\le b+(1-b)=1\);
- at reoptimized prior \(S=s\), the activity penalty \(\xi r\) swamps \(s\log Z\approx sr\) by the factor \(\xi/s\to\infty\).

R151 §1 opens with “Fix one actual original logcard power-Gibbs owner as R150”. Therefore R151, as printed, is not an R35 theorem. Its combinatorial conversion test, Hall glue, and fixed-type moment can still be reused after the descent engine is replaced. The Gibbs comparison cannot.

### 1.2 Engine M — Miya Theorem 1, full R35 variational inequality

Miya transports an R150-style tilted repair to original R35 by the full inequality (0.1). The price is an activity-weighted dual
\[
d_x^{\mathrm{tot}}=\frac{m_x}{w_x}\Bigl(\frac{a_x}{w_x}\Bigr)^{1/s-1}+\frac{\xi}{s}\frac{\pi_x}{w_x}\mathbf 1_{x\notin B},
\]
and a tester cap
\[
Q_i(x,y,v)\;\le\; f(x,y)\,\frac{m_v+(\xi/s)\pi_v}{L\max(w_{x_i},w_v)}.
\]
The ordinary column of this tester is controlled by \(m_v+(\xi/s)\pi_v\), not by \(m_v\). In the hard limit \(\xi/s\to\infty\), a single activity atom \(\pi_v=1\) inflates the column by an unbounded factor. Exact samples are in `checks/check_01_engine_separation.py`: at \(m_v=1/100\) and \(\xi/s=10^6\), the inflation factor is \(100000001\).

R151 Hall places capacity \(C m_v\) on each physical tester column. An activity-inflated column does not fit that capacity unless \(C\) is allowed to grow with \(\xi/s\). No such bound is available on an arbitrary cold bank. Consequently Miya’s (4b) tester **cannot** be inserted into the R151 Hall network on original R35.

Miya’s extra outcomes — sparse-hub (3a) and active-row capture (3b) — remain genuine original-owner alternatives. They are not conversions of testers into native returns.

### 1.3 Engine L — Dot-1 R83/R84, original fixed-prior LOG repair

R83 constant-step descent and R84 simultaneous tree descent use only fixed-prior LOG optimality, the rank floor, and tiny compatible-packet mass
\[
\kappa_{\mathrm{atom}}=K^{-1}M^{1-s}.
\]
The no-deletion repair boosts a low-rank set \(C\) by the constant factor \(9/8\) and leaves old prices everywhere else. Blending half of the repaired prices with old prices gives
\[
P\;\ge\; m(C)\log(17/16).
\]
The elementary bound \(\log(1+x)>x/(1+x)\) yields \(\log(17/16)>1/17\). With \(m(C)\ge m(X)/2\),
\[
P\;\ge\; m(X)/34\;>\; m(X)/40,
\]
matching the printed R83 constant-step floor. Dual incidence is \(\le m_i/w_i\). Exterior native tests have column \(\le w_v\), so the averaged tester column is \(\le m_v/L\). After the terminal scale \(L_*\le L\), the ordinary column is \(\le m_v\).

This is exactly the column input R151 Hall needs, and it is proved on original R35.

R83 constant-step parameters, independent of imbalance:
\[
\delta=2^{-24},\qquad L_{\mathrm{cap}}=128/\delta=2^{31},\qquad \gamma_N=\frac1{64 L_{\mathrm{cap}}^2}=2^{-68},
\]
\[
\rho=27/32,\qquad \Delta=5/32,\qquad g_F=\Delta^2 U/128,\qquad L_*\ge a_0/40.
\]
R84 uses the same LOG repair on the union of \(k\ge 2\) banks, with \(\beta=1/(4k)\) and nearfull threshold \(\eta_0=1/[100(k-1)]\). Both theorems require **per-history** ordinary unaries. Both leave a foreign / self / non-target tester as the unpaid branch.

**Conclusion of §1.** The only currently proved original-R35 tester with ordinary \(m_v\)-columns is the R83/R84 LOG tester. R151 must be transported through Engine L. Engine G is the wrong owner. Engine M has the right owner and the wrong column.

---

## 2. Alex’s per-history quantifier is mandatory for the transport

Alex’s audit of Dot-3 R150 §4 is a real gap: the inference \(m(X_t)\ge \ell_t/D\) fails if “unaries \(\le D m\)” is read as an aggregate over histories. The exact witness with \(H\) histories, \(p_h=1/H\), \(D_{\mathrm{agg}}=2\), \(\ell_0=1\), \(m(X_0)=1/(2H)\) is rechecked in `checks/check_04_quantifiers_tree_moment.py`. For \(H=100\) the violation factor is exactly \(100\).

R83 already adopted the fix: per-history conditional unaries \(f_{h,X}(x)\le D m_x\), \(f_{h,Y}(y)\le D m_y\). R84 §1 repeats that hypothesis. R151 §1 works “one fixed original history with these conditional unaries, not pooled across different narrow histories”.

The R151 subcut step inflates the unary constant from \(D\) to \(D/h\) on a subfamily of mass \(h\). That inflation is legitimate only for a per-history cap. Under an aggregate cap the same family can concentrate on a bank of width \(1/(2H)\), and the width floor used to keep \(\ell\ge\ell_0\) collapses.

R83 also records a repair of the ensemble form: if a history reference \(\lambda_h\) and envelopes \(f_0(h,x)\le D\lambda_h m_x\) are actually present, discard \(p_h<G\lambda_h/2\) at cost \(\le G/2\) and recover a conditional cap \(2D/G\). Pooled unaries alone do not supply \(\lambda_h\).

Every theorem below therefore assumes per-history ordinary input, or an explicitly paid history reference. Aggregate unaries are not used.

---

## 3. Convertible testers convert to admissible native returns

This section is the conversion theorem. It uses only original prices, original banks, and the R83/R84 tester caps. It does not use LOGCARD.

### 3.1 Convertibility

Fix thresholds \(\theta\in(0,1]\) and \(R_{\mathrm{price}}\ge 1\). Let \(X,Y\) be the prescribed banks, \(f\) the weak pair law, \(\sigma,\tau\) its shore marginals, and \(w\) the old compatible-packet price. Eligibility sets, as in R151 §2, are
\[
E_X=\{v\in X:\sigma_v\ge\theta m_v\},\qquad E_Y=\{v\in Y:\tau_v\ge\theta m_v\}.
\]
A tester record \((r,i,v)\) with selected endpoint \(x_i\) is **convertible** when some original endpoint \(j\) of the same record satisfies all of:

- \(v\) lies in the eligibility set of the actual other bank relative to \(j\);
- the literal required sign \(j\sim_e v\) holds, with \(v\neq j\);
- \(\max(w_{x_j},w_v)\le R_{\mathrm{price}}\max(w_{x_i},w_v)\).

The test uses original prices and original banks. A wrong-sign edge is never convertible merely because it is abundant. If both shore priors already dominate \(\theta m\) on the complete banks, eligibility is automatic. If \(R_{\mathrm{price}}\) covers every original price ratio, every correctly signed tester in the opposite bank is convertible.

R83/R84 already convert the special case “tester lies in the actual opposite terminal bank”, using the no-width lower bound \(\pi_j(v)\ge\beta m_v/m(B_j)\) and the scale \(\beta L\). Convertibility is the measured enlargement of that special case to either old endpoint and a recorded price ratio.

### 3.2 Theorem C (convertible tester \(\Rightarrow\) admissible native pair return)

**Hypotheses.** Original R35 owner. Per-history ordinary unaries. A paid tester law \(Q_i(r,v)\) on the current node, produced by R83 or R84, hence
\[
\sum_{i,v}Q_i(r,v)\le f(r),\qquad
Q_i(r,v)\le f(r)\frac{m_v}{\max(w_{x_i},w_v)},\qquad
\sum_{r,i}Q_i(r,v)\le m_v.
\]
Let \(Q^{\mathrm{conv}}\) be the convertible sublaw, of mass \(M_{\mathrm{conv}}\).

**Statement.** There exists an admissible native law \(N\) on the prescribed banks, with original native row/column/arc caps, of mass
\[
|N|\;\ge\; \frac{\theta}{4 R_{\mathrm{price}}}\, M_{\mathrm{conv}}.
\]
The native law may change the old opposite partner. If every convertible record uses the old other endpoint as tester, the old pair tag is preserved.

**Proof.** Project each convertible record to the chosen actual pair \((x_j,v)\) in canonical order on \(X\times Y\). The source endpoint is an old coordinate, so its marginal is dominated by the original shore prior. The destination is the tester, whose ordinary column is \(\le m_v\). On eligible destination coordinates, \(\theta m_v\le\) the corresponding shore prior, hence the destination unary is \(\le \pi/\theta\) after the tester column is compared with \(m\). At most two selected orientations and two old-endpoint directions contribute to one canonical pair. The price-ratio test replaces \(\max(w_{x_i},w_v)\) by \(\max(w_{x_j},w_v)\) at cost \(R_{\mathrm{price}}\). The resulting pair law therefore obeys
\[
N_0(x,y)\;\le\; \frac{4 R_{\mathrm{price}}}{\theta}\,\frac{\sigma_x\tau_y}{\max(w_x,w_y)}
\]
on required-sign arcs, with rows \(\le (4 R_{\mathrm{price}}/\theta)\sigma\) and columns \(\le (4 R_{\mathrm{price}}/\theta)\tau\). Scaling by \(\theta/(4 R_{\mathrm{price}})\) fits the original native caps. The scaled mass is \(\theta M_{\mathrm{conv}}/(4 R_{\mathrm{price}})\). Frozen guards encoded in the prescribed banks remain true because \(v\) lies in the eligible opposite bank. \(\square\)

The same projection proves the converse comparison
\[
M_{\mathrm{conv}}\;\le\; \frac{4 R_{\mathrm{price}}}{\theta}\,\Gamma,
\]
which is R151 (151.1) on original R35 caps. Thus a cold cut \(\Gamma\) small forces convertible mass small. Conversion is powerful when native flow is still allowed to be moderate, and powerless when the cut is cold enough for Hall.

**Finite certificates.** `checks/check_02_convertible_native.py` builds an opposite-bank convertible fixture with \(\Gamma=1/2\), \(M_{\mathrm{conv}}=1\), constructed native mass \(1/4\), and checks (151.1) exactly. The same script checks the no-width scale \(m_v\le\pi_v/\beta\), the eligibility trim cost \(\le\theta\), and a price-ratio rejection at \(R_{\mathrm{price}}=1/2\).

### 3.3 What conversion does not give

- A common \(e\)-blocker outside both banks is a paid tester and is not convertible. Miya Refutation 4 realises a paid blocker law of mass \(1\) on a matching of native flow \(1/n\). Rechecked for \(n\in\{2,3,5,8,16\}\).
- A self-tester in the unboosted shore is convertible only when it has the required sign to the other endpoint, lands in the eligible opposite bank, and passes the price-ratio test. Same-bank wrong-sign replacements remain nonconvertible.
- Partner change can destroy a multi-coordinate tag. On a star with old tag \((x,y,z)\), converting the wing \(y\) to a new eligible \(v\in Y\) yields a native pair \((x,v)\) and loses the old leaf \(y\). R84 §4 records the same limitation: opposite-target conversion may replace the old partner, and “not all desired edges maintained by replacement unless proved”.

Theorem C is therefore an admissible **pair** return. It is an admissible **tree** return only on the sector where every converted coordinate is the old coordinate, or where R84’s simultaneous nearfull glue is available independently.

---

## 4. Transport of R151 Hall to original R35 through Engine L

### 4.1 R35 constants replacing R150’s \(A(D')\) and \(B(D')\)

Apply R83 constant-step descent to one history with unary constant \(D'\). Write
\[
\nu=s+\tfrac14,\qquad
\ell_0(D')=\bigl(K/(D')^\nu\bigr)^{1/(1-\nu)},\qquad
a_0(D')=\ell_0(D')/D'.
\]
The printed single-history terminal floors are
\begin{align*}
A_{\mathrm{R35}}(D')&=\ell_0(D')^2\,\gamma_N=\ell_0(D')^2\, 2^{-68},\\
B_{\mathrm{R35}}(D')&=\ell_0(D')\, g_F^*(D')\, L_*(D'),
\end{align*}
with
\[
g_F^*(D')=\frac{(5/32)^2 K a_0(D')^s}{128},\qquad L_*(D')\ge a_0(D')/40.
\]
Both functions are positive and nonincreasing in \(D'\). The native threshold \(\gamma_N\) itself is a constant; the \(D'\)-dependence of \(A_{\mathrm{R35}}\) sits in the retention factor \(\ell_0(D')^2\).

R84 supplies the same shape of floors on a \(k\)-bank node, with \(g_F=\Delta^2 U/(128 k)\) and the same ordinary tester column. For a two-bank interface of a tree, the R83 floors are enough.

### 4.2 Subcut lift

Let \(T\) be a subfamily of old records of mass \(h>0\). The normalized law \(f|_T/h\) has per-history unaries \(\le (D/h)m\). Engine L applies with \(D'=D/h\).

- If the subcut terminates native, the native law on nested banks, multiplied by \(h^2\), fits the original shore unaries and original native arcs. Hence \(\Gamma\ge h^2 A_{\mathrm{R35}}(D/h)\). Multiplication by \(h\) only is not enough: `checks/check_03_hall_transport.py` exhibits a subcut with \(h=1/2\) on which the \(h\)-lift violates the original arc product \(1/4\).
- If the subcut terminates tester, the tester law multiplied by \(h\) has source projection \(\le f|_T\), ordinary column \(\le h m_v\), and tag cap with the original \(m_v\). Mass is \(\ge h B_{\mathrm{R35}}(D/h)\).

Width and rank steps inside the subcut descent stay inside nested subbanks of the original banks. A native terminal on nested banks is still a native law on the original banks.

### 4.3 Theorem H (nearfull nonconvertible Hall on original R35)

**Hypotheses.** Original R35 owner, Engine L, per-history unaries \(\le D m\), no-width-step node, prescribed banks \(X,Y\). Fix \(0<\varepsilon<1\), \(\theta\in(0,1]\), \(R_{\mathrm{price}}\ge 1\). Set
\[
A_*=A_{\mathrm{R35}}(D/\varepsilon),\qquad
B_*=B_{\mathrm{R35}}(D/\varepsilon),\qquad
C=\frac{2}{\varepsilon B_*}.
\]
Assume the cold-cut inequalities
\[
\Gamma\;<\;\min\Bigl(\varepsilon^2 A_*,\; \frac{\theta\varepsilon B_*}{8 R_{\mathrm{price}}}\Bigr).
\tag{H.2}
\]

**Statement.** There is a law \(Q\) on old records, selected side, and literal required-sign tester, supported entirely on **nonconvertible** records, with
\begin{align*}
|Q|&\ge 1-\varepsilon,\\
\sum_{i,v}Q(r,i,v)&\le f(r),\\
\sum_{r,i}Q(r,i,v)&\le C m_v,\\
Q(r,i,v)&\le C f(r)\frac{m_v}{\max(w_{x_i},w_v)}.
\end{align*}
The same physical column capacity \(C m_v\) is shared across sides, labels, and old records.

**Proof.** Let \(T\) be any subfamily with \(h=f(T)\ge\varepsilon\). Native termination on \(T\) would give \(\Gamma\ge h^2 A_{\mathrm{R35}}(D/h)\ge\varepsilon^2 A_*\), contradicting (H.2). Width or rank continuation is internal to the subcut; the global Engine L alternative on that history ends native or tester. Hence \(T\) produces a tester law of mass \(\ge h B_*\) after the \(h\)-lift. The lifted ordinary column is \(\le h m_v\le m_v\). Delete the convertible part. By (151.1) and (H.2),
\[
M_{\mathrm{conv}}\;\le\; \frac{4 R_{\mathrm{price}}}{\theta}\,\Gamma\;<\; \frac{\varepsilon B_*}{2}\;\le\; \frac{h B_*}{2}.
\]
The remaining nonconvertible law on \(T\) has mass \(\ge h B_*/2\).

Build the finite Hall network: rows = old records with capacity \(f(r)\); columns = physical testers with capacity \(C m_v\); arcs = allowed nonconvertible incidences with capacity \(C f(r) m_v/\max(w_{x_i},w_v)\). For any cut, let \(T\) be the surviving rows. If \(f(T)<\varepsilon\), the row bill already exceeds \(1-\varepsilon\). If \(f(T)\ge\varepsilon\), the nonconvertible subcut law pays the remaining column/arc bill by at least \(h B_*/2\). After multiplication by \(C=2/(\varepsilon B_*)\), that bill is at least \(1\). Every cut is therefore at least \(1-\varepsilon\), and finite max-flow produces \(Q\). \(\square\)

The proof is R151 Theorem 151.1 with Engine G replaced by Engine L, and with R150’s \(A(D'),B(D')\) replaced by \(A_{\mathrm{R35}},B_{\mathrm{R35}}\). No power-Gibbs comparison is used. No Miya activity column is used.

**Certificates.** Convertible deletion arithmetic, the \(h^2\) lift, a nearfull Hall instance of flow \(1\), and the failure of Hall on a tiny ordinary column of capacity \(1/50\) are in `checks/check_03_hall_transport.py`.

### 4.4 Interpretation

On a cut cold enough for (H.2), Theorem C and Theorem H fit together:

- convertible mass is \(< \varepsilon B_*/2\), so Theorem C produces only a tiny native law;
- Hall produces nearfull nonconvertible tester service.

The paid tester has been classified. It has not been converted. R151’s own interpretation survives the transport: nearfull nonconvertible service is a stronger obstruction than an inverse-power foreign receipt, and it is not by itself a violation of original optimality.

If the original shore priors dominate \(\theta m\) on the complete banks and \(R_{\mathrm{price}}\) covers all measured price ratios, every opposite-bank correctly signed tester is convertible, hence deleted. The Hall support then consists of genuinely exterior labels and same-bank wrong-sign replacements.

---

## 5. Interaction with R84 simultaneous nearfull tree descent

R84 tests every edge of a fixed finite tree against the **same** current marginals. If every desired native maxflow is at least \(1-\eta_0\), the direct branch glues a rooted tree: sample the root from its actual prior and attach children by the actual substochastic kernels. Source loss is at most \((k-1)\eta_0=1/100\), so the tree law has mass \(\ge 99/100\) on the true required configuration, with projection caps paid by \(L_0\). That direct leaf **is** an admissible native tree return.

If some interface has maxflow \(<1-\eta_0\), R84 produces a low-rank set, runs the LOG repair on the whole union, and stops at simultaneous polar descent or a paid tester. The tester is attached to one role. It may lie outside the union, in the same bank, or in another mobile bank.

### 5.1 Theorem T (tree conversion criterion)

**Hypotheses.** An R84 node on original R35, per-history ordinary input, tree relation \(\mathcal T\). For each deficient tree interface \(e\), let \(Q_e\) be the paid tester law attached to that interface, and let \(M_{\mathrm{conv}}(e)\) be its convertible mass for the two banks of \(e\).

**Statement.** Suppose every edge of \(\mathcal T\) satisfies at least one of:

1. native maxflow \(\ge 1-\eta_0\) on the current common marginals; or
2. Theorem C produces, from \(M_{\mathrm{conv}}(e)\), a native law of mass \(\ge 1-\eta_0\) on those same two banks, **and** the converted partners coincide with the current role labels of \(e\).

Then R84 glue produces an admissible native tree return of mass \(\ge 99/100\) on the current node.

If some deficient interface fails both clauses, the node does not yield an admissible tree return from the present conversion. On a cut of that interface cold enough for (H.2), Theorem H upgrades the residual to nearfull nonconvertible Hall service on that interface.

**Proof.** Clause 1 is R84 §3–§5. Clause 2 supplies the missing nearfull native flow on the same marginals, with partners unchanged, so the R84 kernels are available. Glue is unchanged: each child kernel loses at most \(\eta_0\), total loss \(1/100\). If a converted partner differs from the current role label, the kernel no longer attaches the current tree coordinate, and R84’s same-marginal hypothesis fails. If conversion mass is below \(1-\eta_0\), the interface remains deficient for glue. \(\square\)

The gap between R84’s constant deficiency threshold \(1-\eta_0\) and Hall’s inverse-polynomial cold threshold (H.2) is real. An interface with native flow \(1/2\) is deficient for tree glue and still too warm for (H.2). On that intermediate range, Theorem C is the operative conversion: large convertible tester mass restores native flow; small convertible mass leaves a deficient interface that is not yet a Hall residual.

### 5.2 Simultaneous polar descent is not a native return

R84’s other terminal, simultaneous \(k\)-bank polar rank drop, pays width/rank credit and continues the descent. It is progress of the potential \(\ell/(R W^\beta)\). It is not an admissible native return on the original banks. After finitely many such steps the node is again direct-warm or tester.

---

## 6. Fixed-type witnesses transport, and still sit in wrong cells

R151 §4 uses only original feasibility, the singleton floor \(u_v v_v\ge K m_v^s\), and an EH exponent for a fixed proper type \(F\). None of those inputs is LOGCARD-specific. The moment
\[
\sum_{v\in U}(u_v v_v)^q\le 1\qquad\text{for every actual \(F\)-free stock \(U\)}
\]
therefore holds on original R35 for the same \(q=q(F)\). The sampling construction of induced \(F\)-copies inside one nonconvertible word cell likewise uses only the Hall caps of Theorem H, collision trim, and the moment.

The atom hypothesis
\[
\Lambda C K^{-(q+1)} M^{1-s(q+1)}\le 1,\qquad s(q+1)<1,
\]
is a measured hard-limit condition. Original R35 supplies \(M\le p^{-(1-o(1))/s}\) and \(s\to 0\), so the inequality is available late for each fixed \(F\), provided the Hall constant \(C\) is an inverse polynomial in the measured unary scale. It is not automatic at finite \(p\), and it is not automatic if \(D\) grows faster than the atom scale.

The output is a true rooted fixed-type witness in an **ineligible** word cell. It is not a native return on the prescribed cut. R151’s forbidden-profile route remains conditional: if every nonconvertible cell is \(F\)-free for some EH-good \(F\) from a finite list, a cold cut (H.2) is impossible. Arbitrary \(H\)-freeness does not supply that cell-wise freeness. `checks/check_04_quantifiers_tree_moment.py` verifies the moment on small \(K_2\)-free stocks and the collision trim at the printed \(1/4\) threshold.

R83 same-mate redraw replenishes splitters **inside** an already prescribed mate stock. It does not place a tester into a different named wing. It therefore does not close the nonconvertible cell.

---

## 7. Obstructions that block unconditional elimination

The following statements are unconditional negative results about proposed conversions. They are not counterexamples to EH.

**O1. Nonconvertible projection obstruction.** A tester that fails eligibility, required sign to the other endpoint, or the price-ratio test cannot be scaled into a native law on the prescribed banks by the projection of Theorem C. Exterior complete blockers on a cold matching realise this at every finite \(n\).

**O2. Engine M column obstruction.** Miya’s activity-weighted tester column is not an ordinary \(m\)-column. Hall with capacity \(C m_v\) does not accept it. Using Engine M as the source of testers therefore does not yield Theorem H.

**O3. Engine G owner obstruction.** R150 §2 does not transplant to R35 at \(S=1\) or at naive \(S=s\). R151 as printed cites that engine. Quoting R151 without replacing the engine is a LOGCARD substitution.

**O4. Aggregate-unary obstruction.** Width floors, subcut inflation \(D/h\), and Hall constants \(A_*,B_*\) all require per-history unaries. Aggregate unaries make the floors false by a factor \(H\).

**O5. Tree partner-change obstruction.** Pair conversion with a new partner is not a tree return on the old tag. R84 glue needs the same current marginals on every tree edge.

**O6. Intermediate-warm deficiency.** R84 can declare an interface deficient at native flow just below \(1-\eta_0\). Theorem H does not apply until (H.2). Between those thresholds the unpaid object is a deficient interface whose convertible tester mass is insufficient for Theorem T.

**O7. Fixed-type wrong-cell obstruction.** EH-good motifs inside a nonconvertible word do not create the missing prescribed-bank edge. They become a contradiction only under a cell-wise freeness hypothesis that general \(H\) does not give.

**O8. Full variational inequality unused by Engine L.** R83/R84 use fixed-prior LOG optimality. The radius and activity terms of (0.1) are not used to exclude nonconvertible Hall. A contradiction from the full variable-\(\mu\) optimizer remains a possible attack; it is not proved here.

Round-1 Cloud 2 observations remain in force: balanced alignment can hide distinction; endpoint-native blockers need not distinguish; iterating a foreign tester produces a third stock; a both-cold heavy packet still permits polar descent, so the residual after repair is warmth of every heavy exterior packet.

---

## 8. Strongest unconditional theorem

**Theorem R2 (original R35 tester classification).**  
Work on the exact original R35 optimizer, with per-history ordinary unaries, at a no-width-step node of Engine L (R83 constant-step, or one R84 tree interface). Let \(Q\) be the paid tester law at a tester terminal.

1. **Conversion.** The convertible sublaw of mass \(M_{\mathrm{conv}}\) constructs an admissible native pair law of mass \(\ge \theta M_{\mathrm{conv}}/(4 R_{\mathrm{price}})\). If the testers are the old opposite endpoints, the old pair tag is preserved.
2. **Cold residual.** If the native flow satisfies (H.2), then \(M_{\mathrm{conv}}\) is too small to meet any fixed nearfull target, and Theorem H produces a nearfull nonconvertible Hall law with ordinary column capacity \(C m_v\). Under the measured atom hypothesis of §6, that law carries fixed-type witnesses in nonconvertible word cells.
3. **Tree return.** An R84 tree node returns an admissible native tree law when every deficient interface is restored by clause 1 of Theorem T. Otherwise the unpaid object is a deficient or nonconvertible interface, not a tree return.
4. **No unconditional elimination.** None of 1–3 excludes the nonconvertible Hall residual, and none derives a contradiction from its persistence. Miya’s (4b) tester is not an input to clause 2. R151’s printed LOGCARD proof is not an input to any clause.

This is the strongest conversion theorem supported by R84, R151, Miya’s dual, and Alex’s quantifier fix, without substituting LOGCARD for R35.

---

## 9. Remaining gap

The first unpaid implication is unchanged in kind and sharper in form:

> On the original R35 optimizer, after Engine L descent and after deletion of every convertible tester, exclude nearfull nonconvertible Hall service — by a literal native arc on the prescribed banks, by an admissible tree return, or by a strict original-score violation using the full variational inequality — for every fixed forbidden \(H\).

Three measured attacks remain legitimate and uncompleted:

1. Cell-wise EH-good freeness of every nonconvertible word, under actual guard reachability.
2. A full-R35 comparison that charges persistent ineligible tester columns against radius or activity.
3. A partner-preserving conversion that keeps every R84 tree coordinate on the same current marginals.

Stage 2 (`stage2-hall-variational-attack.md`) carries out the variational and cell-collapse attacks on this residual. The Hall population survives those attacks.

Sparse-hub and active-row outcomes of Miya Theorem 1 remain separate original-owner branches. They are not resolved by tester conversion.

---

## 10. Checkers

All scripts use `fractions.Fraction` for every quantitative comparison.

| Script | What it certifies |
|---|---|
| `checks/check_01_engine_separation.py` | R83 constant-step constants, \(\log(17/16)\) floor, \(S=1\) zero margin, Miya column inflation, R84 tree arithmetic |
| `checks/check_02_convertible_native.py` | Theorem C fixture, (151.1), matching-plus-blocker obstruction, eligibility trim, partner change |
| `checks/check_03_hall_transport.py` | \(h^2\) native lift, convertible deletion under (H.2), Hall max-flow, ordinary-column necessity |
| `checks/check_04_quantifiers_tree_moment.py` | Alex aggregate gap, subcut \(D/h\), R84 glue \(99/100\), fixed-type moment, collision trim |
| `checks/check_05_variational_tilt.py` | Stage 2: Hall width, KL surrogate, radius/KL cancellation |
| `checks/check_06_word_cell_barrier.py` | Stage 2: \(C_5\)-free Hall barrier, twin cell, indicator KKT |
| `checks/run_all.py` | runs the six scripts |

The checkers certify arithmetic, finite witnesses, and local native/ordinary comparisons. They do not search for a hard original optimizer and they do not test general EH.
