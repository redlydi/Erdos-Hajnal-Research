# Dot-1 Round 40 — Original-rank closure attempt

**PARTIAL.** No universal original-price contradiction, no universal fixed-bank strict overlap, and no full Erdős–Hajnal proof. The proved statements and exact limitations below are on the actual owner. All logarithms are natural. Original stable and clique prices and original conditional laws remain distinct from prices compared on proper induced restrictions.

## 1. The raw triangle information threshold cannot be beaten in the intended sparse regime

Let the physical owner have original probability mu with max_x mu(N(x))<=1/p. Two actual banks have masses z_i,z_j>0 and conditional old laws nu_i,nu_j. Let gamma be ANY nonzero true positive-edge subflow of mass m with unaries bounded by these two laws, and set Q=gamma/m. For every x in its first support,
```
 Q_Y(N(x)) <= nu_j(N(x))/m <= 1/(m p z_j).
```
Relative entropy of a probability supported on an event of Q_Y-mass d is at least log(1/d) (compare to Q_Y conditioned on that event). The actual conditional Q(Y|X=x) is so supported. Thus
```
 I_Q(X;Y) >= [log(m p max(z_i,z_j))]_+.
```
The second direction follows by the same argument with x,y reversed. This holds for every choice of original capped edge laws, no matter whether a true positive transversal triangle exists, and requires NO optimizer premise beyond ordinary degree. For z_i,z_j=p^(-o(1)) and m=1-o(1), even one positive edge law costs (1-o(1))log p, already exceeding the old three-pair no-triangle threshold of order log(1/delta)=o(log p) in the intended broad-stock regime. The old inequality is mathematically valid; what is refuted is beating that raw threshold by optimizing these positive choices. It is not a discriminating test at these scales.

An elementary normalization illustrates what any replacement has to exclude. For one correct-sign relation R of product mass d under Pi=nu_i x nu_j, every Q supported on R satisfies
```
 D(Q || Pi conditioned on R) = I_Q + D(Q_X||nu_i) + D(Q_Y||nu_j) + log d .
```
This follows by expanding the log and applying the chain rule with the actual Q-marginals. The subtraction is genuine, unlike subtracting an assumed entropy bound on the optimizer. On d-regular pair graphs the normalized uniform edge law may give zero residual despite global incompatibility of several edge laws. No implication from sums of these pair residuals to cyclic closure is used.

## 2. Original variational test with a single actual radius price

