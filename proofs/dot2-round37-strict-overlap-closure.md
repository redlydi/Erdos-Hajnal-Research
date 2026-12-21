# Round 37 — exact global variational approach to marked strict overlap

**PARTIAL (interim verified theorem).** Original entropy owner and notation of Astra35 and Dot2 Round36 (30915e7). The universal marked strict-overlap implication is not assumed. Six MAX workers pursue independent attacks; the root begins with a stronger same-owner diffuse row transport and a global entropy test.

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

## 4. Interim scope

AR3 can be used on one actual nearfull negative-guard scope, even after deleting arbitrary polynomially tiny extra center stocks. It cannot force centers into a narrow positive word. No conclusion that (3) is contradicted by arbitrary marked failure has yet been obtained; subsequent sections and the handoff will state the strongest new marked and variational tests explicitly.
