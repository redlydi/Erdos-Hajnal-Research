# Global Hall tester elimination on the exact original R35 optimizer

**Round:** Grok Round 3, Cloud Agent 1  
**Repository:** `redlydi/Erdos-Hajnal-Research`  
**Base:** `research/grok-general-eh` at `46e8026aa2ae20d61701eb34b3f0e65cc57ad38b`  
**Date:** 24 December 2026  

**Honest status: PARTIAL.**  
General Erdős–Hajnal is **OPEN**. Strict Overlap is **OPEN**. Narrow-Role Width is **OPEN**. Glue Lemma G1 is **OPEN**.  
No conditional theorem below is declared a full solution. LOGCARD and power-Gibbs surrogates are never substituted for the exact original global R35 optimizer.

The Round-3 charge was to eliminate nonconvertible Hall testers on that optimizer, unifying repaired U1–U3, Dot-1 `25959c0`, and Dot-3 `e3eb8c0`, and thereby closing Strict Overlap Regime 3, Narrow-Role Width, and G1 together. That universal elimination is **not proved**. What is proved is a sharper residual-window structure theorem: every polynomial-mass Hall shore is internally mixed in both signs, independent twin cells are impossible, the R152 cold-matching family never enters the sparse R35 window, and the unpaid object is a mixed, prime-compatible, wrong-word Hall cell whose private arms are not supplied by the common stationary receiver.

---

## 0. Sources and classification

Read after `git fetch --all`:

| Source | Commit / path | Role |
|---|---|---|
| Grok Round 2 synthesis | `grok-eh/00-ROUND2-MASTER-SYNTHESIS.md` | Target map: Hall / G1 / Regime 3 |
| Local 1 unified chain | `grok-eh/r2-08-local1-unified-g1/` | Theorems U1–U3, glue lemmas |
| Alex Stage 2 audit | `grok-eh/r2-07-alex-audit-r150fix/eh-r2-alex-stage2-audit.md` | Repaired \(c_k\), twin-cell audit |
| Cloud 2 Hall transport | `grok-eh/r2-02-tester-to-native-r84-r151/` | R35 Hall port, variational barrier |
| Dot-1 R84 | `origin/research/dot1-general-eh` @ `25959c0` | Common receiver, age-graded guards, same-tag Hall, rank payments, six-lane audit |
| Dot-3 R152 | `origin/research/dot3-general-eh` @ `e3eb8c0` | Fixed-price cold matching obstruction |
| Astra R35 | `origin/research/astra-general-eh` | Exact global optimizer, radius, Euler equation |

### Classification table

| # | Statement | Class |
|---|---|---|
| B1 | Exact original R35 optimizer, residual window, Euler equation, radius floor | **BORROWED** (Astra R35) |
| B2 | Theorems U1–U2 on exact R35, with Alex constants \(A_{\mathrm{R35}},B_{\mathrm{R35}}\) | **BORROWED** (Local 1 + Alex Stage 2) |
| B3 | Theorem U3 after repair \(B_k^{\mathrm{rep}}\) with \(c_k=(200(k-1))^{-4k}\) | **BORROWED** (Alex Stage 2 repair of Local 1) |
| B4 | Dot-1 `25959c0`: stationary packets, common receiver, age-graded native guards, same-tag Hall, rank payments | **BORROWED** |
| B5 | Dot-3 R151 Hall combinatorics and fixed-type moment, after the R35 engine replacement | **BORROWED** |
| B6 | Dot-3 R152: fixed-reference price optimality does not kill cold matching cuts | **BORROWED** |
| P1 | Euler shore identity and \(B_T\ge 0\) equivalence | **PROVEN** |
| P2 | Polynomial-mass homogeneous shores are impossible on residual R35 | **PROVEN** |
| P3 | Every polynomial-mass mixed shore has a heavy open row in **each** sign | **PROVEN** |
| P4 | Independent / twin Hall cells of polynomial mass are impossible on residual R35 | **PROVEN** |
| P5 | Stationary-packet Hall constants improve \(C\), but \(p\cdot\mu(W)\) still tends to \(0\) for \(D=p^{\Omega(1)}\) | **PROVEN** |
| P6 | The R152 tensor/matching family has \(p=O(1)\) and macroscopic modules, hence is not a residual R35 owner | **PROVEN** |
| P7 | Common stationary receiver plus Hall does not produce the missing prescribed-bank native arm | **PROVEN** (negative structural theorem) |
| R1 | Closing Hall by fixed-prior LOG / fixed-reference power comparison alone | **REFUTED** (R152 + Round 2) |
| R2 | Closing Hall by single-shore KL/radius comparison | **REFUTED** (width cancellation) |
| R3 | Closing Hall by independent twin-cell collapse on residual R35 | **REFUTED** as a surviving residual obstruction (P4 kills those cells) |
| R4 | U3 without \(c_k\) | **REFUTED** (Alex; rechecked) |
| O1 | Universal elimination of mixed nonconvertible Hall cells on residual R35 | **OPEN** |
| O2 | Strict Overlap Regime 3, Narrow-Role Width, Glue Lemma G1 | **OPEN** |
| O3 | Block-conditioned private arms on the common receiver | **OPEN** (Dot-1 unpaid implication) |

