# Strict Overlap II. A numerical test on the whole vertex set and one joint rank comparison

**PARTIAL.** This is a result for the numerical integral [R35 (5)](astra-round35-strict-overlap-full-optimization.md) with its original planting. It uses [I](astra3-balanced-receiving-laws.md) and the sampled lists of [Astra-2 CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md). The visible stocks below may be anywhere in $D\setminus U$. Neither is required to lie in the completed root set. There is also a test requiring an ordinary lower price bound only on a portion of the root receiving set. A joint old-rank bound on failure uses a single maximum witness against a union of sources.

## Test at finite width

Fix $k\ge20$ and use a CP39 rectangle $A_0,B_0,U$ at precision $\varepsilon=p^{-1000k}$ in both directions for every prescribed bit, including the marker sign if requested. Use the same priors and original deliveries as in I, with $\ell=p^{-10}$, $Y=D\setminus U$ and $H_Q,H_A,H_B\subseteq Y$. Define
$$
 d_i(y)=\tau_i(N(y)),\quad
 L_i=\{y\in Y:d_i(y)\ge p^{-10k}\},\qquad
 R=\{x\in H_Q:u_x\ge p^{-k}\}.
$$
For $p^{-1/8}\le w\le1$ put $v=w/(1+\log p)^3$. Suppose
$$
                     2(1-t)e^{-\xi}(v/10)^t \ge 1+p^{-1}.       \tag{4}
$$
Then either of the following width tests gives the numerical conclusion:
$$
 \min\{m(H_Q),m(L_A),m(L_B)\}\ge w,\qquad
 \min\{m(R),m(H_A),m(H_B)\}\ge w.                               \tag{5}
$$
All assertions are eventual for fixed input exponents. In particular with $c_0=m_A(A_0)m_B(B_0)m_{D'}(U)$ in the notation of Astra-2, the conclusion is
$$
       \mathbb E_R[{\bf1}_{\rm sign}J]\ge c_0 m(U)\,p^{-31k}.       \tag{6}
$$
In the expectation only, the subscript denotes the original pair law of R35. Condition (4) tests actual widths, with no global assumption on $t\xi\log p$.

**Selection.** Use the three sets in the successful width test, with the first as the center stock. Make them disjoint by three-coloring, retaining at least a quarter of each width. This is possible by the variance estimate in I. Remove labels with either incidence above $p^{-1/2}$ at total cost at most $2p^{-1/2}$ by the sparse row bound on each marker. In each stock keep a largest pair of incidence bands, using one bottom band below $p^{-10k}$ and dyadic bands above. Each retained mass is at least $c_k w/(1+\log p)^2$ for some fixed $c_k>0$.

List coordinate $i$ if it has a nonbottom band in any of the three retained stocks. For each listed coordinate take the largest lower endpoint $r_i$ over them and the stock attaining it. Sample $N_i=\lceil 1/r_i\rceil$ independent $\tau_i$ markers. The two lists are independent. In the center stock keep labels missing every list. For side $i$ listed, use the attaining stock and keep labels hitting exactly one position of that list and none of any foreign list. For an unlisted side use its own donor stock retaining labels missing every list. Write $T,W_i$ for the resulting sets. They are disjoint even if two selections use the same stock, by the different required hit patterns. Both coordinates are listed in the first test of (5). In the second test, the unlisted $W_i$ still belongs to $H_i$.

With probability $1-o(1)$ all three masses exceed $v$ and every cross-list sign, if prescribed, is correct. Indeed the per-label retention probability on the appropriate stock is bounded below by an absolute positive constant, using $N_i r_i\ge1$ and all incidences at most $2r_i$. For two independent labels $y,z$ in a retained pre-list stock $S$, the covariance of the retention indicators is bounded in absolute value by
$$
 2\sum_{i\ {\rm listed}}N_i [\tau_i(N(y)\cap N(z))+d_i(y)d_i(z)].
$$
This follows by replacing the joint hit distribution by its independent version one list entry at a time. The mean intersection term is at most $2r_i/(pm(S))$ by the sparse cap on each sampled marker. Hence the variance divided by $m(S)^2$ is $o(1)$. The sign loss is at most $N_A N_B\varepsilon$ when both are listed. For later upper bounds set $N_i=1$ on unlisted sides.

**Payment at a fixed center.** On each such list outcome, apply the pointwise assertion of I at $z=1/10,h=p^{-1}$ to $T,W_i$. Inequality (4) dominates the cut test at every required subset. For at least $4/5$ of $T$ in conditional mass, both sides satisfy
$$
 \sum_{y\in W_i\cap N(x)}\frac{m_y}{\max(u_x,u_y)}
                        \ge m(W_i)/(2p).                       \tag{7}
$$
A listed arm may take the row $m_y/u_y$ there scaled down to mass $b=p^{-3k}$ and use the unique hit position as its marker. For an unlisted side, $x\in R$, so (7) gives
$$
 m(W_i\cap N(x))\ge p^{-k}v/(2p).
$$
Use the row $m_yP^i_y(a)$ on the neighbors in $W_i$ and scale down to $b$. This is possible since $\ell p^{-k}v/(2p)>b$. Its marker marginal at this **fixed $x$** is at most $\tau_i(a)$ by the integrated cap, and its entries are at most $\tau_i(a)m_y/u_y$. This is why a price condition on the center alone works in this test.

Use the product of those two rows and $Q_x(q)$ at the same $x$, against $m_x$. All listed zeros hold literally. Each unlisted marker hits the center or the foreign donor at normalized cost at most $p^{-10k}/b$ per bit by the bottom band. When a marker is unlisted, each root or specified pair test involving that marker costs at most $\varepsilon/b$ by conditioning on the opposite label. These estimates apply before filtering, by the conditional product. For listed markers and $q$, drop the center and donor restrictions in the error bound, keep both arm masses $b$, and use the unconditioned lists against each fixed $Q_x$. The integrated error is at most $\ell b^2\varepsilon\sum_{i\ {\rm listed}}N_i$. This is $o(v\ell b^2)$ even after accounting for the width of the good centers. Consequently the surviving measure averaged over the lists has mass at least $v\ell b^2/2$ eventually. Its labels are distinct by the words, the tested edges and the disjoint banks.

For fixed $a,b'$ and $x$, summing each arm over its retained donors costs at most the corresponding clipped native sum on its literal private word, times the marker prior and $N_i$ after averaging. For a listed arm first fix a possible position and bound its sum on that outcome by the clip, using both the total row mass and the entry bound. Then drop the selection filters and sum the position probabilities. The positions in opposite lists are independent before filtering. The unlisted bound holds pointwise on every list outcome. The remaining factor is $m_x Q_x(q)$. The sum of $Q_x$ over the true common neighbors is at most the common clip divided by $m(U)$. Finally on this rectangle the original pair law at each pair dominates $(1-2\varepsilon)c_0 \tau_A(a)\tau_B(b')$ by the two per-marker root errors and the original conditioning denominators being at most one. These give
$$
 \mathbb E_R[{\bf1}_{\rm sign}J]\ge
 (1-2\varepsilon)c_0m(U)\frac{v\ell b^2}{2 N_A N_B}.