Let the original optimizer be exactly Astra33–35, including [Astra 56fa40b equation (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md), with active prior pi_i=p mu_i theta_i and positive parameters s,xi,eta. Fix a real proper set T. For a fixed sign sigma on T let A_l range over actual open neighborhoods in that sign intersected with T, and all singletons of T. Choose a>0, r=a/p. Take any two genuine feasible prices u',v' on this same T, not on independent imagined restrictions. Define
```
 f_i=log((u'_i v'_i)/(u_i v_i))+xi p theta_i .
```
They can, for example, be the actual two-sign combination of a smoothed stable covariance charge and a clique price certified by the nonexistence of a positive transversal; only both proved budgets matter. If ρ is an actual probability on T with ρ(A_l)<=r, its radius satisfies p y_T(ρ)<=a. The exact test (2) therefore gives
```
 sup_{ρ probability on T, ρ(A_l)<=r} [ E_ρ f - s D(ρ||mu) ]
       <= xi log a + xi - eta .
```
The left side has the exact physical dual
```
 inf_{λ_l>=0} [ r sum_l λ_l
    + s log sum_{i in T} mu_i exp((f_i-sum_{l:i in A_l}λ_l)/s) ].
```
For weak duality penalize each original linear row bound; the unrestricted probability optimum is the explicit finite Gibbs log-sum formula. If a strictly feasible probability exists, finite convex Lagrange duality gives equality (zero coordinates may be removed from the relative interior). In the general nonempty feasible case solve at r+h, h>0, where a feasible original vector is strictly feasible, and let h decrease to zero. Compactness and continuity of the primal objective yield convergence of the optimal values, and the original infimum is bounded by the inflated infima by nonnegativity of the multipliers. Thus equality holds even at radius ties, without assuming existence of a finite dual minimizer.

This says more than taking a maximum original row after an arbitrary cutoff. For any approximate minimizing old actual row prices with total R and slack eps, the SAME family of rows must satisfy, for every real S subset T on which f_i>=g,
```
 sum_l λ_l mu_S(A_l) >= g + r R + s log mu(S) - (xi log a+xi-eta+eps).
```
Indeed apply Jensen just on S inside the one dual log-sum. Thus every cold substock with sufficient gain is covered by one original row-price distribution in a quantified mass-weighted sense; conversely a feasible prior beating the displayed budget is a strict original-price contradiction. This is an exact simultaneous certificate, not an assertion that the prices are a cheap vertex cover or come from a single prescribed foreign arm. Radius control is on the physical candidate prior, including its largest atom, not on the unchanged broad carrier. In the hard branch one still has to force violation of this dual (or complete the placement); the test itself does not assert such a violation.

## 3. Exact normalization of price-vs-entropy and of a real two-wing failure

For any finite physical domain D and a probability ρ of full support on D, put
```
 J_D(ρ)=H(ρ)+max_{feasible actual stable/clique prices a,b on D} E_ρ log(a b).
```
Zero-prior labels may be omitted. This equals the minimum I(I;C) over a real independent set I and real clique C containing the SAME X~ρ and conditionally independent given X. Here is a proof rather than an identification of unrelated witnesses. For a stable law with X in I write r_i=Pr(i in I). Then I(X;I)>=−sum_i ρ_i log r_i by the conditional support argument. At a positive log-price optimum a, finite convex KKT gives a probability on actual saturated stable witnesses with a_i Pr(i in I)=ρ_i: the active-constraint multipliers sum to one after dotting with a. For this law, first sample I then X from a on I. Its X-marginal is exactly ρ, and I given X is its unconditional law restricted to containing X, so equality holds in the support estimate. For any competing stable witness law, feasibility of a gives sum_i a_i r_i<=1 and Jensen shows −sum ρ_i log r_i >= H(ρ)+Eρ log a, proving the claimed minimization for that sign. The same proof applies to cliques. Join through the SAME X with actual conditional independence. A stable witness and clique meet in at most one label, so X is determined by their intersection. The chain rule gives I(I;C)=I(X;I)+I(X;C)−H(X), and both optima can occur simultaneously. This proves the claimed formula for J.

For an actual coarsening W of X sampled from the original owner, let ρ_W be its real conditional prior and G_W its exact original log-price gain (old reference u,v). Then
```
 E G_W = I(X;W) + E J(ρ_W) - J(μ).
```
The original reference term cancels under averaging and fixed-prior optimality on the full owner. More generally refine W by Z. Write Δ=E G_WZ−E G_W and S(W)=−E L*_W, where L* is the actual optimum of the original score on the fixed conditional prior (and that genuine support). When the W supports and all refinements are proper:
```
 Δ = I(X;Z|W) + E J(ρ_WZ) − E J(ρ_W) >= 0,
 Δ <= s I(X;Z|W) + xi E log(y_WZ/y_W) + S(W).
```
Nonnegativity in expectation uses feasibility of restrictions of any actual base prices and conditional averaging, not pointwise monotonicity. The upper bound follows by subtracting the two true optimal scores and using proper-support exclusion on the refinements; S(W) is NOT zero merely because the owner is critical. This is the exact entropy-vs-rank accounting after an actual baseline, rather than a bound on the raw sparse-edge MI. No inequality replacing the fall in J or S(W) by zero is asserted.

In particular, after conditioning on a real center x, absence of the requested closing positive edge makes its two true endpoint wings genuinely anticomplete (all conditions defining the wings must be checked). For an original posterior split ρ=qρ_1+(1−q)ρ_2 on these disjoint wings, with both weights positive, the optimized log-product price Φ satisfies exactly
```
 Φ_union = q Φ_1 + (1−q) Φ_2 − h_bin(q).
```
Stable budgets add on an anticomplete union, so optimize their allocation as q,1−q; clique budgets take the maximum. For a complete union swap the two roles. The union score therefore satisfies
```
 L*_union <= −(1−s−xi) h_bin(q)
```
when the actual arm scores are nonpositive: use the sign attaining the union's score radius to see y_arm≤y_union/q_arm, including the conditional atoms. This is a fixed price deficit on actual balanced star posteriors, even after subtracting their obligatory sparse root information. It does not repair the missing lower score bound on those posteriors.

### Signed rooted entropy excess pays a real closing matching

With a fixed real center, let two disjoint literal endpoint wings have priors ρ_A,ρ_B and equal mixture ρ on their union U. Put H_G(ρ)=min I(X;I) for actual stable witnesses through X at this prior (as in §3), and define
```
 E_+ = H_G(ρ) - (H_G(ρ_A)+H_G(ρ_B))/2
     = log 2 + G_s(U,ρ) - (G_s(A,ρ_A)+G_s(B,ρ_B))/2 .
```
Here G_s uses old stable prices alone. This is a SIGNED excess; complete/empty wings can have identical TOTAL two-price scores and opposite signed increments. Always 0<=E_+<=log2: condition on the true bank for the lower bound (restrict each real witness to it), and reveal it first for the upper bound. Let m be maximum mass of a true POSITIVE crossing flow with marginals <=ρ_A,ρ_B, without any extra per-arc cap. Weighted Konig/max flow gives a real vertex cover of mixture mass β=m/2. The two sides outside this cover are genuinely anticomplete. Reveal the cover indicator, reveal bank only for elements in the cover, and otherwise join independent local stable channels on the real two noninteracting sides. Specifically outside the cover, when X is in one bank draw its actual local witness through X and independently a witness at its unconditional law on the other bank. The joint output pair of such witnesses has the same product marginal regardless of which bank X came from; its true union is stable. Thus the local information cost is the average of the two graph entropies there. Concavity of H_G (minimum of the linear priors of log reciprocal stable inclusion vectors) bounds the within-bank averaged costs after splitting at the cover by the unsplit values. Consequently
```
 E_+ <= h_bin(β)+β log2 <=3 sqrt(β),       m >= (2/9) E_+^2 .
```
The negative version swaps stable and clique and the required sign. Integrating a family of these real matchings conditional on the SAME realized core yields real signed closing mass >=(2/9)(E E_sigma)^2 under fixed normalized cores, or multiply by their actual sublaw mass. The masses preserve wing unaries conditional on the actual core; this entropy argument alone gives no old per-arc price cap. A sufficient signed ORIGINAL variational input is a positive lower bound on
```
 log2+G_s(U,ρ) + (G_c(A,ρ_A)−B_A + G_c(B,ρ_B)−B_B)/2
```
for the positive case, because full (2) bounds each G_s+G_c by its actual B. This is a genuine transition to a correctly placed edge WHEN the excess is positive, not a proof this happens for all pinned guards. The old-price packet estimate in §4 is a separate way to retain the per-arc cap.

### The signed entropy residual also pays an original-price arc cap

For the same actual endpoint priors, let m_L be maximum positive flow with these unary caps and arc cap Lρ_A(x)ρ_B(y)/max(u_x,u_y), L>=1. Then
```
 E_+ <= h_bin(min(1/2, m_L/2+sqrt(2m_L/L))).
```
For a negative closing edge the same assertion holds with clique entropy and old v. Here the original price cap is relative to the ACTUAL rooted priors; it is not automatically a cap against the unconditional bank product.

Proof for the positive case. Let a_A,a_B be local old-conditional log-optimal stable prices. Their actual matched stable packet laws give Pr(i included)=ρ_i/a_i. Old stable feasibility implies Eρ(u/a)<=1 on each arm, so per-arm prior mass of a_i<τu_i is <=τ. Take a mincut in the true capped flow. Its cost m_L=d_end+L c_edge is the sum of removed endpoint priors and capacity of remaining positive edges, where c_edge sums ρ_Aρ_B/max u on that remaining rectangle. Sample local packets independently given the actual root, pay the endpoint deletions, then delete low-local-price labels a_i<τu_i, and then the cheaper *local-price* endpoint of each remaining true positive conflict. Expected local-price costs are at most d_end, 2τ and c_edge/τ respectively, by the true original cap and membership formula. The union of the surviving packets is a genuine stable set. The average loss measured in the two normalized arm membership ratios is at most
```
 d_* = m_L/2 + sqrt(2m_L/L)
```
using τ=sqrt(m_L/(2L)), and the zero case by limit. Each retained membership ratio a_i Pr(retained i)/ρ_i is at most one. For d_*<1/2 mix this actual output law with probability 2d_* of a uniformly chosen single-arm saturated local witness. Each new ratio lies in [d_*,1−d_*], and its mean over the equal mixture of priors is at least 1−2d_*+2d_*². The chord upper bound for −log on that interval bounds the mean log loss by h_bin(d_*). By the stable witness variational formula of §3, the signed excess E_+ is the minimum over genuine global stable packet laws of that mean KL loss (the reference inclusion on arm j is exactly ρ_j/a_j). This proves the bound; if d_*>=1/2, use the unconditional E_+<=log2.

The increasing capped function on the right is concave in m_L, so Jensen applies over an actual center/core distribution. If the mean signed residual is a0>0, the resulting average original-priced matching mass is at least [a0/(2(1/2+sqrt2)log(e/a0))]^2 for L>=1. Indeed d_*<=(1/2+sqrt2)sqrt(m_L), and h_bin(z)<=z log(e/z); at z=a0/(2log(e/a0)) the latter is <=a0. Thus a fixed inverse-power signed information gap buys a fixed inverse-power real closing flow, with the original-rooted arc cap. The missing implication is that arbitrary preassigned fixed-bank failures force a positive signed excess of this order. Equality of rooted summed scores alone is mathematically insufficient.

### All three original pair caps under one additional tilted-rank bound

The separate rooted cap can be made global under a precise physical hypothesis. Let b have true prior λ, with actual wing-conditionals ρ_{j,b}, and assume sum_b λ_bρ_{j,b}<=ν_j for the two outside bank priors. For each rooted arm suppose the actual tilted stable budget
```
 max_{I actual stable in that arm} sum_{x in I} u_x ρ_{j,b}(x)/ν_j(x) <= K0
```
on the used roots. For normalized original conditionals on literal arms of width w relative to ν_j this is <=1/w, so it is polynomial on truly polynomial-width arms; old matched price transport alone does not ensure this. Let m be maximum actual triangle mass under ALL three caps: two arm marginals <=λ_bρ_{j,b}, and closing positive arc <=L ν_A(x)ν_C(y)/max(u_x,u_y). Then the mean signed residual on the original root mixture obeys
```
 E_b E_+(b) <= h_bin(min(1/2, 1.5m+sqrt(6K0 m/L))).
```
Round a fractional triangle cover at 1/3, giving a real cover of cost ≤3m by two kinds of actual root-arm deletions and a single actual marked outer-pair set. For the actual local optimal stable prices a_{j,b}, the trial vector u_x ρ_{j,b}(x)/(K0 ν_j(x)) is feasible; the matched local witness implies ρ-mass <=τ at coordinates where a is less than τ times that vector. Use genuine conditional packets and pay those bad-price labels and the actual removed arms as in the two-arm proof. Remaining conflicts use only the marked outer pairs. On an outer pair with u_x>=u_y, the averaged local min-cost density of its remaining conflict is at most
```
 sum_b λ_b ρ_{A,b}(x) ρ_{C,b}(y)/max(a_{b,x},a_{b,y})
   <= K0 ν_A(x) [sum_b λ_b ρ_{C,b}(y)]/(τ u_x)
   <= K0 ν_A(x)ν_C(y)/(τ u_x),
```
using only roots where both survive the local cutoff; reverse endpoints otherwise. One old-price cover is charged once. Thus the mean loss is ≤τ+(3m/2)max(1,K0/(τ L)), and optimizing gives the bound stated by the same chord smoothing and concavity as above (the capped bound is trivial outside the small-loss range). This does not square an inverse ultralight atom, and it produces a genuine all-three-cap flow whenever the mean signed residual is polynomially positive and K0 is polynomial. The hard first gap is still forcing that signed residual and controlling this tilted budget where the pinned arms are too thin.

## 4. A quantitative genuine cyclic-payment criterion, and what is missing

The following actual endpoint lemma applies in either sign. Let a true legal complementary path or core be fixed. Take two disjoint literal endpoint scopes T_1,T_2, making all required signs to that core true, and actual probabilities ρ_j on them. To seek a positive closing edge use old stable weight w=u; to seek a negative closing edge use old clique weight w=v. Let
```
 B_j = s D(ρ_j||μ)+xi log(p y_{T_j}(ρ_j))+xi(1−p Eρ_j θ)−eta .
```
Assume the actual proper-support comparison (2). For any packet cutoff Λ≥1 there is a literal correct-sign closing submeasure with conditional mass at least
```
 [exp(−B_1−1/(eΛ)) + exp(−B_2−1/(eΛ)) − 1]_+,
```
with conditional unary caps Λρ_j, and pair cap Λ² ρ_1(x)ρ_2(y)/max(w_x,w_y).

Indeed choose optimal local prices a' in the selected sign and actual matched local saturated packets. Their membership probabilities are ρ_i/a'_i. Old-weight feasibility implies Eρ(w/a')<=1, and (2) implies Eρ log(w/a')>=−B_j since the other sign's gain is nonnegative. Thin each true packet at each position to achieve inclusion cap Λρ_i/w_i; the expected stable/clique old income becomes Eρ min(w/a',Λ)>=exp(−B_j−1/(eΛ)) since log_+(z/Λ)≤z/(eΛ) and by Jensen. Sample two whole packets conditional on the SAME fixed actual core. A minimum old-weight vertex cover of all correct-sign crossing pairs leaves a single larger old independent set (positive demanded) or clique (negative demanded), so its expected cost is at least the displayed difference. Finite weighted bipartite flow duality realizes this cover cost as fractional true matching mass. Average the matchings over the packets. Its unary bounds follow from the two membership caps; a crossing pair's expected cap is min(w_x,w_y) times the product of those membership bounds. This proves all claims without estimating any price from a minimum atom.

