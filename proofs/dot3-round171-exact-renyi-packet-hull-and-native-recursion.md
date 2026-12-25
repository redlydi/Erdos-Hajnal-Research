# Round 171 — Exact Renyi-price hull, whole-complement native gate and physical packet recursion

**PROVEN exact original-power packet domination; unconditional native gate for whole actual partitions; pointwise-cold recursive packet composition. Narrow-role width OPEN.** Astra's new checkpoints 9–13 expose sharp reduced-model obstructions to forest/cycle gluing, and its §4 hull argument uses only hereditary floors. Here exploit a strictly stronger fact available on the original R64 logcard optimizer: the FULL fixed-reference Gibbs comparison, with its exact proper-support factor. It implies a sharp Renyi-dual packet hull without any level-set clipping or factor 1-d. This gives direct native bounds on arbitrary actual cuts in terms of their true local scores, and a simple exact native bound when the banks exhaust the original carrier. We also obtain a physical packet-composition lemma using rowwise coldness, ready for R170's stochastic hierarchy accounting. No forest/cycle closure attempted.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4; Astra NEW d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual new checkpoints §§8–12 in proofs/astra-global-eh-final-synthesis.md. Compare Dot2 proofs/dot2-round67-sharp-relative-two-bank-gap.md. Use same original R64 logcard prices and actual proper comparisons as R162–170, NOT R35's radius or its stationarity. No new agents, Codex or Lean.

## 1. Exact full-price power comparison and its dual

Use original actual probability m, actual positive original u,v, and old logcard exponent S in (0,1). For every actual nonempty T, set A_T to the exact fixed-reference proper-support factor:
    A_T = exp(-eta/S) (f(|T|)/f(n))^(E/S)
                  lambda(T)^(c/S) (Y_T/Y)^(xi/S)
for proper T, where lambda_T is the actual old reference normalized on T and Y_T its own true radius, and A_V=1. Here f(k),eta,E,c,lambda,Y are those of R64 logcard. The actual original comparison (R64.H1 with logcard) states for EVERY genuinely feasible trial price pair on T
    sum_{z in T} m_z[(u'_z v'_z)/(u_z v_z)]^(1/S) <= A_T. (171.1)
Using zero trial prices is legitimate by continuity or optimization on positive supports; no graph edit, new reference or transferred local optimum. If one prefers the original winning-sign radius upper bound in A_T, that gives a weaker valid statement. The exact A_T is used below.

Let q=1/S and q'=1/(1-S). Write R_w(T) for true original rank of sign w (u or v), and R_bar(T) for the other; P(T)=R_w(T)R_bar(T). For every actual nonnegative selector f on T,
    M_w(f)=max_{J actual w-compatible in T} sum_{z in J}w_z f_z
    M_w(f) R_bar(T) >= [sum_T m_z f_z^q]^S/A_T^S.     (171.2)
Proof. If selector nonzero, trial w'=w f/M_w(f) and barw'=barw/R_bar(T) are BOTH feasible on the actual T by their real packet maxima. Apply (171.1). For f=0 trivial. This is stronger than the hereditary level-set estimate because it tests arbitrary selector functions, not just physical subset indicators.

