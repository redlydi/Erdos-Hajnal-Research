# CP22. A one-price repair for unequal pairs and homogeneous cells

**PARTIAL for EH.** On the R219 owner this improves the exponent $\theta<1/2$ in [Dot-3 R220 (220.8)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b69c6aafd6f22e51209b76ec3dbf1b88b6c73fb6/proofs/dot3-round220-unequal-atom-energy-contraction-and-lift-integration.md) to a **variable exponent tending to one**. It uses only one repair sign per unchosen label. No upper bound on the atom ratio is needed. The same calculation gives a partition inequality with directional disagreements.

## 1. Single-pair comparison

For $a,b\ge0$ put $F(a,b)=(a+b)h(a/(a+b))$ with the continuous convention, where $h$ is binary entropy. Write $a=m_x\ge b=m_y>0$, $c=a+b$. Use the sign in which $x,y$ are a stable pair, calling its stable price $w$ and the other price $v'$. Thus $w=u$ on an original nonedge and $w=v$ on an original edge. Let
$$
 \delta_{y|x}=m\{z\notin\{x,y\}:xz\text{ is absent and }yz\text{ present in that sign}\}.
$$
Define $\delta_{x|y}$ in reverse, $\delta=\delta_{y|x}+\delta_{x|y}$. This is the original exterior discrepancy, independent of orientation.

Choose the representative $x$ with probability $a/c$, else $y$, and give the representative mass $c$. This is a true proper induced graph with all the exterior labels unchanged. If $x$ is chosen, **keep the entire opposite price vector restricted to this graph**. For the summing price give $x$ the new value $w_x+t w_y$ and multiply by $1-t$ on the set defining $\delta_{y|x}$. Elsewhere keep $w$, where $0<t<1$. Every stable set omitting $x$ is safe. For a stable set containing $x$ the new total is the convex combination of its old total and the old total after adding $y$ and removing exactly those discrepant labels. The latter is a true stable set since $xy$ is absent in this sign. Thus the comparison is feasible.

The gain in expected log summing price in this outcome is at least
$$
 F(a,b)+b\log t+\delta_{y|x}\log(1-t).
$$
Indeed use log-sum on the new price at $x$ with proportions $a/c,b/c$. The best lower bound takes $t=b/(b+\delta_{y|x})$, including the limit $t=1$ for zero discrepancy. This gives $F(a,b)-F(b,\delta_{y|x})$. Reverse the roles in the other outcome. The expected change in the *opposite* log price is exactly zero because $c E\log v'_{\rm rep}=a\log v'_x+b\log v'_y$. No simultaneous feasibility of the two outcomes is required.

The entropy decreases by $F(a,b)$. For clarity, R220's energy calculation uses the original positive orientation even if the summing price is $v$. The expected closed positive energy rises by $E_+=2ab$ on an original nonedge and by zero on an edge. For each of the two closed rows at an original label $z$ let $\Delta_z^\sigma$ be the mass of its missed partner in that sign, zero if none. The expected sum of the two row entropies $\sum_{\sigma,z}m_z\log(c_z^\sigma/m_z)$ increases by at most
$$
 R_\Delta-2F(a,b),\qquad
 R_\Delta=\sum_{z,\sigma}m_z\log(1+\Delta_z^\sigma/c_z^\sigma)\le F(a,b).
$$
In fact the mean row at each exterior label is unchanged, and the conditional row at a representative increases by exactly its missed partner mass. Jensen gives the logarithmic estimates. The actual smaller energy is at most the energy in the old positive orientation. Apply the full proper comparison to each outcome, Jensen to its energy logarithm, and average. We obtain
$$
 \frac a c F(b,\delta_{y|x})+\frac b c F(a,\delta_{x|y})
 \ge \eta+(1-s_0)F(a,b)-\xi\log(1+E_+/d)-\tau R_\Delta
 \ge \eta+\lambda F(a,b),                                    \tag{22.1}
$$
where $\lambda=1-s+\tau-2\xi M/d$. The last step uses $F(a,b)\ge2ab/(a+b)$ and $a+b\le2M$. By [CP15](astra-cp15-energy-atoms-and-shared-histories.md), $\lambda\to1$ and eventually $3/4\le\lambda<1$.

## 2. A uniform exponent

For every distinct pair, eventually
$$
 \boxed{\delta> e^{-6} a^\lambda b^{1-\lambda}.}               \tag{22.2}
$$
First $F(a,\delta)/a\le F(b,\delta)/b$ by homogeneity and monotonicity. Thus the left side in (22.1) is at most $2F(b,\delta)$. If $\delta\le b/16$ this is at most $2b F(1,1/16)<b/2$, whereas $\lambda F(a,b)\ge(3/2)b\log 2$. Therefore $\delta>b/16$. If $\delta\ge a$ there is nothing further to show. Otherwise
$$
 \lambda b\log(a/b)
 < b[1+\log(1+\delta/b)]+2b\log 2
 \le b[1+\log(17\delta/b)+2\log 2].