$$
Since $N_i\le2p^{10k}$, this proves (6).

## Simultaneous consequence on the original ranks

Suppose (4) holds, all $m(H_j)\ge w$, and (6) fails. Then $m(R)<w$ and there is a **single** side $i$ with $m(L_i)<w$ on the entire domain $Y$. Put
$$
 C=\{x\in Y:u_x\ge p^{-k}\}\setminus(H_Q\cup L_i).
$$
It omits at most $2w$ of the indicated high-price domain. There exist trims $S_i\subseteq A_0$ or $B_0$ as appropriate, $S_Q\subseteq U$, each of relative prior mass at least $1-5p^{-5}$, such that
$$
              \alpha(C)+(1-p^{-5})\alpha(S_i\cup S_Q)\le1 .     \tag{8}
$$
The rank on the union here is that of the actual induced graph with all its cross edges.

Indeed fix a maximizing stable $I$ in $C$. Its cardinality is at most $p^k$. Delete **all** its neighbors from the marker bank, losing prior mass at most $p^{-9k}$. The final residual root trim retains at least $1-2\ell$ of $\sigma$ and has $\sum_{q\sim x}\sigma_q/u_q\le 2\ell$ on $C$, summing on the trim. Thus
$$
 \sum_{q\ {\rm trimmed\ in}}\sigma_q u(I\cap N(q))/u_q\le2\ell .
$$
Delete the roots with $u(I\cap N(q))>p^{-5}u_q$ for another loss at most $2p^{-5}$. For any stable set in the remaining union keep its entire weight and remove its neighbors from $I$. Only the roots incur a cost, proving (8). Multiple qualifying marker sides may all be included by this identical argument. No additivity of separate source maxima has been assumed.

For example, write $S$ for the union in (8) and $c=m(C)$, $a=m(S)$. When $c>0$, summing R35 on the partition $C,S,V\setminus(C\cup S)$ gives the necessary bound
$$
 \eta+(c+a)H_{\rm bin}(c/(c+a))+a\log(1-p^{-5})
       -c\log\omega(C)-a\log\omega(S)
 \le t H(c,a,1-c-a).                                          \tag{9}
$$
In fact the two log rank terms for stable sets are bounded below by the entropy expression using (8) and log-sum. Use the old prices normalized by both ranks on the two supports, and unchanged on the remainder. The original Euler terms cancel. Omit a zero-mass remainder.

## Width scale and limit of the inference

One may use
$$
 w=(1+\log p)^3\,10
       \left(\frac{e^\xi(1+p^{-1})}{2(1-t)}\right)^{1/t}
$$
raised to $p^{-1/8}$ if smaller and only when at most one. Alternatively for $D_0=\limsup t\xi\log p<\log2$, any fixed $0<\gamma<\log 2-D_0$ permits
$$
 w=e^{-\gamma/t}\min_j m(H_j)
$$
raised to $p^{-1/8}$ if smaller. Indeed the lower width estimate of I gives $t\log(1/\min m(H_j))\le D_0+o(1)$ and $t\log\log p=o(1)$ in this range. Thus failure forces exponentially small relative exceptions, up to the polynomial cutoff, on the root receiving set and on at least one global visibility set relative to the smallest completed width.

For arbitrary depth the completed widths need not reach (4). Even in the displayed range the remaining mass of $Y$ may be concentrated on $u_x<p^{-k}$ for every fixed $k$. The original lower bound $u_x\ge K m_x^s$ allows such scales. Then $C$ can be empty, (8) does not give a contradiction, and (7) alone does not lower-bound the ordinary degree needed on the unlisted arm. The unrestricted implication remains open.
