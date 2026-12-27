# R292d — Spend the source atom-power allowance in the payer retention probability

**PROVED, PARTIAL.** R292b used a retention probability depending on the target atom alone. The following correction is important at unequal ancient ages: the source AP budget can fund a MUCH larger target mask while retaining the same full pair cap. Together with R292c it gives an explicit window where a masked activation argument is not already ruled out, and pinpoints why the comparable-age case needs a different mechanism.

## 1. Optimal deterministic retention tariff from actual prices

Keep precisely R292b's original graph, w, two real banks, allowed compatible-set-removing edit, active d_x, inverse-probability payer weights and payer extraction. Fix desired AP exponent 1-Bs with B>=1, Bs<1/2, and coefficient L>0. Define measured source budget
    C_X = min_{x in X} (m_x^(1-Bs) w_x/d_x).
For each y choose
    **q_y = min(1,L C_X m_y^(1-Bs)).**                   (292.9)
Then the proof of (292.3) applies literally and gives
    Q(x,y) <= (d_x/w_x) q_y <= L (m_x m_y)^(1-Bs).
The full-law mass is still exactly E_T sum b_T and all original marginal caps are those of R292b. In particular with d_x<=D m_x, source max atom M_X=max_X m_x, old price floor w_x>=K m_x^s, one has
    C_X >= (K/D) M_X^(-(B-1)s).
A usable explicit choice is q_y=min(1,(LK/D) M_X^(-(B-1)s) m_y^(1-Bs)). No comparison of individual ages is assumed. The actual C_X can be larger, in which case retain the measured improved tariff. All subjective source costs remain in the d/m comparison. If d_x<=D m_x^(1-B0s), replace B-1 by B-B0-1 and require B>=B0+1 for the max-atom lower bound.

This does NOT guarantee activation. It is an exact deterministic correction to the allowable mask probability; one must not impose the older q_y<=L m_y^(1-Bs) when the source has large atom-power slack. Independent masks with the improved probabilities still satisfy the exact baseline dual LP (292.6).

## 2. First unavoidable age window

For clarity take actual equal-atom grades m_x=a on X, m_y=b on Y, d_x<=D m_x, old lower price K m^s. Write A=ln(1/a), T=ln(1/b), and choose the explicit lower-bound tariff q=min(1,(LK/D) a^(-(B-1)s)b^(1-Bs)). The refinement (292.7) and L(lambda)<=D K^-1 m(X)a^-s give
    E compensated activation <= D K^-1 m(X)a^-s (q + m(Y)q^2/b).
Without claiming a lower bound, note if L,D,K^-1 polynomial, hard tiny b and
    (2B-1)s A <= (1-2Bs-delta) T
for any fixed delta>0, BOTH terms are p^-omega. For the second term plug q<= (LK/D) a^(-(B-1)s)b^(1-Bs) to obtain the age factor
    exp((2B-1)s A -(1-2Bs)T) <= exp(-delta T).
For the first term the factor is exp(Bs A -(1-Bs)T), also at most exp(-delta' T), where delta' can be taken delta/2 for B>=1: Bs A <= [B/(2B-1)](1-2Bs-delta) T <= (1-2Bs-delta) T. Thus no polynomial expected activation is possible in that range FOR THIS explicit lower-bound retention tariff (larger actual C_X must be audited by (292.7) with its measured value). This includes comparable ages as a special case. It does not depend on weak-cut support size or H.

In contrast, an actual given weak law with unaries <=D0 m_x^(1-B0s), D0 m_y^(1-B0s), already obeys a full pair AP cap D0 (ab)^(1-Bs) on this grade whenever
    (B-B0)s A >= (1-Bs)T,
by the single source marginal bound (or the symmetric age-reversed condition from the other unary). Take B>B0. Hence for B0=0 and large fixed B, the first genuinely unresolved asymmetric age range for this corrected mask approach is approximately
    1/(2B) <= s A/T < 1/B.
For literal finite intervals use their actual min/max ages in the inequalities, not a single approximate representative. Outside the high-age end the existing weak law is paid already; below the low-age end the RP activation strategy is too sparse at its explicit tariff. This is a meaningful restriction, not a claim that the residual age interval will activate. The larger measured C_X can shift its lower boundary; the exact criterion is (292.7).

## 3. Comparison with unamended mask route and remaining gap

With the old q=b^(1-Bs) tariff from R292b, activation upper bound suppresses all intermediate ages s A/T<1-o(1); for B>B0+2, the entire grade range where the given weak law is not already paid by its unaries lies inside that suppression range. Thus simply repeating target-only masks cannot use the ancient asymmetry to close the two-bank gate. Spending the source AP allowance in q as (292.9) opens a nontrivial intermediate-age target. It does not create mass, and it does not solve comparable ages or all-age mixing of exact banks.

The hard optimizer forcing step is now an actual explicit LP failure question in the intermediate-age window: find a permitted source tilt/edit for which the baseline dual face cannot obey the compensated caps on a sufficient fraction of the actual payer masks. No proof that such a tilt/edit must exist for all fixed H; no transfer of optimizer or false global closure. No Lean/new agents. NRW OPEN.
