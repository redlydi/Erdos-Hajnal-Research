# CP40. A joint LOG test on the overlapping failures of the three prescribed deliveries

**PARTIAL for Strict Overlap.** Work under [R35 §1](astra-round35-strict-overlap-full-optimization.md) and with the same original banks, root and signs as [CP39](astra-cp39-directed-three-bank-deliveries.md). We keep *all* failed directions at each vertex. The resulting comparison can contradict the original optimizer arbitrarily far below the constant income/$t$ threshold if the points receiving some deliveries are sufficiently dispersed. It also gives a quantitative lower bound on the mass of high-degree centers when this fails. No such dispersion is presupposed.

## 1. Three old rank charges

Run CP39 §5 retaining overlapping cold sets $C_i$, $i=A,B,Q$, in $D\setminus U$. Let $B$ denote the exceptional set outside their union, $z=m(B)$. On a sequence of superpolynomial failure,
$$
 z\le p^{-c}+2/p+p^{-1/8}.
$$
Only in this note we use $B$ for the exceptional set. The marker indices remain $A,B,Q$, with priors as in CP39. The primes and priors are as in CP39. Write $\nu_i$ for the original conditional probability on the corresponding trimmed source $S_i=A',B',U'$, and put $a=4\ell$. For $x\in C_i$ we have $\nu_i(N(x))\le a u_x$ on a marker side, or $\sum_{q\sim x}\nu_Q(q)/u_q\le a$ on the root side.

For $1\le R\le p^{L/2}$ let $b_i$ be the maximum expected **old** stable weight of a packet in $S_i$ with weighted inclusion at most $R\nu_i$. This is an actual compact finite program. We have
$$
 b_i\ge\max\{K m(S_i)^s,\ (1-t)e^{-\xi}m(S_i)^t\}=p^{-o(1)}.
$$
The second bound is descending-quantile separation. For the first, the one-sign minimax of [Dot-3 R237 §2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/7b594b8b1c670ebc06a59b54809d9a16449003d1/proofs/dot3-round237-joint-rooted-rank-product-minimax-and-ancient-rare-mask.md) gives incidences at least $K m(S_i)^s\nu_i$, then thin to equality. Indeed subtracting $D(\rho\Vert\nu_i)$ from the R35 one-sign upper gain leaves at most $\xi(1+\log p)+s\log(1/m(S_i))$ since $s<1$. No newly optimized price is identified with an original price.

For each nonempty $C_i$,
$$
 \alpha_u(C_i)\le\frac{1-b_i}{1-Ra},\qquad
 c_i=\log\frac{1-Ra}{1-b_i}>0.                                    \tag{40.1}
$$
In fact take any actual stable $I\subseteq C_i$, and draw the indicated maximizing packet. On a marker side remove packet labels meeting $I$ at expected cost at most $R\nu_i(N(I))\le Ra u(I)$. On the root side remove members of $I$ hit by the packet, each with probability at most $Ra$. The remaining union is stable on disjoint domains, proving (40.1). In particular $b_i<1$ on a nonempty cold set. Put $c_*=\min_{i:C_i\ne\varnothing}c_i$, so $c_*\ge p^{-o(1)}$ in the sense of a lower bound. One may increase each $c_i$ to $-\log(\alpha_u(C_i)\omega_v(C_i))$.

## 2. A comparison allowing every fractional assignment at once

Here is a general form that includes overlaps between different choices of the original rectangles. Take any finite family of nonempty **proper** supports $C_i$ covering $V$, with any positive feasible prices on each. Let $g_i(x)$ be the log product ratio to the original prices there. To include $B$ above use it as one extra support with gain zero if nonempty. On a cold set we can take $g_i=c_i$ by (40.1), leaving the old clique prices unchanged. Alternatively use the actual rooted gains of R35 §2 on that set.

For any conditional distribution $h_i(x)$ supported on $i$ with $x\in C_i$, write $w_i=\sum_x m_x h_i(x)$, $\rho_i=m h_i/w_i$, omitting zero weights. Then
$$
 \eta+\sum_{x,i}m_x h_i(x)g_i(x)
 \ \le\ s I(X;I)+\xi\sum_i w_i\log(p y_{\operatorname{supp}\rho_i}(\rho_i)).
                                                                    \tag{40.2}
$$
Apply the true proper-support comparison to each $\rho_i$ with the trial prices restricted there. The activity cancels **exactly** because $\sum_i w_i\rho_i=m$. The entropy is $\sum_iw_iD(\rho_i\Vert m)=I(X;I)$. This last quantity can be much smaller than the entropy of a disjoint partition.

A simultaneous dual test for these same gains uses any positive reference probabilities $\lambda_i$ and positive scalars $k_i$. Let $\mathcal R_i$ be the convex hull of all actual sparse open rows centered in $C_i$, restricted to $C_i$, and its singleton rows. Then
$$
 \eta+\min_{\theta_i\in\mathcal R_i}
 \sum_x m_x\,s\log\!\left[\sum_{i:x\in C_i}\lambda_i
 \exp\left(\frac{g_i(x)+\xi(1+\log k_i-p k_i\theta_i(x))}{s}\right)\right]\le0 .
                                                                    \tag{40.3}
