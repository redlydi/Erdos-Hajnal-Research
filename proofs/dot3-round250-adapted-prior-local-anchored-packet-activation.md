# R250 — Adapted-prior local anchored packet activation, with old-price tail control at arbitrary effective scale

**PROVED scoped theorem; PARTIAL for Narrow-role Width / Strict Overlap / general EH. Independent analytic audit PASS (actual GPT-6.2 MAX worker r249_debt_audit).** This combines the two genuinely different R125 CP04 and CP05 operations: the assigned ORIGINAL q is retained in the same actual saturated reference packet as all newly generated spokes, and the whole operation takes place within the same prescribed actual stock S0. No guessed equality of two separately chosen apices. The crucial new device is tailoring the auxiliary fixed prior to the input anchor marginals, and using DIFFERENT source and receiver price floors. This eliminates the deep source-trim loss that would destroy the inherited rank test. The exact R35 upper ratio tail further permits effective scales vastly beyond p.

Start Dot3 R249 106cf5efdc2b68bcdd6e7a1aa91d657cb01a1da8. Read Dot1 R125 CP01–CP07, final 174fe15c8091111baf1afcc4cf82353525a569d2; Dot2 R108 CP01–CP03, 79ad1b519e55a96cddd26e396b0363acd846b3ca. Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; original R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No Codex, no foreign branch writes, no original optimizer transfer. This is NOT a result about an arbitrary bank with no existing anchor in it.

## 1. Original-score ratio tail for ANY feasible auxiliary price

Use R35 LOG exactly, with original prior m, old prices u,v, eta>0, p, xi, s, t=s+xi, lambda=s/xi, M, and active row mixture theta as in R35 (1)–(3). Here both original budgets are one, red is sparse, theta is nonnegative, E_m p theta=1, and m(N_red(x))<=1/p. All asymptotics along the hard-owner sequence, t,lambda->0, M<=p^{-(1-o(1))/s}.

Fix either conflict color e. Write w0=u if e is red (compatible witnesses are stable sets), w0=v if e is blue (compatible witnesses are cliques). For ANY real S0 and ANY positive feasible auxiliary w on S0 in that conflict color,

    m{z in S0 : w_z/w0_z > A} <= min(1,(exp(xi)/A)^(1/t)).       (250.1)

Indeed let T be that actual set of mass b>0. Restrict w and the unchanged other original price to T. In original R35(2) test the log ratios; A_T,C_T are at most one by actual feasibility. With rho=m|T, D(rho||m)=ln(1/b) and p y_T(rho)<=1/b (use original sparse red rows and M<=1/p, irrespective of test color). The active term is <=xi, and -eta on proper T is favorable. On V omit -eta as required. Thus ln A <= E_rho ln(w/w0) <= t ln(1/b)+xi. This proves (250.1) uniformly over all auxiliary numerical witnesses, including ones chosen after a genuine history. This does not claim a new full optimizer on T.

Also both original compatible rank floors satisfy

    rank_w0(T) >= e^(-xi) m(T)^t,                             (250.2)

by R35(3) with the same bound p y<=1/b and the other original rank <=1.

## 2. General-scale theorem: locality AND original anchoring

Let Q>=p be an arbitrary effective scale tending to infinity (no fixed-power upper bound in p). Let S0 be a genuine prescribed stock with b=m(S0)>=Q^-B. Input H(h,q,x) is a subprobability on actual distinct q,x in S0 in conflict color e, carrying arbitrary finite original history h with its actual signs; all new labels must avoid a fixed bounded number of already named physical labels. Write W=|H|>=Q^-B and suppose for fixed B,C (enlarge them freely)

    H_Q(q),H_X(x) <= Q^C m_q,m_x,
    H(q,x) <= Q^C m_q m_x / max(w0_q,w0_x).                  (250.3)

The notation H(q,x) means aggregate over h, not an independence assumption. Define

    P = min(Q, 1/max_{z in S0} w0_z).

Assume

    log P / (t log Q) -> infinity.                          (250.4)

