# Round 132 — A fixed prime-H cold cut with no polynomially visible small-cell rank responses

**PARTIAL / Narrow-role width OPEN.** R130–131 give exact original-score local and foreign rank-response invoices, but still need to force a polynomially visible response on the prescribed cut. We construct a new asymptotic fixed PRIME-H-free family that defeats that forcing from exact separate old rank optima, exact symmetric stationarity, ultrafine atoms, true weak cut width, and even UNIFORMLY tiny old prices in BOTH signs. For every physical deletion stock whose original mass is a fixed power of the largest atom scale, every foreign old rank-through-label gap is superpolynomially small at the hard grades. Every R130 small-cell Gibbs margin is correspondingly superpolynomially small; the R131 polynomial above-threshold demand is exactly zero. The literal required-sign native mass is cold. Crucially this family fails the FULL hard singleton inequality and positive score, so it is NOT a counterexample to the full optimizer or EH. It establishes that the new response forcing cannot be done from the small-price tail and old stationarity alone.

Synced HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 80386bad4e9ed1933b0d46aedf0f42d75d254afa, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R62 native gate, R123 original hard price-tail lemma, R130–131 response tests. No new agents or Lean.

## 1. One fixed prime H, and an actual matched graph with both signs diffuse

Let L_l be the l-fold true lexicographic power of C5, l>=1. Its vertices are length-l words over {0,1,2,3,4}; adjacency of distinct words is determined by the first differing coordinate, using the C5 cycle at that coordinate. Write N=5^l and d0=log(2)/log(5)>0. Both its independence and clique numbers are exactly 2^l: induction uses at most two top-level blocks with the requisite sign, and allows maximum sets from each of these blocks. The degree is (N-1)/2, by the recursion 2*5^(l-1)+deg L_(l-1). The actual graph is vertex transitive (coordinate rotations already suffice).

Form A from two disjoint copies X0,Y0 of L_l, with cross edges EXACTLY the perfect matching equal word to equal word. There is no other cross edge. It is vertex transitive, by the simultaneous word automorphisms and swapping the two shores. In A, maximum clique size is 2^l (inside a shore; any mixed-shore clique has size <=2). Its stable number is 2^(l+1). The upper bound is the sum of the two shore stability numbers; attain it by choosing disjoint nonadjacent pairs of top digits in the two C5s, then arbitrary maximum stable sets in each chosen top block. Such disjoint pairs exist, e.g. {0,2} and {1,3}. The two selected word sets do not intersect, so no true matching edge is used. Every label belongs to such a maximum stable set by transitivity.

Use the FIXED H=complement of P7. P7 is prime: any nontrivial proper module M of a connected path has an outside neighbor of some member, which by the module property is adjacent to all members, so |M|<=2. For size two these must be that outside vertex's two path neighbors. In a path of length >=4 at least one of the two members has a further external path neighbor that distinguishes them, contradiction. Complementation preserves all modules, so H is prime. It has no matching cut: in any bipartition of its seven labels the smaller side has at most three vertices, and every vertex there has at least two neighbors across, since its total number of nonneighbors among distinct labels is at most two. It is connected (minimum degree >=4). A lexicographic power of C5 contains no induced H: a copy crossing top-level blocks has each nonempty block intersection a module, thus by prime H no such intersection can exceed one label unless the whole copy lies there. At most five top blocks would then give at most five labels, impossible. Repeat recursively when all labels lie in one block. The two-shore graph A also excludes H, since any spanning induced copy across its actual shores would give a nontrivial matching cut of H. This is a fixed-H argument, independent of l.

Let G be the disjoint union of q copies of A, q>=2. Connected H remains absent. Use the actual uniform original prior
    m_z=a=1/(2qN).
The maximum independent and clique sizes of G are q*2^(l+1) and 2^l respectively. Both actual original price vectors
    u_z=1/(q 2^(l+1)),     v_z=1/2^l                       (132.1)
are feasible. They are EXACT fixed-prior logarithmic optima of their true ranks: choose a uniformly automorphism-averaged maximum stable/clique packet in the full vertex-transitive graph, obtaining w_z Pr(z in J)=m_z for w=u,v. For every actual feasible w', Jensen's elementary log inequality gives E_m log(w'/w)<=E_m(w'/w-1)=E_J w'(J)-1<=0.

The true open adjacency degree is (N+1)/2, so the actual selected sparse radius is
    y=(N+1)/(4qN),   p=4qN/(N+1) in [2q,4q].
The complement open maximum row is much larger and the atom row smaller. The original active-row stationary field can be exactly R=1: take uniform open-row centers, so each actual label has the same weighted row activity by regularity. At the actual score eta=s log(2qN)+log(uv)+xi log p (which is negative below), the pointwise stationarity identity log(uv)=s log m+eta-xi(log p+1)+xi R holds exactly. We do NOT assert simultaneous global optimality over priors and supports.

