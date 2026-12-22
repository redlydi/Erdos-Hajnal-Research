# Round 45 — Sharp original packet clipping, soft fractional-atlas tax and true representative test

**PARTIAL.** This strengthens the exact original native atlas comparison R55 (not its structural input). A cold prescribed pair is NOT proved to have positive budget slack. All price comparisons remain on the actual original owner.

Use old R35/R42 notation: probability mu=m, old prices u,v, eta>0, y=1/p in sparse positive orientation, s,xi>0, t=s+xi, active pi with pi_i=p m_i theta_i. Hard M=max m, f=uv>=K m^s, K=e^{-xi}p^{-xi}. Use Dot-3 [R55](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b2a3619dd5cccaf2b439820000562732da25297f/proofs/dot3-round55-fractional-native-atlas-tax.md) §§1–3. Labels i have actual priors sigma_i on supports T_i, positive mixing weights lambda_i summing to one, physical barycenter rho. Original optimized gains g_i^+,g_i^- over old u,v are nonnegative, their sum g_i. Let
    B = s[D(rho||mu)+I(i;Z)] + xi sum lambda_i log(p y_i)
            +xi(1-p E_rho theta) - eta sum_{T_i proper}lambda_i,
where y_i is the true regularized radius for its own actual prior. Thus sum lambda_i g_i<=B exactly, by old all-prior comparisons and KL chain. M^e_ij is the true native conflict maxflow including equality on copies of the old labels, as in R55.3. On disjoint stocks there is no equality; for atom-power caps equality bill is superpolynomial in p as proved in R55.3. No new graph owner.

## 1. Exponentially accurate old packet clipping, not cubic income loss

For any positive random variable Z with E Z<=1, b=exp(E log Z)<=1 (finite expectation of the log, as here) and every R>0,
    E min(Z,R) >= b - E Z exp(-R/b).                       (45.1)
If R>=1 this is at least b(1-exp(-R)).
Proof. For t>0 put r=R/b. Pointwise
    log t <= min(t,r)-1 + log_+(t/exp(r-1)).
For t<=r this is log t<=t-1, and for t>r the RHS is max(r-1,log t)>=log t. Since log_+(x)<=x/e, average at t=Z/b; E log t=0 gives (45.1). For b<=1,R>=1, exp(-R/b)<=b exp(-R) because R(1/b-1)>=log(1/b).