This includes red on every polynomial-width S0 (w0=u<=1/p+M from original matched stable packets), and red at superpolynomial effective scale Q whenever t log Q=o(log p). It includes EITHER sign at arbitrary Q when relevant old prices on S0 are <=Q^-a for some fixed a>0. It is not imposed by merely saying S0 is nonempty.

**Theorem 250.1.** There is a genuine sublaw of mass (1-o(1))W on (h,q,x,J,y_1,...,y_l), for any fixed l, with original H marginal dominated by H, and:
* J is one actual compatible packet entirely inside the SAME S0 and contains the assigned ORIGINAL q; the new y_i belong to that same J, distinct from q,x, each other and all named history labels.
* qx and every xy_i have true conflict color; qy_i and every y_i y_j have true compatible color. No additional cross signs to history are asserted unless separately imposed by the real mask extension below.
* All pre-existing H projections and physical identities are retained as submeasures. Every individual new (x,y_i) projection has old symmetric native cap Q^K m_x m_y/max(w0_x,w0_y), for K depending only on the fixed input exponents, number of named exclusions and chosen cutoff D below. The same projection cap holds with a factored history ceiling if it was present in (250.3), by doing the cancellation history-by-history as in §5. No product upper bound on (q,y_i), two same-packet donors, or the full tuple is claimed.

In fact the number of exclusions plus new spokes can grow up to min(P^(1/8),1/(8t)) (rounded), still with (1-o(1))W and fixed-power-Q individual pair caps. Mutual compatibility is real, not a combination of different reference packets. The result is a physical anchored local operation, not a universal H placement.

### Proof: source-adapted measurement and two independent price thresholds

Set the genuinely positive auxiliary prior on S0 to

    rho = (m|S0 + H_Q/W + H_X/W)/3.                          (250.5)

In particular rho>=m/(3b); both original anchor probability marginals are <=3rho; rho<=Q^L m for some fixed L (e.g. L=B+C+3). Maximize E_rho ln w over the actual compatible-budget-one polytope on S0. As in the original fixed-prior KKT proof, the maximum exists with all w>0 and has a true law L_J of saturated compatible packets J, with w(J)=1 and w_z Pr(z in J)=rho_z. Inactive rank constraints are not presumed saturated. The derivative toward feasible w0 restricted to S0 yields

    E_rho(w0/w) <= 1.                                       (250.6)

This is only an auxiliary FIXED-PRIOR measurement. All inherited/proper-support rank estimates continue to use original m,w0 and R35; no assumption of hereditary full-score optimality for rho,w.

Use A=P^1/8. By (250.1),(250.4), the set U={w>A w0} has m(U)=Q^-omega(1), hence rho(U)=Q^-omega(1). Since w0<=P^-1, every w>P^-3/4 is in U. Source-good means P^-1/8 w0<=w<=A w0. By (250.6) and (250.5), restriction to source-good q,x loses at most 6W(P^-1/8+rho(U))=o(W); crucially it is RELATIVE to the input, even if its density against m is huge. Without adapting rho one would need a deep source cutoff and lose the Hall-to-original-rank bound below.

For RECEIVERS set D to a fixed large constant, say D=10+B+C+L; delete the auxiliary occurrence labels

    E0 = {w < Q^-D w0} union {w > P^-3/4}.

By (250.6),(250.1), rho(E0)<=Q^-D+Q^-omega(1). Every source-good q is outside E0 (P<=Q). Given retained literal q,x,h draw an ACTUAL packet J from its exact posterior conditional q in J, which exists by the matched law. The resulting J marginal is <=3W L_J, because

    sum_{q in J} H_Q(q) w_q/rho_q <=3W sum_{q in J}w_q=3W.

Thus Markov on E_{L_J} w(J intersect E0)=rho(E0) permits deletion of packet records with w(J intersect E0)>P^-1 at cost <=3W P rho(E0)=o(W). This controls the chosen packet even under anchor conditioning; using raw unconditional Markov alone would not suffice.

Write J_g=J\E0. The assigned q remains in J_g. Because x conflicts with q, x is not in this actual compatible packet. For y in J_g conflicting with x define c_y(x)=min(1,w_y/w_x), C_g(x)=sum c_y(x).

