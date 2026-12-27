# Matched exterior rank from a single common packet through the planted donor

**PARTIAL for Strict Overlap.** This closes the distinction at the end of [the exterior pair argument](astra5-exterior-pairs-on-one-saturated-stable-set.md) between possible second centers after summing over donors and contacts of one actual stable packet. Almost the *entire* old rank of that packet can be sent outside the guards on the original reference set. The assertion holds before testing the private words.

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md) throughout. In particular the power floor used below is $\alpha(T)\ge K m(T)^s$. Write $j=\mathbb E_R J$. We retain the literal planting and use no copy hypothesis.

## Statement conditional on the original markers and reference set

Use original markers $a,b$, the actual conditional law $\kappa$ of $q$ given them, and an independent original saturated stable set $I$. Put
$$
 E=(V\setminus D)\cup N(a)\cup N(b),\qquad J_I=I\setminus E .
$$
Suppose $\kappa\le p^B m$ and $u(I\cap E)\le p^{-\nu}$ for fixed $B,\nu>0$. Use **any given** finite sublaw $H(q,x)$ such that
$$
 H_Q\le\kappa,\qquad x\in J_I\cap N(q).
$$
All additional recorded labels can be kept by conditional disintegration. In particular one may use (12) or (14) of the exterior pair argument. No conditional density bound on $q$ given $x$ is imposed.

Fix $0<g<1$ and $0<b_0<\min(\nu,1-g)$. Set $\delta=p^{-b_0}$. Up to a loss $p^{-\omega(1)}$ of the given sublaw, each history can be equipped with a **single** actual stable set
$$
 q\in C\subseteq D'\cap Q_{ab}\cap N(x),\qquad u(C)\ge p^g u_x .
$$
There is an actual fractional matching from $C$ into $J_I\setminus\{x\}$ on positive edges, with both endpoint capacities given by their original $u$, of value at least $(1-\delta)u(C)$. In particular the *distinct physical targets used by this one packet* have total old rank at least $(1-\delta)p^g u_x$.

Conditional on its record $(a,b,I,x,C)$ (with a record index if needed), the retained original $q$ has law $u_q/u(C)$ on $C$. An additional draw from this same rank distribution has exactly the same projected measure as the retained first donor. The actual first donor itself can be sent along the matching except for a further fraction $\delta$. No uniform conditional distribution of the second center given the other labels is asserted.

## Proof by charging a common exclusion only once

At each $x$ start with the actual residual resources $H(q,x)$. While their positive support admits a stable set $C$ satisfying both requirements, subtract $\lambda u_q$ at each $q\in C$, where $\lambda$ is the smallest ratio of current residual to $u_q$ there. Record mass $\lambda u(C)$ and a witnessing matching. Finiteness follows by exhaustion of at least one entry per step. The record is attached to the original $(q,x)$ by dividing the resource consumed there by $H(q,x)$, with the leftover rejected. This proves the claimed conditional law without resampling the planted donor. Given a recorded set and matching $F$, the subkernel $F(q,z)/u_q$ gives the last assertion about the first donor.

For the remaining support at $x$, let $L_x(A)$ be the maximum matched rank from a stable subset $A$ there into $J_I\setminus\{x\}$. By exhaustion,
$$
 L_x(A)\le (1-\delta)u(A)+\delta p^g u_x.                       \tag{1}
$$
In the small-set case use $L_x(A)\le u(A)$, and in the other case use failure of the required matching. This interpolation retains the factor $\delta$ on the additive term.

Choose $g<f<1$. Divide $J_I$ into $O(p^f)$ bins of weight at most $2p^{-f}$. This is possible since every $u_x\le 1/p+M$ by the original saturated law. For one bin $B'$ let $T$ consist of all donors with at least one remaining incidence into $B'$. Take an arbitrary actual stable $A\subseteq T$ and assign each of its members to just one such incidence. This gives disjoint sets $A_x$ with union $A$.

Match **all of $A$ at once** into $I$ on conflicts including equality. Indeed any subset of $A$ could replace its closed neighborhood in $I$, so weighted Hall holds. Remove the arcs going into $I\cap E$ and those into $B'$. All other arcs are true edges because $A\subseteq N(a)$ and $J_I$ misses $a$. Restrict this one matching to the pieces $A_x$. Each restriction is legal for (1), so
$$
 u(A)-p^{-\nu}-u(B')
 \le\sum_{x\in B'} L_x(A_x)
 \le(1-\delta)u(A)+\delta p^g u(B').
$$
The charge for $I\cap E$ is independent of the number of nonempty pieces. Hence
$$
 \alpha(T)\le p^{b_0-\nu}+2p^{b_0-f}+2p^{g-f}.
$$
Choose $f>\max(g,b_0)$, still below one. This upper bound is at most $p^{-c_1}$ for some fixed $c_1>0$. Thus $m(T)\le(p^{-c_1}/K)^{1/s}=p^{-\omega(1)}$. Summing the $\kappa$ bound over all bins controls the entire residual mass since its donor marginal is at most $\kappa$. This proves the statement. In fact the argument only needs $b_0<\min(\nu,1)$.

## Original correlations and simultaneous certificates

For clarity, one can take $\nu=\min(c,1)/2$. The loss for a bad $I$ is at most $p^\nu(p^{-c}+2/p)$, and the loss for $R(a,b)<p^{-d}m_A(a)m_B(b)$ is at most $p^{-d}$. On the rest take $B=d+\beta+2h$ by the exact planting. These preliminary losses are ordinary powers. They are separate from the conditional residual estimate.

Use the original law (12) with one center called $x$, retaining the other centers. After averaging over $I$, the $(a,b,x,q)$ measure is bounded by $p^{B+e}R(a,b)m_x m_q/\max(u_x,u_q)$ and its $(a,b,x)$ projection by $p^eR(a,b)m_x$. The thinning above preserves these ceilings. The matched target produced here need not be the already recorded second center.

One may attach also the [larger-endpoint packet](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40) to this same root after averaging the reference set, retaining all earlier data conditionally. To see the scalar accounting directly, use the [corrected order](https://github.com/redlydi/Erdos-Hajnal-Research/commit/c400126c55e288503d887fb9cdd28a1b79c0a72a) on the **full** $D\cap N(x)$ with common coefficients $r_x(y)=m_y/\max(u_x,u_y)$. Write $c_x$ for the common tariff, $d_x$ for the smaller private tariff. A paid verifier on the smaller trace that misses the other marker has projected mass density, relative to $R(a,b)m_x$, bounded by $p^{B+e}\min(1,c_x,d_x)$. Its mass is at most $p^{B+e}j^{1/3}$ since $[c_x][d_x]^2$ is bounded by the R35 integrand, with $[r]=\min(1,r)$. Thus in the superpolynomial failure regime that additional weighted packet can be retained as in the cited proof with arbitrarily deep fixed-power error. Its potentially much larger rank $K(\varepsilon w^2)^s/2$, for $w$ comparable to $\max(u_q,u_x)$, is **not** claimed for the matched packet above.

Similarly a history already carrying the [private donors of R271b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7341c82de56b1c3567867c23c8514c23569dbe14) can be retained whenever its projection is a submeasure of the input law. The proof does not infer a new independence once those donors have been attached.

The additional edges here join common donors to centers missing both markers. They do not prove a positive private tariff at the same $x$. Neither an absolute lower bound on $u_x$ nor an upper bound on the number of tiny labels is used.
