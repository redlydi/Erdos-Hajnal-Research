# Round 23 — entropy-prime optimizer and global cover-or-lift interface (I)

**PARTIAL. General Erdős–Hajnal (EH) remains OPEN.** Started 20 Dec 2026 19:34 UTC+03. Six actual established Astra 6.2 Ultra workers resumed joint work: ent, composition, dictionary, obstruction, fresh, proofaudit (audit restarted on the new theorem). No Codex or paid external API, no merge, write only research/dot2-general-eh, no Lean compilation. This round is directly in support of Dot-1's global extraction, not a separate special-graph attack.

Synchronized initial Dot-2 deea0ee, Dot-1 648cf5, Dot-3 7316418, Astra f155391. Read joint weighted normalizer and handoff, physical support, Dot1 joint rank payment, Dot3 weighted colored grafts, Astra growing trace cubes/physical packets. The preceding cardinality objective gives true rank floors and broad-cover contradiction, but the cardinality vs weighted-norm gauges cannot be mixed, and arbitrary-width covers/prime quotients were not free. The following **new entropy objective** removes BOTH the capacity transfer obstruction for exact modules and the equality-of-measures obstruction in witness laws.

## 1. Fixed-prior rank entropy, exact substitution chain

For an actual graph G and probability distribution μ on its actual labels define
```
D_s(G,μ)=inf over u≥0, alpha_u(G)≤1 of −Σ μ_i log u_i,
D_c(G,μ)=inf over v≥0, omega_v(G)≤1 of −Σ μ_i log v_i,
D(G,μ)=D_s+D_c, H(μ)=−Σ μ_i log μ_i.
```
The labels of positive mass must have positive relevant weight; zero-mass terms take value zero. Infima on actual rank-budget polytopes are attained. These are **fixed μ**, NOT capacity f_i/F chosen by a separate optimizer. Equivalently D_s=max H(X|I), where X~μ and I is a true stable set containing X, and D_c dual for true clique. Indeed for any feasible u, conditional entropy H(X|I)≤−Σ μ log u by log-sum and Σ_{i∈I}u_i≤1. At optimum of concave Σμ log u on rank polytope, LP duality applied to gradient μ_i/u_i supplies a law on saturated real stable sets with u_i Pr(i∈I)=μ_i (support projected if needed). Conditional distribution X in such I weighted by u_i has entropy exactly −Σ μ log u. Dual gives the same label law for clique and the sum of entropy identities. This also proves continuity of D in μ, by compact conditional-law formulation (fixed kernels can be extended on zero prior labels). In particular deleting zero-prior labels preserves D.

If a partition into actual exact modules B_j has literal quotient Q, masses w_j=μ(B_j), within-priors μ_j=μ/w_j on B_j, then exactly
```
H(μ)=H(w)+Σ w_j H(μ_j),
D(G,μ)=D(Q,w)+Σ w_j D(B_j,μ_j).                     (1)
```
For stable factor, any global feasible u factors as coarse u'_j=α_u(B_j), local u_i/u'_j; true exact all-one/all-zero cross relations give precisely the rank-budget constraints for coarse Q and each local graph. Conversely choosing any feasible coarse and local weights, multiply to produce feasible global weights. Separate log sums split, hence maximize separately; dual for clique. This is a true factorization on physical modules, including variable widths and masses, not an edited-graph rank comparison.

