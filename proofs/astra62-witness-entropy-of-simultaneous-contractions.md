# The two signs of a simultaneous contraction tested inside actual witnesses

**PARTIAL for [R35 (5)](astra-round35-strict-overlap-full-optimization.md).**
This gives a different way to pay for a physical partition. There is no sum of inverse prices on conflicting pairs. Only cells used together by a saturated witness of the retained representatives have to be checked, and an entire family of conflicts can be paid by one coloring. The test allows a different choice for every actual witness, even if they overlap.

The comparison uses the fixed-prior entropy identity of [R133 CP02](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23b0c575bfa5aa021762fda9ebb629894bfa751d) and the physical representatives of [R281a](https://github.com/redlydi/Erdos-Hajnal-Research/commit/ba0b5a21edb05ef6c72ca9b6404daeb468969c03). The optimization being contradicted is the original one on $V$. Both signs, the actual active rows and every original mass enter the comparison.

## 1. Conditional conflict costs

Partition $V$ arbitrarily into nonempty $U_i$ with $W_i=m(U_i)$, $\mu_i=m(\cdot\mid U_i)$, $y_i=y_{U_i}(\mu_i)$. Keep a nonempty collection $K$ of cells, one actual representative from each, with their actual induced graph $B$. Require $|B|<|V|$. Put
$$
 D=\bigcup_{i\notin K}U_i,\quad d=m(D),\quad w_i=W_i/(1-d)\quad(i\in K),\qquad y_B=y_B(w).
$$
No restriction on sizes is needed in the deterministic inequality. The optional random choice below will use small cells.

For sign $r=u$ the conflict graph is the red graph, and for $r=v$ it is its complement. Write $D_r(T,\rho)$ for the minimum of $-\mathbb E_\rho\log a$ over unit-budget prices on independent sets in that conflict graph. Write
$$
 G_r(T,\rho)=-\mathbb E_\rho\log r -D_r(T,\rho),\qquad
 Z(T,\rho)=D_u(T,\rho)+D_v(T,\rho)-sH(\rho)-\xi\log(1/y_T(\rho)).
$$
The first term in $G_r$ uses the corresponding **old** price restricted to $T$. Thus $G_r\ge0$, and $Z\ge0$ on every proper original support. Write $Z_i$ and $Z_B$ at the indicated priors.

For each sign separately, choose optimal fixed-prior prices $a_i$ on $B$ and **any** tight independent-set law $L_r$ with
$$
 \sum_{i\in I}a_i=1,\qquad a_i\Pr_{L_r}(i\in I)=w_i.
$$
This is the finite gradient certificate on the actual proper comparison. At $I$ put $T_I=\bigcup_{i\in I}U_i$, $\rho_I=\sum_{i\in I}a_i\mu_i$. On $T_I$ let $E_I^r$ retain just actual conflicts between different cells. Denote graph entropy by $h(F,\rho)=\min_z\mathbb E_\rho\log(1/z)$ over the convex hull of independent set indicators of $F$.

Then
$$
\begin{aligned}
 \sum_{r=u,v}\mathbb E_{L_r}\big[h(E_I^r,\rho_I)-G_r(T_I,\rho_I)\big]
 &\ge \eta+ Z_B+\sum_{i\in K}w_i Z_i+s\log(1-d)\\
 &\quad+\xi\,\frac{d-\pi(D)}{1-d}
       +\xi\left(\sum_{i\in K}w_i\log(1/y_i)-\log(p y_B)\right).   \tag{1}
\end{aligned}
$$
In particular the two left-hand costs may be minimized **separately** over their tight laws. No joint independence between the two signs is required.

## 2. Proof and exact slack

For a conflict graph the identity $D_r=H-h$ follows from the tight law at the fixed prior. The minimizing incidence is $\rho/a$, since any competitor $z$ has $\sum a_i z_i\le1$ and the tangent bound for log applies. Taking independent sets from the disjoint union of the internal graphs and from $E_I^r$, then intersecting them, gives
$$
 h(G^r[T_I],\rho_I)\le \sum_{i\in I}a_i h(G^r[U_i],\mu_i)+h(E_I^r,\rho_I).
$$
Define $\Delta_r(I)\ge0$ to be the right side minus the left. The internal disjoint-union formula holds by taking unions of independently chosen sets. As $H(\rho_I)=H(a|_I)+\sum_{i\in I}a_iH(\mu_i)$, substitution gives the identity
$$
 h(E_I^r,\rho_I)-G_r(T_I,\rho_I)-\Delta_r(I)
 =H(a|_I)-\sum_{i\in I}a_i G_r(U_i,\mu_i).
$$
Taking expectations replaces the first term on the right by $D_r(B,w)$ and the coefficients by $w_i$. Thus (1) is exact if the two expected $\Delta_r$ are also subtracted on the left. In particular a large conflict graph alone need not mean a large cost.

To check the normalization, [R35 (1)](astra-round35-strict-overlap-full-optimization.md) gives
$$
 G_u(U_i,\mu_i)+G_v(U_i,\mu_i)
 =s\log(1/W_i)-\eta+\xi\log(p y_i)
       +\xi(1-\pi(U_i)/W_i)-Z_i.
$$
Use $H(w)=\sum w_i\log(1/W_i)+\log(1-d)$ and $\sum_{i\in K}\pi(U_i)=1-\pi(D)$. This proves (1), including the sign of the deleted active mass.

## 3. An obstruction using only colorings and radii

Inside each $I$ one may color the actual conflicts $E_I^r$ properly, with a different coloring even for the same cell in different witnesses. The entropy of the color under $\rho_I$ bounds $h(E_I^r,\rho_I)$ above by sampling a color class with its own mass. If a set of $\rho_I$-mass $b$ covers all conflicts and its induced conflict graph is $k$-colorable, the bound is $H_{\rm bin}(b)+b\log k$. No charge is needed for relationships between cells whose representatives never occur together. In particular if cells have types and conflicts inside a type can occur only between representatives incompatible in that sign, coloring by type suffices.

Suppose $d=0$ and each such cross graph in the two chosen laws has fractional chromatic number at most $k_u,k_v$ respectively. A fractional cover of total $k$ gives incidence at least $1/k$ by normalization. Thus
$$
 \log(k_u k_v)\ge\eta+\xi\left(\sum_i W_i\log(1/y_i)-\log(p y_B)\right).       \tag{2}
$$
For example if $p y_B\le C$ and the mean internal log reciprocal radius is at least $c\log p$, one must have $k_u k_v> C^{-\xi}p^{c\xi}$. This test becomes stronger when $\xi\log p$ grows. It is insensitive to the number of conflicting pairs within a colorable cross graph and to arbitrarily small prices.

There is a version avoiding a maximum over the initial representatives. For $\max W_i\le a\le1/p$ and at least one nonsingleton cell, sample independently according to $\mu_i$. Delete cells with unnormalized pre-deletion representative red row exceeding $(1+\epsilon)/p$, $0<\epsilon\le1$. By [R281a (281.1)](https://github.com/redlydi/Erdos-Hajnal-Research/commit/ba0b5a21edb05ef6c72ca9b6404daeb468969c03), each cell is deleted with probability at most $q=\exp(-\epsilon^2/(4ap))$, so $\mathbb E d,\mathbb E\pi(D)\le q$. Let $C_r$ be the expected coloring entropy in any chosen tight law of the retained graph for this draw, set to zero on empty retention. Multiplying (1) by $1-d$, using $p y_B\le(1+\epsilon)/(1-d)$ and $(1-d)\log(1-d)\ge-d$, and averaging gives
$$
 \mathbb E[(1-d)(C_u+C_v)]\ge
 (1-q)\left(\eta+\xi\sum_i W_i\log(1/y_i)\right)
       -\xi\log(1+\epsilon)- (s+\xi)q.                               \tag{3}
$$
In the pre-average bound the deleted-mass terms are $-sd-\xi\pi(D)$. It is valid also if all cells are deleted, since the retained terms then vanish. The proof uses no union bound over the number of representatives.

## 4. Boundary

A favorable partition in (1) or (3) would give a strict contradiction using the original proper comparisons. Small private tariffs on the matched receivers control only certain red incidences, and only on a particular set of histories. They do not upper bound the two coloring entropies for all the sampled representative witnesses. In particular it would be invalid to identify one of the original saturated sets used by Astra-6 with a saturated set of the graph on representatives. The present comparison makes no such identification.
