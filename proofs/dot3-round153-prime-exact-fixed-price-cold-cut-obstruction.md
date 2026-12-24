# Round 153 — Prime exact fixed-price optimizer with a broad cold matching cut

**OBSTRUCTION, stronger than R152; Narrow-role width OPEN.** R152 could be dismissed by an extra requirement that the original physical carrier be prime. Here the actual final graph is PRIME, H-free for one fixed prime forbidden H, with exact joint power-price optimum, exact inherited weighted rank floor, exponentially tiny atoms, and a frozen-guard two-bank weak positive matching law of fixed density. Its native value goes to zero exponentially. No false exact power comparison after modifying edges, no unsupported assertion that reoptimization preserves primeness. The prime graph is an actual induced graph of representatives of true modules, with new ORIGINAL prices defined by genuine ranks and a proved exact comparison. It is not a rank transfer in a proposed proof on a user's fixed bank. This rules out using fixed-price Gibbs + prime carrier + fixed H-freeness + old rank floor alone at these parameters. Full variable-reference/radius/cardinal hard optimum is NOT established and general EH is NOT refuted.

Synchronization: Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a (R84 final audit), Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 e3eb8c0a0d521a361ff956457a7760fb20e5827c (R152), Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read R84 audit: true stationary/actual tree descent, same-age replay, nonconvertible Hall, prime relaxed-lift obstruction and unresolved variable activity/foreign bank. R152 exact fixed-price cold cut prompted removal of its genuine large-module loophole. No new agents, no Lean.

## 1. Statement

Choose arbitrary fixed parameters 0<2d0<T<S<1, with T,S as small and separated as desired. There exist a fixed graph H, constants D,c,C>0, and a sequence of finite PRIME actual H-free graphs G_k with positive normalized old physical measures m_k and feasible old stable/clique weights u_k,v_k such that:

(1) EVERY feasible trial pair a,b on G_k obeys
    sum_v m_k(v) [(a_v b_v)/(u_k(v)v_k(v))]^(1/T) <=1.     (153.1)
Hence true fixed-price power comparison also at S, exact stationary packet laws, and inherited rank product alpha_{u_k}(B)omega_{v_k}(B)>=m_k(B)^T on every actual induced stock, by normalized-rank trials extended zero. Max original atom <= C exp(-ck).

(2) There are two fixed actual disjoint role banks, each an actual subbank of a distinct cofiber of ONE actual frozen guard, literal positive cross matching, genuine weak positive pair law with normalized unaries sigma,tau<=D m_k, D independent of k. But the true original native flow at rows sigma,cols tau, actual e arcs sigma_x tau_y/max(u_k(x),u_k(y)) on that pair of banks is <=C exp(-ck).

Here prime means no proper module of size >=2. H chosen once depending on the initial finite alphabet and parameters, fixed for all k. There is NO assertion about full hard optimizer variable radius/reference/cardinality comparisons, selected p-scale, near-uniform atom ratios, or fixed one H as temperatures tend to zero. Precisely these extra properties may exclude the construction.

## 2. Finite base and inner tensor powers (R152)

Use R152 §2–3 construction at temperature d0. A finite random-like Q with alpha(Q)omega(Q)<|Q|^d0 exists by elementary random graph union bound (both homogeneous numbers O(log |Q|)). Maximize Z=sum (u_i v_i)^(1/d0)>1 over its two compact feasible homogeneous-packet polytopes. Restrict to actual positive-product support Q0 on N labels. Its positive feasible u_i,v_i and m_i=(u_i v_i)^(1/d0)/Z satisfy exact joint comparison at d0. Extend trial prices zero to original finite graph to justify optimality after restriction. By Jensen same at any t>=d0,t<=1. Q0 is neither complete nor empty. Exact fixed-m log optimality and saturated packet laws as R152. In particular max(m_i/u_i),max(m_i/v_i)<=Z^-1.