Now take a prescribed signed ring of passing physical banks. Under Dot-3 [28c78c0 §5](https://github.com/redlydi/Erdos-Hajnal-Research/blob/28c78c06f3315dfe9155490f769d0d40b0445fb9/proofs/dot3-round48-cyclic-consistency.md) the old pair capacities admit a synchronized through-flow of mass >=1−2δ on every bank. Normalize this **same** circulation; each bank has one actual unary λ_i. For a chosen closing edge delete its two roles, sample the genuine complementary interior path from the normalized laws with physical singleton separators, and use the incoming/outgoing wing posteriors for the two omitted roles. The lemma above closes the actual cycle on the obtained positive mass. Every interior sign was literal; there is no Markov first-lap assumption. When more chords are demanded, every such chord must be checked in the path or included in the true wing/cross relations; arbitrary cyclic unaries do not imply those extra signs.

For a fixed closing edge, averaging the lemma gives a valid lower bound with E B_j substituted for B_j by Jensen. In particular **if the mean of the two relevant full conditional budgets is <=log2−γ** for γ>0, the actual ring can be closed on mass at least exp(γ−1/(eΛ))−1, with the advertised endpoint caps, whenever positive. Conversely absent ANY literal cycle, for each location and each real complementary history the two actual endpoint ranks must sum to at most one in the closing sign. Equivalently exp(−B_1)+exp(−B_2)<=1 for all these physical posteriors, hence B_1+B_2>=2log2. Summing over the k locations (each oriented neighboring conditional occurs exactly once) gives the structural necessary bill
```
 sum_{2k directed neighboring posteriors} E B_F(ρ) >= 2k log2 .
 E[s D(ρ_{Y|X}||μ)] = s[I(X;Y)+D(λ_Y||μ)].
```
In the positive triangle case, if the actual center x is adjacent to both real wings, then their old clique ranks are <=1−v_x. Thus each expected stable packet income in the displayed bound gains the factor 1/(1−v_x); more generally use the old clique rank of one genuine common-root clique positive to BOTH wings. Independent positive hopes at different centers cannot be combined this way.

The remaining budget terms use the actual INTERNAL score radii of the wing posteriors, their actual active average, and eta. Every positive wing posterior ρ is supported on one original neighborhood, hence D(ρ||μ)≥log p. In the two-positive-wing case, beating the conditional Jensen bill requires at least one of the two axes to have geometric mean radius less than p^(−1−s/xi) exp((log2+eta)/xi−1+p E_{λ}theta); this follows by rearranging E B<log2 on that axis. In the low-active regime s log p→infinity and xi p E_{λ}theta=o(s log p), this means a radius improvement by p^(−s/xi+o(s/xi)) relative to the ambient scale. High radius has the wrong sign. This is a genuine price-sensitive improvement over the raw information test of §1 and yields placement in the stated regime. It does NOT prove that the correct side of the inequality follows from full original optimality in every hard preassigned bank. High conditional internal radius and low-old-price arms remain substantive obstacles.

### Existential packing at the original caps, without preselecting endpoint conditionals

For a fixed actual core law Π of mass m (a partial signed cycle or H with two omitted roles), use literal disjoint wing scopes F,G, testing every required interaction to this core. For a fixed closing sign and its corresponding old weight w, let a_R(F) maximize expected old weight of an actual homogeneous packet supported in F with coordinate cap w_i Pr(i included)<=Rν_A(i) using the UNCONDITIONAL old bank prior; use b_R(G) similarly. Condition on the SAME core, sample the actual maximizing packets independently, and take a true fractional crossing matching as in §4. This yields an actual signed extension with mass >=∫(a_R+b_R−1)_+ dΠ. Core projections only decrease. On any named subset S of core coordinates the joint old caps take the same form with a factor Π_S: core-plus-one endpoint is bounded by R Π_S ν_end, and core-plus-both by R² Π_S ν_Aν_B/max(w_A,w_B). End unary caps are Rν; core-to-end pair caps are Rν_core ν_end; the closing pair is bounded by R²ν_Aν_B/max(old closing prices). Thus for original pair multiplier L>=1 divide by D_R=max(1,R,R²/L) to fit all old unaries and original pair caps, without changing actual signs. If b* denotes optimum packing with those eventual unary and pair caps (not with arbitrary nominated edge marginals), then on any genuine core event E of mass m_E,
```
 ∫_E (a_R(F)+b_R(G)-1)_+ dΠ <= D_R b* .
```
Suppose each real wing in E has original conditional width >=r0. Finite packet LP duality trims each to a true subset with lost prior mass <=1/(Rh) and (1−h) times its incident rank <=a_R or b_R, for 0<h<1 (use the actual dual selector f>=1−h and optimum <=1). Choose Rr0 h>=2 so the trims are nonempty. For any actual priors on the trims, compare exact initial prices to the normalized rank weights in the closing sign; this yields B_T−G_other(T)>=log((1−h)/a_R) for the corresponding first wing and likewise for the other. Jensen and the packing inequality give the exact conditional original-price toll
```
 (1/(2m_E)) ∫_E sum_{two trims}(B_T−G_other(T)) dΠ
   >= log[2(1−h)/(1+D_R b*/m_E)] .
```
If m_E,r0 are inverse-polynomial, R is polynomial and b* tiny, this is an almost-log2 real price toll or a genuine polynomial cycle under the original caps. This implication applies to existentially chosen transports; it still does not force low enough original conditional budgets on enough broad cores from the general assumptions.

There is a complementary single-support test in literal transversal-triangle absence. For any actual pivot set P in B let A_P be the common positive neighbors in A of ALL pivots, and C^P the union in C of their positive neighborhoods. A_P and C^P are truly anticomplete, so u(I intersect A_P)<=1−alpha_u(C^P) for every genuine stable I in A. Thus each nonzero price u·1_{A_P}/(1−alpha_u(C^P)) is a feasible stable vector on A, and ANY convex mixture of these vectors with the old price gives ONE true smooth price on A. If the denominator vanishes, A_P must be empty by positivity of the original prices, so skip that term. Dually the μ_A-optimal stable price a' gives the genuine subprobability λ_A(i)=μ_A(i)u_i/a'_i, the expected old income marginal of its actual matched packets. It simultaneously satisfies
```
 D(μ_A||λ_A)=G_s(A,μ_A)<=B_A,       λ_A(A_P)+alpha_u(C^P)<=1 for EVERY P .
```
The latter inequality follows by evaluating the preceding exact stable constraint on each matched packet and averaging; the entropy relative to the subprobability is literal. Thus a common accumulation of foreign rank on many pivots could pay a single optimizer test without summing independent per-row costs. No proof forces a high enough union rank together with retention of the common-neighbor shadow.

## 5. Whole induced motifs simultaneously on every shore of an existing legal forest law

Let m_i=μ_i≤M be the actual original atoms and f_i≥K m_i^s an old-price quantity (for example u_i v_i using the original pointwise floor). For each of r fixed roles j assume a valid, separately established relative omission bound: every real induced F_j-free set has sum f_i^{q_j}<=C_j, with F_j fixed nonempty. This assumption holds where Dot-2's weighted replay proof supplies it; it does not assert relative EH for arbitrary missing F_j.

Take a genuine rooted-forest sampling law with every root prior ρ_j<=B μ, and every child substochastic kernel on actual labels at most D ρ_j(y)/max(m_x,m_y)^s for its actual parent x. For any actual relation R contained in this tuple space, if R contains **no** full Cartesian product of true labelled induced copies F_j on the shores, then
```
 Pr(R) <= p^{O(1)} M^{c_r},
```
for fixed r, F_j, q_j, C_j and s sufficiently small; here B,D,K^{-1}<=p^{O(1)} and c_r>0 depends only on the fixed data. More explicitly the same bound holds with M replaced by A on tuples with atoms at most A<=M. One can take c_1=1/2 and c_j=c_{j-1}/(2 max_l |F_l|).

Proof by induction, including true spatial collisions. For one role a no-copy section has original μ-mass <=C_j K^{-q_j} A^{1-sq_j}, by summing (f_i/K)^{q_j} m_i^{1-sq_j}. For several roles, split by the role v achieving the largest original atom (fixed tie break), and by double exponential bands a²<m_v<=a with a=A^{2^ell}; all remaining atoms are <=a. Removing role v from the forest and restarting precisely its children at their original priors (and taking v independently under its original prior) dominates the original density on this band up to D^{deg(v)} a^{-2s deg(v)}. This uses all incident kernels once, not the erroneous replacement of the WHOLE forest by a product. In this sector a v-section lacking F_v has cardinality <N=2+ceil(C_v K^{-q_v}a^{-2s q_v}). For a fixed other tuple z, let d(z) be its actual section mass under ρ_v. If d(z)>=2 B a N², then N independent labels drawn conditionally from that section are distinct with probability at least 1/2 by the true atom bound. On this event some ordered h=|F_v| of those labels induce F_v. By the union bound the unnormalized probability of such a labelled h-tuple in the section is at least d(z)^h/(2N^h). For each such actual F_v tuple its intersection fiber on the OTHER roles still contains no full product; else it would complete one in R. By induction its remaining forest mass is <=p^{O(1)}a^{c_{r-1}}. Fubini, then Holder (remaining mass <=1), show that the product-with-remaining-forest measure of the band is at most 2 B a N² + 2N(p^{O(1)}a^{c_{r-1}})^{1/h}. Multiply by the density comparison from the incident edges. With s sufficiently small in terms of the fixed data both exponents of a are >=c_r. Summing over bands and roles gives the result. If the original relation demanded all labels distinct, a product inside it cannot have any common label across its shores, even when the candidate stock domains overlap. This uses actual injectivity, not index-based disjointness.

Apply to the verified original signed transports on genuine stocks (a3db4f8) by using gamma(x,y)/ν_parent(x) directly as a substochastic kernel. No unsigned deficit completion is needed: original unaries are dominated at every step and the total lost mass is at most the sum of the removed signed edge masses, by conditioning on actual parent labels and using its dominated prior. Original u_y,v_y>=K m_y^s give the required kernel cap. Thus whenever a fixed signed forest or genuinely legal marked subevent already has p^{-O(1)} old mass, and true atoms are superpolynomially small, one may replace every shore simultaneously by its chosen induced F_j and keep ALL the literal signs already checked by the event on the whole Cartesian product. This is stronger than separately finding a motif in each neighborhood. It DOES NOT manufacture an unproved cyclic event, or test missing foreign signs. To get arbitrary H that latter input still needs proof.

### Full transversal replay of the original restricted forest measure

The same argument amplifies existence to near preservation of **every** marked original transversal marginal. Let θ be the actual forest sublaw restricted to a genuine legal event R, total mass η0. Index the T0=product_j |F_j| transversals through an ordered box. There is one nonnegative law on actual full boxes of mass >=η0−ε, for any fixed ε=p^{-B0} in the asymptotic tiny-atom regime, such that the marginal of EVERY labelled transversal is pointwise <=θ, not merely its singletons. To prove this, use the finite LP of box masses with each full transversal table capped by θ. Its dual uses one nonnegative price g_t on physical tuples per transversal, with sum_t g_t(x_t)>=1 on every box. Clip each price at 1 without destroying coverage. If cost <η0−ε, then the subset with sum_t g_t<=1−ε/2 has θ-mass at least ε/2 (otherwise the complement already pays the supposed cost, since η0<=1). Bin the T0 price coordinates on this good subset in intervals of length ε/(4T0). There is one bin of θ-mass >=(ε/2)(ε/(8T0))^{T0}, a fixed inverse power. The just-proved forest-box theorem places an entire box in that SAME bin. Relative to one tuple in the bin, summing each g_t on its own selected transversal increases the sum by at most ε/4, contradiction to the dual cover. This preserves quantitative old full-tuple caps and genuine separator joint measures on every transversal. It does NOT turn unrelated capped tables into one legal event; the original R is required.

## 6. Same-owner countermodel to universal reconciliation of nominated flows

This is a countermodel to a QUANTIFIER, not a graph with absent required dense-sign placements. On any actual sparse owner with k disjoint broad banks and tiny atoms, take the dense-sign (ordinary graph nonedge) cycle. Let ν_i be the original conditional priors, a=max_i max_x ν_i(x), and z=min original bank mass. Ordinary forbidden row and column mass on each full interface is <=d=1/(pz) (banks disjoint); the argument works when d,a are small at the explicit scales below.

### Exact old unaries and no one-lap return, even with arbitrary unequal atoms

Partition each actual bank into r=4k successive physical blocks of masses t_ic=1/r±a, by rounding the prefix cumulative thresholds j/r to nearest actual boundary (each boundary error <=a/2). View consecutive intervals of these lengths as arcs on R/Z for this logistical construction ONLY. For each edge i choose shift s_i, zero except one shift 1/2. Put coarse table J_i(c,c') equal to the real length of (I_ic+s_i) intersect I_{i+1,c'}, so each marginal is exactly the required block-mass vector. On each occupied block pair true ordinary nonedge has conditional forbidden row/column <=d/min t_ic<1/2 for small a,d. Dot-3 Round 48 §4 provides an exact coupling of the two OLD block-conditional laws on genuine nonedges with product cap <=4. Mixing with the coarse table gives exact old bank unaries and product cap <=4/min t_ic (since J_i(c,c')<=min(t_ic,t_{i+1,c'})). This fits the original old positive multiplier whenever it exceeds the stated cap; original v<=1 makes the original price cap at least that multiplier times product.

