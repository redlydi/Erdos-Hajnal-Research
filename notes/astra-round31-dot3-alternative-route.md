# Round 31 · The alternative via two completely joined blocks

## Source boundary

At the starting Dot-3 revision [6ae701b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6ae701bbb9569159d0df3014d6d5f9151eb5b753), the available arguments are the [handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-strict-overlap-round47-handoff.md), [external apex](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-erasure-to-real-external-apex-round47.md), [collective decoder](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-collective-decoder-and-two-hop-rank-payments-round47.md) and [frozen tests](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-frozen-tests-and-conditional-rigidity-round47.md). The separate uncommitted construction described in the round request was unavailable in the accessible conversation material. The construction below is independent. It does not purport to identify the blocks in that message.

All notation is from the [main proof](../proofs/astra-round31-strict-overlap-closure.md). In particular $Q,P,R$ have words $11,10,01$ on the same pair $a,b$. Pairwise signs between replacements are free. The argument does not require the two guard banks to be mutually complete.

## 1. Exact local structure

Fix an apex $x$ and use only markers missing $x$. Put
$$
T_c=N(x)\cap N(c)\cap D .
$$
For $a,b$ from opposite banks, a corner at $x$ is exactly the simultaneous nonemptiness of $T_a\cap T_b,T_a\setminus T_b,T_b\setminus T_a$. Thus in literal absence, intersecting traces from opposite banks are comparable by inclusion.

At any common neighbor $y$ of $x,a,b$, consider all eligible markers of each side seeing $y$. Give each side any probability on these labels. Compare medians of $\mu(T_c)$ on the two sides. Take the markers at or below the smaller median on its side and the markers at or above the larger on the other. Each side retains at least half of its own prior. Write $L,H$ for these classes. Every trace from $L$ is contained in every trace from $H$, by intersection at $y$, comparison of sizes and positivity of all atoms. Thus
$$
\bigcup_{c\in L}T_c\quad\text{is complete to}\quad H .
$$
This finite argument gives relative fractions. The original weights of those starting classes at one pinned $x,y$ might be tiny. The following projection argument avoids needing both classes to be wide there.

## 2. A complete block with one ordinary width and one atom cutoff

**Theorem.** Under §1 of the main proof, if all literal corners are absent, one orientation has an actual pair $a,b$ and an eligible $x$ with the following simultaneous properties. There is a whole opposite marker stock $B'\ni b$ of polynomial old width and a whole stock
$$
F=T_a=N(x)\cap Q_{ab}
$$
that is usable at a fixed exponent. Every $c\in B'$ misses $x$, sees every vertex of $F$, and satisfies $N(x)\cap P_{ac}=\varnothing$. The vertex $a$ misses $x$ and sees all of $F$. All $F$ labels are in $D$, all $B'$ labels are outside it. One may require $\mu(Q_{ac})\ge p^{-q}$ for every such $c$. The $a,c$ sign is the sign in the original Cartesian product, if prescribed there.

**Quantitative proof.** Use the four-label law (3) and take $l>q+2$. Its $(a,b,x)$ projection is bounded by
$$
H_0\,\mu_a\mu_b\mu_x,\qquad H_0=p^{\beta+2h+2D_*}/b_0 .
$$
Here and below $\mu_a=m_a$ in products. Outside mass $o(1)$ we have $n_2(x,Q_{ab})\ge p^{-l}$. On mass at least $1/3$ after fixing the orientation we have in addition $T_a\subseteq T_b$. Keep all such triples from this orientation. Let $B'(a,x)$ be the set of actual $b$ in their support. The mass carried by fibers of width below $1/(12H_0)$ is at most $1/12$, by summing the projection bound first over $b$. Thus at least $1/4$ of the sublaw has
$$
\mu(B'(a,x))\ge 1/(12H_0).
$$
Choose one such $a,x,b$. On every supported triple in this fiber $T_a$ is unchanged, so the very same $F$ works for all $c\in B'$. Its $\nu_2$ mass is at least $p^{-l}$, which gives a cutoff $r\le M$ and $w=\mu(F\cap\{m_z\le r\})\ge r^{Hs}$ for fixed $H>l+4$. This proves the assertion. The possible $x$'s have mass at least $b_0/4$ by (3). No one marker pair is asserted to work for that entire last set. $\square$

The result survives intersection with any event on pairs having failure $o(1)$ under the planted law. For example, for each fixed opposite guard, the atom-usable private return theorem of [Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/192eb14cf67fbd3e57272fcb1768c0b8ab0aafac/notes/dot2-round30-usable-private-returns-and-reverse-fans.md) applies with $D_0=D\setminus N(b)$ and in the opposite direction. Its uniform superpolynomial bad-marker mass, summed against the planted pair density, pays both exclusions. In this block construction those first-side private returns necessarily use other apices since the chosen $x$ misses their entire wing.

## 3. Combined rank and explicit accounting

Put $F_0=F\cap\{m_z\le r\}$. An old maximum clique of $F_0$ and one of $B'$ can be used together. All internal edges are paid by taking those genuine maxima. Every crossing edge exists. There are no outside labels in this clique. Therefore
$$
1\ge\omega(F_0\cup B')=\omega(F_0)+\omega(B')
 \ge g(w)+g(1/(12H_0)).                                           \tag{A}
$$
The pinned $x$ cannot be added to the combined clique, because $x$ misses $B'$. Separately one has $\omega(F_0)+v_x\le1$ and $\alpha(B')+u_x\le1$. If $a$ is complete to $B'$ one may add $v_a$ on the right of the clique **sum** in (A). For an anticomplete guard product one instead has $\alpha(B')+u_x+u_a\le1$. The two ranks have distinct budgets.