### Uniform BAD-source bound on each retained actual packet

Fix a good J once. For an integer k bounding all permitted physical exclusions (incl q and previously selected labels), call a source-good x BAD if some F_x subset of the conflicts in J_g, |F_x|<=k, leaves sum_{y outside F_x} c_y(x)<delta=1/10. Select one witness F_x deterministically. Then C_g(x)<=k+delta on BAD. We prove uniformly in J

    m(BAD_J) <= 2 L0^k [ e^xi P^(1/8)
                       (P^-1 + 4/L0)/(1-delta)]^(1/t)
               + [e^xi P^(1/8)P^-1/(1-delta)]^(1/t)
              = Q^-omega(1),                              (250.7)

where L0=floor(sqrt(P)). The extra last term treats F_x empty (and could also be included in the random-bin test).

Color J_g independently uniformly into L0 bins. For F_x nonempty, probability all its labels land in one bin is >=L0^(1-k). Conditional on their common bin and labels, remaining assignments still independent. Their total w is at most k P^-3/4, which is o(1/L0) for k<=P^1/8. Expected weight of others in that bin <=1/L0, so that bin has total w<=4/L0 with conditional probability >=1/2.

For each fixed realized light bin J_i consider the actual class of source-good x with its F_x contained in J_i. Let I be ANY actual compatible set of such x. All conflicts of x in J_g outside J_i have total w<delta w_x: otherwise either a single heavier label contributes 1, or the min tariff equals its full weight divided by w_x. Sum over I, overcounting repeated conflicts only increases this bound. Actual replacement of J by I after removing the closed conflict neighborhood yields the exact Hall inequality w(I)<=w(N_J(I)), using same auxiliary rank-1 actual budget. Therefore

    (1-delta) w(I) <= w(J intersect E0)+w(J_i)
                      <=P^-1+4/L0.

On all these source labels w_x>=P^-1/8 w0_x, so rank_w0(class) <=P^1/8(P^-1+4/L0)/(1-delta). Apply (250.2) to this REAL class, sum over L0 light bins, and average the bin-success probability. The resulting bound is (250.7). For empty F use the same Hall bound with no bin. If k<=1/(8t), log_P of the bound is at most k/2-(3/8-o(1))/t <=-(5/16-o(1))/t. Thus it is Q^-omega(1) from (250.4); this includes growing k. No cardinality bound on J or any atom ratio.

### Keep the actual anchored history and cancel the native denominator

On trimmed q,x, the source upper ratio and rho>=m/(3b) imply (250.3) transfers numerically to

    H(q,x) <= C1 rho_q rho_x / max(w_q,w_x),
    C1=9 Q^C A (or smaller factor 9 b^2).

After drawing J|q the aggregate (q,x,J) law is bounded by

    C1 rho_x L_J 1_{q in J_g} c_q(x).

On BAD, summing over q costs at most C_g(x)<=k+delta, not C_J on the original entire J. This is why q was kept receiver-good and why the BAD test concerns J_g. Since rho<=Q^L m, (250.7) gives superpolynomially small absolute loss, hence o(W). This estimate uses no claim of independence of the planted q and x.

For every surviving record, repeatedly select a new y from still eligible actual J_g-conflicts of x with probability proportional to c_y(x), excluding q and all previously named labels. By the BAD bound any <=k such exclusions leave normalized inventory >=delta. All physical signs and distinctness claimed in the theorem are then literal; packet J is never reselected within this operation. Original history is kept unchanged on the surviving sublaw.

For every individual y, even after integrating previously selected labels and hidden history, its conditional probability is <=c_y(x)/max(delta,C_g(x)-k) when y eligible. This denominator is independent of the hidden exclusions and of assigned q. Since each tariff <=1,

    sum_{q in J_g conflict x} c_q(x)/max(delta,C_g(x)-k)
        <= max(2,2k/delta).

Consequently, integrating the actual original posterior and matched J law,

    H_new(x,y) <= C1 max(2,2k/delta) rho_x rho_y
                             / max(w_x,w_y)
               <= C1 max(2,2k/delta) Q^(2L+D) m_x m_y
                             / max(w0_x,w0_y).             (250.8)