---

## 1. Exact original R35 optimizer

Let \(H\) be a fixed minimal counterexample to the Erdős–Hajnal conjecture. Then \(H\) is prime. Work on a finite \(H\)-free graph \(G=(V,E)\) in one sparse sign. Write \(m_i=\mu(i)>0\), \(M=\max m_i\), and let \(y_T(\rho)\) be the larger of the largest atom of \(\rho\) and the smaller of the two maximum open-row masses of \(\rho\) on \(T\). Feasible prices \(a'\in\mathcal I(G[T])\) and \(b'\in\mathcal C(G[T])\) satisfy stable and clique budgets one. The score is
\[
\mathcal L(T,\rho;a',b')
=
s H(\rho)+\mathbb E_\rho\log(a'b')-\xi\log y_T(\rho).
\]
A hard owner maximises \(\mathcal L\) on \(V\), with optimum \(\eta=\mathcal L(V,\mu;u,v)>0\), and every nonempty proper induced support has score at most \(0\) for every prior and every feasible price pair. The sparse normalisation is \(y_V(\mu)=1/p\), with every positive open row of mass at most \(1/p\).

In the residual window,
\[
p\to\infty,\qquad s,\xi,\lambda=s/\xi\to 0,\qquad t=s+\xi,\qquad
K=e^{-\xi}p^{-\xi},\qquad M\le p^{-(1-o(1))/s}.
\]
The Euler equation on the sparse branch reads
\begin{equation}
s\log(1/m_i)+\log(u_i v_i)
=
\eta-\xi\log p+\xi(r_i-1),
\qquad
r_i=p\theta_i,\qquad
\mathbb E_\mu r=1.
\tag{1.1}
\end{equation}
Consequently \(u_i v_i\ge K m_i^s\). For every nonempty \(T\) of mass \(w\),
\begin{equation}
\alpha_u(T)\omega_v(T)
\ge
e^{-\xi}w^s(p y_T)^{-\xi}
\ge
K w^s,
\qquad
y_T\ge (ep)^{-1}w^\lambda.
\tag{1.2}
\end{equation}
Astra R35 records that if \(w\) has a fixed power lower bound, atoms are too small to supply the radius floor, so **each** sign has an open row of at least that conditional mass.

The comparison budget on a proper shore is
\[
B_T(\rho)
=
s D(\rho\Vert\mu)+\xi\log\bigl(p y_T(\rho)\bigr)+\xi\bigl(1-\mathbb E_\rho r\bigr)-\eta.
\]
Fixed-prior LOG optimality is the special case in which \(\mu\) is held fixed. Full R35 optimality also varies \(\mu\), the sparse radius, and the cardinality of the support. Dot-3 R152 shows that the fixed-prior comparison alone cannot eliminate cold matching cuts. Every argument below that claims a residual-window exclusion uses (1.2), proper-support nonpositivity, or the sparse cap, not fixed-price optimality by itself.

---

## 2. Borrowed Hall production on exact R35

### 2.1 Repaired U1–U3

The following constants are used throughout. They are the Alex Stage-2 repairs, rechecked in `checks/check_01_repaired_u1_u2_u3.py`.

