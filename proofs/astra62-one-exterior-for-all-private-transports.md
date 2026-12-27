# A single exterior for a whole direction of the original planting

**PARTIAL.** We derive a uniform consequence of failure of [R35 (5)](astra-round35-strict-overlap-full-optimization.md). It works before choosing the private transport. The exterior discards only a vanishing union of actual opposite-marker neighborhoods. On this same exterior we control the **unclipped** tariff to all but a small fraction of one marker bank, separately at each retained center. This permits testing whole random unions of private stocks, including dependent panels, against one fixed physical cut.

## 1. Statement

Use the rectangle input of [Astra-5 §1](astra5-private-signs-and-the-three-original-prices.md) under the original stabilized copy hypothesis. The implication for a supplied rectangle only needs the original price assumptions. Fix $0<r<1$, $0<h<r$, and any fixed $K_0>2$. Write $\delta=p^{-r}$ and take the per-marker miss fraction on the actual common bank $U\subset D'$ at most $\varepsilon=p^{-E}$ with $E>4K_0+40$. The three conditional priors $\tau_A,\tau_B,\sigma=m_U$ are ordinary restrictions to polynomial-width sets. Put $j=\mathbb E_R J$.

If $j=p^{-\omega(1)}$, for all late members there exist

* one side $i$ with prior $\tau$ and the opposite side $k$,
* an actual list $\mathcal B$ of at most $\lceil 16/\delta\rceil$ opposite markers and the **fixed** physical set $T=D\setminus\bigcup_{b\in\mathcal B}N(b)$,
* a set $X\subset D\setminus U$ of width $p^{-o(1)}$ with a common receipt $F(q,x)$ from $U$, row marginal at most $\sigma$, column exactly $\ell m_x$ on $X$, $\ell=p^{-o(1)}$, and $F(q,x)\le\sigma_qm_x/\max(u_q,u_x)$ on true edges,
* for each $x\in X$ a set $L_x$ of markers in the **one** bank $i$ with $\tau(L_x^c)\le 2\delta$,

such that $a\not\sim x$ for $a\in L_x$ and
$$
 \sum_{a\in L_x}\tau(a)n(x,T\cap N(a))\le p^{-K_0}.
 \tag{1}
$$
In particular $m(T^c)\le p^{-c}+\lceil16/\delta\rceil/p$. The actual selected guard $b(x)\in\mathcal B$ misses $x$. One may use $D\setminus N(b(x))$ instead of $T$ in (1). We do not require $x\in T$.

## 2. Source of the estimate

Use the original flat packet and Hall delivery of Astra-5 §1 on $U$ into $D\setminus U$. More explicitly, its initial row weight is $b\sigma$ with $b=(1-s)K m(U)^s=p^{-o(1)}$. Its columns are bounded by $m$. Losing the complement of $D\setminus U$ costs at most $p^{-c}+2/p$ by the sparse row bound and purity. Keep columns with density at least $\ell=b/4$ and reduce to equality. We obtain a set of width at least $b/2$. Remove centers where either marker prior sees $x$ with probability exceeding $\delta$ at total cost at most $2/(p\delta)$. Call the result $X_0$.

For $x\in X_0$ restrict each marker prior to nonneighbors of $x$ and normalize, giving $P_x,Q_x$ in bank order. Each density costs at most $(1-\delta)^{-1}$. On this product write
$$
 d(a,b,x)=\min(1,n(x,P_{ab}),n(x,R_{ab})).
$$
The true root conditional probability $F(q,x)/(\ell m_x)$ gives common success $g(a,b,x)$ by testing $aq,bq$ on this row. It satisfies
$$
 g\le [n(x,Q_{ab})]/(\ell m(U)),\qquad
 \int_{X_0}\mathbb E_{P_x Q_x}(1-g)\,dm\le
 \frac{2\varepsilon}{\ell(1-\delta)^2}.
