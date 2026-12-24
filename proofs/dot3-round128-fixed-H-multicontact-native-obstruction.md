# Round 128 — Fixed-H old-price multicontact receipt can remain superpolynomially native-cold

**PARTIAL / Narrow-role width OPEN.** R127 extracted real paid multicontact records on the SAME physical banks under the full original score, measured bilateral compatible occupancy, and cheap separation. We now test the subsequent proposed upgrade of its old-price projection caps to native product-arc width. There is a fixed-H family with actual broad banks, exact individual old rank-price optima, ultrafine equal atom grades, a constant two-sided compatible gap, tiny real components (zero separator deletion), genuine UNBALANCED near-saturated compatible packets and a constant-mass full three-role law satisfying even the stronger old-price caps, but with literal required-cut native capacity superpolynomially small in pD. Thus upgrading that physical receipt from these weakened premises is false. The family fails the FULL hard singleton inequality and positive score, so is NOT a counterexample to the full narrow-role gate or EH. This explicitly locates what the next proof must use.

Synced HEADs, all other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 3b3c9d145480dcdf99a34a9fd343a7ea160e5024, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R123–127 actual compatible gaps, old packet projection caps, separator payment. No new agents or Lean.

## 1. One fixed forbidden graph, genuinely small opposite rank on each broad bank

For arbitrarily large integer N there exists a true triangle-free graph T on n>=N-N^(7/8) vertices with alpha(T)<=2 n^(7/8) and maximum degree <=2 sqrt(n). Here is an elementary existence proof (no external Ramsey construction is needed). Draw the random graph on N vertices with independent edge probability N^(-3/4). Mean triangle count <=N^(3/4)/6, so by Markov fewer than N^(7/8) triangles with probability 1-o(1). The probability of any independent set of size k=ceil(N^(7/8)) is bounded by
    binom(N,k) exp(-N^(-3/4) k(k-1)/2)=o(1),
as the negative exponent is of order N and the positive term O(N^(7/8) log N). The union bound for any degree at least d=ceil(sqrt(N)) is at most N (exp(1) N^(1/4)/d)^d=o(1). Choose a realization with all three facts and delete at most one actual vertex per triangle. All remaining properties hold (with harmless constants 2, for large N). Let n be its true size. Also alpha(T)>=c sqrt(n) for an absolute c>0: either a vertex has >=sqrt(n) neighbors, an independent set in a triangle-free graph, or a greedy independent set has size >=n/(sqrt(n)+1).

Construct a graph A on 8n labels as follows. There are disjoint named banks X,Y, each consisting of n indexed actual two-label cliques X_i={x_i0,x_i1}, Y_i={y_i0,y_i1}. Within each bank use the genuine lexicographic blow-up T[K2]: join X_i and X_j (respectively Y_i,Y_j) iff ij is a true T edge; all four edges are present iff so. Between X and Y, ONLY join X_i completely to Y_i, no other cross edge. Thus E_cut is exactly n disjoint K_{2,2}, with no extra untested required edges. Finally add 4n independent actual witnesses:
* z_i^{X,j}, j=0,1 adjacent precisely to the two X_i labels and y_ij;
* z_i^{Y,j}, j=0,1 adjacent precisely to the two Y_i labels and x_ij.
No witness-to-witness edges and no other extra incidences. Each witness plus its three designated neighbors is a real 4-clique. Every such neighborhood has two bank labels on one side and one on the other.

The actual graph A has clique number at most 4. A pure bank clique uses at most two base vertices (T triangle-free), hence at most four labels. A cross-bank clique is confined to X_i union Y_i for a single i, also size at most four. Each witness has exactly three neighbors; witnesses independent. Thus A is induced-K5-free, with K5 FIXED throughout. If a prime forbidden graph is wanted, take the fixed corona of K5 formed by giving each core vertex one distinct private pendant leaf; it contains K5 and is prime. Indeed a module with two core vertices must contain a distinguishing private leaf, a core together with its own leaf forces all other cores and then leaves, two different leaves force one core in the module, and a core with a different leaf forces its own leaf. Every nontrivial module is therefore the whole corona. A is free of that fixed prime graph as well. No claim that these H are unknown EH cases.

An independent set in either bank projects injectively onto an independent set in T, and conversely one label from each base independent vertex suffices. Hence alpha(X)=alpha(Y)=alpha(T)<=2 n^(7/8), while alpha(X)>=c sqrt(n). The cross graph remains a collection of four-label components regardless of the graph inside a bank.

## 2. A global radius scale independent of the fine banks and exact old optimal prices

Let q>=16 grow. Choose N>=exp(q²) as large as needed in the above construction, and actual n comparable to N. Form the disjoint union G of A and an actual balanced complete bipartite graph D0 with T0>=n vertices on each side. Give A mass c=1-1/q and D0 mass 1/q.

Choose original clique weights v_z=1/8 on X union Y, v_z=5/8 on the 4n witnesses in A, and v_z=1/2 on all D0 vertices. These are feasible on ALL true actual cliques: in A pure bank or cross-bank cliques have at most four 1/8 labels; witness cliques have weight at most 5/8+3/8=1. In D0 any clique is a singleton or real edge. Any clique with nonzero weight lies inside one actual component.

