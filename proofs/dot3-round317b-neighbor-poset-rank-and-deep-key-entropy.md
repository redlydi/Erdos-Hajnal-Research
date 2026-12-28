# R317b — true neighbor comparability rank budget, high-agreement stock, and deep-key entropy filter

**PROVEN.** A new original-weight global budget for all actual agreement-neighbor groups of every physical pivot, and its application to the saturated lower-key residual. A separate hereditary rank moment proves that a true selected owner's descending matching must cover almost everything at agreement stages of order at least 1/s: the minimal-stage shortcut is impossible for that descending algorithm. The weighted deep-key filter gives an exact conditional actual cold-cut criterion and a tunable residual-area bound. It does not force the needed entropy bound.

## 1. Actual agreement groups form a comparability quotient in each neighborhood

Fix any physical x of a true Special owner and define its actual sparse neighbor groups
    N_T(x)={z: z Special to x, agree(x,z)=T}.
Take distinct nonempty T,T'. For z in N_T and z' in N_T', if z,z' are sparse adjacent, the genuine sparse triangle x,z,z' satisfies CondOne of the pinned source: its three agreement sets are ordered, so T,T' must be comparable. Conversely if T,T' are strictly comparable and z,z' were dense-adjacent (not sparse), CondTwo for these two actual common neighbors of x forbids their strictly comparable agreement sets. Thus cross between the two whole true groups is COMPLETE sparse precisely when T,T' are comparable, and otherwise ANTICOMPLETE sparse. This holds for ALL actual vertices inside the two groups; no claim about the inner graphs is required.

For any actual subsets U_T⊆N_T let a_T=alpha_u(U_T), b_T=omega_v(U_T) with original prices in the actual sparse orientation. Write A=alpha_u(union U_T), B=omega_v(union U_T). For every antichain of index sets, sum a_T<=A by actual anticomplete stable unions; for every chain, sum b_T<=B by actual complete clique unions. Weighted Dilworth then implies sum a_T b_T<=AB. For explicit proof normalize by A (zero case trivial), replace each poset element by floor(N a_T/A) mutually incomparable copies with the same cross comparabilities; maximum antichain size<=N, so Dilworth partitions them into at most N chains. Each copy-chain counts at most B of b-weights. Divide by N and take the limit. No perfectness of the physical inner groups is being assumed.

Thus for these original rank products P,
    sum_T P(U_T) <= P(union U_T) <=1.                      (317b.1)
If the groups consist of actual common sparse neighbors of an own sparse matched pair (x,y), the last upper bound improves to 1−v_x−v_y, since a clique packet may actually join both real endpoints. By R35's hereditary old price floor P(U_T)>=K μ(U_T)^s, this gives the genuine pivot-local mass budget
    sum_T μ(U_T)^s <=1/K.                                (317b.2)
For example actual type groups of mass <=b contribute in total <=K^-1 b^(1−s). This is an absolute price-powered bound on fragmentation of real sparse neighborhoods, not a product count of nominal types. It provides concentration of the actual agreement subset at a broad-degree pivot, but does not force a broad pivot into arbitrary prescribed banks with a concentrated weak law.

## 2. A low maximum-agreement stock is AP-negligible

If all actual sparse edges on an induced stock U have agreement cardinal <=k_* (>=9), every neighbor of x lies in one of <=binom(d,9) actual nine-coordinate value fibers. In each such fiber R315b's rank-product bound applies with residual depth r=k_*−9 (the proof only uses the actual upper maximum agreement). For Q=alpha(U)omega(U) (unweighted), the max degree within U is therefore <=binom(d,9)(r+1)d^r Q^(r+1). Greedy stable-set extraction gives
    |U| <= D_{k_*} (alpha(U)omega(U))^(k_*−7),
    log D_{k_*}=O(k_* log(d+2)).                           (317b.3)
If no sparse edges the bound holds trivially. This is hereditary over U since the actual maximum bound is inherited. As in R315b §4, dyadically group old stable price u on labels t_x>=z, obtaining alpha omega<=2/z per grade. Thus for q=k_*−6 the true old moment sum_{x∈U} t_x^q has bound with logarithm O(k_* log(d+2)+log(k_*+2)) (integrating a one-power gap and the dyadic log). Here U may be any actual stock, not a special fixed coordinate fiber.

Use the actual weak-EH ancient cutoff R307e: with negligible younger AP mass, every retained label has log1/m>=gamma_H/s². The same moment bound is valid on that actual ancient subset. If k_*=O(1/s), fixed B>=0 and fixed delta>0 satisfy
    (B+k_*−6)s <=1−delta,
then sum_{x∈U} m_x^(1−Bs)<=p^−omega(1). Indeed on ancient labels m^(1−Bs)<=K^-q t_x^q m^(1−(B+q)s); the log moment prefactor O(k_* log d) is o(s^-2) for the selected s=Theta(1/a), and q log1/K is O(xi) times the minimum actual ancient age by the hard p/M bound. The AP-negligible younger contribution follows directly from R307e. No comparison of old prices on different graphs.

Hence in a true selected hard owner, after actual descending greedy matching has exhausted stages with agreement >k_*, the remaining graph in each ordinary dyadic grade is AP-negligible at any fixed B satisfying the displayed strict slack. The uniform estimate can be summed across the p^o(1) grades of this selected owner. In particular with B=0 and k_* near (1−delta)/s, the high-agreement stages cover all but p^−omega(1) old μ. This rules out the R315b minimum/bounded-stage AP-mass shortcut for THE DESCENDING GREEDY algorithm on these true owners. It does not assert minimum-agreement or type-cap-minimum matching has the same distribution; those are different actual optimizations. This is a genuine limitation of that conditional cold-cut route, not a limitation of NRW itself.

