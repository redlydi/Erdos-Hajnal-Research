# CP24. A packet transfer on arbitrary actual cuts, with a priced exterior

**PARTIAL for EH.** This connects [CP23](astra-cp23-native-splitter-product.md) to the failed lifts in [CP16](astra-cp16-local-scale-lift-test.md). It works directly on R219. The contact debit can be split over any named stocks. There is no assumption on minimum atom size, cardinality, or agreement of the signs on the cut.

## 1. Packet test

Choose either sign. Denote the price of stable sets in that sign by $w$, their rank on $T$ by $R_T$, and open neighborhoods by $N$. Fix disjoint nonempty actual sets $A,B$ of masses $a,b$, with $c=a+b$. Move mass $b$ from $B$ to $A$ proportionally to $m_A$, obtaining $\rho$, which equals $m$ off their union. Take **any** random stable packet $I\subseteq B$ in this sign, $h=E w(I)/R_A$. For $z\notin B$ put
$$
 \ell_z=1_{\{z\in A\ \text{or}\ A\setminus N(z)\ne\varnothing\}}\,
 E\min\left(1,\frac{w(N(z)\cap I)}{w_z}\right),\qquad
 L(T)=\sum_{z\in T\setminus B}\rho_z\ell_z .
$$
A neighbor in this definition is an actual conflict in the selected sign. Let $L=L(V)$ and $p=1/d$. Then for $0<t<1$
$$
 \eta+c\log(1+t h)+L\log(1-t)\ \le\ s c\log(c/a)+2\xi p b^2 . \tag{24.1}
$$
If both old closed masses are at least $p^{-J}$ throughout $A\cup B$, replace the right side by
$$
 s_0 c\log(c/a)+(2\xi p+4\tau p^J)b^2 .                     \tag{24.2}
$$

To prove this, fix $I$ first. Delete $B$ from the trial. At interpolation parameter one, subtract $\min(w_z,w(N(z)\cap I))$ on the indicated labels, and add $w_z w(I)/R_A$ on $A$. Any stable test packet $P$ avoiding $A$ only loses. Otherwise all its members are eligible for the debit and its total increment before debits is at most $w(I)$. Among members of $P$ remove those for which the debit equals their whole weight. The remaining members incur debits summing to at least the weight of the union of their conflict sets in $I$. Appending the rest of $I$ to those remaining members is feasible in the original graph. This proves the budget at one. Average the feasible prices over the packet law and interpolate with the old prices. Keep the opposite price throughout. On $A$ the multiplicative change $1+t h-t\ell_z$ is at least $(1+t h)(1-t\ell_z)$. Concavity gives log gain at least $c\log(1+t h)+L\log(1-t)$.

Apply [CP14 (14.1)](astra-cp14-energy-curvature.md) with $f=\rho/m$. The KL term is $c\log(c/a)$. The positive and negative parts of $\rho-m$ have mass $b$ each. The quadratic remainder is at most $2\xi p b^2$ since the cross term is nonpositive. This proves (24.1). On $A\cup B$ each of the two row ratios changes by at most $b p^J$, and the weighted absolute change in $f$ sums to $2b$. As in CP23 this lower bounds each row divergence by $c\log(c/a)-2 b^2p^J$, proving (24.2). This argument uses a single trial for the averaged prices. It never credits different gains to different copies of the transferred mass.

An explicit consequence of (24.1) at $t=1/2$ is
$$
 (\log 2)L\ \ge\ \eta+\tfrac13 c\min(1,h)
                      -s c\log(c/a)-2\xi p b^2.             \tag{24.3}
$$
This holds for any chosen priority set $T$ with $L=L(T)+L(V\setminus T)$. If $A,B$ are anticomplete in this sign, $L(A)=0$. On a general cut, $L(A)/c$ is the actual $m_A$-mean of the capped conflict ratio. To use it as an internal lower bound one must subtract the full exterior term.

## 2. Consequence for every maximal witness at a failed lift

