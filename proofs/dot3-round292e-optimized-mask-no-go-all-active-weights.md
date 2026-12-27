# R292e — Optimize over ALL source weights and retention tariffs: a quantitative limitation of the inverse-mask mechanism

**PROVED, PARTIAL.** Strengthens the R292c–d audit, eliminating the artificial assumption d_x<=D m_x and any particular choice of the source price subsidy. The limitation concerns this *mechanism* (the uniform KKT/retention certificate), not the existence of a physical AP law by other means.

## 1. General theorem on actual equal-atom grades

Keep the exact R292b program and its assumptions, allow arbitrary strictly positive d_x and arbitrary independent retention probabilities q_y in (0,1]. For transparent coefficients suppose all actual x in X have m_x=a and all actual y in Y have m_y=b. Let A=ln(1/a), T=ln(1/b), M=m(X), N=m(Y). Fix B>=1, Bs<1/2, L>0. Suppose the chosen tariff is certified by the uniform KKT/retention bound to have full pair AP:
    (d_x/w_x) q_y <= L (ab)^(1-Bs)     for ALL x,y.
This is the actual certificate used in (292.3); we do not require it of a law whose AP cap is established by some different argument.

Write q=max_Y q_y and E=E_T sum_{y in strict payer stock} m_y/q_y. Then the R292b output with full strict payer activation has mass E. Source cap gives
    E <= S/q,      S=L M a^(-Bs) b^(1-Bs).                (292.10)
Indeed source mass <=sum_X d_x/w_x and each such term <= L (ab)^(1-Bs)/q; #X=M/a.

For the baseline dual of R292c, first-order at a^0 versus original feasible w gives
    L(lambda) <= sum_X d_x/a_x^0 <= (sum_X d_x)/min_X w_x
                <= K^-1 a^-s sum_X d_x.
Since w_x<=1, sum_X d_x<=sum_X d_x/w_x <=S/q. Thus (292.7) gives
    E <= K^-1 a^-s (S/q)(q+N q^2/b)
      = K^-1 a^-s S + K^-1 a^-s S N q/b.                (292.11)
No bound on d_x except the actual AP tariff certificate has been used. In particular arbitrary rescaling of the active objective cannot avoid the following optimization.

For positive A0,C0,S, min(S/q,A0+C0 q)<=A0+sqrt(S C0): if q>=sqrt(S/C0) use the first term; otherwise use the second. Here C0=K^-1 a^-s S N/b. Therefore
    **E <= L M [ K^-1 a^(-(B+1)s) b^(1-Bs)
                   + K^-1/2 sqrt(N) a^(-(B+1/2)s) b^(1/2-Bs) ].** (292.12)
As always E<=N independently; all these are upper bounds. This is valid for EVERY collection of source weights and every choice of retention probabilities certifying the uniform AP bound, including choices that depend arbitrarily on the graph before the masks are sampled.

Uniform in the hard regime: if K^-1,L polynomial in p and
    (B+1/2)s A <= (1/2-Bs-delta) T
for fixed delta>0, the second factor is exp(-delta T). The first factor has exponent (B+1)s A -(1-Bs)T, which is <=-delta T for smaller fixed delta at late s (B>=1: (B+1)/(B+1/2)<=4/3). Thus E=p^-omega. In particular comparable atom ages defeat **all** choices of active weights, all compatible-set-removing edits inside X, and all independent payer masks if the AP cap is derived solely from the uniform KKT/retention estimate. Swapping the two shores merely swaps A,T, and is likewise ruled out at comparable ages. No fixed-H structure is required for this method limitation.

## 2. Arbitrary grades and actual source-price costs

There is a useful exact nonuniform version. Let the actual certificate be (d_x/w_x) q_y <= L (m_x m_y)^(1-Bs) for every x,y. Define q*=max_y [q_y/m_y^(1-Bs)], U=sum_X m_x^(1-Bs), w_*=min_X w_x. Then sum_X d_x/w_x <= L U/q*, sum_X d_x<=L U/q*, and L(lambda)<= L U/(q* w_*). Since q_y<=q* m_y^(1-Bs), if M_Y=max_Y m_y then
    E <= min( L U/q*,
              (L U/w_*)[ M_Y^(1-Bs)+ m(Y) q* M_Y^(1-2Bs) ] ).
Optimizing q* as above gives the explicit bound
    **E <= L U [ w_*^-1 M_Y^(1-Bs)
                  + sqrt(m(Y)/w_*) M_Y^(1/2-Bs) ].**     (292.13)
If U and w_* are measured directly this can be sharper than bounding by smallest atom. It is an actual same-bank bound, no hidden grade count. For equal source atom a, U=M a^-Bs and w_*>=K a^s recovers (292.12), even when the target bank is an arbitrary collection with max atom b. Root unaries from the extraction remain exactly bounded as in R292b; if arbitrary d_x is too large to give a polynomial unary AP cap, this only makes the mechanism less applicable, not the upper bound invalid.

Proof of the nonuniform estimate: q_y^2/m_y <= (q*)^2 M_Y^(1-2Bs), max q_y<=q* M_Y^(1-Bs), valid because Bs<1/2. All quantities evaluated on original actual labels. Dropping active-price factors only makes this method bound weaker; it cannot hide a false success.

## 3. What the obstruction excludes and what remains

R292b provides a genuine full-AP law from strict payer activation, but (292.12)-(292.13) now show quantitatively why maximizing inverse-mask activation by changing source weights or using the source age subsidy cannot be a universal all-grade closure. At comparable or moderately asymmetric ages the mechanism is uniformly cold by its own announced certificate, regardless of given weak sign-law mass. At sufficiently asymmetric ages there is a residual potential window; far enough into the asymmetry weak-law unaries themselves furnish AP (R292d). No need to retry the same rare-mask optimization in the cold range. The obstruction does not rule out a sharper physical projection bound that uses actual packet geometry rather than uniform retention, or a wholly different original-score proof. In particular it is NOT a counterexample to the full hard optimizer, NRW or EH.

Exact first open implication remains: from fixed-H absence, positive full least-support R35 and a given actual required-sign weak law, prove polynomial FULL AP on the exact X,Y or a strict allowed original-score gain. The masked LP characterization is now a valid tool only in the quantitatively eligible regime, not the universal missing theorem. No Lean/new agent audit.
