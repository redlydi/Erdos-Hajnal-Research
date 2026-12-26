# CP28. Guarded internal transport on a broad minimizing stock

**PARTIAL for EH.** This changes the free exponent of [CP16](astra-cp16-local-scale-lift-test.md) before choosing its minimizing stock. The new conclusions concern that stock. They do not localize witnesses retroactively on a different minimizer. No old price is optimized again.

## 1. Keeping the stock broad

On either owner separately take CP16 global $U$ (all labels for R35, the good region for R219) and $r=\sqrt{\xi}$, so $q=o(\xi)$, $q<r<1$. Then $\log Z\le(1+o(1))\log p$ and CP16's minimizer satisfies
$$
 m(S)\ge m(U) Z^{-\xi/(r-q)}\ge p^{-o(1)},\qquad
 P(T)/P(S)\ge \nu(T)^r\quad(\varnothing\ne T\subseteq S),\qquad \nu=m_S .
$$
Thus the old positive sign itself has closed energy at most $p^{-1+o(1)}$ on $S$, using $d/m(S)^2$ on R219 and the maximum row and atom on R35. No Rödl step is needed here. Delete from the **anchor pool only** the labels of conditional closed degree above $p^{-2/3}$, losing at most $p^{-1/3+o(1)}$. In particular the CP16 sampling and replacement argument works in the positive sign on this pool. More directly, its conditional prior is bounded by $p m$ eventually, so CP15 or R35 §4 gives a fixed inverse power for copies of the unliftable positive index, and the fiber deletion and disjoint rounding in CP16 apply. We may choose their finitely many disjoint replacement banks of common order of width $p^{-D}$ in $\nu$, increasing fixed $D$ as needed.

Write $w$ for the original stable price divided by its rank on $S$. It has rank one there and $\alpha_w(T)\ge\nu(T)^r$. This uses the opposite rank bound on the same stock.

## 2. A strong tail on the actual simultaneous guard domain

Let $B\subset S$ have $\nu(B)=b$, let $I\subseteq B$ be any stable packet of weight $h=w(I)>0$, and put $L_x=\min(1,w(N[x]\cap I)/w_x)$, using closed contacts. For $0\le z<h$,
$$
 \nu\{L_x\le z\}\le\left(\frac{1-h}{1-z}\right)^{1/r}.       \tag{28.1}
$$
Indeed on every stable test packet remove conflicts against $I$ as in CP24, now also charging equality. At vertices with $L_x=1$ remove the test vertex. At all others remove from $I$ its conflicting labels. Total loss is at most the test packet's weighted $L$ sum. The surviving union is stable in $S$. On the displayed sublevel the test packet therefore has weight at most $(1-h)/(1-z)$, and the rank floor gives the claim.

For a second, native version take any $Y\subseteq B$ of relative mass $t>0$ in $B$ and put
$$
 n_Y(x)=\sum_{y\in N[x]\cap Y}\frac{\nu_Y(y)}{\max(w_y,w_x)},\qquad a=(1-r)(bt)^r .
$$
There is a random stable packet inside $Y$ with weighted inclusion $a\nu_Y$, by the layer integration of CP25 with $K=1,q=r$ in the normalized stock. Match against any fixed stable test packet $J\subseteq S$ by deleting the cheaper endpoint on every conflicting pair, including equality, paying each deleted vertex once. The expected total cost is at most $a\sum_{x\in J} w_x n_Y(x)$ by bounding the union by the sum. Hence
$$
 \nu\{n_Y\le 1/2\}\le\left(\frac{1-a}{1-a/2}\right)^{1/r}
 \le \exp(-a/(2r)).                                        \tag{28.2}
$$
This is simultaneous over all choices of $Y$. The denominator contains the **larger** normalized price.

