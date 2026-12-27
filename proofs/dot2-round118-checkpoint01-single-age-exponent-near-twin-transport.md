# R118 CP01 — single-age-exponent native near-twin transport on a literal frozen chart

**PARTIAL.** Original R35 LOG only. Derived during the six independent full-closure attacks (not an audit lane). Main new input from entropy lane, coordinator checked below. Parent ce564eac5f4c123eaf419636a7a7df057b91eed6. Inputs: Dot1 dfa19976a56bd2c2371dd9d28fc2363740745ecb (R135 CP05), Dot3 b51baf821f878b4708dc46efe9295e22aafb4f97 (R282 frozen-exterior), Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a CP42, Grok 02608ab3b22116892de8d1c510f055d47477b3f9; Astra62 NRW2 3e101fdc0ed861179b51e811fae1ea9db22dea47 (actual phase entropy). Uses R116 CP02 7b86bc8d43e7cb58b758f4ded7fe196d0bba2979 and R117 CP03–05, but replaces the latter's two-epsilon cold-peeling cost by a single exponent in the LITERAL no-overlap case. This is not a solution of arbitrary pinned cycles.

## 1. Statement

Let an actual chart Y have probability sigma <= a^{-C} m, 0<a<=p^{-1/2}, u_x<=a on Y, and fix actual physical D and donor weights c_d>=0, sum c_d<=1. S_x=N_red(x) intersect D. Assume c(S_x)>=u_x/2 on Y. Assume LITERAL no-overlap: for each x, the sets S_x intersect S_y for actual distinct BLUE companions y in Y form a chain under inclusion. This is the actual no-apex condition of R116 CP02 with the common q and marker-marker chord free (when D is the original SAT I). It is stronger than the failure of *funded* overlap in R117 CP03. Do not silently substitute D=V.

For any fixed A>=0, J>0, E>0, set eps_x=a^J m_x^{As}, delta=a^E. Then there exists a symmetric sublaw Q on literal distinct BLUE pairs (x,y) in Y, with EXACT common submarginals <=sigma, mass >=1-delta-a^{omega(1)}, and
 c(S_x minus S_y) <= 2 eps_x u_x, c(S_y minus S_x) <= 2 eps_y u_y,
 Q_xy <= 16 delta^{-2} sigma_x sigma_y / max(eps_x u_x v_x,eps_y u_y v_y).
Thus the pair cap has only ONE age-exponent A+1 in the denominator (or (A+1)/2 in each single-atom factor), by original uv>=K m^s; all constants fixed. No exact all-row retention claimed. Both endpoint discrepancies are real, not a resampling of x.

## 2. Terminal donor band and an actual reduced conflict graph

As in R116 CP02, let E_x be the largest overlap with a BLUE companion, empty if none, and R_x=S_x minus E_x. For every fixed label d, the actual stock {x:d in R_x} is RED clique: a blue pair there would give a shared donor and contradict residual membership. Consequently
 sum_x sigma_x c(R_x)/(eps_x u_x)
 <= a^{-C-J} sum_d c_d sum_{x:d in R_x} m_x^{1-As}/u_x
 <= a^{-C-J} K^{-1} M_a^{1-(A+1)s}.
Here M_a=(a/K)^{1/s}, since u_x<=a, uv>=K m^s and v<=1; use m_x^{1-As}/u_x <= K^{-1} v_x m_x^{1-(A+1)s} and the one actual clique budget. This is a^{omega(1)} because K=a^{o(1)}, fixed exponents, s->0. Delete roots with c(R_x)>eps_x u_x. Restrict sigma, but keep the ORIGINAL cores defined using the original Y. No need to recalculate after deletion.

For each retained x, c(E_x)>=u_x/2-eps_x u_x. Let W_x be the largest overlap S_x intersect S_y among actual BLUE companions y whose overlap misses c-mass >eps_x u_x from E_x; use empty W_x if none. The chain ensures W_x exists in the nonempty case. Put P_x=E_x minus W_x. Then c(P_x)>eps_x u_x eventually, including the empty-W case (eps_x<1/4 eventually). Any BLUE y with d in P_x intersect S_y has c(E_x minus S_y)<=eps_x u_x: its overlap contains d outside W_x, is comparable with W_x, strictly contains it, hence cannot be bad. This proves c(S_x minus S_y)<=2eps_x u_x.

