# R305d — strengthen the intermediate-age obstruction to truly optimal fixed-prior old prices

**PROVEN.** R305's actual fixed-F-free shared-mask example survives genuine unrestricted old fixed-prior log-price optimization, both true saturated stable/clique packet laws, all-vertex old singleton floors on a selected actual carrier, positive LOG and the hard R35 scales. It still explicitly violates unrestricted proper-support optimization and does not assert exact full-prior Euler. This refines, rather than removes, the distinction from a true original full owner.

## 1. Uniform weak unary law and scale choice

Start with the exact AMS bipartite graph D of R305 on equal N shores, with missing mask Z at most N^(2-delta) and <=N^(1+epsilon) induced matchings. Rather than merely discard small matchings, divide every induced matching into chunks of common length ell=floor(N^(1-2epsilon)), discard the remainder. The removed edges total <=N^(2-epsilon); original Z is unchanged. The retained graph D' has (1-o(1))N^2 edges partitioned into t=|E(D')|/ell=(1+o(1))N^(1+2epsilon) equal actual induced matchings.

Set epsilon->0, s=o(min(epsilon,delta)), xi=sqrt(s), a=3epsilon/s, R=ceil(N^a/t), M=tR approximately N^a. Use R301 external C7-free homogeneous-hard stocks inside each physical bank of sizes M,N,N. Take the allowed N so extraordinarily large at each fixed epsilon,s,delta that ANY of these banks has product of ordinary homogeneous numbers <=N^(s^2) (possible since 2(log M)^0.99=o(log N) for fixed a). Also require s^3 log N/log(1/s)->infinity. Define k=ceil(N^(s^2)), and let G be the disjoint union of k copies of the exact R305 graph S, now with equal matching chunks and R actual history vertices per chunk. Original reference m assigns 1/k mass to each component, 1/3 of that to each bank of a component, and is uniform within each bank. Thus old atom m_i=1/(3k n_i), where n_i=N or M. All graph signs and fixed forbidden F=C7[C7[C7]] argument are as in R305.

Original weak W chooses a retained auxiliary matching edge uniformly and one of its R literal history copies uniformly, in the first component. Every history h has probability EXACTLY 1/M; W_HX,W_HY<=1/(M ell), W_XY<=2/N^2, endpoint unaries <=2/N. In particular every singleton unary of W is <=6k times the respective OLD m_i (history singleton uses equality). Proper AP caps with B=1 and D polynomial in k hold exactly as in R305, now using M^s>=N^(3epsilon) to absorb the N^(2epsilon) factor of the two history+endpoint faces.

## 2. Selecting an actual carrier without sacrificing the weak law

For each bank i let alpha_i,omega_i denote its ordinary homogeneous numbers. The following constant bankwise prices are feasible on the whole actual graph:
    u0(x)=1/(3k alpha_i),   v0(x)=1/(3 omega_i)   (x in bank i).
Indeed a stable set splits across 3k banks, taking at most alpha_i in each; a clique lies in one actual component and splits across its three banks, taking at most omega_i each. Thus t0=u0v0>=1/(9k N^(s^2)). No assumption about cross-bank homogeneity is used in this feasibility bound.

Let S' vary over actual subsets invariant under permutations of the k identical components (the corresponding physical vertex labels are carried along by each graph automorphism). Include empty support with value zero. With original m FIXED, maximize
    Phi(S') = max_{u,v feasible on G[S']}
                  sum_{i in S'} m_i [log(u_i v_i)+(s/2)log(1/m_i)].

The family of supports is finite; each nonempty fixed-support maximization attains a finite value with strictly positive prices, by upper semicontinuity/strict concavity on the unit-budget feasible polytopes. At fixed support both independent price maximizers are unique and respect the component-permutation symmetry. The maximizer over supports is nonempty because the full-support feasible u0,v0 give positive Phi for late s: their total log-price cost is at most B0=log(9k)+s^2 log N=(2+o(1))s^2 log N, whereas the entropy subsidy is at least (s/2)log(3kN).

Write V' for a maximizing symmetric actual support, u*,v* for its positive fixed-prior price maximizers, e=m(V minus V'), and m'=m|V'/(1-e) the actual resulting original probability. Comparing the full-support feasible baseline to the upper bound log(u*v*)<=0 on the selected support yields
    (s/2) sum_{removed i} m_i log(1/m_i) <= B0,
so
    e <= 2 B0/[s log(3kN)] = O(s)=o(1).

Every surviving original price product t_i=u*_i v*_i satisfies t_i>=m_i^(s/2): otherwise its bracket in Phi is strictly negative. By symmetry the entire orbit of corresponding labels in the k components has the same negative bracket. Remove that entire orbit (allowed invariant support), retain the other feasible prices, and strictly increase the objective, a contradiction. This is a true physical support restriction, not deleting records while changing reference on the retained old vertex prices.

