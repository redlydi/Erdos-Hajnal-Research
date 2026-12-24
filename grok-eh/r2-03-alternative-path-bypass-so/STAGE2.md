# Stage 2 — Obstruction G3: price-threshold sharpness, \(q\ge 3\) sinks, and modular-width exclusion

**Status: PARTIAL.** General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**. This note continues the full-support R35 route of Stage 1. It does not plant R40 banks, does not substitute LOGCARD / power-Gibbs owners, and does not declare a conditional theorem a full solution.

**Date:** 24 December 2026  
**Stage 1 commit:** `350934c`  
**Write scope:** `grok-eh/r2-03-alternative-path-bypass-so/` only

## 0. Synchronization

Read-only heads after `git fetch`:

| Branch | HEAD | Use in Stage 2 |
|---|---|---|
| `research/grok-general-eh` | `b3ec4a4` | Round-1 synthesis; Cloud-1 light-shore obstruction and unrestricted-range notes |
| `research/dot1-general-eh` | `25959c0` | R84 audit/handoff after `e9a2c04`; R83 native-mismatch module invoice |
| `research/dot2-general-eh` | `c55babb` | R67 `(67.Q)/(67.E)/(67.H)` and Kraft \(q\)-bank gap |
| `research/dot3-general-eh` | `b57c2b6` | R151 remains LOGCARD-only |
| `research/astra-general-eh` | `ecf48ad` | R35/R40 original optimizer and `(40.8)` |

Dot-1 advanced from `e9a2c04` to `25959c0` during this round. The new R84 notes keep Strict Overlap and general EH open. Their prime-lift obstruction shows that substitution of bounded prime pieces need not realize every prime host; that is compatible with Theorem F below, which excludes bounded modular width on a **hard R35 optimizer**, not on an arbitrary \(H\)-free graph.

The Round-1 unrestricted-range obstruction is the \(\log 2\) barrier of single-cut `(40.8)`: outside the widened moderate range, two flat shore incomes may each fall to at most \(1/2\). Cloud-1 Theorem G1 / `(G3)` is a different rank-price exclusion on heavy array shores. Stage 2 addresses both the unrestricted full-support price question and the modular extension of cograph exclusion.

## 1. Question 1 — sharpening the collapse past \(p^{-1+\delta}\)

### 1.1 The Stage-1 threshold is sharp for the max-row bill

Stage 1 Theorem B bounds a pairwise native bill on the warm set \(W_\delta=\{u_i\ge p^{-1+\delta}\}\) by
\[
E_{jk}\le\frac q c\,p^{-\delta}.
\]
The same max-row estimate at a colder threshold \(u_i\ge p^{-C}\) gives
\[
E_{jk}\le\frac q c\,p^{C-1}.
\tag{S2.1}
\]

**Theorem S2.1 (sharpness of the Stage-1 bill).** Fix \(c\in(0,1]\) and an integer \(q\ge 2\).

1. If \(C=1\), the majorant `(S2.1)` equals \(q/c\), a positive constant. On two half-shores the crude income sum tends to \(2\) while \(1+E\) can be at least \(3\). The income test does not fire.
2. If \(C>1\), the majorant tends to \(+\infty\). The income test does not fire.
3. Raising \(q\) does not repair the boundary \(C=1\): the income surrogate grows like \(q\), while the total pair-bill majorant grows like \(\binom q2\cdot(q/c)\).

**Proof.** Substitute \(C=1\) and \(C>1\) into `(S2.1)`. The rational comparisons for integer \(C\) and integer \(p\) are checked in `checks/verify_stage2_price_barrier.py`. \(\square\)

Thus the Stage-1 collapse **cannot** be sharpened from \(p^{-1+\delta}\) to \(p^{-C}\) for arbitrary fixed \(C\) by the same max-row native-bill estimate. The obstruction is quantitative: once stable prices drop to order \(p^{-1}\), a combinatorial density \(1/p\) produces a native bill of order \(1\).

