# Computational lab report — General Erdős–Hajnal open gates

**Status.** General Erdős–Hajnal: **OPEN**. Strict Overlap: **OPEN**. Universal positivity: **OPEN**. Narrow-role width: **OPEN**.

This report records only numbers produced by the scripts in this directory. An obstruction to an intermediate lemma is never reported as a counterexample to the conjecture.

## 1. Synchronization

Read-only HEADs at the start of the lab:

| Branch | Requested snapshot | HEAD actually read |
|---|---|---|
| `research/astra-general-eh` | `ecf48ad` R40 | `ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b` |
| `research/dot2-general-eh` | `c55babb` R67 | `c55babbb21dccf959f87891b66cedc0208049362` |
| `research/dot1-general-eh` | `72b9660` R82 | `466c126` R83 (includes R82 handoff `72b9660`) |
| `research/dot3-general-eh` | `0dc4cdd` R150 | `0dc4cddc9694062481eb2f35be2382ed4c95d70c` |
| `research/grok-general-eh` | base at launch | `1d136f2`, then `5eebcd4` before this lab was committed |

No writes were made to `main` or to the four source research branches.

## 2. Original optimizer, not a surrogate

The original R35 objective on a support \(T\) is

\[
s H(\rho)+E_\rho\log(uv)-\xi\log y_T(\rho),
\]

with natural logarithms, feasible stable prices \(u\) and clique prices \(v\), and radius \(y_T\) equal to the maximum of the largest atom and the smaller of the two maximum open signed row masses.

At \(s=\xi=1/20\):

- All \(8+64+1024\) labelled graphs on \(n=3,4,5\) have **negative** full-graph score. On \(n=5\) the maximum is \(-1.2600079289044779\) (attained by \(C_5\) / Paley 5) and the minimum is \(-1.6654730370126427\).
- Named hosts, same parameters: \(C_6\) and \(K_{3,3}\) score \(-1.647241\); Paley 13 scores \(-2.030318\); the \(P_3\) matching array of size 4 scores \(-2.303914\).
- Proper conditional scores on these small hosts peak at \(0\), attained on singletons. That is the equality case of the proper comparison, not a hard-owner certificate.
- The hereditary rank-product floor \(\alpha_u(S)\omega_v(S)\ge e^{-\xi}\mu(S)^s\max(1/p,\mu(S))^\xi\) **fails** on these finite hosts at \(s=\xi=1/20\). On \(C_5\) the worst ratio is \(0.29819491506151663\) (15 of 31 nonempty masks fail). The floor is an asymptotic consequence of the hard regime, not a finite-\(p\) identity.
- \(C_5\) becomes positive (\(0.33596999026126684\)) only when \(s=1/\log 5\) and \(\xi=1/\sqrt{\log 5}\), while \(p=5/2\) remains tiny. A positive finite score is therefore not a hard R35 owner (claim S16, **FALSE** as a certification rule).

Reproduce: `scripts/01_original_optimizer.py` → `outputs/01_original_optimizer.json`.

## 3. Astra R40 — simultaneous matching array, owner obstruction, two-cofiber scaling

### 3.1 Audit separations, reconstructed exactly

History-ceiling host, \(d=4\), \(c=3/4\):

- Component stable prices on the two shores are equal.
- The audit triple factor \(1/(n^2 u_z)=8/c=32/3\) matches for \(n=2,3,4,8\).
- Price ratio in (40.11) is \(1/(2c)=2/3<1\).
- History mass is \(L=1/n\). For \(n=4\), \(L=1/4\).
- Small materialization \(n=2\) realizes the simultaneous matching array (40.19). Shore homogeneous numbers are large: \(\alpha(A)=\alpha(X)=2\), \(\alpha(Z)=32\).

Triple-ceiling host, \(n=4\): \(L=8/15\), native unit laws fit (\(n u_z\le 1\)).

These hosts refute the intermediate lifting claims S1 and S2. They do **not** refute the planted positive comparison: the R40 audit already records that both examples fail the full positive comparison, and the lab’s original scores on the small \(P_3\) arrays are negative.

### 3.2 Exact packing LP (40.2)

Deterministic boards:

| \(n\) | legal triples | exact \(L\) |
|---|---|---|
| 2 | 2 | \(1/5\) |
| 3 | 10 | \(359/520\) |
| 4 | 21 | \(19/22\) |

Every returned primal is feasible. Claim S15 **SURVIVES**.

### 3.3 Rank obstruction (40.18)

On the collapsed \(n=4\) history board, \(\operatorname{rank} S=\operatorname{rank} T=4\), \(\|ST\|_F=2\), \(h=1/4\). The history term \(\sqrt{h}\,\|ST\|_F=1\) is sharp, and (40.18) holds with right-hand side \(1.25\).

