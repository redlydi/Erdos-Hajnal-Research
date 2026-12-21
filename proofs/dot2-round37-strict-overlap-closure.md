# Round 37 — exact global variational approach to marked strict overlap

**PARTIAL (final six-worker synthesis).** Original entropy owner and notation of Astra35 and Dot2 Round36 (30915e7). The universal marked strict-overlap implication is not assumed. Six MAX workers pursued independent attacks. The synthesis below identifies the precise remaining gate between real marked incompatibility and full optimization.

## 1. Old-diffuse row centers with common active receiver (AR3)

Use original mu,u,v, p=1/y, active probability pi_i=p m_i theta_i, t=s+xi, lambda=s/xi. From Round36 AM, nu=(s mu+xi pi)/t,
    mu(E)+(1-mu(E))log(1-mu(E)) <= nu(E)
       <= mu(E)(1+log(1/mu(E)))                             (1)
for every physical E, with endpoint convention. The lower bound is >=mu(E)^2/2. RP1 as proved in Round36 yields AR1: for every nonempty proper real T whose excluded original mass is delta, an actual open-row subprobability mixture a on T has true receiver measure
    q_X(x)=p m_x sum_{z in T∩N(x)} a_z 1_{x in T},
    ||q_X-pi||_1 <= E(delta):=2 sqrt(2lambda² delta+2lambda h_delta)+2h_delta+pM,
    h_delta=(t/xi)delta(1+log(1/delta)).
Here discarded singleton-row contributions cost <=pM. If T=V, use the same comparison with eta omitted. Replace E by an increasing upper bound on [0,1] if necessary.

**AR3 theorem.** Given real T with mu(T^c)=delta0, H>=1 and delta0+1/H<1, there is one actual positive open-edge sublaw Gamma on T×T with
    a_z<=H m_z, sum a_z<=1,
    Gamma(z,x)<=p a_z m_x 1_{zx edge},
    Gamma_X<=pi, mass(Gamma)>=1-E(delta0+1/H).             (2)
In particular both endpoints have ordinary polynomial old-mass caps when H is a fixed power of p and delta0 inverse polynomial. This is stronger than disjoint empirical panels in AR2 (those alone did not imply diffuse center marginals).

Proof: take the finite compact convex feasible set of pairs (a,Gamma) satisfying all constraints in (2) EXCEPT a<=H mu. For every extra actual E with mu(E)<=1/H, applying AR1 on T minus E and trimming receiver excess gives an element whose centers avoid E. For any nonnegative physical center price f, the set {f>H E_mu f} has mu-mass <=1/H; there is a feasible a avoiding it, so a dot f<=H E_mu f. If the convex projection of feasible center laws were disjoint from the box [0,Hmu], separation would contradict this inequality: because projected a>=0, negative separator coordinates may be replaced by zero when separating above that downward box. Thus an element of the box is feasible. Alternatively minimize the convex overflow sum(a_i-Hm_i)_+ in the feasible set. At a positive minimizer the set a_i>=Hm_i has mu-mass <=1/H. Move a small distance toward a feasible center law avoiding this whole set; all positive violations strictly shrink, ties do not create new violations, and other coordinates have finite slack. Contradiction. The cap, actual edge support, and receiver submarginal are preserved by convex combinations.

## 2. Nearly original mu receiver and actual motif centers

AR3 initially fits the ACTIVE pi, not mu. A quantitative transfer to the latter follows without a lower atom assumption on pi. Let G={x:pi_x>=p^-A m_x} for any fixed A>0. From (1), applied to E=V minus G,
    mu(E)^2/2 <= nu(E) <= (s/t+(xi/t)p^-A)mu(E),
so mu(G^c)<=2(s/t+p^-A)=o(1).
Reweight the SAME returned edge law by m_x/pi_x on G, setting it zero elsewhere. The receiver becomes a submeasure of mu of total at least
    1-2(s/t+p^-A)-p^A E(delta0+1/H),
and the joint law is pointwise <=p^(1+A)H m_z m_x. Choose T nearfull at sufficiently high fixed power and H sufficiently large fixed power so the last error is o(1) (or retain its explicit expression when the original excluded exponent is fixed). This fits most mu and has honest ordinary projections. No claim of polynomially small error from the O(s/t) term.

