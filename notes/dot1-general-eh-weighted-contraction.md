# Weighted least violations: real contraction, soft leakage, and activated narrow cells

**PARTIAL.** Working with weighted minimality makes the missing rank-expansion step an explicit physical inequality. There is no proof that an arbitrary fixed H forces it.

## 1. Weighted target and rank invariant

Fix q≥1. For a graph G, choose nonnegative a,b weights normalized so any stable set has a-sum ≤1, any clique b-sum ≤1. Set z_v=(a_v b_v)^q and Z=Σ z_v. W_q means all such Z≤1. If all H-free graphs satisfy W_q, constant weights give P(G)≥n^(1/q), hence max(α,ω)≥n^(1/(2q)). Conversely, failure of EH for fixed H provides an H-free weighted violation of W_q for every fixed q (constant weights). If H of smallest order is chosen, every proper order pattern J has a fixed W_(q_J) hereditary exponent: use its EH theorem and the elementary normalized-weight implication in the physical note. Choose q>max q_J and q≥4 before considering a least-order W_q violation. For a prime H one may also realize the exact weighted obstruction inside a physical lexicographic power; see §5.

At a least-order W_q violator, for any proper induced U define A_U=max stable a-sum, K_U=max clique b-sum, C_U=A_U K_U. By normalizing original weights on that proper graph,
$$
Z(U)=\sum_{v\in U}z_v\le C_U^q .
$$
If either factor vanishes the left side is zero. Every z_v≥Z−1>0 (delete v), so 1<Z≤n/(n−1), n≥2. The invariant is actual realizable weighted homogeneous capacity, not number of labels.

## 2. A strictly rank-growing contraction, with fractional exterior corrections

Let U contain at least two actual vertices, and choose w∈U, a stable I⊆U of a-mass A and a clique K⊆U of b-mass B. Remove U\{w}; the quotient is induced H-free on actual representatives. Give w the weights (A,B). On an outside vertex v nonadjacent to w, reduce a_v to (a_v−a(N(v)∩I))_+, leaving b_v unchanged. On an outside v adjacent to w, reduce b_v to (b_v−b(K\N(v)))_+, leaving a_v unchanged. These corrected weights are feasible. In a stable set using w, ignore exterior vertices with corrected weight zero and replace w by those members of I not adjacent to the retained exteriors. Their lost weight is at most the sum charged. The original stable weight bound now verifies feasibility. The clique proof is dual. A set avoiding w only lost weight. One need not make all of U a true module, or pay for unrelated distinctions to vertices not in I,K.

Define the **actual exterior cost**
$$
C_{\rm ext}=\sum_{v\notin U} z_v[1-(1-\theta_v)_+^q],
\qquad \theta_v=
\begin{cases}
a(N(v)\cap I)/a_v & vw=0,\\
b(K\setminus N(v))/b_v & vw=1 .
\end{cases}
$$
Terms with zero denominator and objective zero are zero. By smaller-order minimality,
$$
C_{\rm ext}\ \ge\ (Z-1)+(AB)^q-Z(U).
$$
A hard deletion version deletes all offending outside vertices, charging their full z-mass. If U is an actual module, no deletion or correction is needed and choose maximizing I,K. Hence every least weighted violator is prime regardless of H. Internal fibre modules need not be modules of the ambient G; it is exactly this exterior distinction that matters. More generally, each contraction preserving nonnegative objective gain leaves a genuine smaller weighted violation, and cannot continue indefinitely to a singleton. The unresolved existence of an eligible move cannot be smuggled into this finite stopping fact.

If U is assembled from disjoint proper cells B_i with a proved exact W_p quotient, p<q, then normalized lifted ranks give
$$
C_U^q\ge\left(\sum_i Z(B_i)^{p/q}\right)^{q/p}.
$$
With equal retained z masses z>0 this yields capacity surplus at least (k^(q/p)−k)z, whether the banks have linear or narrow cardinalities. Choose maximizing witnesses to apply the exterior cost. There is growth in a certified weighted rank, not merely more packets. If U=V this inequality already contradicts normalized C_U≤1. If only a smaller witness mass can be paid externally, use its actual AB in the contraction formula.

### An alternative exact test on two extremal exterior shores

