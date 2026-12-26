# CP31. Prescribed R35 banks, literal root activation and joint private paths even with thin inventories

**PARTIAL for Strict Overlap.** This uses [CP30](astra-cp30-guarded-induced-grids.md) and [CP29](astra-cp29-bidirectional-native-paths.md). All probabilities and prices are original R35. In the conclusion the edges $qx,qa,qb,ay,bz$ are literal. The cost still outstanding is shortening $yx,zx$ to length one. This is a result for the specified banks and specified root domain, without a lower bound on either private width.

## 1. Data and statement

Take original disjoint marker banks $A,B$ outside $D$ with $\alpha=m_A,\beta=m_B$, $m(V\setminus D)\le p^{-c}$ for fixed $c>0$. Fix roots $U\subseteq D$ and assume polynomial ordinary product mass under $m^3$ of triples
$$
 q\in U,\quad a\in A,\quad b\in B,\quad qa+,qb+,\quad ab=\sigma.   \tag{31.1}
$$
This is available for at least one sign in the R35 §1 planting with $U=D'$. If the particular sign has polynomial planted probability it also satisfies (31.1), since all three sampling denominators there are polynomially bounded below. We keep any specified sign satisfying (31.1).

Put $t=s+\xi$ and
$$
 L_* = 2+2\left\lceil\frac{\log(30\log p)}{\log(1/t)}\right\rceil .
$$
Define $s_*,r_*$ by the original clipped private sums with weights $m_y/u_y$ on the common stock $\{y\in D:1\le {\rm dist}_{G[D]}(y,x)\le L_*\}$. Use the actual guard $G$ of (31.1) with $x\in D$, $qx+$ and $xa-,xb-$, requiring all indicated vertices distinct. Then there is a feasible original root flow $\Gamma$ with rows $\le m_U$, columns $\le m$, arc caps $m_qm_x/u_q$, such that
$$
 \sum_{q,x,a,b}\Gamma(q,x)\alpha_a\beta_b1_G s_* r_*\ge p^{-O(1)}. \tag{31.2}
$$
There is a realizing sublaw with jointly injective private paths to $x$ avoiding $q$, whose arm from $y$ avoids $N(b)$ and whose arm from $z$ avoids $N(a)$. Inter-arm chords are free. We give its payment below.

## 2. Three paid edges, including the fixed root

Use CP30 §3 on (31.1), with precision $p^{-4}$, to choose polynomial-mass $A_0\subseteq A,B_0\subseteq B,U_0\subseteq U$ with the three required bits at that error in both directions. Use conditional old priors there only in the construction. Write $c_A=m_A(A_0), c_B=m_B(B_0)$.

For each $T=A_0,B_0,U_0$ the proof of (29.1) produces an actual closed-edge measure $F_T(i,j)$ with
$$
 (F_T)_1=a_T m_T,\quad (F_T)_2\le m,\quad
 F_T(i,j)\le a_T m_T(i)m_j/\max(u_i,u_j),\qquad
 a_T=(1-t)e^{-\xi}m(T)^t=p^{-o(1)} .
$$
Remove the diagonal, costing at most $a_T e^\xi p^\xi M^{1-s}$ by (1) of R35. Independently take the three submeasures for $(a,y),(b,z),(q,x)$, and then impose all the tests below on their product. Its initial mass is at least $(1-o(1))a_{A_0}a_{B_0}a_{U_0}$.

The wrong bits among $q,a,b$ cost at most $3p^{-4}$ by the three first-marginal bounds. Outside $D$ the three endpoints cost at most $3p^{-c}$. Wrong bits $xb,xa,yb,za$ cost at most $4/p$ because each tests labels from different factors with the mobile marginal bounded by $m$. In particular we need no upper bound on the conditional density of $y$ given its own marker. Collisions across factors involving a mobile label cost $O(M)$, and markers and root occupy disjoint domains. This gives a true common root and endpoint and both private donors on one event. None of the three edge measures is rebuilt after the tests.

