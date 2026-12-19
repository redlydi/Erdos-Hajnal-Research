# General EH: exposure on whole blocks, with an explicit failure budget

Read-only input: [notes/general-eh.md §§2–4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5ef1c8c5750c218da876626a619170a26f27f5fa/notes/general-eh.md#2-proven--mixed-templates-and-aggregate-errors).
Here \(A=\alpha(G),W=\omega(G),P=AW\), and \(\Phi=H\) if the chosen ambient orientation is \(G\), \(\Phi=\overline H\) if it is \(\overline G\). In the latter case all parameters below are taken in the complement. The lemmas are symmetric under this operation; no induced \(2K_2\) in the target, degree assumption on the target, or edge modification is used. Status: **general EH remains open**.

## 1. PROVEN: an ordinary hereditary power bound gives an exact two-rank moment

Suppose a hereditary class \(\mathcal C\) satisfies \(h(F)=\max(\alpha,\omega)\ge C|F|^\nu\), with \(0<C\le1,\nu>0\). Then there is a fixed \(q=q(C,\nu)\) such that, on every \(F\in\mathcal C\), all nonnegative weights \(s_i,t_i\) with stable \(s\)-sum and clique \(t\)-sum at most one satisfy
\[
  \sum_i (s_i t_i)^q\le1. \tag{E1}
\]
This direction does **not** require substitution closure, or primeness of the excluded graph.

Indeed let \(z_i=s_i t_i\), and sort decreasingly. Each coordinate is at most one, so both \(s_j,t_j\) on the first \(j\) vertices are at least \(z_j\). Hence their induced homogeneous number is at most \(1/z_j\) and \(z_j\le C^{-1}j^{-\nu}\) whenever \(z_j>0\). Put \(p_0=2/\nu\) and \(M=\max(1,C^{-p_0}\sum_{j\ge1}j^{-2})\); then \(\sum z_i^{p_0}\le M\). Take \(q=p_0+1+\lceil\log_2 M\rceil\). If \(z_{\max}\le1/2\), interpolation gives total at most \(M2^{-(q-p_0)}\le1\). Otherwise put \(z=z_{\max}\). For every other vertex, its pair with the maximizer is either stable or a clique, so its corresponding coordinate is at most \(1-z\) (the maximizer's two coordinates are both at least \(z\)). Thus all the other products are at most \(1-z\), their \(q\)-sum is at most \(M(1-z)^{q-p_0}\le1-z\), and the maximizer contributes at most \(z\). This proves (E1).

In a putative induction on \(|H|\), use this with the already proved smaller forbidden graph \(J=\Phi[V(\Phi)\setminus R]\). This is an induction hypothesis only on strictly smaller forbidden patterns, not on \(H\)-free quotients. The classical [Alon–Pach–Solymosi substitution theorem](https://math.nyu.edu/~pach/publications/alon.pdf) already gives a different reduction for nonprime targets; the local lemma below also handles a single pin in a prime target.

## 2. PROVEN: priced exposure and the exact complementary failure statement

Let \(B_1,\ldots,B_k\) be disjoint nonempty proper blocks in the chosen orientation and \(F\) any signed template (an ordinary graph) on their indices. For \(i\ne j\), let \(\delta_{ij}\) be the actual density of wrong pairs for sign \(F(ij)\). Let \(R\) be a nonempty proper set of already exposed vertices of \(\Phi\), and \(J=\Phi-R\), with \(t=|J|\ge2\). A pin \(X\) is an actual labelled induced copy of \(\Phi[R]\) outside all the blocks. A needed type \(\sigma\) is the exact bit-vector of a vertex of \(J\) to \(R\). Write \(S(X)\) for the indices whose original block contains at least a \(\theta\)-fraction of **each needed exact type** to \(X\), for \(0<\theta\le 1/2\). No independence of the coordinates is implied. If \(R\) is a module of \(\Phi\), only the all-zero and all-one types can be needed; they are the actual vertices anticomplete and complete to the whole pinned module.

Call \(ij\) defective if \(\delta_{ij}>\theta^2/(2\max(1,\binom t2))\); let \(D\) be that graph. For every independent \(I\) of \(D\) contained in \(S(X)\), \(F[I]\) is \(J\)-free. Otherwise choose a template copy of \(J\) and independently choose one real label in its required cell in each prescribed block. Each pair's conditional error is at most \(\delta_{ij}/\theta^2\); the union of errors has probability at most \(1/2\). This yields an actual induced \(\Phi\), including all incidences to the fixed, actual pin. The only role of the cells is in this embedding argument. **Every block used for rank transfer remains the original \(B_i\).** Thus revealing a vertex or a whole module does not multiply the widths in (4). It can lose index mass, and this loss is explicitly charged below.

Here is the weighted version with both signs and local penalties. Fix \(r=1/4\), take \(a_i,b_i,p_i,L_i,R_i\) as in §§1–2 of the input note, computing the loads in the original \(F\) before removing indices. Write
\[
  w_i=\left[\frac{p_i/P}{(1+L_i)(1+R_i)}\right]^q,\qquad
  \xi_i=\frac{w_i}{1+\deg_D(i)},\qquad \Xi=\sum_i \xi_i .
\]
An independent set of \(D[S(X)]\) can be chosen with \(w\)-sum at least \(\sum_{i\in S(X)}\xi_i\): order uniformly and retain indices preceding every neighbor in \(D[S(X)]\). Its quotient is \(J\)-free, has (E1) under the smaller-pattern hypothesis, and its actual loads are no larger than the original loads. Formula (3a) gives
\[
  \boxed{\quad \sum_{i\in S(X)} \xi_i\le1 \quad \text{for every actual pin } X.\quad} \tag{E2}
\]
At a smallest violation \(P<n^c\), the same inequality is **strict** if one uses the computable relaxed weights
\[
  w'_i=\left[\frac{((1-2r)|B_i|/n)^c}{(1+L'_i)(1+R'_i)}\right]^q,\qquad
  \xi'_i=w'_i/(1+\deg_D(i)),
\]
using \(A,W\) in the loads \(L'_i,R'_i\), since \(p_i/P>((1-2r)|B_i|/n)^c\). Empty supported sets give a trivial strict inequality. Thus it suffices to find *any law on real pins* such that \(\sum_i\xi'_i\Pr[i\in S(X)]\ge1\). Block support events do not need to be independent, nor does each pin need to support all indices. In a sequential reveal one can instead charge each index once, at its first missing full trace; if the expected total lost \(\xi'_i\)-mass is at most \(\Xi'-1\), this gives exactly the same contradictory certificate.

**What failure really gives.** For any law on real pins, the \(\xi_i\)-mass of indices with failure probability below \(1-\gamma\) is at most \(1/\gamma\) by (E2). If \(\Xi\gg1\), this forces genuinely many high-failure blocks, not just one bad pair. With one pin drawn uniformly from an exterior reserve \(U\), at every such block at least \((1-\gamma)|U|/2\) real vertices have the same kind of biased incidence (fewer than \(\theta|B_i|\) neighbors, or fewer than \(\theta|B_i|\) nonneighbors). The bias is uniform pointwise on the selected source set for that block. Different source sets may overlap; this alone does not relate the target blocks to one another.

In the sparse orientation there is also a deterministic signed-budget inequality. For one pin \(x\) and both types required, split the indices into low, balanced, and high by \(d(x,B_i)<\theta\), \(\theta\le d(x,B_i)\le1-\theta\), and \(d(x,B_i)>1-\theta\). The balanced \(\xi_i\)-mass is at most one. Since the banks are disjoint, the high indices use at least \((1-\theta)|B_i|\) actual neighbors each. Therefore
\[
  \sum_i \xi_i d(x,B_i)
  \ \le\ \theta\Xi+1+\frac{\deg(x)}{1-\theta}\max_i\frac{\xi_i}{|B_i|}. \tag{E3}
\]
It holds after averaging over \(x\) too. If the starting template already satisfies (E1) with this \(q\), then the unexposed transfer test already controls \(\Xi\); the extra exposure mechanism is for templates whose rank property is not known in advance. It is a paid bound into the **whole weighted family**; the additive 1 costs \(1/\Xi\) after normalization. In the complementary sparse orientation use that graph's degree and its signs. There is no claim that E3 is already at the required reciprocal rank scale \(1/A\), even when the maximum degree fraction \(y\) is small.

## 3. Exact contribution to (4), and the price of generating blocks

For a transparent special case, suppose \(|B_i|\ge n/k^D\) and a pin supports at least \(\gamma k\) original blocks. For sign \(b\in\{0,1\}\) put \(M_0=A,M_1=W\) and
\[
 T_b=\min\left(\frac{\theta^2}{2\max(1,\binom t2)},\frac{r^2}{16q\,M_b}\right).
\]
Let the aggregate \(\sum_{i<j}\delta_{ij}/T_{F(ij)}\) over the supported blocks be at most \(C_1 k^{2-\eta}\), for fixed \(C_1,\eta>0\), \(0<\eta\le1\). Delete conflicts in the index graph of pairs exceeding their threshold, not host edges. The random-order bound or the degree-sum bound gives an independent family of \(\ell=\Omega_{\gamma,C_1}(k^\eta)\) blocks. The proof of §2 applies to \(F[I]\), and both normalized errors are at most \(1/(16q)\) at \(r=1/4\). The left side of (4) is at least
\[
  (1-1/(16q))^2\,2^{-c}\ell^{1/q}k^{-Dc}
       \ =\ \Omega\big(k^{\eta/q-Dc}\big).
\]
It eventually exceeds one for any fixed \(0<c<\eta/(2Dq)\). The thresholds really involve \(A,W\), not their lower bounds. No claim for bounded \(k\) follows from this asymptotic statement; use the strict numerical test (E2) or (4) there.

**A separate way to avoid repeated size loss if a failure produces a partition cut.** Suppose a routine can split the largest live leaf of a partition tree into two retained real children, each of size at least \(\theta\) times the current parent, and can do this \(k-1\) times, discarding at most \(\sigma n\) vertices in total. Every final block has order at least \(\theta(1-\sigma)n/(k-1)\), since before any split the largest leaf has that lower bound *without the \(\theta\)*. This is additive mass accounting, not an iteration of \(\theta\) down a single branch. Label each split with a target bit. The final template is a cograph and each cross error is charged once at the least common ancestor; let \(E_0,E_1\) be the charged wrong unordered edge/nonedge counts. If the final minimum width is \(m\), §2's local penalties satisfy
\[
 \sum_i(L'_i+R'_i)\le\frac{2(AE_0+WE_1)}{r^2 m^2}.
\]
Using \((1+L)(1+R)\le(1+(L+R)/2)^2\) and convexity, the perfect template lower test is therefore at least
\[
 ((1-2r)m/n)^c\, k\left(1+\frac{AE_0+WE_1}{r^2 k m^2}\right)^{-2}. \tag{E4}
\]
For \(m\ge n/k^{D'}\) and total weighted error \(\le r^2 m^2 k^{1+\zeta}\), \(0\le\zeta<1/2\), this is \(\Omega(k^{1-2\zeta-D'c})\). Thus a supplied tree satisfying those budgets pays. The usual one-pair failed embedding is **not** a partition cut of the largest leaf with controlled error into the unrevealed remainder.

**Padding a failed pair is quantitatively expensive.** For a full binary partition with no discards, let \(U\) range over internal nodes and \(X_U\) be its smaller child. Then
\[
 \sum_U |X_U|\ \le\ \frac{n}{2}\log_2 k .
\]
Indeed \(H_2(f)\ge2f\) for \(0\le f\le1/2\) by concavity, and summing \(|U|H_2(|X_U|/|U|)\) telescopes to \(n\) times the entropy of the leaf proportions. Thus if every small-child vertex has at most \(b/M_s\) wrong incidences into the **entire** opposite child at a sign-\(s\) split, then \(AE_0+WE_1\le b n\log_2 k/2\). With \(m\asymp n/k\), E4 pays for \(b=O(n k^{\zeta-1}/\log k)\), \(\zeta<1/2\). The ordinary failed pin certifies only the originally tested opposite bank, not the extra vertices used to pad it. The sparse maximum-degree cap alone would substitute \(b=A\Delta\), which is already at least of order \(n\) in the nontrivial regime (greedy gives \(A\ge n/(\Delta+1)\); for \(\Delta=0\) the graph is already homogeneous). This is an explicit scale gap even after optimal separate accounting for unbalanced sizes.

## 4. A partial converse for traces, and a barrier

For one pin use the family of all binary profiles on \(k\) indices backed by some *same actual root*: a coordinate bit is permitted when at least a \(\theta\)-fraction of its block has that incidence to the root. Take all bit choices at balanced coordinates. Assume every inter-block pair already passes the threshold \(T_b\) of §3. Every shattered set of indices induces a \(J\)-free quotient: if it contained \(J\), the specific profile demanded by \(\Phi\) is backed on those \(t\) blocks by one real root, and the same union bound gives \(\Phi\). At a smallest violation and width \(\ge n/k^D\), (4) then gives
\[
 d:=\max\{|S|:S\text{ is shattered}\} < 2 k^{Dcq}\qquad(c\le1/(4q)),
\]
by the same constants; no assertion of bounded \(d\) at fixed positive \(c\). The number of backed binary profiles is at most \(\sum_{j=0}^{d}\binom{k}{j}\): the number of traces is at most the number of shattered sets, proved by splitting on the last coordinate into the union and intersection of the two projections and inducting (only the intersection can shatter with that coordinate included). Consequently direct grouping by a full trace can lose a factor \(\exp(O(k^{Dcq}\log k))\), not a polynomial power of \(k\). Likewise separate marginals of multiple pins do not suffice: a cell consisting of equal mass of traces 00 and 11 has both bits in each position but has neither mixed trace. This example survives complementation and is a local obstruction, not a critical counterexample.

## 5. OPEN: the generation step, without smuggling in width or error

The general failed pin from §3 of the input note returns one pair, with no control over either unexamined remainder or reuse of its charged error. What is still needed is a theorem for every smallest \(\Phi\)-free violation, with parameters fixed before \(c\), that supplies either:

* a family of original wide blocks with the root-law score in (E2) forced above its allowed bound, or an equivalent family with the aggregate budget in §3; **or**
* cuts of the actual largest leaves with an additive discard and the signed weighted budget in (E4); **or**
* a power-sized homogeneous set directly.

Even high-failure mass into **many** blocks, as in E2–E3, is not that theorem: the source sets and their orientations can differ; using all of them as new blocks requires paying overlaps and their mutual errors. Sparse maximum degree does not upper-bound \(A\). Reducing the target to a smaller graph on a **good** quotient is now justified without a substitution hypothesis, but manufacturing that quotient has not been solved. The prism and \(C_6\) enter only as the two opposite orientations of a finite sanity check, never as assumptions of the general statements.

Verification: [standalone JavaScript checks](../experiments/general-eh-exposure-audit.mjs) ran in V8: 65,536 trace families, 32,768 weighted conflict fixtures, both orientation lifts, and the two-pin marginal obstruction. These finite checks support the local arguments; (E1)–(E4) and their asymptotics are the paper proofs above, not a Lean formalization.