### 1.2 The unrestricted range does not change the full-support test

The \(\log 2\) barrier belongs to planted `(40.8)`. There the relevant shores are fixed relative restrictions of R36 stocks, and the flat income \(b_S^*=(1-t)e^{-\xi}\mu(S)^t\) may fall to at most \(1/2\) when
\[
\limsup\bigl(s\xi\log p+\xi\log(p y_S)+\log\omega(S)\bigr)\ge\log 2.
\]
Stage 1 never used that moderate-range hypothesis. On a **constant-mass** warm subset of the full support, \(\mu(W)\ge c>0\) and \(t\to 0\) give \(\mu(W)^t\to 1\). Two half-shores then have crude incomes summing to a quantity tending to \(2\), independently of \(\omega(S)\) and of \(p y_S\). The Stage-1 collapse therefore already holds in the unrestricted range.

The proposed unrestricted-range repair — produce \(q\ge 3\) mutually cold sinks and lift \(\log 2\) to \(\log q\) — is unnecessary for that constant-mass full-support test, and unavailable on the cold core left by Theorem C.

### 1.3 Why \(q\ge 3\), R84, and Kraft do not extract cold sinks on the cold core

After Theorem C, a set of \(\mu\)-mass \(1-o(1)\) has \(u_i<p^{-1+\delta}\). On that core the same max-row estimate permits native bills of order \(p^{\delta}\) or larger. The diagnostic fixture with \(u=p^{-2}\) and density \(1/p\) produces bill \(p\).

- **Iterating Theorem A with \(q=3,4,\dots\)** adds more income, and also adds \(\binom q2\) pair bills. On a native-cold warm set this is harmless because each bill tends to \(0\). On the cold core the bills do not tend to \(0\), and larger \(q\) makes the total bill larger.
- **Dot-1 R84** returns either a nearfull tree law on prescribed banks or a foreign/self tester. The direct tree branch is a success event for those banks. The tester branch does not certify that the banks are pairwise native-cold.
- **Dot-2 Kraft** gives a \(\log q\) local gap only after \(q\) mutually cold banks already exist. Splitting one shore of a cold pair does not create a cold \(K_q\).

**Theorem S2.2 (no cold-sink extraction on the Stage-1 core).** The Stage-1 argument does not produce \(q\ge 3\) mutually native-cold physical sinks of constant mass on the cold core \(\{u_i<p^{-1+\delta}\}\). On that core the max-row native bill need not vanish, so Theorem A does not yield a contradiction.

This is a limitation of the present estimate. It is not a construction of a hard optimizer.

### 1.4 A weighted window, still short of a mass collapse at \(p^{-C}\)

R35 supplies \(m_i\le u_i\) and \(\alpha_u(V)=1\). If a sparse hard sample also obeys a homogeneous cap \(\alpha_{\mathrm{num}}(V)\le p^{A}\) for a fixed \(A\), then every stable set of \(u\)-weight \(1\) that sits entirely inside \(\{u_i\le p^{-C}\}\) needs cardinal at least \(p^{C}\). For \(C>A\) that is impossible. The standard sparse encoding gives homogeneous numbers of order \(p^{O(1)}\), typically \(A>1\). Combined with Theorem C, a heavy stable set must then use some vertices in a window
\[
p^{-A}\lesssim u_i<p^{-1+\delta}.
\]
This localizes **weighted rank**. It does not force \(\mu(\{u_i\ge p^{-C}\})\to 0\) for \(C>1\), because a small set of warmer atoms can carry the stable budget while most mass remains colder.

Cloud-1 `(G3)` likewise needs both a homogeneous cap and a mass lower bound. Light shores with \(\mu(S)<\mu_*(p)\) evade that test. The full-support cold core can evade the same comparison if its mass is large while its homogeneous number is controlled only by the sparse encoding.

