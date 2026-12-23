# Round 101 — Actual matched receipts from targeted nominal price sensitivity

**PARTIAL / Narrow-role width OPEN.** R53's stricter nominal-constraint optimum supplies a new actual required-sign matching law without an assumed weak master on the cut. Native transfer uses either the true exterior-conditioned incidence correlation OR the lesser of the two conditional exposure ratios. One low-exposure endpoint is sufficient; no two independent exterior masters. A cold cut with measurable nominal price drop must hide the resulting real matches behind both high common-exterior exposure and high endpoint correlation. Positivity of the price drop and the information bounds are not forced in full generality.

HEADs: Dot1 1606f37506c069fe95e3eaa0e67ba9a4014507e4 (NEW R72), Dot2 f7d2f414760126633d75221da0a9da9e5d06ae21 (NEW R53), Dot3 4f10302c293f593fc958e437b38939a1db324ae9, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read complete R72 original exterior exchange, whole-owner desert, and R53 targeted price-sensitivity proofs. R72.1 gives an important exact limitation of our R100, recorded below. We do not work on Strict Overlap or cyclic compatibility here.

## 1. Input: one nominal constraint edit, all physical prices retained

Let V be a finite actual graph, original probability m positive on V, old feasible consumed-sign weights w>0 (each actual homogeneous opposite-e set has old w-weight <=1). In the intended full optimizer w is the original log optimum at m. Required sign e is 1 (edge, consumed stable u) or 0 (nonedge, consumed clique v); equality never a legal cross arc. Fix the GIVEN disjoint nonempty actual X,Y and actual positive priors sigma,tau, on those banks. Suppose the actual old marginal stocks satisfy m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1. In particular D_X=D_Y=1 for the original conditional priors. For arbitrary priors with no such domination one must pay its actual value, possibly huge; no silent ordinarization.

Consider the R53 enlarged finite family of nominal homogeneous sets: all pair conflicts are forbidden except e cross X,Y. A nominal set is a real label set; only the declared cross e pairs may be present. Let a>0 maximize E_m log a over the stricter polytope requiring a(K)<=1 for all these sets; let
    Delta=E_m log(w/a).
When w is original optimal, Delta>=0. Every nominal singleton is a constraint, the polytope admits an all-positive trial, and m positive implies a positive optimum. Finite KKT on log objective gives an actual probability law of nominal saturated sets with weighted incidences a_z Pr(z in K)=m_z; primal constraints and multiplier sum (dot multipliers with a) give normalization. This is a law on actual label sets but NOT yet physical homogeneous packets. No nominal edited graph asserted H-free or used for a proper-support score.

As R53.3, condition on the true exterior C=K intersect (V minus (X union Y)), of actual probability lambda_C. Draw X and Y parts INDEPENDENTLY according to their two measured conditional laws at that SAME C. Each recombination remains nominal: actual within-side and exterior bits hold, only cross X,Y signs were allowed nominally. Its expected a-weight remains 1, all permitted sets a-weight<=1, hence it remains saturated, with same true label incidences. Independence is constructed here, not inferred from arbitrary marginal data.

## 2. A real matched receipt from the original price drop

Choose arbitrary R_X,R_Y>=1 and clip labels in each bank independently (after actual recombination) by min(1,R_i a_z/w_z); leave exterior exactly C. Put
    C_R=sum_{z in X}m_z log_+(w_z/(R_X a_z))
        +sum_{z in Y}m_z log_+(w_z/(R_Y a_z)).
