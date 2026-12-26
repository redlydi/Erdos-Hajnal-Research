# CP41. One cut after testing direct reception and private two-edge returns together

**PARTIAL for original Strict Overlap.** We strengthen the necessary cover of [CP39](astra-cp39-directed-three-bank-deliveries.md). The new cover must survive *all* two-edge returns through donors of low foreign incidence, including when one side uses a list and the other uses a private path. There is no assumption on either true private width. A failed side pays a second old-rank charge from its entire stock with large own and small foreign incidence. Even one such stock gives a numerical test at the actual root delivery scale.

Use CP39 §1 with the same $L\ge10$, $\ell=p^{-L}$, $\varepsilon=p^{-10000L}$, $A_0,B_0,U$, $\alpha,\beta,\sigma$. Use its three separate time allocations, retaining their rows, hot sets $H_i$, complementary cold sets $C_i$ in $Y=D\setminus U$ and the three source trims. Thus $H_i$ means completion of the indicated one-edge allocation, **not** visibility of an already chosen private arm. For $i=A,B$ denote the original rectangle prior by $\tau_i$ and its restriction to the trim by $\lambda_i$ **without** normalizing. In particular
$$
 \|\tau_i-\lambda_i\|_1\le 2\ell,\qquad
 \lambda_i(N(x))\le 2\ell u_x\quad(x\in C_i).
$$
Below $j$ denotes the other marker, and $d_i(y)=\tau_i(N(y))$. Use the actual stocks and numbers
$$
 L_j=\{y\in Y:d_j(y)\le p^{-100L}\},\qquad \delta=p^{-L/2},
$$
$$
 P_i(x)=\sum_a\lambda_i(a)\min\left(1,
 \sum_{y\in L_j\cap N(x)\cap N(a)}m_y/u_y\right).
$$
No cap on a donor column has been imposed in this two-edge test. Keep $L_j$ defined using the **untrimmed** prior since a list or an internal arm can still use the full original bank.

## 1. The simultaneous transfer

Put
$$
 W=H_Q\ \cap\ \bigcap_{i=A,B}\big(H_i\ \cup\ \{x:P_i(x)\ge\delta\}\big).
$$
If $m(W)\ge p^{-1/16}$ then the original signed joint conclusion of CP39 holds, with the same $q$ and with polynomial losses. In particular testing the two delivered markers at the same vertex is dispensable.

For each point of $W$ mark each private side as internal if in $H_i$ and external otherwise. Delete points of $d_i>p^{-1/2}$ at total cost at most $2p^{-1/2}$. Keep one of the four patterns on width at least $p^{-1/10}$, say $T$. Two internal sides are CP39. At an external side $i$, every center in $T$ lies in $C_i$. At that center form a row of mass $\delta$ on $(a,y)$ by using weights $m_y/u_y$ on its true neighbor sum, dividing by the maximum of one and that sum at each marker, multiplying by $\lambda_i(a)$, then scaling down. Its marker cap is $\lambda_i$ and entry cap $\lambda_i(a)m_y/u_y$. These will be used before any foreign-bit filtering.

With two external sides take these rows independently at $x$, together with $Q_x$. Each wrong incidence to $x$ costs at most $2\ell$ in its own row, and to the opposite donor at most $p^{-100L}$ by the actual domain of that donor. A wrong marker-to-root or marker-pair bit costs at most $\varepsilon$ in the tested row with the other roles fixed. The losses divided by $\delta$ tend to zero. This uses precisely one physical center.

Suppose only side $i$ is external. If necessary restrict $T$ to one of the next two alternatives of at least half the width.

* If $d_j(x)\le p^{-10L}$ on $T$, use the internal row $m_z P^j_z(b)1_{xz+}$ on $z\in T$ from CP39 (the superscripted symbol is the one-edge row there). On at least half of $T$, the induced open degree is $\ge p^{-3}$ by R35 (3), so this arm has mass at least $\ell p^{-3}$. Its marker marginal at fixed $x$ is at most $\tau_j$. Thus the internal marker meets $x$ or the external donor at cost at most $p^{-10L}+p^{-100L}$ in this arm. The external marker meets $x$ or $z$ at cost at most $4\ell$ in its arm since **both** $x,z$ are in $C_i$. The two relative costs tend to zero. Test the positive root bits and optional marker sign at cost at most $\varepsilon$ each in the appropriate arm.
* If $d_j(x)>p^{-10L}$ on $T$, run the **single-list** cell argument of CP39 §2 on this $T$ with side $j$ and $H=10L$. The dyadic band still has width $\ge p^{-1/5}$. Before selecting cells discard also centers where more than half of the external row mass uses a donor seeing any listed marker. Indeed this row was chosen independently of the list and each donor has $d_j(y)\le p^{-100L}$. Markov bounds the expected deleted center width by twice the list length times $p^{-100L}$. This is negligible along with the root-row pruning in CP39. All cell selection and the foreign-cell rank proof still apply. Use the foreign cell for $j$, the center itself for the external row trimmed to list-avoiding donors, and $Q_x$ trimmed to list hits. The internal marker misses $x$ and the external donor. The external marker meets $x$ or the internal donor at cost at most $4\ell$ as both are in $T\subset C_i$. Wrong root and list sign cost at most $2\varepsilon$ more in the external row. Its retained mass before these last tests is at least $\delta/2$.