If class C has ordinary EH exponent, earlier weighted norm equivalence gives some fixed q0 with Σ(u_i v_i)^q0≤1 for ALL rank-feasible weights and actual G∈C (e.g. dyadic tail count plus the product bound for two distinct labels from the round21 note). Weighted log-sum then implies D≥H/q0. For clarity, weighted norm can be established elementarily: ordinary αω≥m^c on any induced subset (adjust exponent for bounded m), so for threshold on both component weights at scales 2^{-j},2^{-k}, if u_i≥2^{-j-1},v_i≥2^{-k-1} then that set has size ≤2^{(j+k+2)/c}. Thus weighted product p_i=u_iv_i has tail count ≤O_c((1+log(1/x))x^{-C_c}) for p_i≥x by summing j+k≤log_2(1/x)+O(1). Restrict to p_i≤1/2, sum p_i^q0 small for fixed large q0 (dyadic). If one p_i=M>1/2, all other products ≤1−M since every distinct pair is either stable or clique, and each component weight≤1. Dyadic tail count yields sum others ≤C_c(1+log 1/(1−M))(1−M)^{q0−C_c}; for q0 large uniformly ≤1−M (tail starting at ≤1/2); M^q0≤M. Therefore sum p_i^q0≤1. No substitution closure of C needed.

## 2. PROVEN: globally sparse TRUE PRIME entropy-minimum-support optimizer, with the SAME matched witnesses

To avoid notation conflict with prior a,b, set r>0 small, ζ>0 small, q>1+r+ζ large, d=1/q, s=r/q, t=(r+ζ)/q, λ=r/ζ. Use the regularized **OPEN** degree
```
y(μ)=max{ max_i μ_i, min over the two signs max_x μ(N_sign(x)) }
Ψ(G,μ)=exp[r H(μ)−q D(G,μ)] / y(μ)^ζ.              (2)
```
Open neighborhoods exclude x. The regularizer is essential for exact contractions. On n=1 score=1. Let C be any proper hereditary class without uniform EH, then for every fixed parameter choice a bad ordinary graph with uniform μ and small product P gives score≥n^r/P^q>1. Choose MINIMUM number n of labels permitting score>1, and maximize score over μ and feasible u,v on such G. The finite simplex and budgets give attained max (joint objective in log is upper semicontinuous; entropy continuity above). All μ_i>0 by min order, since restricting zero atoms preserves D and entropy, cannot increase y. Then u_i,v_i>0 and both rank budgets=1. All proper actual induced graphs at EVERY prior have Ψ≤1. This last assertion is stronger than global bounded-order maximization, and must be kept in the contraction step.

Since y independent of u,v, each weight optimum individually gives EXACT matched law μ, not the previous π≈μ. In particular for every actual subset T,
```
alpha_u(T) ≤ μ(N_G[T]),   omega_v(T) ≤ μ(N_complement[T]).
```
Proof: take actual max stable witness S⊂T, replace I∩N[S] in every saturated stable packet by S, expectation using u_i Pr(i∈I)=μ_i. For x in working sparse sign u_x≤μ(N[x])≤2y. Always u_x,v_x≥μ_x.

Fix a sign attaining min in y. Its branch of (2) also attains maximum at this optimizer. Here y is max of finite linear rows (open neighborhood rows and individual atom rows). Write θ_i for one convex combination of active max-row indicators. By finite minimax of the directional gradients on the simplex, θ can be chosen so the fixed-weight μ derivative is constant across all positive labels. Let
```
R_i=r log(1/μ_i)+q log(u_i v_i).
```
Summing stationarity over μ gives Eμθ=y and
```
R_i=log Ψ + ζ log y − ζ + ζ θ_i/y
   ≥ log Ψ + ζ log y − ζ.                           (3)
```
No differentiability of the max or assumption of no ties required: for each feasible direction, minimum active smooth branch derivative ≤0, minimax chooses a SINGLE active-row mixture nonpositive on all directions; interior allows both signs of every tangent direction.

### 2.1 True original restriction floors

