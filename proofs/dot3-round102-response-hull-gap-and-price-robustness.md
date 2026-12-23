# Round 102 — Exact native-response hull and an unbounded fixed-H relaxation gap

**PARTIAL / Narrow-role width OPEN.** A sharp obstruction to a new plausible closure mechanism: the original native-response hull of Dot1 R72.7 can overestimate true target packet rank by an unbounded factor, even in a fixed C6-free class, with both old fixed-prior prices optimized, arbitrarily tiny atoms, and ALL actual clique inequalities and bounded-order local packet tests imposed. An explicit corrected hull using only arbitrarily small *feasible old-price perturbations* recovers real packet width up to a known factor. This is not a counterexample to the full hard optimizer or EH.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9 (R72 handoff, late native hull), Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10 (R53 additional correlation-tail proof), Dot3 197125a11c92f9eed252aeccc4dfa7a39c2a7c51, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read latest R72 native hull §7 and R53 §5 actual correlation bill. R53's late strengthening and R101 each replace singleton activation by a genuine common-exterior correlation cost; neither controls it. R72.7 proposes an explicit new LP lower-bound route; the present round determines its exact strength and limitation before it is treated as a width theorem. Only Narrow-role width.

## 1. Exact elimination of all portfolio response flows

Use any finite actual physical graph and original feasible weights w>0 for homogeneous sets of desired type (stable for consumed e=1; clique for e=0). This finite result does not require that w is log-optimal. Write I for a true homogeneous set of that type, w(I)<=1. Equality is included in CLOSED conflict relation E_cl(x,z): x=z or the true e bit. Equality is only a comparison device, not a required distinct edge. Define
    R_T(w)=conv{(w_z 1_{z in I})_z : I actual homogeneous subset of T}.
This is the true weighted incidence hull. R_V is downward closed in the nonnegative orthant: thinning any label preserves actual homogeneity. Use a fixed real target T and r>=0 supported there of total <=1. Dot1's T_nat(T;w) consists of all such r with, for EVERY b in R_V, one actual closed-conflict flow of mass >=[|b|+|r|-1]_+, with unaries b,r and capacities b_x r_z/max(w_x,w_z). Responses for different b are not one simultaneous matching.

**Theorem 102.1 (exact finite form).** For EVERY actual homogeneous source I, let
    f_I(z) = [1-sum_{x in I:E_cl(x,z)} w_x/max(w_x,w_z)]_+.
Then
    r in T_nat(T;w) iff r>=0, support in T, |r|<=1, and
                    sum_{z in T} r_z f_I(z) <=1-w(I)
                    for EVERY actual homogeneous I.     (102.1)
This eliminates the source mixture and the response LPs, not the physical old price caps. In particular with w constant 1/k and true hom ceiling k, it is exactly
    r(T minus N_cl[I]) <=1-|I|/k for all actual I.       (102.2)
Here N_cl is union of actual closed conflict neighborhoods.

Proof. For given b, exact bipartite flow mincut (source and target are tagged copies of actual labels) is the minimum over U subset V and Z subset T of
    |b|+|r|-b(U)-r(Z)
        +sum_{x in U,z in Z:E_cl} b_x r_z/max(w_x,w_z).
It is >=|b|+|r|-1 exactly when for ALL U,Z
    b(U)+r(Z)-sum_{x in U,z in Z:E_cl} b_x r_z/max(w_x,w_z)<=1.
If |b|+|r|<=1 this also holds (all individual terms nonnegative except the subtracted expense), so positive-part convention is irrelevant. Maximize over Z, selecting the labels with positive contribution, to get
    |b|_U +sum_z r_z[1-sum_{x in U:E_cl} b_x/max(w_x,w_z)]_+ <=1.
Since b restricted to U is itself in R_V, quantifying all b and all U is equivalent to quantifying all b and taking U=V. The left side as a function of b is convex (sum of a linear term and nonnegative-weighted positive parts of affine functions). Thus it is bounded by the maximum over actual extreme weighted incidence vectors w 1_I, and those vectors themselves must pass the test. This proves both directions. For uniform w the positive part is 1 iff there is NO closed conflict and 0 otherwise, proving (102.2). QED.