Here x is source-good, y receiver-good; no comparison of their ages. Since P<=Q, this is a fixed Q-power even for the permitted growing k. This finishes the theorem in both conflict colors.

### Sharper alternative radius budget: s rather than t
In both estimates one may also use y_T<=1, obtaining m{w/w0>A}<=exp[(xi(1+ln p)-ln A)/s] from (2) and rank_w0(T)>=K m(T)^s from (3). Thus (250.4) can be replaced by BOTH ln P/(xi ln p+1)->infinity and ln P/(s ln Q)->infinity. Use the same P-scale thresholds, with k<=min(P^1/8,1/(8s)). The price-high tail is P^{-1/(9s)} eventually, the BAD bound is <=2 L0^k[K^-1 P^1/8(P^-1+4/L0)/(1-delta)]^(1/s) plus the empty-term analogue, with K^-1=P^{o(1)}, hence Q^-omega. For red P≈p this reaches log Q=o(log p/s), not merely the t window. A sufficiently large fixed ratio instead of divergence suffices for explicitly fixed input exponents, e.g. bound the high-price tail by P^{-1/(10s)} and BAD by P^{-1/(4s)} and choose the ratio >10 times the sum of all fixed cap and lower-mass exponents plus 20. This proves an improved saturated-reference version; the separate rooted packing theorem of R250b dispenses with the price assumption if true saturation is unnecessary.

## 3. Simultaneous fixed-many anchored banks, one unchanged physical apex

Suppose an input actual history law contains ONE x and assigned q_i all distinct (i=1,...,r, fixed), with (x,q_i) already in the required color e_i. For each predetermined actual S_i containing the same x and its assigned q_i, suppose the corresponding input pair and unary caps (250.3), widths and condition (250.4) hold at its own effective Q_i. Use Theorem 250.1 sequentially, keeping the full accumulated history and excluding all already named labels at each step. The previous projection bounds and lower mass (1-o(1))W survive; different scales can be arbitrarily different provided each current input satisfies its own fixed-power cap and lower W bound. The adapted prior is defined anew on the actual S_i using the current sublaw, not on a substitute physical carrier. Every step loses relative o(1); finite union gives (1-o(1))W.

Thus all r anchored branch activations are simultaneous at the ORIGINAL x and actual q_i, even for overlapping S_i and opposite requested colors. Within each branch the donor-donor and donor-anchor signs are guaranteed; interbranch signs remain free. This does not manufacture those assigned q_i at a shared x from separately funded old laws. Nor does it place an extra donor in a narrower bank excluding both x and q_i.

## 4. Ancient cheap orientation, and the genuine remaining extreme regime

For a bank S with m(S)>=Q^-B, all m_z^s<=Q^-1, Q>=p, if ln Q / (xi p + 1) -> infinity, at least one of the two prices at each label is <=Q^-1/4. In fact summing (2) with f=g=0 on the actual partition {i},V\{i} using their original conditional priors cancels the activity term and gives eta<=t H_bin(m_i); each piece has both old ranks<=1 and py<=1/b. Then original Euler gives uv<=m_z^s exp(eta+xi p)<=Q^-1+o(1). Pigeonhole keeps at least half the bank's actual mass on one cheap-color price grade. On this actual substock P>=Q^1/4, so (250.4) holds, even at arbitrarily ancient Q.

A true paid initial edge in that conflict sign is available within the same substock: on all subsets of at least half its mass, the original radius floor (3) and max atom Q^-1/s force open maximum row (relative prior) >=b'^lambda/(ep) in EACH sign, since atom mass relative to b' is Q^-omega(1). Greedily delete real maximum rows until half volume removed to lower bound actual sign area by c b^(2+lambda)/p >=Q^-O_B. The ordinary pair restriction m_q m_x on that actual sign then qualifies in (250.3) (old prices <=1). This supplies a full anchored cheap-orientation branching result on the actual bank, with atom-scale-effective polynomial mass and no old atom-ratio restriction. It chooses the orientation; it does NOT replace a prescribed sign. For red the sharpened radius version already covers s log Q=o(log p), regardless of price splitting. The remaining extreme regime is a PRESCRIBED sign with t log Q at least of order log(1/max old price) and/or source/anchor outside the target stock.