Define the ORIGINAL prior m by an explicit true saturated clique law: with probability c choose a witness of A uniformly and its actual three neighbors (a saturated 4-clique), otherwise choose an actual D0 edge uniformly. Every bank label belongs to exactly three witness cliques, so
    m_x=3c/(32n)       (x in either bank),
    m_z=5c/(32n)       (z a witness),
    m_d=1/(2q T0)      (d in D0).                        (128.1)
These sum to one and v_z Pr(z in clique)=m_z for every label. Therefore v is exactly log-optimal among original feasible clique prices: for any such v', E_m log(v'/v)<=E_m(v'/v-1)=E_old_packet v'(packet)-1<=0.

Choose u to be an actual original log-optimal STABLE price at this very same m. Existence and positivity follow from finite-dimensional compact feasibility and strictly positive m (e.g. all sufficiently small positive prices feasible and a zero coordinate incurs minus infinity). Its actual saturated law with u_z Pr(z in stable set)=m_z follows from the same finite KKT identity used in R105; the dual multipliers sum to one by dotting stationarity with u. We do not assume any symmetric or locally transported stable price, and do not need its explicit per-label value. Both old price optima are thus exact at one real prior.

Check the true sparse radius. A bank label at base vertex i has actual open degree in m
    (2 deg_T(i)+3) 3c/(32n) + 3*5c/(32n)
from the same-bank twin and base neighbors, two opposite-bank labels, and its three actual witness neighbors. This is O(n^-1/2). Each witness sees three bank labels of total 9c/(32n). Every D0 vertex has open degree exactly 1/(2q). Original atom sizes are smaller. Thus for sufficiently large n as chosen, the actual maximum sparse adjacency row or atom is y=1/(2q), and the complement maximum row is at least c (use any D0 vertex), so the selected sparse orientation is really adjacency. Therefore
    p=2q,   max m_z<=1/n.
Both bank and global atoms are ultrafine relative to p. For example take s=q^(-1/4), xi=s sqrt(log q) for arbitrarily large q; then s,xi->0, s+xi<=1, and 1/n<=p^(-4/s) eventually. This is a fixed-H asymptotic family, not a finite-p workaround. We do NOT claim exact first-order stationarity of this m for the full score or joint optimization.

## 3. Exact two-sided compatible gaps, zero separator cost, and unbalanced records

The physical required sign is e=1 on the prescribed X,Y. Compatible old price is v. For every x in X the maximum original clique through x avoiding Y has weight exactly 7/8: choose its same-bank twin and one z_i^{X,j}; any other pure X clique has weight <=1/2, and any witness clique avoiding Y has at most two X labels. Analogous for every y in Y. Thus the literal bilateral compatible outside gap is
    kappa=1/8.                                            (128.2)
The required-sign cross components have size four and original mass b=3c/(8n). Choose F empty (actual separator deletion cost zero). For any deficit threshold <1/8, all old near-saturated compatible packets through these banks are EXACTLY the real four-cliques with a witness and three bank labels, because dropping one bank label loses at least 1/8. In particular every such packet has two labels on one bank and one on the other, a true numerical multicontact imbalance. In each four-label component the four compatible B traces are the four different three-of-four Boolean vectors; their span is full (matrix of all ones minus the identity, up to ordering rows/columns). Thus R125's deficient trace span does NOT rule out this obstruction. There is no bilateral single-label forced pair: at least one actual saturated packet through each endpoint can omit its particular opposite endpoint.

For R127's component direction ell_i=1/8, each g_i is exactly +1 on its X labels and -1 on Y labels; each B_i=0 because original bank atom masses equal. Thus W=3c/8,V=3c/32, A(J)=1/8 on every old saturated witness packet. The old actual law pays a constant imbalance c/8, with EXACT original incidence caps; this is stronger than merely existence of the R127 witness. At the example scale q_step=kappa/4=1/32 (distinguish this step from component-count parameter q above), delta=q_step² V/(1024 xi) and beta=exp(-2 delta² y/(q_step² b)) meet the quantitative separator and row-tail tests of R127.1 eventually because Delta_F=0, b=O(1/n). No full original score was needed to construct the compatible witness in this example.

For clarity directly produce R127-type full record caps without packet history: each true saturated witness packet contributes its two ordered majority labels followed by the unique minority label (two orderings), each with weight (1/8)^3 times its old law probability. After fixing one majority orientation, total true sublaw mass is c/512, independent of n. For every nonempty projection the cap is
    P_I(z_I)<= min_{j in I} m_{z_j} prod_{i in I-{j}} v_{z_i}.
Indeed all fixed slot weights are literal v weights on a single actual packet, and the sum of products over free slots in that packet is <=1. Its one-label incidence is exactly bounded by the original saturated-law incidence. All three pair bits e=1, actual distinct labels, prescribed banks. This even strengthens the factor 3 old-price projection caps in R127.4. No foreign tester or candidate path is used.

## 4. True native mass is superpolynomially cold even relative to measured D

The required-sign cut has exactly 4n legal arcs. There is a genuine weak sign law of mass one, uniform over those arcs, with exact uniform bank unaries
    sigma_x=tau_y=1/(2n),
    sigma_x/m_x=tau_y/m_y=16/(3c)<=8.
Thus the measured D of R62.1 can be fixed at 8, not an artificial grade-dependent density loss.

The consumed price of the positive required sign is the OLD stable price u. For any actual bank, its exact old saturated stable law and the true independence bound give
    sum_X m_x/u_x = E_old_stable |J intersect X| <= alpha(T),
and analogously on Y. Let A0=alpha(T) and choose r0=(n A0)^(-1/2). Mark actual labels on either side with u_z<r0. Their combined normalized unary bill is at most
    2 * [ (16/(3c)) A0 r0 ] = (32/(3c)) sqrt(A0/n),
by (128.1) and the true stable incidence bound. For every remaining actual arc, max(u_x,u_y)>=r0. The total old native arc tariff on those remaining arcs is at most
    4n/( (2n)^2 r0 )=sqrt(A0/n).
These marked labels and remaining arcs form a real mincut/cover with the displayed capacity. Therefore the unit native optimum of R62 necessarily satisfies
    n_native <= (1+32/(3c)) sqrt(alpha(T)/n)
              <= C n^(-1/16).                            (128.3)
All prices used here are the actual optimized old u, not freely specified stable weights or a nominal graph. The native bound is an upper bound on the real maxflow, from original unary deletion and the real surviving edge capacities. Since n>=exp(q²)/2 and p=2q while D<=8, (128.3) is smaller than every fixed inverse polynomial of pD. This is genuine native coldness at the density-uniform scale. In contrast the old-price three-role receipt above has a constant total mass. It is not merely a failure to find polynomials uniform in a grade parameter.

The same bank cut thus satisfies both original fixed-prior KKT laws, ultrafine equal-grade bank atoms, constant compatible occupancy, zero-cost decomposition into four-label components, full linear near-trace span, true unbalanced packets, and full old-price projected records with constant mass, yet remains native-cold. This refutes the proposed upgrade from THOSE weakened premises, even with fixed H/prime H as stated. It does NOT contradict R127's actual conditional theorem, which supplies old-price records and never asserted a native cap.

## 5. Explicit failure of the remaining FULL optimizer assumptions

The family is NOT a counterexample to the full R62 gate or EH. Its failure at the hard singleton floor is quantitative. If every bank label satisfied
    u_x v_x >= K m_x^s, K=exp(-xi)p^-xi,
then every x in X would have u_x>=8K (3c/(32n))^s. But an actual independent set X of size >=c0 sqrt(n) has stable price sum <=1. As q,n grow with s->0, the resulting lower bound c0 sqrt(n) * 8K (3c/(32n))^s tends to infinity. Thus the hard singleton inequality must fail on actual bank labels. No appeal to a hypothetical full normalizer is made.

The actual score is negative for these original rank optima. In fact for ANY feasible stable price u on a K5-free graph, the count of labels with u>=v0 in (0,1] is bounded by the elementary Ramsey recursion
    binom(4+floor(1/v0),4) <=(2 exp(1))^4 v0^-4.
(Their independence number is at most floor(1/v0) and clique number <=4.) Integrate the layer-cake identity to obtain sum_z u_z^5 <=5(2 exp(1))^4=:C0. Gibbs with this true price vector gives
    E_m log u <= [log C0-H(m)]/5.
As v<=1, the actual score at both optimum prices and actual prior is therefore
    eta <= (s-1/5) H(m)+xi log p+log C0/5 <0
eventually, since H(m)>=log n and p=2q. A singleton prior with both prices 1 has score zero, so global optimization plainly fails. We claim neither the full proper-score system nor exact prior stationarity at this negative point. The countermodel deliberately targets the native upgrade from the *receipt and separate price laws alone*, not full score/strict positivity. There are polynomially large homogeneous sets, as expected for this fixed forbidden graph.

## 6. Audit and exact remaining gap

Finite deterministic JS checks on actual 3–8 base vertices (paths, triangle-free cycles, complete bipartite fixtures): 18 graphs, 6,561 actual cliques, 396 true bank exclusion gaps, 396 near-saturated packet classifications, 792 exact compatible incidence identities, 396 literal cross arcs, 3,960 projections of the old-price record, 396 exact adjacency degree checks, and 18 brute-force side independence equalities. The large sublinear-independence triangle-free base existence and optimizing stable price native bound are analytical, not extrapolated from finite examples. No Lean/new independent worker.

First remaining implication after R128: use the FULL hard singleton/positive original score and proper comparisons to force polynomial native width, rather than trying to infer it from the R127 compatible unbalanced record/projection caps and cheap separator alone. This model meets those latter inputs simultaneously with actual good width on both named banks and a fixed H, and still has (128.3). It shows why the old-price product caps cannot simply be substituted for native atom-power caps. General narrow-role width and EH remain OPEN.
