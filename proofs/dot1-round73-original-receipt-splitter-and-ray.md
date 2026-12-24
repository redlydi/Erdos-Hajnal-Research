# R73 — Receipt-indexed original-score splitters and exact two-price rays

**PARTIAL. Strict Overlap OPEN.** R73 was interrupted by a model limit on Dec 23 and resumed on Dec 24. The present arguments are actual finite comparisons on the original graph, not a local replacement optimizer. No unconditional pinned positive receipt or EH proof follows.

Baseline Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9; resumption synchronized Dot2 7fc7e15cbadb621fe0ee36cc5820a04644eda032, Dot3 a88c505c6799948e8a0a248b52f73da02f2a268b, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. In particular Dot3 R102 independently contains the native-hull elimination and a stronger fixed-H gap; R104 independently contains a centered-mask row-deletion argument. Credit these rather than claiming either as new from this round.

## 1. Receipt-indexed variation without samplewise centering

Use Astra R35(1),(2) on the literal old owner: positive probability m, M=max m, y=1/p in a sparse orientation, original feasible u,v both with budget one, s,xi>0, t=s+xi, and old stationary R with E_m R=1. Original score eta>0 and log(uv)=s log m+eta-xi log p+xi(R-1). Every proper induced support has score <=0 for all priors/prices; full owner trials <=eta. Write pi=mR. Assume 0<s<1. Let w be either original price type (stable u or clique v).

Let Q be a nonnegative genuine pair measure between disjoint physical shores, mass g>0, both unaries <=D m. The required sign of its support can be arbitrary; no pair cap assumed. Orient the pairs so that at least g/2 remains and w_a/m_a<=w_z/m_z on the oriented retained receipt, swapping shore names if necessary. Put lambda_az=Q_az w_a/(D m_a) on these pairs, zero elsewhere. Its source marginals <=w_a and target marginals <=w_z by the orientation. With independent fair signs t_a indexed by the actual source labels, set

    f_a=t_a sum_z lambda_az/w_a,
    f_z=-sum_a t_a lambda_az/w_z,

zero off the shores. Thus |f|<=1, E_sign f_i=0. Let V_f=E_sign sum_i m_i f_i^2. By Cauchy on the source shore, V_f >= (g/(2D))^2.

For 0<eps<=1/4 define the genuine homogeneous-packet support

    L_t=max(0, max_K [sum_az t_a lambda_az (1_K(a)-1_K(z))
                                -(1-w(K))/eps]),

where K ranges over old physical w-homogeneous sets on V. Exactly w'=w(1+eps f)/(1+eps L_t) is globally feasible: the displayed definition bounds the sum on each K. Also L_t<=1, since the nonnegative contribution from selected endpoints of any K is <=w(K). If L_t>0, a maximizing actual K has w(K)>1/(1+eps).

For ANY actual sparse open row S, sum_S m_i f_i=sum_a t_a c_a with

    c_a= m_a 1_S(a) lambda_A(a)/w_a
               -sum_{z in S} m_z lambda_az/w_z.
    
Both terms lie in [0,m_a] (for the second use orientation and Q_A<=Dm_a); sum_a|c_a|<=m(S). Thus sum c_a^2<=M/p. The same holds for any original singleton of mass <=1/p. For b>0, Hoeffding via cosh h<=exp(h^2/2) gives failure probability <=h=exp[-b^2/(2pM)] for the event sum_S m f>b/p. Assume (1+eps)pM<=1 so atom rows already safe. Remove from the real graph just those labels whose sparse open row exceeds the bias threshold. Call the removed set E and T=V\E, and put l=1+eps f, r=sum_T m l. Each label is removed with probability <=h, so E_sign m(E), E_sign pi(E)<=h. No union bound in |V|. The retained normalized prior sigma=m l/r has actual radius <=(1+eps b)/(pr) (restricting rows only reduces mass). Retain original other price, and w' as above on T.

For r>0 substitute stationarity into this true score test, multiply by r, use upper bound eta (or 0 if proper). The exact inequality is

    r log(1+eps L_t) >= (1-s)sum_T m l log l
            +xi sum_T m l(R-1)+t r log r
            -xi r log(1+eps b)+eta r 1_{T proper}.            (73.1)

For r=0 all terms are zero, with continuous convention. This accounts for non-centered *individual* masks and for actual removals; only E_sign l=1 is used.

