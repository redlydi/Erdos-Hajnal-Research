# CP17. A common order cut for the original root and a rank loss on every surviving substock

**PARTIAL for Strict Overlap.** This uses only [R35](astra-round35-strict-overlap-full-optimization.md), the actual boxes of [Dot-1 R106 CP03](https://github.com/redlydi/Erdos-Hajnal-Research/blob/08890e18a9039176964d02d492171f9560f5a217/proofs/dot1-round106-checkpoint03-joint-root-bias-lp-and-prime-score-fixture.md) and the bounded order charge of [Dot-3 R203 CP04](https://github.com/redlydi/Erdos-Hajnal-Research/blob/46b440753033f5b9d6e78814dddeeb34e3216d7b/proofs/dot3-round203-checkpoint04-smoothed-common-apex-rank-bias.md). There is no energy-owner transfer. The letter $s$ below is the original entropy coefficient. Use $A,B$ for the two clipped private inventories.

## 1. One threshold, both signs, with the original q ceiling

Fix $0<g\le1$, $L\ge1$, bias budget $b\ge0$, and $\Delta=b/g$. All histories $h=(q,x)$ belong to the same actual root network, capacities $\mu_U(q),m_x,Cm_qm_x/u_q$, $C>0$. Use exactly its guard $G$, marker product $\alpha\beta$ and order $D_h(a,b')\in[-1,1]$ (the second marker is $b'$). Put
$$
 A_h(t)=E_{\alpha\beta}1_G A\,1_{D_h\le t},\qquad
 B_h(t)=E_{\alpha\beta}1_G B\,1_{D_h\ge t},\qquad
 F(W)=\max_{\Gamma\in\mathcal P}\sum_h \Gamma(h) W_h.
$$

If for some real $t$ both $F(A(t)),F(B(t-\Delta))\ge 2g/L$, then **every** inequality (106.5) holds. Indeed average the two optimizing root flows. Each restricted box then has capacity at least $g$ after multiplying by $L$. Trim to exactly $g$ within each box. The order difference is at most $gt-g(t-\Delta)=b$. The same convex combination satisfies all original row, column and arc limits. This proves (106.4) directly. Neither order nor histories are recomputed after mixing.

Conversely, if (106.5) fails, there is a threshold $t$ with
$$
 F(E_{\alpha\beta}1_G A\,1_{D_h<t})<2g/L,\qquad
 F(B(t-\Delta))<2g/L.                                    \tag{17.1}
$$
Take the first jump position where $F(A(t))$ reaches the threshold. If it never does, take $t>1+\Delta$. Finiteness ensures the strict inequality on the left limit. Thus failure forces simultaneous inexpensive cuts for the two **oppositely truncated** inventories on the very same root graph. The interval $[t-\Delta,t)$ is included in both tests. Ties at $t$ are paid by the second. In particular with $H_h=E_{\alpha\beta}1_G\min(A,B)$,
$$
 F(H)<4g/L.                                                   \tag{17.2}
$$
The latter alone also follows by using identical arm laws if $F(H)\ge g/L$, so one can sharpen (17.2) to $F(H)<g/L$. The content of (17.1) is the common bounded order and the two different tests.

## 2. Simultaneous physical deletion

Fix $0<z\le1$, write $e=4g/(Lz)$, and call an eligible root arc selected if either reward in (17.1) is at least $z$. Every root flow supported on selected arcs has mass less than $e$, by summing (17.1) on that flow. By one capacitated bipartite min-cut there exist deleted roots $Q_0$, deleted endpoints $X_0$ with
$$
 \mu_U(Q_0)+m(X_0)+
 C\sum_{\substack{qx\ \mathrm{selected}\\q\notin Q_0,\ x\notin X_0}}
                 m_q m_x/u_q < e .                            \tag{17.3}
$$
Each original price is used once. This works even if the inventories or smoothing depend on $q$.

Suppose $U'$ is any nonempty stock of undeleted roots with mass $w$, and $T$ any disjoint stock of candidate endpoints such that **every** actual positive pair from $U'$ to $T$ is an eligible selected arc. For any $0<\rho<1$ remove $X_0$ from $T$, and remove labels with
$\sum_{q\in U'\cap N(x)} m_q/u_q>\rho w$.
The surviving $T'$ satisfies
$$
 m(T\setminus T')\le e+e/(C\rho w),\qquad
 \alpha_u(T')\le \frac{1-a}{1-\rho a},\qquad
 a=(1-s)e^{-\xi}p^{-\xi}w^s.                               \tag{17.4}
$$
Indeed the loss follows by Markov. On $U'$ there is a real random stable packet with old weighted inclusion $a m_q/w$. To verify this, for any nonnegative $f$ let $R$ be the maximum stable weight with prices $fu$ in that stock. R35 (3) gives $R\ge t e^{-\xi}p^{-\xi}w^s\mu_{U'}(f\ge t)^s$ for every $t>0$. Integrate the resulting tail with the trivial bound one. This gives $R\ge aE_{\mu_{U'}}f$, hence the incidence by convex separation and thinning. For an actual maximum stable set in $T'$ remove each vertex having any neighbor in the random packet. Its removal probability is at most $a\rho$. Expected old weight of the compatible union is at least $a+(1-a\rho)\alpha_u(T')$ and at most one. This proves (17.4), with no denominator involving the ages of endpoint vertices. One may replace $a$ by the optimal flat-packet coefficient if it is larger.

For nonempty $T'$ put $\ell=\log[(1-\rho a)/(1-a)]$. On **every** nonempty $S\subseteq T'$ and every probability $\nu$ of full support on $S$, the exact R35 score comparison imposes
$$
 \ell + g_v(\nu)+\eta
 \le s D_{\rm KL}(\nu\Vert m)+\xi\log(p y_S(\nu))
    +\xi(1-p E_\nu\theta).                                   \tag{17.5}
$$
Here $g_v$ is the actual optimized opposite-price log gain on $S$. Use the old stable weights multiplied by $e^\ell$ and the optimum clique trial in R35 (2). All these supports are proper since $U'$ is nonempty and disjoint. In particular with $f=1-m(T')$ one needs
$$
 (1-f)(\ell+g_v(m_{T'})+\eta)\le s f+\xi\pi(V\setminus T').
$$
This uses the original active probability $\pi_i=p m_i\theta_i$ and $p y_{T'}(m_{T'})\le 1/(1-f)$. A strict reverse on **any** retained substock in (17.5) contradicts failure of (106.5).

## 3. Application with explicit marker guard costs

When the clipped inventories and order depend only on $x,a,b'$ and the extra $q$ guard is just the original pair of required adjacencies to the markers, write the two truncated rewards without that extra guard as $A_x^-,B_x^+$. Retain all other literal guards in their definitions. If a distinctness constraint also depends on $q$, include it in the guard error below. Let $\varepsilon$ be the $\mu_U\alpha\beta$ probability of such extra guard failure. Delete from $U$ roots with conditional failure probability greater than $z$, plus $Q_0$. Then $w\ge m(U)(1-e-\varepsilon/z)$. Take $T$ outside $U$ in the permitted endpoint domain where $\max(A_x^-,B_x^+)\ge2z$. Provided all true positive pairs there are eligible, these stocks satisfy §2 since each reward loses at most $z$ on a retained root. This gives an explicit common original comparison on the union of the two receiver stocks. In the case of more general eligibility (17.3) remains valid, while the rectangle condition in (17.4) must be checked.

The unproved step is to force enough such endpoints, or opposite-price gain there, to violate (17.5) uniformly in the separating threshold. One-arm success on potentially disjoint endpoint sets of small original mass cannot certify this. The test allows the two arms to come from different original root flows **before** the common averaging, with the order constraint already enforced. It makes no claim that independently chosen high-mass flows have compatible posteriors.
