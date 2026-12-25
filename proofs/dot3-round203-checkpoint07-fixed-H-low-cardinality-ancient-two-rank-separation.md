# DOT-3 R203 CP07 — Conditional fixed-H obstruction with near-uniform cardinal atoms and ALL numerical R159 deletions

PROVEN conditional implication from hypothetical EH failure; NOT a real full hard optimizer counterexample, NOT a refutation of minimal-bad stabilized hypotheses. Derived and independently checked by real Astra 6.2 MAX audit62; coordinator reconstructed R152 adaptation and all quantitative estimates. This substantially strengthens CP06 §3: it keeps a single fixed forbidden graph as temperatures vanish, ensures low cardinal-density endpoints in the ultraancient regime, and preserves the entire numerical R159.1 fixed-reference deletion inequality, even though the required bank return is cold. It expressly does NOT have the actual full positive minimal-order variable-reference optimum, and we identify a specific proper positive competitor.

## 1. Conditional base alphabet

Assume a sequence violating EH for some fixed finite H. Fix prime J containing H as CP06 §3 (induced cycle length L>=max(5,|H|) with private distinct attachment for each original H vertex). The cycle is prime: any proper subset of >=3 forming a module would have an exterior cycle neighbor complete into it, impossible in a cycle of degree 2; a two-label module would be exterior twins, impossible in length>=5. A mixed module with two core vertices must contain the entire cycle, then every H vertex; two H vertices are distinguished by a private cycle attachment; a mixed module with only one core vertex and any H vertex is distinguished by one of the two neighboring core vertices other than that H vertex's attachment. Thus J prime. H'=J join J is fixed; a fixed prime supergraph of H' can also be chosen. Not asserted to be minimal EH-bad (it contains original bad H). No claim that all stabilized proper subtype EH inputs apply.

Let T→0, d0=T³/64, t'=T²/8, k=ceil(T^-4), lambda0=1-T^8, where lambda0 here is an exponent, NOT the R64 reference. By hypothetical failure find H-free finite Q with |Q|^(1-lambda0)>(alpha(Q)omega(Q))^(1/d0). In all actual induced subsets of Q and feasible old rank pairs maximize
  Z/|S|^lambda0, Z=sum_{i in S}(u_i v_i)^(1/d0).
Uniform feasible trial shows maximum>1. Choose winner Q0 of N positive-product support labels; zero-product labels can be removed and fee decreases (strict if nonempty zero mass). Since same support maximizes Z, (152.3) is exact at d0. Its m_i=(u_i v_i)^(1/d0)/Z obeys
  Z>N^lambda0,  lambda0/N <= m_i <= N^-lambda0.        (203.22)
The lower bound follows by dropping label i: (Z-Zm_i)/(N-1)^lambda0<=Z/N^lambda0 ⇒ m_i>=1-(1-1/N)^lambda0>=lambda0/N. Upper from price entries<=1. Also uv=(Z m_i)^d0>=lambda0^d0 N^(-(1-lambda0)d0); since each price<=1 this lower holds for both prices. Q0 has >=2 labels; for an actual pair at least one endpoint's compatible price<=1/2, so log N>= [log 2+d0 log lambda0]/[(1-lambda0)d0]≫log(1/T). Thus N→infinity rapidly enough to absorb parameter-only prefactors below.

No nonadjacent positive twins in Q0: if v_i>=v_j, move u_i+u_j to i and zero j. Actual stable constraints remain feasible since any stable set with i can also include j; convex difference of the two positive moments strictly raises Z. Cardinal denominator cannot worsen (same support trial, or delete zero). By (203.22) the set {N m_i<=2} has m-mass>=1-2(1-lambda0): the high labels each contribute >=m_i/2 to excess m_i-lambda0/N, whose total is 1-lambda0. Every true clique has mass<=Z^-1 by sum compatible v_i<=1 (since m_i/v_i<=1/Z). Hence the good set has a genuinely nonadjacent pair i,j, distinct real third guard distinguishing them.

## 2. Actual R152 tensor and literal matching, uniform high-moment control

Use actual Q0[F_k], F_k=Q0^[k], product old m0=pi and product old prices u0,v0 as in R152. There are n*=N^(k+1) actual labels. Each base and every lex tensor is J-free by primeness and H-freeness of Q0. Add only a matching between outer modules i,j, at inner indices z for which v_F(z)<=1/2. All changed arcs literal. Original stable u0 stays feasible and all new cliques are feasible for v0 by R152 §3: if both i,j labels present, their matching edge contributes at most max(v_i,v_j)*2v_F(z)<=max(v_i,v_j), with exterior old quotient clique budget unchanged. Each forbidden-index mu_F mass total<=Z^-k: if product v_F>1/2 every factor v_l>1/2, those base labels are stable and have m-mass<=Z^-1. Restricting the matching to allowed indices cannot worsen R152 high-moment perturbation bound (only fewer forbidden actual indices to delete). Its proof uses actual trial packet rank and old inner measure of its deleted matched partners, not arbitrary graph edits. The altered host excludes fixed H' by CP06 matching argument.

