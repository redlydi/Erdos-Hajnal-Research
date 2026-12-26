# CP23. A directional product bound at the actual conflict prices

**PARTIAL for EH.** On the R219 owner we can avoid averaging the two outcomes in [CP22](astra-cp22-directional-contraction.md) when testing one pair. This yields a native, asymmetric estimate and, away from tiny old rows, replaces the entropy coefficient by $s_0$ up to a negligible additive error. The two comparisons use the same old prices. They spend no max-row budget. This is not a statement for R35.

## 1. Two separate trials

Use the summing sign of CP22 for the pair $x,y$. Put $a=m_x\ge b=m_y$, $c=a+b$, $w$ the price in that sign, and $r=w_y/w_x$. Write $L_{y|x}$ for the exterior set of labels conflicting with $y$ but compatible with $x$ in this sign and
$$
 B_y=\sum_{j\in L_{y|x}}m_j\min(1,w_y/w_j),
 \qquad B_x=\sum_{j\in L_{x|y}}m_j\min(1,w_x/w_j).
$$
These are genuine old-price weighted discrepancies, bounded by the corresponding ordinary masses. Let $p=1/d$ be the original energy scale. Define
$$
 q=s+2\xi p M.
$$
If both labels have both old closed masses at least $p^{-L}$ for fixed $L>2$, one may instead take
$$
 q=s_0+(2\xi p+4\tau p^L)M=(1+o(1))s_0 .
$$
The last estimate follows from (15.1): eventually $M\le p^{-1/(2s_0)}$, so $M p^L/s_0\to0$ for every fixed $L$.

For **each** $0<t<1$ both inequalities hold:
$$
 \begin{aligned}
 \eta+c\log(1+tr)+B_y\log(1-t)&\le q c\log(c/a),\\
 \eta+c\log(1+t/r)+B_x\log(1-t)&\le q c\log(c/b).
 \end{aligned}                                               \tag{23.1}
$$
Consider the first trial. Move the entire mass $b$ from $y$ to $x$ and remove $y$. Keep the other price unchanged. Raise $w_x$ to $w_x+t w_y$. At $j\in L_{y|x}$ subtract $t\min(w_j,w_y)$. To see feasibility for a packet through $x$, if it sees any such conflict the total debit on it at $t=1$ either covers $w_y$ or deletes all conflicting labels by their full weights. In the latter case one can insert $y$ into the packet after these deletions. The same insertion works for zero conflicts. Interpolate with the original budget. The log price loss on each exterior label is at most $-\min(1,w_y/w_j)\log(1-t)$ by concavity. Thus the price gain $G$ is at least the two logarithmic terms on the left of (23.1).

Write $f$ for the new density relative to the old prior. Then $B(f,1)=c\log(c/a)$ in CP14 notation. The energy remainder in (14.1) after moving it to the right is at most
$$
 \xi\langle f-1,T(f-1)\rangle\le 2\xi p b^2
$$
by $\log z\le z-1$ and the two changed entries (the quantity is zero if the pair is a positive edge). Dropping both nonnegative divergences and using $c\log(c/a)\ge b$ proves the first formula with the global $q$.

On the good pair use $B(f,R_\sigma f)\ge B(f,1)-2b^2p^L$. In fact all terms of the former outside the two labels are nonnegative, those of the latter vanish there, and at the two labels the difference is bounded below by
$\sum m_i(1-f_i)(R_\sigma f(i)-1)$ using $\log z\le z-1$ on the positive entries. Each row ratio changes by at most $b p^L$, and $\sum m_i|1-f_i|=2b$. Substitution gives the improved $q$. Reverse the transfer, replacing the moved mass $b$ by $a$, to prove the second inequality. No external discrepancy was removed from the prior.

## 2. A product obstruction and a price-sensitive direction

For all sufficiently late owners $0<q<1/4$. We obtain
$$
 \boxed{\ (B_y+q b)(2c+B_x)\ >\ \tfrac1{64}c^2(b/c)^q .\ }   \tag{23.2}
$$
Indeed, if $B_y>c$ it is immediate. Otherwise take $t=1/2$ in the first test. Then $\log(1+r/2)<h=q\log(c/a)+(B_y/c)\log2\le(5/4)\log2<1$. Since $\log(c/a)\le b/a\le 2b/c$ and $e^h-1\le2h$, this gives
$$
 r<8(B_y+qb)/c .
$$
In the second test take $t=1/(2+B_x/c)$. The debit $-(B_x/c)\log(1-t)$ is at most one by $\log(1+u)\le u$. Hence $1/r<e(2+B_x/c)(c/b)^q$. Multiplication proves (23.2) with room.

For example, if the smaller label $y$ has a trace contained in the larger label's trace on the **whole exterior**, then $B_y=0$ and
$$
 B_x> c\big[(c/b)^{1-q}/(64q)-2\big].
$$
In particular exact one-sided nesting requires $c(c/b)^{1-q}<64q(1+2c)$ since $B_x\le1$. With $B_x\le c$ and $q\le1/384$, (23.2) instead gives $B_y>c(b/c)^q/384$, since $qb\le q c(b/c)^q$. Thus even a one-sided conclusion follows in this regime. Both $B$ quantities retain the actual splitter tariff.

For an arbitrary partial exterior test the omitted part must be charged in those same sums. In particular a small private inventory on $S_x$ of a fixed apex does not imply $B_y$ small globally. This distinction prevents a direct declaration of the original strict-overlap LP. The estimate can be used to demand external splitters or to reject a low-cost omitted part, but their simultaneous prescribed signs still require proof.
