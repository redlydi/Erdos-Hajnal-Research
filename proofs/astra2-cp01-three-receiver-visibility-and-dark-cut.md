# CP01. Comparing visibility on all three receiving sets

**PARTIAL for the numerical R35 Strict Overlap problem.** A failure forces a sparse cut between two sets of subpower mass, one inside the root delivery. We get a directed native cut if the failed coordinate was visible anywhere among the three selected sets. Otherwise we get an ordinary cut together with a clipped two-edge bound, a direct old-price cut, and a hot donor set. This works also when $t^2\log p$ is unbounded. Both selected marker coordinates may take their donors from the very same set.

Sources are [R35 §§1,4,5](astra-round35-strict-overlap-full-optimization.md), [CP39](astra-cp39-directed-three-bank-deliveries.md), [CP40](astra-cp40-fractional-cold-cover-pressure.md) and [CP41](astra-cp41-simultaneous-direct-and-private-return-cut.md) at 5fc24a5. Compare the two-list and relative one-list arguments in [Dot-1 R116 CP02](https://github.com/redlydi/Erdos-Hajnal-Research/blob/73717265a9357d24200bfeda6ca025292099b5a4/proofs/dot1-round116-checkpoint02-global-ordinary-visibility-rank-veto.md). The change here is to compare the three bands *before* choosing the lists and to keep the unions of all eligible cells. We impose no additional bound on the original prices.

## Statement

Use $m,u,v,p,s,\xi,t,K,D,A,B,D',R,\Pi,J$ as in R35 and CP39. Write $n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y$. Fix any constant $d\ge 50$. Take a CP39 rectangle $A_0,B_0,U$ at precision $\varepsilon=p^{-100d}$ with conditional priors $\tau_A,\tau_B,\sigma$ and the required planted signs. It exists under the R35 copy input. Any specified marker sign of polynomial planted probability is allowed, or take the more frequent sign. All three original widths are inverse polynomial, with exponents allowed to depend on $d$. No subsequent change of rectangle is used.

Run the three CP39 §5 allocations at rate $\ell=p^{-10}$ on $Y=D\setminus U$. Write $H_Q,H_A,H_B$ for the completed sets and $C_i=Y\setminus H_i$. On $H_Q$ keep the actual $Q_x(q)$ of CP39, on $H_i$ keep the actual marker rows $P^i_y(a)$ of (39.1). Write $d_i(y)=\tau_i(N(y))$. For each marker role $i$ there is a fixed trim $S_i$ of prior mass at least $1-2\ell$ with
$$
 \tau_i(S_i\cap N(x))\le 2\ell u_x\qquad (x\in C_i).
$$
Every $H_j$ has mass at least $p^{-o(1)}$. Indeed CP40 (40.1) with $R_{\rm cap}=1$ bounds the old stable rank of the cold complement by $(1-b_j)/(1-4\ell)$, with $b_j\ge K m(S_j)^s=p^{-o(1)}$ using the analogous root trim. The matched stable law gives rank at least its mass. The omitted $m(V\setminus Y)\le p^{-c}+2/p$ is negligible. Here and below a subpower lower bound means $\log(1/w)=o(\log p)$, with no requirement on $t\log(1/w)$.

On superpolynomial failure of the original signed expectation, for all late members there are disjoint actual $T,W\subset Y$ of subpower mass and a role $i=A$ or $B$ such that $T\subset H_Q$ and one alternative holds.

1. **Visible.** On $W$, $d_i(y)\ge p^{-3d}$, and for every $x\in T$,
$$
 n(x,W)<p^{-d}.
 \tag{1}
$$
In particular independent old stable packets give
$$
 \alpha_u(T)+b(W)\le 1+\alpha_u(T)b(W)p^{-d}/m(W),
 \quad b(W)=\max\{K m(W)^s,(1-t)e^{-\xi}m(W)^t\}.
 \tag{2}
$$

2. **Dark.** $T\subset C_i$, $W\subset H_i$. Both have $d_i<p^{-3d}$. Every $x\in T$ satisfies
$$
 \sum_a\tau_i(a)\min(1,n(x,W\cap N(a)))<p^{-d},
 \qquad m(N(x)\cap W)<p^{-d}/\ell.
 \tag{3}
$$
Here $W$ still has its original completed rows, including their integrated source cap. The direct cold inequality on $T$ holds with the same trim as above. The first bound in (3) uses the **untrimmed** prior.

In particular absence of sufficiently sparse ordinary cuts between sets of subpower mass suffices for the numerical result, even in the low-income regime. Below, the sizes are explicit up to constants, so this implication can be used without choosing a subsequence of width exponents.

## Three band choices and one random experiment

First discard the labels where either $d_i>p^{-1/2}$ at total cost at most $2p^{-1/2}$ by the original sparse cap. Choose one piece of $H_Q$ by the two hot/cold indicators and both incidence bands. On each coordinate the bands are $[0,p^{-3d})$ and dyadic intervals starting at $p^{-3d}$, truncated at the upper cutoff. Take the largest piece $V_0$. Independently choose largest two-band pieces $V_A,V_B$ of the respective hot sets after the same discard. Each selected mass is at least a constant times its original hot mass divided by $(1+d\log p)^2$ for large $p$. There is no disjointness requirement.

For each coordinate $i$ with at least one positive band (a band above the cutoff), take the largest lower endpoint $r_i$ over **all three sets**, and let $D_i$ be a set attaining it. These coordinates are listed. Draw $N_i=\lceil 1/r_i\rceil$ independent labels of prior $\tau_i$, independently between sides. On the entire union $d_i\le 2r_i$. If $i$ is unlisted, put $D_i=V_0$ when $V_0\subset H_i$, and $D_i=V_i$ otherwise.

Keep in $V_0$ all labels seeing no listed position. In each listed $D_i$ keep all labels seeing exactly one own position and no foreign position. In each unlisted $D_i$ keep all labels seeing no position. Call the resulting stocks $T_0,W_A,W_B$. Each keeps a positive absolute fraction in expectation, by $(1-2r_i)^{N_i}$ and $N_i r_i(1-2r_i)^{N_i-1}$, using independence between lists. The event that **all** three retain a fixed positive fraction has probability $1-o(1)$. Here is a variance proof to handle overlapping domains.

For a stock $S$ and $y,z$ drawn independently with $m_S$, the covariance of their pass indicators in absolute value is bounded by
$$
 2\sum_{i\ {\rm listed}} N_i
 [\tau_i(N(y)\cap N(z))+d_i(y)d_i(z)].
$$
For one position the joint two-bit law has total variation at most twice the bracket from the independent bits. Telescope over positions before applying the pass tests. The mean intersection is at most $(p\,m(S))^{-1}\int_S d_i\,dm_S$ by the sparse cap of each listed label. Thus the normalized variance is $O(\sum_i((p\,m(S))^{-1}+r_i))=o(1)$. Chebyshev and a union bound suffice. Also demand every cross-list marker sign that was requested, at loss at most $N_A N_B\varepsilon$ if both coordinates are listed. This gives a good event of probability at least $1/2$ eventually. No test on the root row is needed here.

## A single physical center and original joint payment

On the good event, at each $x\in T_0$ call a listed side passing when $n(x,W_i)\ge h=p^{-d}$. Call an unlisted side passing when the first expression in (3) with $W_i$ is at least $h$. For each passing side make an arm of mass exactly $h$.

* On a listed side take the native neighbor row on $W_i$ scaled down to $h$, with the marker given by the unique hit position of the donor.
* On an unlisted side use $\tau_i(a)$ times the native neighbor row on $W_i\cap N(a)$ divided by the greater of one and its total. Scale down the entire arm to $h$. Its marker marginal is at most $\tau_i$ and its entries are at most $\tau_i(a)m_y/u_y$.

At any doubly passing $x$ use $m_x$, the same $Q_x$ and the two independent arms before checking the remaining bits. Listed markers miss $x$ and the other donor exactly. Each unlisted marker hits either forbidden label at cost at most $p^{-3d}$ per test in its arm, since those labels are in the three sets. It misses the chosen $q$ or fails a required marker sign at cost at most $\varepsilon$ per test by the pointwise rectangle bounds. For listed markers and a fixed $q$ use the union over **all** sampled positions, costing $(\sum N_i)\varepsilon$ in probability. Consequently, writing $Z$ for the $m$-mass of doubly passing centers on good outcomes and zero on bad outcomes, the arm errors involving unlisted markers have relative cost $O((p^{-3d}+\varepsilon)/h)$ and the listed root cost is at most $\ell h^2(\sum N_i)\varepsilon$ in expectation. To avoid a precision-dependent additive error when $Z$ itself is tiny we only need the implication
$$
 \mathbb E Z\ge p^{-1/4}\ \Longrightarrow\
 |F|\ge \ell h^2p^{-1/4}/2
$$
for the actual surviving law $F$ averaged over the lists. The distinct words enforce distinctness, including when $D_A=D_B$.

Put $N_i=1$ for an unlisted side in the next bound. At fixed $a,b,q,x$, the arm sums after filtering are bounded by
$$
 F(a,b,q,x)\le N_A N_B\,\tau_A(a)\tau_B(b)m_x Q_x(q)
     \min(1,n(x,P_{ab}))\min(1,n(x,R_{ab})).
$$
Indeed on each list sum over every candidate position. For a fixed position its part has row mass at most one and entry cap $m_y/u_y$. An unlisted arm has the same bounds times its own prior. Once the actual markers are fixed relax the remaining donor restrictions only to their literal words. The position-label probabilities multiply under the unconditioned lists. Set $c_0=m_A(A_0)m_B(B_0)m_{D'}(U)$. Exactly as in CP39 §4, integrating the row gives $F_{abq}\le N_A N_B\Pi/c_0$, and summing it pointwise on the common cell gives
$$
 \mathbb E_R[{\bf1}_{\rm sign}J]\ge
 (1-2\varepsilon)c_0m(U)|F|/(N_A N_B).
$$
This compares with the original joint planting and uses ordinary center mass. It does not replace the two markers by independent unconditional successes.

## Extracting the cut

On failure fix a good outcome with $Z\le 2p^{-1/4}$. At least one coordinate fails on a set $T$ of mass at least $(m(T_0)-2p^{-1/4})/2$. Put $W=W_i$. In the listed case the conflicting hit conditions make $T,W$ disjoint. To prove (2), draw the flat old stable packet on $W$ of weighted incidence $b(W)m_W$ by CP40. Delete from a maximum stable witness on $T$ each label hit by that packet. The union bound on its hit probability is $b(W)p^{-d}/m(W)$, proving (2).

In the unlisted case, the completed rows on $W$ give
$$
 \ell\,m(N(x)\cap W)=
 \sum_a\sum_{y\in W\cap N(x)}m_y P_y^i(a)
 \le \sum_a\tau_i(a)\min(1,n(x,W\cap N(a))).
$$
In the middle expression only $y$ is restricted to the indicated set, and $a$ runs over its marker bank. The entry and integrated caps give the inequality separately at each marker. If $V_0\subset H_i$, then $W=T_0$ and all $x\in T$ have $m(N(x)\cap T)<p^{-d}/\ell$. This contradicts R35 (3) applied to $T$ of subpower mass, whose maximum open row has original mass at least $m(T)^{1+s/\xi}/(ep)$. Thus $V_0\subset C_i$ and the two sets are disjoint. This proves (3).

The visible alternative is impossible if the two ranks in (2) sum to more than one by a fixed margin. That margin is not automatic. The second inequality in (3) has no inverse price. In particular nothing here turns polynomially small ordinary area into polynomially small native cost at arbitrary ages. These are precisely the two issues still to address.