The real hull R_T is inside T_nat by the independent actual-packet Hall proof in R72.7. Thus any violations of (102.1) give genuine rank-price certificates as R72 suggested. But the converse inclusion is false, even strengthening with many true finite local tests.

## 2. General obstruction construction: clique partition with independent exterior cliques

Let the physical target graph T have a partition into k>=2 actual cliques T_i of equal size h>=1. Construct one actual graph G by adding a nonempty clique Q_i for each i. Add all edges Q_i--T_i, no other Q_i--T edges, and NO edges between different Q_i. Within T do not modify any original edges. Each T_i union Q_i is a clique. Then alpha(G)=k: every stable I uses at most one label in each T_i union Q_i, and choosing one actual exterior Q_i vertex per i attains k. Take original stable weights w=1/k. Put the uniform TARGET probability r_z=1/(kh) on T, zero elsewhere, |r|=1.

Every actual stable I occupies |I| distinct blocks. Its closed positive neighborhood contains the ENTIRE T_i from every occupied block, regardless of additional original T edges. Thus r(T minus N[I])<=1-|I|/k. By (102.2) the SAME r passes EVERY original source portfolio, with the exact native flow tariffs, not just ordinary Hall. But any true old stable target incidence a has mass <=alpha(T)/k. If alpha(T)<k, r is not actual. Uniform source/target weights make this obstruction particularly transparent.

If omega(T)=h, the candidate r/w has the constant occupancy 1/h; thus even adding every actual clique inequality
    sum_{z in L} r_z/w_z <=1 for EVERY clique L in T       (102.3)
does not eliminate it. Moreover for EVERY actual substock A of T with |A|<=h, the restriction of r/w belongs to the actual stable-set indicator hull on T[A]: use mass 1/h on each of its actual singletons and the remaining nonnegative probability on the empty set. All bounded-order LOCAL incidence hull tests pass once h grows, not just pairwise marginal tests. This is a true physical graph obstruction; no invented graph or nominal sign is needed. It does not claim existence of one actual global target packet law.

## 3. Unbounded fixed-C6-free gap with both original prices log-optimal

For integer ell>=1 let F be the ell-fold lexicographic power of C5 (substitute a copy of the previous graph for each quotient vertex, cross edges exactly the quotient bits). F is vertex-transitive, |F|=5^ell, alpha(F)=omega(F)=2^ell. These follow from the substitution formula: a stable/clique set meets a corresponding stable/clique set of quotient roles and picks at most the extremal number in each module; the bound attained by separate actual optimal sets. Vertex transitivity follows recursively from transitivity within each copy and on the C5 quotient.

Let q=2^ell. List all maximum cliques of F, their number k. Every vertex belongs to the same positive d of them (transitivity), so k q=5^ell d. Replace each F vertex by d independent copies, one labelled by each maximum clique of F containing that vertex, with actual cross bits inherited. For each original maximum clique choose the corresponding copy of each vertex: these are disjoint real cliques, and they partition all copied vertices. Each has size q; the target alpha is 2^ell d, omega=q (copy labels independent). Further replace every copied vertex by a clique of L vertices; each original partition clique grows to a clique T_i of size h=qL. This final actual T has
    |T|=k q L, alpha(T)=2^ell d, omega(T)=qL=h,
    k/alpha(T)=5^ell/(2^ell*2^ell)=(5/4)^ell.           (102.4)
It remains vertex-transitive as an induced graph even though its particular partition labels need not be invariant under automorphisms. Apply §2 construction with each exterior Q_i of size L.

The full G is induced-C6-free. To see the required localization: C6 is prime. For any nontrivial proper module M in the cycle, some outside vertex sees all M by connectivity and module uniformity, so |M|<=2; if |M|=2 it must consist of that vertex's two cycle neighbors. Another exterior neighbor of one of these distinguishes the two in C6. This is impossible for a module. In any induced prime graph in a substitution, its intersection with each actual module is a module of the induced pattern. Thus either the prime is wholly inside one module or at most one vertex in each module and the pattern already appears in the quotient. Starting from C5, neither its lex powers nor independent or clique substitutions introduce a C6. Finally every exterior vertex in Q_i is simplicial (its neighbors form a clique). No induced C6 can contain a simplicial vertex, so adding the exterior cliques preserves C6-freeness. All H here are the SAME fixed H=C6, not changing with ell or k.