$$
Indeed replace the information bill by the larger $\sum_x m_xD(h(x)\Vert\lambda)$, whose excess is $D(w\Vert\lambda)$. Upper bound each radius by $\max_{r\in\mathcal R_i}\rho_i r$ and use $\log b\le k_i b-1-\log k_i$ at $b=p\max_r\rho_i r$. In gain minus this bill, the worst row choices are a minimum. Maximize over all $h$. Finite convex minimax interchanges maximum and minimum since the expression is continuous concave in the simplex choices $h$, affine in the row mixtures, and the domains are compact convex. The pointwise log sum is the exact remaining entropy maximum, including missing tags by restricting its sum. Thus a *single* collection of row mixtures must pay all fractional assignments for the chosen $\lambda,k,g$. The test does not require the old active face to admit a nonconstant tangent. The scans over $\lambda,k$ recover the best bound with those enlarged sparse row sets, since for each $h$ one may take $\lambda=w$ by limits and $k_i$ equal to $1/(p\max_r\rho_i r)$. No converse about the actual smaller radius is needed.

## 3. What this forces geometrically at arbitrary income

For $x\notin B$ let $d(x)$ be the number of completed directions out of three, hence $0,1,2$. On this domain set
$$
 f(x)=\frac{d(x)}{3-d(x)},\qquad
 e(x)=\log(1+f(x)),
$$
and put both zero on $B$. Even after any additional deletion $Z\subseteq V\setminus B$ with $z'=z+m(Z)<1$, set $T=V\setminus(B\cup Z)$. With
$$
 r(T)=\max_{v\in T}p\sum_{x\in T\cap N(v)}m_x f(x)
$$
the original optimum requires
$$
 \boxed{\quad \eta+(1-z')c_*
 \ \le\ t H_{\rm bin}(z') + s\int_T e\,dm
            +\xi(1-z')\log(1+r(T)).\quad}                        \tag{40.4}
$$
Assign the exceptional vertices a single extra label with old prices. On $T$ choose uniformly among **all** cold labels at that vertex. Conditional on $T$ the information cost is at most $\log3-\mathbb E_T\log(3-d)=\mathbb E_T e$. The outer label costs $H_{\rm bin}(z')$. At any remaining center of a cold conditional law its unnormalized sparse row, multiplied by $p$, is at most $(1+r(T))/3$, since $h_i(x)\le(1+f(x))/3$ and $p m(N(v))\le1$. The unnormalized atom bound is smaller for large $p$. Therefore Jensen over at most three tags gives
$$
 \sum_{i\ne{\rm extra}} w_i\log(p y_i)
 \le (1-z')\log((1+r(T))/(1-z')) .
$$
For the extra tag use $p y\le1/z'$ when present. This yields (40.4) including the radius part of $tH_{\rm bin}$. Every support used is proper. No normalization on a deleted vertex is reused on the remaining graph.

For example, write $h=m\{d\ge1\}$ off $B$. For $r\ge0$ let $Z_r$ be the actual centers off $B$ with $p\int_{N(v)} f\,dm>r$. For $z_r=z+m(Z_r)\le1/2$, (40.4) implies
$$
 tH_{\rm bin}(z_r)\ \ge\ \eta+(1-z_r)c_* - s h\log3-\xi(1-z_r)\log(1+r).
                                                                    \tag{40.5}
$$
Thus if $s h\log3\le c_*/8$, take $r=\exp(c_*/(4\xi))-1$. Either $z_r>1/2$ or $H_{\rm bin}(z_r)\ge c_*/(4t)$. In the second case $m(Z_r)$ is at least the inverse binary entropy on $[0,1/2]$ of $c_*/(4t)$ minus $z$ (an argument above $\log 2$ is impossible). Since $z$ has polynomial decay, this demands a subpower or larger mass of actual centers. A few rows attaining the maximum cannot suffice. In particular failure is impossible whenever $s h=o(c_*)$ and, after polynomially small deletions, $\xi\log(1+r(T))=o(c_*)$. This last conclusion has no lower bound on $c_*/t$.

**Audit and gap.** The entropy improvement is visible when only a small fraction of labels have any completed direction. If all vertices have exactly two completed directions, the information bound is $\log3$ and the radius bound allows $\log3$ as well. If each active portion has high internal row mass, (40.5) can likewise be consistent with very small $c_*/t$. No statement forces the dispersal used in the sufficient test. What remains is to exclude the joint cold cover with the row and information payments above under failure of the actual planted integral, or to obtain the missing simultaneous contacts by another construction. The radius can be large on internal rows of the completed portions, and there is no justification for deleting their whole masses for free.