For finitely many nearfull domains T_j, first glue their PI receiver sublaws by their pointwise minimum (mass >=1-sum E_j), then apply the same reweighting to the joint common receiver once. For polynomially diffuse center laws and positive mass, trim x with pi_x<p^-A m_x and with retained receiver submass too small relative to m_x. On remaining physical x, each conditional center sublaw has density <=p^O mu. Hence collisions among a fixed number of independently sampled centers CONDITIONAL ON SAME x cost p^O M=o(1); this is not unconditional marginal independence. For several centers in a SINGLE common nearfull domain, a fixed justified internal motif can be imposed on its conditional center law by Astra35 sample replay, paying a fixed inverse power (the law is dominated by polynomial old mu). All individual centers are literally positive to x; all frozen negative guards encoded by that common domain hold. Different prescribed narrow domains or arbitrary cross signs not covered by this argument.

## 3. Global entropy budget for actual conditional neighborhoods

Let X be a real vertex with marginal mu; let Z be any finite context and let rho_z be its conditional true prior on actual support T_z. Write D(T,rho) for the infimum of minus the mean logarithm of the product of feasible stable and clique prices, and Delta(T,rho)=D(T,rho)-sH(rho). Original minimum-order optimum eta=sH(mu)-D(V,mu)+xi log p>0. Since D is an infimum of linear functionals of the prior, it is concave, and D(V,rho_z)=D(T_z,rho_z) (zero prior labels can be ignored). Entropy chain gives
    sum_z P(Z=z) Delta(T_z,rho_z)
                 <= xi log p - eta + s I(X;Z).             (3)
This is a full-owner comparison on one real joint law. A sublaw with X marginal <=mu can be completed using one dummy context carrying its actual missing receiver measure. If the real part is capped by L mu×mu and contexts are actual labels, use reference context law half mu, half dummy: the completed law is capped by 2max(1,L) times the product of that reference law and mu. Thus I(X;Z)<=log(2max(1,L)). For the edge law in §2 this is O(log p) with explicit constants. The dummy context, even if its support is all V, has Delta>=-eta since its own full score is <=eta and log(1/y)>=0. It is not treated as a proper-support contradiction.

If at each real context the actual conditional support splits into nonempty pairwise anticomplete trace cells, with conditional weights w_i, the exact module entropy factorization gives
    Delta(T_z,rho_z)= (1-s)H(w)+sum_i w_i Delta(C_i,rho_i)
                     >=(1-s)H(w)
when T_z is proper. Therefore any such real family under an AR3 receiver decomposition must have conditional average exact trace entropy at most O((xi+s)log p) (include the dummy eta error). This is a genuine simultaneous entropy toll on real frozen-test cells in varying neighborhoods, not a sum of overlapping local rank gains against the wrong prior. The missing step is forcing larger entropy/actual modular coverage from the original marked no-apex condition. A decoder with just one or a few concentrated trace classes need not violate (3).


## 4. Final synthesis: exact original optimizer alternatives

The following new proven statements are given with complete derivations in the companion notes. They use the initial Astra35 full comparisons and Round36 AM/RP, all on the original labels.

**Original price gain (LR and RP-quantile).** Every physical S of polynomial old width has
    alpha(S)omega(S)>=K mu(S)^s exp(c_H/lambda),
and all real source priors <=p^L mu have exact old packet income
    b^LR_L=(1-2s)K p^-Ls exp(c_H/lambda).
The atom buffer for recursive genuine anticomplete splits is log(mu(S)/M)>=C_H/(s lambda). Every feasible two-price pair a',b' on S and every rho<=A mu satisfies
    E_rho log(a'b'/(uv))<=log(1/K)+s log A+s
                          -(1-min(1,A W*))c_H/lambda,
W*=M exp(C_H/(s lambda)). This strengthens full optimization, not solely rooted comparisons. See local-rank-boost and reprice-quantiles.