For an arbitrary actual probability sigma on T define its original Renyi coefficient
    C_m(sigma) = [sum_T m_z (sigma_z/m_z)^q']^(-1/q')
               = exp[-S D_{q'}(sigma||m)].
Here zero sigma terms are zero and D_{q'} is ordinary Renyi divergence on the ORIGINAL prior, with sigma extended by zero. By weighted Holder,
    E_sigma f <= [sum_T m_z f_z^q]^S/C_m(sigma).
Together with (171.2) this gives the following exact finite packet hull bound.

Theorem 171.1. On actual T, there exists a genuine random w-compatible packet J such that
    E[w_z 1_{z in J}]=a sigma_z,  a=C_m(sigma)/(A_T^S R_bar(T)).   (171.3)
In particular a<=R_w(T). Equivalently for the original price normalized by R_w(T), the incidence coefficient is C_m(sigma)/(A_T^S P(T)). This is valid for BOTH signs separately with the corresponding true R_bar, without clipping, maximum atom bounds or ordinary width requirements.

Proof. The convex hull of all actual weighted packet indicators (including empty packet) is downward closed in the nonnegative orthant: thinning actual subsets realizes smaller coordinates. Hence a nonnegative vector belongs to it if all nonnegative linear support tests pass (negative coefficients can be dropped, with the maximum attained by removing negative coordinates). By (171.2) and Holder every test is >=a E_sigma f. This proves membership and an exact finite randomized packet law. Its total weighted incidence gives a<=R_w(T). If sigma has zero coordinates, the law almost surely omits those actual labels since their old prices are positive. QED.

Useful special cases:
* sigma<=D m implies C_m(sigma)>=D^(-S), since sum m (sigma/m)^q' <= D^(q'-1).
* sigma=m_X:=m restricted to actual X normalized by r=m(X)>0 gives C_m(sigma)=r^S EXACTLY.
* Theorem applies to ANY larger retained comparison stock T containing sigma's support; this permits selecting the strongest legitimately measured A_T and R_bar(T), without moving any label.

## 2. Direct actual two-bank native bound, exact score invoice

Fix two disjoint actual prescribed banks X,Y, priors sigma,tau, literal required sign e, and old conflict price w (u for required edges, v for required nonedges). No extra arbitrary mask. Let W=X union Y, R=R_w(W). Denote by a and b ANY achieved packet-incidence coefficients from (171.3) supported on the two banks, e.g.
    a=C_m(sigma)/(A_X^S R_bar(X)),
    b=C_m(tau)/(A_Y^S R_bar(Y)),
or use W as comparison stock for either law if stronger. All exact old prices on one carrier.

Draw the actual packets independently as auxiliary packet choices, not independently resampling an old pair history. Normalize vertex capacities by R. As in Astra §4 / R170, a bipartite flow across true conflicts between these packets has value at least w(J_X)/R+w(J_Y)/R-1, by true vertex-cover duality: removing a conflict cover leaves one actual compatible union in W. Average these finite flows. Their unaries are <=(a/R)sigma,(b/R)tau; each true required-sign arc is bounded by
    [a b/R] sigma_x tau_y/max(w_x,w_y)
using independent packet choices and the smaller actual endpoint capacity. Since a,b<=R<=1 this is bounded by the OLD native cap. Thus the original native maximum Gamma on these precise banks satisfies
    Gamma >= (a+b)/R-1.                               (171.4)
Both bank laws are supported on precisely their own actual priors. No other old history faces are promised. This gives the exact cold inequality
    (1+Gamma) R_w(W) >=
       C_m(sigma)/(A_X^S R_bar(X))
       + C_m(tau)/(A_Y^S R_bar(Y)).                  (171.5)
By choosing both comparison stocks W instead, and multiplying by R_bar(W), we obtain directly
    (1+Gamma) P(W) A_W^S >= C_m(sigma)+C_m(tau).      (171.6)
This is a no-clipping sharp Renyi score invoice, for arbitrary measured priors and original proper-support factor. Relative to the genuine original normalized proper-score baseline m(W)^S/A_W^S and normalized actual priors m_X,m_Y, the log local surplus of a cold cut is at least
    log[(m(X)/m(W))^S+(m(Y)/m(W))^S]-log(1+Gamma).
Balanced actual mass gives (1-S)log2-log(1+Gamma) without a hull tail or extra local optimization. More generally the Renyi terms, not just absolute bank widths, are the precise quantities. Compare R67.S (bounded local price clipping): this derivation uses the full original power comparison directly and supplies the sharper arbitrary-prior necessary inequality; it does not assert that the local surplus on an ancient bank can itself violate the global score.

## 3. Unconditional original whole-complement gate at every width

When W=V, A_V=1, P(V)<=1. For the actual partition X,Y with normalized original priors, (171.6) yields
    Gamma >= m(X)^S+m(Y)^S-1.                        (171.7)
This is true in BOTH literal signs separately, with no weak-law assumption, no minimum atom and no ordinary-mass threshold. If r=min(m(X),m(Y))<=1/2, then (1-r)^S>=1-r and hence
    Gamma >= r^S-r >= (1-2^(S-1)) r^S.
This excludes any true disconnected or co-disconnected original fixed-reference full-power owner, even for arbitrarily tiny unequal sides. More strongly for an arbitrary bank prior sigma<=D m supported on B with r=m(B), and the other prior normalized old m on X=V minus B minus actual guard/deletion F (F disjoint B), W may be proper but one can use V as comparison stock for both packets. Then Gamma >= D^(-S)+m(X)^S-1 (normalize by global rank <=1, or use (171.4) with tighter union rank). In particular
    Gamma >= D^(-S)-r-m(F).
Whenever r+m(F)<=D^(-S)/2 this is at least D^(-S)/2. This is a genuine unconditional old-native gate on that SPECIFIED near-complement stock; no ability to replace a different required narrow cofiber by it is claimed. It quantifies why merely adding a small isolated satellite to a reduced model cannot meet full original comparison.

Audit of Astra NEW §§10–12: its arbitrary satellite interbank relations and isolated central bank satisfy the stated reduced hereditary rank floors but explicitly lack the full comparison and fixed-H exclusion. They can support cold native cuts and prevent even unmarked cyclic gluing. Since central vs satellite is a nontrivial actual anticomplete partition, (171.7) rules out a full fixed-reference power optimum on that whole graph immediately; this does not use any uniform atom ratio. The construction is NOT a counterexample to this theorem or general EH. Within Astra's R35 parameters it also has an actual smaller positive comparison: central normalized prices 1/alpha(B),1/omega(B), uniform prior, score 2d log n-log(alpha(B)omega(B))-xi log y_central >0 eventually by the stated polynomial-in-Q rank bounds and log n of order (log Q)^3. This is a separate check, no transfer of the R64 score to R35. No claim that this excludes arbitrary prime cold-cut fixtures.

## 4. True row-cold recursive packet combination

For use with R170, define the actual packet capacity C_w(A,pi) as the greatest a for which a pi is in the convex hull of original weighted w-compatible packet indicators on real A. This is an actual finite LP, not the unweighted cardinal rank, and (171.3) gives its exact lower bound on each real retained bank.

Consider disjoint actual children A,B, actual measured priors pi_A,pi_B and parent prior pi=t pi_A+(1-t)pi_B, 0<t<1. Use (for this node) required-sign e and conflict price w. Assume actual pointwise old normalized cross arc sums satisfy
    sum_{y in B:xy=e} pi_B(y)/max(w_x,w_y)<=delta_A for each x in A,
    sum_{x in A:xy=e} pi_A(x)/max(w_x,w_y)<=delta_B for each y in B.
Take actual child packet capacities a=C_w(A,pi_A), b=C_w(B,pi_B) (or any positive certified lower coefficients). Choose independent real packets with weighted incidences a pi_A,b pi_B, and delete the cheaper original endpoint of each actual cross conflict, taking the union of deletions. The remaining packet is a true compatible set in A union B.

For an x in A, it can be deleted only when it was selected AND some selected conflicting y has w_y>=w_x (ties fixed arbitrarily). Independence between child packets and the union bound give expected weighted incidence loss <=a pi_A(x) b delta_A, since the selected y probabilities are b pi_B(y)/w_y. Similarly loss on y<=b pi_B(y) a delta_B. Consequently downward thinning of the ACTUAL remaining packet law yields
    C_w(A union B,pi) >=
       min[a(1-b delta_A)_+/t, b(1-a delta_B)_+/(1-t)].  (171.8)
This is pointwise old incidence control, not just total expected rank. Repeated endpoint conflicts are paid by actual union deletion; no fabricated independent row outputs.

For the other price barw with actual child packet coefficients a',b', always mix their actual compatible packets without combining them. Select child A with probability (t/a')/[t/a'+(1-t)/b'] and B with the complementary probability. This gives
    C_barw(A union B,pi) >= [t/a'+(1-t)/b']^(-1).       (171.9)
Together the two real coefficients may be propagated recursively (each packet sign separately) along any actually supplied hierarchy. For a balanced split with same a=b and a'=b', the two coefficients' product gains factor at least 2(1-a max(delta_A,delta_B)) over the child product. Their absolute capacities always remain <=the true corresponding old rank, hence cannot falsely exceed one. For unequal coefficients one may thin child incidence further to optimize (171.8) or choose a measured mixture t; if the history has fixed t, it must be used.

A true cold native mincut can be converted into these POINTWISE hypotheses with explicit physical trims. If its mass Gamma is small on a genuine weak pair law, first keep the actual mincut rectangle at old history mass >=1-Gamma and raw arc sum <=Gamma using original unaries. Inside it, row charges and column charges measured against the old opposite prior have old expectation at most Gamma. Remove real rows/columns exceeding sqrt(Gamma), paying at most 2 sqrt(Gamma) old history mass by Markov and the two true unaries. The retained weak law of mass beta>=1-Gamma-2sqrt(Gamma)>0 has conditional unaries dominated by old ones divided by beta. On each retained actual endpoint, the cross row/column tariff against the new conditional opposite prior is at most sqrt(Gamma)/beta. This supplies (171.8) on the SAME fixed banks, after an actual history trim whose toll can be recorded by (170.3). No assertion that this produces new weak crossing obligations inside both child stocks.

## 5. Scope and remaining step

The new exact hull and (171.6) sharpen the primitive native-score relation; (171.7) is a true polynomial native gate for all near-complement cases even on ancient narrow banks. Arbitrary two pinned cofibers can have tiny total original mass, so the exact proper score may permit their local surplus in (171.6). In that case (171.8)–(171.9) can pay replicated cold splits only if a real recursive hierarchy of such cuts/priors is actually established. R158, R170 and Astra's new reduced fixtures all caution that old crossing obligations may disappear after splitting. The first open implication remains: from genuine missing native width on arbitrary prescribed cofibers, force a sufficient same-original-price payment or recurrence rather than choosing a different complement bank. No general extraction proved.

Analytic audit: test-price scaling in (171.2) respects BOTH original unit feasible constraints on actual T; Renyi normalizer uses the unnormalized restriction of original m, not a local prior; convex hull thinning handles zero support; correct actual conflict price and old arc factors in (171.4); real score baseline in (171.6); complement argument uses V comparison only; rowwise probability loss in (171.8) uses independence of two auxiliary packet draws and old cheaper-endpoint test, not artificial independent original histories. Finite test of rowwise packet incidence: 2,000 seeded arbitrary 8-vertex graphs, random old weights and arbitrary positive random distributions over all actual compatible packets in two 4-vertex banks. Enumerated every pair of auxiliary packets, deleted actual cheaper conflicting endpoints, and checked all eight incidence lower bounds used in (171.8). Maximum floating discrepancy 9.72e-17. This tests that finite incidence repair only, not the existence or optimization of a hard owner. No Lean or independent worker. Narrow-role width and general EH remain OPEN.
