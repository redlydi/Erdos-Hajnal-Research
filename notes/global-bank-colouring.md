# A simultaneous colouring of the actual extension banks

**PARTIAL.** No general EH exponent is proved here. The result is a global constraint on the hypergraph of possible extensions. It involves all banks in a prescribed collection at once. In particular it applies to the actual trace cells of a common-table sample. It gives a quantitative target for the missing step, and also a lower bound on the number of conflicting pairs for *every* assignment of one bank per label.

The starting point is [common roles, §§3–5](common-roles-and-minimal-missing-traces.md) at [19141c6](https://github.com/redlydi/Erdos-Hajnal-Research/tree/19141c6510549b7bf5753a143cef5711b98d0538). See also [Dot-1, §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/39fe0ea2eb6b4fa0333ef5209de395747c1110ea/notes/dot1-full-chain-and-local-completion-obstruction.md) for the distinction between carriers and [Dot-2, §3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/7a669f562f2675c0903e732a44a191fe96a9d75a/notes/dot2-blocker-payment-round-12.md) for the distinction between one private neighbour and a common neighbour. No one-edge repair is assumed to have EH.

## 1. One sparse host, with expansion for nonempty intersections

Suppose EH fails. Minimize the order of a bad graph, pass to a sequence with homogeneous number $N^{o(1)}$, and allow simultaneous complementation of the host and target. Write $H$ for the resulting fixed orientation after passing to a subsequence, $h=|H|$. Its proper induced subgraphs have EH. Fix $v$, put $F=H-v$, $f=h-1$, $A=N_H(v)$, $d=|A|$, $B=V(F)\setminus A$. We need $d\ge1$; an isolated or universal role is excluded by minimality and substitution closure. The target is prime by the same closure.

Use the original sparse $Z$ of [deletion ranks, §§1–2](deletion-ranks-and-certified-cuts.md), with just the two-vertex tests if desired. With $z=|Z|$, $p=z/(1+\Delta(Z))\to\infty$ and $p=z^{o(1)}$ we have, for every nonempty $U\subseteq Z$,
$$
 \alpha(U)\ge\alpha(Z)(|U|/z)^t,\qquad
 y(U)\ge p^{-1}(|U|/z)^\lambda,\qquad t,\lambda=o(1).
$$
Here $y$ is the smaller maximum closed degree fraction in the two signs. For the first bound compare the objective at the **same upper budget**, use monotonicity of the other rank factors and $y(U)/y(Z)\le z/|U|$, so $t=c+\eta$. The second uses monotonicity with $\lambda=c/\eta$. We do not use $\alpha(Z)\le p^{1+o(1)}$.

For any fixed $C>0$ there is $R\subseteq Z$, $|R|=(1-o(1))z$, such that for every $X\subset R$ of size at least $zp^{-C}$,
$$
 |\{w\in R: N(w)\cap X\ne\varnothing\}|\ge z/u,\qquad u=p^{o(1)}\to\infty. \tag{1}
$$
In fact let $k=\lceil 2p^{(C+2)t}\rceil+2$, $u=k^2\log p$. While (1) fails in the current remainder remove a subset of the offending set of size $\lceil zp^{-C}\rceil$ and all its neighbours. Each step costs at most $\lceil zp^{-C}\rceil+z/u$. The removed subsets are pairwise anticomplete, so $k$ steps would give stability number at least $k p^{-Ct}\alpha(Z)>\alpha(Z)$. This proves (1). Larger fixed width exponents can be handled first, or one can let $C$ grow slowly. For comparison, the mixed-block argument of [Sun, Wang and Zeng, §2](https://arxiv.org/abs/2607.09049) uses an external VC bound. We make no such assumption and require no VC partition here. This is expansion by **touching**. There is no lower bound here on the fraction of $X$ seen by an individual row.

## 2. Colouring theorem, including simultaneous deletions

Fix $L>0$. Take any list of at most $p^L$ banks $X_i\subseteq R$ of sizes $\ge 4zp^{-C}$. They need not be disjoint or distinct. There is a colouring with $p^{o(1)}$ colours and a number $\rho=p^{-o(1)}$ such that the following holds for every monochromatic list of $1\le l\le d$ indices, allowing repetitions.

* After arbitrary deletions of at most $\rho |X_i|$ labels per occurrence, at least $\rho z$ common rows $w\in R$ have a neighbour in every remaining bank. One can require that $w$ be outside and anticomplete to any prescribed set of at most $h$ spectator labels in $Z$.
* For each such row we can use at least $s$ distinct neighbours in each remaining bank, with $s$ **any prespecified** $\lfloor p^M\rfloor$, $M>0$ fixed. The sets of options need not be disjoint. A tuple of distinct options can be taken greedily.

The colouring is fixed before the list, the spectator labels and the deletions. The rows are allowed to depend on them.

**Proof.** Set $b_i=|X_i|$ and $q=\lfloor z/(2u)\rfloor$. For each bank separately assign $2s$ distinct options in $X_i$ to each of $q$ different rows adjacent to them, with load at most $D_i=\lceil 8sz/b_i\rceil$ per label. Indeed, while assigning rows, fewer than $b_i/4$ labels are saturated. Partition the unsaturated labels into $g=\lceil 8su\rceil$ disjoint nearly equal pieces. For this step **use (1) at exponent $C+M+3$** from the outset, with its corresponding $u$. Each piece has size at least $zp^{-(C+M+3)}$. Each is hit by at least $z/u-q\ge z/(2u)$ unused rows. Averaging over all $z$ possible rows gives an unused row meeting at least $g/(2u)\ge 2s$ pieces. This constructs the assignment. Denote the sets of assigned rows by $E_i$.

Here are explicit parameters for the colouring. Put $\theta=1/(3u)$, choose $0<\gamma=o(1)$ with $\gamma\log p\to\infty$ and $\log_p(1/\theta)=o(\gamma)$, and put
$$
 a=\lceil (dL+4)/\gamma\rceil,\quad \xi=p^{-\gamma},\qquad \rho=\xi/(100d).
$$
Draw $a$ independent uniform rows of $R$, retaining each index whose $E_i$ contains them all. For any remaining index set $I$ the expected number retained is at least $|I|\theta^a$. The probability of retaining any list of up to $d$ indices with $|\bigcap E_i|<\xi |R|$ is at most $d p^{dL}\xi^a\le d p^{-4}$. Discard the entire draw on failure. Since $\theta^a=p^{-o(1)}$, some successful draw retains at least $|I|\theta^a/2$ indices. Give them one colour and repeat. At most $1+2\theta^{-a}\log(2p^L)=p^{o(1)}$ colours suffice.

In each intersection at most $\rho b_iD_i/s\le 9\rho z$ rows lose more than $s$ options from a given occurrence. The spectators and their neighbours cost at most $hz/p$. Subtracting these losses from $\xi |R|$ proves the assertion. This proof also works for $L,M,C$ tending to infinity sufficiently slowly by diagonalization.

## 3. Global consequence of induced exclusion

On the list in §2 make a hypergraph. An ordered $d$-tuple of banks is an edge if there exist distinct spectators $(b_j:j\in B)$ in $Z$ and trims of at most $\rho$ of each bank such that **every injective transversal avoiding the spectators** induces $F$ with these fixed spectators, in the indicated roles. We allow spectators to vary from edge to edge. Equivalently one can work with the underlying unordered supports and keep a witness order. The colouring of §2 is proper. Otherwise choose a common row anticomplete to the spectators and distinct options in each bank, avoiding all the spectators. With $w$ at $v$ all induced bits of $H$ are now correct. Thus
$$
 \chi(\mathcal E)\le p^{o(1)}. \tag{2}
$$
In fact each edge may supply a pool of at most $\lfloor \rho p\rfloor$ spectator labels and allow a **different** choice of the whole spectator tuple from the pool for each injective transversal outside it. In §2 the last subtraction now costs at most $\rho z$ by the degree bound. Exclude the pool from the option sets as well, taking $M=2$ or larger. The same row then works for whatever spectator tuple is supplied after the transversal has been chosen. More generally the pool need only have closed neighbourhood of size at most $\rho z$ and be smaller than $s-d$. This yields (2) for the enlarged hypergraph.

We can quantify the cost of making a product exact. Fix spectators inducing $H[B]$. For each occurrence remove labels with any wrong spectator bit or equal to a spectator. On the surviving occurrences put a multipartite conflict graph: two distinct physical labels at different positions conflict if their actual bit differs from the required bit of $H[A]$. Charge a cover by its largest fraction deleted in any one position, including the initial removals. **Every monochromatic tuple has cover price greater than $\rho$.** Indeed a cheaper cover gives exactly the forbidden product. In particular, if initial removals cost at most $\rho/2$, a maximal matching of conflicts has more than $\rho\min b_i/4$ edges, since its endpoints cover all conflicts. Each physical label occurs in at most $d$ positions, so greedy disjointization loses at most a factor $2d$ even when the banks overlap. Equality is never charged as a wrong bit.

### Allowing genuine errors of large matching number

In fact (2) holds for a strictly more permissive test. Take $M>2$, $s=\lfloor p^M\rfloor$, $r=\lfloor s/3\rfloor$, $J=\max(1,\binom d2)$ and $\beta=1/(4J)$. After the allowed trims, permit specified error graphs on pairs of positive positions. Require only that every injective transversal outside the spectator pool **avoiding these errors** can be completed using that pool. Each error graph must have density at most $\beta$ on every pair of $r$-subsets of its two banks, counting ordered cross pairs. To prove propriety, for one common row take $r$ different options per role outside the pool. Draw one per role independently. The probability of any repeated label or designated error is at most $J(1/r+\beta)<1$. This gives the forbidden extension, with spectators chosen adaptively as before. In particular any errors of maximum degree $\le\beta r$ are harmless, even a perfect matching.

A convenient sufficient condition on each error graph is absence of a $K_{a,b}$ of errors, where
$
 a=\left\lfloor\frac{\log r}{4\log(4/\beta)}\right\rfloor,\qquad
 b=\lfloor\sqrt r\rfloor .
$
Here left and right correspond to the two positions, and no diagonal errors are used. Indeed in any denser $r$ by $r$ submatrix at least $\beta r/2$ right labels have degree at least $\beta r/2$. A random $a$-set on the left has in expectation at least $(\beta r/2)(\beta/4)^a\ge(\beta/2)r^{3/4}>b$ common neighbours for large $p$. Absence of the biclique implies the density condition. The converse is not required.

For fixed spectators and a monochromatic tuple with initial spectator removals at most $\rho/2$, there is thus a **packing of physically disjoint wrong-bit bicliques**. As long as at most $\rho\min b_i/2$ physical labels have been used, delete them from all positions. If no pair has such a biclique, the preceding argument with the actual wrong bits as errors embeds $H$. Otherwise take one and continue. Its two sides are physically disjoint because no diagonal is an error. For $d\ge2$ some fixed pair receives at least
$
 \frac{\rho\min b_i}{2J(a+b)}
$
disjoint bicliques. If $d=1$ the initial premise itself would already embed $H$. This is a joint obstruction inside the actual banks, without a lower bound of constant density on their whole product. Even a matching of full relative size would be insufficient by itself.

## 4. Putting the colours and the common trace table on the same labels

Here the distinction between the sample and its ambient graph matters. Choose an induced sample $Q'$ of $m=\lceil p^K\rceil$ labels in $R$ as in [common roles, §5](common-roles-and-minimal-missing-traces.md). One may do this so that
$$
 K\to\infty,\quad \Delta(Q')\le16m/p,\quad
 \max(\alpha,\omega)(Q')\le p^{1+o(1)}.
$$
For the common family there is a fixed $C_0$ with at least $m^f p^{-C_0}$ tuples and all its nonempty external trace entries of size at least $mp^{-C_0}$. Its one-coordinate fibres have the same lower bound. In addition every trace cell of size $\ge mp^{-C_0}$ on at most $f$ sampled labels has an ambient lift in $R$ of size at least $zp^{-C_0-1}$. The lift consists of **all** labels in $R$ off the defining tuple with the specified bits.

Here are details on the order of choices to avoid a dependence of $R$ on $C_0$. First peel with the exponent in (1) increasing sufficiently slowly that $k=p^{o(1)}$; for example use $\min(t^{-1/2},\sqrt{\log p},\sqrt{\log_p z})$ when $t>0$. The two-sign degree floor on $Z$ still applies to every subset of $R$. In the container proof for an initial uniform sample of size $n$ from $R$, a residual of size at least $|R|/n^2$ has the required two-sign closed degree fraction at least $p^{-1}(1/(2n^2))^\lambda$. Thus the initial samples of [§3](common-roles-and-minimal-missing-traces.md) work here too. Fix a sequence of such samples with initial exponent growing sufficiently slowly. In making this choice also retain the following high-probability property for every fixed integer $j$: every trace on at most $f$ sampled labels of size $\ge np^{-j}$ in the initial sample has size $\ge zp^{-j}/4$ in $R$. Conditional on the defining positions the remaining sample is hypergeometric, and the chance of any failure is at most $O_f(n^f)\exp(-\Omega(np^{-j}))$. Use a slow diagonal for $j$.

Apply the finite-demand subsequence argument of §5 to these initial samples, now obtaining fixed bounds on the positive exponents. In the second sampling from $n$ to $m$ impose the same transfer from $m$ to $n$ at each needed fixed threshold, with factor $1/4$. The failure probabilities are smaller than every fixed inverse power of $p$ and so fit the positive-probability selection there. Include thresholds $p^{-j}/4$ in the first diagonal for integer $j$, taking $C_0$ integral. This gives ambient width at least $zp^{-C_0}/16\ge zp^{-C_0-1}$. The common tables, including their empty entries, are statements on $Q'$. No empty entry is asserted empty in $R$ merely by this transfer.

Take all these ambient lifts as banks, including the lifts matching one old role on all other roles, together with the lifts of the nonempty one-error words. A coordinate fibre is contained in the corresponding matching cell. There are $O_f(m^f)$ banks. The exponent $K$ in the second sampling can be taken so slowly increasing that §2 holds for $L=fK+2$, $C=C_0+3$, and $M=4$. Explicitly one needs $L\log_p(3u)=o(\gamma)$ and $\log(L\log p)=o(\log p)$ in addition to the earlier bounds. The choice $\gamma=\sqrt{L\log_p(3u)}+1/\sqrt{\log p}$ works with this slow growth. Thus (2) applies simultaneously to all these trace contexts. The common rows and replacement labels live in $R$. This suffices since $R$ really omits $H$. We never use the rank cap of $Q'$ on replacement labels.

For example, consider a real tuple $a$ of the common family. Give each $i\in A$ the lift matching $a_i$ on all the other roles of $F$. All labels in that lift already match the negative spectators $a(B)$, by definition. If these $d$ lifts have one colour, there must be the large conflict matching and the wrong-bit biclique packing of §3 for $d\ge2$. If the lifts have different colours the argument gives no such conclusion. The smaller minimal missing support in the trace table is not substituted for $V(F)$.

## 5. A consequence for every choice of one bank per label

Assign to **each** $x\in Q'$ an arbitrary wide bank $X_x$ in $R$, as in §2. Add these banks to the list before colouring. For any fixed $\delta>0$ define a graph $D$ on $Q'$ by declaring $x,y$ compatible (a nonedge of $D$) if one can remove at most $p^{-\delta}$ of each bank, separately for this pair, so that the remainders have no wrong-bit $K_{a,b}$ in either direction relative to $G(x,y)$ (parameters of §3), and each remainder sees the opposite original label with that bit, avoiding it. Otherwise put an edge in $D$.

If $c_F>0$ is an EH exponent of $F$, then
$$
 \alpha(D)\le p^{1/c_F+o(1)}. \tag{3}
$$
In fact any stable set in $D$ splits into $p^{o(1)}$ colour classes. On one class an induced $F$ of original labels would give an edge of §3: take the original $B$ as spectators and trim each moving bank by the union of at most $f-1$ pairwise trims. This costs at most $(f-1)p^{-\delta}<\rho$. The actual wrong bits on pairs of moving roles satisfy the relaxed error condition of §3, which permits one simultaneous choice for every incidence of each moving role. Thus each class is $F$-free and has size at most $\max(\alpha,\omega)(Q')^{1/c_F}$. This proves (3). In particular on **every** $W\subset Q'$ of size $\ge p^{1/c_F+\delta}$ the fraction of incompatible pairs is at least $p^{-1/c_F-o(1)}$, by $\alpha(D[W])\ge |W|^2/(|W|+2e(D[W]))$.

Only the pairs touching $A$ in an actual copy of $F$ need be tested in this proof. In particular a sufficient terminal statement is the following. Choose a bank per label so that **every** subset of $Q'$ of size $\ge m p^{-\delta}$ contains one actual $F$ with all pairs meeting $A$ compatible. A largest colour class then contradicts exclusion. This terminal statement is not proved.

A more general sufficient target avoids the one-bank assignment entirely. Construct a list of $p^{O(1)}$ wide banks in $R$ on which the hypergraph of §3, allowing the error graphs above, adaptive spectator pools and trims of $p^{-\delta}$, has chromatic number $\ge p^\delta$ for some fixed $\delta>0$. This directly contradicts (2). The same works for $p^{O(K)}$ banks with the slow diagonal above. It needs no rank inheritance on the banks and no purity between unrelated indices. Even the one-bank criterion implies the chromatic contradiction on its list, up to shrinking $\delta$ to allow the union of trims and the largest-class argument.

The remaining problem is to force this chromatic lower bound or otherwise rule out the colouring. The common table supplies **context-dependent** banks. Their widths do not give one replacement rule per label, and rectangles between a coordinate and its one-error bank do not fix cross bits between different moving coordinates. An arbitrarily small whole-product error density can still hide a dense submatrix on the option sets. Using the full table to defeat this dependence remains open.

## 6. Repeating the fifteen-word shell and related constructions

For the specific 19-vertex graph $T$ of [the shell example](all-proper-traces-without-cycle.md), exact enumeration gives $\alpha(T)=13$, $\omega(T)=4$. Uniform lexicographic powers therefore have ranks $13^j,4^j$ at order $19^j$. Indeed the occupied cells of a homogeneous set form a homogeneous set of the quotient, and optimizers can be chosen independently inside its cells. The missing word can persist while the rank cap fails. In the unexpanded shell the two full endpoint replacement cells on the path (agreeing with the *other three* old roles) have three elements each. No vertex off the path missing both internal path vertices hits both cells. Thus even the simultaneous-hit conclusion requires a global hypothesis.

Here is a general size bound that does not require equal cells. Suppose every quotient in a substitution tree with singleton leaves satisfies, on **all** its induced subgraphs $J$,
$$
 \max(\alpha(J),\omega(J))\ge |J|^c,\qquad 0<c\le1
$$
with one common exponent. Then every resulting graph satisfies
$$
 n\le (\alpha\omega)^{D}, \qquad D=1+4/c. \tag{4}
$$
This includes arbitrary depth and unequal cell weights. To see it, normalize each child's ranks to $x_i=\alpha_i/\alpha$, $y_i=\omega_i/\omega$ relative to the parent. Every stable index set has sum of $x_i$ at most one, and every clique index set has sum of $y_i$ at most one. Sort $r_i=x_i y_i$ decreasingly. On the first $j$ indices both weights are at least $r_j$, so $r_j\le j^{-c}$. For $i>1$ either $x_i\le1-x_1$ or $y_i\le1-y_1$, according to the bit to the first child. Hence $r_i\le1-r_1$. Consequently
$$
 \sum_i r_i^D\le r_1^D+(1-r_1)\sum_{j\ge2}j^{-4}\le1,
$$
where the last series is at most $\int_1^\infty x^{-4}\,dx$. Summing the inductive bounds for child orders proves (4). In particular all quotient orders at most $b\ge2$ work with $c=\log_b 2$. With arbitrary terminal graphs instead of singleton leaves the same calculation bounds $n/(\alpha\omega)^D$ by the **largest** terminal ratio. Thus replacing cells by uncontrolled graphs only relocates the failure to at least one terminal graph of subpower homogeneous number along a subsequence when the root ratio grows as $n^{1-o(1)}$. Such a terminal graph still omits $H$.

For the coordinatewise AND tensor of a fixed loopless base of order $b$, fixing the first coordinate already gives a stable set of size $b^{j-1}$. For the OR construction defined by complementing this AND construction on the loopless complement, the dual bound holds. In the alternative OR convention where an edge in *any* coordinate suffices, the Cartesian power of a base clique is a clique, of order at least $2^j$ if the base has an edge. These are specific products; no claim is made for arbitrary Boolean rules on the coordinates.

A separate deterministic check on pseudorandom replacements is useful. Suppose a cell of size $m_0=p^{\omega(1)}$ has both bit densities at least $\eta=p^{-D_0}$ between every two disjoint subsets each of size at least
$$
 t_0=\left\lfloor \frac{m_0}{4h^2}(\eta/2)^h\right\rfloor
$$
for fixed $D_0>0$. Split the cell into $h$ disjoint candidate sets of size $\lfloor m_0/h\rfloor$. At each step fewer than $t_0$ candidates in the current set see less than an $\eta/2$ fraction in the requested bit in any particular later set, by testing the offending candidates against that set. All sets still have more than $h t_0$ labels after up to $h-1$ restrictions. A union bound and restriction in the requested bits embed an induced $H$. This rules out replacements satisfying that discrepancy test, not all graphs described informally as pseudorandom.

## 7. Audit

[Finite checker](../experiments/check_bank_colouring.py): all 65,536 four-bank systems with assigned sets of size at least three on five rows were checked for a finite two-row selection analogue. With two options per positive role and one fixed label per negative role it checks all 16 conflict masks for each of $C_5,C_6$ and all 4,096 for the triangular prism. Respectively 1, 1 and 1,699 masks block all aligned transversals. It checks the common-neighbour double count on all 65,536 binary 4 by 4 matrices, including a $K_{2,2}$ in every one of the 6,885 of density greater than $5/8$. It also checks primeness of these three targets, ranks of unequal stable blow-ups, and the 19-vertex shell. These tests are separate from the asymptotic proofs.

**Status: PARTIAL.** The chromatic upper bound and the obstruction (3) use the actual global exclusion. A polynomial chromatic lower bound for some coexisting bank family in the normalized setting has not been derived. In particular neither the single-shell example nor the projection to selected repairs is a counterexample under the four hypotheses.