Take q->infinity, l>=q², s=q^(-1/4), xi=s sqrt(log q), for example. Both prices in (132.1) are eventually MUCH smaller than s at every actual label, and a<=p^(-4/s). Thus no high-price tail survives; the age scale is arbitrarily fine relative to p. This strengthens the old R128 fixed-H multicontact fixture as an obstruction to forcing based solely on low prices and separate exact optima. We do not use or claim R128's constant compatible gap in this new example.

## 2. A broad exact weak law with cold true native capacity

Let X be the union of the X0 shores in all q components and Y the union of the Y0 shores. The actual required positive cut has exactly qN matching arcs. Both banks have original mass 1/2. Uniform over the actual arcs is a true weak law with exact uniform unaries sigma=tau=1/(qN)=2m on the respective banks, so D=2. The consumed original price is u in (132.1). Every actual native arc cap is
    sigma_x tau_z/max(u_x,u_z)=2^(l+1)/(q N²).
Each row/column contains exactly one such arc, whose cap is at most its genuine unary since 2^(l+1)<=N. Thus the literal native optimum is EXACTLY
    n_native=2^(l+1)/N=2(2/5)^l.                       (132.2)
This is superpolynomially small in pD along the stated scale. The full graph, the cut, and the original price are literal.

## 3. Uniform true deletion response bound inside one lexicographic shore

We prove a uniform estimate on maximum packets through ANY actual retained word x. Normalize price within one L_l shore to 2^(-l), and choose one conditional maximum w-packet containing x (w=stable or clique) by the following rule. At the top digit choose uniformly one of the two admissible partners of x's digit in C5 for that sign. In x's top block choose recursively a conditional maximum packet containing x. In the other chosen block choose an unconditioned uniform maximum packet via independent choices of admissible digit pairs in that block. The unconditioned law can also be taken automorphism invariant; it always selects exactly 2^k words in a length-k block, with each word inclusion probability (2/5)^k. Every selected packet is actually homogeneous with the required sign and has 2^l distinct vertices.

For any deleted physical stock F within the shore, with f=|F|/N, x not deleted, the expected lost normalized packet price under this true conditional law is at most
    4 f^d0.                                            (132.3)
If f=0 clear. Otherwise choose k=floor(log_5(1/f)) between 0 and l. In the prefix block of length k containing x, the actual selected packet uses exactly 2^(l-k) labels, whose total normalized price is 2^(-k). For any label y outside that prefix, its first differing digit j from x has j<=k. Its conditional selection probability is <=(2/5)^(l-j), because after this divergence the remaining suffix uses an unconditioned maximum packet law (the probability of selecting that divergent block is <=1). Its normalized expected price is <=2^(-j)5^(-(l-j)) <=2^(-k)5^(-(l-k)). Thus all the deleted labels outside the prefix have expected lost price <=f N *2^(-k)5^(-(l-k))=f 5^k 2^(-k)<=2^(-k). The total loss <=2*2^(-k)<=4 f^d0. This proves (132.3), uniformly over all real word deletions, not only modules, all possible x, and either sign. No cardinality-to-mass transfer except the stated actual uniform prior.

## 4. Full-graph foreign rank responses: uniformly tiny even for arbitrary deletions

Now let F be ANY actual deletion stock in G with mass B=m(F), and x any original label outside F. Let
    d_F^w(x)=1-max{w(J): x in J subset G minus F, J actual w-homogeneous}.
These are true original rank deficits as in R131, not conditional rank optima on another owner. For any law of true original saturated w-packets through x, deleting F leaves a true packet through x, so d_F^w(x) is at most the law's expected lost original price w(J intersect F).

For clique rank v, use the law of section 3 within x's own actual shore. It is truly saturated for full G; f<=2q B gives
    d_F^v(x)<=4(2q B)^d0.

For stable rank u, construct a true maximum stable packet of G through x. In x's own component choose disjoint nonadjacent top-digit pairs for the two shores as in section 1, with x's top digit included in its shore. Choose that pair uniformly among the two admissible pairs containing x's digit; either choice allows a disjoint nonadjacent pair in the opposite shore. Fix any such opposite pair. In x's selected top block recursively choose the conditional stable packet containing x, in its other block and both opposite-shore blocks choose uniform unconditioned maximum stable packets of their suffixes. The two word-label stocks remain disjoint because their top digits are disjoint. In every other actual component choose an automorphism-invariant true maximum stable packet of A. The resulting union is a true saturated original stable packet through x; no common vertex between components and no matching edge within a component.

The contribution lost in x's shore is bounded by (132.3) scaled by its original stable rank weight share 1/(2q), giving <=2(2qB)^d0/q. In the opposite shore of that component any individual label is selected with probability <=(2/5)^(l-1) (selection of its top block probability at most one), so its expected original u-price contribution <=5/(4qN)=(5/2)m_z. In other components the automorphism-invariant true maximum packet uses each label with probability 2^l/N, so its original expected u-price contribution is exactly m_z. Summing yields
    d_F^u(x)<= 2(2qB)^d0/q + 4B.