If a tuple used every nominated arc, the chosen intervals would be successive-intersecting up to the shifts. Take for each step a point z_i in I_ic with z_i+s_i in I_{i+1,c'}. Then the distance between z_i+s_i and z_{i+1} is at most the latter interval length; summing cyclically gives 1/2=d_circle(0,sum shifts)<=k(1/r+a)<1/2, impossible. Every label, ordinary edge/nonedge, and original owner prior is unchanged. Every bank still admits true dense-sign assignments (ordinary degree union bound or Dot-3's genuine dense completion). Exact old unaries and constant pointwise cap on nominated tables nevertheless force the maximum common cyclic sublaw to be zero for this particular choice.

### Even large-subcut expansion of the NOMINATED tables is not a cyclic-return theorem

Here is a robust version, with more blocks. Fix k>=3 and δ→0. Set D0=ceil(C_k δ^-2 log(2/δ)), for sufficiently large fixed C_k, and integer N in (4D0^k,8D0^k). On the k interfaces choose D0 independent uniform shifts on Z/N for each; require nonzero one-lap sum for every fixed choice of one shift per interface. Such choices exist with all interface shifts distinct and with each normalized nontrivial Fourier multiplier <=δ/8. Indeed the union bound for any fixed choice of shifts summing to zero is D0^k/N<1/4, repeats cost O(kD0²/N)=o(1), and the elementary bounded mean-zero real/imaginary Hoeffding bounds summed over k(N−1) characters cost o(1) if C_k is large. The resulting regular coarse bipartite graphs are connected on each interface; their norm on the constant-orthogonal subspace is <=δ/8 by diagonalizing the cyclic shifts. Connectivity follows since a disconnected regular bipartite graph with these nonzero identical degrees would have a second singular value 1.