Choose a true original maximum stable packet law: with probability 1/2 choose an independent uniform vertex from each Q_i; with probability 1/2 choose a uniform actual t in T and one uniform vertex from each exterior group other than its real group i. Every draw is an actual k-label stable set. Define original m as its old weighted incidence, so all original labels have positive mass:
    m(T)=1/(2k),  m_z=1/(2k |T|) on T,
    m(Q_i)=(1-1/(2k))/k,  m_z=(1-1/(2k))/(k L) on Q_i.
Then w=1/k is exactly old stable fixed-prior log-optimal, from the saturated packet identity (or Jensen test on true law against any other feasible price). Independently choose actual optimizing clique prices v at this SAME fixed m (finite positive feasible price polytope, maximum attained with positive entries). No need to compute them; both prices are separately log-optimal on actual full owner. This is not assumed to be the original hard positive score optimizer.

The original y=max(max atom, max actual positive open row) lies between absolute constants times 1/k: exterior Q_i rows have within-clique weight at least (1-1/L)m(Q_i), target rows see at most m(T)+m(Q_i); for L>=2 these bounds suffice. Complement is dense since graph is globally sparse. Thus p=1/y=Theta(k). Take L=ceil(exp((log(k+1))²)). Then M<=1/(k L)=p^-omega(1). All atom and radius statements are about real original labels and measure, not quotient size.

For actual tau=mu_T, uniform on T, r=tau of mass1 passes the exact response hull; also (102.3) and ALL local packet hull tests on at most h labels. Hence min D(tau||r) over even this strengthened response hull equals 0. For the true R_T(w), log-sum gives
    min_{b in R_T(w)} D(tau||b)>=log(k/alpha(T)).
Equality since the uniform average over maximum actual stable sets of vertex-transitive T is the uniform old weighted incidence of total alpha(T)/k (and it is positive). Thus
    true G_u^T(tau) = ell log(5/4), whereas relaxed G=0. (102.5)
This unbounded loss persists when both original fixed-prior ranks are optimized and M is smaller than every fixed power of 1/p, even with arbitrary fixed-order local tests. It is an obstruction to the RESPONSE HULL relaxation, not to the underlying two-bank claim or EH.

Full optimizer audit: the example necessarily fails the hard positive conditions. On each exterior Q_i, feasibility gives some v_z<=1/L, while u=1/k and m_z asymptotic 1/(kL); the product singleton lower K m_z^s is violated for s,xi->0 under the hard scale of the project. Its full original score is NEGATIVE: the uniform Q_i conditional average log v <=-log L by clique feasibility and Jensen; E log u=-log k; m(exterior)=1-1/(2k). Meanwhile H(m)<=log(k(q+1)L), log q=O(log k) since k>=5^ell/q; xi log p=o(log k) when xi->0. Thus sH(m)+E log(uv)-xi log y<0 eventually for s,xi->0. No claim about full first/second order prior optimization. These checks distinguish exact finite portfolio obstruction from any putative counterexample at the full hard optimizer.

## 4. Corrected response hull: all sufficiently nearby original feasible prices

There is a finite strengthening which controls the relaxation gap and identifies precisely what was missing. Fix eps in (0,1). For ANY globally feasible nonnegative trial a on the real homogeneous-set constraints, define positive trial
    w^{eps,a}=(1-eps)w+eps a.
It is feasible on the SAME owner. If w is original fixed-prior optimum then
    0<=E_m log(w/w^{eps,a})<=-log(1-eps).
So every such trial can be taken arbitrarily close in ORIGINAL objective cost; no need to go to a different owner. For r supported on actual T define
    r^{eps,a}_z=(r_z/w_z) w^{eps,a}_z.