For a fixed physical representative w∈U, do not change any outside weight. Let S_w be a maximum-a stable set among outside nonneighbours of w, and T_w a maximum-b clique among outside neighbours. The largest feasible proxy weights at w are independently (1−a(S_w),1−b(T_w)); this follows by the actual stable/clique sets in the smaller graph. Minimality implies that their product to power q is at most Z(U)−(Z−1). Let I,K maximize A_U,K_U. If τ_s is the minimum a-weight vertex cover of wrong edges between I and S_w, and τ_c the analogous b-weight cover of wrong nonedges between K and T_w, cleaning shows 1−a(S_w)≥(A_U−τ_s)_+, and 1−b(T_w)≥(K_U−τ_c)_+. Hence
$
(1-\tau_s/A_U)_+(1-\tau_c/K_U)_+
  \le \left(\frac{Z(U)-(Z-1)}{C_U^q}\right)^{1/q}.
$
For an exact W_p packet of k equal z-mass blocks, this forces τ_s/A_U+τ_c/K_U≥1−k^{1/q−1/p} for **each** real w, with strict excess improving the bound. A cheaper cover on these *two actual extremal witnesses* for one physical representative suffices. This is a more precise demand on a compatibility proof than low exterior density everywhere; no quantitative conclusion follows merely from abstract witness signs or from a module within a different fibre.

## 3. Weighted sampling on narrow cells, with an explicit positive-budget condition

Let U have total mass β=Z(U)>0, and let t,u be minima of A_S,K_T over actual supports S,T⊆U of mass at least (1−ε)β, 0<ε<1/2. Their minimizers intersect in mass ≥(1−2ε)β, so t u≥((1−2ε)β)^(1/q) for proper U. There are smooth laws on stable witnesses of *clipped* a-mass exactly t, and clique witnesses of clipped b-mass exactly u. For the stable proof start capacities z_v. While positive support has original z-mass ≥(1−ε)β, take a genuine stable set of a-mass at least t there and clip its weights to sum t. Give it mass λ=min z_v^remaining/ā_v over its positive clipped coordinates, subtract λ ā_v from each used capacity. At least one coordinate vanishes every step. Total coefficient mass is ≥εβ/t (consumed capacity ≥εβ, each unit λ consumes t). After normalizing, the clipped a-mass marginal satisfies E ā_v≤t z_v/(εβ). Dual for b. This controls actual physical vertex contributions, even if raw cardinality is n^α and a,b vary enormously.

**Exterior variance sufficient bound.** Take w independently with probability z_w/β in U, and sampled clipped witnesses as above. Write r_v=Z(N(v)∩U)/β for outside v. The contraction feasibility remains true with the clipped weights. Since 1−(1−θ)_+^q≤qθ, independent averaging gives an actual choice whose exterior cost is at most
$$
\frac{q}{\epsilon}\sum_{v\notin U} z_v r_v(1-r_v)
      \left(\frac{t}{a_v}+\frac{u}{b_v}\right).
$$
Indeed when vw=0 the sign probability is 1−r_v and the expected crossed stable mass ≤(t/ε)r_v; the clique term reverses both. This is measured in reverse-weighted actual endpoint contacts, not uniform edge density. In an exact W_p packet of k equal z-mass cells (p<q), apply W_p on the intersection of robust minimizers:
$$
(tu)^q\ge \beta\, k^{q/p-1}(1-2\epsilon)^{q/p}.
$$
For each cell intersection mass x_i≤β/k; Σ x_i^(p/q)≥(β/k)^(p/q−1)Σ x_i. Hence if the weighted variance charge is below (Z−1)+β[k^(q/p−1)(1−2ε)^(q/p)−1], contraction closes a contradiction without assuming U is a true ambient module. This is a fixed-H *sufficient input,* not supplied by Dot-2's cardinal module budget.

**Internal wrong-sign transfer by weighted covers.** For a bipartite wrong graph on two real sampled stable witnesses, with vertex weights η_v≥0, induced matching cap R gives a vertex cover of total weight ≤√(2R Σ_(vw wrong)η_vη_w). For rational weights blow up each vertex into independent clones proportional to its weight. An induced matching cannot use two clones of the same original endpoint; otherwise an off-diagonal cross edge joins two matched pairs. A cover in the blow-up may be made all-or-nothing on each clone class: if any clone not covered, all its neighbours are covered. Apply the unweighted matching inequality ν²+Rν≤2Re and König, divide by the squared scale, and pass by rational continuity (the finite minimum of linear cover costs is continuous). Zero weights are harmless.