For \(D'\ge 1\) and \(\nu=s+1/4<1\),
\[
\ell(D')=\bigl(K/(D')^\nu\bigr)^{1/(1-\nu)},
\qquad
a_0(D')=\ell(D')/D',
\]
\[
A_{\mathrm{R35}}(D')=2^{-68}\ell(D')^2,
\qquad
B_{\mathrm{R35}}(D')=\frac5{2^{20}}K\,\ell(D')\,a_0(D')^{1+s}.
\]
The two-bank repair parameters are \(\delta=2^{-24}\), \(L_{\mathrm{cap}}=2^{31}\), \(\gamma_N=2^{-68}\), \(\rho=27/32\), \(\Delta=5/32\), polar shrink \(55321/62976<59/64\), retention loss \(1945/65536<5/128\).

**Theorem U1 (BORROWED).**  
On an exact R35 owner, fix one history with per-history unaries \(\le Dm\), \(\varepsilon\in(0,1/2)\), \(\theta\in(0,1]\), \(R_{\mathrm{price}}\ge 1\). Set \(A_*=A_{\mathrm{R35}}(D/\varepsilon)\), \(B_*=B_{\mathrm{R35}}(D/\varepsilon)\), \(C=2/(\varepsilon B_*)\). If
\[
\Gamma
<
\min\Bigl(\varepsilon^2 A_*,\;\frac{\theta\varepsilon B_*}{8R_{\mathrm{price}}}\Bigr)
\quad\text{and}\quad
\kappa_{\mathrm{atom}}\le\frac5{512}a_0(D/\varepsilon),
\]
then there is a nonconvertible tester law \(Q\) of mass \(\ge 1-\varepsilon\), with ordinary column \(\le C m_v\) and tag-relative cap \(\le C f(r)m_v/\max(w_{x_i},w_v)\).

**Theorem U2 (BORROWED).**  
In the residual window, for \(D=p^{O(1)}\), \(\varepsilon\ge p^{-O(1)}\) and \(k=O(1)\) frozen roots, the R151 atom thresholds hold automatically. On \(f\)-mass \(\ge 1-2\varepsilon\), each retained tag has a deterministic nonconvertible guard-word cell carrying an induced copy of every proper \(F\subsetneq H\).

**Theorem U3, repaired (BORROWED).**  
The printed Local-1 constant omitted \(c_k\). The correct \(k\)-bank tester mass is
\[
B_k^{\mathrm{rep}}(D')
=
\frac{5c_k}{2^{19}k}K\,\ell(D')\,a_0(D')^{1+s},
\qquad
c_k=\bigl(200(k-1)\bigr)^{-4k}.
\]
The cell count is \(J_k=k(k+1)2^{k_{\mathrm{roots}}}\). The omission factor is \(200^8\) at \(k=2\) and \(400^{12}\) at \(k=3\).

Hall width is inverse-polynomial: if \(W\) is the physical support of the Hall marginal, then
\begin{equation}
\mu(W)\ge\frac{1-\varepsilon}C.
\tag{2.1}
\end{equation}

### 2.2 Dot-1 `25959c0` inputs

**Stationary-packet descent (BORROWED).**  
Original fixed-prior LOG optimality supplies a law on saturated compatible packets with \(\Pr(v\in J)=m_v/w_v\). After a deficient interface produces \(C\) of rank \(<3U/4\), the packet \(K=J\setminus C\) already has weight \(>1-3U/4\). No price repair is required. The stationary parameters are \(\Delta=1/4\), \(t_p=1/16\), and the two-bank tester floor is \(g_*=\Delta^2 K a_0^s/256\).

**Same-tag nearfull Hall (BORROWED).**  
On one actual deficient edge, after a prepeel of cost \(\le 2\theta\), every subcut of mass \(h\ge\eta\) produces a nonconvertible tester of mass \(\ge h b_*/2\) once the cut is cold enough. Finite max-flow upgrades this to one nearfull law with shared physical columns. Convertible mass is \(\le 2\Gamma/\theta\) after the prepeel.

**Common stationary receiver (BORROWED).**  
If source banks have flat floors \(\alpha_u(S)\ge b_i\pi_i(S)^t\), the downward hull contains \(c_i\pi_i\) with \(c_i=(1-t)b_i\). Gluing those sources onto one original saturated packet produces a native star of mass at least \(\mu(W)-\sum_i\bigl[(1-c_i)+D_i\kappa\bigr]\).

**Age-graded native guards (BORROWED).**  
Donors may be partitioned by atom-age grades. Each block carries a native bad invoice \(\sum m_q/u_q\le p^{-E}\mu(U_i)\). Common guard errors cost at most \(2Lp^{-E}\) and the original planting law \(R\) is preserved up to a polynomial factor. The unpaid step is a block-conditioned private-arm kernel on the same \((i,x)\).

**Measured rank payments (BORROWED).**  
If \(A\) is stable of rank \(a\) and \(F=N[A]\) has mass \(f\in(0,1)\), then
\[
(1-f)\bigl(-\log(1-a)\bigr)+\eta\le t\,h_2(f).
\]
Severe width imbalance can push testers outside both retained banks under measured hypotheses. Homogeneous packets cannot carry macroscopic mass under a polynomial atom-power parent prior.

### 2.3 Dot-3 R152

**Theorem R152 (BORROWED).**  
For arbitrarily small fixed temperatures there exist a fixed prime \(H\) and an infinite \(H\)-free family with exact joint fixed-reference power optimality, inherited rank floors, tiny atoms, and a cold matching cut of exponentially small native mass at fixed ordinary density. R152 itself records that these hosts are not claimed to be full R35 optimizers, and that \(H\) depends on the temperature.

The Round-3 constraint is therefore binding: any elimination argument must use variable reference, sparse radius, cardinality, and multi-shore proper-support comparison.

---

## 3. New theorems on residual R35

### Theorem P1 (Euler shore identity)

Let \(T\subsetneq V\) have mass \(w\in(0,1)\), and write \(\mu_T=\mu(\,\cdot\mid T)\), \(y_T=y_T(\mu_T)\). Then
\begin{equation}
\mathcal L(T,\mu_T;u,v)
=
\eta+s\log w-\xi\log(p y_T)-\xi+\xi\,\mathbb E_{\mu_T}r.
\tag{3.1}
\end{equation}
In particular \(\mathcal L(T,\mu_T;u,v)\le 0\) if and only if \(B_T(\mu_T)\ge 0\).

**Proof.**  
From (1.1),
\[
\log(u_i v_i)=\eta-\xi\log p-\xi+\xi r_i+s\log m_i.
\]
The conditional entropy identity \(H(\mu_T)+\mathbb E_{\mu_T}\log m=\log w\) gives
\begin{align*}
\mathcal L(T,\mu_T;u,v)
&=
s H(\mu_T)+\mathbb E_{\mu_T}\log(uv)-\xi\log y_T\\
&=
s H(\mu_T)+\eta-\xi\log p-\xi+\xi\mathbb E_{\mu_T}r+s\mathbb E_{\mu_T}\log m-\xi\log y_T\\
&=
\eta+s\log w-\xi\log(p y_T)-\xi+\xi\mathbb E_{\mu_T}r.
\end{align*}
Proper-support nonpositivity is \(\mathcal L(T)\le 0\). Rearrangement is exactly \(B_T(\mu_T)\ge 0\), because \(D(\mu_T\Vert\mu)=-\log w\). \(\square\)

The same identity with the floor \(y_T\ge(ep)^{-1}w^\lambda\) recovers the Round-2 cancellation: \(s\log(1/w)+\xi\log(p y_T)\ge-\xi\), independently of Hall width. That cancellation is why a single-shore comparison does not see \(C\).

### Theorem P2 (polynomial-mass homogeneous exclusion)

Assume the residual window. Let \(S\subseteq V\) be a clique or an independent set, with \(S\neq V\) and
\[
\mu(S)\ge p^{-A}
\]
for some fixed \(A<\infty\). Then, for all sufficiently large \(p\),
\[
y_S(\mu_S)
\le
\frac M{\mu(S)}
<
(ep)^{-1}\mu(S)^\lambda,
\]
contradicting (1.2). Consequently every clique and every independent set of polynomial mass is impossible on a residual hard owner, except the trivial case \(S=V\).

**Proof.**  
If \(S\) is independent, every positive open row of \(\mu_S\) on \(S\) is empty. If \(S\) is a clique, every negative open row is empty. In either case the smaller of the two maximum open-row masses is \(0\), so
\[
y_S(\mu_S)=\max_{i\in S}\mu_S(i)\le\frac M{\mu(S)}.
\]
The residual atom bound gives \(M\le p^{-(1-o(1))/s}\). Hence
\[
\frac M{\mu(S)}
\le
p^{-(1-o(1))/s+A}.
\]
The radius floor is at least \((ep)^{-1}p^{-A\lambda}\). Since \(s\to 0\), one has \(1/s\to\infty\), so
\[
p^{-(1-o(1))/s+A}
=
o\bigl(p^{-1-A\lambda}\bigr).
\]
Thus \(y_S\) is strictly smaller than the floor for large \(p\). A singleton survives because its conditional atom equals \(1\), which dominates the floor. \(\square\)

The finite identity “homogeneous \(\Rightarrow\) \(y=\) max atom” is checked on independent triples, clique triples, and a mixed four-vertex host in `checks/check_03_homogeneous_mass_exclusion.py`. The residual numerical comparison uses \(e<3\), \(p=10^6\), \(\lambda=1/5\), \(w=p^{-5}\), \(M=p^{-100}\).

### Theorem P3 (both-sign row floors on mixed polynomial shores)

Assume the residual window. Let \(S\subseteq V\) have \(\mu(S)\ge p^{-A}\) for fixed \(A\), and assume \(S\) is neither a clique nor an independent set. Then atoms cannot supply the floor in (1.2), so
\[
\min\bigl(\max\text{ positive open row of }\mu_S,\;
\max\text{ negative open row of }\mu_S\bigr)
\ge
(ep)^{-1}\mu(S)^\lambda.
\]
In particular **each** sign has an open row of at least that conditional mass.

**Proof.**  
This is the Astra R35 remark after (1.2), specialised to residual atoms. Theorem P2 removes the homogeneous case, in which the floor would have to be supplied by an atom. \(\square\)

### Theorem P4 (independent Hall cells die on residual R35)

Let \(Q\) be a nearfull Hall law on a residual R35 owner, with witness support \(W\) of mass \(\mu(W)\ge(1-\varepsilon)/C\). If \(C=p^{O(1)}\), then \(\mu(W)\ge p^{-O(1)}\). If \(G[W]\) is a clique or an independent set, Theorem P2 gives a contradiction for large \(p\).

In particular the Round-2 independent twin cell \(Z\) of mass \(1/3\) is impossible on residual R35, independently of the four Alex kills of the finite graph \(G_n\). The same conclusion applies to any Hall population supported on true twins in the sparse sign, because a twin class is a module and, in the sparse orientation used by the twin-cell model, an independent set.

**Proof.**  
Immediate from (2.1) and Theorem P2. \(\square\)

This eliminates the independent twin-cell obstruction as a residual-window survivor. It does **not** eliminate a mixed Hall cell.

### Theorem P5 (stationary Hall constants do not sparsify the witness shore)

At \(s=0\), \(\ell(D)\asymp D^{-1/3}\). The stationary tester mass therefore yields a Hall constant \(C_{\mathrm{stat}}=p^{O(1)}\) of \(D\)-exponent \(4/3\), against the repaired U1 exponent \(8/3\). For every fixed \(A\ge 1\) and \(D=p^A\),
\[
p\cdot\mu(W)
\le
p\cdot O(C_{\mathrm{stat}}^{-1})
\to 0.
\]
Hence the conditional sparse cap \(1/(p\mu(W))\) remains larger than \(1\) and does not force \(y_W\to 0\).

**Proof.**  
The exponent arithmetic is recorded in `checks/check_02_stationary_hall_constants.py`. For \(D=p\), \(C_{\mathrm{stat}}\sim p^{4/3}\) and \(p\cdot w\sim p^{-1/3}\). For \(D=p^2\), \(p\cdot w\sim p^{-5/3}\). The stationary improvement is real and polynomial, and it is not large enough to put the Hall shore above the sparse scale. \(\square\)

### Theorem P6 (R152 hosts are not residual R35 owners)

The schematic R152 host \(C_5[C_5]\) has uniform radius \(y_V=12/25\), hence \(p=25/12<3\). Adding a matching between a nonadjacent pair of modules leaves \(y_V\ge 12/25\). Each outer module has mass \(1/5\). Therefore:

1. the sparse residual limit \(p\to\infty\) never starts;
2. module masses remain macroscopic, while residual atoms are superpolynomially small;
3. the R35 radius contribution \(\xi\log p\) is absent.

**Proof.**  
Direct computation of open-row masses on the \(25\)-vertex lexicographic square, in `checks/check_04_r152_outside_r35_window.py`. The same density obstruction applies to higher lexicographic powers of any fixed alphabet with a vertex of positive density: row masses stay \(\Theta(1)\). \(\square\)

R152 remains a valid obstruction to **fixed-price** closure. It is not a residual R35 counterexample, and it does not refute a theorem that uses (1.2) together with \(p\to\infty\).

### Theorem P7 (common receiver does not close Hall)

Hall produces a native required-sign arm from the selected endpoint into the witness shore \(W\), of mass \(\ge 1-\varepsilon\). The opposite endpoint sees \(W\) in the wrong word. The common stationary receiver glues several **same-sign** native sources onto one packet in a target. One required-sign arm and one wrong-word arm do not meet the receiver’s hypotheses, and they do not produce a native law on the prescribed banks \((X,Y)\).

**Proof.**  
The receiver theorem requires actual source banks with flat rank floors and a common target, and it emits a star in the **positive** native sign of those sources. Hall’s opposite bank is defined by a complementary adjacency word. In the twin-cell model the required-sign flow from \(Y\) to \(W\) can be zero while Hall mass is \(7/8\). The numerical separation is recorded in `checks/check_07_common_receiver_rank_payments.py`. Dot-1’s own audit leaves the private-arm kernel unpaid. \(\square\)

### Theorem P8 (Hall shores are mixed and both-sign heavy)

On a residual R35 owner, let \(W\) be a Hall witness shore of polynomial mass, produced by U1 or by stationary same-tag Hall with \(C=p^{O(1)}\). Then:

1. \(G[W]\) is neither a clique nor an independent set;
2. each sign has an open row of conditional mass at least \((ep)^{-1}\mu(W)^\lambda\) on \(W\);
3. if U2 applies, \(G[W]\) contains every proper induced \(F\subsetneq H\), hence is \(H\)-free and not \(F\)-free.

**Proof.**  
(1) is Theorem P4. (2) is Theorem P3. (3) is Theorem U2, together with \(H\)-freeness of \(G\). \(\square\)

This is the residual-window replacement for the independent twin cell. The surviving obstruction is a mixed, both-sign heavy, wrong-word cell that already contains every proper motif of \(H\).

---

## 4. Full proofs of the Round-3 exclusions

### 4.1 Why fixed-price optimality is insufficient

R152 constructs, at fixed temperature, an \(H\)-free family with exact comparison
\[
\sum_x m(x)\Bigl(\frac{u'_x v'_x}{u_x v_x}\Bigr)^{1/T}\le 1
\]
and a matching cut whose native mass tends to \(0\). The proof uses a finite power optimum, tensor ranks, a matching perturbation, and a reoptimised prior that stays \(L^1\)-close to the tensor prior. None of those steps uses a variable sparse radius or proper-support score \(\eta>0\).

Theorem P6 shows that the same family is dense. A residual R35 owner cannot be dense: \(y_V=1/p\to 0\). Therefore R152 refutes only reduced closures that quote fixed-price comparison, inherited floors, tiny atoms, and \(H\)-freeness. It does not refute a residual-window theorem that also uses \(p\to\infty\) and (1.2).

### 4.2 Why single-shore comparison is insufficient

Let \(W\) have mass \(w\). The floor (1.2) and \(D(\mu_W\Vert\mu)=\log(1/w)\) give
\[
s D(\mu_W\Vert\mu)+\xi\log(p y_W)
\ge
s\log(1/w)+\xi\bigl(-1+\lambda\log w\bigr)
=
-\xi,
\]
because \(\xi\lambda=s\). The Hall width cancels. The remaining floor \(-\xi\) does not become negative when \(C\) grows. Inactive witnesses make the activity term larger, not smaller. Theorem P1 writes the same fact as an identity rather than a surrogate.

Multi-shore restriction to \(X\cup W\) does not repair this for the modified twin cell: if \(X\)-\(W\) is complete in the sparse sign and \(\mu(X)=\mu(W)=p^{-3}\), then \(y_{X\cup W}\ge 1/2-o(1)\), so \(p y\ge p/3\) and \(B_{X\cup W}\ge 9/20>0\) at the Alex sample \(p=10^6\), \(\xi=1/20\), \(\eta=1/10\). A large local radius helps proper nonpositivity.

### 4.3 Homogeneous exclusion, including the independent twin cell

The proof of Theorem P2 is the first place where residual atoms, the sparse radius floor, and Hall width meet.

Hall supplies polynomial mass, not macroscopic mass. Polynomial mass is enough: the floor is \(p^{-1-o(1)}\), while every residual atom is \(p^{-\omega(1/s)}\). A homogeneous shore of polynomial mass would have radius equal to a conditional atom, which is still \(p^{-\omega(1/s)}\). The two sides cannot meet.

The independent twin cell was the Round-2 finite model of nonconvertible Hall. On residual R35 it is illegal even before one inspects \(\eta\), the sparse cap on \(V\), or the multi-shore score of \(X\cup Z\). The modified cell survives because a rich internal graph on \(Z\) makes \(Z\) mixed, so Theorem P3 applies instead of Theorem P2: \(Z\) must have heavy rows in both signs, which a rich \(H\)-free graph can have.

### 4.4 U2 motifs do not produce \(H\)

A path \(P_4\) is a proper induced subgraph of \(C_5\). The five-vertex graph consisting of a \(P_4\) plus an isolated vertex is \(C_5\)-free and contains that \(P_4\). Thus the presence of every proper motif inside a cell is compatible with \(H\)-freeness. Because \(H\) is prime, two vertices of one uniform guard-word cell are twins relative to the frozen roots. For \(C_5\), every pair is distinguished by a third vertex, so those two cell vertices cannot play two roles of an induced \(C_5\) that also uses a distinguishing root. The cell can still contain \(C_5\)-motifs internally if the internal graph is not \(C_5\)-free; U2 only needs proper \(F\), and \(H\)-freeness of the host forbids internal \(H\).

### 4.5 Common receiver, rank payments, and imbalance

The common receiver converts several flat sources into one native star when the target is broader than the sum of deficits. Hall’s opposite bank is not a same-sign source. Rank payments force expansion of a stable packet, but a mixed Hall cell need not present a stable packet of positive rank relative to the original prices. Width-imbalance suppression can move testers outside two retained banks under measured inequalities \(m(Y)\le\varepsilon m(C)/8\) with \(\varepsilon=2^{-18}\); Hall does not force that imbalance, and a self-tester may still lie in another shard of an initial bank.

The ordinary activity simulator \(\chi\le D_\chi m\) with \(D_\chi=2^{18}c^{-4}\) approximates the active field on every cut. It supplies ordinary centres for activity-paying shores. It does not place those centres into a named Hall cell, and a narrow Hall shore of mass \(p^{-A}\) need not carry a polynomial share of activity.

### 4.6 Three-block sharpness remains

Outside the \(\log 3\)-moderate range, the values \(\alpha=(1/2,1/2,1)\), \(\omega=(2/3,2/3,1/3)\) satisfy the three-block rank constraints with product \(1/3\) on every block. Theorem G1-1 therefore cannot close G1 in Regime 3. Inside the \(\log 3\) range, native splitting \(\max(E_2,E_3)\ge\Omega((\log p)^{-2})\) is available, but sparse-sign ordinary density on a Hall shore of mass \(\gg 1/p\) is at most \(1/(p\mu(W))\ll 1\). Native splitting is not an ordinary split.

---

## 5. What a universal elimination theorem would have to do

A universal elimination theorem on residual R35 would take a nearfull nonconvertible Hall law \(Q\) produced by U1 or by stationary same-tag Hall, and derive one of:

- a native flow \(\Gamma\ge p^{-O(1)}\) on the prescribed banks;
- an induced copy of \(H\);
- a strict violation of full R35 optimality, using variable \(\mu\), sparse radius, or a multi-shore proper comparison.

Theorems P2–P8 reduce the unpaid object to the following conjunction.

> **Residual Hall cell.** A shore \(W\) with \(\mu(W)\ge p^{-O(1)}\), internally mixed, both-sign heavy, \(H\)-free, containing every proper \(F\subsetneq H\), serving almost every old tag by a nonconvertible required-sign tester, with opposite-bank word wrong, and with all homogeneous pieces of superpolynomial small mass.

No theorem in U1–U3, Dot-1 `25959c0`, or R152 excludes that cell. The common receiver does not supply the missing private arm. The closed-neighborhood invoice does not apply until a positive-rank stable packet is exhibited. Full variable-\(\mu\) comparison sees the cell as a polynomial-mass mixed shore whose local budget can remain positive.

That is the exact remaining gap. Closing it would simultaneously attack Strict Overlap Regime 3, Narrow-Role Width after Hall amplification, and Glue Lemma G1. The present manuscript does not close it.

---

## 6. Refuted routes, collected

1. **Fixed-price / LOGCARD / power-Gibbs closure.** Refuted by R152 as a reduced mechanism, and unavailable on R35 without a separate transport.
2. **Single-shore KL versus radius.** Refuted by width cancellation (Theorem P1 and Round 2).
3. **Independent twin-cell persistence on residual R35.** Refuted by Theorem P4.
4. **Unrepaired U3 constants.** Refuted by the missing factor \(c_k\).
5. **“R152 is an R35 counterexample.”** Refuted by Theorem P6: the hosts are dense.
6. **“Stationary Hall constants make \(W\) sparse-scale.”** Refuted by Theorem P5.
7. **“U2 motifs plus prime \(H\) give induced \(H\).”** Refuted by the module attachment of a uniform word cell and by the \(P_4\subset C_5\)-free host.

---

## 7. Exact remaining gap

The first unpaid implication is:

> On a residual exact R35 owner, exclude a mixed polynomial-mass nonconvertible Hall cell of the form in §5, or convert it into prescribed-bank native flow, induced \(H\), or a strict full-score violation.

Three concrete sub-obligations remain legitimate and uncompleted:

1. Produce the Dot-1 block-conditioned private-arm kernel on the same common receiver, or prove that its absence violates full R35 score.
2. Turn both-sign heaviness of \(W\) (Theorem P3) into a non-uniform attachment that distinguishes a prime \(H\), despite sparse-sign ordinary density \(\le 1/(p\mu(W))\).
3. Find a multi-shore variable-\(\mu\) comparison, on a carefully chosen union of a mobile bank and a mixed Hall cell, whose budget is forced negative. The modified twin-cell sample shows that the union \(X\cup W\) with complete sparse cross-edges does not do this.

Until one of those three is proved, Glue Lemma G1, Strict Overlap Regime 3, Narrow-Role Width, and general Erdős–Hajnal remain open.

---

## 8. Checkers

All scripts use `fractions.Fraction` for every quantitative comparison. `checks/run_all.py` runs the suite and exits 0.

| Script | Certifies |
|---|---|
| `check_01_repaired_u1_u2_u3.py` | U1 constants, U2 window, repaired \(c_k\), Hall bill |
| `check_02_stationary_hall_constants.py` | Stationary \(\Delta=1/4\), \(g_*\), width exponents |
| `check_03_homogeneous_mass_exclusion.py` | \(y=\) atom on homogeneous shores; residual floor contradiction |
| `check_04_r152_outside_r35_window.py` | Dense lexicographic hosts, matching perturbation, module mass |
| `check_05_full_r35_comparison.py` | KL cancellation, Euler coefficients, receiver integral, 3-block sharpness |
| `check_06_hall_width_radius.py` | Hall width, useless conditional sparse cap, modified twin-cell budget |
| `check_07_common_receiver_rank_payments.py` | Receiver deficits, guard invoices, imbalance gain |
| `check_08_remaining_gap_witnesses.py` | Mixed cell, twin-free \(C_5\), \(P_4\) without \(C_5\), G1 split floor |

The checkers certify arithmetic, finite witnesses, and residual-window comparisons. They do not search for a hard original optimizer, and they do not test general EH.
