# R300 CP01 — Joint two-record sign exclusion forces age-free injective rank-price transfer

**PROVED conditional original-carrier transfer; NRW OPEN.** Parent 1b1464e19e4fc822b652c39cb845ccffcd753933. Attack R299's paired motif obstruction by comparing BOTH projected internal signs on independent weak records. A missing joint sign (rather than a missing individual marginal) gives a new actual feasible price transfer on the original role banks, via random DISJOINT target assignment. No atom-age ratio required. Does not deduce exact joint-pattern absence or small assignment-defect from AP-cold one-cut.

## 1. Physical pair setup and exact selection

Let W be any actual finite weak pair probability on disjoint X,Y, marginals alpha,beta (positive support only). Fix signs a,b; suppose no two records (x,y),(x',y') in positive support with x!=x', y!=y' have BOTH G(xx')=a and G(yy')=b. Let w be any feasible price on actual Y for packets compatible in sign OPPOSITE b (clique if opposite red, stable if opposite blue). Let source-compatible sign be a. Assume measured directional marginal dominance
    beta_y <= Lambda alpha_x
for every W-positive pair, Lambda>=1. These are probabilities, not original atom comparisons. Later orientation/trimming handles unequal marginal probabilities.

Assign each actual y independently to one actual source x with probability W(x,y)/beta_y. Fibers B_x are actually disjoint. Let Z_x=sum_{y assigned x} beta_y. For each x choose at most one assigned representative y_x via subprobabilities
    Pr(y_x=y | assignment)= beta_y / max(Z_x, L alpha_x)
for y in B_x, otherwise zero, L=2(1+Lambda). The unspecified outcome is empty; total <=1. Make these choices independently across x conditional on assignment. Actual y_x always legal W partner, and no y reused across sources.

For any actual W pair, conditional on y assigned to x, E Z_x<=alpha_x+beta_y<=(1+Lambda)alpha_x. Markov gives probability >=1/2 of Z_x<=L alpha_x. Therefore
  W(x,y)/(2L alpha_x) <= Pr(y_x=y) <= W(x,y)/(L alpha_x).    (300.1)
For distinct x,x',y,y', independence of their raw assignments and conditional representative draws gives
  Pr(y_x=y,y_x'=y') <= W(x,y)W(x',y')/(L² alpha_x alpha_x'). (300.2)
The upper bound follows by using conditional cap beta_y/(L alpha_x), etc. Doesn't require unconditional independence of representative outcomes.

Define r_x=E w(y_x), empty zero. Then
  **r_x >= E_W[w(y)|x]/[4(1+Lambda)],   and r is feasible in source rank a.** (300.3)
Indeed for any literal a-compatible source packet I, the nonempty assigned reps are distinct and every pair has opposite b by exact joint exclusion on W support. They are an actual compatible packet of target rank w, so sum_{x in I} w(y_x)<=1 in EVERY outcome. Average. Jensen plus true source feasibility yields old price transfer comparison with no inverse atom denominators.

## 2. Approximate joint exclusion: explicit paid defect budget

Without exact exclusion define
  E_bad = sum over distinct source/target pairs with G(xx')=a, G(yy')=b
           W(x,y) W(x',y') min(w_y,w_y')/(L² alpha_x alpha_x')
with unordered pair of records counted once. This is measured in actual assignment-normalized coordinates, not ordinary product W. For each source compatible packet, delete cheaper target endpoint of every actual bad pair; expected total deletion <=E_bad by (300.2), true remaining target packet rank<=1. Thus r/(1+E_bad) truly feasible in source rank a, where r retains lower (300.3). Can also use exact smaller per-packet defect maxima. This is an exact sufficient repair formula. Ordinary AP-cold foreign pairs do NOT necessarily make E_bad small because denominators alpha_x can be superancient. This explicit gap matters: in particular an arbitrary independent weak-pair product cold condition is not silently replaced by the required budget.

## 3. Use local power-ball from Astra persistent NRW

Let c_X be true LOCAL optimizing price for rank a at alpha, with tested power inequality ||f/c_X||_{L^R(alpha)}<=1 for every actual feasible source rank f (Astra63 NRW (8), e.g. R<=1/t0). This is only an extra measured local comparison, not old rank transfer. Let c_Y be any feasible price in opposite-b rank on actual Y. Apply (300.3):
    || E_W[c_Y(y)|x]/c_X(x) ||_{L^R(alpha)}
        <=4(1+Lambda)(1+E_bad).
This need not be symmetric: orientation depends which marginal dominates. The inequality compares genuine local optima, not degree or invented row ranks.

A robust ratio form even when no global dominance: suppose an actual record event U of W-mass g>0 has beta_y<=Lambda alpha_x AND c_Y(y)>=Z c_X(x) pointwise. Restrict W to U (unnormalized), remove source labels whose U marginal <(g/2)alpha_x; cost <=g/2. Then retained marginals a',b' obey b'_y<=beta_y<= Lambda alpha_x<=2Lambda a'_x/g. Normalize both by same retained mass, ratio unchanged. All surviving records still meet price ratio. If exact joint exclusion on support, (300.3) yields feasible rank r on surviving X, extended by zeros to original bank, with r_x/c_X(x)>=Z/[4(1+2Lambda/g)] for every surviving source. Its original alpha mass>=g/2. Thus
   **Z <=4(1+2Lambda/g) (2/g)^(1/R).**       (300.4)
Apply analogous orientation after swapping X,Y and a,b. At least one of marginal-dominance orientations (Lambda=1 before trimming) covers >=1/2 record mass. Therefore a missing joint combination cannot coexist with a very large measured transferred price ratio on a substantial favorable-direction record event. Same inequality with factor 1+E_bad for actual restricted normalized budget in section 2 if not zero. Old R35 single-rank comparison can instead bound mean log ratio by original B_T(alpha)+ln[4(1+Lambda)(1+E_bad)] (using actual old source price, proper-support eta, and Jensen); no local power-ball assumption needed for this weaker form.

## 4. Gap, integration, and scope

This addresses actual JOINT internal signs of two physical weak matching records, not independent pair marginals. It can force a joint combination in a price-unbalanced regime from EXACT absence plus original feasible-price test. In arbitrary H-free graph, absence of an H-type matching extension can imply only that the bad combination requires a foreign desired edge; AP-coldness of foreign X,Y is usually at product W scale, not the assignment-normalized E_bad above. Need force such exact exclusion or pay E_bad from original rank/structure. Even exact absence may coexist with balanced transferred local prices and synchronized coordinate graphs. No claim to solve NRW for arbitrary H or infer H from a two-record bit. The lemma is a new rank-price pressure test for the correlation that R299 certified matching motifs leave unresolved. No Lean compilation or extra model-team run.