Since l log l-(l-1)>=(l-1)^2/[2(1+eps)], E r<=1, r log r>=r-1, and positive lost KL summands <=(1+eps)log(1+eps)m(E), we get

    (1+eps) eps E L_t >= (1-s)eps^2 V_f/[2(1+eps)]
          -xi log(1+eps b)
          -(1+eps)[(1-s)log(1+eps)+xi+t] h.                 (73.2)

Here the active loss is bounded by (1+eps)pi(E); the lost mass is bounded by (1+eps)m(E). No unbounded log m or log price enters. We dropped the nonnegative proper-support bonus. For fixed or inverse-polynomial eps, g/D>=p^-C, b=eps V_f/100, hard regime s,xi->0 and M<=p^{-(1-o(1))/s}, the exponential error is smaller than every inverse power of p; hence E L_t>=c eps (g/D)^2 with an absolute c>0 eventually. This is a necessary near-saturated **receipt-indexed splitter**, even if all actual active rows span the tangent space. It extends arbitrary singleton-bank masks to signed paired receipt coefficients, not a claim that R104's general deletion technique is new.

A useful complexity corollary: for K put c_K(a)=sum_z lambda_az(1_K(a)-1_K(z)). Then |c_K(a)|<=lambda_A(a)<=w_a and sum_a|c_K(a)|<=w(K)<=1. For a family of near-saturated actual packets, if their c_K vectors have an l1 net of size N and radius d<=E L_t/2, then

    log(N+1) >= (E L_t)^2/(8 max_{a} w_a).                  (73.3)

Indeed L_t<=max(0,max_{w(K)>1/(1+eps)} sum t_a c_K(a)) and net approximation costs d; each representative Rademacher sum has variance proxy <=max_a w_a. Include zero in the net and use the exponential moment bound. This is on the *paired receipt* trace, not arbitrary graph neighborhood VC dimension. It yields no small net from fixed H by itself. A splitter may be localized in the wrong packet exterior.

## 2. Full all-prior two-price ray transfer

On literal nonempty T define the exact upper budget

    B_T(sigma)=s D(sigma||m)+xi log(p y_T(sigma))
                         +xi(1-E_sigma R)-eta 1_{T proper}.

All actual feasible local stable/clique prices a,c satisfy E_sigma log[(a/u)(c/v)]<=B_T(sigma). This follows by substitution in the original comparison, and includes zero limits when needed. For a probability rho on T, let

    K_T(rho)=sup_{sigma supported on supp rho}
                      [B_T(sigma)-D(sigma||rho)].

Then for EVERY actual feasible local clique price c (zero entries allowed),

    e^{-K_T(rho)} rho_i c_i/v_i in R_T(u)
                  =conv{u 1_I: I actual stable subset of T}.       (73.4)

Proof: Gibbs's finite log-sum formula, followed by the above exact comparison, gives log sum rho (a/u)(c/v)<=K_T for every feasible stable a. The nonnegative polar of the true downward-closed stable incidence hull is exactly the set of feasible stable prices. Thus applying the polar test to e^{-K}rho(c/v)/u gives membership; zero entries follow by continuity or restricting to positive support. The roles interchange. Choosing c=v produces one exact old-price ray, not just a KL proximity statement.

Explicitly put

    Z=sum_{i in supp rho} m_i (rho_i/m_i)^{1/(1-s)}
                                   exp[-xi R_i/(1-s)],

nu the normalized summands. Algebra gives

    K_T=(1-s)log Z+xi(1+log p)-eta 1_{proper}
         +sup_sigma {xi log y_T(sigma)-(1-s)D(sigma||nu)}.

The final supremum can be reduced to the finite maximum of singleton two-atom tests and pairs of opposite-sign real open rows (four membership atoms). In fact y=max(max_i sigma_i, max_{j,k}min(sigma(N_+(j)),sigma(N_-(k)))); each test depends only on its partition masses, and conditional KL minimization preserves nu inside each atom. The maxima commute with the finite supremum; handle zero nu atoms by omitting them. For rho<=D m, D>=1, the inequality D(sigma||m)<=D(sigma||rho)+log D and y<=1 give

    e^{-K_T(rho)} >= e^{eta 1proper-xi} p^{-xi} D^{-s}.       (73.5)

No assumption that this mass approaches one. All prices and rank hulls are physical. The ray can be tested using genuine opposite-rank trial prices, but a common physical terminal with additional prescribed signs does not follow from (73.4).

## 3. Relation to new partner work