## 3. Exact deep-key entropy filter

Use the stage stock of R316b's per-key capped actual minimum-agreement matching, after once selecting one record per own key and three-color isolation. There are N genuine disjoint records on one near-uniform grade, both endpoint masses in (h/2,h], with one common agreement cardinality and polynomial AP stock. Every actual foreign sparse pair is a complete connection between two physical pairs, of a strict lower type and a saturated literal lower key. Let E_deep be any chosen registry of the reachable saturated lower keys (e.g. all those not shallow in the sense of R315c). For K in this registry, with its coordinate set T and values and lower maps, I_K is the set of selected record indices whose own agreement strictly contains T and whose two endpoints belong to this same actual key and same base label at T. The latter follows from the actual own-pair proper-lower map equality; both endpoints have the same T-base. A record determines at most one such key for each given T. Put g_K=|I_K|/N and let pi_K be the empirical distribution of actual base labels of the records in I_K. Empty groups can be omitted.

Independently for each deep key choose one base label with law pi_K. Retain a record ONLY if its own base equals the chosen base for every deep key membership. This deletes physical records, not edges in the graph. The expected retained proportion is at least
    exp[− E_key],   E_key=sum_K g_K H(pi_K),                (317b.4)
by the product survival probability for a fixed actual index and Jensen over uniform record indices. Every retained foreign sparse edge of a deep key would have two DIFFERENT bases in that actual same key, so none survive. All shallow foreign pairs retain their exact prior raw row-count bound. Thus if
    E_key=O(s log(1/h)+log p),
the retained stock is still AP-large (fixed exponent) and the original full-legal actual cross cut is superpolynomially cold at every fixed raw AP exponent, by the shallow residual bound of R315c/R316b. This is a conditional TRUE full-owner NRW counterexample, including cases with very many deep keys but small weighted entropy. In particular bounded average number of deep memberships per record suffices, since actual representatives one per base form a genuine sparse clique and so log(#bases)<=log(1/K)+s log(2/h)=O(s log(1/h)) at the hard age scale. No assumption of independence of original graph events was made; the independent choices are only the real label restriction mechanism.

## 4. Exact old-rank bound for that entropy versus residual tradeoff

For each i∈I_K, the actual endpoints of the records with a different base in I_K are all sparse common neighbors of its two actual endpoints, of precisely agreement T. This follows from the true exact-S/key multipartite property. Their original mass is at least h N g_K (1−pi_K(base_i)), since every record has two labels of atom >h/2. For fixed i these groups have DISTINCT T and are disjoint, and the actual comparability quotient of §1 applies. Let
    F_s(pi)=sum_b pi_b (1−pi_b)^s.
Apply (317b.2) and average over the real record indices. With h N the original scale of the entire chosen stock one obtains the exact measured inequality
    K (h N)^s sum_K g_K^(1+s) F_s(pi_K) <=1.               (317b.5)
This uses original inherited ranks on actual common-neighbor groups and no old-weight transfer to a new quotient.

For any distribution on <=L_base base labels and s<1, an elementary entropy estimate is
    H(pi)<=2[1+ln L_base+1/(e_math(1−s))] F_s(pi).
Indeed let delta=1−max pi. If delta<=1/2, F_s>=delta^s/2 and H<=delta(1+ln(1/delta)+ln L_base), use delta^(1−s) ln1/delta<=1/(e(1−s)); otherwise F_s>=1/2 and H<=ln L_base. Thus filtering deep keys only with g_K>=gamma costs at most
    E_heavy <= 2[1+ln L_base+1/(e_math(1−s))]
                     / [K (h N)^s gamma^s].                (317b.6)
Here L_base<=K^-1(h/2)^−s by the original clique price. The survival proportion follows from (317b.4) for that chosen registry.

The other (unfiltered) deep keys have g_K<gamma. For a real pivot record the old neighbor mass in any such group is at most 2hN gamma. Applying the same actual pivot rank sum to these smaller groups gives total mass <=K^-1(2hN gamma)^(1−s). Since each target atom exceeds h/2, total residual foreign row count is at most (2/h) times that bound. Summing over at most N surviving source rows gives raw AP area from the remaining deep keys, at any fixed exponent B' and polynomial multiplier p^C, at most
    O(p^C K^-1 (hN)^(2−s) gamma^(1−s) h^(−2B's)).         (317b.7)
The other shallow-key area and own-pair diagonal are as in R316b. Equations (317b.6)–(317b.7) are an explicit same-owner entropy/residual-area tradeoff without assuming a bounded number of reachable lower sets. They do NOT force a choice gamma which both incurs only fixed AP exponent loss AND makes the entire raw area superpolynomially small for ALL fixed allowed exponents. In particular making gamma very small charges gamma^-s in (317b.6). Do not combine the raw area bound at tiny gamma with the stock mass guarantee at a different large gamma.

## 5. Status / audit

Actual retained Astra 6.2 MAX lane independently verified the comparability cross-sign rule and weighted product invoice, the hereditary max-agreement rank/moment exponent and the aggregate descending-stage consequence, the deep-key base selection and old-price entropy scale. Coordinator checked the exact averaging in (317b.5) and elementary entropy/mass and residual tradeoff inequalities. No new Lean build asserted.

Together with R317 the following approaches are now rigorously separated: an ancient sufficiently concentrated one-coordinate lower-slot code would give a genuine cold cut; a bounded-depth shallow saturated registry or fixed AP-budget deep entropy filter would also give one. But the full optimizer's weak lower-age floor and local comparability budgets have not forced those conditions. A direct polynomial native law on arbitrary fixed banks is likewise not proved. Universal Narrow-Role Width remains OPEN; general EH independently refuted.
