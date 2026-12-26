# Strict Overlap. Packing the entire smaller trace at the original prices

**Partial.** The following bound works on the original planted law, including in the low-income regime. It controls the cost of covering the smaller positive trace by large actual stable sets of common donors and keeping the old marked donor. The number of donors can grow with the reciprocal of their original price. The estimate does not force a private sign.

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md). Write $j=\mathbb E_R J$, $[t]=\min(1,t)$ for nonnegative $t$, and let $d\lambda=R(a,b)m_x$ on $h=(a,b,x)$, keeping only $x\in X_{ab}$. This reference has mass at most one. For each such row choose either of the tariffs
$$
 r_x(y)=m_y/u_y\quad\text{or}\quad r_x(y)=m_y/\max(u_x,u_y).
$$
Use the same tariff on both sides. Let $L_h$ be the smaller by total tariff of the two sets $N(x)\cap D\cap N(a)$ and $N(x)\cap D\cap N(b)$, with fixed tie breaking. Put $Q_h=N(x)\cap Q_{ab}$, $c_h=r_x(Q_h)$ and $d_h=r_x(L_h\setminus Q_h)$. Then
$$
 \int [c_h][d_h]^2\,d\lambda\le j . \tag{1}
$$
Indeed $d_h$ is exactly the lesser of the two private tariffs after subtracting the identical common part. Both tariffs are bounded by the individual native coefficients in (5).

Let $H(h,q)$ be any given nonnegative measure with $q\in Q_h$, and write $H_h(q)$ for its density with respect to $\lambda$ in the first three labels. Assume
$$
 \sum_q H_h(q)\le C,\qquad H_h(q)\le C r_x(q). \tag{2}
$$
Any other labels in the original history are retained by disintegration given $(h,q)$. For instance the original transport of [R124 CP01](https://github.com/redlydi/Erdos-Hajnal-Research/commit/a77350cab7842d1c7d4dd9436d2f15c699c56726) has these bounds with polynomial $C$, by its apex and edge ceilings, its root density bound and the product domination by $R$. We use (2) only. In particular neither the root distribution nor the observed marker sign is redrawn.

## Bound

Set $U=1/p+M$, $B=s^{-1/2}$ and use the intervals $(t/2,t]$ for $t=U2^{-i}$, $i\ge0$. For a label of price in this interval put
$$
 k_t=\left\lfloor \tfrac12 K t^{-1+(B+1)s}\right\rfloor,\quad
 l_t=\lceil k_t/2\rceil,\qquad
 e_p=\frac{2^{1-1/s}U^B}{1-2^{-B}} .
$$
Here $k_t\ge p^{1-o(1)}$ uniformly and $e_p=p^{-\omega(1)}$. These claims follow from $U=(1+o(1))/p$, $K=p^{-o(1)}$ and $(B+1)s\to0$. Every label has $u_y\le U$. In fact, for an original saturated stable draw $I$, replacing its conflicts with $y$ gives $u(I\cap N[y])\ge u_y$, and expectation gives $m(N[y])\le U$.

There is a thinning of the **given** $H$ losing at most
$$
 C\left(e_p+j^{1/3}\right) \tag{3}
$$
on which the actual $q$ is the first of $l_t$ distinct stable common donors of the same band in $N(x)$, where the band is that of $q$. Each position, on rows where it exists, has projection bounded by $C\,d\lambda(h)r_x(y)$. The whole panel has old stable weight at least
$$
 l_t t/2\ \ge\ K t^{(B+1)s}/16
$$
eventually. The use of $t$ in this lower bound matters for extremely small prices.

There is also a rowwise conclusion independent of $H$. A single packing on $L_h$, chosen using the smaller side alone once its identity is specified, covers all but $e_p$ of its tariff. After removing private members and discarding blocks too short to use, at most $e_p+d_h$ **common** tariff is uncovered. Thus the loss attributable to sign failure is counted once, even when panel lengths exceed every fixed power of $p$.

## Proof

Fix $h$ and one band. Give each member of $L_h$ its full resource $r_x(y)$. While the positive residual support contains a stable set of $k_t$ labels, record that set with weight equal to its smallest residual resource and subtract this weight at each member. This terminates in finitely many steps because some label is exhausted at each step. For the residual support $F$, every stable set has weight less than $k_t t$. The original lower bound $\alpha(F)\ge K m(F)^s$ gives residual resource at most
$$
 (2/t)m(F)\le (2/t)(k_t t/K)^{1/s}\le 2^{1-1/s}t^B .
$$
This uses only (3) of R35 and is also valid for an empty residue. Sum the geometric series to get $e_p$ with no factor depending on the least price.

In each recorded block erase private members. If fewer than $l_t$ common members remain, charge all their discarded incidences to the erased incidences in that same block. They are no more numerous and have identical block weight. The sum of these charges is at most $d_h$. There is no charge proportional to the block length times $d_h$.

For an original $q$, assign each usable block containing it its weight divided by $r_x(q)$ as a subprobability, leaving any missing probability rejected. The row rejection is at most $C(e_p+d_h)$ by the preceding incidence calculation. It is also bounded by $C[c_h]$ by (2). Therefore its integral is at most
$$
 C e_p + C \int\min(1,c_h,d_h)\,d\lambda
 \le C e_p+C\left(\int [c_h][d_h]^2\,d\lambda\right)^{1/3}.
$$
This proves (3). The procedure uses no conditional tariff bound after fixing $q$.

Retain $q$ first and fill the remaining positions uniformly without replacement from the other common members in its block. In a block with weight $w$ and $b$ common members, the allowed row mass arriving at each possible first member is at most $Cw$. For a fixed later position at a specified $y$, each of the $b-1$ other first members contributes at most $Cw/(b-1)$. Thus this block contributes at most $Cw$ at that position as well. Summing the incident weights proves the claimed projections. The panel weight follows from the band lower endpoint and the floor estimate for $k_t$.

## Scope of the price test

The packing proof improves the size and loss accounting for the ordered smaller trace in [R126 CP06](https://github.com/redlydi/Erdos-Hajnal-Research/commit/b39b1bd792c5d72686d81e699328b1e8588f2fb0) and the repeated common case of [R109 CP05](https://github.com/redlydi/Erdos-Hajnal-Research/commit/b3f90dee0f4d589ea6bf903418a8580b0f31067a). All members are simultaneously stable, with the original first member and the fixed two markers and apex. The incidence argument bounds each position separately. It supplies no product upper bound on the joint law of several new members. It also cannot force $d_h>0$ just by increasing $k_t$. In particular the packing is consistent with $L_h=Q_h$, and its weight lower bound alone is below the available stable budget.