## 3. Joining the two paths on that event

For every fixed $b$ write $D_b=D\setminus N(b)$. The stock of labels of $D_b$ with open mass into $D_b$ below $p^{-2}$ has original mass less than $p^{-1/3}$ eventually, uniformly in $b$. Indeed on a stock of mass at least $p^{-1/3}$ with these low rows the conditional positive maximum is at most $p^{-5/3}$ and the atoms are negligible. But R35 (3) gives radius at least $e^{-1}p^{-1-s/(3\xi)}$. The same holds for $D_a$. Remove failures of this degree test for $y,x$ in $D_b$ and $z,x$ in $D_a$. Each costs at most $p^{-1/3}$ by independence of the corresponding different factors before filtering. The remaining six-label sublaw has mass $W\ge \frac12 a_{A_0}a_{B_0}a_{U_0}=p^{-o(1)}$.

To connect $y$ to $x$, forbid $V\setminus D_b$, the other prescribed vertices except the endpoints, and any previously used internal vertices. We may also forbid any $O(\log\log p+1)$ specified extra vertices other than the endpoints. Both endpoints retain at least $p^{-2}/2$ open mass after these deletions and removing the endpoints themselves, by the atom bound. If their remaining neighborhoods intersect, take a path of length two. Otherwise use the remaining neighborhood of $y$ as source bank, including it and the two endpoints in the forbidden set of (29.2). This set has mass at most $p^{-c'}$ for some fixed $c'>0$ by the original row bound. The remaining neighborhood of $x$ is outside it. With $D=A=3$ in (29.2) some neighbor of $x$ is reached, yielding a path of length at most $L_*$ after appending the two endpoint edges. Shorten inside this path if needed. Repeat for $z$ in $D_a$ while forbidding the previous internal vertices. No additional probability factor is necessary. A deterministic choice for each successful tuple suffices. There is no claim of separate native capacities for these extra internal labels.

## 4. Restoring the original references and locating the missing edge

Set $\Gamma=m(U_0) F_{U_0}$ with the diagonal removed and endpoints restricted to $D$. This obeys all three original flow caps, since $m_q\le m_U(q)$ and $a_{U_0}\le1$. For fixed $q,x,a,b$ either private donor sum in the filtered product is bounded by the corresponding conditional marker prior times its clipped inventory. This uses the first marginal for clipping and the actual arc ceiling for each donor. Dropping joint restrictions only increases the product bound. Hence the left side in (31.2) is at least
$$
 W\,m(U_0)c_A c_B .
$$
This proves (31.2) with the original priors. For these path inventories identical arm laws of this mass after trimming have exactly zero order bias. This is not a substitution into (106.5) with the original edge inventories.

Let $J_*$ be (5) of R35 with just its two private radii extended as here. For the original planting with $U=D'$ one has
$$
 E_{R_{\rm orig}} 1_{ab=\sigma} J_* \ge p^{-O(1)}.           \tag{31.3}
$$
To check the prior comparison without assuming a complete marker rectangle, restrict to pairs in $A_0\times B_0$. Each such pair has common root mass at least $(1-2p^{-4})m(U_0)$ by the pointwise errors to $U_0$. Thus $R_{\rm orig}(a,b)\ge (1-2p^{-4})m(U_0)\alpha_a\beta_b$ from the original planting denominators. For each triple $a,b,x$, summing guarded $\Gamma(q,x)$ costs at most $m_x$ times the **original radius-one** clipped common inventory. This proves (31.3) using the restricted contribution just established.

In particular, on a sequence where the actual $J$ is below every inverse power, the six-label experiment above must have superpolynomially small unnormalized mass with **both** $xy,xz$ present. Otherwise the very same cap proof restricted to those two edges would give a polynomial lower bound for $J$. Neither thinness of a private bank nor the absence of a common guarded $qx$ arc explains a failure of this experiment. A separation between the actual joint path law and simultaneous direct terminal edges is still possible.
