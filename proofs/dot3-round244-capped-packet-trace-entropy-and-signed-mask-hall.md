# R244 — Capped packet trace entropy and the simultaneous physical mask test

**PARTIAL.** Original R35 LOG only. New: exact rank-Hall mask condition, a finite two-rank entropy certificate with row-native caps on the SAME physical center, and a conditional-history version without a minimum mass assumption. No claim that the mask condition follows from failure of a prescribed profile. General EH, pinned Strict Overlap, Narrow-role Width and physical Cyclic Consistency remain OPEN.

Start Dot3 796ba8ba9c03f2e74eb37829c826f2e2ca188973 (R243). Read Dot1 R119 CP01–03 and final a6a160b348ab8a32c3a08c13ac4bc0afb1cad88a; Dot2 R102 CP01–03 at 9d01e0db80683fc880763c897fcbc6f22a073c8b; Astra R35 at 56fa40b5868f6d734115c2f08eca4e3cd4695d16, Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; new Astra2 direct integral 02ce0183f246ba74b93d9f56b556154a358b43a2. Grok unchanged 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. One sign: exact capacitated Hall criterion on an actual packet

Let w=u for the stable sign (conflict = red adjacency), or w=v for the clique sign (conflict = blue adjacency). The compatible sets all have w-weight at most one. Let K be ANY genuine saturated compatible packet, w(K)=1. Let X be ANY actual nonempty support. For x in X write T_x = K intersect the CLOSED conflict neighborhood of x. For all actual compatible I in X, every subset S of I satisfies w(S) <= w(union_{x in S} T_x): append S to K outside its actual trace union. The closed convention ensures disjointness. In particular w(T_x)>=w_x.

Fix any actual bad mask on pairs x,z with z in T_x, and numbers 0<=delta_z<=1 for z in K. For a compatible S let G(S), B(S) be the unions of its good and bad trace labels. The following condition is EXACTLY equivalent to the transport requirement below:

 w(S) <= w(G(S)) + sum_{z in B(S) minus G(S)} delta_z w_z
 for EVERY actual compatible S in X.                                      (244.1)

Transport requirement: every compatible I in X can send mass w_x at every x in I along its closed trace, with columns <=w_z and with bad incoming mass at z <=delta_z w_z. Proof: source-to-x capacities w_x, infinite trace arcs to the good or bad layer of each z, bad layer capacity delta_z w_z, shared final column capacity w_z. A cut with source subset S costs the complementary source mass plus the displayed RHS; place the reachable layers on the source side, and use the cheaper capacity at each z. Maxflow/mincut gives equivalence including overlapping good/bad traces. If delta=1, (244.1) ALWAYS holds by the append argument. No conditional prior, atom-size assumption, disjoint bank assumption or approximate trace needed. If delta<1, it is an additional physical rank criterion.

## 2. Capped entropy projection with actual row capacities

Fix a probability rho on X (restrict X to its positive support). For each x let P_x be the simplex of probability vectors t_x on T_x with t_x(z)<=min(1,w_z/w_x). It is nonempty since w(T_x)>=w_x. Set c_xz=k times the bad-mask indicator, k>=0. Define a positive, possibly nonnormalized reference on K by
 W_z=w_z[1+delta_z(exp(k)-1)].
For an actual family t=(t_x) let nu_z=sum_x rho_x t_x(z). Minimize
 F(t)=sum_z nu_z log(nu_z/W_z)+sum_x rho_x sum_z t_x(z)c_xz.              (244.2)
The minimum exists by compactness, with 0 log 0=0. Every z reachable from a positive rho row has nu_z>0 at a minimizer: mix a feasible row that puts positive mass there by an arbitrarily small epsilon; the new negative epsilon log(1/epsilon) term dominates all finite derivatives and cost increments. Unreachable z are unused by every row. At a minimizer each row minimizes the linear functional with coefficients log(nu_z/W_z)+c_xz on P_x: the derivative adds the constant 1, which cancels on the simplex. Otherwise varying this single row gives a strict decrease. Put r_z=nu_z/W_z on reachable z, zero elsewhere, and
 b_x=exp(min_{t in P_x} sum_z t(z)(log r_z+c_xz)).