## 2. Question 2 — extending cograph exclusion

### 2.1 Bounded modular width

Write \(\mathrm{mw}(G)\) for the modular width of \(G\): the maximum order of a prime quotient in the modular decomposition tree. Cographs are exactly the graphs of modular width at most \(2\).

**Lemma S2.3.** For every fixed integer \(k\ge 2\) there exists \(\delta_k>0\) such that every graph of order at most \(k\) is \(\delta_k\)-EH-valid.

**Proof.** There are finitely many graphs of order at most \(k\). Every graph of order at least \(2\) has homogeneous number at least \(2\). The minimum of \(\log\mathrm{hom}(G)/\log|G|\) over this finite list is therefore positive. Equivalently, one may take \(\delta_k=1/d_k\) where \(d_k\) is large enough that \(\mathrm{hom}(G)^{d_k}\ge|G|\) for every such \(G\). The exhaustive computation for \(k=5\) is in `checks/verify_stage2_modular_width.py`: the minimum homogeneous number is \(2\) in orders \(2\) through \(5\), and \(C_5\) is the order-\(5\) witness. \(\square\)

Series and parallel nodes have complete or empty quotients of arbitrary order, hence are EH-valid with exponent \(1\). Prime nodes of a width-\(\le k\) graph have order at most \(k\), hence are \(\delta_k\)-EH-valid, and the same holds for their induced subgraphs.

**Theorem F (bounded modular width exclusion).** For every fixed \(k\ge 2\), no hard R35 optimizer in the hard limit has modular width at most \(k\).

**Proof.** Every quotient in the modular decomposition tree is \(\delta\)-EH-valid for \(\delta=\min(1,\delta_k)>0\). Literal modules have repair factors \(\lambda=1\). Choose the R67 exponent \(r=r(\delta)\). Since \(s\to 0\), eventually \(rs<1\). R67 `(67.E)` then bounds leaf entropy by \(O_{k}(\xi\log p)\). The hard-limit atom cap gives \(H(\mu)\ge\log(1/M)\ge((1-o(1))/s)\log p\). These are incompatible because \(s/\xi\to 0\). \(\square\)

**Corollary F1.** Stage 1 Corollary E1 is the case \(k=2\).

**Corollary F2.** A hard optimizer, if one exists, has unbounded modular width along the hard-limit sequence: some prime modular quotient has order tending to infinity.

Theorem F is unconditional on the original optimizer. It uses \(H\)-freeness only insofar as the hard-limit setup is the usual sparse optimizer reduction; the entropy comparison itself is owner-internal.

### 2.2 Near-modules with bounded native mismatch

R67 `(67.H)` permits overlapping tags if the repaired hull prices \(\lambda_i^u,\lambda_i^v\) remain positive. If each tag satisfies
\[
\sum_j e_{ij}\le\theta\, b_i
\]
with a fixed \(\theta<2\), the repaired value obeys
\[
\lambda_i\ge 1-\theta/2>0.
\]
The repair bill \(\mathbb E\log\bigl(1/(\lambda_i^u\lambda_i^v)\bigr)\) is then \(O_\theta(1)\). On the hard-limit scale \(\log(1/M)\ge((1-o(1))/s)\log p\to\infty\), a constant bill is \(o(\log(1/M))\).

**Theorem G (near-modular entropy exclusion).** Suppose \(V\) admits a decomposition tree whose every quotient is \(\delta\)-EH-valid for one fixed \(\delta>0\), and whose native mismatch on every node obeys a uniform bound \(\theta<2\) as above. Then the same entropy comparison as in Theorem F excludes a hard R35 optimizer, once \(s\) is small enough that \(r(\delta)s<1\).

**Proof.** R67 `(67.E)` with the repair correction adds \(r\) times the expected repair bill. A constant bill does not change the comparison \(O(\xi\log p)\) versus \(\Omega((\log p)/s)\). \(\square\)