### 3.4 Explicit simultaneous arrays

The graph of \(n\) disjoint \(P_3\)s satisfies (40.19) for \(n=2,\ldots,6\). Each shore is independent, so \(\alpha=n\). For \(n\le 4\) the host is \(C_5\)-free and \(K_{2,2,2}\)-free, but shore \(\alpha=n\) is incompatible with the R40 conclusion that each shore has homogeneous numbers at most \(2p^2+2\). Claim S14 **FALSE**: the bare array is not yet the forced hard-owner pattern.

On labelled \(n=6\) graphs, size-2 arrays occur in 1140 \(C_5\)-free graphs, 1140 triangle-free graphs, and 600 \(C_4\)-free graphs. Size 2 is the maximum possible at \(n=6\).

### 3.5 Two-cofiber \((pD)^{-C}\) scaling

Host \(K_{n,n}\), original stable prices \(u=1/n\) (verified against the log-optimal iteration), \(D=1\) for flat bank priors and \(D=n\) for a Dirac bank prior.

At **original** prices, every tested row beats \((pD)^{-C}\) for the recorded \((n,C)\). Complete bipartite native flow is \(1\). Matching native flow at original prices is also \(1\), because the cap \((1/n)^2/(1/n)=1/n\) on each matching edge sums to \(1\). Claim S13 **SURVIVES** on these original-price panels. Survival is not a proof of the asymptotic gate.

At **unit** prices \(w=1\), matching native flow drops to \(1/n\). Then:

- \(n=4\), \(C=1\): \(\Gamma=1/4 < 3/8=(pD)^{-1}\)
- \(n=6\), \(C=1\): \(\Gamma=1/6 < 5/12\)
- \(n=8\), \(C=2\): \(\Gamma=1/8 < 49/256\)

Claim S13b **FALSE** for the unit-price model. Unit prices are feasible singleton prices; they are not the original log-optimal prices. This is a simplified-model stress test, recorded separately.

Reproduce: `scripts/02_astra_r40.py` → `outputs/02_astra_r40.json`.

## 4. Dot-2 R67 — cycles \(\ge 4\), cactus, global coldness

### 4.1 Triangle bound

On 12 explicit three-role panels, \(t+u\ge 1/(24 L^4)\) holds with zero failures. The tightest slack on this list is \(24\), attained by the complete bipartite triangle (\(t+u=1\), \(L=1\), bound \(1/24\)). The proved constant is consistent and not sharp on these panels. Claim S4 **SURVIVES**.

### 4.2 Four-cycles and five-cycles

Complete \(C_4\) blow-up, \(n=3\): full-cycle density \(1\), flipped density \(0\). Automatic reversal is false.

Matching \(C_4\), \(n=3\): original density \(1/27\le 1/3\) (cold on this panel), flipped count \(18\). Coldness does not forbid a flip.

Exhaustive cycle-edge graphs with parts of size 2 (\(65536\) graphs):

- full-cycle positive: \(32377\)
- full positive and flip zero: \(19881\)
- cold \(t\le 1/4\) and flip zero: \(18296\)
- cold \(t\le 1/4\) and flip positive: \(12288\)

Minimal witnesses have one full 4-tuple, \(t=1/16\), pair-law \(L=4\), and zero flipped 4-cycles (bits \(4383\), \(4411\), …). Claim S5 **FALSE**.

Complete \(C_5\) blow-up: flipped count \(0\) for \(n=3,4\). Affine \(C_5\) at \(n=3\): \(33\) full cycles and \(0\) flips. Matching \(C_5\) has positive flips. Claim S6 **FALSE**.

These are finite role panels, not hard owners, and not EH counterexamples. R67 already left cycles of length \(\ge 4\) unpaid. The exhaustive counts show that neither positivity of the original cycle law nor panel-coldness \(t\le 1/4\) forces the flipped law.

### 4.3 Cactus versus non-cactus

Two triangles sharing a vertex, parts of size 3: cactus density \(1\), flipped density \(0\) on the complete blow-up. Diamond (two triangles sharing an edge), parts of size 4: diamond density \(1\), flip density \(0\), \(K_4\) count \(0\). A complete blow-up of a cactus or a diamond does not automatically contain the fully flipped motif. The R67 cactus theorem needs paid proper faces **and** cold full-\(F\) reentry; the complete blow-up is not cold.

### 4.4 Geometric proper-face obstruction

The R67 §4 affine construction, evaluated exactly:

| \(r\) | \(d\) | \(M_0\) | proper \(r-1\) faces injective | full density vs product |
|---|---|---|---|---|
| 3 | 1 | 3 | yes | \(1/5\) |
| 3 | 2 | 2 | yes | \(1/9\) |
| 4 | 1 | 3 | yes | \(1/7\) |
| 4 | 2 | 2 | yes | \(1/16\) |

