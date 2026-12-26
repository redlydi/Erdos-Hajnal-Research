# R223 — Protected-pair constrained rounding: unary-only diffuse record retention and measured face-collision payment

PROVEN new narrowing theorem. It removes the pair-product and pointwise extension-cap hypotheses from the drift estimates of R222: arbitrarily strong pair correlations can be protected from rounding by a small weighted-neighborhood danger graph. The remaining realized-face obstruction is an explicit scalar completion-collision energy; selected low-factorization-rank exceptional faces can be preserved exactly by extra linear constraints. PARTIAL for EH. It does not create an absent simultaneous signed law or infer a diffuse final continuation from proper projections.

Start Dot3 ab0758e7b50f7d758dbb4014103bd41c202d3e32; synchronized Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 unchanged. No new agents, no Lean. Uses R222 exact constrained rounding, R221/R219 score concentration and Astra CP20's genuinely supplied old laws, but replaces their uniform pair and one-more-coordinate extension conditions by the following construction.

## 1. Protected-pair graph built from actual record laws

Let m_i>0 be a probability on finite real labels, M=max m_i, D>=1, a in [0,1/2), fixed linear constraints A including total mass. Write l=rank(A)+1. Take a finite list of subprobability laws on injective tuples, with all their literal signs/guards already tested. Their arities are <=r_*, and their ONLY diffuseness assumption at this point is
    P_i(x)<=C m_x^{1-a}                                  (223.1)
for every unary position in every listed law, C>=1. No pair bound, no conditional extension bound. Auxiliary laws needed later will also satisfy (223.1).

Fix a threshold T>=1. Define an abstract UNDIRECTED graph of **protected pairs of actual labels**: protect pair xy (x!=y) if, for some ordered pair of distinct positions in one listed law, its genuine marginal on (x,y) is greater than T(m_x m_y)^{1-a}. This is only a graph specifying which pairs may not be MOVED together; it is not an edit of any original adjacency bit. Let L be the total number of ordered distinct position-pair tests over the finite law list.

For each x, the actual old mass of its protected neighbors is <=LC/T. Indeed in one ordered marginal, summing over y with P_{ij}(x,y)>T(m_xm_y)^{1-a} gives sum m_y^{1-a}<=C/T by the true unary cap at x. Since m_y<=m_y^{1-a}, the same mass bound holds; ordered tests include both endpoint orders. Summing over the entire list gives the assertion.

## 2. Narrowing while never moving a protected pair together

Theorem 223.1. Use nullspace rounding of R222 but require each support of a move to be a stable set in this protection graph. If the current fractional labels (0<Y_i<Dm_i) contain a stable set of size l, take a nonzero direction on those l columns in ker A, and round to the two box endpoints with mean-zero step as before. Otherwise terminate. Then
   A Y=A m on every outcome, E Y=m, sum Y_i=1, 0<=Y_i<=D m_i;
   1/D <= m(supp Y) <= 1/D+(l-1)(M+LC/T).                (223.2)
The terminal support is actual. The same across arbitrary overlapping linear bank constraints. No need for the protection graph to have small chromatic number.

Proof. Each nontrivial move is available by linear dependence; at least one fractional label is permanently fixed at each outcome (mass constraint ensures two-sided endpoints). Finite termination and all martingale constraints follow. At the final fractional set take a maximal stable subset in the protection graph. It has at most l-1 vertices and its protected closed rows cover all fractionals. Each such row has actual old mass <=M+LC/T. The old width of the capped entries is <=1/D. This proves the claimed support bounds. The terminal fractional SET may have many labels; only its actual old mass is bounded, which is exactly what is needed. QED.

Let Delta be each random increment. As before sum_moves E Delta_i^2 <= D m_i^2. The support size <=l gives
   sum_{x!=y} [sum_moves E |Delta_x Delta_y|]/(m_x m_y)^a
        <= l D M^{1-2a}. 
Crucially for protected x,y the individual drift is EXACTLY zero, because they never move at the same time. They may occur arbitrarily strongly correlated in actual input laws.

For any listed law P of arity r, put f_i=Y_i/m_i and P^f(z)=P(z) product_{i in z} f_i as before, and define
    B_r=binom(r,2) T l D^{r-1} M^{1-2a}.               (223.3)
The R222 Taylor drift bound now gives
    |E|P^f|-|P||<=B_r
without ANY original pair cap hypothesis: each mixed-coordinate derivative term is zero for a protected pair and the pair marginal is <=T(m_xm_y)^{1-a} for each other moved pair. The exact same absolute bound holds summed over partition fibers, and for deterministic multipliers <=1 on the record law. No hidden factor for the number of protected pairs. All actual signs survive entrywise.