Theorem G is the natural coupling of the R83 native-mismatch invoice with R67 `(67.E)/(67.H)`. The R83 near-pure cover invoice additionally asks for a qualitative Rödl credit \(c_H\) and widths between \(p^{-C}\) and \(1/p\). Stage 2 does not extract such a cover.

### 2.3 What remains larger than bounded modular width

The largest class excluded unconditionally on exact original R35 by the present entropy route is:

1. graphs of bounded modular width, including all cographs;
2. near-modular hosts whose quotients stay \(\delta\)-EH-valid for a fixed \(\delta\) and whose native mismatch stays below a fixed repair threshold \(\theta<2\).

The following classes are **not** excluded.

- Arbitrary \(H\)-free graphs. A prime \(H\)-free host may itself be a large prime graph.
- Graphs of bounded VC-dimension. \(H\)-freeness does not imply bounded VC-dimension: bipartite graphs are \(C_5\)-free and have unbounded VC-dimension. Bounded VC-dimension would already give polynomial EH by the Fox–Pach theorem, but that hypothesis is not available here.
- Hosts to which BNSS / CSSS iterative sparsification is applied with raw Rödl density. In the R35 residual window a Rödl set of mass \(\exp(-c_H(\log p)^2)\) still satisfies \(\mu(S)^\lambda\ll p^{-2}\), so the radius floor does not fire. The Stage-1 collapse \(u_i<p^{-1+\delta}\) does not enlarge those Rödl sets.
- Prime-quotient decompositions whose prime quotients are only \(H\)-free. \(H\)-freeness of a quotient is weaker than EH-validity, and `(67.Q)` needs EH-validity.

### 2.4 Coupling \(H\)-freeness with the cold-price collapse

The proposed extraction — from \(u_i\le p^{-1+\delta}\) plus \(H\)-freeness, produce a \(\delta\)-EH-valid quotient with repair bill \(o(\log(1/M))\) — is not obtained.

The cold-price collapse changes the input: native bills on the remaining core need not be small, so native mismatch between candidate blocks need not fall below the Theorem G threshold. Majority-sign quotients of an \(H\)-free host need not be \(F\)-free for a proper \(F\subset H\). Without \(F\)-freeness or bounded quotient order, `(67.Q)` does not apply.

Dot-1 R84’s new prime-lift construction is consistent with this gap: prime hosts can remain prime after the displayed satellite lift, so a substitution-only decomposition cannot be assumed.

## 3. Exact remaining gap after Stage 2

A hypothetical hard original optimizer must now satisfy all of the following.

1. \(\mu(\{u_i\ge p^{-1+\delta}\})\to 0\) for every fixed \(\delta\in(0,1)\), including in the unrestricted range.
2. The max-row bill estimate does not force the stronger mass collapse at \(p^{-C}\) for fixed \(C\ge 1\).
3. The cold core need not contain \(q\ge 3\) mutually native-cold constant-mass sinks.
4. Modular width tends to infinity, and any near-modular cover either loses EH-validity of some quotient or has native mismatch above the repair threshold.
5. Homogeneous sets of cardinal \(p^{O(1)}\) may still be only \(n^{o(1)}\).

The unpaid implication is unchanged in substance, and sharper in its input:

> On the original R35 optimizer, after the warm-price collapse and the bounded-modular-width exclusion, use \(H\)-freeness to extract either a homogeneous set of size \(n^\gamma\) or a \(\delta\)-EH-valid quotient of unbounded prime pieces with repair bill \(o(\log(1/M))\).

Until that implication is proved, General EH remains open.

## 4. Verification

```bash
PYTHONDONTWRITEBYTECODE=1 python3 grok-eh/r2-03-alternative-path-bypass-so/checks/run_all.py
```

Stage-2 scripts:

- `checks/verify_stage2_price_barrier.py`
- `checks/verify_stage2_modular_width.py`
