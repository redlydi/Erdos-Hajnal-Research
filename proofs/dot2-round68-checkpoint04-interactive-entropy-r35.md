# R68 checkpoint 04 — interactive actual quotient repair on exact R35
PARTIAL. Entropy worker; root verification. Input Dot3 497e07e (R176 conditional profile entropy, read actual proof), Astra d4c0d12 CP13, Grok 02608ab exact R35. R176's LOGCARD outer comparison is NOT transferred. Instead the following derives an original R35 inequality directly.

## 1. Local Nash income and exact physical rectangles
Let actual disjoint B_i, i=1,...,k, partition the original positive minimal-support owner, k>=2. Write r_i=m(B_i), pi_i=m|B_i/r_i. For each sign w separately take the exact local log-price optimizer a_i^w for fixed pi_i, on that literal bank, with unit packet feasibility and saturated Nash packet law: expected incidence a_i^w(x)1_{x in J_i}=pi_i(x). This follows by the same finite KKT as R68.K; every selected J_i saturates sum a_i=1. Sample independent actual pivots Z_i with pi_i, and for each i select a genuine packet via the conditional law of J_i given its pivot under this Nash joint law. For each sign, given all packets J=(J_i), the independent reference pivot law is exactly prod_i T_i, T_i=a_i^w restricted to J_i. No assumption independence between the two signs is needed.

An honest deterministic interactive protocol reads only a single participant's actual pivot at each step, according to public packets and previous messages; each transcript prefix is a product of actual cells S_i. Require final transcript to determine every needed literal cross sign on the ENTIRE Cartesian product (e.g. all pairs). Thus both signs' final cells give actual quotient-compatible packets, not nominal edits. Let h_i^w be the expected sum of conditional message entropies for sender i. By the chain rule, since each step refines only one cell, E[-log T_i(S_i)] = h_i^w. For retained original weight A_i^w=sum_{x in S_i}w_x, exact finite KL identity on S_i gives
 log A_i^w >= E_{T_i|S_i} log(w/a_i^w)+log T_i(S_i).
Taking expectation,
 E log A_i^w >= E_pi_i log(w/a_i^w)-h_i^w.
By original proper-support comparison for the local optimal trials,
 E_pi_i log(uv/(a_i^u a_i^v)) >= s H(pi_i)+E_pi_i log(uv)-xi log y_i,
where y_i=y_{B_i}(pi_i). Combine both signs once with local income.

Optional correlated version: for ANY already supplied pivot law Q with same pi_i, use the same packet channels. Conditional reference posterior given J is product T_i. KL chain rule gives the expected joint posterior divergence <=I_Q=D(Q||prod pi_i). For an honest transcript, sum of per-sender conditional KL at its nodes plus final marginal posterior KL <= this posterior divergence, by chain rule then nonnegativity of total correlation. In cell identity, the old price distortion cancels as above with these KL terms and a nonnegative final entropy surplus. Thus total additional weighted payment over both signs is <=2 max_i r_i I_Q. No assertion that a desired cycle-correlated Q exists.

## 2. Original whole-owner interactive lower bound
At every realized actual pivot quotient q, the two packet-cell price vectors A_i^u,A_i^v are genuinely feasible (compatible quotient index packets join literal old compatible cells and sum<=1, physical labels distinct). Define z_i=A_i^u A_i^v. Then z_i+z_j<=1 for every i!=j because one sign price sums<=1 and both other prices individually<=1. For d=log_2 k>=1, sum z_i^d<=1: if max M<=1/2, obvious; otherwise sum<=M^d+(k-1)(1-M)^d<=1 by convexity on [1/2,1]. Log-sum gives sum r_i log z_i<=-H(r)/d.

On the other hand define L=sum_{i,w} r_i h_i^w (independent pivots). Step 1 and exact original entropy chain yield
 E sum r_i log z_i >= eta-s H(r)+xi(log y_V(m)-sum r_i log y_i)-L
                       >= eta-t H(r)-L,
where t=s+xi and y_V>=r_i y_i by actual row/atom restriction. Therefore necessarily
 L >= eta+(1/log_2 k - t) H(r).                    (R68.I)
For already supplied correlated pivots use L+2 max r_i I_Q on the left (or the precise posterior chain-rule bill). If an actual stronger EH-valid quotient inequality is independently verified for every realization, d can instead be its constant R67.Q exponent; no automatic F-free quotient is assumed.

## 3. Application: age-free cross-order comparison protocol
Suppose each relevant pair of actual banks has a literal cross relation depending only on comparison (<,=,>) of finite ordered labels (different orders allowed for different pairs); other pairs may be literally constant. Given the two genuine Nash packets, their label pushforwards are T_i,T_j. Use median recursion in the mixture (T_i+T_j)/2: each party announces lower/equal/upper relative to a weighted median, and recurse only when both on the same strict half (equal median gives equality). Each unresolved interval at depth l has mixture mass <=2^-l. Under independent pivots, probability of still unresolved <=sum_I T_i(I)T_j(I)<=sum_I mixture(I)^2<=2^-l. The expected per-party message count <=2, each message entropy <=log 3. The transcript is a true physical rectangle and exactly resolves comparison. Run these protocols for each required pair, taking intersections of actual cells. Reusing the public preceding transcript can only lower averaged conditional entropies; count bounds use unconditional reference pair marginals, and no new resampling. Total weighted cost per sign <=2log3 sum_{nonconstant pairs}(r_i+r_j).

In particular if k-1 satellite banks of aggregate mass r have order-comparison cross relations among themselves, and the remaining bank has individually constant (not necessarily same) signs to each satellite, L<=4log3(k-2)r. Formula R68.I and H(r_i)>=r log(1/r) exclude all such configurations for sufficiently small r when t<1/log_2 k by a measured margin. Unlike CP13, the exterior need not be anticomplete: arbitrary constant joins or nonjoins to different satellites allowed. With arbitrary exterior relations measurable in the same actual protocols, their added bill must be at least eta+(1/log_2 k-t)H(r_i)-4log3(k-2)r. This is a quantitative physical exterior invoice. All labels and packet cells are real; no counting of a guessed common joint pivot law.

## 4. Limits
Arbitrary interacting exterior can have a large weighted protocol bill, and an incompatible thin cycle can occupy a microscopic portion. No fixed-H theorem currently forces small global protocol cost or a usable original-price direct cycle repair. The original R35 entropy scale, not just number of labels, matters. Next combine with the direct all-pattern conditional repair gate and test counterexamples to replacing the cost by separate marginals.
