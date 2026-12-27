# R114 CP05 — original native surplus diverges on an ordered median cut

Independent audit lane proof; rank lane independent audit PASS; coordinator verified stronger O(1/t) scale and high-price tail. CP03 f4cdc72bdd66679a3369de8453e3b74a816d4eda is strengthened. Exact R35 LOG only. t=s+xi.

## Theorem
On every hard original owner, choose actual disjoint X,Y by an original stable-price median (higher u first, ties broken arbitrarily) with m(X),m(Y)>=1/3, u_x>=u_y on X times Y. Then for an absolute c>0 and sufficiently late hard owners,
sum_{x in X,y in Y,xy red} m_x m_y/max(u_x,u_y) >= c/t.
Also, for an absolute C (e.g. C=512) and late owners,
m{u_x>C t/p} < [(7/8)e^xi]^(1/t).
Neither assertion requires a scale condition relating p,t.

## Fixed nearfull stable witness
Let I be ANY actual stable set with old u(I)>=7/8. For each y outside I with u(N(y) intersect I)<=1/16 and at most k neighbors in I, independently mark all I labels with probability d=1/16. Conditional on all its physical neighbors marked (prob at least 16^-k), expected total old marked rank <=1/16+d<=1/8. Hence probability >=1/2 that actual A, the marked set, has u(A)<=1/4. Such a target is anticomplete to I minus A. For each actual A satisfying this rank bound, the stock B_A outside I anticomplete to I minus A has alpha_u(B_A)<=1-u(I)+u(A)<=3/8 by real stable insertion, so m(B_A)<=[e^xi 3/8]^(1/t). Integrating true marked sets gives
m{y outside I: |N(y) intersect I|<=k, u(N(y) intersect I)<=1/16}
<=2*16^k[e^xi 3/8]^(1/t).
The complementary exceptional high neighbor old rank set has ordinary mass <=16/p since E_{y~m} u(N(y) intersect I)<=u(I)/p. Choose k=floor(1/(64t)); the first bound is exp(-c0/t) for a fixed c0>0. Thus all but 16/p+exp(-c0/t)+m(I)=o(1) mass sees at least k actual neighbors in I. The m(I) term is p^(-omega) from the old singleton floor. This simultaneously applies without any cardinality bound on I or maximum atom-age conditioning.

## Measured ordered shores
R35 full proper-support price dual on actual X with prior m|X gives B_X<=xi+t log 3, since its real sparse row/atom radius <=1/(p m(X)). The stable price gain alone is bounded by B_X because the clique-price gain is nonnegative. Exact variational dual (R35 Theorem 1/one-support case) therefore provides a true random stable witness on X whose expected weighted inclusion r_i has D(mu_X||r)<=B_X. Complete by cemetery and use Pinsker, then thin each physical label independently to weighted inclusion min(r_i,mu_X(i)). The resulting exact actual stable set law has old incidence dominated by mu_X, and expected rank >=1-O(sqrt(t)). Hence u(I)>=7/8 with probability 1-o(1). Since Y disjoint from every such I, the preceding real-neighbor estimate implies E_I sum_{y in Y}m_y |N(y) intersect I| >= (1-o(1)) k m(Y). On X,Y the actual native denominator is u_x, so incidence domination gives
sum_{x in X,y in Y,xy red} m_x m_y/u_x
>=m(X) E_I sum_{y in Y} m_y |N(y) intersect I|
>=c/t.
This is the same actual median cut, not a separately optimized graph or a changed prior in the conclusion.

## High old price tail
If the actual stock X_a={x:u_x>a} has mass >=[(7/8)e^xi]^(1/t), (3) gives an actual stable I within it of u(I)>=7/8. It contains at most 1/a physical labels. By the fixed witness result, sum_y m_y |N(y) intersect I| >= k(1-o(1)), while open sparse rows upper bound it by |I|/p<=1/(ap). For a=C t/p, C=512 is impossible late (k asymptotic 1/(64t)). This proves the claimed tail. No step assumes either s log p small or a polynomial lower bound on 1/s.

## Consequence and scope
CP02's low-excess exact physical synchronization cannot hold for a typical original ensemble by merely averaging the native pair tariffs. The original owner forces actually measured surplus diverging as 1/t even across the ordered median. High surplus still does not determine the target sign at an arbitrary pinned root. The next missing inference is to exclude unusable/dead tariff from same-history return using full original optimization, or convert the measured surplus into a particular required joint mixed motif. Independent rank lane also found that stationary exact Hall may be unique in a triangular two-shore relation despite unbounded raw surplus in weakened fixtures; not a hard R35 counterexample.
