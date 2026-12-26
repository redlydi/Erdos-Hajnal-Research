# The original LOG comparison on the private-sign cut

**Partial.** We give a test over all priors up to a stated density bound of the actual cut in [the three-price bound](astra5-private-signs-and-the-three-original-prices.md). It retains the opposite price optimum, the radius, the active rows and a freely chosen weight on each endpoint. We also obtain a consequence for the **unrestricted original law** of the two markers in a range where the initial lower bound $Kp^{-Ls}$ can be much smaller than $t$.

## 1. Cost on a real edge of the cut

Take the sets $X,Z$ of §1 of the three-price bound with parameter $k\ge4$. For each positive edge $xz$ define $c(x,z)=1$ in the first case there. In the second case set
$$
 c(x,z)=\sum_a K_z(a)\left(
 {\bf1}_{a\notin E_x}\frac{\max(u_a,u_z)\max(u_x,u_z)}{u_z}
 +\tfrac12{\bf1}_{a\in E_x}\max(u_a,u_x,u_z)\right).
$$
Here $K_z$ and $E_x$ are already fixed by the cut. For any positive edge measure $G$ satisfying $G_X\le C m|_X$ and $G(x,z)\le C m_xm_z/\max(u_x,u_z)$,
$$
 \int c\,dG\le C p^{-4k} m(X)/\ell .                                    \tag{7}
$$
In the second case this is exactly (5) of that note. In the first case use $n(x,Z)\le p^{-4k}$ and $\ell\le1$.

## 2. A simultaneous inequality with the full proper-support costs

Let $0\le h_i\le1$ on $X\cup Z$, with
$$
 h_x+h_z\le 1+p^k c(x,z)\qquad(x\in X,\ z\in Z,\ xz+).                  \tag{8}
$$
There is no constraint from a missing edge. For $S=X,Z$ write
$$
 \mathcal P_S(h)=
 \sup_{\rho\le p^\kappa m,\ \operatorname{supp}\rho\subseteq S}
 \exp\left(\mathbb E_\rho\log h_i+G_v(T,\rho)-B_T(\rho)\right),
 \qquad T=\operatorname{supp}\rho,\quad \kappa=k/2,
