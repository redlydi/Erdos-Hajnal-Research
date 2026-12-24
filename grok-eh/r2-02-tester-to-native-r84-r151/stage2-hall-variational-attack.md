# Stage 2 — Attack on nearfull nonconvertible Hall on the exact original R35 optimizer

**Status: PARTIAL.** The Stage-1 residual survives. Nearfull nonconvertible Hall on original R35 is not converted into an admissible native return, and it is not excluded by the full variational inequality, cell pigeonhole, twin coupling, R84 iteration, or \(H\)-freeness for a twin-free forbidden graph. General Erdős–Hajnal remains **OPEN**. No conditional lemma is declared a full solution. LOGCARD / power-Gibbs is not substituted for R35.

Stage 1 (`tester-to-native-r84-r151.md`, PR #5) transported R151 Hall to original R35 through the R83/R84 LOG repair. The unpaid object is a law \(Q\) of mass \(\ge 1-\varepsilon\) on nonconvertible testers, with ordinary column \(\le C m_v\).

This note attacks that population with the exact original objective
\[
\Phi(\lambda,u',v')=s H(\lambda)+\mathbb E_\lambda\log(u'v')-\xi\log y_{\operatorname{supp}\lambda}(\lambda).
\]

---

## 1. What Hall already forces, and what it does not

**Theorem W (polynomial witness width).**  
Let \(W\) be the physical support of the Hall tester marginal. Ordinary column capacity \(\le C m_v\) and Hall mass \(\ge 1-\varepsilon\) give
\[
C\,\mu(W)\;\ge\; 1-\varepsilon,\qquad\text{hence}\qquad \mu(W)\;\ge\;\frac{1-\varepsilon}{C}.
\]
The witnesses are already vertices of the original support \(V\), because R35 assumes \(m_x>0\) on every vertex of the owner. Hall does not create a new shore outside \(V\).

For the Stage-1 sample \(C=2/(\varepsilon B_*)\) with \(\varepsilon=1/8\) and \(B_*=1/16\), one has \(C=256\) and \(\mu(W)\ge 7/2048\). Width is inverse-polynomial, not macroscopic.

Polynomial width is the strongest unconditional consequence of the Hall columns. It is not a score contradiction: the optimizer already lives on a large graph, and a polynomial-width subset can have nonpositive proper score.

---

## 2. Multi-shore variational perturbation

Write \(w=\mu(W)\) and \(\mu_W=\mu(\,\cdot\mid W)\). Three perturbations are available.

### 2.1 Full-support convex tilt

The measure
\[
\lambda_\theta=(1-\theta)\mu+\theta\mu_W
\]
is a probability on the full support \(V\). Global optimality gives \(\Phi(\lambda_\theta,u,v)\le\eta=\Phi(\mu,u,v)\). The tilt cannot raise the score. On an atom of \(W\),
\[
\frac{\lambda_\theta(v)}{m_v}=(1-\theta)+\frac{\theta}{w}.
\]
For the Stage-1 floor \(w\ge 7/2048\) and \(\theta=1/4\), that ratio equals \(3/4+(1/4)\cdot(2048/7)\). The KL cost \(D(\mu_W\|\mu)=\log(1/w)\) is finite; the surrogate \(\log(1/w)<1/w-1\) gives \(2041/7\). Finite cost is not a violation.

### 2.2 Proper restriction to the witness shore

If \(W\neq V\), R35 requires every prior and every feasible price on \(W\) to have score \(\le 0\). In particular \(\Phi(W,\mu_W;u,v)\le 0\), while the full score equals \(\eta>0\). Those two facts are the definition of a hard owner. They do not conflict: proper sub-scores of a positive owner are allowed to be nonpositive.

The comparison form of the same restriction is Astra R35 (2):
\[
B_W(\mu_W)=s D(\mu_W\|\mu)+\xi\log\bigl(p\, y_W(\mu_W)\bigr)+\xi\bigl(1-\mathbb E_{\mu_W}\pi_x/m_x\bigr)-\eta.
\]
Any feasible log-price gain on \(W\) is at most \(B_W\). A contradiction would require \(B_W<0\), because the zero gain of the old prices already needs \(B_W\ge 0\).

### 2.3 The width cancels against the radius floor

R35 (3) supplies \(y_W\ge (ep)^{-1} w^\lambda\) with \(\lambda=s/\xi\). Therefore
\[
\log(p y_W)\;\ge\; -1+\lambda\log w,
\]
and
\begin{align*}
s D(\mu_W\|\mu)+\xi\log(p y_W)
&\;\ge\; s\log(1/w)+\xi(-1+\lambda\log w)\\
&\;=\; s\log(1/w)-\xi+s\log w\\
&\;=\; -\xi,
\end{align*}
because \(\xi\lambda=s\). The Hall width \(w\) cancels. The remaining floor is \(-\xi\), independent of \(C\) and \(\varepsilon\). After adding \(\xi(1-\mathbb E_{\mu_W}\pi/m)-\eta\), the budget is not forced negative.

Inactive witnesses make the activity term larger, not smaller: if \(\mathbb E_{\mu_W}\pi/m=0\), the contribution is \(+\xi\). Tilting onto low-activity testers is variationally cheap. Exact surrogate samples are in `checks/check_05_variational_tilt.py`: at \(\xi=1/10\), \(\eta=1/100\), the inactive budget lower surrogate exceeds the active one by \(1/5\).

### 2.4 Price moves on \(W\)

A price increase on \(W\) must be paid by a decrease elsewhere to keep \(\alpha_u(G)=\omega_v(G)=1\). Hall does not determine whether \(W\) is stable, a clique, or mixed. The finite barrier of §5 realises \(W=Z\) as a stable set whose constant price is already tight: \(u(Z)=1\). No free boost remains.

### 2.5 Interface with the mobile bank

The bipartite interface between a mobile bank \(X\) and a wrong-word cell \(W_{w^*}\) has a prescribed sign from every witness to the selected endpoint, because Hall testers carry the required sign to that endpoint. The sign from the same witnesses to the opposite endpoint is the wrong word. Completing that interface to an induced copy of \(H\) is an \(H\)-dependent question. It is not forced by the variational inequality.

**Conclusion of §2.** The full R35 objective sees the Hall population as a polynomial-width subset of the existing support. Every legal tilt is either a full-support competitor, which cannot beat \(\eta\), or a proper restriction, whose budget remains compatible with \(B_W\ge 0\).

---

## 3. Guard-word cell collapse

R151 partitions nonconvertible testers by selected side, bank membership, and the adjacency word to the \(k\) old labels. The number of cells is
\[
J=6\cdot 2^k.
\]
If the history length \(k\) is \(O(|V(H)|)\), then \(J=2^{O(|V(H)|)}\) is a constant for each fixed \(H\).

**Theorem P (cell concentration).**  
Hall mass \(\ge 1-\varepsilon\) implies that some wrong cell \(w^*\) carries mass \(\ge (1-\varepsilon)/J\). For \(k=2\) and mass \(7/8\), \(J=24\) and the cell floor is \(7/192\).

On each old tag with retained tester mass \(\ge 1/2\), R151 already selects a concrete cell of conditional mass \(\ge 1/(4J)\). Theorem P is the global form of the same pigeonhole.

**Same-cell twins.** Every witness in \(w^*\) has the same adjacency word to all \(k\) old labels. Relative to those labels, the cell is a set of twins. The signs among the witnesses themselves remain free.

Two consequences follow, and neither is a native return.

1. **No distinction of the marked pair.** If two witnesses have the same sign to both endpoints of a weak pair, neither witness distinguishes that pair. Common blockers and common non-neighbours are the typical nonconvertible words.
2. **Cloning preserves \(H\)-freeness for twin-free \(H\).** If \(H\) has no two vertices with identical neighbourhoods, an induced copy of \(H\) can use at most one witness from a cell whose only contacts with the rest of the copy are through the frozen roots. Duplicating a cell witness therefore does not create \(H\). \(C_5\) is twin-free: every pair of \(C_5\)-vertices is distinguished by a third vertex. The checker verifies that finite statement exactly.

Cell collapse therefore produces a constant-mass twin class in one wrong word. Twin classes are modules. Modules are compatible with \(H\)-freeness precisely when \(H\) is twin-free, which is the hard case for general EH.

If \(k\) grows faster than a function of \(|V(H)|\), then \(J\) is no longer constant and even the cell floor \((1-\varepsilon)/J\) may be tiny. The attack then loses the constant-mass cell as well.

---

## 4. Iterating R84 on the witness cell

Treat \(W_{w^*}\) as a new mobile bank and run R84 on the pair \((X,W_{w^*})\) in the required tester sign.

Hall already makes this interface warm: every served record has the required sign from the selected endpoint to its tester. On the finite barrier of §5 the \(X\)–\(Z\) graph is complete, and the native flow equals \(1\). R84 therefore returns a direct native law on \((X,Z)\), or a tester of that new cut.

That output is not an admissible return on the original prescribed pair \((X,Y)\):

- the native law lives on \(X\times Z\), not on \(X\times Y\);
- the \(Y\)-signs of \(Z\) remain the wrong word, so conversion onto \(Y\) still fails;
- a further tester of the \((X,Z)\) cut is a fourth coordinate, the third-stock iteration already recorded in Round 1.

Simultaneous polar descent on \((X,Z)\) can drop rank of that union. Rank drop is potential progress, not a native \(X\)–\(Y\) arc.

Coupling two witnesses \(v,v'\in w^*\) with one old record produces a star or a triangle in the tester sign, plus the free sign \(vv'\). For general \(H\) that motif is not forbidden. For \(C_5\), the barrier realises the motif with no induced \(C_5\).

---

## 5. Exact finite barrier

The obstruction is realised by an explicit family. For each \(n\ge 2\) let \(X,Y,Z\) be disjoint \(n\)-sets, with edges exactly the matching \(x_i y_i\), the complete bipartite graph \(X\)–\(Z\), and the complete bipartite graph \(Y\)–\(Z\). No internal edges.

**Verified properties** (`checks/check_06_word_cell_barrier.py`, exact enumeration):

| Property | Value |
|---|---|
| Induced \(C_5\) | absent for \(n=2,3,4\) |
| Native \(X\)–\(Y\) flow, uniform priors, unit prices | \(\Gamma=1/n\) |
| Hall mass | \(1\) |
| Ordinary column / \(m_z\) | \(C=3\) |
| Witness width \(\mu(Z)\) | \(1/3\) |
| Convertibility | none: every tester lies outside \(X\cup Y\) |
| Word cell | unique: every \(z\) is complete to \(X\cup Y\) |
| Twin type | true twins: \(Z\) independent |
| R84 flow on \((X,Z)\) | \(1\), while \(\Gamma_{XY}=1/n\) |
| \(\alpha(G)\), \(\omega(G)\) | \(n\), \(3\) |
| Constant prices | \(u=1/n\), \(v=1/3\) |
| Indicator KKT \(\sum_{x\in I}m_x/u_x\le 1\), \(\sum_{x\in C}m_x/v_x\le 1\) | holds for \(n=3\), both sides equal to \(1\) |
| Same KKT tests | fail for \(n=2\) (clique cost \(3/2\)) and \(n=4\) (stable cost \(4/3\)) |

The \(n=3\) instance therefore satisfies: \(C_5\)-freeness, feasible constant prices, the first-order indicator KKT tests, nearfull nonconvertible Hall, and a unique wrong-word twin cell.

It is **not** a hard R35 optimizer. The failed hard hypotheses are listed exactly:

1. Sparse positive row cap: every \(z\) has open positive row mass \(2/3\), larger than every late \(1/p\).
2. Tiny atoms: \(M=1/9\) at \(n=3\).
3. Positive optimal score \(\eta>0\): not established; constant prices on this graph are comparison prices.
4. Proper-support nonpositivity for every prior and every feasible price: not established.
5. Full variable-\(\mu\) stationarity R35 (1): the graph is not vertex-transitive, and activity is not computed.
6. Hereditary rank floor at hard-limit parameters \(s,\xi,p\): not imposed.

The barrier is a first-order / structural witness, not an EH counterexample and not a hard-owner counterexample. Its role is to show that the Stage-2 weapons do not close Hall by themselves.

A hard-owner barrier would have to add \(\eta>0\), proper nonpositivity, the sparse cap, and tiny atoms, while keeping nearfull nonconvertible Hall. No such finite host is known. Cloud 3 found no hard owner among the labelled graphs on \(n\le 5\).

---

## 6. Strongest partial elimination theorem

**Theorem S2.**  
Work on the exact original R35 optimizer. Let \(Q\) be a nearfull nonconvertible Hall law with ordinary column capacity \(C m_v\), as produced by Stage 1 Theorem H. Then all of the following hold.

1. The physical witness set \(W\) has width \(\mu(W)\ge (1-\varepsilon)/C\).
2. Every full-support convex tilt of \(\mu\) toward \(\mu_W\) is a legal competitor and cannot raise the optimal score.
3. The proper-support budget on \(W\) has a width-independent floor after the R35 radius comparison: the KL term and the radius term cancel to \(-\xi\). Polynomial Hall width does not force \(B_W<0\).
4. If the history length is \(O(|V(H)|)\), some wrong word cell \(w^*\) carries constant Hall mass, and its witnesses are twins relative to the old labels.
5. Same-cell twins do not distinguish the marked pair. For twin-free \(H\), cloning inside the cell preserves \(H\)-freeness.
6. R84 on \((X,W_{w^*})\) sees a warm tester interface and does not produce a native law on \((X,Y)\).
7. The \(C_5\)-free family of §5 realises 1–6 together with first-order indicator KKT at \(n=3\).

No clause produces an admissible native return on the prescribed banks, a strict original-score violation, or an induced copy of a general forbidden \(H\).

---

## 7. Remaining irreducible obstruction

The unpaid implication is now:

> On a hard original R35 owner, exclude a polynomial-width twin cell of nonconvertible testers whose Hall law serves almost every old record, or derive a strict violation of \(\Phi\) from the full variable-\(\mu\) comparison on that cell.

Three facts keep the obstruction irreducible with the present tools.

- The variational budget does not see the Hall constant \(C\) after the radius floor is inserted.
- Twin-cell collapse is compatible with \(H\)-freeness for the twin-free graphs that dominate the general problem.
- First-order KKT, \(C_5\)-freeness, and nearfull Hall coexist on a finite graph that fails the hard sparse-cap and positive-score hypotheses.

A successful next attack has to use a hard-owner ingredient that the §5 barrier lacks: the sparse row cap, tiny atoms, \(\eta>0\), or proper-support nonpositivity on a carefully chosen multi-shore restriction that includes both a mobile bank and the twin cell.

---

## 8. Checkers

| Script | What it certifies |
|---|---|
| `checks/check_05_variational_tilt.py` | Hall width floor, KL surrogate, radius/KL cancellation, inactive activity advantage |
| `checks/check_06_word_cell_barrier.py` | \(C_5\)-freeness, Hall data, twin cell, R84 iteration, indicator KKT at \(n=3\), sparse-cap failure |

All quantitative comparisons use `fractions.Fraction`. The checkers do not search for a hard original optimizer.
