# Round 152 — Exact fixed-price optimizer obstruction: a broad cold matching cut in a fixed-H-free family

**OBSTRUCTION to the reduced fixed-price closure, NOT to general EH. Narrow-role width OPEN.** We construct, at arbitrarily small FIXED temperatures, a fixed finite prime H and an infinite family of H-free graphs with exact joint original price comparison at a chosen fixed reference, exact inherited weighted rank floor, genuine stationary homogeneous packets, exponentially tiny atoms, and actual two disjoint cofibers of a real frozen guard. The two banks admit an ordinary weak matching law, yet their required-sign native mass tends to zero exponentially while the conditional density constant stays fixed. This is stronger than previous examples violating even fixed-price Gibbs. It identifies an essential use of the missing full original variable-reference/radius/cardinal comparison (or further H-dependent parameter restrictions). We do NOT assert that the examples are full hard logcard/R35 optimizers, that they meet all sparse-radius/atom-homogeneity/positive-score axioms, or that they survive the limit of parameter tending to zero FOR ONE fixed H.

Synchronization: Dot1 3c8533e5391b6ec8841ac786bd258424555fc6aa (R84), Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 b57c2b6d8f94e210ef4d6b7b5b848be17102f7c8 (R151), Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read R84 stationary-packet replacement, whole-tree descent, common receiver/native guard partition, R151 nonconvertible Hall import and fixed-bridge audit. Stationary packet descent really has only the tester branch as unresolved output under its stated input; the construction below shows why no elimination by fixed-price optimality alone should be claimed. No new agents, no Lean.

## 1. Statement

For any constants 0<d0<T<S<1 with d0<1/2 (choose T and S as small and separated as desired) there exist a fixed graph H, positive constants D,c,C and a sequence of finite actual H-free graphs G_k with normalized positive m_k on their actual vertices and feasible stable/clique weights u_k,v_k such that:

(i) for EVERY globally feasible pair of nonnegative stable/clique prices u',v' on G_k,
    sum_{x} m_k(x) [(u'_x v'_x)/(u_k(x)v_k(x))]^(1/T) <=1.   (152.1)
Consequently fixed-price original Gibbs inequalities at S or T and exact fixed-m log optimality for each sign, including actual saturated packet laws.

(ii) for EVERY nonempty actual induced stock B,
    alpha_{u_k}(B) omega_{v_k}(B)>=m_k(B)^T.                (152.2)
The largest original atom is at most C exp(-c k) (possibly adjust c,C).

(iii) there are two actual disjoint role banks, each an actual subbank of a distinct cofiber of ONE actual frozen physical guard, on which the literal positive interface is a matching. A genuine weak positive pair law has normalized unaries sigma,tau<=D m_k, with D independent of k. Its original required-positive native maxflow, with exact capacities sigma_x tau_y/max(u_k(x),u_k(y)), is <=C exp(-c k). All vertices distinct and guard signs literal. No synthetic labels.

Thus there is no fixed positive lower bound on native mass at fixed D in this family using ONLY (152.1), (152.2), fixed H-freeness and arbitrarily small atoms. If a separate p is merely fixed, same for a proposed inverse power of pD. This refutes a reduced closure statement incompatible with these examples; it does not refute G(C) under its COMPLETE original hard optimizer hypotheses. H depends on the chosen d0; once chosen, H is fixed for all k and the latter limit is genuine.

## 2. A finite exact joint power optimum to use as an alphabet

Choose a finite graph Q on N so large that N/(alpha(Q)omega(Q))^(1/d0)>1. Existence elementary: an independent-edge fair random graph has neither clique nor stable set of size ceil(4 log_2 N) with positive probability, by the union bound 2 binom(N,k)2^(-k(k-1)/2)<1 for large N. Then N/log(N)^(2/d0) tends to infinity. No assumption Q itself excludes a fixed H at this step.

On compact feasible stable/clique weight polytopes maximize
    Z=sum_i (u_i v_i)^(1/d0).
Uniform feasible u_i=1/alpha(Q), v_i=1/omega(Q) prove Z>1. Choose maximizers and restrict to the positive-product support Q0; since any feasible trial there extends by zero to Q, its chosen positive prices still maximize the same objective Z>1. All probabilities m_i=(u_i v_i)^(1/d0)/Z positive, sum 1. Thus for any actual globally feasible trial
    sum_i m_i [(u'_i v'_i)/(u_i v_i)]^(1/d0)<=1.          (152.3)