Injective proper faces give polynomial face caps after the distance pigeonhole in the writeup, while full density falls as the grid grows. Claim S3 **FALSE** as a generic promotion principle. The hosts are \(r\)-partite with large independent parts and fail the hard rank floor.

Reproduce: `scripts/03_dot2_r67.py` → `outputs/03_dot2_r67.json`.

## 5. Dot-1 R82 — persistent / intrastar / small-dual sectors and bank direction

### 5.1 \(K_6\) minus two edges

\(\alpha=2\), \(\omega=4\), missing edges \(\{01,23\}\). Original score \(-1.7179440379630755\). Not a hard owner. This is the finite witness that the unguarded \(3\times 3\) shortcut missed two marker guards.

### 5.2 Star sectors

\(K_{1,k}\) with an intrastar leaf edge and a disjoint persistent triangle:

| \(k\) | persistent mass | original score |
|---|---|---|
| 4 | \(3/8\) | \(-2.1418258185296914\) |
| 5 | \(1/3\) | \(-2.4380509166234443\) |
| 6 | \(3/10\) | \(-2.75590186574573\) |

The intrastar edge removes leaf 2 from the positive-direction splitter list of the center–leaf-1 edge. Persistent mass stays bounded below by \(3/10\) on these fixtures. R82 claimed no native cap for the persistent, intrastar, or unfiltered small-dual sectors; these hosts illustrate the sectors and fail the hard score.

### 5.3 Arbitrary fixed-bank direction reversal

Source positive edge \((0,2)\), named bank \(\{6\}\), exterior \(\{4,5\}\):

- named bank, direction \(+0-2\): empty
- named bank, reverse direction: \(\{6\}\)
- exterior, direction \(+0-2\): \(\{4\}\)

A global prescribed-direction splitter exists, and the named bank carries only the reversed direction. Claim S7 **FALSE**. Original score \(-1.9268910278285474\). R83 gives a splitter law on positive native edges under hard-owner hypotheses; it does not place that splitter in an arbitrary named bank.

### 5.4 Splitters are not a graph tautology

On all labelled graphs \(n=5\), of \(10240\) directed positive edges, \(4320\) have **no** prescribed-direction splitter. Claim S8 **FALSE**. R83 is an optimizer theorem, not a statement about every finite graph.

### 5.5 Domination preorder

All \(64\) labelled graphs on \(n=4\), \(76\) feasible opposite-price models, \(45\) nonvacuous cuts, \(0\) feasibility violations of the trial \(w_s^-=\max_{r\preccurlyeq s} w_r\). Claim S9 **SURVIVES**.

### 5.6 \(C_6\) blow-up

Order \(12\), \(\alpha=3\), \(\omega=4\), original score \(-2.316887880430906\). Induced \(C_6\) is present. R82 uses this shape as a signed-cycle fixture without a common apex.

Reproduce: `scripts/04_dot1_r82.py` → `outputs/04_dot1_r82.json`.

## 6. Dot-3 R150 — exterior dual packets versus the original optimizer

### 6.1 Width-credit dichotomy

Exact checks on uniform, Dirac, mild-tilt, and heavy-atom priors: every prior either admits a width step (150.1) or satisfies the KL / tail conclusions (150.2). Claim S10 **SURVIVES**.

### 6.2 Native versus exterior fixtures

Required sign = edge. Prices are the original stable prices of the 9-vertex host.

| fixture | \(\Gamma_{XY}\) | \(\Gamma_{X,K}\) | \(\Gamma_{Y,K}\) | original score |
|---|---|---|---|---|
| both cold | \(0\) | \(0\) | \(0\) | \(-1.9775021196025977\) |
| foreign warm | \(0\) | \(612/953\) | \(0\) | \(-2.0782615086966776\) |
| native warm | \(1\) | \(0\) | \(0\) | \(-2.078261508696677\) |

Exterior warmth \(612/953\) with native value \(0\) shows that a paid exterior tester is not a native return on the prescribed banks. Claim S11 **FALSE**. All three hosts have negative original score and proper conditional maximum \(0\); none is a hard R35 owner.

### 6.3 Transfer to the original R35 owner

\(C_5\), \(C_6\), \(K_{3,3}\), and the three fixtures all have negative original scores. R150 is proved on the logcard / power-Gibbs owner. The lab finds no hard R35 host on which to quote the alternative. Claim S12 **OPEN**.

### 6.4 Temperature arithmetic

R150 §2 displays \(S\le 1/100\) and

\[
S\bigl[14+2\log(2^{100})+2\log 5\bigr]\le 1/128.
\]