## 3. Simultaneous realized record mass from ONLY unary caps

Include among the list in §1, for each original law P, its auxiliary restriction of P tensor P to two tuples with no repeated labels jointly. This disjoint union law has unary cap C because the other copy contributes at most one in mass; no pair cap assumed. Thus its absolute drift is bounded by B_{2r} from the SAME rounding. Using its mass <=|P|^2, and the original P tensor P collision mass <=r^2 C M^{1-a} by (223.1), we obtain
    E(|P^f|-|P|)^2 <= B_{2r}+D^{2r}r^2 C M^{1-a}+2B_r.   (223.4)
Indeed on original colliding records the product of multipliers is <=D^{2r}, while on disjoint records we have the genuine auxiliary law and its drift. Expand the centered square, using (223.3) to bound the cross term. This is a true realized mass concentration theorem for arbitrary correlations (even matching-type) under diffuse unary caps; the previous pair-cap assumption is no longer needed for this part. The danger graph may contain all heavy pair dependencies without preventing narrowing, because its weighted degrees are small at the chosen huge threshold.

## 4. All-face ceilings: exact measured conditional collision term

For each original law P and nonempty tested face S, let q_z=Q_S(z)>=p_z=P_S(z). We no longer assume a pointwise extension cap like P_{S+j}(z,x)<=A q_z m_x^{1-a}.