For every temperature t>=d0 with t<=1, Jensen concavity of exponent d0/t gives the same inequality at t. In particular with one price fixed, exact log optimality for the other. The graph Q0 is neither complete nor empty: either extreme would give Z<=1 (one weight vector total<=1, other entries<=1). Hence some nonadjacent pair of outer labels i,j.

All base prices are strictly below 1. E.g. if v_i=1, positive other clique prices imply i is isolated. Then scaling the remaining stable prices by 1/(1-u_i) is feasible on Q0 minus i (and extend zero), since any stable packet there can adjoin i. Other clique weights already feasible on that subset. Original objective would satisfy
    Z <= u_i^(1/d0)+(1-u_i)^(1/d0) Z < Z
as 0<u_i<1, d0<1, Z>1. Contradiction. The other price case follows by complement. This also guarantees maximum inner price tends to zero in tensor powers.

No two nonadjacent outer labels are false twins (identical external neighborhoods). Indeed for such labels i,j, all genuine stable packet constraints permit moving their combined positive stable weight to either one and setting the other to 0; any stable packet containing just one could contain both. Choose the endpoint with larger clique weight. With exponent 1/d0>1, their objective strictly increases: (u_i+u_j)^{1/d0} max(v_i,v_j)^{1/d0} > (u_i v_i)^{1/d0}+(u_j v_j)^{1/d0}. Contradiction. So the fixed nonadjacent pair i,j differs on some actual third outer guard g.

