# R252d — full R35 lower bound on the exact literal-marker guard comparison

**PROVED scoped obstruction to fixed-k one-replacement pricing, under the actual R35 full original owner.** Parent 53f0b98fd98af372977a8207f13cfdfa3c7638f2. Independent MAX audit continuation, checked below. Unlike R252b this uses the EXACT m_U comparison, not merely its additive upper estimate. It is not a no-go for (252c.3), which can choose a different actual trim. No counterexample to EH.

Let old sparse max row 1/p, M<1/p so the active mixture sigma is supported on actual sparse open-row centers, theta_i=sigma(N(i)), pi_i=p m_i theta_i. E arbitrary real removed stock, e=m(E), z=1-e, delta=pi(E), a=sigma(E). Suppose z>2/p+M and a+delta<1. Averaging over surviving actual active centers, there is some r outside E of old row 1/p with

    p m(N(r) intersect E) <= delta/(1-a),

because sum_r sigma_r p m(N(r) intersect E)=delta. On U the original-sign maximum conditional row is at least (1-delta/(1-a))/(pz) and at most 1/(pz). For any x in U the opposite sign's conditional open row is at least (z-M-1/p)/z, strictly above 1/(pz) by assumption; hence the smaller max row is indeed the original sparse sign. Also y_U is at least this actual sparse conditional maximum, even if a largest atom could affect it. Therefore

    p y_U >= (1-delta/(1-a))/z.

In R35 (2), write EXACTLY at rho=m_U

    z B_U(m_U)=s z ln(1/z)+xi z ln(p y_U)+xi(delta-e)-z eta.

Using z ln(1/z)>=e-e^2 for 0<=e<1 and ln(1-r)>=-r/(1-r) for r<1 yields

    z B_U(m_U) >= s e - t e^2
             - xi delta(a+delta)/(1-a-delta) - z eta.  (252d.1)

Indeed the log term contributes at least xi z ln(1/z)-xi z delta/(1-a-delta). Adding xi(delta-e) cancels the leading xi e and xi delta; bound z<=1 for the remaining negative term. No assumption of sigma=pi=m.

There is also a full-owner upper bound eta<=t/(|V|-1). For each x use proper U=V\{x}, rho=m_U and no price change in (2). The comparison gives 0<=B_U<=c_x/(1-m_x)-eta, c_x=s m_x+xi pi_x. Thus (1-m_x)eta<=c_x. Sum over x. This uses all proper-support comparisons but no change of old weights.

## Typical literal marker trim

Let E be the union of closed neighborhoods of a FIXED finite number k of literal random markers, each marginal <=p^C m, no independence assumed. By sparse original cap e<=k(1/p+M). Dot2 R110 CP04 activity bound delta<=e[1+(1+lambda)ln(1/e)] follows from (2) with old trial and conditional prior, and its exponential tail m{pi_i/m_i>=L}<=exp(-(L-1)/(1+lambda)). Consequently with failure probability <=p^{-A} (any fixed A, constants depending on A,C,k), each marker satisfies sigma(N(i))=theta_i<=O_{A,C,k}(ln p/p); also E_R sigma({i})<=p^C sum_i m_i sigma_i<=p^C M, so except superpoly-small mass its atom sigma_i<=1/p. These give a<=O(ln p/p). All estimates use actual marginal laws only, then union bound, not a product assertion.

In the additional hard regime s ln p >= c ln(1/s) with fixed c>0 and s,xi->0, t/s=O(ln p). On histories with e>=p^{-C'} for fixed C', delta=O(e ln p) and a+delta=O(ln p/p). The two error terms in (252d.1) divided by s e are O(ln p/p)+O(ln^3 p/p)=o(1); eta/(s e)=o(1) from eta bound and M<=p^{-(1-o(1))/s}. Thus

    z B_U(m_U) >= (1-o(1)) s e.                       (252d.2)

This is the actual full-optimizer proper-support comparison at the literal retained m_U prior, even using its true old sparse radius. No claim for arbitrary tilted rho, or prescribed extra D^c with unmeasured sigma(D^c); (252d.1) is quantitative and can include it if measured.

Combine R252b: any price augmentation satisfying the real compatible-test top-k gain restriction, in either sign, has unnormalized log growth at most k times the maximum absolute gain in that sign (or the more exact old matched packet expectation). Thus if the sum of those maxima times fixed k is o(s e), even the EXACT m_U price comparison cannot be violated by this entire class on these typical literal marker-negative trims, regardless of how ancient endpoint prices are or how enormous relative rank gain becomes. Must use collective unbounded actual rank acquisitions, a better chosen real trim (R252c), another reference or variation, or direct physical extraction. This rules out repeating a fixed-size one-replacement layer strategy on the compulsory literal guard, not all original optimizer proof methods. All three barriers and EH OPEN.