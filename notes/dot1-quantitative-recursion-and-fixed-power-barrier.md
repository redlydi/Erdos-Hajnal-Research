# General Erdős–Hajnal: quantitative recursion and the fixed-power obstruction

**PARTIAL.** The product construction gives genuine nested witnesses, not a proof of general EH. This note gives a sharp rank rule for arbitrary child widths, a one-payment extension to erroneous mixed templates, and a depth obstruction even if the diagonal in Astra's theorem were replaced by a linear bound. Notation: \(\kappa=\alpha\omega\); \(\mu=\max(\alpha,\omega)\); logarithms are natural unless indicated.

Inputs: [Astra's recurrent products](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1e9b51e9a0db41e36781caa2c2ff14fb21d5e4c6/notes/recurrent-products-and-pivot-cuts.md), [Dot-2's physical blocker handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/7a669f562f2675c0903e732a44a191fe96a9d75a/notes/dot2-blocker-payment-round-12-handoff.md), [Dot-3's edit-entropy ledger](https://github.com/redlydi/Erdos-Hajnal-Research/blob/c378635d3d2daaacdce41e00f844024fc1cc5fa8/notes/dot3-global-edit-entropy-and-spectral-transfer-round25.md), and the [Dot-1 exact-carrier chain](dot1-full-chain-and-local-completion-obstruction.md). No degree bound is transferred from a sample to a narrow induced domain.

## 1. What the common-table theorem actually pays

Astra extracts one fixed local quotient \(J\), with at least two vertices of each homogeneous type, on an induced sample with \(\mu\le p^{1+o(1)}\). On the same sample, for every **fixed** \(b\), all tested sets of size at least \(|U|p^{-b}\) have internal product parts of sizes at least \(mp^{-D_b}\), where \(m\ge |U|\). The fixed table may be used again in these parts. Starting at \(b_0=1\), the certified cost at depth \(q\) is
\[
  B(q)=\underbrace{f\circ\cdots\circ f}_{q}(1),\qquad f(b)=D_b+1.
\]
At step \(i\) the relative lower bound inside the current parent of size \(M\) is \(mp^{-D_{b_i}}/M\), not \(p^{-D_{b_i}+b_i}\) unless the parent's size has the corresponding upper bound. The extra 1 is the integer slack in Astra's normalization, not genuine shrinkage. Running a variable-depth instance requires all preceding budgets to lie in the same sample's valid range and the leaves to be nonempty. The slow diagonal proves arbitrary fixed depths and some unbounded depth with no rate. It does not bound \(D_b\) uniformly as \(b\) grows.

There is also a necessary width ceiling on the same sparse sample: for \(r=|J|\), \(d=\Delta(J)>0\), and minimum leaf size \(s_q\), one has \(s_qd(r^q-1)/(r-1)\le16m/p\). Choose the maximum-degree role at each level: its leaf is complete to exactly \(d\sum_{j=0}^{q-1}r^j\) other leaves. This ceiling and the elementary packing bound \(r^q s_q\le|U|\) give no lower bound for re-entry.

For comparison, there is an explicit fresh-child bound *without the common table*. Suppose \(F=H-v\) has EH exponent \(c\), \(f_0=|F|\), and \(v\) has both signs. Fix a requested bit \(e\), \(B\ge1\), \(\mu(Y)\le P\), and \(|Y|=M\ge P^{d_0+4}\), where \(d_0=\lceil 2/c\rceil\). For all sufficiently large \(P\) (depending on \(H,c,B\)), set
\[
 L_0=3(f_0+1)+(d_0+1)f_0,\quad
 L_{t+1}=2L_t+B+6,\quad
 C=L_{h-1}+3,\quad h=|\{i:H(v,i)\ne e\}|.
\]
There are disjoint \(R,X\subset Y\), of sizes at least \(MP^{-C}\), with every vertex of \(R\) sending at most \(P^{-B}|X|\) incorrect bits into \(X\).

Proof. Turán in the \(e\)-graph gives average degree at least \(M/P-1\); there are at least \(M/(4P)\) rows with \(e\)-degree at least \(M/(4P)\). In each such neighborhood, every \(\lceil P^{d_0}\rceil\)-set contains \(F\), by the rank cap. Counting these sets through an injection gives at least \((\deg_e/\lceil P^{d_0}\rceil)^{f_0}\) ordered copies. Thus there are at least \(M^{1+f_0}P^{-L_0}\) initial histories. Change the wrong roles one at a time as in Astra §3.2, keeping all images distinct and preserving every bit of \(F\). Continue if the number of extensions of the current length-\(r\) histories is at least \(M^{r+1}P^{-L_{t+1}}\). A stop is forced before obtaining \(H\). There discard histories with more than \(MP^{-(L_t+B+4)}\) extensions, costing at most \(M^rP^{-L_t-2}\). Fix all labels but the row and the original still-unmoved column of the stopped role. A disjoint two-colour separation retains at least \(M^2P^{-L_t}/8\) ordered row-column pairs, so each projection has at least \(MP^{-L_t}/8\) labels. A wrong cross bit into the column projection is a fresh valid extension: the anchor labels are fixed, row and column pools disjoint, and the column has the required bits to the anchors. Thus each retained row has at most the allowed number of wrong bits, which is at most \(P^{-B}|X|\). This proves the fresh-child bound.

For \(B=2\), first choose a maximum \(e\)-homogeneous set in \(R\); trimming its conflicts keeps at least \((1-P^{-1})|X|\) in \(X\). On these two scopes, rank lower bounds that hold on *every* set at the next size scale add in the \(e\) direction. The guaranteed number of iterations starting at \(M\) is at least \(\lfloor \log(M/P^{d_0+4})/((C+1)\log P)\rfloor\) (the same global \(P\) is valid on every child). This only yields the classical \(O_H((\log P)^2)\) bound on \(\log M\) under \(F\)'s EH hypothesis. This is not a bound on the common-table \(D_b\).


**Explicit linear cost with inheritance, local error control and exact rank payment, still without the common table.** Let an owner \(Q_*\), of size \(N\) and ranks at most \(P\), satisfy \(\kappa(Z)\ge\kappa(Q_*)(|Z|/N)^t\) for all nonempty subsets, \(0<t\le1/2\). Fix the *same* sign \(e\) throughout, use \(B=12\) above, and fix \(s=2t\). At a node \(Y\) find the raw pair \(R,X\). By averaging discard from \(X\) the columns whose wrong fraction into \(R\) exceeds \(P^{-6}\), retaining \(X_0\) of relative size at least \(1-P^{-6}\). Minimize \(\Phi_s(Z)=\kappa(Z)/|Z|^s\) inside \(X_0\), giving child \(Y_R\). Every such column still has at most \(P^{-6}|R|\) wrong entries into the untrimmed rows. Thus discard at most \(P^{-3}|R|\) rows to ensure each retained row has wrong fraction at most \(P^{-3}\) into \(Y_R\). Minimize \(\Phi_s\) on the retained rows, giving child \(Y_L\). Both child ranks inherit with exponent \(s\) by minimization and monotonicity of the opposite rank. For exact payment, take a maximum \(e\)-homogeneous set in \(Y_L\), remove its conflicts in \(Y_R\) at cost at most \(P^{-2}|Y_R|\), and choose an \(e\)-homogeneous set there. Inheritance and \(s\le1\) guarantee the second rank has not dropped: it is at least \(R_e(Y_R)(1-P^{-2})^s\ge R_e(Y_R)-P^{-1}>R_e(Y_R)-1\), where \(R_e=\omega\) for \(e=1\) and \(\alpha\) for \(e=0\). Thus \(R_e(Y)\ge R_e(Y_L)+R_e(Y_R)\).

Every child satisfies \(\Phi_s(\mathrm{child})\le P^{s(C+1)}\Phi_s(Y)\), by comparison to its minimization domain, of size at least \(|Y|P^{-(C+1)}\) and product rank at most that of \(Y\). Conversely \(\Phi_s(Z)\ge\Phi_s(Q_*)(N/|Z|)^{s-t}\) on the original owner. Telescope along arbitrary paths:
\[
 |\mathrm{child\ at\ depth}\ j|\ge N P^{-j(C+1)s/(s-t)}=N P^{-2j(C+1)}.
\]
This gives the explicit absolute width loss \(D_{\mathrm{paid}}(j)=2(C+1)j\). The construction works for at least \(\lfloor(\log_P N-d_0-4)/(2(C+1))\rfloor\) levels when that number is nonnegative. It controls one-sided local errors and recursive rank sums, **not** exact cross bits at all vertices, relative degree in a child, or the common negative table. The construction doesn't multiply by any larger quotient at each level.

Here is why re-minimization is not automatic: in any \(Y\) of order \(>2P+1\), pick \(u\) and its larger one-sign neighborhood in \(Y\). Their union \(D\) has at least half the vertices. Deleting \(u\) decreases the matching \(e\)-rank exactly by one (it is universal for that bit in \(D\)); since \(R_e(D)\le P<|D|\), this violates \(R_e(D\setminus\{u\})\ge(1-1/|D|)^a R_e(D)\) for every \(0<a\le1\). This is an induced subset of the actual same owner, not a surrogate model. It does not say all large children fail.

## 2. Exact weighted rank composition

For a finite nonempty quotient \(J\), \(w_i>0\), define
\[
 \Gamma_J(w)=\inf_{x_i>0}
 \left(\max_{I\text{ stable}}\sum_{i\in I}x_i\right)
 \left(\max_{K\text{ clique}}\sum_{i\in K}w_i/x_i\right).
\]
If actual child parts have every prescribed cross bit and \(\kappa(B_i)\ge w_i\), the actual parent's product rank is at least \(\Gamma_J(w)\). Choose \(x_i=\alpha(B_i)\) and use actual homogeneous index sets to add actual witnesses; the clique and stable witnesses need not be the same vertices, but live in the same parent. A zero-weight child may be omitted. This is the best universal rule from those rank lower bounds alone: for any positive \(x\), realize \(\alpha(B_i)=\lceil L x_i\rceil,\ \omega(B_i)=\lceil L w_i/x_i\rceil\) by that many disjoint equal cliques and let \(L\to\infty\). The parent's product divided by \(L^2\) tends to the displayed objective.

An equivalent dual (with \(\operatorname{STAB}\) the convex hull of incidence vectors of stable sets) is
\[
 \Gamma_J(w)=\max_{P\in\operatorname{STAB}(J),\,Q\in\operatorname{STAB}(\overline J)}
       \left(\sum_i\sqrt{P_i Q_i w_i}\right)^2 .
\]
Indeed global rescaling of \(x\) balances the two maxima. So the square root of the infimum is the infimum over \(z=\log x\) of the maximum over \(P,Q\) of \((\sum_iP_i e^{z_i}+\sum_iQ_i w_i e^{-z_i})/2\). Convex minimax applies: the maximization domain is compact convex, the expression is continuous affine there and continuous convex in the unrestricted \(z\). Coordinate minimization gives the square roots (a zero coefficient gives the limiting infimum 0). Crucially, \(\sum_i P_iQ_i\le1\), the expected intersection of independently sampled stable and clique index sets, each intersection of size at most one. Cauchy gives \(\Gamma_J(w)\le\sum_i w_i\).

Let \(\Lambda=\Gamma_J(\mathbf1)\). If \(J\) contains both signs, \(\Lambda\ge\max(\alpha(J),\omega(J))+1\): a maximum homogeneous index set and one further vertex induce a cograph. For any cograph template one can add all child products, by induction under disjoint union (add \(\alpha\), take max of \(\omega\)) and join (vice versa). Thus the separate rank tests can be strictly weaker. E.g. a three-role edge plus isolated vertex with equal weights 0.4 has every one-sign sum at most 0.8, but forces product at least 1.2.

For Astra's \(M_i=\min\kappa(D)\) over its \(i\)-th width scope, this proves \(M_i\ge\Lambda M_{i+1}\) and \(M_i\ge\Lambda^q M_{i+q}\) whenever the calls are available. On a plateau \(M_{i+q}\ge p^{-\epsilon}M_i\) the exact strict contradiction is \(\Lambda^q>p^\epsilon\). Searching for the plateau among \(\lceil 4/\epsilon\rceil\) consecutive blocks still requires total tested depth \(>\!4\log p/\log\Lambda\) if this crossing is demanded; taking \(\epsilon\) small does not lower that total. Globally, independent constraints are \(R^q\le p^{1+o(1)}\) for \(R=\max(\alpha(J),\omega(J))\) and \(\Lambda^q\le p^{2+o(1)}\).

For varying quotients and stopping depths, start at leaf \(l\) with the actual value \((|B_l|/N)^t\), assuming \(\kappa(Z)\ge\kappa(G)(|Z|/N)^t\) for every nonempty \(Z\), where \(N=|G|\). Apply \(\Gamma\) at each node, propagating from children. This gives a rigorous lower bound for \(\kappa\) divided by \(\kappa(G)\), and a root value above one is impossible. In particular, with bounded arity \(k\) and actual per-child widths at most \(p^{-\delta}\) of each parent, every subtree root value is at most \((|B|/N)^t\) if \(kp^{-\delta t}\le1\), by the upper bound \(\Gamma\le\sum w_i\). This handles all adaptive stopping patterns, not just common depth.

## 3. Pay cross errors once, for both signs

Keep the same product-inheriting owner. Given a tree of physically disjoint leaf sets \(B_l\) and arbitrary quotient graphs on the child indices, let \(E\) have exactly the conflicting cross pairs, i.e. pairs between leaves whose actual bit differs from the quotient bit at their lowest common ancestor. Vertices outside the leaf sets are unused. At each internal node choose any feasible stable and clique marginals \(P,Q\) of its own quotient; write \(c_l\) for the product of \(\sqrt{P_iQ_i}\) along the path to leaf \(l\). Fix any law \(\pi\) on leaves with \(c_l>0\) on its support. Draw \(L\sim\pi\) and \(X\) uniformly in \(B_L\). Given \(X\), draw an \(E\)-stable set \(S\) from a base law \(\nu\) conditioned on \(X\in S\); require positive base inclusion probabilities \(a_x\) on the support. Then necessarily
\[
 2H(L)+2\mathbb E\log c_L -t\,\mathbb E\log(N/|B_L|)
 \le 2I(L;S)+tI(X;S\mid L).
\]
For \(0\le t\le2\) the debit on the right is at most \(2\sum_x\Pr(X=x)\log(1/a_x)\). Minimizing this upper bound over \(\nu\) gives twice the graph entropy of \(E\) in the physical label law; the split debit can be much smaller.

Proof: on each realized \(S\) all LCA cross bits are correct. Induction with the dual bound in §2 gives \(\sum_l c_l(|S\cap B_l|/N)^{t/2}\le1\), interpreting empty terms as zero. The log-sum inequality with the posterior of \(L\) gives
\(0\ge2H(L\mid S=s)+2\mathbb E[\log c_L\mid S=s]+t\mathbb E[\log(|s\cap B_L|/N)\mid S=s]\).
Use \(\mathbb E\log |S\cap B_L|\ge H(X\mid L,S)\) and \(H(X\mid L)=\mathbb E\log|B_L|\). Finally the conditioning law gives \(I(X;S)+D_{\mathrm{KL}}(\operatorname{law}(S)\|\nu)=\mathbb E\log(1/a_X)\) by the chain rule for relative entropy. Since \(L\) is a function of \(X\), the claimed upper bound follows. This argument uses no independent errors or forced equality between different physical witnesses.

Warning: if \(k\) leaves each have \(h\) labels and the conflicts form \(h\) disjoint \(K_k\)'s (equal positions across leaves), every pair of leaves has error density \(1/h\), but the uniform graph entropy is exactly \(\log k\): in each \(K_k\) the sum of inclusion probabilities is at most one. If \(k\mid h\), choose the base law uniformly among selectors of one vertex per conflict clique with exactly \(h/k\) chosen from each leaf. For uniform \(\pi\), \(I(L;S)=0\), \(I(X;S\mid L)=\log k\), so the split debit is only \(t\log k\). Thus small pair density is not a substitute for controlling the actual debit, and a balanced conflict law can genuinely help.

## 4. A quantitative no-go, not just a missing rate

Bucić–Nguyen–Scott–Seymour [prove](https://arxiv.org/abs/2301.10147) that fixed induced-\(H\)-free graphs of order \(N\) satisfy \(\log\mu\ge c_H\sqrt{\log N\log\log N}\) for large \(N\). On an unbounded actual rank-inheriting owner with \(\mu\le p^{1+o(1)}\) we have
\[
 K=\log_p N=O_H(\log p/\log\log N)=o(\log p),\qquad
 t\log p\ge (1-o(1))(\log\mu)^2/\log N\ge c'_H\log\log N
\]
(the second formula uses the singleton in product inheritance; individual rank inheritance for both ranks also suffices). The first bound does not require any inheritance. Therefore if every *actual* child is at most \(p^{-\delta}\) of its parent, depth is at most \(K/\delta=o(\log p)\). Even compared with the owner's actual rank, \(K/\log\mu=O_H(1/\log\log N)\). Bounded arity gives at most \(O_H(K)\) log gain before leaf prices, so this cannot by itself overtake the actual log rank. On an inheriting owner, the adaptive \(\Gamma\)-rule cannot give a surplus at all in this regime. At one node with all child widths \(\le p^{-\delta}\), even the optimal mixed-sign rank rule needs arity \(>p^{\delta t}\) to certify a strict surplus. These are obstructions only to fixed-arity **actual fixed-power shrinkage**, not to \(p^{-o(1)}\) widths or to aligning many products. Astra gives lower, not upper, bounds on actual widths. A hypothetical guarantee \(D_b=b+O_H(1)\) alone would still allow only fixed-power widths; it does not ensure the needed rate or disprove that better products exist.

## 5. Recurrence escapes finitely many laminar explanations

A complementary way to use recurrence without deep rank multiplication: consider finitely many laminar splitting hierarchies. At each marked node only the designated active children must form an exact quotient; other children and the leftover may all be kept and need no cross constraints. Suppose for each active quotient and all nonempty induced subquotients of order \(j\) there is a homogeneous set of size \(\ge j^\eta\), with a single \(0<\eta\le1\). Put \(s=2/\eta+2\). In a hierarchy one can retain a set of relative size at least \(\kappa(G)^{-s}\) meeting at most one active child at each marked node.

To see this, write \(z_i=\kappa(B_i)/\kappa(B)\) for active children in a parent \(B\). For every homogeneous set of active indices \(\sum z_i\le1\), by adding one actual rank and bounding the opposite child ranks by the parent rank. In particular \(z_i+z_j\le1\) for distinct indices, and \(\#\{i:z_i\ge u\}\le u^{-d}\) for \(d=1/\eta\). If the maximum is \(\le1/2\), the layer-cake integral bounds \(\sum z_i^s\le[s/(s-d)]2^{-(s-d)}\le1\). If the maximum is \(z>1/2\), the sum over the rest is at most \([s/(s-d)](1-z)^{s-d}\le1-z\), again giving \(\sum z_i^s\le1\). Select just one active child at each marked node with probabilities at least \(z_i^s\), keeping inactive children. The per-vertex inclusion probability is at least \(\kappa(G)^{-s}\) by telescoping down its path, even if some levels were unmarked. Averaging proves the claim. Restrict successively for several hierarchies; their exact cross bits and quotient hypothesis persist on the remaining labels, and their costs multiply.

Thus any recurrent table with the rank cap on \(U\) has another whole recurrent product that escapes all of any fixed collection of these hierarchies: test recurrence on the surviving set, using a fixed budget strictly larger than \(2\sum s\). This rules out confinement to any fixed number of bounded-arity laminar splitting schemes (even with arbitrary leftovers or unbalanced depth). It does not give the right signs between the escaping jobs, and does not force any laminar cover for all jobs. In particular it cannot replace the common-table hypothesis with a collection of unrelated pivot cuts.

**Even a near-covering choice of bounded-arity split can be ruled out on one actual scope.** For any \(n\)-vertex \(U\), put \(P=\kappa(U)\), arity cap \(r\ge2\), \(a=\log_2 r\), and \(s_0=n/(3P^a)\). There is \(D\subseteq U\) with \(|D|\ge s_0\) such that **every** pure split of \(D\) into 2 through \(r\) nonempty parts discards at least \(s_0\) vertices. For a pure split, the normalized child products \(z_i\) satisfy \(z_i+z_j\le1\). Consequently \(\sum z_i^a\le1\): when the largest \(z\le1/2\) it follows directly; otherwise \(z^a+(r-1)(1-z)^a\le1\) by convexity on \([1/2,1]\) and its endpoint values. Thus any pure splitting tree has at most \(P^a\) leaves (iterate the sum bound, using positive integer leaf ranks), and fewer than \(2P^a\) total nodes. If every eligible \(D\) admitted a split discarding fewer than \(s_0\), keep choosing one and stop only at sets of size \(<s_0\). The discarded pieces and terminal leaves partition \(U\), at most one piece per node, so \(n<2P^a s_0=2n/3\), impossible. Under the sample rank cap this very same \(D\) is in a fixed-power recurrence scope, so a recurrent fixed-arity pure product is available there but cannot cover it without leaving a polynomial-width residual. The theorem does not assign the missing cross bits to this residual.

A numerical strengthening applies if \(k\) such hierarchies cover *every actual* \(F\)-copy, not only the fixed table. Pruning would give an \(F\)-free set of size at least \(|U|\kappa(U)^{-ks}\), and EH for \(F\) bounds its size above by \(\mu(U)^{1/c_F}\). Thus
\[
  k\ge\frac{\log |U|-(\log\mu(U))/c_F}{s\log\kappa(U)}
     \ \ge\ \frac{K-C-1/c_F-o(1)}{(2+o(1))s}
\]
in the sample regime with \(|U|\ge mp^{-C}\), \(m=\lceil p^K\rceil\). For the selected recurrent table the same argument gives no prescribed rate in \(K\).

A different scoped countermodel tests using just one globally missing word. In Astra §8's random lexicographic powers, let \(H\) be the bull, delete the private leaf attached to triangle vertex \(b\), and let \(a\) be the other triangle vertex with remaining private leaf \(d\). Every fixed-power-wide set yields a wide \(P_3\) across quotient children \(d,a,W\) with \(a\) adjacent to both others. Inside \(W\) (its intersection remains fixed-power-wide relative to \(W\)) find two exact adjacent subchildren \(b,c\), using the same heavy-child argument one more time. The resulting products are paws and the requested missing bit pattern is globally absent: an outside vertex of \(W\) cannot distinguish \(b,c\), while every vertex in \(W\) sees \(a\), which the new leaf would have to miss. This is recurrence with a literal missing word on all designated jobs, but does **not** give global \(H\)-freeness or the whole common mandatory table. It cannot disprove the proposed iteration with those data.

## 6. Pure macroscopic spines: a bypass of fixed arity, still short of EH

There is a direct use of the missing full word that needs no degree bound, no rank transfer, no optimal wrong replacement pattern, and no new budget during each spine. In any admissible \(Y\subseteq U\), take the disjoint old \(F\)-parts \(P_1,\ldots,P_f\) from the internal product. For any \(w\in Y\), if each part contains a label other than \(w\) with the required bit to \(w\), choose one such label from each part. Every transversal induces \(F\), so these labels together with \(w\) would induce \(H\). Thus each \(w\) has at least one role \(i\) with the wrong bit to **every distinct label** in \(P_i\). Assign each \(w\) one such role. Some role gets a set \(T\) of at least \(|Y|/f\) rows. Find disjoint subsets \(B\subset P_i,\ R\subset T\) of sizes at least \(|P_i|/3, |T|/3\), respectively. For example, take \(B\) of size \(\lceil |P_i|/3\rceil\) using \(P_i\setminus T\) first; then \(R=T\setminus B\) loses at most \(|T|/3+1\) since any removed rows come from \(P_i\cap T\). All cross bits of \(B,R\) are the same. Use \(R\) as the new active reservoir. This proves an internal pure pair with a macroscopic side even in the full-hits wrong-pattern case. No assertion is made for enlarged replacement unions.

Start in \(|Y|\ge |U|p^{-b+1}\) and spend the fixed budget \(b\) for the entire spine. Each new reservoir keeps at least \(1/(3f)\) of the previous one, so \(\lfloor\log p/\log(3f)\rfloor\) calls are valid. Each peeled bank has size at least \(mp^{-D_b}/3\). All real links between successive banks are known: a bank's chosen bit applies to every later bank. This is a threshold quotient, and its product rank is at least the sum of child products, by the elementary cograph rule in §2. In particular a full spine pays \(\Omega(\log p)\) rather than a fixed multiplier at one fixed recurrence budget. Put \(b_0=1\), \(b_{i+1}=D_{b_i+1}+1\). With \(p\) large, all banks of a spine started at width \(|U|p^{-b_i}\) have width \(\ge |U|p^{-b_{i+1}}\). Iterating full spines in every retained bank \(q\) times, for any fixed \(q\), yields
\[
  \min_{Y:\,|Y|\ge |U|p^{-1}}\kappa(Y)
  \ \ge\ \big(\lfloor\log p/\log(3f)\rfloor\big)^q
       \min_{Z:\,|Z|\ge |U|p^{-b_q}}\kappa(Z).
\]
The lower bound holds on the same induced sample, with no witness recycled between branches. This beats fixed-arity multiplication at a comparable number of fixed-budget calls to the extraction theorem. It does **not** close: a gain of \(p^\epsilon\) at fixed \(\epsilon>0\) needs \(q\) on the order of \(\log p/\log\log p\), and the admissible budgets along that many full levels are uncontrolled. The fixed-arity no-go does not refute this growing-arity strategy. A possible way forward is to charge the widths of all peeled banks across varying depths instead of demanding a uniform threshold on every leaf; §2–3 give an exact test for such a charge.

## 7. Handoff and first missing implication

For Dot-2: a same-scope family, not a single stable debit, is needed. A concrete target is one adaptive physical tree and leaf law with positive
\[
 2H(L)+2\mathbb E\log c_L-t\mathbb E\log(N/|B_L|)
       -2I(L;S)-tI(X;S\mid L).
\]
Alternatively, extract a large verified mixed quotient with \(\Gamma_J(((|B_i|/N)^t)_i)>1\), after paying physical errors. The same-grid stable decrement and true private tails in the handoff do not control this mixed family or the imbalance of leaf labels after trimming. For the common-table route, the exact open step is to force enough **compatible** products with sub-fixed-power amortized width loss, or growth in effective arity/overlap, from the common negative table plus \(H\)-exclusion. Neither the finite pivot table nor the old degree estimate pays this. The fresh one-step theorem, the logarithmic-arity spine, the optimal rank functional, and the no-go together explain why simply sharpening the same fixed-width diagonal is not sufficient. No claim is made that this is the only possible route to EH.

The three other branches above were read only. Six GPT-6.2 Astra Ultra tracks independently examined width, depth, rank, adaptation, alternatives, and counterexamples/audit. Finite check: [checker](../experiments/check_dot1_quantitative_recursion.js) tests 5,490 weighted quotient cases on all labelled graphs of orders 2–5, 108 synthetic affine budget recurrences, and 180 balanced-debit instances. It does not prove the asymptotic statements. This round has no new Lean formalization.