No u_i or v_i equals 1, by R152 argument: e.g. v_i=1 would make i isolated; remaining stable prices scale by1/(1-u_i), feasible on rest, so original optimum would satisfy Z<=u_i^(1/d0)+(1-u_i)^(1/d0)Z<Z. Complement symmetric. Also Q0 has no true OR false twin pair: for nonadjacent external twins move their combined stable price onto the endpoint of larger clique price, remains feasible, strictly increases objective by strict power; for adjacent twins interchange stable and clique. Consequently Q0 has no isolates, universal vertices, or identical external rows of a pair. It need not already be prime.

Let F_k=Q0^[k], true lex power, with tensor mu_F,u_F,v_F. R152 induction using true module ranks proves exact joint comparison at d0 on F_k, hence single-price comparison at d0 and at all larger temperatures. Every actual stable or clique packet I in F_k has mu_F(I)<=Z^-k (sum old w weight<=1, max mu_F/w_F<=Z^-k). Put rho=Z^-1<1. Max inner u_F and v_F tend to zero exponentially.

## 3. Twist ALL intermodule matching interfaces

Start Q0[F_k] (k+1 tensor layers), label (i,z) with z an actual common inner index. In the actual graph M_k keep within-module F_k unchanged. Between DISTINCT outer i,j, use the literal bit
    adj((i,z),(j,z')) = adj_Q0(i,j) XOR 1_{z=z'}.
Thus add a perfect matching on each originally anticomplete interface, delete a perfect matching on each originally complete interface. Keep old tensor m0,u0,v0 for now.

Old weights feasible for both signs for k sufficiently large. Consider any actual compatible packet of the chosen sign. Modules contributing >=2 actual labels will be called large just for this proof. A large module must have the BASE compatible bit to EVERY occupied other module: if base bit incompatible, only one matching flip to compatible is available for any outside label, cannot be compatible to two distinct labels in large module. Hence large modules form a base compatible outer set. Actual old weight in each <=its outer weight. If any singleton modules also occupied, choose j of maximal corresponding outer w among them; j together with all large is base compatible, so their available combined budget >=w_j for the singleton part. Actual singleton total <=N w_j max inner w<=w_j for late k. If no singletons, base budget already gives <=1. Applies equally to u0 and v0. All bits checked on actual packets.

## 4. Quantitative moment comparison on twisted graph

For any 2d0<t<=1 and all feasible ACTUAL trials a,b on M_k, define
    E_k(t)=N (N rho^k)^(t/2-d0).
Then
    sum_v m0(v)[a_v b_v/(u0(v)v0(v))]^(1/t)
       <= (1+E_k(t))^(2/t).                              (153.2)
The old tensor weights need not be exactly power-optimal after twisting. This uniform bound on ALL trials is enough to reoptimize exactly.

Proof. Write r=t/2>d0, A_i=actual stable rank of a restricted to module i, B_i its clique-rank analog for b. All <=1. Define per-module moment prices
    C_i=(sum_z mu_F(z)(a_{iz}/u_F(z))^(1/r))^r,
    D_i=(sum_z mu_F(z)(b_{iz}/v_F(z))^(1/r))^r.
For every genuine base stable packet of outer labels I, choose actual stable packets inside its modules sequentially: in module i take actual a-maximizing stable packet after excluding all indices already used by previous chosen packets. Previously chosen inner label sets are all true compatible packets in F_k even if chosen at trial price, so removed ORIGINAL mu_F mass <=N rho^k. Let A_i' be actual maximum in remaining bank. Inner single-price d0 comparison normalized by A_i yields sum mu_F (a/u_F)^(1/d0)<=A_i^(1/d0); residual comparison normalized by A_i' gives r-moment <=(A_i')^(1/r) on retained subset. Zero ranks trivial by extension zero. Hölder gives removed r-moment <=(N rho^k)^(1-d0/r) A_i^(1/r). By subadditivity of power r<=1,
    C_i <= A_i' + (N rho^k)^(r-d0) A_i
        <= A_i'+(N rho^k)^(r-d0).
All chosen inner indices disjoint across modules in I, so their union genuinely stable in twisted graph: matching flips only at equal index, base outer set stable. Hence sum_{i in I} A_i'<=1, and vector C/(1+E_k(t)) globally feasible stable on Q0. Same proof for every base clique, sequentially choosing actual clique packets, proves D/(1+E_k(t)) feasible clique on Q0. No claim top true trial module ranks themselves feasible after twists.

Hölder WITHIN each original module gives
    sum mu_F[(a/u_F)(b/v_F)]^(1/t) <= (C_i D_i)^(1/t).
Apply original base joint comparison at t to C/(1+E_k(t)),D/(1+E_k(t)) and obtain (153.2). This simultaneous argument handles deletion AND addition of matching flips, not just one modified interface. Error exponentially small at fixed t>2d0.

## 5. Exact joint reoptimization on actual support

Maximize actual objective
    Z'_k=sum_v m0(v)[a_v b_v/(u0(v)v0(v))]^(1/T)
over compact feasible trial pair polytope on M_k. Old weights feasible (large k), so Z'_k>=1. Choose maximizers a*,b*. Set m'(v)=m0(v)[a*_v b*_v/(u0(v)v0(v))]^(1/T)/Z'_k; restrict to the actual induced positive product support M'_k with these positive prices. Exact (153.1) on M'_k follows by extending feasible trials zero to M_k. Exact log optimum and rank floor T follow as before. No measure merely assumed preserved; prove it now.

Choose fixed t' with 2d0<t'<T. For random label under m0, let A=[a*b*/(u0v0)]^(1/T). E A>=1, E A^{T/t'}<=1+O(exp(-ck)) by UNIFORM bound (153.2) at t'. With r=T/t'>1, g(a)=a^r-1-r(a-1)>=c_r min((a-1)^2,|a-1|) for all a>=0, by strict convexity/Taylor/positive compact infimum and superlinear tail. Thus E g(A)<=O(exp(-ck)), E|A-1|<=O(exp(-c'k)) by square-root estimate on |A-1|<=1 and linear tail. Also Z'_k=E A=1+O(exp(-ck)) by (153.2) or Jensen (constants may change). Hence, using m'=0 on deleted labels only for this comparison,
    ||m'-m0||_1 <= C exp(-c k),  max m' <= C exp(-c k).    (153.3)
This is exact reoptimization, not an approximate fixed-price assumption.

Let E_k_good consist of inner indices z for which ALL N associated labels remain in actual M'_k and all satisfy m'(i,z)>=m0(i,z)/2. A union bound with the actual L1 difference, divided by each fixed outer m_i, proves mu_F(E_k_good)>=1-C exp(-ck). In particular >=4 distinct indices late. Consider P_k, actual induced graph on all these common-good labels. It is exactly the twist of Q0 by F_k|E_k_good. Its m'-mass tends to 1 exponentially. No assumption that optimizer kept every original label.

## 6. Prime core and exact prime quotient of optimized support

First, every complete-index twist Q0×E with |E|>=4 is PRIME, whatever inner graph on E. Proof. A genuine module M with two selected indices z,z' in one fiber i must include (j,z),(j,z') for ALL other j, since each corresponding outside vertex would distinguish the two via its actual matching flip. Now all fibers have at least those two. Any further selected index in any fiber similarly forces all its copies. Thus M is Q0×T0 for some T0 subset E with |T0|>=2. If T0 proper, outside (i,z) with z in E\T0 sees base mixed bits on outer rows j≠i since Q0 has no isolated or universal vertex, impossible for a module. So M whole. If instead M has at most one label per fiber but >=2 labels from different i,j, base i,j not twins, hence some l≠i,j has different bits to them. Choose actual index of E distinct from their two indices and from a selected label of fiber l (if one), possible since |E|>=4. This outside label in l sees the different base bits, contradiction. Thus P_k prime.