Dot2 R54.D gives exact balanced two-price minimax for prescribed product multipliers and a common physical opposite-rank packet root. Unlike (73.4), it solves the product-normalization minimax; the ray uses all-prior original comparisons to get a true target hull point for EVERY opposite trial. Neither says the independent packets satisfy any extra marked signs.

Dot3 R133 provides a global fractional overlapping-blocker tariff with tiny total error and an odds-veto at cost s rather than t under explicit scale hypotheses. This improves the same-record deletion ledger, but neither its exit nor the splitters above are localized to the original named bank. R72's low-marker direct-positive receipt remains the first gap. No claim of original score violation follows just from a positive splitter support: (73.2) is a lower bound REQUIRED by maximality, not a violation.

## 4. A true capped ray portfolio on the named lower-marker cut

Fix one actual R71/R72 funded x; use its already designated disjoint marker bank B and safe-neighbor stock S, with marker probability sigma. Let b_i=u_i Pr(i in I) be a true stable source portfolio supported B, with b_i<=L_B sigma_i, mass b. Fix a probability rho positive on S, k=exp(-K_S(rho)), and clipping factor P>=1. Define the finite LP

    A_P=max sum_z r_z
       subject to 0<=r_z<=P m_z,
       sum_{z in C} v_z r_z/(k rho_z)<=1 for EVERY actual clique C in S.

By (73.4) each feasible r is a TRUE old-u stable incidence: use actual clique price c_z=v_z r_z/(k rho_z). Draw its genuine S packet independently of I. For each b-label the chance of hitting a conflicting retained S label is <=P min(1,sum_{z in S∩N(b)}m_z/u_z). Deleting hit b-labels gives a genuine stable union. Consequently the R72 actual scalar satisfies

    T_x=E_{b~sigma} min(1,sum_{z in S∩N(b)}m_z/u_z)
                       >= [b+A_P-1]_+/(L_B P).            (73.6)

The exact LP dual is

    A_P=min_{lambda_C>=0} [sum_C lambda_C
       +P sum_{z in S}m_z [1-v_z sum_{C contains z}lambda_C/(k rho_z)]_+].

This is a fractional cover by actual cliques rather than an abstract old-price proxy. Cold forces its cost <=1-b+L_B P T_x for every chosen rho and P, with b from an actual source packet. If the upper coordinate caps are dropped, A_infty=k/r_v(rho), with r_v(rho)=max{a:a rho in R_S(v)}, by the exact incidence-polar dual. Thus if rho is the normalized incidence of a near-unit *old clique* portfolio on S, mass a, its available amplification is at most 1/a. A near-unit opposite receiver alone does not force sufficient old stable income when k is small. This identifies a precise limitation of trying to apply the R54 common opposite-root result to the original named cut.

For completeness the exact optimal ray valid for ALL feasible c at given rho is
    [max_{a,c feasible} sum_z rho_z a_z c_z/(u_z v_z)]^-1,
by the same polar test. It is at least k, not necessarily equal to k. The scalar cut remains open because the given original score inequalities do not force b+A_P>1 by a polynomial amount at paid P on the same history.

### Opposite-price optimized ray (stronger exact scalar bound)