Define physical graph F on retained Y, with xy an edge iff xy is literally BLUE and P_x intersect P_y is nonempty. Every F edge thus gives both required near-twin bounds. Crucially w_x=eps_x u_x v_x is an actually feasible weight on F-independent sets. Indeed for any F-independent T and any literal donor d, {x in T:d in P_x} is an actual RED clique (any distinct blue pair would be an F edge). Sum its old v-budget against the single donor weights:
 sum_{x in T} w_x <= sum_{x in T} v_x c(P_x)
 = sum_d c_d sum_{x in T:d in P_x} v_x <=1.
No minimum donor weight, no union bound over labels, no global graph editing or optimizer transfer.

## 3. Native maxflow with one exponent

Normalize the retained sigma to a probability rho, whose ratio to original sigma is <=2 eventually. For any actual C' of rho mass r>=delta, select x independently with probability 2rho_x/(r w_x). These are <=1: rho_x/w_x <= 2 a^{-C-J} K^{-1} M_a^{1-(A+1)s}=a^{omega(1)}. Expected selected weight is 2. Delete the cheaper w endpoint of every actual F-edge in the selected set (a repeated deletion counted only once, conservatively bounded by the edge sum). What remains is F-independent, weight<=1. Therefore
 sum_{unordered xy in F[C']} rho_x rho_y/max(w_x,w_y) >= r^2/4.

Now bipartite actual directed F arcs with left and right ceilings rho, arc bound 4 delta^{-2} rho_x rho_y/max(w_x,w_y). For arbitrary two subsets L,R defining a cut, its value is
 rho(L^c)+rho(R^c)+cap(L x R).
If rho(L intersect R)<delta the first two terms are >=1-delta. Otherwise the arc bound restricted to C'=L intersect R is >=1 by the preceding real rank/deletion argument. Thus every cut >=1-delta. Maxflow followed by averaging with its transpose gives a symmetric law of mass >=1-delta with equal subunaries<=rho and exactly the same caps and physical edge support. Scale by retained sigma mass to have subunaries<=sigma and stated mass; using rho<=2 sigma gives the displayed factor 16. This proves theorem. No pairwise-to-multirole inference.

## 4. All-donor minimax on the SAME original chart

If there is a fixed c0 with sum<=1, c0(S_x)>=3u_x/4, apply the above for c=(2/3)c0+(1/3)eta for arbitrary probability eta on the SAME original D. Every such c satisfies the base condition. The compact convex family of symmetric blue sublaws with the uniform mass floor, unaries and one-exponent arc caps is independent of eta; do NOT impose the eta-dependent F-edge support on this family. For payoff D_d(Q)=sum_xy Q_xy 1_{d in S_x minus S_y}/(eps_x u_x), each eta admits Q with sum_d eta_d D_d(Q)<=6. Finite minimax gives one law Q* with D_d(Q*)<=6 for EVERY literal d in D; symmetry supplies the reverse direction. Thus CP04's simultaneous fixed-donor control can be achieved with the improved single age exponent in the literal no-overlap case. The bound is normalized by eps_x u_x, not ordinary m_x. Adaptive donor tests still require a separately valid joint projection bound. The proof does not give new missing words.

## 5. Main full-closure attempt and exact remaining loss

The one-A bound eliminates the extra A from the rank-peeling exponents. However at a representative grade the certified ordinary incoming-fiber width from this arc-density bound is only of order eps*u*v (times the polynomial domination/cut-loss factors); discrepancy is of order eps*u. Their ratio is not forced small, even if increasing A. Inserting a large rank witness from such a fiber can beat one ancient endpoint price, but not automatically the original donor trace cost of the entire chosen chart. Dot1's actual 133.6 merge still needs a strictly favorable global two-price invoice; here control only covers prescribed D, not arbitrary exterior labels of all old witnesses. Full-global D=V no-overlap is in any case already too strong by the free omission-certified C5 replay. Also literal chain failure is not deduced from general funded no-J. Therefore neither the full-degree rank comparison nor fixed-bank mixed-word generation is proved.

This is the actual first remaining transition, not a claim of closure. The independent full-proof lanes are still attacking the same gap. 