$$
Indeed use the actual row cap after dropping the center restrictions. On the rectangle $\tau_A\tau_B\le R/c_R$ with $c_R=(1-2\varepsilon)m_A(A_0)m_B(B_0)m_{D'}(U)$ as in Astra-5 §1. Since $d^2\le[n(x,P_{ab})][n(x,R_{ab})]$,
$$
 B_0:=\int_{X_0}\mathbb E_{P_xQ_x}d^2\,dm
 \le \frac{j/(c_R m(U))+2\varepsilon}{\ell(1-\delta)^2}.      \tag{2}
$$
In particular any lower bound for $B_0$ in this argument tests the original integral directly.

## 3. Quantiles and a short common list

Use the [corrected full order](https://github.com/redlydi/Erdos-Hajnal-Research/commit/c400126c55e288503d887fb9cdd28a1b79c0a72a), here with the actual coefficients $m_y/u_y$. Order each bank by $n(x,D\cap N(a))$ and take an upper $\delta$ quantile in its own conditioned probability. The sets at or above and at or below have probabilities at least $\delta$ and $1-\delta$, respectively, including ties. Designate the bank with the smaller quantile as $i$, and the other as $k$, resolving ties consistently. Keep the more frequent designation by ordinary center mass, calling this set $X_1$.

At each retained center let $L$ be the lower set, $H$ the opposite upper set. For all $a\in L,b\in H$ subtraction of the common trace gives
$$
 d(a,b,x)=[n(x,N(a)\cap(D\setminus N(b)))].
$$
Write $P,Q$ for the two conditioned priors in this order. Discard $x$ with $\mathbb E_{PQ}d^2>\delta p^{-2K_0-4}$. By (2) the cost is at most $p^{2K_0+4}B_0/\delta=o(m(X_1))$. At every remaining $x$ a subset of $H$ of $Q$-mass at least $\delta/2$ satisfies
$$
 \sum_{a\in L}P(a)d(a,b,x)^2\le 2p^{-2K_0-4}.
$$
Its original opposite-bank probability is at least $\delta/4$. Draw the stated list iid from that one unconditioned opposite-bank prior. At each center the chance to miss its subset is at most $e^{-4}$. Averaging gives one list serving at least half the remaining ordinary mass. Keep those centers as $X$, and select one serving $b(x)$ for each.

Delete from $L$ the markers where this $d=1$, losing conditioned probability at most $2p^{-2K_0-4}$. On the rest $d$ is the actual untruncated sum. Cauchy gives (1) with room to spare. For the precise bound on $L_x^c$, its mass is at most $\delta+(1-\delta)\delta+2p^{-2K_0-4}\le2\delta$ eventually. The second $\delta$ term here accounts for the quantile conditional on missing the center. The list and all these sets were fixed before testing any private flow.

## 4. Simultaneous tests on this exterior

For every nonnegative array $M(a,y)$ supported on $a\sim y$, $y\in T$, with row sums at most $\tau(a)$ and $M(a,y)\le C\tau(a)m_y/u_y$, write $\nu_y=\sum_a M(a,y)$. Then at **every** $x\in X$,
$$
 \nu(N(x))\le 2\delta+C p^{-K_0}.
 \tag{3}
$$
The first term pays all excluded markers by their row sums. On $L_x$ use (1). There is no condition on how $M$ was chosen after learning $X,T$. In particular the list is common even to a family of arbitrarily many such tests. A stronger price-sensitive version follows by writing $e_y=\sum_{a\in L_x\cap N(y)}\tau(a)$:
$$
 \sum_{y\in N(x)\cap T}m_y e_y/u_y\le p^{-K_0}.              \tag{4}
$$
Thus any desired inverse-price charge can be used on portions where the actual remaining marker rate pays it.

Here is a native test on actual unions. Use any random panel of markers on side $i$ with expected counting measure bounded by $p^h\tau$, allowing repetitions and dependence. Define $Y=T\cap \bigcup_{a\ {\rm sampled}}N(a)$. Except with probability $O(p^{-(r-h)/2})$ there is $X'\subset X$ losing at most $O(p^{-(r-h)/2})$ relative mass such that
$$
              n(x,Y)\le p^{-K_0+h+(r-h)/2}\quad(x\in X').
 \tag{5}
$$
Indeed a sampled marker outside $L_x$ costs at most $2p^{h-r}$ in probability. On the event all belong to $L_x$, sum their actual charges in (1), with expectation at most $p^{h-K_0}$. Markov at the displayed threshold gives a center failure of order $p^{-(r-h)/2}$; to obtain the **two** stated exceptional bounds simultaneously, use the spare factor from §3: the actual estimate there is $\sqrt{2}p^{-K_0-2}$, so center failure is $O(p^{h-r})$. Integrate against $m_X$ and apply Markov once. Each retained center misses every sampled marker, hence is outside $Y$.

In particular for nonempty $Y$, any actual stable packet law on $Y$ with weighted inclusion at most $L_0 m_Y$ and expected rank $R_Y$ must satisfy
$$
 R_Y+\alpha(X')\le1+\frac{L_0}{m(Y)}p^{-K_0+h+(r-h)/2}\alpha(X').
 \tag{6}
$$
Append the packet to a maximum stable set in $X'$, removing each hit center once and using the union bound with (5). This applies to every such packet after seeing the panel. It does not sum losses per donor.

**Scope.** The controlling set $L_x$ depends on $x$. A very thin marker channel can send almost all relevant paths through $L_x^c$, or the union $Y$ of a polynomial panel can be extremely small. Even positive $R_Y$ need not exceed $1-\alpha(X')$. These facts prevent (3) or (6) alone from ruling out failure. They also preclude treating the ordinary receipt in (3) as a native bound on the same column law.