Take the global R219 application of CP16 on $U$ consisting of labels with both old rows at least $p^{-J}$ for a fixed $J>2$. Use its minimizer $S$, the sparse sign, $r=s_0(1+\sqrt{\xi})$, constants $k,b_*,a_*,D=a_* k+5$ (the starred constants are called $b,a$ in CP16), and $Z$ as there. In this application $Z\ge p\,m(U)^2$ by (16.1) and $Y(U)\le d/m(U)^2$, so $Z\to\infty$.

Take any of the failed cuts constructed in CP16 §3. Write $A$ for the missed stock $E$ and $B$ for its missed replacement bank. Then
$$
 a\ge b_* m(S)/(2k),\qquad Z^{-D}\le b/m(S)\le Z^{-a_*k}.
$$
Choose any maximum stable packet $I$ on $B$ in this sign. Since the opposite rank on $B$ is at most its value on $S$, we have
$$
 h=R_B/R_A\ \ge R_B/R_S\ \ge P(B)/P(S)\ \ge Z^{-Dr}.
$$
In (24.3) use $c\log(c/a)\le 2b$ eventually, $p\le 2Z$ and $Dr=o(1)$. Both error terms together are $o(a Z^{-Dr})$ uniformly in the chosen cut. As there are no internal conflicts, we obtain
$$
 \boxed{\quad
 \sum_{\substack{z\notin A\cup B\\ A\setminus N(z)\ne\varnothing}}
 m_z\min(1,w(N(z)\cap I)/w_z)
 \ \ge\ \tfrac14 a Z^{-Dr} .\quad}                          \tag{24.4}
$$
This is a universal necessary consequence in the deep regime too. Every maximum packet in that very bank has to make contact with a sizable exterior, and each paying vertex has a nonneighbor in $A$. In particular the unweighted-by-price union of such exterior labels has at least this old mass. A weighted average over chosen packets may use the same sum, with the expectation inside as in §1. Sums for multiple cuts may overlap and cannot be added as disjoint capacity.

The exterior may lie outside $S$, miss a required anchor sign, or meet only a different helper bank. Equation (24.4) does not compel a single paying label to hit all the replacement banks while missing all the anchors. This is the first unproved use of this estimate in the lift route. No rooted original $q$-flow is obtained by changing which optimizer owns the tested packet.

## 3. Independent derivation on the original R35 owner

The packet feasibility proof and gain are combinatorial. Use now *only* original R35 data, $p=1/y$, and $\pi_i=p m_i\theta_i$. The same trial has $p y_{V\setminus B}(\rho)\le c/a$ by the pointwise density bound, and
$1-p E_\rho\theta=\pi(B)-(b/a)\pi(A)$. Equation (2) of [R35](astra-round35-strict-overlap-full-optimization.md) therefore gives
$$
 \eta+c\log(1+t h)+L\log(1-t)
 \le (s c+\xi)\log(c/a)+\xi[\pi(B)-(b/a)\pi(A)].            \tag{24.5}
$$
In this formula there is **no** energy cancellation. For the global CP16 cut on R35 one has $Z=e p$ eventually. Moreover the minimizer there has $m(S)\ge Z^{-\xi/(r-s)}$, a bound which can be too small to pay the unscaled term $\xi\log(c/a)$.

For that reason use instead the following bound on the same radius. Each original row and atom increases in absolute mass by at most $b$, so $\log(p y_{V\setminus B}(\rho))\le\log(1+p b)$. Use the smaller of this and $\log(c/a)$ in the $\xi$ term of (24.5). As $\pi(B)\le p b$, the resulting cost is at most $2s b+2\xi p b$ when $b\le a$. This is $o(a Z^{-Dr})$ on the CP16 cut, now with $r=s(1+\sqrt{\xi})$. Thus (24.4) holds independently for the original ranks and prior too. The argument keeps the required active-row charge even when the stock containing the cut is extremely small. The two versions assert estimates on their respective physical graphs and do not identify their maxima or witnesses.