For local genuine optimizing price w'_i in one old sign w, take its actual saturated packet law, w'_x P(x in packet)=sigma_i(x), and keep each label with probability min(1,Rw'_x/w_x). Set b_i^e=exp(-g_i^e). By old actual unit witness feasibility E_{sigma_i}(w/w'_i)<=1. The retained old packet weight a_i^e(R)=E min(w/w'_i,R) has old incidence <=R sigma_i, so for R>=1
    -log a_i^e(R) <= g_i^e + ell_R, ell_R=-log(1-exp(-R)).  (45.2)
The price in all later arcs is OLD w; local w' only constructs actual packets.

R55.5's mincut-union proof works even with different positive R_i at each slot: sample real clipped packets independently only for the proof, delete endpoint copies billed in actual pair mincuts, and delete cheaper old weight at surviving conflicts/equalities. The respective cost coefficients are R_i, R_j on endpoint charges, R_i R_j on residual arc charges. The resulting genuinely homogeneous, distinct union has old total weight<=1. Thus on any group of slots
    sum_i b_i -1 - sum_i exp(-R_i/b_i)
       <= sum_{i<j} max(R_i,R_j,R_i R_j) M^e_ij.            (45.3)
For a single actual pair put d=b_X+b_Y-1>0, R_i=b_i log(4/d). This loses at most d/2 on LHS, giving actual native mass
    M_XY^e >= d/[2 max(b_X,b_Y)log(4/d) max(1,min(b_X,b_Y)log(4/d))].
Unlike the old cubic clipping loss, this also exploits one very small income if the other is close enough to one, with only one logarithm when min(b) log(4/d)<=1. Still d>0 must be established.

## 2. Arbitrary weighted groups, independent two-sign slot budgets

In R55 fractional groups let a group J have actual nominated slots i_1,...,i_k with positive slot proportions r_a summing to one, group mass q_J, and one sign e_J. Assume for EACH sign separately the weighted slot marginal
    sum_{J:e_J=e} q_J sum_{a:i_a=i} r_a <= lambda_i .
Repeated labels and overlapping physical priors allowed; equality remains billed. Thus Q=sum q_J<=2, not necessarily <=1. Write L=sum q_J H(r_J), C=sum q_J sum_{a<b} M^{e_J}_{i_a i_b}. Log-sum with weights r_a on the old union lemma gives
    L-B <= Q ell_R + sum_J q_J log(1+R² sum_{a<b} M^{e_J}_{i_a i_b})
          <= Q ell_R + R² C.                              (45.4)
Indeed H(r) - sum r g_i^e <= ell_R+log(1+R² C_J). Summation spends each measured g_i^e at most lambda_i separately, and the original budget is for both together. This does not add overlapping trial prices. For d=L-B>0 choose R=max(1,log(1+2Q/d)), for which ell_R<=d/(2Q). Then
    C >= d/(2 max(1,log(1+2Q/d))²).                        (45.5)
On SAME-history disjoint pairs, Q=1,L=log2 and d=log2-B, native flow averaged over the actual history >=d/(2 log(1+2/d)^2) when positive. This pays a polynomial margin at essentially its own order (only squared log loss), rather than R55's cubic. If averaged capacity is attained conditional on histories, selecting its actual maxflows and weighting by history law gives one true sublaw with conditional correct sign, unaries and original native pair cap. No assertion d>0. On old disjoint partition X,Y plus exterior with proportional slot weights the entropy balance was already R54.2; the new part is clipping, fractional overlapping/weighted groups and separate sign ledgers.

## 3. Nominal graph test with tight-witness weighting AND optional label masks

Let L0 be ANY simple graph on the atlas indices (not asserted physically induced). For each sign e let c_i^e>0 maximize sum lambda_i log c_i on its actual numerical unit homogeneous-set price polytope for L0. Its true finite tight-set law gamma^e on homogeneous label sets W has sum_{i in W} c_i^e=1 and c_i^e P(i in W)=lambda_i. This follows by the same finite log-KKT as R55 (on the finite abstract coefficient graph only). Write E_L=-sum_i lambda_i log(c_i^+ c_i^-). Fix R>=1.

For every sign and after observing nominal W, choose ANY auxiliary random subset J_e of its labels, with q_{i|W}=Pr(i in J_e | W)>0 for i in W. This distribution must not use the subsequently sampled actual physical old packets. Define
    Hmask_e(W)=-sum_{i in W} c_i^e log q_{i|W},
    C_e(W)=E_J sum_{i<j in W cap J_e} M^e_ij.
Then
    E_L-B <= 2 ell_R + sum_e E_{W~gamma^e}
                  [ Hmask_e(W)+log(1+R² C_e(W)) ].         (45.6)
Indeed for each actual label subset W cap J use R55 physical union inequality with old clipped packets. Average the mask to get sum_{i in W} q_{i|W} a_i^e <=1+R² C_e(W). Since sum c_i^e=1 on W, weighted log-sum gives sum_{i in W} c_i^e log(q_{i|W} a_i^e/c_i^e)<=log(1+R² C_e(W)). Insert (45.2), then average W using its exact KKT incidence. Sum both signs and use the original combined gain budget. In particular with NO masks, linearized pair cost is weighted by true nominal tight-set inclusion Pr_gamma(i,j in W), NOT a sum over all nominal pairs. A nominal motif or coefficient graph is not a physical copy of H. R54.8 already tests nominal graphs for disjoint all-cold banks; the stronger here is arbitrary overlapping priors, optimal label-weighted witness cost, optional masks, and exponential clips.

An entropy special case: choose a common random mask J_e independent of W and supported on independent label sets in the graph D_e whose edges are pairs homogeneous in L0's sign e with measured M_ij^e>delta. Set entropy cost h(D_e,lambda)=inf_{q in STAB(D_e),q_i>0} -sum lambda_i log q_i, where STAB denotes convex hull of incidence of genuine independent label subsets of D_e. Then
    E_L-B <= 2 ell_R + h(D_+,lambda)+h(D_-,lambda)
                           +2log(1+R²N²delta),             (45.7)
N=#indices, since all pairs surviving W cap J cost <=delta. This is a graph entropy of the actual warm-mismatch LABEL GRAPH, not price installed on a fake edited physical graph. Can replace by soft penalties in (45.6) instead of imposing a hard threshold. For example, if all warm mismatch edges meet a label set S of low lambda mass b, choose with probability 1-b the entire complement and with probability b a uniform singleton in S; then h(D_e,lambda)<=h_bin(b)+b log|S|. Empty S cost zero. For independent masks with common inclusions q_i, (45.6) uses actual pair survival Pr(i,j retained), not product unless that mask was independently drawn.

For a cograph nominal template, E_L=H(lambda) exactly: starting with leaves, join or disjoint union adds the rank constraint in one consumed sign while the other can be optimized separately; normalized child prices in additive sign multiply by child weight, other sign unchanged. The product at each leaf equals its lambda_i. Conversely for any feasible pair in a cograph sum_i c_i^+ c_i^-<=1 by induction using child additive budgets in one sign and max budgets in other; log-sum gives E_L>=H(lambda). This is only a numerical coefficient identity. Mixed-sign label hierarchies may thus generate entropy tax log k with fewer nuisance pair costs than a single homogeneous group. Constructing such a cold template on every actual pinned history is OPEN.

## 4. Evaluate the template on a REAL proper representative graph, including overlapping priors

Assume rho=mu, N<=p^A, each actual sigma_i<=p^D m^(1-bs), fixed constants; let Lmax=max lambda_i<=p^{-1-c} for fixed c>0. Independent draws x_i~sigma_i are physically distinct with probability 1-o(1), since maximum atom cap times N² is superpoly small. Conditioned on any actual x_i, the remaining positive row in sampled representative graph (with vertex priors lambda) is a sum of independent weights <=Lmax with mean<=mu(N(x_i))<=1/p and variance<=Lmax/p. Bernstein gives upper tail exp[-epsilon²/(2p Lmax(1+epsilon/3))] at row threshold (1+epsilon)/p. Choose epsilon=3 sqrt(p Lmax log(4N))=o(1); union bound over N and collision loss yields an actual distinct representative graph L0 with radius y_{L0}(lambda)<=(1+epsilon)/p (maximum atom also <=1/p). We need only this upper bound, not a lower bound or concentration in the dense sign. This is an actual proper support of the same original owner since N polynomial and M superpoly small implies |V|>N. Every feasible template price now IS a genuine trial price on these sampled labels. Exact proper score gives E_L>=s H(lambda)-xi log y_{L0}. Substitute B at rho=mu into (45.6):
    eta qproper + s H(i|Z) + xi sum_i lambda_i log(1/y_i)
       <= xi log(p y_{L0}) + 2 ell_R
          +sum_e E_gamma[Hmask_e(W)+log(1+R² C_e(W))],       (45.8)
where qproper=sum_{T_i proper}lambda_i. H(i|Z)=H(lambda)-I(i;Z) is true posterior label entropy under the common physical prior, not assumed zero. Thus some original native warm interface/label-mask entropy must cover the measured actual local radius deficit (plus overlapping-label entropy and eta). On a true all-cold atlas the delta test (45.7) pays no graph entropy and error optimized by clipping. If these measured RHS bounds are strictly smaller than LHS, original contradiction. Strictness must be checked quantitatively; do not conclude merely from eta>0 with an unknown superpolynomial error, since eta,s,xi could themselves be very small. With exactly zero mismatch, R→infinity is legitimate.

We can bound the warm term on some real representative using raw pair frequencies. For any common masks J_e chosen before sampling, total surviving warm cost inside homogeneous label groups <= X(L0)=sum_e sum_{i<j}Pr(i,j in J_e) M^e_ij *1_{i,j homogeneous in sampled graph in sign e}. Independent sample gives E X=sum_e sum_{i<j}Pr(i,j in J_e) M^e_ij times true product probability of the compatible bit (equality can be added to upper bound). If good-row and collision event has probability >=1/2, there is a good actual representative with X<=2 E X. This supplies a measured original error test without assuming the nominal bit graph known in advance. It still cannot remove an actual high-native mismatch carried by a raw-rare sign at tiny old prices.

## 5. True posterior-tree telescoping with protected comparators (no repeated original budget)

Let a finite, possibly adaptive tree on actual labels carry node priors rho_v. At each internal node v the child priors sigma_{vi} and probabilities lambda_{vi} are genuine disintegrations:
    rho_v = sum_i lambda_{vi} sigma_{vi}
EXACTLY on physical old vertices. Let P_v be the actual probability of reaching node v. Child supports may overlap, and different histories may select entirely different groups. Let g(rho) be the sum of its two optimum log gains over OLD u,v. At each node take arbitrary legal fractional groups as in §2, with a sign for every group, weighted slot entropies L_v, total group mass Q_v<=2, measured OLD native capacity sum C_v (include equality). Put N=sum_internal P_v, S=sum P_v Q_v, L=sum P_v L_v, C=sum P_v C_v.

There is an exact telescoping inequality for every 0<alpha<1 and R>=1:
    L - [B_leaf-g(rho_root)] <= S ell_R 
                 +2N log(1/(1-alpha)) + R² C/alpha.        (45.9)
Here B_leaf is the ORIGINAL R55.2 budget evaluated on the genuine terminal-history prior mixture only (barycenter rho_root). No intermediate original budgets are spent again.

Proof. At parent actual support use its local optimal price b_v^e for each sign, and PROTECT it by old price w^e:
    beta_v^e=(1-alpha)b_v^e+alpha w^e.
This is actually feasible on that parent and its child supports, beta>=alpha w. A child log-optimal packet clipped relative to beta has the proof in §1 (E beta/b_child<=1 by real feasibility). Its local gain measured relative to beta is nonnegative. The true child average of these comparison gains in sign e is EXACTLY average g^e(sigma_i)-g^e(rho_v)+E_rho_v log(b_v^e/beta_v^e) by the stated barycenter; the last term is between zero (parent optimality) and log(1/(1-alpha)). Both signs add. Any actual local native arc cap relative to beta is at most 1/alpha times its same old cap (including equality), so scaling any such feasible local flow by alpha pays the OLD cap with old endpoint priors unchanged. Apply §2 per parent, bounding comparison-measured capacities by the old C_v/alpha. Sum with P_v: the intermediate g values telescope EXACTLY, because each node appears at its actual reach probability as a child once and as parent once unless terminal. Terminal sum P_leaf g(rho_leaf)<=B_leaf by original all-prior comparisons. Thus (45.9), with no need for local prices to satisfy original full optimality. This is merely a feasible protected comparison on the same labels; the produced flow bills are OLD.

For d=L-B_leaf+g(rho_root)>0 choose R=max(1,log(1+3S/d)) and alpha=min(1/2,d/(12N)). Then S ell_R<=d/3, and 2N log(1/(1-alpha))<=d/3, giving
    C >= alpha d/(3R²).
Thus for small slack this is order d²/[N log²(1+S/d)] rather than the old per-depth cubic tax. Any fixed polynomial positive slack and polynomial expected internal nodes force polynomial actual total native capacity across the nominated groups. It is not necessarily on a specific one of them.

For the special same-label binary refinement with one group per parent using its own child proportions and either chosen sign, L=H(terminal tag). If root=mu, the exact terminal budget has I(tag;Z)=H(tag)-H(tag|Z); hence the LHS tax slack includes
    (1-s)H(tag)+s H(tag|Z)-xi log p
                    -xi E_leaf log(y_leaf)+eta qproper.
The conditional entropy term is real even for overlapping randomized posterior trees. If every selected pair is genuinely cold and expected depth is polynomial, a long true posterior tree of repeated cold branches is impossible when this measured slack is visible. This does NOT produce such a tree from a single unlucky fixed cut; reusing the same already-revealed bank tag does not create new actual tax entropy.

A variant without protection: use the actual parent optimum b and remove D={w/b>K0} from each child's physical comparison. Parent E(w/b)<=1 by genuine saturated packet; also E[(w/b)-1-log(w/b)]<=g^e(rho_v), so rho_v(D)<=min(1/K0, g^e(rho_v)/(K0-1-log K0)) for K0>1. On survivors local native arcs <=K0 old arcs. Therefore each parent local M^e_ij<=K0 M^old_ij+sigma_i(D)+sigma_j(D). With pair groups' true slot ledger, total bad-label error per sign <=2 rho_v(D) (for larger groups the multiplicity factor must be explicitly paid). This can be sharper at nodes whose actual original gain is small, including the root old optimum. The protected version (45.9) is uniform for all group sizes and cleaner.

## 6. Asymmetric physical channel tax (independent audit)

At a literal disjoint actual split with conditional priors sigma,tau and weights lambda,1−lambda, let b_X,b_Y be log-optimal local feasible weights in one consumed sign. Suppose ONE actual compatible union packet law has shore b-weighted incidence bounded by the local priors, with relative deficits d_X,d_Y, d_X+d_Y<=1. Let Delta=Phi_union−lambda Phi_X−(1−lambda)Phi_Y+h(lambda) be the R54 escape. Then
    Delta <= H(L|Yhat),
where L has actual binary prior (lambda,1−lambda), conditional crossover probabilities d_X (X→Y), d_Y (Y→X). To prove: baseline mixed feasible price b0=(lambda b_X,(1−lambda)b_Y). Combine the actual union-packet law at probability 1−a−b with full X packet (prob a), full Y (prob b). Log-sum against any true feasible union price bounds its gain over baseline by negative log of the resulting relative incidence. On X the ratio interpolates between a and 1−b with its surviving relative local incidences; on Y between b and 1−a. Chord convexity of −log gives cost <=
    lambda[(1−d_X)log 1/(1−b)+d_X log 1/a]
    +(1−lambda)[(1−d_Y)log 1/(1−a)+d_Y log 1/b].
Choose a=lambda d_X/[lambda d_X+(1−lambda)(1−d_Y)] and b=(1−lambda)d_Y/[(1−lambda)d_Y+lambda(1−d_X)] (boundary by continuity). a+b<=1 exactly for d_X+d_Y<=1, and the optimum is the true conditional binary entropy stated. No approximation in asymmetry.

Measured physical losses: clip actual local packet labels b<w/R separately, drop actual endpoints of old native mincut, and cheaper local-weight endpoint of each remaining true conflict. Gives d_X+d_Y<=2/R+R M by old feasible ratio expectation and actual tariff. More sensitive if lambda<=1/2 is rare child: let M_lambda(L0) be actual required-sign maxflow with physical source caps lambda sigma, sink tau, arc L0 sigma_x tau_y/max(old w_x,w_y). Clip with R_X=L0,R_Y=L0/lambda, pay true endpoint mincut, delete cheaper lambda b_x vs b_y occurrence. Weighted expected cleanup satisfies
    lambda d_X+d_Y<=2lambda/L0+M_lambda(L0).
Indeed expected weighted arc deletion <=sigma tau min(lambda/b_y,1/b_x)<=L0 times the original native tariff on survivors. For L0=16 and measured M_lambda(16)<=lambda/8, d_X<=1/4,d_Y<=lambda/4. The binary mutual information I(L;Yhat) is then >=c h(lambda) for some absolute c>0 uniformly to tiny lambda: for rare lambda use its rare output mass <=(5/4)lambda, true-positive >=3/4 and the binary relative entropy lower bound; bounded-away lambda uses Pinsker. More generally d_X+d_Y<=1−g, d_Y<=C lambda for fixed g>0,C, gives this conclusion with c(g,C). Telescope on true disjoint physical hierarchy using the consumed sign's exact entropy gain h(lambda)−Delta; opposite sign restrict feasible weights. Original entropy-radii chain and actual proper terminal comparisons give sum_node mu(node) I(L;Yhat)<=t H(leaf index)−eta. Thus a full nontrivial hierarchy cannot have every split satisfying measured M_lambda(16)<=lambda/8 in one or the other chosen sign for sufficiently small t. At some actual split BOTH signs exceed that asymmetric cap threshold. Dividing by lambda does NOT give the ordinary fixed-target cap (receiver may grow by 1/lambda). This prices the actual rare-side information, with exact sharp imbalance obstruction recorded in the audit. No arbitrary pinned target conclusion.

## Boundary

These are near-linear, weighted and masked OLD-price atlas taxes, not a direct gate on an arbitrarily narrow prescribed pair. Neither an exact actual representative nor a true packet mask forces low budget B or bounds the surviving off-diagonal native costs from fixed H alone. Need a genuine structure/information constraint on those specific cofibers; no arbitrary H closure.