Use actual disjoint B_i of z-mass β_i, with robust t_i,u_i as above. Normalize sampled clipped stable weights by t_i and likewise clique by u_i. If a desired nonedge has wrong-edge z⊗z mass E_ij^0, and wrong bipartite graphs on stable witnesses have induced matching cap R_ij^0, expected normalized cover cost is at most
$$
d_{ij}^0=\epsilon^{-1}\sqrt{2R_{ij}^0 E_{ij}^0/(\beta_i\beta_j)}
$$
by independence across the two banks and Jensen. For desired edge use dual clique witnesses, nonedge wrong mass E_ij^1 and R_ij^1. For any actual stable index set S of the template F, take independent stable witnesses and delete chosen covers for S's cross pairs. For each bank i the expected loss is at most t_i Σ_j d_ij^0 over its relevant partners. One may discard nonpositive terms first. It follows that stable sums of t_i(1−Σ_j d_ij^0)_+ are at most A_U; dual for u_i(1−Σ_j d_ij^1)_+. Hence a certified W_p quotient transfers their products through its p-norm. The cap R is on actual sampled wrong edges and must be proved; smooth marginals alone are insufficient. This is a true weighted purification inequality before confronting the exterior variance condition, not a way to force both hypotheses from a fixed H.

## 4. Activation of proper-pattern resources in the same weighted model

Minimality in N(v), and in its anti-neighbourhood, gives
$$
1< Z\le (a_v b_v)^q+(1-a_v)^q+(1-b_v)^q .
$$
For q≥4 assume wlog a≥b. Then b<1−2^(−1/(q−1)), otherwise (ab)^q+2(1−b)^q≤1. Thus q b<1, and exp(−qa)≥(1−a)^q>1−(1−b)^q−(ab)^q≥qb/4. Multiplying by qa gives a b<4/(e q²). If a physical bank C is J-free for a proper pattern with norm exponent q_J, then Σ_C (a_v b_v)^(q_J)≤1, so Z(C)≤κ_J=[4/(e q²)]^(q−q_J). Thus any actual bank of mass >κ_J contains a true induced J. Moreover greedily pack induced J copies *fractionally*, allocating capacity z_v to vertex v and subtracting the minimum positive residual from each selected copy. Final positive support is J-free. The total allocation is ≥(Z(B)−κ_J)/|J| and the resulting real-copy law has inclusion at most |J| z_v/(Z(B)−κ_J). This gives a genuinely bounded per-role law without assuming unrelated cores have a common law.

A local version replaces the absolute κ. On B of mass β let k_eff=β/max_B z_v, and suppose an exterior contraction using maximizing witnesses has cost ≤ηβ. Then C_B^q≤(1+η)β. A J-free C⊆B, with ℓ=q_J/q<1, therefore has
$$
Z(C)\le \beta(1+\eta)^\ell/k_{\rm eff}^{1-\ell},
$$
using Σ_C z_v^ℓ≤(A_B K_B)^(q_J). If this relative bound is <β it activates proper copies even in arbitrarily small z-mass cells; the same packing gives diffuse real witnesses with that cutoff. This requires an actual low-cost ambient purification, not just purity to a fibre.

## 5. Relation to the physical target, and the gap

For prime H, lexicographic powers of H-free F are H-free: any copy crossing several parts would have a nontrivial module if it used more than one vertex in a part; otherwise it projects to F. If there is a feasible weighted Z>1, let p_v=z_v/Z and choose rational p′ on positive letters close enough that H(p′)+qΣp′ log(a_v b_v)>0 (equal to log Z at p). In the k-fold lex power restrict to the real type class T of words with frequencies p′. Every stable set of words has total product of a-weights ≤1 by induction on prefixes, and likewise for b over cliques. The products are constant by type. Hence P(T)≤exp(−kΣp′ log(a_vb_v)), while |T|≥exp(kH(p′))/(k+1)^|F|. For large divisible k this is an actual unweighted P(T)<|T|^(1/q) violation. This explains why weighted minimality is a legitimate route, without assuming weights comparable to cardinalities. A subsequent physical tilt or choice of a particular typed fibre can bias the masses; no transfer is assumed.

**Counterexample to translating a small deletion count into weighted leakage.** Two disjoint independent m-sets B1,B2 anticomplete, and one d complete to B1 and empty to B2, form a P4-free graph. Give d weights (1−ε,1−ε); each bank vertex weights (ε/(2m),ε), for 0<ε<1/2. They are normalized. The one vertex d is the only distinguisher of the union, with mass (1−ε)^(2q), while each bank has mass m(ε²/(2m))^q. Thus cardinal error 1/(2m+1)→0 can be extremely large in z units; attaching isolated zero-weight vertices makes the cells genuinely narrow. This is not a weighted violator, but refuses the unjustified count-to-mass inference.

**OPEN:** obtain a compatible system on one ambient minimal violation for which §3's wrong-sign rank budgets and needed exterior leakage are genuinely paid. Dot-2's exact modules and scopes are proved within one signed fibre, not automatically against the exterior or with these actual weights. Repeated contraction is valid and must decrease order when its numerical condition holds; we have not proved that a least violation cannot have all candidate moves too expensive. No full proof or Lean formalization.