The guaranteed excess in (A) is only $g(w)+g(1/(12H_0))-1$. Even if $w$ were a fixed inverse power, on the numerical scale $\xi\log p\to\infty$ the two lower bounds can tend to zero. At an atom cutoff there is no uniform fixed-power lower bound on $w$. Thus (A) supplies no unconditional strictly positive excess. This calculation tests the inequality, without postulating existence of a counterexample sequence.

## 4. Robust version when the integral is small

An empty wing and a small weighted wing have different consequences. Keep $H>l+4$ and let $d'=H+1$, $\delta=p^{-l}$. Assume all $J_{d'}<p^{-3l-3}$ on planted pairs. Keep the common test $n_2(x,Q_{ab})\ge\delta$. Since $\nu_{d'}\ge\nu_2$, deleting the apices passing all three $d'$ tests at threshold $\delta$ costs at most $p^{-3}/b_0$. Choose a direction of failure and obtain the same fiber-width argument with $n_{d'}(x,P_{ac})<\delta$ for every $c\in B'$. Now take $F=T_a$, which still contains a usable common substock. One may take $F_0$ in $N(x)\cap Q_{ab}$ at the selected $b$, so all its labels have the correct bits on that pair. For every $c\in B'$,
$$
\sum_{z\in F_0\setminus N(c)} \frac{m_z}{w v_z}
 \le K^{-1}\sum_{z\in F_0\setminus N(c)}m_z^{1-(H+1)s}
 \le\delta/K.
$$
This uses $w\ge r^{Hs}\ge m_z^{Hs}$ for every retained donor. Sample one true clique packet of income $B(w)$ there and delete from a fixed maximum clique of $B'$ only labels with a missing edge to the draw. Each deleted label is charged once. Thus
$$
1\ge\omega(F_0\cup B')\ge
          \omega(B')\big(1-B(w)\delta/K\big)+B(w).                  \tag{B}
$$
For example $\omega(B')\ge1-B(w)/2$ and $\delta/K\le1/4$ would give a contradiction of at least $B(w)/4$. This does not turn a small-error rectangle into a completely joined Cartesian product. Clique repair can delete a designated marker, so it is used only for the old-rank test.

## 5. Frozen constraints and the remaining task

For actual $F_1\subset N(a)\cap D$ and $x$ missing $a$ and seeing all $F_1$, every neighbor $z\in D\setminus N(a)$ of $x$ must satisfy
$$
N(z)\cap B^*\subseteq N(x)\cap B^*,\qquad
B^*=\{c\in B:c\text{ is mixed on } F_1\}
$$
in literal absence. A violating $c$ together with the two distinguishing labels of $F_1$ and $z$ gives $11,10,01$. In particular adjacent such apices have equal full traces. The old stable rank is additive on those distinct trace cells **within the indicated common neighborhood**. In the exact block above the large $B'$ is constant on $F$, so its labels contribute no mixed tests for $F_1\subseteq F$. The frozen constraint cannot simply be counted a second time on that same complete pair.

The next target for this route is to extract simultaneous blocks forcing a strict inequality in (A) or (B), or use their common negative restrictions in (8) of the main proof. Individual block gains on unrelated sets of apices cannot be added.
