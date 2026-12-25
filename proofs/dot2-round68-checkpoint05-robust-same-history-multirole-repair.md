# R68 checkpoint 05 — robust same-history signed repair with exact score
PARTIAL. Rank worker; root checked clipping, maxflow, protected mixture and price convexity. Original R35 (Grok 02608ab), R68.K/B from checkpoint 03. This treats any missing single literal among arbitrary fixed finitely many actual roles, not just a simple cycle.

## 1. Statement
Let P be a genuine law on actual disjoint role banks already satisfying any set of signed pair constraints, excluding a designated missing literal XY. Freeze Z=all other roles (or an actual sufficient separator guaranteeing the prior signs). Denote its actual conditional endpoint laws by nu^0_z,nu^1_z, with disjoint physical supports T_zi. They need not be conditionally independent in P. For each z let gamma_z be the exact finite bipartite maximum subflow on the required literal, unaries capped by nu_i and arc caps nu_0(x)nu_1(y)/max(w_x,w_y); use w=u for an edge, v for a nonedge. Let g_z=|gamma_z|, G=E g_z. Then
 P'(z,x,y)=P_Z(z)gamma_z(x,y)
is a real law of mass G with *all* old and the new constraints, provided the old constraints are preserved on the chosen cofibers (automatic when Z includes all other roles). Both faces omitting one of X,Y are bounded by the corresponding genuine old P faces. No claim for faces keeping both endpoints but dropping Z.

Put bar nu=E_z[(nu_0+nu_1)/2] and U=supp(bar nu). Let S*(T,nu) be the actual log-price optimized score on that support and prior, with the original R35 parameters and prob measure radius, not assumed to be a new global owner. Define
 C=E_{z,i} S*(T_zi,nu_zi)-S*(U,bar nu)
    +s I((Z,i);X)+xi E_{z,i} log(y_{T_zi}(nu_zi)/y_U(bar nu)).
Here i is a fair bit in this average; conditional X has law nu_zi. For all L>=1 and 0<eps<1,
 log 2 <= C+1/(e L)-log(1-eps)+L G log(2/eps).         (R68.R)
If kappa=min(1,log2-C)>0, choose L=4/(e kappa)>=1, eps=kappa/8. Since -log(1-eps)<=kappa/7<kappa/4, one gets
 G>=e kappa^2/[8 log(16/kappa)].
This is a genuine conditional full-law repair, with a precise old objective price certificate. It is not a universal bound on C.

## 2. Proof
For each z and side choose the optimal true compatible weighted incidence b_i in R68.K for price w. Clip q_i(x)=min(b_i(x),L nu_i(x)). Downward closure of actual packet hull (thinning actual vertices) realizes q_i. Extra KL cost <=1/(e L): on a clipped coordinate nu log(b/(Lnu))<=b/(e L), by max_{a>=1} log a/a=1/e and total b<=1. There is a genuine mincut of capacity g_z=nu_0(A^c)+nu_1(B^c)+raw(A x B) with raw sum of desired arcs at the old price cap. Independently sample the two ACTUAL clipped packets (an auxiliary proof construction, not the original P joint). Remove labels outside A,B and remove the cheaper endpoint of every real desired-sign conflict between survivors. This creates one old w-compatible packet. Write the retained incidence as q_i(x)(1-r_i(x)), with r_i in [0,1]. Dividing expected deletion by q_i(x)>0 shows that its nu_i-average is at most nu_i(outside)+L raw <=L g_z; pair deletion cost is min price and incidence cap on the other side is L nu_j. No double-count required; union bound on deletions is an upper bound.

Protected lottery: with probability 1-eps take this repaired union, otherwise take one original clipped side packet with probability 1/2 each. True old incidence on disjoint supports is q_i[(1-eps)(1-r_i)+eps/2]. The negative log of the bracket is convex in r, hence at most -log(1-eps)+r log(2/eps), by its endpoint chord. For the other old price take the plain equal mixture of the optimizing incidences, a real feasible hull element. Disjoint supports and mixing by 1/2 give log2 saving for the union-compatible sign compared with mixtures, at exactly the above clipping and repair costs; the other price simply pays its ordinary mixture KL. Therefore
 log2-[1/(eL)-log(1-eps)+L g_z log(2/eps)]
 <= (d_u(nu_0)+d_v(nu_0)+d_u(nu_1)+d_v(nu_1))/2
    -(d_u(bar nu_z)+d_v(bar nu_z)).
After averaging z, joint convexity of finite KL and the genuine original packet hulls allows replacing the average of middle d(bar nu_z) by d(bar nu). This works even if the missing sign varies per actual z (use its chosen w in each local union). Exact identity
 S*(T,nu)=s H(nu)+E_nu log(uv)+d_u(nu)+d_v(nu)-xi log y_T(nu)
and entropy chain give the difference in gains equal to C. This proves R68.R. No use of local R180 power objective or stationarity inherited by new supports.

## 3. Exact telescoping, all topology and all depths
At every actual adaptive node let its true law be the barycenter of its actual conditioned children (including z,i), and suppose its test satisfies the hypotheses just proved. Put node bill h(1/2)-Err with Err=1/(eL)-log(1-eps)+L g log(2/eps). Its expected price-gain increment is at least this bill; choosing other mixing proportions gives the corresponding binary entropy and protected fractions with adjusted constants (not needed here). Summing at node visitation probabilities telescopes:
 E sum_{visited} (log2-Err) <= E_leaf[d_u+d_v]-(d_u+d_v)(root)
                              <= -E_{root} log(a_root^u a_root^v).
The last follows since any feasible trial price<=1 and each true leaf's expectation of log(1/w) averages to the original root. If root is m of the exact R35 owner, right side equals s H(m)+xi log p-eta. This is a common old budget, arbitrary actual adaptive tree and stopping depth, not separately reset budgets. It does NOT prove enough repeated failed tests or an upper bound on the number of costly adaptive disclosures. Actual graph unchanged at all stages.

## 4. Homogeneous conditional laws
If nu is supported in a real stable or clique, S*(T,nu)=-(1-s)H(nu)-xi log||nu||_infty when T=supp(nu). Indeed one price has singleton constraints only, optimal all one; the other is sum<=1, optimal nu; radius is max atom because one open sign has zero degree. Thus C cancels the conditional radius term exactly if all such endpoint posteriors are homogeneous. Native barycenter alone is not enough: remaining conditional entropy can be much smaller than the original entropy. Paley example in next checkpoint demonstrates this even with exact original m aggregate.

## 5. First unpaid implication
Need find an actual sequence of partial assignments where C<log2 by a polynomial gap at every missing signed pair, or enough failed tests to exhaust the one actual old price budget. Conditioning all other roles may encode as much information as an original weak law; no theorem so far rules out that cost in the hard regime. Full arbitrary fixed-H cyclic consistency remains OPEN. This result is an exact gate with all signs and no independent common-pivot assumption, not a relabeling of pairwise marginals as a global assignment.