For every nominal set K, the parts K intersect X and K minus X are true old homogeneous opposite-e sets, so w(K)<=2. Thus E_m(w/a)<=2. For the clipped nominal packet K', its true old expected weight is E_m min(w/a,R_i) in these banks and E_m(w/a) elsewhere. Jensen gives
    E w(K') >= exp(Delta-C_R).
In particular with both R_i=R>=1, C_R<=2/(exp(1)R) (use log_+(r/R)<=r/(exp(1)R)). This is localized clipping only, not the global price activation loss in R53.1.

For every realized K', consider the ACTUAL e-conflict bipartite graph between its two sides, with vertex capacities w at both ends. Weighted matching max equals real weighted vertex cover min by finite bipartite maxflow/mincut with infinite legal arc capacity. Deleting any such cover leaves a true homogeneous set of old w-weight<=1, because all other pairs of K' were truly homogeneous from the start. Therefore a maximum weighted matching has mass >=[w(K')-1]_+. Select one deterministically for each realized set and average with the actual exterior tag C retained. We obtain a nonnegative law Q(C,x,y) on literal required e pairs of the ORIGINAL specified banks, such that
    g=|Q| >= [exp(Delta-C_R)-1]_+.                       (101.1)
Neither this weighted matching nor nominal K' is assumed to be a legal induced object before the repair. Q is a true physical pair law. As each true side is homogeneous of old weight<=1, Q_C<=lambda_C, and g<=1.

Let b_C^X(x)=w_x Pr(x in K'|C), b_C^Y(y) similarly be real conditional clipped old incidences. Their sums at every positive context are <=1 on each side, and their lambda-weighted averages are <=R_i m on the corresponding actual labels. Define B_X=R_X D_X, B_Y=R_Y D_Y, and r_C(x)=b_C^X(x)/(B_X sigma_x), s_C(y)=b_C^Y(y)/(B_Y tau_y). They need not be bounded pointwise. Then
    Q_X<=B_X sigma, Q_Y<=B_Y tau,
    Q(C,x,y)<=lambda_C b_C^X(x)b_C^Y(y)/max(w_x,w_y).    (101.2)
The pair inequality follows from independent conditional within-bank packet draws and clipping, and actual matching arc capacity <=min(w_x,w_y) on presence of both labels. Normalization is the SAME exterior tag, and all marginal inequalities refer to the averaged old law. We do not assume the two side weights independent after selection of the matching.

## 2a. Bypass price-drop positivity by a true old exterior-conditioned dispersion test

There is a second way to supply the SAME inputs (101.1)-(101.2), using only one original saturated opposite-e packet law (at old optimal w), without a nominal optimum or clipping. Draw actual exterior C from this old law, then two real old saturated packets I,J independently conditional on this C. Set A_I=w(I intersect X), A_J=w(J intersect X). Both original ranks are 1, same exterior weight, so Y income equals 1-w(C)-A. Take the X part of the one with larger A and the Y part of the other (ties choose deterministically), plus exterior C. This is a true physical label set with only possible conflicts on the intended cross e arcs, old weight exactly 1+|A_I-A_J|. Repair by the actual weighted bipartite matching as above. Define
    d_ext=E |A_I-A_J|.
Divide the averaged matching law by TWO. Then its mass g>=d_ext/2, unaries <=m|X,m|Y, Q_C<=lambda_C. For actual x,y conditionally their selected simultaneous presence is at most
    Pr(x in I_X,y in J_Y|C)+Pr(x in J_X,y in I_Y|C)
    =2 Pr(x in I_X|C) Pr(y in I_Y|C).
The factor two is cancelled by scaling. Thus (101.2) holds with b_C^X,b_C^Y the ACTUAL old conditional weighted incidences and B_X=D_X,B_Y=D_Y, not an arbitrary new prior. All conclusions of section 3 and 4 apply with this g. This is distinct from Dot1 R72.4's unconditional independent draw of two packets and subsequently checking their exterior codes: no square of context probability, but the necessary conditional exposure/correlation is paid exactly. It avoids any loss proportional to number of exterior states. Coldness constrains dispersion for every original saturated decomposition, unless the measured matched-law information debts are large.

It also provides an explicit R53 nominal price-drop lower bound. Before matching, the selected nominal sets in this construction have expected old weight 1+d_ext and old weighted incidence <=2m. Let r=a/w, where a is the nominal optimum. Actual original KKT gives E_m r<=1 (since a remains old feasible). Testing the nominal a-budget on the selected sets yields E_m t_z(1-r_z)>=d_ext where 0<=t_z<=2. Hence E_m (1-r)_+>=d_ext/2, and
    Delta>=E_m[r-1-log r]>=1/2 E_m (1-r)_+^2>=d_ext^2/8.
Here r-1-log r>=(1-r)^2/2 on 0<r<=1; use Cauchy. The direct matched-dispersion construction is stronger when it is available because it does not square d_ext or clip based on Delta. In particular if Delta=0, EVERY genuine old saturated law must have old X income constant conditional on its full true exterior, as must Y (not necessarily constant across exterior states). No inference of unconditional constancy or low exterior complexity. A completely uninformative code is not forced.

For scale audit on the nominal route: if c=mu(X union Y) and x=mu(X)/c, the convex mixture of the old vector with X weights zero and the old vector with Y weights zero is nominal-feasible: outside stays w, bank multipliers x and 1-x. Thus optimality gives Delta<=c h(x), where h is binary entropy. This uses actual original scope mass and is valid by taking x in (0,1). A universal positive constant drop on an arbitrarily narrow bank is impossible; the grade-appropriate root of the necessary native scale must include actual c. One cannot charge Delta as a global constant.

## 3. Two exact native transfers; one-sided high exposure is not fatal

Write n for the original unit-native optimum on the specified cut (unaries sigma,tau, pair cap sigma_x tau_y/max(w_x,w_y) on actual e pairs). On all real pairs (legal or not) let
    G(x,y)=sum_C lambda_C r_C(x)s_C(y).
This is an actual nonnegative product-incidence density: averages E_C r_C(x), E_C s_C(y)<=1, and
    E_{sigma tau}G<=1/(B_X B_Y)
by true conditional old homogeneous side weight sums <=1. Not obtained by assuming unconditional independent placements. On Q-support G>0, both tagged exposure ratios positive. For g>0 let P=Q/g, a true probability on exterior and actual matched pair. Define z(C,x,y)=min(r_C(x),s_C(y)).

**Theorem 101.1.** With old fixed weights, on exactly X,Y,
    n >= (g/(B_X B_Y)) E_P min(1,1/G(X,Y)),             (101.3)
    n >= (g/(2B_X B_Y)) E_P [1/(1+z(C,X,Y))].           (101.4)
Both statements construct actual sublaws, not virtual returns. In particular,
    n >= g/(B_X B_Y) exp(-E_P log_+ G),
    n >= g/(4B_X B_Y) exp(-E_P log_+ z).                 (101.5)
The two bounds are alternatives; never add their masses on the same pair resources.

Proof. Sum (101.2) over C. Thin Q(x,y) by min(1,1/G) and divide by B_X B_Y. Unaries <=sigma,tau because B_i>=1, and the actual native pair cap holds. This is (101.3). For (101.4) instead thin the tagged law by 1/(1+z). Each pair bound divided by that factor's denominator becomes
    Q(C,x,y)/(1+z) <= lambda_C B_X B_Y sigma_x tau_y
                       max(r_C(x),s_C(y))/max(w_x,w_y).
Averaging max<=sum and using true mean density <=1 on each endpoint gives total cap <=2 B_X B_Y times original native. Divide whole law by that factor; unaries still hold. This does not require simultaneous small conditional exposure on BOTH sides: even when one side's conditional distribution is extremely concentrated, the other side can pay. Jensen for exp applied to log_+ and 1/(1+z)>=exp(-log_+z)/2 proves (101.5). QED.

With Delta>0, R_i=R=max(1,4/(exp(1)Delta)), we have g>=exp(Delta/2)-1>=Delta/2 by (101.1). Therefore a measurable price drop plus either low matched-weighted correlation or low lesser exposure pays the exact old native cut. This avoids R53.1's need to dominate a deterministic activation bill on all old labels. All losses are explicit R_i, D_i, g and actual excesses. The fixed old full-score optimum was used here only for w feasibility and positivity of Delta; no claim that Δ bounds or conditional coherence follow from it. The theorem remains valid for any feasible old w if the computed Delta>0.

## 4. Inverse: a cold measured price drop forces three true information debts

Fix L>=1. From (101.3),(101.4), respectively,
    P(G<=L) <= B_X B_Y L n/g = eps_pair,
    P(r_C(X)<=L OR s_C(Y)<=L) <=2 B_X B_Y(1+L)n/g=eps_ext.
Under the independent original label priors sigma tau, Markov gives Pr(G>L)<=1/(B_X B_Y L). Under lambda_C sigma or lambda_C tau, respectively, Pr(r>L)<=1/(B_X L), Pr(s>L)<=1/(B_Y L), from true conditional side mass<=1. Thus the binary KL event bound, now under the ACTUAL normalized matched P, gives
    D(P_XY||sigma tau) >= (1-eps_pair)_+ log(B_X B_Y L)-log 2,
    D(P_CX||lambda sigma) >= (1-eps_ext)_+ log(B_X L)-log 2,
    D(P_CY||lambda tau) >= (1-eps_ext)_+ log(B_Y L)-log 2.
Marginal divergences D(P_X||sigma)<=log(B_X/g), D(P_Y||tau)<=log(B_Y/g), D(P_C||lambda)<=log(1/g) by real upper marginals. Subtract them using the exact entropy decomposition. With eps=min(1,eps_pair) the first yields
    I_P(X;Y) >= (1-eps) log L-eps log(B_X B_Y)+2log g-log 2. (101.6)
With eps=min(1,eps_ext) the other two yield
    I_P(C;X) >= (1-eps) log L-eps log B_X+2log g-log 2,
    I_P(C;Y) >= (1-eps) log L-eps log B_Y+2log g-log 2.   (101.7)
These are simultaneous obligations on ONE genuine matched required-sign law generated by the nominal optimum. No claim that the nominal pre-matching product-incidence measure has the same mutual information; it can place tiny ordinary product mass on matched arcs whose old prices are very small. Also no inference from the two individual conditioning informations to joint correlation: (101.6) is a separate actual test. All physical labels fixed. On any polynomially cold target cut with Delta and D_i of controlled inverse-polynomial sizes, every fixed-power L yields the measured bounds. On atom grades the analogous actual atom-power scale works only with corresponding controlled n,g,B_i. Information of the real exterior is the obstruction, not the count of arbitrary nominal packet choices.

## 5. Countermodels and R100 scope limitation

The R53 audit fixture X,Y,Z cliques of size N, cross X-Y matching, z_i nonadjacent precisely to x_i,y_i, has uniform m, true old u=1/2, nominal optimum a=1/3 via triples K={x_i,y_i,z_i} and uniform law. Delta=log(3/2), n=2/N on the conditional banks. Each conditional incidence is one selected label of old weight 1/2. For any common R>=4, no actual clipping; the matching law has mass g=1/2 uniformly on matching pairs and exterior tags z_i. With B_X=B_Y=R, r=s=N/(2R) on matched labels, G=N/(4R^2) on matched arcs, and I_P(C;X)=I_P(C;Y)=I_P(X;Y)=log N. If N>=4R^2, (101.3) yields exactly 2/N. This is a verified physical explanation of R53's obstruction, not a counterexample to the theorem: exterior-conditioned exact pairing consumes the price-drop gain entirely. It does NOT meet the full positive hard optimizer.

A second fixed 3K1-free fixture: X,Y are equal N-cliques with true positive matching as their only cross edges. Uniform prior old stable weights 1/2 are log-optimal by actual saturation on off-diagonal pairs (N>=2). Nominal edit admits all X-Y pairs, still maximum stable size 2, same exact uniform price remains optimal. Thus Delta=0 despite exact weak positive matching and n=2/N. This is not a full positive optimizer and refutes only the inference from a genuine weak pair law and original fixed-prior optimum to a positive targeted price drop.

Audit of preceding R100 using new Dot1 R72.1: on the exact R100 scope S and x=q(X), write d_X,d_Y as negative static scores of the normalized S-trial pair on bank priors. Then Delta_S=x d_X+(1-x)d_Y-s h(x)+xi log b. The source rebate gives d_X>=Gamma; actual proper comparison on Y gives d_Y>=xi log(1/y_Y); b>=max(x,(1-x)y_Y). Minimizing (1-x)log(1/y_Y)+log b over 0<y_Y<=1 gives >=-h(x) (split at y_Y=x/(1-x), endpoints if x>=1/2). Hence Delta_S>=x Gamma-t h(x). R100 positive slack requires log(1/x)+1>Gamma/(2t). This is a real full-optimizer limitation; for balanced source fraction and Gamma/t->infinity R100 does not close the cut. R101 avoids that specific enlarged-atom radius budget by changing only a global price constraint, but replaces it with exact measured price-drop and exterior-information requirements. We do not misreport R100 as an unrestricted direct gate.

## 6. Handoff and first unresolved implication

Given the SAME physical banks, first test original saturated conditional income dispersion from section 2a; alternatively compute or lower-bound the R53 nominal price drop Delta, then use the actual nominal saturation law, conditional exterior recombination, clipped original-weight matching and (101.3)/(101.4). If either exposure statistic is affordable, the output is a genuine required-sign native law with original unaries and pair caps. Full-history projection restoration still uses the actual R62/R81 conditions, not just existence of a pair on a different carrier. If no such width, one must show from fixed H and the full exact owner that Delta cannot be too small OR that the shared exterior-correlation barrier in (101.6)-(101.7) pays a strict original score gain (or another actual required-sign law). Neither has been proved. Scope deficits, original root activity, high conditional label information and ultra-low individual prices remain possible in the quantitative hypotheses. Narrow-role width OPEN; neither Strict Overlap nor Cyclic Consistency addressed.

Finite checks: see experiments/check-dot3-round101-nominal-matched-transfer.js. Random real graph, actual maximum nominal sets, exterior conditioning, exact independent recombination and clipping, old feasible weighted maxflow on actual cross conflicts; tested conditional arc inequalities and the two native lower bounds against independently calculated whole-cut native maxflow. These are finite inequality checks, not a hard optimizer research proof or Lean certification.
