# General Erdős–Hajnal synthesis — PARTIAL

All graphs finite simple, avoidance induced. Logarithms natural. No claim of general EH.

## 1. A joint necessary condition on the R35 optimizer

Use the strict sparse branch of Grok 02608ab, r3-02 MANUSCRIPT §2. The radius is locally the maximum of the active sparse row masses, all equal to $1/p$ at the positive prior $m$. In particular atoms lie strictly below and the opposite maximum strictly above this value. The objective is
$sH(m)+E_m\log(uv)-\xi\log y$, with $s,\xi>0$. Prices are positive and constrained by unit sums on stable sets for u and cliques for v.

Use $L^2(m)$, and let B be the span of differences of $b_r=p1_r-1$ over active rows. Let b be the point of least norm in their affine hull. For each price w let $T_w$ consist of vectors f with $\sum_{i\in J}w_i f_i=0$ on every tight w-packet J. Write $\Pi_w$ for orthogonal projection onto this subspace.

**Theorem.** For every centered $z\perp B$,
$$
\xi\langle b,z\rangle^2+\|\Pi_u z\|^2+\|\Pi_v z\|^2\le s\|z\|^2.
$$
Indeed vary the prior to $m(1+tz)$ and each w to $w(1+t\Pi_w z)$. Both signs of small t are feasible by finiteness and tight equalities. Every active row scales by $1+t\langle b,z\rangle$, and inactive constraints stay slack. The entropy second derivative is $-\|z\|^2$. The log price contribution for $f=\Pi_w z$ is $2\langle z,f\rangle-\|f\|^2=\|f\|^2$. The negative log radius contributes the remaining square. Local maximality gives the inequality.

In particular $b\perp B$ is centered, so $\|b\|^2\le s/\xi$. This is a signed affine approximation to regular coverage. If $s<1$, then $\dim T_w\le\dim B$ since price-only first variation makes all of $T_w$ centered and its intersection with $B^\perp$ must vanish. Exact regular coverage and rigid tight packets can still pass both tests. Polynomial upper bounds on perturbation cost and inverse-polynomial lower bounds on rate alone cannot give Grok (2.3) without comparing their ratio to $s/\xi$.
