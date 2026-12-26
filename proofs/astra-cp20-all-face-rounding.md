# CP20. One actual stock simultaneously retains diffuse laws and their projection ceilings

**PARTIAL for Narrow-Role Width.** This is a joint physical restriction theorem. It works at arbitrary disparities of atom ages. It requires actual input laws. In contrast with [CP19 §2](astra-cp19-edge-rounding.md), it uses just one round, and bounds the projections *in the realized history*, after a quantified deletion.

## 1. Data

Use CP19 §1 on $m$ with box factor $D\ge1$, let $f_i=Y_i/m_i$, $M=\max m_i$ and $f_z=\prod_{i\in z} f_i$ on a list of distinct labels. Let $P$ be a subprobability on injective $r$-tuples, $r\ge2$, and $P_S$ its marginal on positions $S$. All its imposed signs and other feasibility tests are literal. Put $P^f(z)=P(z) f_z$. For some $0\le a<1/2$ and $C\ge1$ assume
$$
 P_i(x)\le C m_x^{1-a},\qquad
 P_{ij}(x,y)\le C(m_xm_y)^{1-a}\quad(i\ne j).                \tag{20.1}
$$
Fix any family of nonempty projection ceilings $P_S(z)\le Q_S(z)$. For every such face require
$$
 P_{S\cup\{j\}}(z,x)\le A Q_S(z)m_x^{1-a}
 \quad(j\notin S),\qquad A\ge1.                              \tag{20.2}
$$
No lower bound on $P_S/Q_S$ is required. These are inequalities on the given marginals, not estimates of a conditional law when conditioned on a rare tuple. For example all atom-power ceilings $Q_S=C\prod_{x\in z}m_x^{1-a}$ give (20.2) with $A=1$ when imposed at every order.

Define
$$
 B=2\binom r2 C D^{r-1} M^{1-2a},\qquad
 V=r^2 D^r C M^{1-a}+2B .
$$

## 2. Mass and variance without a common age

For $p_0=|P|$,
$$
 0\le p_0-E|P^f|\le B,\qquad E(|P^f|-p_0)^2\le V.          \tag{20.3}
$$
At a move on labels $x,y$ with random step $t$ of conditional mean zero, write $v=E(t^2\mid\mathrm{past})$. A tuple containing both loses conditional expected multiplier $v/(m_xm_y)$ times the current multiplier of the other entries, bounded by $D^{r-2}$. Every other tuple has zero expected loss. Let $L_{xy}=L_{yx}$ be the expected sum of $v$ over moves on that unordered pair. Then
$$
 \sum_{y\ne x} L_{xy}=E Y_x^2-m_x^2\le D m_x^2
$$
by the coordinate martingale. For each unordered pair of positions, (20.1) bounds the loss by $C D^{r-2}\sum_{x\ne y}L_{xy}(m_xm_y)^{-a}$. Charge each unordered label pair to its **smaller mass** $m_x$, with ties broken once. The last sum is at most $2D\sum_x m_x^{2-2a}\le2D M^{1-2a}$. This proves the first assertion. In particular very small $m_y$ never has to be replaced by a global minimum atom.

For the second moment expand two independent tuple indices under $P\otimes P$. Disjoint tuples have expected joint multiplier at most one by (19.2). On collisions discard duplicate factors at cost at most $D^r$ and use (19.2) on the distinct labels. The total collision mass is at most $r^2 C M^{1-a}$ by (20.1). Expanding the centered square now gives (20.3).

## 3. Simultaneous realized ceilings

For $0<\delta\le1$ there is, in each outcome, a deletion giving a submeasure $P'\le P^f$ with
$$
 P'_S(z)\le(1+\delta) Q_S(z) f_z
 \quad\text{on every tested face},                           \tag{20.4}
$$
and
$$
 E|P^f-P'|\le \frac{\#\{S\}}{\delta}
 \left(r^2 A D^r M^{1-a}+2B\right).                          \tag{20.5}
$$
Fix $S,z$, abbreviate $q=Q_S(z)$, $p_z=P_S(z)$, and put $T_z=\sum_y P(z,y) f_y$ on the complementary entries (in the original order). Then $(P^f)_S(z)=f_z T_z$. Zero ceilings need no test. Write $b_z=p_z-E f_z T_z\ge0$. By (20.3), $\sum_z b_z\le B$. For the second moment $E f_z T_z^2$ the labels in $z$ occur just once. The two completions have collision mass at most $r^2 A q M^{1-a}p_z$ by (20.2). As above,
$$
 E f_z T_z^2\le p_z^2+r^2 A D^r q M^{1-a}p_z,
 \qquad E f_z(T_z-p_z)^2\le r^2 A D^r q M^{1-a}p_z+2p_z b_z .
$$
Here $E f_z\le1$. The excess over $(1+\delta)q f_z$ is at most $f_z(T_z-p_z)^2/(\delta q)$. Sum its expectation over $z$ using $p_z\le q$. Trim each violating fiber down to its ceiling in turn. Deletion never increases a previous projection, and the total mass removed is at most the sum of the initial excesses. This proves both formulas.

## 4. Quantifiers for original and energy owners

For any finite list of laws use **one and the same** $Y$. Apply (20.3) by Chebyshev and (20.5) by Markov, then sum the failure probabilities. For example, with $R$ laws and common bounds the chance some law loses more than $2\epsilon$ relative to its original total mass in the additive sense is at most
$$
 R\left[V/\epsilon^2+2^r(r^2 A D^r M^{1-a}+2B)/(\delta\epsilon)\right].
$$
The thresholds are absolute: $|P'|\ge |P|-2\epsilon$. A joint cap shared across laws can instead be tested on their sum after rescaling, provided (20.1)–(20.2) are verified for that sum. Separate successes need not represent a common set of pinned coordinates.

In the asymptotic applications let $r$ be bounded, $R,C,A,1/\delta,1/\epsilon\le p^{O(1)}$, $a=o(1)$ and $D\le M^{-1/(4r)}$. The displayed error tends to zero faster than any power of $1/p$ by the R35 atom bound or CP15 on R219. The surviving stock has old width between $1/D$ and $1/D+o(1/D)$ by CP19 and the old stable-set cap (on R35 use $u_i\ge e^{-\xi}p^{-\xi}m_i^s$). No R219 stationarity was used for R35. For a face whose ceiling is a product of the old $m_i$ times fixed native tariffs, the factor $f_z$ substitutes the new masses while keeping every original tariff. For ceilings in powers $m_i^{1-a}$ it gives the explicit bound $Q_S(z) f_z$, at most $D^{a|S|}$ times the corresponding ceiling formed from $Y_i^{1-a}$.

Any listed frozen marker predicates survive entrywise because all retained records are original. If exact preservation of certain old cell masses is desired, perform the same rounding only on edges internal to the cells of a fixed partition. All proofs remain unchanged. The fractional leftovers now lie in one stable set per cell, so for $N$ cells the width bound becomes $1/D+N\max_I m(I)$ over stable $I$. Polynomially many cells are allowed in the stated regime.

The restriction does not infer a joint law from pairwise laws. It also does not give (20.2) automatically for a sharp native face: a nearly deterministic completion of a rare face can violate that hypothesis. This is the point at which the actual caps of each proposed application must be checked.
