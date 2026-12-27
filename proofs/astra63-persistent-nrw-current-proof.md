# Prescribed physical pairs under the original R35 optimizer

**PARTIAL.** The first result removes the dominant-bank restriction from synchronized comparison. It gives simultaneous power inequalities on actual records, including a tail estimate at every fixed power of the younger grade. Section 4 specifies what this still does not prove.

## 1. Target and inputs

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md) with all its quantifiers. The graph is a genuine member of the chosen proper hereditary class. Its positive full optimizer has probability $m$, stable and clique prices $u,v$ with both budgets one, score $\eta>0$, regularized radius $1/p$, and $s,\xi,s/\xi\to0$, $p\to\infty$, $M=\max m_z\le p^{-(1-o(1))/s}$. Write $A_z=\log(1/m_z)$ and $K=e^{-\xi}p^{-\xi}$. The only original inequalities needed here are
\[
 u_z v_z\ge K m_z^s,\qquad
 sH(\nu)+E_\nu\log(ab)\le \xi\log y_{\mathrm{supp}\,\nu}(\nu)\le0
 \tag{1}
\]
for every probability on a proper support and every positive pair of feasible prices on it. The first is original Euler and the second is the minimum-order comparison. Feasibility always refers to actual stable sets and cliques.

Use the prunable two-bank target in [Dot-3 R282 CP05 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/508736290b0e4d3bd9f9784bdfdfb7af86f0accb/proofs/dot3-round282-checkpoint05-exact-all-age-information-and-two-rank-invoice.md). Fix arbitrary disjoint physical banks $X,Y$, including their fixed pin requirements, and a sign. There is a probability $P$ on genuine pairs of that sign, with upper marginal budgets $\sigma,\tau$ (probabilities) at most $p^C m_z^{1-Bs}$ pointwise, for fixed $B,C\ge0$. Thus the marginals equal those budgets. The goal is a sublaw on **all legal pairs** with those upper budgets, mass at least $p^{-D}$ and pointwise cap $p^D(m_xm_y)^{1-Ds}$ for some fixed $D$. A polynomial initial mass can be normalized and finally rescaled with a fixed change of constants. No per-label lower bound is requested.

On a countersequence the maximum legal mass tends to zero faster than any power for every fixed exponent. Indeed failure of uniform fixed powers permits diagonalization using increasing common exponents for cap and required mass. The finite flow cut (source and sink budgets as above) then removes labels with combined budget $p^{-\omega(1)}$, leaving
\[
 \sum_{\text{legal surviving }xy}(m_xm_y)^{1-Ds}=p^{-\omega(1)}
 \quad\text{for every fixed }D. \tag{2}
\]
Take one cut at a sufficiently slowly increasing exponent and use monotonicity. Restrict $P$ to the surviving labels. Even the total mass of any legal law satisfying a fixed AP point cap there is superpolynomially small, regardless of unary inflation.

Write $L=\min(A_x,A_y)$ and $U=\max(A_x,A_y)$ on a record. For any fixed $d$ the records with $L\le ds(L+U)$ already have a full cap by the older unary alone, since $(1-Bs)U\ge(1-(B+d)s)(L+U)$. Thus discard superpolynomially little further mass and take
\[
 L>d s(L+U),\quad d=d_n\to\infty,\quad d\le s^{-1/2},                 \tag{3}
\]
by another slow diagonal choice. This is the easy-age argument of Dot-3 R282 CP03 §3. It imposes no fixed ratio bound.

Disintegrate by which bank contains the younger endpoint (break ties consistently) and just its dyadic grade $g/2<e^{-sL}\le g$, $g=2^{-j}$. Put $h=\log(1/g)$. Then $h\ge(1-o(1))\log p$ and $sU\le(h+\log2)/(ds)$. Discard cells of mass below $g^2$, costing $O((M^s)^2)=o(1)$ by the geometric series. The exponent 2 can be any fixed larger number for higher precision. Write $P_0$ for the true conditional law in any retained cell. Its marginals satisfy
\[
 (P_0)_i(z)\le p^C g^{-2}m_z^{1-Bs},\qquad m_z^s\le g
 \quad(i=X,Y).                                                     \tag{4}
\]
This disintegration never divides the younger prior by the mass of an arbitrarily fine older grade.

## 2. Equal coefficients and the record penalty

Compare [Dot-3 R294f](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b8e42b5376d1ed3b2bc201e57a7b13ed739cb968/proofs/dot3-round294f-age-balanced-synchronized-reference-reset.md). Set $\kappa=\sqrt{s+\xi+1/d}$ and $t_0=2s+\kappa$. On actual probabilities $Q\ll P_0$ with marginals $\rho_i$ maximize
\[
 J(Q)=\sum_{i=X,Y}\big(sH(\rho_i)+E_{\rho_i}\log(a_i b_i)\big)
             -\kappa D(Q\Vert P_0),                                \tag{5}
\]
also optimizing separate feasible price pairs on the two actual marginal supports. The auxiliary problem drops the radius and uses one whole-record penalty. Its connection to the original score is (1) on both proper banks. Compactness gives attainment by allowing zero prices at zero prior, with the upper semicontinuous convention for the weighted logarithm. All used prices are positive. Write $J_*=-\Delta$.