With natural logarithms, \(S=1/100\) satisfies the first two written lines and **fails** the \(1/128\) line. The largest \(S\) allowed by that line is \(5.012887148347987\times 10^{-5}\). Claim S17 **FALSE** as a reading of the displayed constant. This is an audit of the written arithmetic, not an EH obstruction. If the writeup intended a smaller \(S\), the native threshold \(g_N(b)=2^{-178}b^{37S}\) remains well-defined at the feasible \(S\) above.

Reproduce: `scripts/05_dot3_r150.py` → `outputs/05_dot3_r150.json`.

## 7. Strengthening census

| ID | Intermediate claim | Status |
|---|---|---|
| S1 | Two unit edge receipts plus rebuild give a paid triple | **FALSE** |
| S2 | Unit incident laws fitting native caps fit the triple cap | **FALSE** |
| S3 | Paid proper faces force full motif density | **FALSE** |
| S4 | Triangle flip \(t+u\ge 1/(24 L^4)\) | **SURVIVES** |
| S5 | Positive 4-cycle law yields a flipped 4-cycle | **FALSE** |
| S6 | Positive 5-cycle law yields a flipped 5-cycle | **FALSE** |
| S7 | Prescribed splitter always lies in an arbitrary named bank | **FALSE** |
| S8 | Every positive edge of every finite graph has a directed splitter | **FALSE** |
| S9 | R82 opposite-price preorder trial is feasible | **SURVIVES** |
| S10 | R150 width-credit dichotomy | **SURVIVES** |
| S11 | Exterior warmth equals native warmth on \(X,Y\) | **FALSE** |
| S12 | R150 transfers verbatim to the original R35 owner | **OPEN** |
| S13 | Original-price two-cofiber flow \(\ge(pD)^{-C}\) on tested panels | **SURVIVES** |
| S13b | Same bound at unit prices on matching panels | **FALSE** |
| S14 | Bare \(P_3\) array already has R40 small shore homogeneous numbers | **FALSE** |
| S15 | Exact packing LP (40.2) feasible on tested boards | **SURVIVES** |
| S16 | Positive finite original score certifies a hard owner | **FALSE** |
| S17 | Displayed R150 \(S=1/100\) meets every written temperature line | **FALSE** |

Reproduce: `scripts/06_strengthenings.py` → `outputs/06_strengthenings.json`.

## 8. Sharp constants recorded by the lab

- History-ceiling paid mass \(L=1/n\); for \(n=4\), \(L=1/4\).
- Triple-ceiling paid mass \(L=2/[c(n+1)]\); for \(n=4\), \(c=3/4\), \(L=8/15\).
- (40.18) history term sharp at \(\sqrt{h}\,\|ST\|_F=1\) on the \(n=4\) collapsed board.
- Triangle inequality slack at least \(24\) on the tested panels; equality with the constant \(1/24\) is not observed.
- Original \(K_{n,n}\) prices \(u=1/n\); matching native flow at those prices equals \(1\), while unit-price matching flow equals \(1/n\).
- Foreign-warm exterior native value \(612/953\).
- Feasible R150 temperature from the written \(1/128\) line: \(S\le 5.012887148347987\times 10^{-5}\).

## 9. Remaining mathematical obstacles

The lab does not close any of the four unpaid implications:

1. **Astra R40.** Exclude the simultaneous induced-matching array together with the quantitative owner obstruction, or produce a homogeneous power on one shore of every such array. Separately, the two-cofiber bound \((pD)^{-C}\) uniform in a superpolynomial ceiling \(D\) is unproved. Original-price panels here are too small and too structured to decide the asymptotic gate.
2. **Dot-2 R67.** Cycles of length \(\ge 4\) and non-cactus flip graphs remain unpaid. Finite panels show that positivity and panel-coldness do not force the flipped cycle. Global full-\(F\) cold reentry on a hard owner is stronger than panel-coldness and was not realized by these hosts.
3. **Dot-1 R82 / R83.** A prescribed-direction splitter on positive native edges does not land in the named obscure bank, and persistent / intrastar sectors remain without a native cap. The original score on the fixtures is negative.
4. **Dot-3 R150.** The foreign-warm branch is physically realizable: native flow on \(X,Y\) can vanish while an exterior tester is warm. Transfer of the logcard alternative to the original R35 entropy optimizer is untested on any hard owner, because no tested host is a hard owner.

The first missing implications named in the four handoffs remain unpaid. No conditional theorem in this lab is a complete solution of General Erdős–Hajnal.

## 10. Relation to the later localization note on this branch

After this lab began, `research/grok-general-eh` received `5eebcd4`, which records a partial original-owner localization lemma and a finite aligned-matching obstruction. That note is consistent with the lab findings S7 and S11: a tester or splitter can exist without distinguishing the prescribed pair inside the prescribed banks. The present directory does not re-prove that lemma. It supplies independent exact fixtures for the four source-branch gates.
