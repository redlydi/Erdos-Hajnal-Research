# CP29. Simultaneous fixed banks at almost every prescribed endpoint via short paths

**PARTIAL for EH.** On the original R35 graph the endpoint can be prescribed outside a set smaller than any chosen fixed power. The banks and excluded labels may be fixed first. The conclusion uses paths, so the exact edge test in (106.5) is still stronger.

## 1. Bidirectional native expansion on the original prior

Use $t=s+\xi$, open sparse neighborhoods, and the original $u$. On every actual $Y$ of mass $b>0$, [R35 (3)](astra-round35-strict-overlap-full-optimization.md) gives
$$
 \alpha_u(Y)\ge P(Y)\ge e^{-\xi} b^t
$$
since $p y_Y(m_Y)\le1/b$, including the diagonal atom cutoff. This version has no fixed $p^{-\xi}$ factor. For a nonempty actual $C$ put
$$
 n_C(x)=\sum_{y\in N[x]\cap C}\frac{m_y}{m(C)\max(u_y,u_x)}.
$$
For $0<z<1$ we have
$$
 m\{n_C\ge z\}\ge (1-z)(1-t)e^{-\xi}m(C)^t.                \tag{29.1}
$$
In fact the layer argument in CP25 gives a random stable packet with weighted inclusion $a m_C$ where $a=(1-t)e^{-\xi}m(C)^t$. Apply the Hall comparison of CP25 against an independent old tight packet on the full support. The resulting transported column mass at $x$ is at most $m_x\min(1,a n_C(x))$ and the total is $a$. Columns with $n_C<z$ receive at most $az$ in total. This proves (29.1). The larger price in the denominator makes the kernel symmetric before conditioning. This is important in the reverse step.

## 2. A robust path bound with a specified terminal error

Fix constants $D,A,c>0$ and a forbidden set $E$ with $m(E)\le p^{-c}$. A source bank $B\subseteq E$ may be used for the first vertex only, with $m(B)\ge p^{-D}$. Use
$$
 d_0=\max(1,D,A),\quad z=p^{-\min(c/4,1/8)},\quad \epsilon=z^3,\quad
 n=\left\lceil\frac{\log(10 d_0\log p)}{\log(1/t)}\right\rceil .
$$
Start with $Y_0=B$. Recursively put $Y_{i+1}=\{x\notin E:n_{Y_i}(x)\ge\epsilon\}$, through $2n$. Then for all late owners
$$
 m((V\setminus E)\setminus Y_{2n})<p^{-A}.                  \tag{29.2}
$$

To see this, as long as $m(Y_i)\ge p^{-d_0}$, (29.1) gives $m(Y_{i+1})\ge c_p m(Y_i)^t$, where
$$
 c_p=(1-z)(1-t)e^{-\xi}-(p^{-c}+z^2)p^{d_0t}=1-o(1).
$$
Hence every step stays above the threshold, and $m(Y_n)\ge c_p^{1/(1-t)}\exp(-d_0t^n\log p)>3/4$ eventually. Suppose the exceptional set in (29.2) has mass at least $p^{-A}$. Start there with $Z_{2n}$, disjoint from $E\cup Y_{2n}$. Given $Z_{i+1}$ disjoint from $E\cup Y_{i+1}$, the integral of the symmetric closed kernel over $Y_i\times Z_{i+1}$ is at most $\epsilon m(Y_i)m(Z_{i+1})$. Hence
$$
 m(Y_i\cap\{n_{Z_{i+1}}\ge z\})\le(\epsilon/z)m(Y_i)\le z^2 .
$$
Set $Z_i=\{n_{Z_{i+1}}\ge z\}\setminus(E\cup Y_i)$. Equation (29.1) gives exactly the same growth recurrence for $m(Z_i)$ down to $i=n$. This produces disjoint $Y_n,Z_n$ both of mass above $3/4$, impossible. The proof of the terminal error uses actual reverse contacts, not an independence assumption about reached sets.

## 3. Joint injective realization with fixed guards

Take at most $p^F$ pairwise disjoint source banks in $E$ with the same width floor, for fixed $F$. Run (29.2) with $A+F+1$ for each. Outside $E$ and a common exceptional set of mass below $p^{-A}$, **every** endpoint $x$ admits paths from all the banks of length at most $2n$ with only $x$ shared. Internal vertices all avoid $E$. Each single path can be taken induced. Cross edges between distinct paths are unrestricted.

Indeed follow the levels backwards, avoiding each previously used vertex other than the common start, and avoiding repetitions and the current vertex too. Each deleted label in the normalized sum at a step costs at most
$$
 \frac{m_y}{p^{-d_0}u_y}\le p^{d_0} e^\xi p^\xi M^{1-s}=p^{-\omega(1)}
$$
by original stationarity and the atom bound. There are only polynomially many exclusions, so at least $\epsilon/2$ of the sum survives. This removes the possibility that a closed diagonal or a common articulation label supplied the required step. Sample proportionally to the remaining terms, or take any of them. A transition probability is bounded by $2m_y/(\epsilon\,m(Y_i)\max(u_y,u_x))$ with $x$ denoting the current vertex in that transition. Shortcut chords within each path afterwards if desired. The transition bound is for the original unshortened sampling. The level count is $O(1+\log\log p/\log(1/t))$, including the deep regime.

For example, for the CP16 banks on R35 add all closed anchor rows to $E$ along with the banks. This works whenever their union has the displayed small mass. The common endpoint and all internal vertices then have all the required negative anchor signs and the initial helpers have the prescribed replacement bits. It gives a physical subdivision of the required spokes with unconstrained inter-path chords.

## 4. Keeping a literal root and a fixed marker pair

For a fixed pair $a,b$ with both actual private banks in $D$ of mass at least $p^{-D_1}$, take $E=(V\setminus D)\cup N[a]\cup N[b]$. This is allowed when $m(V\setminus D)\le p^{-c_1}$ for fixed $c_1>0$, by the actual R35 row bound. The two private banks lie in $E$, as do the common roots. Any original feasible root subflow on $qx+$ with $qa+,qb+$, $x\notin E$ loses at most $p^{-A}$ of mass when restricted to endpoints simultaneously supporting the two paths, by the original column cap. The root is not moved. All internal labels miss both markers, both initial helpers have their correct private signs, and $q$ is distinct from the private helpers. This holds pointwise for each fixed pair. For a common dominating flow with a product marker law the same loss bound follows by integration, with no union bound over the number of marker labels.

This does not show two private neighbors at $x$. Even an induced path of length two need not have an edge between its endpoints. A further obstruction is a private bank below every polynomial width, to which the stated path length bound does not apply. The unresolved passage is from these simultaneous paths to the direct contacts at the same guarded root, or another score gain from their necessary lengths.