Any module of M'_k that contains all of P_k must be the whole graph: every actual outside vertex not in P_k has inner index outside E_k_good (all N labels at these indices are present). It sees base mixed signs on P_k across the other outer fibers, so cannot stay outside such a module. Intersection of any actual module with P_k is a module of the induced P_k. Therefore EVERY proper module of optimized M'_k meets P_k in at most one real label.

Second, optimized M'_k is connected AND co-connected. Suppose >=2 connected components, actual old stable ranks U_j>0 with sum U_j<=1 (actual union of max stable sets across components). For each component, trial boost stable price on it by 1/U_j, keep old clique price there, zero both outside, globally feasible. Exact joint comparison at T gives m'(component j)<=U_j^(1/T). Summing forces 1<=sum U_j^(1/T)<1, contradiction since T<1 and all U_j positive. Complement same for clique ranks. This uses full exact price comparison, not approximate score.

For completeness, maximal proper true modules partition any connected co-connected graph on >=2 vertices. They cover since singletons modules. If distinct maximal modules A,B overlap but neither contains other then A union B is a module (any external vertex sees each constantly, common point forces same sign), hence maximality forces union whole. Three nonempty sets A\B,B\A,A intersect B have all cross bits equal: a vertex outside B is constant on B, and outside A constant on A, so the bit between any a,b also equals their bit to a common c, giving one common value across all three sets. Then graph or its complement disconnected, impossible. Hence disjoint. Quotient by this partition is prime: any proper nontrivial module of quotient lifts to a true proper module strictly containing a maximal constituent. All intermodule adjacency constant by actual module definition.

