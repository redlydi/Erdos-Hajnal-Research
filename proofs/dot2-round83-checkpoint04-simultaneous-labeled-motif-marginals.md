# R83 CP04 — simultaneous designated-role motif marginals without stationarity assumption

Status: PROVEN quantitative fixed-motif law on a measured viable physical stock. Extends Dot1 R98 CP01 96793e485fa6e0fee6231fd85f2b252f3a3c6134 and Dot3 R195 b23753fece1132a4cf540596b75f16ef49f0ff28 (only the original-R35 tariff construction imported). Does not assume graph-theoretic roles transitive. All original required signs on the actual copy; no cross signs between unrelated branches inferred.

Let F be a fixed nontrivial EH-certified graph, f=|F|, with actual original physical tariff 0<ell(x)<=1 such that every F-free actual stock has total ell<=1. R98 constructs ell=(uv)^k/C_F from a proper predecessor EH certificate. On the fixed genuine physical stock let rho be an actual probability, satisfying 2rho_x/(epsilon ell_x)<=1 (epsilon below). For nonempty actual subset S of <=f distinct labels use the original budget

B(S)=min_{x in S}ell_x prod_{x in S}rho_x/ell_x.

This budget counts aggregate incidences across ALL labeled embeddings containing S. For fixed 0<delta<1/2, a=delta/(4f), N=ceil(4f/delta+1)^f, epsilon=delta/(4N), define H=16(2^f-1)(3^f-1)/(delta epsilon^f). There is one nonnegative law Gamma of mass >=1-delta on actual LABELED induced F embeddings, with EVERY designated graph-role marginal <=rho and every actual subset incidence <=H B(S).

## Finite LP proof

Maximize total actual labeled-copy mass with the stated individual role and subset budgets. Dual has nonnegative a_{j,x}, t_S, constraints

sum_j a_{j,x_j}+sum_{empty!=S subset {x_1,...,x_f}}t_S >=1

on every literal labeled F copy, objective sum_x rho_x sum_j a_{j,x}+H sum_S B(S)t_S. If optimum <1-delta, choose such dual. Write c(x)=sum_j a_{j,x}; mass of G={x:c(x)<=1-delta/2} at least delta/(2-delta)>=delta/2 by Markov. On G all coordinates a_{j,x} in [0,1]. Partition by their f-dimensional grid of mesh a, at most N cells. One actual U has rho mass r>=delta/(2N)>epsilon. Any labeled F in U (every actual isomorphism labeling allowed) has sum_j a_{j,x_j} <=1-delta/2+f a<=1-delta/4 because each coordinate differs from fixed reference x in same U by at most a. Consequently every actual F-set in U contains a marked subset t_S>=delta/[4(2^f-1)].

R98 residual witness theorem on real U: by original tariff and 2rho/(epsilon ell)<=1, there is genuine F-set packing of mass >=r^f/(3^f-1) with original subset capacities B. The theorem is proved by independent tariff sampling and one actual minimum tariff deletion per dual-marked subset; no general EH of H is used. Union bound over marked subsets gives packing mass <=[4(2^f-1)/delta]sum B t < epsilon^f/[4(3^f-1)], contradiction. The dual proof counts every actual subset once, not copies of it per role. Finite LP therefore gives Gamma.

## Prescribed nontransitive roles and actual history update

In a genuine old legal history law P, suppose each good fixed frozen-history conditional rho on a particular actual role has the above measured tariff condition. For prescribed root role j of motif F, define the kernel from actual old x as Gamma(labeled copy with x_j=x)/rho_x (zero if rho_x=0). This is a true sub-Markov kernel since role j marginal<=rho; integrating against old rho yields Gamma. Choosing ANY prescribed next graph-theoretic slot k gives endpoint marginal<=rho, not necessarily equal, and does not require role transitivity. For a fixed extra actual subset S disjoint from x, conditional incidence<=H B(S union {x})/rho_x<=H prod_{y in S}rho_y/ell_y. No denominator involving retained fiber mass. Original guards hold on every motif label because it lies in that same actual legal cofiber, and labels inside each motif distinct.

For a fixed finite branching update sequence, current state sublaw dominated by original P (not renormalized), so each complete good update loses <=delta times original total state mass, plus measured original bad-history mass; all old/future root slot choices remain dominated by the SAME P. Sum these losses over the fixed schedule. Additional subset caps compose under actual conditional kernels as usual and cover physical collisions by uniform atom-power. Unrequired cross signs between unrelated branches are NOT implied by this. This provides a reusable labeled root extension even for nontransitive F, whereas exact designated-root CP01 does not assert reusable nonroot marginals.

If source roles have different actual priors but share a common submeasure of positive mass b, the same statement applied to the normalized common submeasure and scaled by b yields mass >=b(1-delta), all designated marginal upper bounds, under its measured tariff condition. It makes no claim when their common support is empty or the old fibers are atomic.

In original hard R35 upper rho<=p^A m^(1-gs) and ell>=const K^k m^(ks), epsilon is a fixed polynomial in delta=p^-C for fixed f. Thus floor condition holds on measured viable conditional stocks late, and all extra subset incidence caps fixed atom-power. The first absent edge between arbitrary different banks is not derived by this procedure. No general cyclic closure.