In particular for 2qB sufficiently small, both deficits are small and -log(1-d)<=2d. There is an absolute C such that UNIFORMLY in all real F and x outside F,
    g_F(x):=-log(1-d_F^u(x))-log(1-d_F^v(x))
             <= C(q B)^d0.                              (132.4)
This genuine actual bound is on the full owner and uses only actual packets. It controls arbitrary deletions at their original mass, despite both signs of the original price being small. No separate unconditioned marginal laws are substituted for a common packet through x.

## 5. All R130 polynomial local-Gibbs and R131 foreign-gain tests fail to force a receipt

Fix any gamma>0. For every actual F of mass B<=a^gamma, all actual old both-rank log gaps are <= a^(gamma*d0-o(1)) along the chosen scale (q=a^-o(1)). In particular on arbitrarily chosen disjoint actual small cells C_i with c_i<=a^gamma:
* R130's measured g_i(S,z) for ANY real nonempty S subset C_i and retained z is exactly the both-rank gap of the real deletion C_i minus S. Therefore its local Gibbs extremum ell_i is <=C(q a^gamma)^d0/s=a^(gamma*d0-o(1)), since the normalized q_i sums to one and every exp(f_i) is at most exp(g_i/s). Whatever the number, masses, or original adjacency of cells, the sum of c_i min(ell_i,ell_i²) is <=a^(2 gamma*d0-o(1)). There is no polynomially visible local margin at p and a^s grades. This does not claim that every exceedingly tiny Gibbs margin is identically zero.
* For R131, ANY true F_i subset C_i, ANY foreign x outside C_i, and either sign has log gap <= a^(gamma*d0-o(1)). For every fixed A,B and threshold theta>=p^-A a^(Bs), this is <theta eventually. Consequently T=0 EXACTLY in (131.4), regardless of L>=theta and all such physical partitions, and even though the same actual weak required-sign cut has native capacity (132.2) superpolynomially cold.

This is not only the failure to localize an occupied single-component example: it gives uniform failure on ALL small real deletion stocks and both original rank signs. The graph is fixed prime-H-free and has exact symmetric stationarity at a common prior and true rank prices far below the high-price tails excluded in R123. It proves that these particular partial hypotheses cannot force polynomial foreign rank-demand localization or polynomial native width. Thus an argument based simply on old-price smallness or stationarity, even combined with the new exact invoices, cannot finish the hard gate.

## 6. The exact remaining hard assumptions fail, not the conjecture

For (132.1), u_z v_z=1/(q 2^(2l+1)). Hard singleton would require this >=K a^s, K=e^(-xi)p^-xi. The logarithm of the ratio is
    -log q-(2l+1)log2 + s log(2q 5^l)+xi(1+log p),
which tends to minus infinity along the chosen s->0,l>=q². EVERY label violates that floor. Likewise the full original score
    eta=s log(2q5^l)-log q-(2l+1)log2+xi log p <0
eventually, and singleton support at unit weights gives zero score, so the claimed exact full support comparison fails. G has large homogeneous sets of fixed polynomial size, as expected. Actual fixed-prior optimality and pointwise stationarity are not the full optimization of the score. No full-hard-optimizer existence, violation of its proven conditions, or counterexample to EH is claimed.

The construction therefore separates R123's derived high-price tail (which is entirely empty already) from the much stronger unused hard singleton and strict positive full-score constraints. Later work must exploit those stronger assumptions to force a polynomially visible receipt or an altogether different original contradiction; small-old-price local response control alone is a dead end.

## 7. Audit and exact remaining implication

Independent internal proof audit: fixed prime H argument uses the exact vertex-substitution modules and forbids any matching cut of H; no assumption about EH for H is needed. Stable packet law through x genuinely avoids cross matching, including all chosen suffixes, by disjoint actual top-digit sets. The normalized packet loss is paid only once across prefix levels and uses a stated conditional maximum packet law; all F deletions are real, arbitrary, and x remains. Degree, original stationary field, both separate KKT laws, and native arc AND unary budgets are exact. The scale inequalities show failure of hard floor and score explicitly.

Deterministic JS audit of l=1,2 actual lex powers: 260 actual maximum stable/clique packets by recursive construction, 2,400 conditional prefix-loss estimates, 1,000 actual matched stable packet examples with disjoint label sets, all 120 seven-vertex subsets of the l=1 doubled graph tested for complement-P7, and 10 radius/native formula checks. The fixed-H theorem and uniform actual deletion-response bounds are analytical, not extrapolated from finite fixtures. No new Lean or independent worker.

**First remaining implication:** use FULL hard singleton/positive original score and proper comparisons for arbitrary fixed H to force polynomial required-sign native capacity on the specified actual cofiber cut (R62 G(C)/R78 P_b(C)), or an actual strict original rank improvement, now excluding mere price-smallness/old-stationarity forcing of R130–131 polynomial response tests. Narrow-role width OPEN; general EH OPEN.