Exact stationary packet law follows from (152.3) at fixed other price and log concavity: on positive feasible price w=u or v, old derivative m_i/w_i gives linear optimality max_{w' feasible} sum (m_i/w_i) w'_i=1 (take segment from w to nonnegative w'). Finite constraint dual has nonnegative masses alpha_J total 1 with incidence >=m_i/w_i; positivity of w and complementary slackness give equality, and support only old saturated actual packets w(J)=1. Thus a probability distribution Pi_w with
    Pr(v in J)=m_v/w_v, w(J)=1.
Note old m_i/w_i<=1/Z and m_i/w_i²<=1/Z since d0<1/2, other price<=1. These exact strong small-inclusion estimates tensorize.

## 3. Tensor powers and a matching perturbation

Let F_k be the k-fold lexicographic power Q0^[k] with product measure mu_F and product prices u_F,v_F. These are feasible actual prices by substitution, and they satisfy (152.3) at d0 exactly for all trial pairs on F_k. Induction proof: in each substitution module, take old compatible rank A_i of stable trial w' and clique rank B_i of clique trial; the vectors A_i,B_i feasible on true outer Q0. For a nonzero pair of ranks, normalize the actual module trial prices by these ranks and apply the inner joint comparison, giving module moment <=(A_i B_i)^(1/d0). If one rank zero, contribution zero. Then apply outer comparison to A_i,B_i. This is an exact result for all trial prices, recursively real compatible sets. At all larger temperatures <=1 also follows by Jensen.

Joint comparison on any such tensor gives old rank product>=mu(T0)^d0 for any actual real subset T0, by trial prices normalized to their true two ranks on T0 and extended zeros. Actual stationary packet laws follow as above, or recursively by product conditional on outer selected packet. For every real original stable packet I in F_k, mu_F(I)<=Z^-k from u_F(I)<=1 and max mu_F/u_F<=Z^-k. Also Pr_{J~Pi_u,F}(J intersects I)<=sum_{v in I} mu_F(v)/u_F(v)<=Z^-k by max mu_F/u_F²<=Z^-k. This is uniform in I, not an expectation over some convenient source law.

Construct G_k^0 from Q0[F_k] (k+1 tensor factors) by ADDING just the positive perfect matching between modules i,j (same inner index, originally anticomplete). No other modifications. Let X,Y be these two entire actual modules. Keep old tensor m0,u0,v0 for now. Stable u0 remains feasible since edges added. Clique v0 also feasible for all sufficiently large k: any NEW clique meeting both modified modules has exactly one vertex in each (literal matching); its remaining outer modules form a clique adjacent to both i,j. Their total old clique weight <=1-max(v_i,v_j), by original outer clique constraints. Added pair contributes <=max(v_i,v_j)·2(max inner base v)^k<=max(v_i,v_j), so true new clique budget holds. All other cliques already old. No abstract adjacency substitution beyond this literal check.

Old prices on G_k^0 even have exact LOG optimum with original m0 in BOTH signs. For clique, old tensor saturated law unaffected since originally any outer clique contains at most one of i,j. For stable, whenever outer saturated packet includes both, use an exact coupling of old inner saturated packets with same prescribed marginals Pi_u,F and disjoint actual indices. To see it exists, for every fixed inner packet I, the forbidden intersection probability <=Z^-k<1/2 uniformly. In weighted bipartite graph of disjoint packet pairs, any row subset with probability <=1/2 has neighbor measure >=1-Z^-k unless empty; for larger subset every column has some allowed neighbor since its forbidden set has measure <1/2. All Hall cuts satisfied, exact finite transport with both Pi marginals. Thus actual old stable packet across modules avoids all NEW matching edges, remains saturated weight 1, each physical vertex inclusion m0/u0 exactly. This gives fixed-prior LOG price optimality (and shows stationary-packet comparisons alone already insufficient). It is NOT by itself the full power comparison after modification.

## 4. Quantitative stability of the joint power moment after adding the matching

For every fixed t with d0<t<=1, ALL actual feasible new trial pairs a,b of stable/clique weights on G_k^0 satisfy
    sum_v m0(v) [(a_v b_v)/(u0(v)v0(v))]^(1/t)
       <= (1+Z^(-k(t-d0)))^(1/t).                       (152.4)
This is a uniform approximation to power optimality; no assertion of exact old price power optimality after matching.

Proof: on each module l let A_l=rank_stable(a on F_k), B_l=rank_clique(b on F_k). Both <=1. B=(B_l) feasible outer clique prices since ALL original cliques still cliques. For B_l>0 put
    C_l = [sum_z mu_F(z)(a_{lz} b_{lz}/(u_F(z)v_F(z)))^(1/t)]^t / B_l;
put C_l=0 if B_l=0. Inner exact comparison when normalizing by true ranks gives C_l<=A_l. On any outer stable packet not containing both modified modules, ∑ C_l<=∑ A_l<=1 by actual new graph (no extra matching edge among them).

On an actual outer stable packet containing both, choose a-maximal true old stable packet I in i and actual maximum stable packets in every other involved module EXCEPT j. Remove from j the actual labels whose indices belong to I (the only forbidden matching partners); let A'_j be true maximal a-rank on remaining j. The assembled packet is literally stable in new graph, so sum_{l≠j} A_l + A'_j<=1. Removed stock in j has original mu_F-mass<=Z^-k since it has stable label set I in the INNER graph (old weights, same inner labels).

Write R_z=a_{jz} b_{jz}/(u_F(z)v_F(z)). Exact inner power at d0 for full module normalized by A_j,B_j gives sum mu_F R_z^(1/d0)<=(A_j B_j)^(1/d0). Hölder therefore bounds the removed moment at t by Z^(-k(1-d0/t))(A_j B_j)^(1/t). On residual, normalize actual trial stable rank A'_j and clique rank bounded by B_j; extend zero, legitimate inner comparison bounds remaining moment by (A'_j B_j)^(1/t). Zero ranks are trivial. Since x^t subadditive on nonnegative values for t<=1,
    C_j <= A'_j+Z^(-k(t-d0)) A_j
        <= A'_j+Z^(-k(t-d0)).
Consequently vector C/(1+Z^(-k(t-d0))) is actual feasible stable price on outer Q0. Apply exact outer joint comparison at t to this feasible vector and B. Left before the scalar division is exactly total m0 joint moment in (152.4), including zero-B modules. This proves it.

No assuming trial price maximizer close to old one. The bound uniform over ALL feasible pairs, and the deleted matching-index set is measured using ORIGINAL inner weights instead of trial measure. This precision allows the following exact optimization repair.

## 5. Restore EXACT power-Gibbs on the modified real graph without destroying the cold cut

On the compact feasible stable/clique price polytopes of G_k^0 maximize the ACTUAL weighted objective
    Z'_k = max sum_v m0(v) [(a_v b_v)/(u0(v)v0(v))]^(1/T).
Old prices feasible, so Z'_k>=1. Choose actual maximizers u_k,v_k. Set a_v^*=[u_k(v)v_k(v)/(u0(v)v0(v))]^(1/T) and
    m_k(v)=m0(v) a_v^*/Z'_k.
Restrict to positive product support G_k induced in G_k^0. For all feasible nonnegative trial pairs on THIS ACTUAL SUPPORT extend by zero; maximality implies EXACT (152.1) with m_k,u_k,v_k. This is not approximate optimality. It is the true fixed-owner joint price comparison; for fixed other price it gives original Gibbs, and Jensen at S>T yields comparison at S. True stationary law follows. Actual hereditary floor (152.2) follows by normalize both ranks on each real T0, extend zero into G_k, apply (152.1). All prices positive on actual support.

Crucial m_k remains close to m0 despite reoptimization. Let t'=(T+d0)/2 and r=T/t'>1. Under m0, E a^*>=1, E(a^*)^r<= (1+Z^(-k(t'-d0)))^(1/t')=1+O(exp(-c k)) by (152.4) on the SAME maximizing pair. The convex function g(a)=a^r-1-r(a-1)>=0 satisfies g(a)>=c_r min((a-1)^2, |a-1|) for all a>=0. Proof: positive Taylor quadratic near 1, ratio bounded below on compact remainder away from 1, superlinear growth at infinity. Thus E g(a^*)<=O(exp(-c k)). Cauchy on |a-1|<=1 and tail bound on larger deviations imply E|a^*-1|=O(exp(-c' k)). Also 1<=Z'_k<=1+O(exp(-c k)) by Jensen or (152.4). Consequently
    ||m_k-m0||_1 = O(exp(-c' k)).                         (152.5)
Use zero m_k off support for this identity only. Largest atom m_k(v)<=max m0+L1 error exponentially small since max base m<=1/Z. This uses full finite maximization, not a stationarity assertion mistaken for Gibbs.

Optional fixed-reference interpretation in the style of power-Gibbs: at temperature T with any c_ref>0, choose positive reference lambda_v on this actual support proportional to (m0(v)/(u0(v)v0(v))^(1/T))^(T/c_ref). Then maximizing sum lambda_v^(c_ref/T)(u'v')^(1/T) is exactly the actual weighted objective above up to fixed scalar. Its Gibbs measure is exactly m_k. Thus m_k,u_k,v_k are jointly optimized for the entropy/price score at this FIXED reference, without a variable-reference optimization or radius term. Reference chosen before price optimization, not an after-the-fact rank transfer. No claims this lambda meets logcard full stationary equations or original radius on the hard problem.

## 6. True fixed H excluded for all k

Choose a large finite graph H with h>|Q0| having this elementary robust property:

For every A subset V(H) with 2<=|A|<=h-1, the columns of adjacency from outside A into A are NOT ALL among the all-zero column, all-one column, and unit columns whose 1-positions form a matching (distinct unit positions). In particular H prime (any genuine module would have just constant columns). Also all proper A of size at least 2 are ruled out for a cut of this partially matching type.

Existence by random graph union bound. For fixed |A|=a, complement size b=h-a, the a*b crossing bits independent. For a=2, all unit columns together at most two, count <=2^b sum_{j=0}^2 binom(b,j), so probability <=2^-b poly(b); union over O(h²) sets tends zero. For a>=3, even ignoring distinct-unit-position requirement, probability <=[(a+2)/2^a]^b<=2^(-ab/5) (since a+2<=2^(4a/5) for a>=3, check a=3 then induction). Grouping by l=min(a,b), ab>=lh/2 and number of such sets <=2 h^l, total over a>=3 bounded by 2 sum_{l>=1}(h 2^(-h/10))^l=o(1). Thus choose one actual H once for all k with property.

Every inner F_k is H-free: a prime induced graph spanning genuine substitution modules has at most one label per module (a nontrivial intersection would be a module in the induced graph), so at most |Q0| labels unless entirely within a module, inductively impossible. Now any induced H in modified G_k^0 either contained entirely in one module (impossible) or spans several. If a module OTHER than i,j contributes at least two labels, those labels form a proper real module inside putative H, impossible. If i or j contributes at least two labels, take A to be those selected labels in that module. Outside other modules have constant columns; opposite modified module has literal matching cross columns, at most one 1-position per column and distinct when nonzero. This is exactly excluded by robust property of H. Thus at most one label per module, giving h<=|Q0| contradiction. Induced support G_k after price optimization remains H-free. This uses same H for all k; H can depend on finite initial alphabet (and hence d0).

## 7. Actual cold matching persists under exact new optimizer

By (152.5), indices z in F_k where either actual new matching endpoint has mass less than half its original m0 mass have total mu_F probability tending to zero: for i module it is at most 2||m_k-m0||_1/m_i (and mirror). Retain matched indices E_k where both masses >=half their originals. For k large mu_F(E_k)>=1/2. Actual banks X',Y' in G_k consist of these respective real retained copies. Let f on matching diagonal have normalized index law mu_F|E_k. Then both true priors <=2 mu_F, and each actual new atom >=(1/2)m_i mu_F(z) or (1/2)m_j mu_F(z). Thus D=4/min(m_i,m_j) works for all k, fixed. Every e-pair is literal positive matching edge, required sign all true.

Old outer i,j differ at some third g (proved §2). By (152.5) positive total mass of g module survives, so freeze one actual surviving label there. Adjacencies of both i,j to g module unchanged by matching. These prescribed banks lie in DISTINCT true sign cofibers of that guard, as literal subbanks; no fictitious roles or unspecified nominal index. Conditioning on guard choice does not consume any mobile labels (different module). Neither need entire cofiber equal bank because gate includes real subbank restrictions.

New exact singleton floor from (152.2) gives u_k(v)>=m_k(v)^T (other price<=1). Native positive arc sum (upper bound maxflow) on actual matched cut therefore
    Gamma <= C sum_{z in E_k} mu_F(z)^(2-T)
          <= C (sum_{i in Q0} m_i^(2-T))^k .
The base constant strictly less than 1 since T<1, each m_i∈(0,1) and sum=1. This is the desired exponential cold bound with EXACT optimized u_k rather than approximate old prices. All claims (i)-(iii) now proved.

## 8. Implications / what this does and does not obstruct

- Fixed-prior log stationarity + rank inheritance + tiny packet mass cannot by themselves eliminate R84 foreign/self terminal. Even the stronger EXACT joint power comparison (152.1) on an actual fixed-reference owner plus inherited floors and fixed H-free does not force direct native on arbitrary real cofibers at these parameters. On this family the R150/R151 tester alternative may persist, so attempts to close it using solely those hypotheses cannot succeed.
- The example is not an EH counterexample: in any one unchanged inner module, the surviving support has old inner measure 1-o(1) by (152.5). The original inner saturated stable law has expected OLD weighted incidence on that surviving support equal to its measure, so some actual stable packet there has old weight >=1/2, hence cardinality >=(1/2)(max base u)^(-k), a positive power of total graph size. It obstructs the PAID native gate under the reduced premises, not existence of homogeneous sets.
- Not claimed to satisfy full original logcard/R35 optimum with variable reference or radius/cardinality penalty, full hard small-score/minimality hypothesis, original selected winning sparse orientation and p-scale, nor near-uniform c/n<=m<=C/n. In particular H changes as d0 gets smaller and no fixed H with d0->0 is constructed; cannot use this to refute a theorem imposing additional H-dependent thresholds. At genuine full optimizer the positive score, proper comparisons and stationary active rows may supply the needed missing invariant. Those must be used explicitly, not implicitly smuggled into fixed-price comparison.
- A sharp next target is therefore a full VARIABLE-REFERENCE/degree/cardinality comparison that forbids such cold matching cuts with independently optimized old price products even when outside foreign testers abundant. R84 true activity simulation is one measured extra condition; converting its true receiver report into the specified native bank remains necessary. No closure of Narrow-role width.

Analytic audit: compact power maximization/support restriction, finite original stationary dual, tensor ranks and moment comparison, actual matching perturbation preserving feasible weights, exact disjoint-packet Hall, uniform higher-moment perturbation bound (Hölder and true removed packet mass), exact new optimizer and quantitative L1 stability, robust fixed H union-bound and substitution exclusion, actual frozen guard and fixed-density matching cut measured at NEW price support. Supplementary finite checks: 100 random order-12 graphs were audited over all genuine proper subsets for the robust property, 14 satisfied it; proof for arbitrarily large fixed H is the analytic union bound, not that enumeration. No computation of an enormous base power optimizer claimed, existence via compactness. No independent new worker, no Lean.

**Status OPEN.** Exact countermodel to a tempting reduced closure mechanism, not the conjecture. Full original optimum and its extra quantitative constraints remain the first unexploited ingredient required to force same-bank localization.