Let T_eps(T;w) consist of r>=0, |r|<=1, supported T, satisfying the actual response hull test (102.1) for r^{eps,a}, with weights w^{eps,a}, for EVERY feasible a (in particular its total <=1). R_T(w) lies inside this set: if r is a true common packet incidence, use exactly its same actual packet law with the tilted weights, then the independent actual Hall response argument applies at those weights. This does not assume any new optimizer.

**Theorem 102.2 (quantitative recovery from price-robust response).** For every r in T_eps, put
    C_eps(r)=[1-(1-eps)|r|]/eps
             =1+(1-eps)(1-|r|)/eps >=1.
Then r/C_eps(r) is a TRUE original weighted packet incidence on T. In particular saturated |r|=1 is already actual, and all r lose at most the factor 1/eps. For any true probability rho on T,
    min_{r in T_eps} D(rho||r)
       <= min_{r in R_T(w)} D(rho||r)
       <= min_{r in T_eps} [D(rho||r)+log C_eps(r)]
       <= min_{r in T_eps} D(rho||r)+log(1/eps).         (102.6)
If |r| close to 1 the exact factor is sharper.

Proof. Actual response hull requires total<=1. Thus for EVERY real feasible trial a,
    (1-eps)|r|+eps sum_z (r_z/w_z)a_z <=1.
Dividing by eps bounds the support functional of r/w by C_eps against ALL nonnegative feasible a. Let P be convex hull of all actual homogeneous set indicators in V, downward closed in the nonnegative orthant. A nonnegative vector outside P admits a nonnegative separating linear functional (replace negative coefficients by zero using downward closure of P); normalizing that test by its maximum on P makes it a feasible nonnegative homogeneous price. Consequently bounding every such price test by 1 is EXACTLY membership in P. Apply this to r/(C_eps w). It is zero outside T, so an actual indicator mixture realizing it uses no label outside T (nonnegative inclusion probabilities). Multiply back by original w. This is true packet recovery with the SAME original prices. The entropy identity D(rho||r/C)=D(rho||r)+log C and inclusions give (102.6), including infima by compactness or limits. QED.

This is why any of the mass-one counterfeit vectors in §3 is excluded by an arbitrarily small perturbation of old prices. Explicit test: a=1/alpha(T) on T and zero elsewhere is a true feasible global stable trial, so sum (r/w)a=k/alpha(T)>1. The tilt sends its mass above 1 immediately. For smaller target mass the needed perturbation is measured by C_eps. A source portfolio hull restricted to the original price alone is not enough, nor is adding fixed-order target incidence tests.

The corrected test necessarily uses the full family of feasible trial prices, whose mass inequalities already encode the actual homogeneous set support function. It is a rigorous recovery criterion, NOT a new independent algorithmic solution to that support-function problem or to EH. Finding a controlled family of inexpensive trial tests that forces membership or a required-sign flow on the specified cut from the fixed-H full optimizer remains open. This distinguishes the corrected response hull from an unproved assertion that the old native response constraints alone suffice.

## 5. Handoff

Use exact test (102.1) to evaluate Dot1 R72.7 and original response fields without solving a separate flow for each convex portfolio. The unbounded C6-free gap (102.5) rules out replacing the true old packet incidence hull by this relaxation merely using H-freeness, tiny atoms, both fixed-prior rank KKT identities, clique inequalities, or fixed-order actual local tests. The price-robust variant (102.6) is valid with exact and original price-cost bounds, but does not force literal requested-bank native payment from full score. First unresolved implication remains forcing the necessary same-cut supply or strict original global gain by true full-optimizer hypotheses. Do not spend the next round proving equality of the original response hull and real packet hull. Narrow-role width OPEN; neither Strict Overlap nor Cyclic Consistency addressed.

Finite checks: experiments/check-dot3-round102-response-hull-gap.js checks real maxflows against exact soft mincut formula, convex mixtures, and the complete ell=1 physical obstruction (C5 independent-copy partition into 5 actual cliques with simplicial exterior). General growing family and robust-price theorem proved above, not inferred from computation. No Lean/formal certification.