For T and probability tau, put G_w(sigma)=max feasible price ratio E_sigma log(w'/w) for the corresponding rank. The true ray r_w(tau)=max{a:a tau in R_T(w)} satisfies

    -log r_w(tau)=sup_{sigma<<tau}[G_w(sigma)-D(sigma||tau)].

This is precisely the Gibbs formula applied to the incidence polar, with the two suprema commuting. Since G_u+G_v<=B_T at every SAME prior,

    exp(-sup_{sigma<<tau}[B_T(sigma)-G_v(sigma)-D(sigma||tau)]) tau
                                                    belongs to R_T(u).    (73.7)

The opposite local price is optimized for the dual prior, not chosen independently in a claimed physical joint law. The supremum decomposes into the same finite actual radius branches as above: on each branch xi log(singleton mass or min(two row masses)) is concave, (s-1)D is concave, and -G_v is concave. This is a finite family of concave maximizations on literal T, and improves the fixed trial bound when the opposite budgets vary across different priors. Still no proof of a near-unit ray for arbitrary actual median history.

## 5. Pointwise common opposite-rank packet alignment

A stronger physical joint ray is available, distinct from R54.D's aggregate affinity. Let C be the compact downward-closed convex corner of all h>=0 on T satisfying h_z<=sqrt(r_z t_z) for SOME pair r∈R_T(u), t∈R_T(v). Convexity follows from concavity of the geometric mean in its two nonnegative arguments coordinatewise. For each probability sigma, its exact entropy distance to C equals (G_u(sigma)+G_v(sigma))/2: minimize by using the largest h for each pair and independently minimizing the two KL sums. It is at most B_T(sigma)/2. The same Gibbs and nonnegative polar proof as in (73.7), now applied to C, gives one pair of true old incidences with

    sqrt(r_z t_z)>=a tau_z for EVERY physical z∈T,
    a=exp[-sup_{sigma<<tau}(B_T(sigma)/2-D(sigma||tau))].    (73.8a)

No independent optimization of separately chosen roots. For 0<e<1 let k=e a²/2. Wherever r_z<k tau_z, t_z>2tau_z/e; since |t|<=1, the exceptional tau mass is <=e/2. The symmetric exception is <=e/2. Thus on one actual W⊂T, tau(W)>=1-e, both incidences dominate k tau|W (unnormalized restriction). Downward closure gives exact common old marginals by thinning true packets. Alternatively choose a common root with mass k tau_z on W and draw each actual packet conditionally containing that SAME z. Either unrooted packet marginal is dominated by its original law, since for a deterministic stable I the root factors sum at most sum_{z∈I} r_z/Pr(z∈I)=u(I)<=1, and similarly for cliques. The two actual packets intersect at exactly z. This pays common rooting on all tau-large stocks at once, with explicit magnitude. For tau<=D m the bound a²>=exp(eta 1proper-xi)p^-xi D^-s follows directly by subtracting 2D(sigma||tau) in the supremum. This gives a common physical root and price cap; extra named marker signs and positive contact between designated shores still require proof.

## 6. Paired-mask strengthening of §1

The sign pair f,-f cancels the first-order active and unnormalized total-mass contributions BEFORE expectation. Write V_A=sum_a Q_A(a)^2/(D² m_a), for the oriented retained receipt, so V_f>=V_A>=(g/(2D))² even for each fixed mask. Let E_+,E_- be the two actual deleted center sets, r_+,r_- their retained raw totals, and L_+,L_- their original splitter supports. Add (73.1) for the two trials. The elementary identity (1+z)log(1+z)+(1-z)log(1-z)>=z² for |z|<1 follows by its second derivative >=2. Since full raw totals sum to two and original active term sums to zero,
    (1+eps)eps(L_++L_-) >= (1-s)eps² V_A
      -2xi(1+eps)eps b
      -(1+eps){[(1-s)log(1+eps)+t]sum_pm m(E_pm)
                         +xi sum_pm pi(E_pm)}.              (73.9a)
We use r_pm<=1+eps in this deterministic bound; no assumption of centered individual masks. Suppose eps<=1/4,s<=1/2,t<=1, b=eps V_A/64. If sum_pm (m+pi)(E_pm)<=eps² V_A/16, the right side is at least eps² V_A/4 (direct substitution), and one of the two L values is >=eps V_A/10. Thus for almost every mask in the hard regime some genuine old near-saturated packet has ABSOLUTE receipt trace >=eps V_A/10. The probability of failure is at most 64 exp[-b²/(2pM)]/(eps² V_A) by Markov. Even an arbitrary specified sign assignment on a real set P of source endpoints with m(P)<=b/(2p) is admissible: per-row deterministic bias is <=m(P), and for the remaining signs the same argument gives the tail exp[-b²/(8pM)]. This is stronger than an average supremum under independent signs, not a simultaneous compatibility theorem for all packets and signs.

Finite reduced no-go for interpreting contrast as native receipt: use Dot3 R132's actual doubled lexicographic C5 matching model, with Q uniform on matching arcs of its two shores. The audit worker independently checked the bottom-level sign maximum (two disjoint allowed adjacent or nonadjacent pairs) has expectation 3/4. The actual saturated clique can choose the better bottom pair of disjoint allowed pairs at each surviving C5 node; the actual stable packets choose disjoint allowable top digits on the two matched shores, and better bottom nonadjacent pair in each branch. This gives expected contrast at least 3/8 for each respective rank with the price normalization of R132; nevertheless the native cut is superpolynomially cold in that fixed-H fixture. See the accompanying audit for parameter scope. It fails the full hard optimizer hypotheses, so does not refute the actual target.
