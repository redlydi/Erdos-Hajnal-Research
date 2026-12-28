# R307 — exact original score-gap gate for the intermediate history age

**PROVEN.** A direct consequence of full R35 proper-support comparison and exact Euler bounds the oldest actual atom in terms of the TRUE positive optimal score eta, without imposing any atom comparability assumption. It gives a complete all-face upgrade for the already certified signs whenever eta has a specified margin in the original hard scale. This does not establish that the margin holds in a general positive least-support owner; that is the precise new condition.

## 1. Exact deletion comparison in the original LOG owner

Use R35 §1 notation on the actual original owner V,m,u,v with score eta>0, y_V(m)=1/p and all original sparse open row masses <=1/p. Put t=s+xi (here t is the coefficient; old individual price products are written u_i v_i). The original active-row probability mixture theta satisfies

    s log(1/m_i)+log(u_i v_i)=eta-xi log p+xi(p theta_i-1),
    E_m theta=1/p.

Define the ACTUAL probability pi_i=p m_i theta_i (theta is the original mixture of singleton and real active rows; 0<=theta_i<=1). For a real nonempty deletion U with proper nonempty complement T, write e=m(U) in (0,1). Keep the original prices u,v on T (still feasible) and take the actual conditional prior m_T=m|T/(1-e). The actual new radius satisfies y_T(m_T)<=1/[p(1-e)] since the original sparse row and atom upper bounds remain true after restriction and division by 1-e. No local optimizer is assumed.

Average the exact original Euler on T, using the identity H(m_T)=E_{m_T}log(1/m_i)+log(1-e). Then the actual proper comparison with these feasible old prices gives

    0 >= LOG(T,m_T;u,v)
      >= eta + (s+xi)log(1-e) + xi(e-pi(U))/(1-e).

Equivalently

    eta(1-e) <= t(1-e) log(1/(1-e)) + xi(pi(U)-e).             (307.1)

This holds for EVERY actual deleted U with nonempty proper complement, not just for small sets. Since (1-e)log(1/(1-e))<=e, it implies the useful weaker bound

    eta(1-e) <= s e + xi pi(U).                               (307.2)

No original rank or entropy term has been moved to a different owner. In particular (307.1) shows the exact score improvement if any U violates its inequality.

## 2. Every original atom has an explicit lower bound

Apply (307.2) to U={i}. Since pi_i=p m_i theta_i<=p m_i,

    eta(1-m_i) <= s m_i + xi pi_i <= (s+xi p) m_i.

Therefore every original atom obeys

    m_i >= eta/(eta+s+xi p).                                 (307.3)

Moreover summing the sharper singleton inequalities before applying pi_i<=p m_i, and using sum pi_i=sum m_i=1, gives

    eta (|V|-1) <= s+xi.                                     (307.4)

This explains why the margin parameter cannot simply be presumed constant or polynomial in p: the original positive least-support optimum itself has an upper bound inverse in cardinality. Nevertheless (307.3) bounds the maximum actual atom age by

    max_i log(1/m_i) <= log(1+(s+xi p)/eta).

Together with the original hard atom upper bound M<=p^{-(1-o(1))/s}, it compares ALL physical atom ages from below and above in terms of the same original eta. In the late hard regime |V|>=2, eta<=s+xi<=1, hence eta+s+xi p<=3p for large p. If for some FIXED A>0

    eta >= p^(-A/s),                                          (307.5)

then uniformly on all actual vertices,

    (1-o(1)) log(p)/s <= log(1/m_i) <= (A+o(1)) log(p)/s.

The upper bound uses log(3p)=(s+o(s)) log(p)/s. If a sequence satisfies (307.5), it necessarily has A at least 1 asymptotically by the original hard atom bound; allowing A+1 in the estimates below covers all finite slack.

## 3. All-face consequence at a margin-controlled original owner

Take any supplied genuine weak law W(h,x,y) with fixed history length j and true original proper AP face caps, actual fixed historical banks and a legal specified sign for which the R301/R303b matching theorem is established. This includes actual edge on C6-free or C7-free original graph (complement-dual sign), with all previous legal-bank qualifications. Under (307.5), for EVERY real record,

    E(h)=sum_{k=1}^j log(1/m(h_k))
       <= j(A+o(1)) log(p)/s
       <= L max(log(1/m_x), log(1/m_y))

for fixed L=2j(A+1) (and L>=1 for empty histories). Thus every record lies in one of the two comparable-age groups of R304e. There is NO residual intermediate group. R304e applies on the original histories and banks, gives true simultaneous AP on all nonempty faces, and mass >=(1-epsilon)(1-2gamma) with explicit multiplier and exponent B_new=max(B+1,B(1+L)+2r) for arbitrary inverse-polynomial trim/error gamma,epsilon.

In particular, for a sequence with failure of polynomial all-face upgrade for a CERTIFIED sign under the stated supplied true-law and proper-face hypotheses, every fixed A eventually must fail (307.5) along the failing subsequence:

    -s log eta / log p -> infinity

in the sense that any bounded subsequence of this quantity would give a successful fixed-parameter all-face gate on that subsequence. This is a genuine necessary original-optimality scale condition for the previously unclosed age obstruction, stronger than simply declaring "arbitrarily ancient atoms possible." It does not cover arbitrary H/sign where the matching norm itself fails, and does not create supplied weak laws.

## 4. Why this is not yet a full solution

Neither (307.1)–(307.4), external EH failure, nor any exact R35 comparison verified in this note gives a positive LOWER bound eta>=p^(-A/s) with A fixed. In fact (307.4) is an upper bound, and care is required not to invert it or replace eta by the score of a DIFFERENT owner. The minimum-positive-order support can sit arbitrarily close to its positivity threshold absent a new theorem. Thus the remaining exact margin question is whether one can guarantee (307.5) under the original quantifiers or prove all-face repair without it. No LOGCARD owner or alternative reference is silently substituted.

The direct deletion calculation and the margin-controlled all-history implication were checked by the coordinator. No Lean formalization asserted; the result uses full original comparisons not present in R302/R305 stationary fixtures. General affirmative EH remains independently kernel-refuted.