For EVERY actual feasible trial pair a',b', let ratio=(a'b')/(u0v0). R152.4 on this graph gives
  sum_x pi_x ratio_x^(1/t') <= (1+Z^(-k(t'-d0)))^(1/t') = 1+o(N^-30).   (203.23)
Since k(t'-d0)>=c T^-2 and Z>N^lambda0, log N huge as above, all inverse-temperature factors are absorbed. This is a true uniform upper bound, not an assertion that the old product prices maximize the new power. Old trial ratio=1.

## 3. Exact reoptimization with an auxiliary physical support penalty

Put h=t'/T=T/8, rho=1-h, vartheta=1-2h=1-T/4 (NOT an original objective parameter). Maximize over ACTUAL induced supports S of the modified graph and feasible trial pairs:
    Z'(S)-vartheta pi(S), Z'(S)=sum_{x in S}pi_x ratio_x^(1/T).
This auxiliary fee is a *countermodel construction*, not the full R64 objective. Old full trial gives >=1-vartheta. Hölder via (203.23) gives Z'(S)<=B pi(S)^rho, with B=1+o(N^-30). Tangent r^rho<=1-rho(1-r) implies
  1-pi(S)<= (B-1)/(B rho-vartheta)=o(N^-20),
since B rho-vartheta>=h. Winning Z'≥1-vartheta(1-pi(S)) and Z'<=1+o(N^-30), so Z'=1+o(N^-20). Define new old prices u,v to be winner and m_x=pi_x ratio_x^(1/T)/Z' on true retained support V', n'=|V'|. Every retained positive contribution satisfies m_x>=vartheta pi_x/Z', else deletion of single label would improve feasible objective. Zero-price label cannot survive. Changing prices with the same actual support fee gives EXACT
  sum_{x in V'}m_x [(u'_x v'_x)/(u_xv_x)]^(1/T)<=1
for every feasible true trial. It gives exact separate Nash and inherited P(U)>=m(U)^T by R152. All feasibility/price interpretations are on the winning actual graph.

From (203.22), pi_x>=lambda0^(k+1)/n*=(1-O(T^4))/n*, max pi_x<= (n*)^-lambda0. Since lost pi mass=o(N^-20), n'/n*=1-o(N^-20). Therefore
  m_x >= (1-O(T))/n' on EVERY actual retained label.
Pointwise Hölder bound from (203.23) gives m_x<= B pi_x^rho/Z'<=2 (n*)^(-lambda0 rho)=(n')^(-1+o(1)), uniformly. This yields global comparable age m_x>=c0 M^(1/theta) with for example theta=2/3,c0=1/2 late. Since small h, exact second moment of ratio^(1/T) under pi is <=1+o(N^-30) by Jensen from 1/t' exponent, and its first moment Z'=1+o(N^-20). Including zero contribution on omitted labels, Cauchy and normalization give ||m-pi||_1=o(N^-4) (indeed stronger). New graph is actual induced subgraph of fixed H'-free modified tensor.

## 4. Genuine low-cardinal-density cofibers and arbitrarily cold age-power law

At the chosen good i,j, N m_i,N m_j<=2 and >=lambda0. Actual inner indices with N^k mu_F<=2 have mu_F-mass>=1-2(1-lambda0^k) by the same excess argument, tending to 1. Remove forbidden matching indices (mass<=Z^-k) and those for which either retained endpoint has new m outside [pi/2,2pi] (total inner loss O(||m-pi||_1/min(m_i,m_j))=o(1)). Good common indices have inner mass≥.9 late. Original guard module survives with positive mass, freeze one actual real guard there. Its distinct old signs to outer i,j unchanged; the two matching banks are actual named physical subbanks of different cofibers. Marker signs, matching and all label identities are true.

For every good endpoint n' m_x<=2 n* pi_x<=8. Let a=M^T, M=max m. Trim actual good inner indices to total mass in [a,2a]; possible since individual good atom<=2/N^k≪a (M>=1/n'). Genuine normalized matching weak law has unaries sigma,tau<=D m where D<=2N/(lambda0 a)<=a^-2 late, since a<=2^T N^(-T lambda0 rho(k+1)) and T k≫1. In fact minimal density factor is at least N/(8a) by good upper m and bank trim mass<=2a. So on these REAL banks epsilon log D_min→infinity for epsilon=T/3, since log1/a>=T lambda0 rho(k+1)log N-O(T) and T²k→infinity. Both priors concentrate on uniformly low cardinal-density atoms n'm<=8: the R202 rebate activation is absent, not merely unmeasured.

True positive matching product density <=D M<=a^-2 M, native unit-flow <=D M^(1-T) because singleton w>=m^T (same bound as R152 on the literal matching). Both below every fixed power of a as T→0. All proper unary caps, actual cofibers, one genuine weak pair law and original fixed-reference exact joint power hold. An externally frozen actual guard is used, not a fully diffuse paid history; theorem addresses the empty-history/pinned-cofiber gate. A different conditional three-bank RS fixture can enforce diffuse root/proper faces but does not have this exact optimizer; do not combine separate examples.

## 5. Entire numerical R159.1 deletion inequality STILL holds

Use R64 parameter hierarchy eps=T/3, chi=2eps, zeta=T^.75, xi=T^.5, s=T^.25, S=s+zeta, E=eps+zeta, zeta'=zeta-chi, so E-T=zeta', T<S. These are formal numerical parameters for the real benchmark, not an original stationary R64 owner. For ANY actual deletion F from the winning V' and true feasible trial retained ratios Lambda=(u'v')/(uv), auxiliary support maximality on the ORIGINAL pi baseline gives
  sum_(V'\F) m_x Lambda_x^(1/T) <= 1-vartheta pi(F)/Z'.
Jensen or weighted AM-GM with exponent T/S gives
  S[sum_(V'\F) m_x Lambda_x^(1/S)-(1-m(F))]
     <= T[m(F)-vartheta pi(F)/Z'].
But
  E m(F)-zeta' |F|/n' - T[m(F)-vartheta pi(F)/Z']
   = zeta'[m(F)-|F|/n'] + T vartheta pi(F)/Z' >=0.
Indeed pointwise both m_x and vartheta pi_x/Z' >=(1-O(T))/n', so expression >=[T(1-O(T))-O(T)zeta'] |F|/n'>=0 late. The genuine numerical R159 star term xi/q E[(N_F-1)_+] is nonnegative for ANY chosen actual regularized reference/orientation. Thus the real benchmark satisfies the WHOLE numerical R159.1 inequality with its cardinal refund, every actual deletion, both price trials, as well as (159.2) first upper bound if obtained independently from correct original star stationarity; we do NOT assume that latter stationarity for this fixture. In fact the stronger inequality above needs no star term at all. Therefore CP03 common-deletion headroom, exact fixed-m power, near-uniform old cardinal floor, actual low-cardinal ancient bank and hereditary rank constraints together cannot imply a universal age-power gate without settling EH. This is a conditional logical separation under failure of EH, not a known actual hard family.

## 6. Locate explicit violated full proper comparison and final logical boundary

Each outer Q0 vertex has both prices >=lambda0^d0 N^(-(1-lambda0)d0), hence alpha(Q0)omega(Q0)<=lambda0^(-2d0) N^(2(1-lambda0)d0). Every actual outer fibre has surviving inner mu_F mass>.9 from TV≪m_i. Each inner atom<=N^(-lambda0 k), so >N surviving choices per outer fibre. Greedily choose one distinct index in every outer fibre. Between modified i,j distinct indices avoid all inserted matching edges; all other true quotient signs unchanged. Thus literal induced Q0 is a proper actual subgraph of the final V'. Uniform trial prior=reference and constant feasible prices on that physical stock give genuine R64 score
  F(Q0)>=[eps-2(1-lambda0)d0] log N + 2d0 log lambda0
                       -xi log(1+a0)+chi log(1+log N)>0
late, by the explicit N bound and positive coefficient. This flatly violates the full original condition all real proper supports have nonpositive score. The numerical reduced comparisons do not control this genuine proper competitor. Full reference stationarity and original score selection are likewise not asserted.

Independent audit62 checked non-false twins under support fee, eligible pair, matching perturbation moment, TV and both actual cardinal bounds, age scaling, R159 weighted AM-GM signs and literal proper competitor. Coordinator rederived each. This relative impossibility theorem pertains to arbitrary fixed H' (or fixed prime supergraph of it) conditional on EH failure; it is not a counterexample under stronger minimal-bad/stabilized certified-proper-subtype hypotheses. To close genuine NRW one must use true original variable-reference/least-positive support comparisons or that stronger finite structural exclusion to forbid the remaining cold cut. Not enough to repeat numerical R159 variation or age-cap lemmas. PARTIAL.