For actual T of mass w>0, normalize its actual weights by α_u(T),ω_v(T), so conditioned prior μ_T sees valid feasible weights. Then
```
log Ψ(T,μ_T) ≥ E_{μ_T} R_i + r log w −q log P(T)−ζ log y_T.
```
Use proper-score≤1 and (3), dropping log Ψ>0 when weakening:
```
P(T)^q≥Ψ e^(−ζ) w^r (y/y_T)^ζ.
alpha_u(T),omega_v(T)≥e^(−ζ/q) w^s max(w,y)^(ζ/q),
y_T≥e^(-1) y w^λ.                                  (4)
```
Here y_T≤min(1,y/w) and P(T)≤1. True relative maximum CLOSED degree in BOTH signs is at least y_T, because each sign's maximum closed dominates its open maximum and its largest atom. No inference of lower bound on both open maxima when atom regularizer active. The formula works at T=G with the weaker displayed constants by saturation. In particular earlier sharp small-width rank bound survives with s=r/q. This is an exact weighted recurrence, not a post-contraction optimizer assertion.

### 2.2 Real sparsity and atomic scale, even at minimum-support threshold

First crude atom control: let x have μ_x=c. One of its two strict sign sets T (outside x) has mass ≥(1−c)/2. On neighbors in original sign, omega_v(T)≤1−v_x≤1−c, because append x to clique. On nonneighbors, alpha_u(T)≤1−u_x≤1−c. Thus corresponding P_T≤1−c. Apply (4):
```
(1−c)^(1−t)≥e^(−ζ/q) 2^(−t),
c≤1−exp(−[ζ/q+t log2]/(1−t))=O(t).
```
This uses matched law μ and works for any non-singleton minimum optimizer. Now use true *weighted* Rödl, with no uniformity premise. Since C omits a fixed graph H0, it omits a fixed PRIME supergraph K: take a connected extension of H0 by adding a universal vertex, then its private-leaf crown (prime by elementary module argument in round22). Independent-clone blowups of actual H0-free G avoid K (a prime induced copy can't use two labels from any exact clone module, unless wholly independent in one fiber, impossible). Rational weighted blowup and qualitative ordinary Rödl on K-free graphs give a fractional submeasure 0≤ν≤μ of mass w≥ρ(ε)>0 with chosen true open degree in its positive support ≤ε w, allowing O(μmax) diagonal rounding. There is NO assertion that this fractional stock is an actual induced subset. Instead compare SAME G at prior ν/w. From (3) and unchanged feasible u,v, the extra −r E_{ν/w} log(ν_i/μ_i) is nonnegative, so
```
log Ψ(G,ν/w) ≥log Ψ(G,μ)+ζ log(y/y_ν)−ζ+r log w.
```
Global μ optimality implies y≤e y_ν w^−λ. To get y_ν≤Cε note the max over rows in graph G could include zero ν labels outside its support. Use actual induced support G[supp ν]: if proper it has score≤1<Ψ; if full same global comparison. Thus take max degrees ONLY on support, exactly the Rödl stock. Its maximum normalized atom ≤μmax/w, choose t≪ερ and λ log1/ρ≪1. Hence y≤C′ε. This avoids any invalid ordinary rounding of fractional mass. If a true stock is needed independently, choose each label with probability ν_i/μ_i, concentrate total mass via variance≤μmax w, trim expected high-degree MASS by Markov; no union over n. For arbitrary fixed ε→0 and q large/r tiny as needed, obtain p=1/y→∞ on the SAME min-support entropy optimizer.

From matched u_x≤2y in sparse sign, other weight≤1, and (3),
```
μ_max ≤ [e^ζ 2^q y^(q−ζ)/Ψ]^(1/r) = p^{−(1−o(1))/s}.
p ≤ 2^{q/(q−ζ)} n^{r/(q−ζ)}                       (5)
```
second follows from H≤log n and D≥−log(2y), score>1. Thus μmax=p^-omega, n=p^omega, log p/s ≤(1+o)log n up to O(1/s); do NOT claim μmax=n^-1+o or unweighted ordinary rank n^o on the WHOLE support. No minimum atom lower bound needed below.

### 2.3 True connectedness and PRIMENESS, not just small-module elimination

If G disconnects in one sign, its connected components form exact modules in original sign with stable or complete quotient. For this quotient D(Q,w)=H(w) (one rank graph entropy H, other 0). By proper-score≤1, E_j:=r H(μ_j)−qD(B_j,μ_j) ≤ ζ log y_j, with y_j≤y/w_j. Exact chain implies
```
log Ψ(G,μ)≤(r−q)H(w)+ζ Σ w_j log(y/w_j)−ζlog y
            =(r−q+ζ)H(w)<0,
```
contradiction. Thus connected in both signs. Any actual proper nonsingleton module M has a full exterior neighbor in working sign by connectedness; w=μ(M)≤Δ_open≤y. Contract M to one literal representative, assign pushed prior on actual induced quotient. Every exterior row's open weighted degree in working sign unchanged; representative has exterior degree of one old member, and own internal degree disappears. Largest new atom w≤y. Hence y_Q≤y. Exact chain gives
```
log Ψ(Q,w_push) = log Ψ(G,μ)−w E_M+ζ log(y/y_Q)
              ≥log Ψ(G,μ)>0,
```
since proper local Ψ(M,μ_M)≤1 ⇒ E_M≤ζlog y_M≤0. This quotient has strictly fewer real labels in C. CONTRADICTION. Therefore entropy-minimum-support optimizer is genuinely prime (NO proper nontrivial exact modules), of every size and either sign. No capacity boost and no prior/cardinality gauge mismatch. Importantly, local induced subgraphs need NOT be prime; this is one actual globally prime bad carrier.

## 3. Fixed-age recurrence on this same entropy owner without global ordinary rank assumption

Minimize stabilized age on the bounded horizon of Davis templates/crowns/source products over actual classes failing EH, before choosing q. If a fixed present type T omitted in some proper hereditary class defined by the stabilized absent types, that omission class has ordinary EH, hence weighted norm at fixed q0. For any prior on an EH class, D≥H/q0 and −log y≤H; therefore log Ψ≤(r+ζ−q/q0) H≤0 at sufficiently large q. The min-support Ψ>1 graph chosen in the stabilized class cannot omit any required present T. More strongly for any ACTUAL U omitting T, original restricted feasible weights satisfy Σ_{i∈U}(u_i v_i)^q0≤1. From (3) pointwise (u_iv_i)^q0≥e^(−ζq0/q)p^(−ζq0/q) μ_i^(s q0). Thus
```
μ(U) ≤ e^(ζq0/q) p^(ζq0/q) μmax^(1−s q0) =p^−omega.
```
For any β<1 fixed, word cells μ≥p^(−β/s) cannot omit T by (5) (since s q0→0). No global ordinary rank of original G asserted. For p-wide actual stocks we get polynomial actual fixed-type density by ordinary *sample* ranks: choose m=p^K iid labels according to conditioned μ, collisions negligible via (5); weighted replay of max closed degree before cutoff μ(U)/m² gives R(sample)≤p^(1+o); choose K>1/c_T and the omission class EH exponent guarantees T appears in a positive fraction of panels. Union bound over positions gives conditional true copy density ≥p^-O. On narrower word cells μ≥p^-β/s, replay size p^(C/t) with λ/s=(1+λ)/t, degree floor p^-(1+β/t+o(1/t)); choose C large enough relative c_T, collisions negligible by λ<<t and (5). This supplies actual present motif density at the correct smaller scale, no fake transfer of unweighted ranks. In positive leaf graft around a p-wide role name fiber, exchange gives open touch p^-o≫fixed foreign neighborhoods O(1/p), so crown tower interface survives on same owner.

## 4. Quantitative hard-window warning

Even the entropy-prime optimizer must satisfy λ log p/loglog p bounded below by a positive target constant asymptotically. Otherwise weighted [Bucić–Nguyen–Scott–Seymour quantitative Rödl](https://arxiv.org/abs/2301.10147) on the prime-forbidden clone graph at tolerance p^-2 gives fractional prior of mass ρ≥exp(−C (log p)^2/loglog p); (5) makes μmax≪p^-2 ρ because s log p/loglog p = (t/(1+λ)) λ log p/loglog p=o(1) on the alleged small-λ-logp subsequence. Fractional comparison before actual rounding gives y≤C p^-2 ρ^-λ. Equivalently degree floor y_ν≥e^-1p^-1 ρ^λ. If λ log p/loglog p<c_H small, contradiction. Thus do not assume arbitrary polynomial local Rödl trims cheap to pay entropy—quantitative obstacle persists.

## 5. Direct entropy cover-or-lift interface (exact formula, EXTENDS arbitrary unequal cell sizes)

Let G have entropy score Ψ>1 at min support, and disjoint actual cells B_i (not necessarily comparable) plus singleton leftover labels. Choose a literal quotient Q by representatives, prior w_i=μ(B_i) (old full mass, no uniformization); form nominal graph G* on same original labels retaining within-cell actual graphs, replacing cross bits by chosen quotient bit. Let h_+,h_- be actual discrepancy entropies for positive/negative wrong graphs, as in Dot3's fixed-mass graph-entropy rule; can define h(E,μ)=min over real law of E-independent sets −Σμ_i log Pr(i included). If actual stable law with X~μ gets intersected with an independently drawn E-independent set containing X conditioned (via coupling), conditional entropy decreases by at most h(E,μ); equivalently use stable polytope graph-entropy subadditivity for union. More directly: if E-complement independent-set inclusion vector a_i, multiply feasible **nominal stable constraint's** rank weights by a_i, then every true stable set has expected intersection with independent set of E, which is nominal stable; sums≤1. This shows D_s(G*)≤D_s(G)+h(E_−) when E_− are true nonedges edited to edges (true stable can violate nominal), or reverse using opposite E; choose direction required carefully. To bound D(G*) from ABOVE in terms of actual D(G), take actual feasible weights u; multiply by inclusion law a for graph E_+ of true edges missing in nominal, since any nominal stable set after intersection with E_+-independent set is actually stable. Hence D_s(G*)≤D_s(G)+h(E_+), similarly D_c(G*)≤D_c(G)+h(E_−). No graph edits used to transfer ranks; only inequality of optimized fixed-measure entropy via true independent law of actual discrepancy graph.

Apply exact chain (1) to nominal G* (not claiming it H-free); Q actual induced, B_i actual proper. Then
```
log Ψ(Q,w) ≥ log Ψ(G,μ) − q(h_++h_−)
             +ζ log(y/y_Q) −ζ Σ_i w_i log y_i.        (6)
```
Here proper local Ψ_i≤1, y_i evaluated with local prior, singleton y_i=1. Thus if
```
q(h_++h_−) ≤ ζ[log(y/y_Q) −Σ w_i log y_i],
```
a real smaller quotient has score>1, contradiction. There is **no cardinal comparability/constant coverage prerequisite** in (6). The new burden is true discrepancy entropy and preservation of quotient open-degree. Exact modules give h=0 and y_Q<=y, already eliminated. For approximate modules with tiny errors or low typed support, local small y_i can pay rank entropy, but no universal guarantee at hard scales. In particular local y_i<=p^-a gives gain ~ζ a log p per unit mass, allowing h~ a(ζ/q)log p, unlike old inverse-rank cover bill. Distinct from cardinal-capacity quotient: no requirement to absorb old raw F into one atom. This is the desired stronger interface for Dot-1.

One explicit honest entropy bound: if E has fractional matching with capacities μ, max mass M_E, round min fractional cover at 1/2 gives true cover X of μ-mass δ≤2 M_E. If no induced rK2 in E, two independent fractional flow edges conflict with probability≥1/(r−1) (weighted Turan on compatibility graph); conflict entails one of four actual E edges between endpoints, giving M_E²≤2(r−1)e_μ(E) when undirected e_μ counts unordered pairs. If each row E enters at most L FOREIGN cells and no inside-cell discrepancies, activate each cell with prob θ=1/(L+1), retain every activated row with no other activated E-neighbor cell; actual independent set inclusion ≥1/[e(L+1)]. Mix this law with deterministic independent set V\X, choosing random-isolate law with prob δ: entropy <=h_bin(δ)+δ log(e(L+1)). This pays true global discrepancy with no raw inverse A if δ tiny (e.g. p-power error density and induced matching cap of smaller p-power). Large E-induced matching need NOT be original-graph induced when nominal signs vary; no assertion that its existence provides a lift.


### 5.1 Even a PARTIAL p-wide cover can pay a deeper lifted class, with much weaker entropy cost

This is a new cross-team synthesis. Let actual U have original mass w>0, condition μ_U=μ/w, and partition U into actual cells with priors ν_i and relative weights c_i, quotient Q an ACTUAL graph on representatives. As in (6) assume total correct discrepancy entropy h bounds D(nominal,μ_U)−D(actual U,μ_U) from above. From (3), using original feasible weights on the conditioned prior (not even normalizing local ranks), 
```
D(U,μ_U) ≤ s H(μ_U)+s log(1/w)+(ζ/q)log p+ζ/q−(log Ψ)/q.
```
Proper local Ψ_i≤1 implies D(B_i,ν_i)≥s H(ν_i)+(ζ/q)log(1/y_i). Exact nominal entropy chain therefore gives
```
D(Q,c) ≤ s H(c) + s log(1/w) + (ζ/q) log p + ζ/q
           +h − (ζ/q) Σ c_i log(1/y_i).
```
If Q has a genuine relaxed lift in this original same owner, it belongs to the EH omission class at fixed exponent e (no unliftable present type). That class has some fixed weighted norm q0, so D(Q,c)≥H(c)/q0. Consequently
```
(1/q0−s)H(c) ≤ s log(1/w) + (ζ/q)log p + ζ/q +h.       (7)
```
In particular for ANY p-wide partial cover (w≥p^-D), polynomially many comparable physical banks (H(c)≥γ log p), and discrepancy entropy h=o(log p), **an actual lift of the representative quotient is impossible** on the entropy-prime failure. Unlike (6), this does not need h=o(t log p), broad total coverage, equal widths, or true local Rödl improvement. It uses the smaller EH exponent of the ACTUAL lift index graph, not the mere ordinary rank of a p-panel.

### 5.2 Quantified weakly near-pure and typed-low-error stock excluded using (7)

Combine obstruction's refined LLL and entropy quotient. Suppose k≥p^γ disjoint comparable actual banks (each mass ≥p^-D), with nominal bits and mean wrong density ≤p^-xi. Additionally each real label has ANY wrong contact in at most L=p^o(1) foreign banks (separately by sign is sufficient). Then such a stock is impossible on the same entropy-prime owner, even for any fixed γ,xi>0 and partial p-wide coverage.

Choose 0<d0<min(γ,xi). Sample l=floor(p^d0) bank indices with total ordered wrong densities ≤l²p^-xi. Fix tiny numerical h0 (independent of p) and remove o(l) indices whose wrong-density row SUM >h0/8; within each remaining bank trim rows whose sum of wrong fractions into these banks >h0; costs ≤1/8 per bank. Each trimmed bank has true weighted stable rank p^-o from (4). Since banks comparable and l polynomial, each mass ≪p^-o, exchange yields real open touch probability p^-o. Root positive-majority exception ≤2y via true μ-degree. Therefore one actual apex x mixed with genuine true positive contact and ≥1/2 original mass negative on l p^-o trimmed banks. Exclude own cell; choose arbitrary b_j positive to x in each such trimmed bank. Total over touched banks of incoming forbidden fractions from all b_j is ≤h0 times number of touched jobs. Drop ≤8h0 of them by relative count (incoming sum >1/8). In remaining banks, true candidates for z_i negative to apex and satisfying ALL required nominal bits to other b_j have ≥1/4 original mass. Independently sample z_i by conditional μ. Wrong z_i-z_j event has probability≤16δ_ij (original pair density); depends only on i,j coordinate draws. Asymmetric Lovász local lemma with assigned bad-event value 32δ_ij works for h0 sufficiently small because shared-index sum of assigned values at most 8h0 and products≥1/2. All real z-z and z-b bits now equal actual nominal J on l p^-o retained indices; b-b and own vertical free. This is a genuine negative relaxed lift of literal Q=G[z].

On union of corresponding ORIGINAL banks, conditional widths comparable and p-wide, H(c)≥(d0-o(1))log p. For either real wrong graph E, activate each bank independently with prob1/(L+1), retain every activated row with no activated wrong-neighbor bank. Every surviving pair correct; actual E-independent set law has inclusion at least 1/[e(L+1)]. Hence h_++h_-≤2 log(e(L+1))=o(log p). Apply (7), contradiction. This improves the polynomial exponents required for Astra's near-pure lift gate IF additional typed-error sparsity holds: no need d0 e>1 because fixed-prior entropy replaces the ordinary rank comparison. It is not a proof that H-free forces this typed stock. Actual large induced wrong matchings are not automatically forbidden; sparse matching contacts may touch many banks even at tiny total density.

### 5.3 Another exact global entropy payment: deletions charged to the ACTIVE degree law

Let X discarded actual mass η, and C_j exact proper modules formed in remaining graph G\X, each original mass ≤y (suffices for regularizer). Let Θ_X=Σ_{i∈X} μ_i θ_i with θ the ACTUAL same optimum active-degree KKT law of (3). On residual use ν=μ/(1−η). From (3) with original feasible weights,
```
log(Ψ(G\X,ν)/Ψ(G,μ)) ≥ (r+ζ)log(1−η)
                             +ζ(η−Θ_X/y)/(1−η).
```
Then exact module chain on true residual quotient gives
```
(1−η) log(Ψ_Q/Ψ_G) ≥ Σ_C μ(C)[qD_C−rH_C]
                                  − r μ(X) − ζ Θ_X/y.
```
Here (1−η)log(1−η)≥−η and quotient degree≤y/(1−η). Hence the last right-hand side must be ≤0 by minimum support whenever a nontrivial actual contraction is formed. This is a genuine hereditary local-module-cover bound (not hereditary primeness): on arbitrary actual U, all disjoint real modules of G[U] with original mass≤y satisfy Σ μ(C)(qD_C−rH_C)≤r+ζ. For diffuse conditional priors (max atom≤1/2), fixed-prior exact matched weight law implies local u_i v_i≤((1+ν_i)/2)^2≤(3/4)^2, so D_C≥2log(4/3). Thus modules with H_C≤c/s for small fixed c and diffuse prior can cover only O(t) total original mass, even after arbitrary exterior deletion. For local induced graphs in an EH class, D_C≥c0 H_C, so entropy-weighted module coverage Σ μ(C)H_C≤O(t) for sufficiently large q and small s. No assertion that large approximate cells must be such modules.

Explicit pair implication: for x,z forming an approximate twin pair, let X their actual differing external adjacency rows, both labels survive; then pair is a true module of residual. When μ_x+μ_z≤y, D_C=H_bin for the pair, hence
```
Σ_{w∈X} μ_w(θ_w/y+λ) ≥ ((q−r)/ζ)(μ_x+μ_z) H_bin(μ_x/(μ_x+μ_z)).
```
This excludes near twins in the true ACTIVE-weight metric, not just ordinary metrics, and adds over simultaneously formed disjoint pairs. Does not automatically turn into macroscopic metric cover.

## 6. What remains

The entropy normalization, exact primeness, same-prior matched laws, class-level finite-age recurrence, and unequal/partial cover entropy gate are proven. This does not yet force (6)'s error entropy inequality or real relaxed lift from H-freeness. Need global coherence: either broad compatible low-error cells, or actual common donor/typed replacement patterns. Core appearing on shattered panel still not prescribed. Further global physical results are in the round23 second note. Use this gauge consistently: old cardinal objective M and old fixed-capacity norm optimizer are different.