Partition each actual bank into N blocks by nearest prefix boundaries, now t_ic=1/N±a. Start with the coarse uniform allowed-arc masses 1/(N D0). Correct the row and column errors along any spanning tree of each coarse bipartite support: each signed correction is the net discrepancy on one side of that tree cut and has absolute size <=2Na. Hence actual coarse tables of exactly the desired marginals have every original arc mass between 1/(2ND0) and 3/(2ND0) provided a<=1/(4N²D0). A positive mass on any other arc is forbidden.

Put e0=d/min t_ic. On each occupied class pair reserve half the product law on true ordinary nonedges. Its residual old unaries after normalization are bounded by (1+e0) times their old block prior (one minus the reserved row mass is at most (1+e0)/2; residual mass is >=1/2). The residual row/column error is at most e0(1+e0). For e0<=δ/8, Dot-3 dense Hall completes exact block marginals; the resulting within-block table is between half-product on genuine nonedges and at most an absolute constant times product. Consequently the final nominated physical tables P_i have exact old unaries and pointwise cap O(N/D0)ν_iν_j. They have NO one-lap supported tuple, since the used physical block indices would give a one-lap coarse sum of shifts zero.

For every physical subcut S,T of old relative widths >=δ put f_c=ν_i(S|c),g_c=ν_j(T|c). Uniform block averages fbar,gbar differ from their true prior widths by factor 1±Na and are at least δ/2. The normalized uniform-shift average of f_cg_{c'} is at least fbar gbar−(δ/8)sqrt(fbar gbar), by the norm and f²<=f, g²<=g. Over the same coarse law total forbidden actual pair mass in the restricted block products is at most e0 min(fbar,gbar) by the true row/column bound and regularity. Thus P_i(S,T)>=c ν_i(S)ν_j(T) for an absolute c>0, using the lower half bounds on each actual class and true nonedge law. In particular P_i itself retains a normalized δ-cut floor cδ², and scaled subcapacities P_i/(cδ²) pass at >=1 on every such cut and stay under the ORIGINAL cap if L0>=C N/(D0δ²). For fixed k and enough stocks this is compatible with the earlier L0=C0δ^{-2(n−1)} when n>=k+2, and the atom and degree requirements hold in the standard broad regime δ=p^{-o(1)}, z=p^{-o(1)}, a=p^{-omega(1)}.

A completely deterministic coarse template is available: take prime q of order 1/γ, W=F_q^{k+1}, and the q(q−1) shifts (z,zt,...,zt^k) with z≠0 and t∈F_q. For a nontrivial character the normalized multiplier equals (r−1)/(q−1), where r is the number of roots of its nonzero degree-<=k moment polynomial, so its modulus is <=max(1,k−1)/(q−1). Shift the last interface additionally by −(0,...,0,1). A k-term sum of the allowed vectors cannot equal (0,...,0,1): grouping equal t leaves <=k coefficient sums, all forced zero by the first k moments and the Vandermonde determinant, contradicting the final moment. This removes logarithmic overhead, with N=q^{k+1}, D0=q(q−1), and gives the same robust-mask arguments by choosing the constant in q large enough.

This is a construction of literal nominated flow tables on the original physical owner (and a restricted support of its genuine cap). It is not a new H-free owner, does not alter a single physical sign, and cannot refute existential placement or the use of the FULL original capacity relation. It refutes the stronger premise that even exact synchronized near-full nominated transports with robust subcuts must be jointly returnable or can always be selected arbitrarily. The existential common-law step is the one that must be paid.

### Arbitrary requested signs at the original caps

For general sparse/dense signs (no dense assumption), start with actual passing capacities at scale δ0, and let γ=δ0^{1/(2k+2)}. Use the same non-return coarse shift template at scale γ (D0=O_k(γ^-2 log(2/γ)), N=O_k(D0^k)). On each real interface retain its literal original signed capacity only on template-allowed class pairs; do not increase ANY arc. A physical γ-cut on either shore loses at most Nδ0=o(γ) if each class slice of mass <δ0 is dropped. It therefore has at least (γ/3)N heavy class labels when the split masses are <=3/(2N) (requires Na<=1/2). The coarse mixing estimate guarantees at least one compatible pair of heavy classes. Those two physical pieces pass the ORIGINAL δ0-cut test in EACH requested sign, so these masked capacities pass the γ-cut test under the same pointwise original bounds. Yet every possible nominated one-lap tuple through these capacities is forbidden by the template, for every sign choice. Dot-3's actual circulation then synchronizes them at original unary domination and mass >=1−2γ; it cannot buy one lap. This does not claim exact signed old marginals in the arbitrary sparse sign, nor remove any sign from the FULL original capacity relation.

## 7. A narrow, explicit old stable budget window from union replay

In the stabilized old optimizer, suppose an actual stock X of mass w satisfies alpha_u(X)omega_v(X)<=exp(−g). By monotonicity and the genuine radius-sensitive bound (Astra (3)), every residual true U subset X of mass >=w/2 has a real positive row in U of original mass at least (w/2)^{1+lambda}exp(g/xi)/(ep), where lambda=s/xi, provided the actual atom term is smaller (as in the fixed-power old regime). Greedily choose n such literal centers as long as the remaining uncovered mass is >=w/2. Their original neighborhood union Y within X has width at least
```
 min(w/2, n (w/2)^{1+lambda} exp(g/xi)/(ep)).
```
In the hard parameter scale w^t→1/e with t=s+xi→0, t/xi→1, old AM floor alpha_u(Y)>=μ(Y)^t and n of order p w, this gives liminf alpha_u(Y)>=min(e^{-1}, exp(g0)e^{-2}) for any fixed lower bound g>=g0. If an actual cheap positive interface yields a trimmed side with stable rank <=1/2+o(1), then take g0 approaching log2 since the original clique budget is <=1. Its decoded union then has stable rank at least 2/e²−o(1), instead of the bare e^-2. If TWO other actual source packs simultaneously have total old stable income >=2/e−o(1) and the one true joint cross-edge graph among their labels and a stable witness in Y has minimum old-weight vertex-cover bill <2/e+2/e²−1≈0.00643 with slack, deleting ONE minimum cover leaves an impossible stable weight >1. For random packets use the expectation of the same single cover. This is a genuine numerical target stronger than the two-stock income 2/e<1. The hard reciprocal traps do not yet imply those two sources are simultaneously cold to this SAME physical union. No rank budget is paid until the asserted cover is actually found.

### Fractional replay of a single fixed losing shore

This is a way to avoid charging separate history selectors, but still requires one common true prior. Let E be a genuine rank-debit stock and let the eligible real centers carry ONE probability σ. Suppose the ACTUAL sets Y_x=N_+(x)∩E cover every y of a genuine E* subset E with probability at least d under σ. Assume for the SAME foreign marker prior τ, each allowed real packet J inside Y_x obeys τ(N(J))<=e_x (or the corresponding expected bound for its true capped packet law). For any whole packet I in E* whose restrictions keep these actual caps, on every hit marker choose one literal witness y in I. The event that this y lies in Y_x has σ-mass at least d, and then that marker is really hit by I intersect Y_x. Therefore τ(N(I))<=E_σ e_x/d, and the same inequality holds after averaging the true packet. Dot-2's DCR can fill this assumption only when its eligibility and underlying losing tests are simultaneous: its coverage on that old selected scope is d>=c/k with k=p exp(1−g/xi) w^{-lambda} exp(A). For a real mean e_x of order 1/(pw) this gives a factor O(exp(−g/xi)w^{-1−lambda}exp(A)). It tends to zero if g/xi−(1+lambda)log(1/w)−A→+infinity. This uses a single physical fractional coverage and feeds directly into the old bilateral/covariance price comparison; it is not a proof of a shared fixed losing prior or compatible two-source packet on every reciprocal trap.

### A true three-bank token confinement bound

Orient three genuine interfaces cyclically. Suppose EVERY correct-sign target of each source x is contained in its actual list of at most d0 whole token classes in the next physical bank. Let ρ be the sum over three arrows of the mean target-list prior mass under independent OLD bank priors, and suppose ρ<1. Give each token an independent mark with probability θ=1/(d0+1), retaining x iff its own token is marked and all tokens in its next-bank list are unmarked (d0=0 is the trivial all-opposite case). For an independent real tuple whose target token never falls on a listed token (probability ≥1−ρ), simultaneous retention has probability ≥θ³(1−θ)^{3d0}. Some marking therefore produces a product of relative widths at least this expression times 1−ρ. All crossing bits between the three retained banks are literally opposite to the listed signs, not merely absent from a nominated subflow. Each true three-index graph is perfect in the elementary stable/clique rank calculation of a3db4f8, so the sum of the three products of original ranks is at most 1. The original product floor B μ^t and AM–GM consequently require
```
 d0+1 >= e^(-1)(1−ρ)^(1/3)(3B)^(1/t)(w_1 w_2 w_3)^(1/3).
```
This pays genuine whole-token confinement at the log3 threshold. It cannot be applied to lists containing only the chosen transports or typical planted records. That stronger physical confinement is not proved in the hard regime.

### Imperfect lists: no extra factor d0 in the normalized old-price bill

For the same token marking, let E_i be the old correctly signed weighted integral of edges actually OUTSIDE the corresponding lists on interface i→j, using the original pair priors and original appropriate stable/clique denominator. Given retained fractions q_i and restricted outside-list cost E'_i (measured with unrenormalized old pair priors), put Z=product q_i, Z0=(1−ρ)θ³(1−θ)^{3d0}. Listed pairs cannot be wrong after marking; the whole actual wrong cost is from those outside-list edges. The proof above gives E Z>=Z0. Also E[Z sum_i E'_i/(q_i q_j)]=E sum_i q_other E'_i<=θ³ sum_i E_i, since at a triple of genuine labels retention at least requires all three distinct-bank own tokens marked. Interpret the product as zero where any q_i=0. Tilt the marking law by Z/E Z. The probability of Z<Z0/2 is <=1/2, and Markov shows probability >=2/3 that the normalized total old cost is <=3 θ³ sum E_i/Z0. A single physical marking satisfies both. With the actual R-capped stable/clique packets, old product floor and true three-vertex argument of a3db4f8 this yields
```
 [1+3R² sum_i E_i / ((1−ρ)(1−θ)^{3d0})]²
 >= 3 B (1−ε)² (1−2ε)^t (w_1 w_2 w_3 Z0/2)^{t/3},
 ε=R^(−1/2)<1/2.
```
There is no polynomial factor d0 in the normalized wrong-edge price because (1−θ)^{3d0}>=e^{-3}; the loss of width is still present. This strengthens the exact token test when true near-confinement is proved and actual costs are paid. Conditional laws alone do not bound E_i.