In every case a polynomial mass survives with all bits checked. For clarity, for the new (external) arms at a fixed marker the literal private sum after filtering is bounded by the marker prior times its true clipped inventory, by the entry and marker caps together. Conditional products were taken only before cross tests. Dropping dependence of cell choices on the lists in an upper bound is justified by summing over all possible positions as in CP39 (39.3). Thus (39.3) and both comparisons to $\Pi$ and $R$ hold unchanged. The same joint root history is dominated after polynomial scaling.

## 2. Two quite different rank bills on the same failed support

In particular, on superpolynomial failure we can use **overlapping** cold supports
$$
 E_Q=C_Q,\qquad E_i=C_i\cap\{P_i<\delta\},\quad i=A,B.
$$
They cover all but $p^{-1/16}+p^{-c}+2/p$ of $V$. At every $x\in E_i$ the original marker bound of CP39 holds and the entire two-edge test is small. Put
$$
 Z_i=\{y\in L_j:d_i(y)\ge p^{-L/4}\}.
$$
Then, on this very same support,
$$
 n(x,Z_i)<2p^{-L/4} \qquad(x\in E_i).                         \tag{41.1}
$$
In fact write $N=n(x,Z_i)$. When $N>0$, divide the native mass on $N(x)\cap Z_i$ by $\max(1,N)$, obtaining total mass $\min(1,N)$. Against every marker this submeasure on its neighbors is bounded by the clipped sum defining $P_i$. Each of its donors hits at least $p^{-L/4}-2\ell$ of $\lambda_i$. Integrate in the two orders to prove (41.1). This gets a directed **native** cut to a whole arm stock from an ordinary marker threshold. It does not require the arms to be broad in advance.

Write $w_i=m(Z_i)$. For $w_i\ge p^{-L/8}$ and nonempty $E_i$,
$$
 \alpha_u(E_i)\ \le\ \frac{1-b(Z_i)}{1-2p^{-L/8}b(Z_i)},\qquad
 b(Z_i)=\max\{K w_i^s,(1-t)e^{-\xi}w_i^t\}.                 \tag{41.2}
$$
Indeed $Z_i$ is disjoint from $C_i$ by its hit lower bound and the trim loss. Draw the flat old packet on $Z_i$ of weighted inclusion exactly $b(Z_i)m_{Z_i}$ by [CP40 §1](astra-cp40-fractional-cold-cover-pressure.md). Its probability of meeting the open neighbors of any one member of a maximum stable set in $E_i$ is at most $2p^{-L/8}b(Z_i)$ by (41.1). Remove the hit members and use the original stable budget. This proves (41.2). Take the **better** rank upper bound from CP40 (40.1) and (41.2), never their product. CP40 §§2–3 apply on these new supports with $d(x)$ now the number of failed-support memberships **absent** among the three.

For donors of arbitrary own incidence we have a different consequence. For **every** actual positive submeasure $F(a,y)$ supported on $a$ in the trim and $y\in L_j$ with first marginal $\le\lambda_i$ and $F(a,y)\le\lambda_i(a)m_y/u_y$,
$$
 \int m(N(y)\cap E_i)\,dF_2(y)\ \le\ \delta m(E_i).             \tag{41.3}
$$
At each failed $x$ its entire incoming $F$-mass on $N(x)$ is bounded by $P_i(x)$ by clipping. Integrate. In particular even flows selected after seeing the failed supports satisfy (41.3). This does not turn the ordinary factor inside the integral into a native one.

## 3. Row pressure at the actual root

Let $r=m(H_Q)$. It is at least $p^{-o(1)}$ on the lower-bound scale. Indeed the cold root support has $\alpha_u(C_Q)\le e^{-c_Q}$ by CP40, and by restriction of the original saturated law $\alpha_u(C_Q)\ge m(C_Q)$. Thus $r\ge1-e^{-c_Q}-p^{-c}-2/p$ if $C_Q$ is nonempty, and otherwise $r=m(Y)$. At least one of $E_A,E_B$ therefore has mass at least $(r-p^{-1/16})/2\ge r/3$. For that side, if $w_i\ge p^{-L/8}$, using the true inherited floor on this set in (41.2) yields
$$
 e^{-\xi}(r/3)^t + (1-t)e^{-\xi} w_i^t\ \le\ 1+2p^{-L/8}.      \tag{41.4}
$$
Consequently if $t\log(1/r)=o(1)$ and both exclusive stocks have $t\log(1/w_i)=O(1)$ and $w_i\ge p^{-L/8}$, success follows. More generally one needs a strict reverse with margin for both sides. Formula (41.4) uses the **observed** root width and stock widths and no lower bound for $K/t$.

**Remaining implication.** The cold supports above are still possible under the displayed inequalities if the exclusive stocks are too small or their rank incomes too low. In particular a stock where both marker incidences are superpolynomially small may support a real first delivery, with only (41.3) controlling its next edges. Neither a free-marker replay nor an unconditioned native box forces the two original exterior paths there. To finish by this route one must rule out the cover on failure of the original planting, respecting that (41.1) has a threshold on the own incidence and (41.3) has no inverse price at the center.