Apply to M'_k. Each quotient class contains at most one P_k label, so number of quotient vertices >=|P_k|. Define **new actual graph G_k** by taking one real representative per maximal module, using its P_k label when present. Its adjacency is the true quotient sign, an induced graph of M'_k, so prime and H-free once H-freeness shown below. This quotient is part of the COUNTEREXAMPLE construction, not a renormalization of an original fixed-bank proof. On its actual selected representatives set new measure m_k(C)=m'(C) and genuine prices u_k(C)=alpha_{a*}(C), v_k(C)=omega_{b*}(C). They are positive, globally feasible via actual compatible max packet composition. Exact joint comparison at T TRANSFERS: for ANY feasible quotient trial U_C,V_C, lift prices on each actual class by factors U_C/u_k(C), V_C/v_k(C) relative to a*,b*. Actual module adjacency guarantees lifted feasibility on entire M'_k. Apply its exact comparison, sum within each C with m'(C), yields exactly (153.1) on G_k. No loss, no new reoptimization that might delete labels again. Rank floor (T) follows as usual. Max m_k(C)<=max m' + m'(M'_k\P_k), exponentially small by (153.3), since at most one core label per class. This eliminates the genuine prime-owner loophole of R152.

## 7. A single fixed forbidden H for all twisted graphs

Fix N=|Q0|. Choose a large h>N and a graph H on h with the following robust property: for every proper A of size a>=2, its outside adjacency columns into A are NOT of the following kind: all columns constant except at most (N-1)a columns, each exceptional column differs from some constant vector at exactly one coordinate. This is stronger than primeness; H fixed once N fixed.

Existence by random graph union bound, independent crossing bits for each fixed A. For a=2 or 3, at most (N-1)a mixed columns with finitely many possible exceptions (<=2a), count <=2^b times polynomial in b of fixed degree O(N), b=h-a; probability <=poly(h)2^(-(a-1)b), union over O(h^3) such sets tends zero. For a>=4, even dropping exception-count limit, each column has at most 2a+2 allowed patterns, so probability <=[(2a+2)/2^a]^b<=2^(-ab/8); check a=4 then monotone inequality. Group by l=min(a,b), ab>=lh/2, <=2 h^l choices, total <=2 sum_l(h 2^(-h/16))^l=o(1). Thus choose one H satisfying robust property.