$$
Here $F(b,\delta)\le b[1+\log(1+\delta/b)]$ and $F(a,\delta)\le2a\log2$ when $\delta<a$. Exponentiation gives (22.2) since $1+\log17+2\log2<6$. In particular any fixed $\theta<1$ in the range $0\le\theta<1$ works eventually in place of $\lambda$, with the same constant. No estimate uniform at the endpoint $\theta=1$ has been deduced.

The directional form (22.1) retains information lost in (22.2). For example if the smaller label has no extra neighbor in the summing sign, then $\delta_{x|y}$ must satisfy
$$
 \log(1+\delta_{x|y}/a)>\lambda\log(a/b)-1
$$
by $F(a,t)\le a[1+\log(1+t/a)]$. This limits asymmetric trace nesting on the whole graph. It does not apply to a trace restricted only to the apex neighborhood.

## 3. Simultaneous version on homogeneous cells

Partition into actual cells $C_i$, each stable or complete in the original graph, at least one nonsingleton. Let $c_i=m(C_i)$, $H_*=\sum_i c_i H(m_{C_i})$. Draw independent representatives $r_i\sim m_{C_i}$. In each nonsingleton cell call the price adding over the cell its summing price. For $x\in C_i$ let $\delta_{x|r_i}$ denote the exterior mass outside this cell where $r_i$ is compatible with a summing-price packet but $x$ is incompatible. The same bound holds:
$$
 E\sum_i\sum_{x\in C_i\setminus\{r_i\}} F(m_x,2\delta_{x|r_i})
 \ge \eta+(1-s_0)H_*-\xi\log(1+E_+/d)-\tau R_\Delta.         \tag{22.3}
$$
Here $E_+$ sums $m_xm_y$ over ordered distinct within-cell original nonedges. Use $\Delta_x^\sigma=m(C_i\setminus N_\sigma[x])$ in $R_\Delta$. As before $R_\Delta\le H_*$ since at most one sign misses cell partners, and $E_+\le (\max c_i)H_*$ by $1-\sum p_i^2\le H(p)$.

To prove feasibility in one price, expand each representative to its full cell on the summing side and to itself alone on the other side. The quotient price is the sum over the expansion of original prices times retention probabilities to be specified. Among expanded labels from **different compatible representatives** consider pairs that conflict in reality. Fix an order on the two cells. If replacing the first actual label by its representative repairs the conflict, assign this error to the first label. Otherwise replacing the second label as well repairs it, and assign to the second label. A center is always a nonrepresentative on its summing side. Direct leaves of $x$ are in the set defining $\delta_{x|r_i}$. Indirect leaves are in cells $C_j$ whose representative belongs to that set. Conditional on $r_i$, their expected total mass is at most $\sum_{j\ne i}c_j\Pr(r_j\text{ in that set})=\delta_{x|r_i}$. Therefore the expected total distinct leaf mass assigned to $x$ is at most $2\delta_{x|r_i}$.

Cover each such star by a random independent set choosing its center with probability $m_x/(m_x+A_x)$ and all leaves otherwise, including unrelated labels in either case, where $A_x$ is its actual leaf mass. Independently intersect these choices within the price. A compatible quotient packet expands after retention to a genuine packet: all internal bits are correct, and every cross conflict is covered. Expected weight gives the required quotient feasibility. The log cost for that star is $F(m_x,A_x)$; independent intersection adds the log costs. A representative appearing in a nonsumming cell carries the entire quotient mass $c_j$ rather than its own atom mass in the opposite price. **For that price assign this representative leaf weight $c_j$** in the preceding construction and expectation. Summing cells still use individual old masses. To check the leaf estimate with these weights, direct leaves in summing cells contribute at most the old discrepancy there, and direct leaves in nonsumming cells contribute in expectation at most the old discrepancy there by representative sampling. For indirect leaves the total possible weight in any one contributing cell is still at most $c_j$. Thus the same conditional bound applies. Jensen on the leaf mass proves the stated upper repair cost. Log-sum on the summing side gives $H_*$ before costs; on the nonsumming side the unmodified representative terms average to the old log prices. The remaining entropy and energy calculations are exactly as for one pair, using independence between cells. This proves (22.3).

## Boundary

The inequalities are on the selected energy owner. They constrain indistinguishability on actual exterior labels, including arbitrary unequal ages and multiple homogeneous cells. There is still no proof that absence of a needed common apex or a completed cycle forces such a small exterior discrepancy.
