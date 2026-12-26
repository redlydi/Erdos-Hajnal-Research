# CP19. Adjustable width, exact arithmetic energy, and near-unit simultaneous tuple retention

**PARTIAL for general EH.** This addresses the large disclosure expense identified in [CP18](astra-cp18-multiple-clock-histories.md). It is another channel on the *same* R219 owner. It changes no score and no graph. In particular there is no assumption of uniform atom ages.

## 1. Edge rounding on an arbitrary prior

Fix a finite graph, one sign, closed adjacency matrix $K$ for that sign, and a positive probability $m$. Let $D\ge1$ be real. There is a finite random posterior $Y$ satisfying
$$
 E Y=m,\quad \sum_iY_i=1,\quad 0\le Y_i\le Dm_i,\qquad
 E Y^\top K Y=m^\top K m=d.                                  \tag{19.1}
$$
In each outcome the labels with $0<Y_i<Dm_i$ form a stable set in that sign. For any distinct indices $i_1,\ldots,i_r$,
$$
 E\prod_{j=1}^rY_{i_j}\le\prod_{j=1}^r m_{i_j},                 \tag{19.2}
$$
with equality when the labels are stable in that sign.

Start at $y=m$. While two fractional labels $i,j$ are adjacent, move along $y+t(e_i-e_j)$ to one of the two ends of the interval allowed by the boxes. Both directions have positive length. Take the unique probabilities giving $Et=0$ conditionally. At least one label ceases to be fractional and fixed labels are never changed, so the procedure terminates. The coordinate means are preserved. The quadratic coefficient of the energy on this line is $K_{ii}+K_{jj}-2K_{ij}=0$. This gives exact conditional conservation. A product of distinct coordinates is affine unless both moved entries are present, in which case the quadratic coefficient is minus the product of the other entries. This proves (19.2) by iteration. The selection rule for the next pair can be adaptive. The channel is literal: draw the outcome, then a label from its posterior. Its prior is $m$.

With $a=\max\{m(I):I\text{ stable in this sign}\}$ each outcome has
$$
 1/D\le m(\mathrm{supp}\,Y)\le 1/D+a .
$$
Indeed the capped coordinates have total old mass at most $1/D$. The remaining positive coordinates form an actual stable set. The diagonal is crucial for (19.1). Equivalently the total expected loss of mass on all ordered distinct positive pairs equals $E\sum_iY_i^2-\sum_i m_i^2\le(D-1)\sum_i m_i^2$; every individual loss is nonnegative.

## 2. Simultaneous preservation with no exceptional histories

Take $k$ independent rounds on the same initial prior. Reveal their list $Z$ and use the posterior $\rho_Z=k^{-1}\sum_{l=1}^kY^{(l)}$. There is no renormalization or favorable-event restriction. Then
$$
 E\rho_Z=m,\quad E D_+(\rho_Z)=d,\quad E\log(D_+(\rho_Z)/d)\le0,
 \quad D_{\rm KL}(\rho_Z\Vert m)\le\log D\quad\text{for every }Z, \tag{19.3}
$$
where $+$ denotes the chosen sign. Cross terms use independence, coincident terms use (19.1), and the entropy bound uses the pointwise box. Every support has old width between $1/D$ and $k(1/D+a)$. In particular the mutual information is at least $\log D-\log k-\log(1+Da)$ by the support bound.

For **all** injective tuples, simultaneously as inequalities on this one law,
$$
 \frac{(k)_r}{k^r}\prod_{j=1}^r m_{i_j}
 \le E\prod_{j=1}^r\rho_Z(i_j)\le\prod_{j=1}^r m_{i_j},
 \qquad 1\le r\le k.                                         \tag{19.4}
$$
Expand by slot assignments as in CP18. Distinct slots contribute exactly the lower bound. In every slot use (19.2) for the upper bound. In fact the lower coefficient can be replaced by the probability of a proper $k$-coloring under independent uniform colors of the actual induced positive graph on the tuple, since each monochromatic group then has equality in (19.2). Thus loss is at most the number of positive pairs divided by $k$. Any nonnegative weight on actual injective records, including a collection of required edge and nonedge indicators, may be integrated. This is a relative estimate even on events far rarer than every fixed power of $1/p$.

For a prescribed law $P$ on injective tuples one may use the measure
$$
 P_Z(i_1,\ldots,i_r)=P(i_1,\ldots,i_r)\prod_j[\rho_Z(i_j)/m_{i_j}],
$$
where the product denotes the product of the ratios. This measure need not have mass at most one for a fixed $Z$. Its average is bounded above by $P$ entrywise and below by the factor in (19.4) times $P$. Thus **every linear nonnegative projection ceiling survives in the average**, with no assumption that $P$ is a product. Normalizing separately in each history could invalidate that statement.

## 3. Application on R219, including extremely small stocks

Orient as on the original energy owner. For a stable set $I$, (219.3) and $v_i\le1$ imply
$$
 m(I)\le e^{2\xi+2\tau}p^\xi M^{1-s}\sum_{i\in I}u_i
 \le e^{2\xi+2\tau}p^\xi M^{1-s}.
$$
By [CP15 (15.1)](astra-cp15-energy-atoms-and-shared-histories.md) this is at most $p^{-(1-o(1))/s_0}$. Take $D=p^{B\xi/s_0}$ for **any fixed** $B>0$, and $k\le p^{O(1)}$. Then $Da=o(1)$ and every support has width at most $(1+o(1))k/D$. The averaging budget (219.10) gives
$$
 E G_Z+\eta\Pr(\mathrm{proper})\le B\xi\log p+\tau(C_++C_-).
$$
Here $G_Z$ is the optimum actual two-price gain on the support against the original prices. The full joint law satisfies (15.6) for fixed many replicas of $\rho_Z$ with $C=rB$, since the prior is exactly $m$. Consequently on the same event of histories one can produce all the certified internal copies of CP15 §3. Moreover, for any fixed $h$ and $k\ge h$, (19.4) controls all specified external and internal signs through order $h$ in the unconditioned average. Larger $k$ makes the loss arbitrarily small. For a fixed $B$ one may, for example, use $k=\lceil p\rceil+h$, since $\xi/s_0\to\infty$.

The proof works at a previously conditioned history on its own actual support. At several successive disclosures using factors $D_l,k_l$, the pointwise density costs multiply, the log-energy upper bounds telescope in the same sign, and the tuple retention factors multiply by conditioning. With a fixed tuple order, a summable sequence of $1/k_l$ can keep the retention bounded below. This accounts only for disclosures made by these channels. Conditioning on a further rare sign event requires its own calculation.

## 4. Boundary

The energy, the information upper bound and the support estimate are properties of a single experiment. The tuple comparison is in expectation. It preserves any pre-existing support of injective configurations and cannot create an absent one. In particular it cannot convert separate positive pair counts into positive joint mass. Another step must force the needed relation using the gains or incidences inside these shared supports. No R35 numerical price is identified with an R219 price.