H is prime, so each actual inner lex power F_k is H-free: a prime induced H spanning substitution modules has at most one selected label from any module, hence order<=N; otherwise contained in one and induct. If induced H spans top modules of twisted M_k and any module contributes a proper subset A of size>=2, outside adjacency columns are constant except matching-index flips, each column at most one exception. Across all outside modules, at most (N-1)|A| such columns (each inner index in A has at most N-1 matching copies). This contradicts robust property of H. Thus at most one H label per top module, also impossible. Consequently all M_k H-free, all induced optimized M'_k H-free and quotient representative graphs G_k H-free. This same fixed H survives both added AND removed matching interfaces. Not a changing forbidden target with k.

## 8. Broad cold cut in the exact PRIME final graph

Use original nonadjacent, non-false-twin outer pair i,j; some outer g≠i,j distinguishes. All P_k labels lie in distinct actual quotient vertices. Choose ONE actual guard label (g,z0) of P_k; omit index z0 from E_k_good (mu_F mass tiny). Define X,Y as quotient reps of P_k labels (i,z),(j,z) for remaining common-good indices. Because i,j base nonadjacent, actual twisted interface EXACT positive matching. Edges to actual guard equal base bits since indices differ from z0; distinct real sign cofibers. Other original module labels not silently merged into mobile banks. In the actual prime graph, adjacency between these representatives is unchanged from P_k.

Take true weak diagonal law with index probability mu_F normalized on retained indices, total inner mass>=1/2 late. New quotient measure of each involved label >=m'(i,z)>=(m_i/2)mu_F(z) (and mirror). Hence both marginals <=D m_k where D=4/min(m_i,m_j), constant in k. Exact new rank floor singleton implies u_k(v)>=m_k(v)^T. Required native arc sum on matching <=
    C sum_z mu_F(z)^(2-T)
       = C (sum_{i in Q0} m_i^(2-T))^k,
base strictly <1. Actual native maximum bounded by this sum, no abstract capacity. This establishes broad cold pair on fixed actual banks of PRIME exact fixed-price optimized graph. All atom/guard statements verified on actual representatives and same new measure. Graph size grows since |P_k| grows, but no claim of uniform original atom-to-count ratio. (All powers here fixed base, not forbidden H growing with k.)

## 9. Interpretation and audit

R152's remaining genuine modules cannot explain this countermodel any more. Exact fixed-price power comparison, stationary packet laws, prime carrier, tiny atoms, H-freeness and rank floor (even with T<<S) still allow a truly cold broad matching cut at arbitrarily large size. Under these *reduced* premises, uniform native gate on this H at fixed D is false. Thus an argument that only invokes R84 stationary packet / R150 power comparison / R151 Hall and prime reduction must not claim it has used the missing full original optimum. Need exploit full variable prior/reference/radius/cardinality score and H-dependent parameter hierarchy. In particular exact matching perturbation + prime quotient here is not a safe transformation of a user's original H-free bank problem; it constructs a countermodel using new actual graphs. The original EH conjecture remains OPEN; no assertion these prime graphs violate polynomial homogeneous set conjecture or meet all full original hard optimizer hypotheses.

Analytic audit: literal flips feasibility of old weights even when singleton modules span incompatible outer edges; exact uniform trial moment inequality with sequential OLD-packet index deletions and doubled moment exponent; reoptimization exact on support and L1 stability via higher moment; prime complete-index twist using no twins, no isolates/universals; actual connected/co-connected from strict power at T<1; real maximal module decomposition and exact price lifting to representative quotient; robust fixed forbidden H via crossing matrices; guard index removed, broad true diagonal law and new price singleton native bound. Finite supplementary checks: all 64 order-4 inner graphs twisted with base P4 (actual 16-vertex graphs) exhaustively checked all proper subsets for nontrivial module, zero nonprime. NOT a full optimizer-existence test or a universal EH proof; no independent new worker, no Lean.

**First unpaid implication:** identify and apply actual FULL variable-reference/radius/cardinality comparisons or other proved H-dependent hard constraints to exclude this prime-like foreign/matching regime on the original specified banks. Any such claim needs the extra hypotheses explicitly; changing target bank or merely citing prime structure is insufficient. Narrow-role width OPEN.