## 5. Frozen signed masks and exact original-root application

If a literal history a has a factored actual cap H(a,q,x)<=C nu(a)m_q m_x/max(w0_q,w0_x) with nu a subprobability, one may impose a fixed actual allowed donor set B_a at that history. For each given a,J remove E_a(J)=J_g\B_a (fixed independently of q,x for this a,J). On the retained histories with w(E_a(J))<=e_guard and e_guard<=P^-gamma with fixed gamma>1/8, repeat §2 with J_g replaced by J_g\E_a and fixed rank loss P^-1+e_guard in the Hall bound. The q anchor can remain in J but not in B_a: for the BAD-loss cancellation in this case require q eligible (q in the reduced J_g), OR a separately proved bound on the SUM of c_q over retained original anchor labels relative to reduced C_g. Do NOT infer that bound just because a single q costs <=1. With q eligible, every new spoke lies inside B_a, the union of fixed masks is charged ONCE by its actual w-rank, and the BAD estimate integrates against nu(a)L_J, not a union bound over all physical histories. For e_guard with gamma<=1/2, choose k fixed (or k=o(1/t)); the exponent becomes -(min(gamma,1/2)-1/8-o(1))/t. Pair caps retaining a follow by the same C_g denominator cancellation separately for a. More generally disintegrate per history a at the start if conditional H on q,x has uniform (250.3), W and width exponents; use its own adapted auxiliary prior and all uniform estimates, then average the original history law without replacing it. This is useful for actual ab-conditioned R123 root.

In Dot1 R125 CP04+CP05, fix genuine original marker pair ab and q,x root sublaw with uniform ordinary unary and symmetric native qx cap, retaining q,x in D. R123 CP03/R125 provide this after the already stated polynomial conditioning trims. Apply Theorem 250.1 on S0=D, red. The old anchored q stays in the SAME auxiliary actual saturated stable reference entirely in D, and all added red neighbors of x inside D are mutually negative including with q. This was not supplied by either earlier operation alone. At fixed ab each new arm retains original native pair cap. Intersect any output with the actual both-private-word success event; should that event have polynomial mass W' in the original pair law, Dot1 CP07's exact Jensen step yields original E_R J >=(W'/A*)^3 for fixed-power A*. No all-face donor joint AP is needed for that particular scalar J.

We have NOT forced that both private words occur on these local sibling records. In particular removing arbitrary forbidden donor profiles from J can have large packet rank even if their m-mass is small. If anchor q is outside the actual allowable private word, the naive fixed-mask cancellation fails without the extra measured anchor-tariff invoice above. No changing the required sign and no substituting some easier bank.

## 6. Audit / exact handoff

The actual independent worker checked original (2),(3), both sign cases, upper ratio tail, adapted relative source loss, biased packet posterior, Hall replacement in each fixed light bin, growing-k exponent, cancellation on good (NOT raw) C_g, old denominator transfer and effective-scale extension. Internal analytic verification only; no Lean and no hard-optimizer computational claim. Result is stronger than combining two separately chosen packets: for every retained input the physical q survives together with all new siblings in the same assigned bank. It also provides simultaneous fixed-many *already anchored* local activations. The strongest unconditional statement here uses actual old native anchor input and (250.4), not arbitrary fixed-bank width.

First remaining implication: from full original optimization obtain an actual funded signed anchor/contact on the prescribed missing bank (or a strict original score gain), including the extreme prescribed-sign regime where (250.4) fails. For original Strict Overlap, force two distinct private word successes at the SAME original a,b,q,x, not two local sibling collections with different roots. For arbitrary H the already verified finite relaxed-lift forcing still needs actual sign-correct extraction. Strict Overlap, Cyclic Consistency in mixed signs, Narrow-role Width and general EH remain OPEN.