Only reachable labels occur in these row minima; all b_x positive.

Then w'_x=w_x b_x is a genuine feasible weight vector ON X. Indeed for any actual compatible I use its transport from (244.1), divide each row by w_x to obtain t^I_x in P_x, use the row minimum and ordinary weighted AM-GM:
 sum_{x in I} w_x b_x
 <= sum_{x,z} w_x t^I_x(z) r_z exp(c_xz)
 <= sum_z r_z w_z[1+delta_z(exp(k)-1)]=sum_z nu_z=1.
This verifies every true original rank constraint, even with repeated receivers, without replacing the graph. The selected minimizing family (244.2), which need not be the same as the Hall transports used in the verification, has
 E_rho log(w'/w)=min F.                                                 (244.3)
Indeed the row minima are attained by those minimizing rows. In particular for an actual stable packet K and actual clique packet C apply this independently to the SAME rho on X. The original variation R35(2), with both genuine feasible prices and no extra normalizations, gives
 sum_{signs} [D(nu||w|packet)+k Pr(bad)
       - E_nu log(1+delta_z(exp(k)-1))] <= B_X(rho).                     (244.4)
Here B is exactly R35(2), including -eta on proper support and NOT on full V. This is a joint bound, not two copies of that budget. If all deltas<=delta, then
 D(nu_u||u|K)+D(nu_v||v|C)+k(Pr_u(bad)+Pr_v(bad))
 <= B_X(rho)+2 log(1+delta(exp(k)-1)).                                  (244.5)
For different k or delta use the respective separate correction terms. In the unconditional unmasked case k=0, we obtain actual capped trace routings with sum of KL divergences <=B. At rho=m, X=V, B=0 and BOTH packet marginals are exact old packet weights. Thus even a per-packet conditional target law is controlled in this case, not merely an averaged unary.

## 3. Actual conditional-history and symmetric native cap

Take an arbitrary genuine history law P(h,x) of probability one (or normalize a nonzero sublaw, then multiply back at the end). No minimum conditional width. For each h use rho_h=P(x|h) on its actual support, draw independently original matched saturated stable and clique packets K,C (independent of h,x, before choosing output labels). These are the R35 matched laws: Pr(z in K)=m_z/u_z and Pr(z in C)=m_z/v_z. The masks may depend on h, each packet and the actual source x; choose deltas satisfying (244.1) on each actual condition. In the unmasked case no extra condition. On the given h,K,C choose the optimizing rows of section 2 and draw a from t^u_x, b from t^v_x independently CONDITIONED on h,x,K,C. This is one actual joint law. A closed red contact from x to a and closed blue contact to b hold; outside x=a or x=b, these are literal positive and negative contacts. Distinct from each other automatically if both differ from x: the two closed traces intersect only possibly at x. Foreign signs to h, or known bank exclusions, must be included in the masks. No guarantee of other bits.

After integrating over the two independent matched packets, the true full physical record satisfies
 Gamma(h,x,a,b) <= P(h,x) m_a m_b /
                 [max(u_x,u_a) max(v_x,v_b)].                           (244.6)
Indeed a fixed packet row cap is min(1,u_a/u_x), and packet inclusion multiplies by m_a/u_a; similarly for b. The optimizer rows may be chosen separately from h,K and h,C as their problems are separable. Even if selected jointly, the pointwise product of caps holds before summing independent packet choices. Both one-arm projections, obtained by using row sums 1 for the other arm, satisfy the corresponding single-factor bounds. In particular the physical source h,x stays EXACT. No independent conditional source marginals are substituted.

Let E denote averaging over h and the matched packets. By (244.5), joint target KL costs plus k times the bad probability sum are <=
 mathcal B + E sum_{signs} log(1+delta_{h,packet}(exp(k)-1)),
 mathcal B=E_h B_{supp rho_h}(rho_h).
The exact entropy contribution in mathcal B is s[D(bar rho||m)+I(X;H)]; radius, activity, and proper-support eta terms are averaged with their actual values. No count of histories or artificial minimum width enters. By log-sum, the averaged conditional packet KL dominates D(nu_a||m)+D(nu_b||m) (for each sign compare the joint packet-label reference Pr(packet) w_z 1_{z in packet}, with marginal m). Conditional-on-history KL relative to m is controlled too. If delta<=d<1 uniformly, choose k=(1/2)log(1/d); the correction is <=2 sqrt(d). The bad probability sum is at most 2(mathcal B+2 sqrt(d))/log(1/d). For a conditional target density threshold exp(R) relative to m, binary log-sum gives discarded total mass over the two signs <=[mathcal B+2 sqrt(d)+2/e]/R: on a high-density set A, its contribution is >=R nu(A), and the negative KL on the complement is at worst -1/e. Thus actual pruning preserves precisely the retained h,x records and all caps by monotonicity. For polynomial bounded mathcal B/log p and suitable d this gives polynomial unary caps; for arbitrarily ancient histories it is an entropy budget, NOT an unconditional fixed-power estimate. Collisions x=a or x=b in the raw law have total <=2 K_floor^-1 M^(1-s), without a unary source cap: each packet inclusion probability <=m_x/w_x<=K_floor^-1 M^(1-s), and packet draws are independent of x. Repeated historical labels are handled only by explicit masks. A target-bank test is a bad mask forbidding all labels outside that bank, not a tacit replacement of the bank.

## 4. Audit, scope and direct interface to newest dark partition

The stable source tests in (244.1) involve ALL actual compatible sets, rather than one arbitrary old maximizer. Dot1 R119 CP01 corrects duplicated module deletion via a common Hall transport; our (244.1) instead uses packet-internal trace capacity with actual column masks, so it avoids any assumption that the receiver banks form modules. Dot2 R102 CP01's trace-union inequality is recovered from the append argument; here we retain row capacities and arbitrary priors, then use both exact original price variations to bound entropy of a joint same-center routing. The CP01 coordinate cold-pair model is not contradicted: it concerns two SAME-sign positive contacts and a previously prescribed correlated pair; (244.6) uses opposite ranks and does not attach a second red-positive prescribed guard. No independent endpoint coupling is inferred. R102 CP02 age amplifier needs actual containment; (244.1) needs actual Hall on mask; neither is implied by just failed mixed word.

Astra2 02ce0183... proves numerical J at all depths when both ordinary marker visibilities are present, otherwise almostwhole simultaneous dark cover V_Q,V_A,V_B with actual directed cold and reverse native estimates. Apply (244.1) to actual source phases (or their conditional histories) and a common original matched packet law. If avoiding the wrong signs/bank exclusions can be implemented with small delta on EVERY compatible source subset, (244.4) pays the two signs together and (244.6) yields true native contacts even on old extreme atoms. If a necessary masked Hall test fails, it produces ONE literal compatible S and exact trace deficit, with all inaccessible and bad-only packet labels identified. This is stronger evidence than an ordinary marginal failure, but the Hall deficit itself has not been shown to violate the full original optimizer. Even the perfect unmasked law fails to guarantee the two same-sign private wings or a pinned q-root. In the hard regime mathcal B may be large relative to log(1/d); dark phase inequalities (6)–(11) do not force the masked tests. Do not equate the stable and clique packet budgets or import R64.

Finite audit: 400 generated finite graphs, each tested in both signs, 800 packet tests and 14,709 actual compatible-set checks of the normalized geometric price variation for randomly masked traces and tariffs. 191 packet tests had strictly intermediate minimal uniform delta. All checks passed. The normalization was sum_z r_z w_z[1+delta(exp(k)-1)]=1; minimizing each capped row's linear log tariff was done by sorting and filling capacities. This tests the finite rank step only, not the existence of a full LOG owner nor the full EH. Analytic proof above; no Lean and no newly spawned workers this scheduled run.

FIRST OPEN IMPLICATION: absence of the numerical pinned mixed return under the full original optimizer must force the necessary actual small-capacity Hall masks on a compatible source/packet system (including the SAME-sign repeated contacts), OR force a strict original score improvement from their physical Hall obstructions. Current results do not prove this or all-role completion.