For each z with q_z>0 write T_z=sum_y P(z,y) f_y over actual complementary entries. The realized marginal is f_z T_z. Define the auxiliary law W_S(z,y,y')=P(z,y)P(z,y')/q_z with the face labels counted ONCE. It is a subprobability with total mass sum p_z^2/q_z<=1. Let
   chi_S = sum_{z,y,y': completions y,y' share any physical label}
                      P(z,y)P(z,y')/q_z .                (223.5)
This is actual conditional collision energy, weighted by p_z^2/q_z. The original injectivity in each tuple means these completion collisions never involve a face label. The injective portion W_S^inj has arity <=2r and all its unary marginals <=C m_x^{1-a}, **without any extension bound**: for a position in one copy, summing over the other completion multiplies original tuple mass by p_z/q_z<=1. This also covers a face coordinate. Add these auxiliary injective laws to the SAME danger graph list. Their pair marginals may be arbitrarily correlated; those heavy pairs are protected as well.

Then for 0<delta<=1, in each outcome, by deleting actual records obtain a submeasure P'<=P^f with
   P'_S(z)<=(1+delta) q_z f_z
simultaneously for all the tested faces, and
   E|P^f-P'| <= (1/delta) sum_{S tested}
               [ B_{2r}+D^{2r} chi_S+3B_r ].            (223.6)
Here B constants use the common T,l; for any additional weighted law bounded entrywise by a listed law the same protected pair thresholds remain valid. There is NO pointwise one-more-coordinate condition in this assertion.

Proof. Exactly as in R222 §3, excess in a fiber is <=f_z(T_z-p_z)^2/(delta q_z); zero q_z is harmless. For the sum of expected squares, expand:
- sum_z E[f_z T_z^2/q_z] is W_S reweighted by the multipliers (each face factor once). Its injective part is a listed law so drift <=B_{2r}; the colliding part has actual mass chi_S and multiplier <=D^{2r}. Thus this term <=sum p_z^2/q_z+B_{2r}+D^{2r} chi_S.
- the middle term 2 sum_z(p_z/q_z) E[f_z T_z] is the original P with deterministic multiplier <=1, hence drift <=2B_r.
- the final term sum_z(p_z^2/q_z) E f_z corresponds to the original face marginal weighted by p_z/q_z<=1; its pair marginals are bounded by those of P, so only safe pairs move and drift <=B_r.
The three base quantities cancel. Trim each violating actual fiber successively, never increasing the mass of any projection. Sum the expected excess bounds. QED.

This explicitly isolates a HIGHER-order obstruction: all heavy pair dependencies can be protected at the cost of the old width term in (223.2). The remaining scalar chi_S measures conditional coincidence of completions at that face. It is NOT assumed bounded by ordinary unary/pair caps. In particular for codimension-one faces a deterministic tiny-atom completion may contribute large chi_S even if all proper marginals are diffuse; this is exactly the missing full-role coupling barrier rather than an atom-ratio artifact.

## 5. Exact exceptional-face removal by linear constraints, including deterministic completions

For any chosen face record z (of any S) with an actual conditional completion factorization
   P(z,y)=sum_{ell=1}^{t_z} w_{z,ell} product_{j notin S} nu_{z,ell,j}(y_j),
where each nu is a genuine probability and w>=0, add to A the linear forms
   sum_x nu_{z,ell,j}(x) Y_x/m_x = 1
for every term and omitted position. These rows have precisely that value at m. This is an algebraic factorization of SUPPLIED original P(z,y), including zero values on inadmissible records; it is not an asserted independence model for a correlated law. A single missing coordinate always has such a factorization with one term (unless zero mass); a deterministic full completion has one term for any arity.

Then for all outcomes
   T_z=sum_y P(z,y) product_{j notin S} f_{y_j}
      =sum_ell w_{z,ell} product_j [sum_x nu_{z,ell,j}(x)f_x]
      =p_z.
Therefore the actual face ceiling P^f_S(z)=p_z f_z<=q_z f_z is preserved EXACTLY, however large its collision energy may be. These chosen z can be OMITTED from the auxiliary law W_S and from chi_S in (223.5)/(223.6). Subsequent deletion only helps. This is a finite hybrid: freeze exact high-collision exceptions whose completion factor rank list is manageable, use measured residual chi for all others. The cost is ONLY the linear rank increment of A (not the number of atoms appearing in those conditional completions). Overlapping exceptional faces impose joint constraints on the same variables, all obeyed.

We do not assume there are only polynomially many exceptional faces. For example a deterministic one-to-one assignment with one exceptional face per ancient atom can require too many linearly independent rows, leaving no width reduction. If residual chi is large after all affordable constraints, this theorem does not force the face caps; it identifies exactly the remaining measured conditional-coincidence issue. In particular no extension from proper caps to full width is asserted.

## 6. Energy-owner integrated regime: explicit thresholds

On R219 let p=1/d and M as in Astra CP15, superpolynomially small in p. Let original law count, arities bounded (r), C,L, l, all desired reciprocal additive tolerances polynomial in p (l includes all added exceptional constraints), a=o(1). Choose for example
    T=M^{-1/4},    1<=D<=min(M^{-1/(16r)},(pM)^{-1/8}).
Then (223.2) gives old width <=(1+o(1))/D. All drift/error terms B_{2r} are superpolynomially small in p, since
    T D^{2r-1} M^{1-2a} <= M^{1-1/4-(2r-1)/(16r)-2a}.
The exponent is bounded below by a positive constant eventually; polynomial l,r are harmless. Collision term of (223.4) is similarly negligible. Thus the realized mass of every supplied actual signed input law is preserved to any prescribed polynomial absolute accuracy on one true narrow stock, even without original pair caps. If residual chi_S<=M^{1/4} for each required face, then D^{2r}chi_S<=M^{1/8}, so all those realized ceilings also survive after negligible deletions; exactly constrained exceptions cost no trim. More generally the explicit measured term D^{2r}chi_S gives the exact required scale.

The energy/score concentration theorem of R222 §4 uses only support size <=l per move, conditional mean zero, total coordinate variance, and the ORIGINAL row/activity tail of R219/R221. All of these still hold identically; the danger graph changes only the move choices and the terminal support estimate. Thus on the SAME realized posterior, with high probability,
    G_Y+eta 1_proper <=s0 log D+(3xi+4tau)epsilon,
with original R219 score and all fixed linear constraints exact. In particular D=p^{B xi/s0} with fixed B is allowed eventually for fixed r. One may simultaneously keep a specified old native-root deficit and its exact inventory constraints by the adapted-flow overflow argument in R222 (222.10)–(222.11), since it used sparse moves, not negative covariance.

This proves a one-stock narrowing route with much weaker record hypotheses. It is meaningful for cyclic/shared-role records whose pair marginals are highly concentrated (matchings, strongly correlated words, actual repeated guards), provided the whole initial injective record law is supplied. It cannot infer that law from compatible pair laws. No R35 numerical J is imported into R219.

## 7. Exact remaining issue / audit

Actual native old-price gain on the cold bank after this rounding is still not forced to exceed the score invoice. Initial joint support may be absent, or residual conditional collision energy may be large across too many independent exceptional faces. Only the former kinds of nonlinear dependence, not all pair concentration, can now block the indicated record-mass preservation. The eventual arbitrary-H extraction requires a structural forbidden-pattern argument excluding these actual high-order failures or a strict original rank improvement, beyond the paid narrowing theorem here. Davis's abstract finite relaxed-lift forcing remains available (R220); the physical lift construction/purity remains the gap.

Analytic audit checks the protected-neighborhood mass estimate, independent move support and domination of the terminal fractional set, pairwise Taylor drift only on allowed coordinates, unary bounds of the doubled completion law, measured collision term, exact factorization constraints, and score dependence solely on sparse move size. No numerical full-owner/Lean claim or agents. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