**Global physical contraction and splitting.** The entropy surplus Delta_C>=xi h/4 for every pwide proper bank (h~c_H lambda^-1 log(1/lambda)) yields MC1 after actual shared deletion, NM1 with non-scalar wrong-sign row charges, and SM1 a real priced fractional splitter flow. The global arbitrary-histories refinement RQ gives
    eta+E[G_j+sum_i rho_j(C_ij)Delta_ij]
                   <= s I(X;J)+xi E log(p y_Qj).
In a common actual channel X~mu all active charges cancel. If each history collapses <=k narrow banks of total average conditional mass W, the RHS is NECESSARILY at least
    t W log(p/k)-t H_bin(W)-xi(1-W).
The exact single-root toll L(g)=2H_bin((1-g)/2)-2(1-g)log2 implies any positive quotient at root mass g requires L(g)<tH_bin(g); this excludes g>=exp(-a/t), fixed a<2log2, late. Thus boosting one or a few narrow banks cannot simply turn the known ES lower bound into a profitable quotient. These are strict usable tests and exact barriers. See variational-contraction-and-splitters, randomized-quotient-budget, active-transport-and-splitter-packing.

**Literal marked geometry.** On the exact real pin diffuse setup of MS, zero three-wing contact implies one b side almost empty after an original-weight rank-critical restriction of relative mass p^-o(1). On a surviving pwide saturated hole, a common local stock has each a nearly constant individually to arbitrary fixed power precision. This is a genuine structural alternative, not a simultaneous exterior apex. In the corrected nearfull return regime PC1 gives a single joint law of mass >=h² p^-H/(65536·31), honoring all projected atom caps and the actual three canonical words (donor-donor bits free). Wrong return alternatives yield true wrong bicliques of arbitrary fixed size under specified true pair caps, not arbitrary mixed signed patterns. See mixed-pin-saturation and atomic-projection-repair.

**Low income.** In t log(t/s)=o(1), exact real edge and nonedge transport with both marginals nu exists at respective caps 4(t/s)nu_x nu_y/max(u_x,u_y) and 4(t/s)nu_x nu_y/max(v_x,v_y). It applies at the indicated hard scale xi=P^-1/2,s=P^-3/4. For three wide disjoint sources there, first-reach mass w=p^-o(1) has t log w→−1. On three literal disjoint first stocks, either a true same-center positive 1,2,2 law (some direct arm), or two actual nearfull trims have old clique packet income >=1/(e-1)-o(1) and opposite-sign matching mass >=2/(e-1)-1-o(1). This does not yield 1,1,1 or all foreign nonedges. See low-income-path-or-rank.

**Marked composition.** If the FULL actual signed skeleton already has raw product density >=p^-D, replacing one role by a justified present h-label motif retains density >=p^{-[(h+1)(D+1)+P_J]}; fixed iteration is allowed. But in any hypothetical original stabilized owner the seven-panel construction gives all proper chord projections around genuine planted P5s without a full 111 chord law in its PREASSIGNED repeated 11 banks. Therefore a universal marked composition argument must use the freedom to choose coherent banks or pay an additional actual joint-sign certificate. See marked-composition-obstruction.

## 5. The precise unproved implication

Attempted chain:
    no canonical J
       -> actual mark/trace failures
       -> compulsory jointly placed old-price splitter conflicts
       -> a true common quotient violating RP1, or actual canonical apex.
The middle placement arrow is NOT proved. SM and hypergraph LP force many true distinguishing triples, but supply their exterior endpoint anywhere, not inside the prescribed marked role. On diffuse pinned stocks MS constrains failure while leaving genuinely saturated cases. PC1 needs corrected exceptions and common nearfull W, not merely width and ordinary error density. Exact global stationarity does not force any of these missing conjunctions. The low-income new path alternative has unprescribed extra edges/nonedges and no proved direct contraction of a two-hop arm. RQ only pays the quotient that genuinely exists, and RB/single-root toll prevent a generic shortcut that boosts a few wings.

Thus we have new exact rank lower bounds, joint transport, quantitative original-price tests and obstructions, but not a theorem that physical incompatibility always violates full optimization. No general strict overlap closure. No universal marked composition. No general EH proof.

[Six-worker results](../notes/dot2-round37-six-agent-results.md) · [Independent audit](../notes/dot2-round37-independent-audit.md) · [Handoff](../notes/dot2-round37-handoff.md)