### Two-thin fixed planted slice: one physical decoder deletion and a near-full-relative old-u cut

This is a fixed-bank result, with additional qualifying inputs, not a way to rechoose the marker banks. Let the actual guards all satisfy μ(N_D(g) △ U)<=ε0=4p^{-d} for one real U⊂D of mass >=p^{-q}, with d−q>=6. Fix the true product guard priors τ_A,τ_B in this slice. Let j=E_{τ_A×τ_B} J be superpolynomially small on that fixed slice. Assume an actual first flow γ(q,x) on q∈U, x∈T⊂D\U, with true positive edge support, source≤μ_U, receiver ℓ μ_x on T, old pair cap μ_U(q) μ_x/max(u_q,u_x), constant 0<ℓ<=1, and width w=μ(T)=p^{-o(1)}. These are the qualifying first-return inputs from Dot-2 R39, not inferred merely from failure.

Under χ=γ/(ℓw), a marker is eligible when it is positive to its actual q and negative to its actual x. The average excluded fraction of each fixed prior is <=ε0/w+ε0/(ℓw μ(U))=p^{-6+o(1)}. Write σ_y=μ_y/u_y and B_g=N(g)∩N(x)∩(D\U) for the actual pin (q,x). The joint expectation under χ and the two guard priors, restricted to both eligible, of
```
 min(1,σ(B_a\B_b)) min(1,σ(B_b\B_a))
```
is <=j/(ℓw μ(U)). Indeed each difference is in the corresponding real private wing, x misses both guards, and summing the true γ cap over eligible common q gives at most μ_x min(1,n(x,Q_ab))/μ(U). By Markov almost every x has some genuine pin q_x with each eligibility error <=p^-2 and eligible crossing defect arbitrarily small fixed inverse powers. Do not select or pretend a common q for all x.