$$
over probabilities, with a zero value for a candidate charging a zero of $h$. Here $G_v$ is the maximum of $\mathbb E_\rho\log(v'_i/v_i)$ over the genuine clique constraints on $T$, and
$$
 B_T(\rho)=sD(\rho\Vert m)+\xi\log(p y_T(\rho))
              +\xi(1-p\mathbb E_\rho\theta)-\eta
$$
is exactly [R35 (2)](astra-round35-strict-overlap-full-optimization.md). The coefficient $\theta$ is the original active-row mixture throughout. The following holds for **every** $h$ satisfying (8), using the very same $X,Z$:
$$
 \mathcal P_X(h)+\mathcal P_Z(h)
 \ \le\
 \exp(1/(e p^\kappa))\left(1+p^{-k}m(X)/\ell\right).                   \tag{9}
$$
In particular this test need not use the inherited flat rank on either side. Its two suprema are independent. If the right side is exceeded, at least one of the tested proper supports admits a strictly profitable change under the original LOG functional.

**Derivation.** On each $T$ maximize the stable log price at its candidate prior, obtaining $u'$. There is an actual law of stable sets with inclusion probabilities $\rho_i/u'_i$ by the tight-constraint gradient calculation in R35 §1. Its weighted inclusion in **old** units is $r_i=\rho_i u_i/u'_i$ with $\sum r_i\le1$. The stable gain is exactly $D(\rho\Vert r)$, with the subprobability convention. Hence
$$
 D(\rho\Vert r)+G_v(T,\rho)\le B_T(\rho).
$$
Thin each included label separately so its old weighted inclusion is $r'_i=\min(r_i,p^\kappa\rho_i)$. The extra divergence satisfies
$$
 \sum_i\rho_i\log(r_i/r'_i)
 =\sum_i\rho_i\log^+(r_i/(p^\kappa\rho_i))
 \le (e p^\kappa)^{-1}
$$
by $\log^+ y\le y/e$. Jensen now gives
$$
 \sum_i h_i r'_i\ \ge\
 \exp\left(\mathbb E_\rho\log h_i+G_v(T,\rho)-B_T(\rho)
                   -1/(e p^\kappa)\right).                              \tag{10}
$$
The resulting stable set is physical and $r'_i\le p^{2\kappa}m_i$. No reoptimized price is used on an edge.

Independently draw these two stable sets. Between their labels take a maximum fractional bipartite matching $f$ of the actual positive edges with capacities $u_i$ at vertices. If their total old weight is $W$, then $W-|f|\le1$. Indeed the network with endpoint capacities $u$ and infinite internal capacities has a minimum cut giving a vertex cover of weight $|f|$ whose complement is stable. Charge unpaired weights with $h_i\le1$ and paired weights with (8). The total $h$-weighted old weight is bounded by
$$
 W-2|f|+\sum_{xz} f(x,z)(1+p^k c(x,z))
 \le 1+p^k\sum_{xz} f(x,z)c(x,z).
$$
For $G=\mathbb E f$ the row bound is $p^{2\kappa}m_x$ and the entry bound is $p^{4\kappa}m_xm_z/\max(u_x,u_z)$ by independence and the smaller endpoint capacity. Use (7) with $C=p^{4\kappa}=p^{2k}$. Combine with (10) on each side and then take the suprema. This proves (9).

In (8), both endpoint weights can equal one on any edge with $c(x,z)\ge p^{-k}$. Thus one can keep all of $X$ and the part of $Z$ where the incident costs are large, or use fractional weights simultaneously. If on one endpoint $u_i\ge2p^{-k}$ then every incident edge has this property, since $c(x,z)\ge\max(u_x,u_z)/2$. The same holds for $z$ with $\sum_a K_z(a)u_a\ge2p^{-k}$ in the second case. For any $S$ of subpower mass the choice $\rho=m_S$ is allowed and yields, on $h|_S=1$,
$$
 \mathcal P_S(h)\ge
 \frac{\exp(\eta+\xi(p\mathbb E_{m_S}\theta-1))\, m(S)^s}
      {\omega_v(S)(p y_S(m_S))^\xi}
 \ \ge\ e^{-\xi}m(S)^t .
$$
The first bound uses $v/\omega_v(S)$ as a feasible trial. Neither the radius nor the clique gain needs to be dropped when using (9).

## 3. A consequence at the original marker marginal

Suppose $\limsup t\xi\log p<\log 2$ on the failure sequence. Then, for **every fixed** $d>0$,
$$
 R\{u_a\ge p^{-d},\ u_b\ge p^{-d}\}=p^{-\omega(1)}.                     \tag{11}
$$
This statement does not require either bank individually to have small prices everywhere.

If (11) fails, pass to a subsequence on which the displayed event costs at most a fixed power. Its intersection with the actual planted triples has exactly the same probability. Restrict the two marker domains to the indicated price levels. By the planting formula the actual triple law has density at most $p^{\beta+2h+2D_*}$ against $m^3$ (here $h$ in the exponent is R35's original hit exponent). Hence these restricted domains still have polynomial joint supply of $aq+,bq+$ together with $D'$. The same one-column rectangle extraction [CP39 §1](astra-cp39-directed-three-bank-deliveries.md) applies inside these domains, at the chosen precision. Domination by the original $R$ continues to hold as in §1 of the preceding note. In particular neither marker has been replaced by a newly planted law.

Choose $k>d+2$. In the second case, all actual $a$ used by $K_z$ on the failed side have $u_a\ge p^{-d}$, so $c(x,z)\ge p^{-d}/2$ everywhere. In the first case $c(x,z)=1$. Thus $h_i=1$ on both stocks is allowed. Their mass lower bounds give for each
$$
 -\log(e^{-\xi}m(S)^t)\le
 \xi+t(\xi+Ls)\log p+O(t\log N+t)=t\xi\log p+o(1).
$$
Here $s/\xi\to0$, $L,k$ are fixed and $t\log N\to0$ under the assumed limsup. The sum of the two lower bounds for (9) exceeds one by a fixed constant whereas its right side tends to one. This proves (11).

There is a quantitative version for high prices on either selected stock. Fix $\zeta>0$ with $t\xi\log p<\log 2-3\zeta$ eventually. If $S$ denotes one stock, the fraction
$$
 f=\frac{m\{i\in S:u_i\ge2p^{-k}\}}{m(S)}
$$
is less than $\max(p^{-k/4},e^{-\zeta/t})$ eventually. Otherwise pass to a subsequence where $f$ exceeds or equals this maximum. Its conditional prior is allowed since $m(S)\ge p^{-o(1)}$. Set the weight equal to one on the indicated portion and the whole opposite stock, zero elsewhere. This satisfies (8). The same lower bounds on the two terms in (9) now cost at most an additional $t\log(1/f)\le\zeta$ on one side, still a contradiction. This argument also applies on the transported stock to the level $\sum_a K_z(a)u_a\ge2p^{-k}$.

## 4. The outstanding comparison

The test (9) is unconditional on the cuts obtained under numerical failure. The deduction (11) uses the displayed parameter restriction. Neither the R35 atom upper bound nor (1) of R35 gives a polynomial lower bound for the marker prices. For example the factor $m_a^s$ in the singleton lower bound can itself be smaller than every inverse power. Also $t\xi\log p$ need not stay bounded. When transported markers and both endpoints have very small prices, the allowed $h$ in (8) may have to give up nearly a whole unit across an edge. A contradiction to (9) in those cases has not been established. This is not a proof of unconditional Strict Overlap.
