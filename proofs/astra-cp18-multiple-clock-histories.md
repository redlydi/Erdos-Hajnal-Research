# CP18. A shared, energy-neutral history with simultaneous physical tuple bounds

**PARTIAL for EH.** One R219 clock packet has no positive edges. The following replacement uses one law supported on unions of at most $k$ stable packets. At the same time it preserves the prior exactly, has no upward mean log-energy cost and retains a bounded fraction of *every* fixed-order injective product event. This works for every finite graph and every positive prior, before any optimization. It uses no estimate on the smallest atom.

## 1. Packet moments

Let $K$ be positive adjacency including equality, $c_i=(Km)_i$ and $d=m^\top K m$. For independent exponential clocks of rates $m_i$ let $S$ be the set of strict minima in their own closed rows. Put $W_i=c_i1_{i\in S}$ and $C=\sum W_i$. Then $S$ is a nonempty stable set, $EW=m$, $EC=1$, and $E W^\top K W=d$ by diagonality on $S$.

For any $j$ distinct labels $i_1,\ldots,i_j$,
$$
 E\prod_{a=1}^j W_{i_a}\le j!\prod_{a=1}^j m_{i_a}.          \tag{18.1}
$$
A positive edge among them makes the left side zero. Otherwise integrate their clock times in a particular decreasing order $t_1>\cdots>t_j>0$, relabelling for this order. A competing label must ring later than the largest time of a tested neighbor. With $t_{j+1}=0$ the joint exponential factor, including the densities of the tested labels, is
$$
 \exp\left(-\sum_{a=1}^j (t_a-t_{a+1})m\Big(\bigcup_{b\le a} N[i_b]\Big)\right).
$$
Indeed at each height the union of the active closed rows is exactly the set of clocks required to survive to that height. Integration over the positive gaps gives the product of the rates $m_{i_a}$ divided by the product of the union masses. Each union mass is at least $c_{i_a}$. Multiply by the $c_{i_a}$ and sum over orders.

For two distinct nonadjacent labels the ratio to $m_i m_j$ is exactly $(c_i+c_j)/m(N[i]\cup N[j])\in[1,2]$. It follows that
$$
 E(C\mid i\in S)\ge c_i+\sum_{j\notin N[i]}m_j=1,\qquad
 E(C^2\mid i\in S)\le13 .                                   \tag{18.2}
$$
In the second estimate, ordered distinct pairs avoiding $i$ contribute at most 6 by (18.1), repeated labels avoiding $i$ at most $2\sum m_j c_j\le2$, and the terms involving $i$ at most $4c_i+c_i^2\le5$. Unconditionally $EC^2\le d+2\le3$.

## 2. One physical law and its exact information

Take $k\ge1$ independent such packets and set
$$
 Y=k^{-1}\sum_{a=1}^k W^{(a)},\quad Z=\sum_iY_i>0,\quad \rho=Y/Z.
$$
Use the law of the whole packet list with density $Z$ relative to the original experiment. Denote expectation under this single law by $E_*$. Then $E_*\rho=m$. Furthermore, for $D(\rho)=\rho^\top K\rho$ and $\Lambda=E Z\log Z\ge0$,
$$
 E_*\log D(\rho)\le\log d-\Lambda.                          \tag{18.3}
$$
Indeed $E Y^\top K Y=d$ by the diagonal packet calculation for coincident slots and independence for different slots. Jensen on $\log(ZD(\rho))$ gives (18.3). The union is $k$-colorable by assigning each label its first successful slot. Edges between slots are the original edges.

For an actual output $X$ sampled from $\rho$ given the list $\mathcal S$,
$$
 I(X;\mathcal S)=
 \sum_i m_i\, E\log\frac{c_i(1+\mathrm{Bin}(k-1,m_i/c_i))}{k m_i}
 -\Lambda .                                                 \tag{18.4}
$$
Expand $E\sum Y_i\log(Y_i/m_i)-\Lambda$ and distinguish one successful slot for label $i$. The other slots are independent *for this label*. There is no assumption of independence within a packet. In particular $0\le\Lambda\le\log E Z^2\le\log(1+2/k)$. In the R219 owner insert (18.3) into the first bound of (219.10) to obtain
$$
 E_*G+\eta\Pr_*(\mathrm{proper})\le
 s_0 I(X;\mathcal S)-(\xi+\tau)\Lambda+\tau(C_++C_-).
$$
This budget is for the full law. It is not asserted unchanged after conditioning on a favorable event.

## 3. Simultaneous preservation of all injective tuple events

Let $\mathcal B=\{1/2\le Z\le64\}$. For any $1\le r\le k$ and **every** fixed ordered list of distinct labels $i_1,\ldots,i_r$,
$$
 \frac{(k)_r}{104 k^r 64^{r-1}}\prod_j m_{i_j}
 \le E_*\left[1_{\mathcal B}\prod_j\rho_{i_j}\right]
 \le 2^{r-1}r!\prod_j m_{i_j}.                               \tag{18.5}
$$
Here $(k)_r$ counts ordered choices of distinct slots. The middle term is $E[1_{\mathcal B} Z^{1-r}\prod Y_{i_j}]$. Expand the product by assignments to slots. For the upper estimate use (18.1) in each slot, whose factorials multiply to at most $r!$. For the lower estimate keep only assignments with different slots. Each has expectation $\prod m_{i_j}$ before the factor $k^{-r}$ and the restriction. Tilting that term by its product of $W$ entries is exactly conditioning the indicated slots to contain their one designated label. By (18.2) the conditional mean of $Z$ is at least one and its conditional second moment at most 13, using convexity of the square. Under this conditioning $\Pr(Z\ge1/2)\ge1/52$ by Cauchy–Schwarz, and $\Pr(Z>64)\le13/4096$. The difference exceeds $1/104$. This proves (18.5). In particular $\Pr_*(\mathcal B)\ge1/104$ from $r=1$.

The bounds apply by summation to arbitrary nonnegative prices on **the same** injective tuples, including indicators of all simultaneous positive and negative signs, external literal restrictions and weights for prescribed roles. The same event $\mathcal B$ works throughout. They apply conditionally inside an arbitrary earlier genuine history by restarting on its actual prior and recomputing its own closed rows. In this application (18.3) telescopes for the fixed positive sign. For a law on tuples other than the independent product, its density relative to the product must still be included as a weight. An upper face bound on injective tuples does not assert an upper bound on the collision diagonal.

## 4. Why this is not yet a lift construction

The lower estimate preserves a positive event; it does not turn a zero event into a positive event. For example, when a target is missing, every realized union still omits it. The price of revealing even a fixed number of slots is substantial. By (18.4),
$$
 I(X;\mathcal S)\ge H(m)-\log p-C_+-\log k-\log(1+2/k)
$$
on the energy owner. Here $C_+=E_m\log(d/c_i)$ from R219. By [CP15](astra-cp15-energy-atoms-and-shared-histories.md), for $k\le p^{O(1)}$ this is at least $(1-o(1))\log p/s_0$. Thus the small-information hypothesis (15.6) is not automatic, even though (18.3) and the all-sign product comparison (18.5) hold jointly. The next issue is whether one can retain the necessary signs while paying only for a less informative disclosure of the packet list.