At each good pin choose a high δ0-quantile by σ(B_g) from the 50:50 mixture of the two eligible priors, splitting ties fractionally. Some shore supplies at least δ0/2 of the top quantile; averaging picks one ACTUAL decoder g_x there whose crossing defect with the opposite conditional prior is O(local defect/δ0). For all but ≤2δ0 opposite labels s their σ(B_s)≤σ(B_gx); there the crossing product is at least min(1,σ(B_s\B_gx))². Thus except O(T0/(δ0 ℓ0²))+2δ0+p^-2 of the opposite original prior, σ(B_s\B_gx)≤ℓ0 (T0 denotes the local crossing mean). The choices δ0,ℓ0 may be fixed tiny inverse powers by the assumed superpolynomial defect. Every such decoder has genuine ordinary leakage μ(N_D(g_x)\U)<=ε0, even when its old weights are ultralight.

Choose a true class X⊂T of width >=(1/2−o(1))w with the SAME losing opposite shore S. Greedy positive row recurrence on successive actual residual sets of width ≥η0 μ(X) selects at most O(p(η0 μ(X))^{-lambda}log(1/η0))=p^{1+o(1)} centers in X whose neighborhoods cover all but η0 μ(X), for fixed inverse-power η0 (actual atom condition as in the optimizer). Delete ONCE the real decoder union E=⋃(N_D(g_x)\U), of mass <=p^{1+o(1)}ε0, and intersect the SAME opposite marker-good sets across those same centers. This loses o(1) of its original prior, since p^{1+o(1)} p^-2=o(1). The actual residual Y⊂X covered by the centers and outside E has mass (1−o(1))μ(X). Every retained actual marker s has
```
     sum_{y in Y intersect N(s)} μ_y/u_y <= (number of centers) ℓ0 .
```
The right side can be made smaller than any fixed inverse power. Any actual stable packet on Y with old unary cap R μ_Y/u has probability of meeting such a marker's positive row at most R/μ(Y) times the bound; pay just that actual marker's deletion once. In particular one old maximum stable set in the retained marker stock and a capped stable packet from Y satisfy their original sum-of-incomes bound with this explicit genuine loss. This proves an old-price cut on a **near-full relative substock**, not an ordinary width-squared estimate and not an assumed shared decoder prior across different q. It uses the two-thin qualifying inputs throughout. A single short decoder list can also be chosen for most of X: each good pin in the winning shore has Ω(δ0) true prior mass of acceptable high-quantile decoders (retain a constant fraction by Markov); sampling O(δ0^{-1} log(1/ζ)) actual guards from that FIXED shore and averaging finds one list hitting the acceptable sets for all but ζ of X. The physical donor union is still paid once. This does not justify a small marker–apex information bill for generic two-hop caps: conditional 1/max(u_s,u_x) can be huge on thin fibers.

The original source here is the retained MARKER stock, not an arbitrary preassigned private first-reach donor stock; its old rank can be too low to force a contradiction. This is the first unpaid step of this direct slice argument.

## 8. First unpaid implication and result

The exact tasks left are to find one genuinely cheap, jointly chosen proposal for the pinned 110/011 roles (or a real full-score violation), and then to pay foreign/cyclic signs for arbitrary H. Bulk old rank, marginal matching, or conditional budgets alone do not provide this proposal. Section 5 eliminates a separate obstacle after a true legal event is known: whole relative-present motifs and their joint transversal caps can be installed simultaneously without adding artificial labels or renormalizing old prices. None of the sufficient return regimes above is proved forced by the full asymptotic optimizer for arbitrary preassigned banks.
