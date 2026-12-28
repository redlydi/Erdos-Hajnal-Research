# R307e — unconditional count-rich age bands from the classical weak EH theorem

**PROVEN.** Removes the 1/s<=p^O(1) proviso from R307c stock extraction. For fixed induced forbidden H, the classical established subpolynomial EH bound forces almost every original AP-paid role into an age at least order 1/s^2. One can then group ages in width 1/s with only a FIXED AP exponent penalty and obtain exponentially rich real stocks with arbitrarily small polynomial loss. This uses the genuine classical lower bound, NOT the refuted general polynomial conjecture.

## 1. Old rank prices force the weak-EH minimum age for paid roles

Fix H. The established Erdős–Hajnal theorem, *Ramsey-type theorems*, Discrete Applied Mathematics 25 (1989), 37–52, https://doi.org/10.1016/0166-218X(89)90045-0 (original PDF https://mathweb.ucsd.edu/~asuk/eh.pdf), implies a fixed c_H>0 such that any H-free graph on n>=2 vertices has homogeneous number at least exp(c_H sqrt(log n)), after shrinking the constant to handle small n. It is also true for n=1 with RHS one. This remains compatible with the external negation of the general polynomial bound.

On the SAME original H-free physical owner, each unit-length atom-age bin [A,A+1) contains N_A actual labels with m_i>=exp(-A-1). Old rank budgets and singleton floor t_i=u_i v_i>=K m_i^s imply u_i,v_i>=K exp(-s(A+1)). Therefore both homogeneous ranks on this bin are at most K^-1 exp(s(A+1)). Apply the classical bound:
    log N_A <= c_H^-2 [s(A+1)+log(1/K)]^2.

Since the hard max atom gives A_min=log(1/M_max)>=(1-o(1))log p/s, xi->0, K=exp(-xi)p^-xi, in all nonempty bins the bracket is at most 3s A for late p (shift the first bin by at most one if needed). Hence
    log N_A <= 9 c_H^-2 s^2 A^2.                             (307e.1)

Choose fixed gamma=c_H^2/100 (or smaller). In bins with A<=2 gamma/s^2 we have log N_A<=A/4, after the harmless small-age convention above. For ANY AP-paid unary rho_i<=p^C m_i^(1-Bs),
    rho(bin A) <= p^C exp[A/4-(1-Bs)A] <=p^C exp(-A/2)
late. Sum over the unit bins from A_min (minus at most one) through gamma/s^2. Their geometric tail is <=O(p^C exp(-A_min/2))=p^(-omega(1)). Thus

    rho{ i : log(1/m_i) <= gamma/s^2 } = p^(-omega(1)).        (307e.2)

No relation 1/s<=p^O(1) was assumed. In particular this holds for the actual original prior rho=m. If A_min already exceeds gamma/s^2 the conclusion is trivial; no invalid use of a lower-age bin occurs.

## 2. Wider ancient bands, with fixed exponent slack and NO 1/s loss

Keep only ages above gamma/s^2. Partition them into actual bands I_j of width 1/s with lower age A_j=gamma/s^2+j/s, j>=0 (endpoint choices immaterial). Every actual atom in the band satisfies
    exp(-A_j-1/s) <= m_i <= exp(-A_j).

Although these are not ordinary factor-two grades, their log-age ratio is at most 1+s/gamma, since 1/s<= (s/gamma) A_j. Thus the spread costs only a FIXED additional exponent O_H(s) on raw atom powers, exactly the scale tolerated by AP.

For fixed D>B,L>0 call a band poor if its cardinal N_j < p^-L exp((1-Ds) A_j). Its total rho mass is at most
    p^(C-L) exp(-(D-B)s A_j).
Sum across the bands (now s A_j advances by one each time):
    rho(union poor bands)
       <= p^(C-L) exp(-(D-B)gamma/s)/(1-exp(-(D-B))).        (307e.3)

There is NO 1/s denominator. Choosing fixed L sufficiently large gives any specified inverse-polynomial loss uniformly. On each remaining good band,
    (1-Ds) A_j-L log p <= log N_j <= A_j+1/s,
and hard atom age lower bound gives log p=O(s A_j) (even for the first partially occupied band, its width 1/s is O(s A_j) and log p->infinity). Therefore
    log N_j=A_j(1+O_H(s))
with fixed constants. Every individual atom actually in that band has log-age A_j(1+O_H(s)). Consequently all good bands supply the count-rich/near-exponential cardinalities required for the conditional construction of R307c, now without a floor on s in terms of p and with a fixed H-dependent AP exponent adjustment for the within-band spread.

For a fixed finite collection of roles of an actual W satisfying old AP unaries, apply (307e.2) and (307e.3) to each true old projection, then union bound. Except an arbitrarily small polynomial loss, ALL its roles belong to these actual ancient rich bands. If W puts polynomial mass in an intermediate ratio regime, select a real surviving record and its oldest history and endpoint bands exactly as in R307c. A band has ordinary mass possibly tiny, but its label count and min/max atoms now satisfy log N=A(1+O_H(s)) and min atom exp[-(1+O_H(s))A], which is all the R307c conditional AMS construction's estimates use. Actual sign density by the old price floors becomes Omega(K exp(-sA-1)) on a band; the extra factor exp(-1) is harmless. The measured AMS-compatible separation/scale condition still has to hold; it is NOT automatically implied by this rich-band theorem.

## 3. Additional necessary eta scale

Since original m puts 1-p^-omega(1) mass on atoms with m_i<=exp(-gamma/s^2), the actual full original cardinality n satisfies
    n >= (1-o(1)) exp(gamma/s^2).
R307's true proper-support margin inequality then gives
    eta <= (s+xi)/(n-1) <= O(s+xi) exp(-gamma/s^2).
This is an UPPER bound, not a way to prove R307's lower-margin hypothesis. In particular if s log p->0, then -s log eta/log p->infinity necessarily, so the R307 fixed-margin route cannot handle that regime. The user-emphasized hard regime has s log p large, where this last observation alone does not determine the margin.

The independent real Astra 6.2 MAX lane discovered the weak-EH age cutoff and geometric wide-band argument. Coordinator checked the published weak bound, old homogeneous price estimate, unit-bin tail, the change to bands of width 1/s, stock counts, and the original eta bound. This is a new unconditional age restriction and extraction lemma; no full two-bank NRW, all-face theorem without the remaining requirements, or positive general EH theorem is claimed.