Remove from the target domain any union $E$ containing the banks, the closed rows of all anchors and any additional inadmissible labels, with $\nu(E)\le p^{-1/3}$, and write $X=S\setminus E$. For instance at most $p^{1/4}$ of the above anchors cost at most $p^{-5/12}$ together, leaving room for banks of total width at most $p^{-1/2}$. Every retained contact is open and every apex misses all anchors. For every $b\ge p^{-D}$ and maximum $I$ in $B$, (28.1) at $z=h/2$ gives inside $X$ mass at least
$$
 1-\exp[-b^r/(2r)]-\nu(E)\ \ge\ p^{-o(1)} .                 \tag{28.3}
$$
Thus even the particular maximum packets in the failed-cut argument have guarded internal payers. The charged exterior of CP24 is not being set to zero. This uses a separate rank comparison on $S$.

## 3. Routing almost every source row with both endpoint caps

Fix any constant $J_0>0$ and let
$$
 \gamma=\tfrac14\big(1-\exp[-(1-r)p^{-(D+J_0)r}/(2r)]\big)=p^{-o(1)}.
$$
Every $Y\subseteq B$ with $\nu_B(Y)\ge p^{-J_0}$ has $n_Y>1/2$ on at least $3\gamma$ of $X$ in $\nu$ by (28.2). There is a flow $F$ from $B$ to $X$ along true edges satisfying
$$
 F_1\le\gamma\nu_B,\quad F_2\le\nu|_X,\quad
 F(y,x)\le\frac{\nu_B(y)\nu(x)}{\max(w_y,w_x)},\qquad
 |F|\ge \gamma(1-p^{-J_0}).                                \tag{28.4}
$$
Use these capacities in the usual source, row, column, sink network. A cut with source-side rows $Y$ of relative mass $t$ already pays $\gamma(1-t)$ on omitted rows. If $t\ge p^{-J_0}$ it further pays at least $\sum_{x\in X}\nu(x)\min(1,t n_Y(x))\ge3\gamma t/2$. Otherwise the omitted rows suffice. This proves (28.4) by min-cut. With original prices $u$ the arc denominator costs the factor $\alpha_u(S)\le1$ in the numerator. The other changes of prior are exactly the two indicated conditional normalizations.

## 4. A single physical realization and the remaining separation

For disjoint banks $B_1,\ldots,B_l$ as above with $l\le p^{1/4}$, take one flow (28.4) per bank. Set $d_i(x)=F_{i,2}(x)/\nu(x)$ in $X$, zero elsewhere. With one draw $x\sim\nu$, activate bank $i$ with probability $d_i(x)$ and on activation draw its actual helper conditionally by that flow. The resulting law has all apex signs, all helper signs to the other anchors when the banks are replacement banks, and distinct helpers. The expected number of active banks is at least $l\gamma(1-p^{-J_0})$, so some one apex realizes that many. There is one apex marginal. This counts incidences, not distinct units of paid mass.

One can also cover **all** banks at once by at most
$\lceil4\log(2l)/\gamma\rceil=p^{o(1)}$ mutually nonadjacent distinct apices. Take that many independent draws of the experiment, discarding inactive draws. A bank is missed with probability at most $(2l)^{-2}$ eventually. The probability of any closed contact among the apices is at most the number of draw pairs times $p^{-1+o(1)}$. A union bound suffices. Keep only the first helper for each bank. With a fixed list of $l$ banks this gives at most $l$ apices after removing unused ones. The same covering argument works for prescribed maximum packets by (28.3) with the appropriate lower bound in place of $\gamma(1-p^{-J_0})$.

For the CP16 tuple a **single** apex covering every bank would give the forbidden relaxed lift. In fact for the any-hit sets $H_i=X\cap N(B_i)$ each has mass at least $p^{-o(1)}$ but their intersection is empty. With fixed $l$ this forces two incomparable exact hit patterns of mass $p^{-o(1)}$ each. For each bank choose a most massive pattern containing it, then retain the inclusion-maximal patterns of this finite list. They cover all indices and no one covers all. Two incomparable patterns give two disjoint internal stocks, each anticomplete to a bank touched throughout the other stock. These statements do not identify their union with a graph vertex. The first open implication here is to rule out this separation or obtain a forbidden configuration from the multiple apices while keeping the other signs. There is no restriction on $q\log p$ in these estimates.