Because m' is a scalar normalization of the fixed positive m restricted to V', the price-maximization optima are also the genuine unrestricted fixed-prior optima for m'. Their old rank budgets are saturated (else scaling the price up improves the log objective), and the KKT cone of actual saturated witnesses gives actual packet laws u*_i Pr(i in I)=m'_i=v*_i Pr(i in C), as in R302b. In particular m'_i<=u*_i,v*_i<=1 and both original weighted ranks are one. There is NO assertion of unrestricted optimization in prior m', just exact fixed-prior price optimization.

Late t_i>=m_i^(s/2)>= (m'_i)^s (since sqrt(m_i)<=1-e). Therefore the required all-vertex singleton floor t_i>=K (m'_i)^s holds for K=exp(-xi)p^-xi, after defining the actual p below.

## 3. True original hard scales and positive LOG on selected support

Component invariance gives each surviving component m'-mass 1/k. The mass of each surviving bank of a component is at least (1/3-e)/(k(1-e))>=1/(4k) late, because the total removed old mass per component is e/k. As actual X-Y is complete, the maximum red open row mass is between 1/(4k) and 1/k. The complement row maximum is at least 1-1/k. The largest m' atom is at most 1/[(1-e)3kN]. Hence p=1/y of the actual selected original carrier lies in [k,4k], s,xi,s/xi tend to zero, M_max^s<=p^{-2} eventually, and s log p/log(1/s)->infinity by our choice of N. No spurious radius parameter is introduced.

Its actual score at the true optimal fixed-prior old prices is positive:
    LOG(V',m';u*,v*) =
       s H(m') + E_{m'} log(t) + xi log p
       >= (s/2) E_{m'} log(1/m_i) + s log(1-e) + xi log p >0
late, since H(m')=E_{m'}log(1/m_i)+log(1-e). Thus all claimed hard original numerical properties are valid.

## 4. Keep almost all genuine W and preserve the obstruction

Trim W on the first actual component by deleting records whose history or either endpoint was removed. Because each original W singleton is dominated by 6k times original m, and removed m per component equals e/k, the total removed W mass is <=18e=O(s) by union bound. The surviving true weak law has mass 1-o(1); normalize by this factor if desired. All proper AP ceilings persist up to a bounded multiplier with respect to the actual selected original m', since m'_i>=m_i. Its physical conditional banks are precisely the original matching endpoints intersected with surviving X,Y, and history guards are those of the surviving real h. Each conditional pair graph is still COMPLETE, so its genuine matching moment is <=1 (any fixed r); this is the local norm on these actual prescribed cuts, not an assertion for every unrelated cut of the F-free graph.

Every legal diagonal record count is still <=MN and every legal foreign record still projects to the same global Z. With current actual m'<=2m, the R305 diagonal cap and foreign XY cap estimates differ by at most fixed constants. For any fixed output AP exponent B and polynomial multiplier p^C, their total masses are at most
    O(1)p^C N^(-1+3B epsilon+2Bs+o(1)),
    O(1)p^C N^(-delta+2Bs),
respectively. Both are p^{-omega(1)}, since log p=(s^2+o(s^2))log N, s=o(delta), epsilon->0. Thus raw FULL-record and XY proper-face ceilings cannot simultaneously carry polynomial mass even with these true original saturated packet laws and all-vertex old floors. The intermediate ages of surviving records persist: history age/current endpoint age tends to infinity, s times history age / total endpoint age tends to zero (m' changes ages only by log(1-e)=o(1)).

## 5. Exact full-optimizer limitation

An actual single surviving component A has original alpha_{u*}(A)=1/k (stable ranks add over components, equality by symmetry), omega_{v*}(A)=1 (clique max over symmetric components). Normalize real u* -> k u* on A, keep v*, and take m'_A=k m'. Its true radius <=k/p. The exact actual proper score then obeys
    LOG(A,m'_A;ku*,v*) >= LOG(V',m';u*,v*)+(1-s-xi)log k >0.
This explicitly violates full original minimum-order proper-support comparisons. Neither the support subobjective Phi nor exact fixed-prior optimization supplies the full-prior Euler or full global optimization comparisons of R35. No claim has been made to the contrary.

**Precise scope:** an actual F-free physical intermediate-age counterexample to the universal all-face rerouting inference from local matching norm, supplied true proper-face W, positive LOG, hard original scales, all-vertex old floors and genuine old saturated packet laws. It is not necessarily C7-free as a whole; the fixed forbidden target is F. It does NOT settle universal two-bank (no history) NRW or the all-face statement under full original R35 least-support optimization. R305c locates the necessary repair in the shared-mask/global proper-score implication.

The real retained Astra 6.2 MAX lane independently supplied the equal-chunk and symmetric support/log-price repair. Coordinator checked feasibility of baseline weights, removed mass entropy bill, invariance, unrestricted fixed-prior price stationarity, true carrier normalization, retained law mass, physical masks, hard scale, and explicit proper-support violation. No new Lean formalization asserted; the external no-C7 stocks were independently kernel-verified in R301.
