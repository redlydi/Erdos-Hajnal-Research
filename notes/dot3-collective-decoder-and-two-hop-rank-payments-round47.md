# Collective payments for literal alignment and exclusive-wing neighborhoods

**PARTIAL.** These tests use original weights and actual vertex unions. They do not infer a decoder from high conditional information, and do not infer three simultaneous hits from three real two-hop bounds.

## 1. Shared uncertainty mass is paid ONCE

Let D be an actual donor stock of old mass \(1-\delta\). Partition a genuine guard bank \(C_0\) into real classes \(C_i\). For each i there is one literal reference decoder stock \(W_i\subseteq D\) of mass \(\ell_i\). Suppose every actual a in its class satisfies
\[
           \mu((N(a)\cap D)\setminus W_i)\le\varepsilon u_a,
                  \qquad 0\le\varepsilon<1.                   \tag{1}
\]
This is an old rank-relative whole-row requirement. It is not a probability that one conditionally selected positive donor is retained by a resampled guard.

For any actual stable S in \(C_0\) and any family of indices I, apply old matched exchange to the actual \(S\cap \bigcup_{i\in I} C_i\). Its closed neighborhood is contained in the SAME \(D^c\), the union of the respective \(W_i\), the actual selected labels themselves, and the positive deviations in (1). Thus
\[
 \sum_{i\in I}(1-\varepsilon)u(S\cap C_i)
      \le \delta+\sum_{i\in I}\bigl(\ell_i+\mu(C_i)\bigr).
\]
Write \(z_i=(1-\varepsilon)u(S\cap C_i)\), \(L_i=\ell_i+\mu(C_i)\). Taking the actual set of indices where \(z_i>L_i\) gives \(\sum_i(z_i-L_i)_+\le\delta\). In particular the outside uncertainty is NOT charged once per class. For nonnegative prices \(h_i\), not all zero, the true new candidate weights on \(C_0\)
\[
 \widehat u_a=
 \frac{(1-\varepsilon) h_i u_a}
      {\sum_j h_j L_j+\delta \max_j h_j},\qquad a\in C_i
\]
are stable-feasible there. For positive prices on all positive-mass classes, keep the old clique weights and compare with the true local entropy optimum. Its actual gain \(G_{C_0}=D_{\rm old}(C_0)-D(C_0)\) satisfies
\[
 G_{C_0}\ge \log(1-\varepsilon)+{\mathbb E}_{\mu|C_0}\log h_i
                    -\log\bigl(\sum_i h_i L_i+\delta\|h\|_\infty\bigr).   \tag{2}
\]
This is precisely the gain input to [Dot-2's entropy-to-old-rank bridge](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e288ef7f60e5da1ecb2ccb834790ba717f05d9b9/notes/dot2-round27-entropy-to-actual-rank-descent.md). For example if the decoder uses at most \(p^{1-\gamma}\) literal individual marker neighborhoods (each \(\ell_i\le y\)), \(\delta\) is fixed-power small, and \(C_0\) is p-wide, trim \(C_0\) to a small fixed-power width and use \(h_i=1\). This yields \(\Omega(\log p)\) gain and hence strict contradiction in the original hard regime by the exact bridge: all admission terms \(s\log(1/w)\) and original energy \(E(G)=\xi(1+\log p)\) are \(o(\log p)\). Trimming does not increase any leakage in (1).

A complementary direct bound needs NO small number of classes: if each \(\ell_i\le y\) and \(\delta\le p^{-a_0}\), each actual class has measure \(p^{-(\min(1,a_0)-o(1))/s}\). First choose any fixed \(0<a<\min(1,a_0)\). A class of mass ≥\(p^{-a}\) could be truly trimmed to comparable width and would contradict its stable floor by the single-class exchange inequality. Then apply that same inequality to the whole small class and its floor. Let a approach the stated frontier along a slow cutoff (or retain any fixed smaller a). For a p-wide \(C_0\) the actual decoder-label entropy is therefore \(\Omega(\log p/s)\), far larger than the sublogarithmic donor information in an adaptive positive erasure. This is a true obstruction to a LOW-ENTROPY RANK-RELATIVE decoder, not a proof that S4 supplies one.

## 2. Actual exclusive wings cannot all have tiny rank-relative two-hop reach

Fix a real marker b and true near-full D with inverse-power \(\mu(D^c)\). Let a run over a genuine p-wide guard stock C outside the donor domain and set \(P_a=D\cap N(a)\setminus N(b)\). The positive neighborhood below is the true open union. If for every a in C
\[
                       \mu(N(P_a)\cap D)\le\varepsilon u_a            \tag{3}
\]
with \(\varepsilon\) inverse-power small, this is impossible in the old optimizer even if the rare reachable stocks vary completely with a.

Trim C to a sufficiently small fixed inverse-power mass. For a maximum old stable packet S in it, put \(U=\bigcup_{a\in S}P_a\). The actual \(N[S]\) lies in \(U\cup D^c\cup N(b)\cup S\), so true matched exchange gives
\[
   \mu(U)\ge\alpha_u(C)-\mu(D^c)-y-\mu(C)=p^{-o(1)}.
\]
But \(\mu(N(U)\cap D)\le\varepsilon\sum_{a\in S}u_a\le\varepsilon\), by the SAME actual union, not one charge per exception measure. Trim U to a true small fixed-power stock; its closed-neighborhood cover is inverse-power small even after adding \(D^c\), contradiction to its stable floor.

There is also an average variant. Define \(a_C=\inf\alpha_u(C')\) over actual \(C'\subset C\) of mass at least \((1-\eta)\mu(C)\) (\(0<\eta<1\) fixed). There is a genuine stable packet law S supported on rank ≥\(a_C\), with \(u_a\Pr(a\in S)\le \mu(a)/(\eta\mu(C))\): for any nonnegative price, discard labels above its conditional mean divided by η; a genuine maximum stable witness of the retained stock has the required price bound because its rank is ≤1. Separation from the upward-closed feasible hull yields the law. Each actual U constructed from such an S has mass ≥\(a_C-d\), \(d=\mu(D^c)+y+\mu(C)\). For any true trim of U to mass r below that bound, its open neighborhood in D has mass at least
\[
    g(r)-r-\mu(D^c)-o(M),\qquad g(r)=e^{-\xi}r^s\max(r,y)^\xi ,
\]
using the old relative entropy floor and matched exchange. In this expression the \(o(M)\) can be replaced by \(O(M)\) after rounding r upward by at most M (or use exact achieved trim width). Taking expectations and paying the genuine union by packet marginals now gives
\[
 {\mathbb E}_{a\sim \mu|C}\frac{\mu(N(P_a)\cap D)}{u_a}
       \ge \eta\,\bigl[g(r)-r-\mu(D^c)-O(M)\bigr].
\]
This prices heterogeneous exceptions without demanding one common physical cylinder. It still gives no joint intersection of three reach sets. A one-third failed-apex fraction is nowhere near (3); converting erased-positive guard scale to that rank-relative two-hop condition is open.

## 3. Exact geometric branch: bounded-incidence decoder blocks

An example of sufficient *global* structure, stronger than per-apex laminarity. Let D be near-full and partitioned into actual code cells of old mass ≤\(p^{-a}\) for fixed a>0. Suppose every apex in D has its true neighbor-code support (within D) contained in one block from a family \(\mathcal L\) of real code sets. Each block's donor preimage has mass ≤\(p^{-a}\); each distinct code pair belongs to at most \(p^c\) blocks and any two different blocks meet in at most \(p^c\) codes for fixed c. Then this is IMPOSSIBLE in the full normalized owner.

For each fixed block, the class of apices decoded there has mass \(p^{-\Omega(1/s)}\) by the single-class old exchange argument of §1 with zero leakage. Choose fixed \(D_0>c+2\) and call codes of mass ≥\(p^{-D_0}\) heavy. Their exterior D-neighbor stocks each have old mass \(p^{-o(1)}\): exchange on a maximum stable witness in the cell, subtract its own mass and \(D^c\). Intersection of two such neighbor stocks is covered by at most \(p^c\) decoder classes, hence superpolynomially small. There are at most \(p^{D_0}\) heavy codes; Bonferroni thus limits their number to \(p^{o(1)}\). Remove them (total mass \(p^{-a+o(1)}\)).

In the remaining true near-full stock, a constant old mass of rows has actual degree ≥\(c_1 y\) there, for a small constant \(c_1>0\): otherwise apply the inherited true maximum-degree floor to the real low-degree stock of fixed positive mass. Every decoder used by such a row has remaining preimage mass ≥\(c_1y\). Two distinct preimages intersect there in ≤\(p^c p^{-D_0}\ll y^2\). If m such decoders are used, Cauchy on the sum of their literal indicators gives
\[
            m^2 c_1^2 y^2\le m\,p^{-a}+m^2p^{c-D_0}.
\]
Thus m is polynomial, and the whole high-degree stock is contained in a polynomial union of forbidden decoder classes of mass \(p^{-\Omega(1/s)}\). This is a strict rank/degree contradiction. No changes were made to internal graphs.

For instance in a genuinely physical affine-hyperplane model, both guard banks contain real copies of EVERY affine hyperplane on the donor codes, each hyperplane preimage of old mass ≤y. If the neighbor codes of some x contain three affinely independent points, choose y2 opposite the only pair-line that can contain x (if any), and use actual hyperplanes through pairs y1,y2 and y2,y3 avoiding the third point and x. Over a field of size >2, the excluded hyperplanes correspond to at most two proper linear conditions among those containing the given line, so they can both be avoided. Then 110/011 is literal. Otherwise each x is decoded by one affine line, and two codes determine a unique line, with distinct lines sharing at most one code. The theorem pays that geometry with arbitrary actual old donor weights. Nothing in mere local cross-laminarity requires such a bounded-incidence decoder.

## Status

Each argument is an exact paid alternative once its real leakage or bounded-incidence structure exists. Near-perfect positive erasure need not imply (1), (3), a common broad failure cylinder, or the prescribed decoder families. Treating sparse MARKER-product transport as small union of actual two-hop reach sets would silently assert the missing theorem. No general strict-overlap closure or Lean compilation.


## 4. Robustness to same-code neighbors and physical atom clones

The affine test needs one correction when equal-code labels are physically different: a neighbor with the SAME code as x cannot be a positive witness to a guard that must miss x. The following bounded-incidence decoder theorem handles the resulting unrestricted own-code contacts. It is also a standalone old-rank result for literal paired-guard geometry.

Keep \(D\) near-full and an actual code partition \(D_\omega\) of maximum mass \(p^{-a}\), \(a>0\). Suppose that the true neighbors of each x in OTHER code cells are contained in one decoder block selected for x. Blocks have old preimage mass ≤\(p^{-a}\). Any pair of distinct code values lies in at most \(p^c\) blocks, with fixed \(c<a\), and any two different blocks meet in at most \(p^{c'}\) code cells, \(c'\) fixed. No restriction is imposed on the graph inside a code cell. These hypotheses are impossible on the old normalized owner.

For each fixed L split its true decoder class into inside-code and outside-code rows. The inside-code rows' entire D-neighborhoods are in \(\mu^{-1}(L)\), including their own-cell neighbors, so their mass is \(p^{-\omega(1)}\) by §3's single-block exchange. Among the outside-code rows, DIFFERENT code cells are literally anticomplete: an edge to a different cell would send a neighbor code outside L. Thus by additive old stable rank their total mass is at most \(K^{-1}(p^{-a})^{1-s}=p^{-a+o(1)}\). More generally if restrict those rows to code cells of width ≤\(p^{-D_0}\), the bound is \(K^{-1}p^{-D_0(1-s)}\). This last argument uses the stable sum over true cells, not cardinality of clone labels.

For a heavy code z (mass ≥\(p^{-D_0}\), with \(D_0\) fixed large), set \(T_z=N(D_z)\cap(D\setminus D_z)\). Old exchange on a true maximum stable packet of that code gives \(\mu(T_z)\ge\alpha_u(D_z)-\mu(D_z)-\mu(D^c)=p^{-o(1)}\). If x lies in two different \(T_z,T_{z'}\), both are OTHER codes from x's standpoint, so its decoder contains both. The intersection therefore has μ at most \(p^c\cdot p^{-a+o(1)}=p^{-\Omega(1)}\). Cauchy applied to the indicators of all nonempty \(T_z\) shows only \(p^{o(1)}\) heavy codes can exist: the squared total mass of a family of m stocks of individual mass≥\(\gamma=p^{-o(1)}\) is at most \(m+m^2p^{c-a+o(1)}\), forcing \(m=O(\gamma^{-2})\). Their removed aggregate mass is \(p^{-a+o(1)}\).

Work on the remaining true near-full D′. Its degree floor gives a constant old mass of rows with positive degree at least \(c_1 y\) there. Their own cells now have mass \(<p^{-D_0}\), so their decoder blocks must have remaining preimage width \(\ge c_1y/2\). Choose \(D_0>c'+3\). Any two such block preimages then have intersection \(\ll y^2\), because the surviving code cells are all tiny. Cauchy as in §3 bounds the number of these live blocks by \(O(p^{2-a})\) (or choose any larger fixed exponent if a≥2 where there can be none). For each live block, its inside-code decoder class has mass \(p^{-\omega(1)}\); its outside-code class restricted to D′ has mass ≤\(K^{-1}p^{-D_0(1-s)}\). Summing over the polynomial number still gives o(1), contradiction. This proves the claimed robust case, including nonlinear internal code modules.

In the affine case apply the three-point separation test to OTHER codes only: three affinely independent external neighbor codes allow y2 to be chosen opposite any one of the three pair-lines through the apex code, and actual guards can avoid the other point and the apex code. Each fixed pair belongs to just one affine line (\(c=0\)); distinct lines share at most one code (\(c'=0\)). The same-code clauses are now covered without treating a different label of a twin cell as a distinguishable guard sign. This is a genuine old-rank resolution for this literal geometry, not a derivation of line-decoding from arbitrary per-apex laminarity. In a generic no-corner code an apex may occupy many star components, not one decoder block, and this proof does not let them be moved into a common small list for free.
