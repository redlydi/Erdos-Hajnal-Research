# The deletion-rank bound on every original minimizer would imply EH

We use the exact minimization of [the deletion-rank theorem, §2](deletion-ranks-and-certified-cuts.md), including the deletion budget in the ambient graph. The obstruction below is conditional on failure of EH when applied to a fixed forbidden graph. The finite comparison itself is unconditional.

## Statement

Take a fixed finite list of pointed EH graphs $J$ with two distinct marked roles, with at least one test of each bit. Write $c_J>0$ for their EH exponents and $a=1+\sum_J 1/c_J$. Let $B$ be any sequence of graphs of orders $m\to\infty$ with $P_0=\alpha(B)\omega(B)=m^{o(1)}$. Take $d=\lceil(\log m)^2\rceil$, $G=B^{\circ d}$ (adjacency at the first differing letter), and $N=m^d$. Thus $P(G)=P_0^d$. Indeed a homogeneous set projects to a homogeneous set of the same bit on its occupied first letters, and products attain both bounds.

Set $h=a\log_m P_0$, $c=\sqrt h$, $\eta=\tau=h^{1/4}$. For **any** integer $0\le L\le N^{1-\tau}$ and **every** nonempty minimizer $Z$ of
$$
 A_L(U)(N/|U|)^c y(U)^\eta,\qquad
 A_L(U)=P(U)\prod_J r_J(U,L),
$$
where $y$ is the smaller maximum closed degree fraction in the two signs, we have
$$
 p=1/y(Z)\le m^{1+o(1)},\qquad
 \min\{\alpha(Z),\omega(Z)\}\ge 2^{(1-o(1))d}. \tag{1}
$$
In particular **each** $r_J(Z,L)$ exceeds $p^C$ eventually for every fixed $C$, since a homogeneous set of the other bit is independent in the actual certificate graph for $D=\varnothing$. This includes every possible stop in the previous budget search.

If EH fails for a prime $H$, take such $B$ omitting $H$. Then $G$ also omits $H$: the first splitting coordinate of an induced copy would give a nontrivial module or an induced copy already in $B$. Here $p\to\infty$ by the Rödl argument in the previous theorem. The same marked repairs are legitimate on the whole power. Thus a polynomial bound asserted on **all** such normalized sequences, even with a choice among exact minimizers and budgets, would prove EH for that target. For a minimal bad target the two repairs exist by the star-distance argument in the previous note. This reasoning does not produce an EH counterexample or rule out selecting a special sequence before minimizing.

## Finite comparison with external witnesses

Let
$$
 r_* = \sum_J |J| 2^{|J|-2},\qquad k=2r_*+2.
$$
Assume $d>k$ and $N/m^{r_*}>L$. Let $V$ be the full cylinder of some prefix of length $k$, and $W\subseteq V$ nonempty. We build one set $W'$ in the same graph with some $0\le r\le r_*$ and $u=k-r$ such that
$$
 |W'|=m^u |W|,\quad y(W')\le y(W),\quad
 A_L(W')\le P_0^{a u} A_L(W). \tag{2}
$$

For each test and each subset $S$ of its roles containing the marked pair, if a copy in $G$ places exactly $S$ in $V$, retain one such copy. Collect only its external vertices. Together with a dummy label in $V$ there are at most $1+r_*$ labels. Keep just the coordinates where the prefix partition of these distinct labels refines strictly, at most $r_*$ coordinates. Projection onto them preserves all pair bits by the first-difference rule. The projected dummy word and external words of length $r$ are pairwise distinct. Empty lists allow $r=0$.

Replace the common prefix of $W$ by the dummy word, keep the old $d-k$ suffix letters, and append $u$ arbitrary letters. This gives $W'=W\circ B^{\circ u}$, so the first two bounds of (2) follow by counting fibers, in either sign. Ordinary rank product increases by $P_0^u$.

For a fixed test take any $D'$ of size at most $L$ and a set $I'\subseteq W'\setminus D'$ independent in $C_J(D')$. Each fiber contributes at most $P_0^{u/c_J}$ labels: inside the fiber the selected labels are induced-$J$-free. Project $I'$ back to $I\subseteq W$. In the whole of $V$ delete exactly those old labels whose new fibers are entirely in $D'$, obtaining a deletion set $D$ of size at most $L$ missing $I$.

If a pair in $I$ were certified in $G-D$, let $S$ be the roles of the certifying copy inside $V$. Lift these roles to surviving labels in their fibers, using actual $I'$ labels at the marked roles. For the other roles use the retained external words for $(J,S)$ with arbitrary surviving continuations. Each has $N/m^r>L$ choices before deletion. All bits to the inside are correct since $V$ is a module and the dummy has those bits. The external bits are correct by projection of the retained copy. Distinct projected words prevent collisions with the inside or with one another. This is a genuine copy in $G-D'$ contradicting independence. Hence $|I|\le r_J(W,L)$, proving (2) after multiplication. In particular no assumption that $J$ is prime or that the original witnesses lie in the cylinder is needed.

## Proof of (1)

Here $\tau d\to\infty$ since $P_0\ge2$ eventually, so the comparison applies. Fix the minimizing orientation at $Z$. If $p>2m(2P_0)^k$, descend $k$ levels. Whenever the current closed maximum degree fraction in this orientation is below $1/(2m)$, first-letter cells of relative mass at least $1/(2m)$ are pairwise anticomplete in this orientation. They carry at least half the mass and number at most $P_0$. Thus the heaviest child retains at least $1/(2P_0)$ of the mass and increases the fraction by a factor at most $2P_0$. This verifies each descent, using the remaining suffix as alphabet space. The resulting $W$ has size at least $|Z|/(2P_0)^k$ and $y(W)\le(2P_0)^k y(Z)$.

Use (2) and monotonicity of $A_L$ for $W\subseteq Z$. The base-$m$ logarithm of the objective ratio at $W'$ against $Z$ is at most
$$
 hu-cu+(c+\eta) k\log_m(2P_0)<0
$$
eventually, since $u\ge k/2$, $\log_m(2P_0)\le2h$, and $h=o(c)$. This contradicts minimality and proves the upper bound on $p$.

For either ordinary rank $R$, every nonempty $U\subseteq B^{\circ j}$ satisfies
$$
 R(U)\ge (|U|/(2P_0)^j)^{\log_m 2}.
$$
Induct from $j=0$. If at most $P_0$ children have relative mass at least $1/(2m)$, one child has mass at least $1/(2P_0)$ and suffices. Otherwise two such children have the desired mutual bit, since the opposite quotient rank is at most $P_0$. Add their inductive bounds, using $2(P_0/m)^{\log_m 2}\ge1$. Finally $|Z|\ge N^{1-h/c}$ by comparing the objective to the whole graph and using $P(U)y(U)^\eta\ge1$. Substitution gives (1).

The reason for the gap is quantitative. The two ordinary ranks accumulate across the long suffix even though minimization prevents the inverse degree from accumulating over many prefix levels. An argument using the original rank bound must distinguish inputs before this amplification, or replace its scale.

## Finite audit

[The checker](../experiments/check_common_roles.py) tests the projection step on lexicographic cubes of all eight labelled three-letter graphs with a two-letter fixed prefix. It uses a three-vertex path marked at its two ends and its complement. Among 20,250 marked lifts, 12,960 require an external center and 18,900 have nonempty deletions on the projected endpoint fibers. These tests exercise the local lifting step independently of the asymptotic choice of $k$; they do not establish the minimization theorem by enumeration.