**Proposition 1.** Uniformly over these cells,
\[
 0\le\Delta\le 2\{s(C\log p+2h)+B s^2 U_{\max}+\xi(1+\log p)\}
             \le C_1(s+\xi+1/d)h.                                  \tag{6}
\]
Here $U_{\max}$ is the largest age in the cell. For every $R\ll Q$, with marginals $\nu_i$, and arbitrary feasible comparisons $(a_i',b_i')$ on their supports, let $f_i=a_i'b_i'/(a_i b_i)$. Then
\[
 \sum_i E_{\nu_i}\log f_i
 \le s\sum_i D(\nu_i\Vert\rho_i)+\kappa D(R\Vert Q)
 \le t_0 D(R\Vert Q).                                               \tag{7}
\]
In particular for any comparisons on the two full marginal supports,
\[
 E_Q ( f_X(x) f_Y(y) )^{1/t_0}\le1.                                \tag{8}
\]
Each bank separately has $E_\nu\log f_i\le t_0 D(\nu\Vert\rho_i)$ for **every** prior on its support. Both banks use the same maximizing $Q$.

**Proof.** By (1) each score in (5) is nonpositive. Evaluate (5) at $P_0$ with the two old restricted price pairs. The loss per axis is at most $sD((P_0)_i\Vert m)+\xi(1+\log p)$ by (1). Use (4) and (3). Keeping $\xi\log p$ intact is essential when $U/L$ is unbounded.

Vary $Q$ on its positive records holding the prices fixed. Differentiating on that simplex and averaging gives on every such record
\[
 \sum_i [s\log(1/\rho_i(z_i))+\log(a_i b_i)(z_i)]
           -\kappa\log(Q/P_0)=-\Delta.                              \tag{9}
\]
Evaluate the trial at $R$ with its own feasible prices and subtract the $R$-average of (9). Optimality gives (7), with the last step by marginalization. Exponential tilting of $Q$ by $(f_X f_Y)^{1/t_0}$ gives (8) directly. For a single bank use $R=\nu Q(\text{other endpoint}\mid z_i)$ and keep the other prices, so $D(R\Vert Q)=D(\nu\Vert\rho_i)$. This proves all assertions. $\square$

## 3. Simultaneous transfer on the physical pairs

For every fixed $\alpha>0$ the $Q$-mass of records where $Q/P_0>g^{-\alpha}$ is at most
\[
 \exp\big(-(\kappa\alpha h-\Delta)/(2s)\big)=g^{\omega(1)}.           \tag{10}
\]
Indeed condition (9) on that event of mass $q>0$. The expected bracket on each axis is at most $s\log(1/q)$ by (1) on the conditional support, using the optimizing prices there by restriction and adding $sD(\nu_i\Vert\rho_i)$. Now use (6), $\Delta/(\kappa h)\to0$ and $\kappa/s\to\infty$. The same charge at an individual endpoint gives $Q\{\rho_i/(P_0)_i>2g^{-\alpha}\}\le 2g^{\omega(1)}$ by projecting the good record submeasure.

By (8) changing only one price to its original competitor gives
\[
 \rho_i\{a_i<g^\alpha u\},\quad \rho_i\{b_i<g^\alpha v\}
          \ \le\ g^{\alpha/t_0}.                                   \tag{11}
\]
Consequently on both untrimmed optimizing banks there are good labels of combined exceptional mass $g^{\omega(1)}$ on which
$\rho_i(z)\le 2p^C m_z^{1-(B+2+\alpha)s}$ and both price comparisons in (11) hold in the good direction. We use comparisons **before** trimming. The bound (10) is relative to the supplied law, not its product of marginals.

In particular, on either bank fix any physical partition into cells of probabilities $q_j$ under $\rho_i$. Use the [phase transport construction, §§1–2](astra62-nrw-02-phase-entropy-and-native-transport.md) at the optimizing prices. Its required inputs are just feasibility and the cell optima. Averaging the single-bank form of (7) for the conditional priors gives the two reversible conflict laws with
\[
 I_+(\text{sender};\text{received cell})+I_-(\text{sender};\text{received cell})
          \le t_0 H(q).                                             \tag{12}
\]
This also holds jointly **summed over both banks** with right side $t_0 H(J)$ when the two partitions have the same tag $J$ on $Q$-almost every record, by (7) conditioned on that tag. In general the two single-bank bounds hold without identical tags. No estimate on the entropy of an individual receiving label was substituted for (12).

For clarity, take any split of either marginal support into halves of masses $1/2+o(1)$ (available by (4), (10) and the hard maximum atom). Each received side is conditionally within $o(1)$ of fair on average by (12) and Pinsker. Hence the flow from the first to the second has mass $1/4+o(1)$. Delete from this flow the endpoints failing (10)'s marginal test or (11), and endpoints where the local cell price in the relevant sign is less than $g^\alpha$ times the bank price. The latter have conditional mass at most $g^\alpha$ by the cell optimum's directional derivative towards the bank price. By the two marginals this loses $o(1)$. Formula (10) of the phase construction bounds each remaining arc by $O(g^{-2\alpha})\rho_i(x)\rho_i(x')/\max(w_x,w_{x'})$ with $w=u$ or $v$ original. This is a fixed AP charge and can be divided by the input marginal to give a conditional bound on the new endpoint. Thus the original one-sided movement of R294g is available on **both** banks, even for an unbounded ratio of ages. There is no hidden summation over age grades of the other endpoint.

## 4. Gap

For a paid internal move on either shore keep the exact other endpoint by disintegration of $Q$. The new cross projection has a full AP cap by the conditional bound just proved, after deleting the bad partner labels as well. If the requested sign has positive fixed mass there, (2) fails. Otherwise almost every such move has the opposite sign. The implications (7)–(12) hold on separate bank graphs, so they do not imply (12) on their union. In particular (8) does not bound the cost of switching banks. The next step is a joint physical comparison on the cut, or a contradiction to (2) from the dependence of the two rank systems on the same records.
