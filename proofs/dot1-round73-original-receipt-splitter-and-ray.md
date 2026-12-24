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

## 7. Fixed-H rebate at the actual extremizing Gibbs posterior

Import Dot2 R50.B with its true hard asymptotic assumptions, fixed forbidden H, and explicit rebate Gamma_H=(1-1/n)xi L_H-s log n/n from its BNSS fingerprint (notation n,L_H as there). It holds for every actual proper T with probability sigma<=p^A m^{1-ds} for fixed A,d and all feasible old-carrier trial prices. It bounds G_u(sigma)+G_v(sigma) by
    C_H+sD(sigma||m)-xi E_sigma R,
    C_H=xi(1+log p)-eta-Gamma_H.
It is NOT a bound proved on all arbitrary dual priors.

For a prescribed paid tau<=p^A m^{1-ds} on proper T, consider any feasible true trial a,c and F=(a/u)(c/v). At L=E_tau F>=1 the unique actual Gibbs posterior sigma=tau F/L is paid: a,c<=1, hard floor uv>=K m^s, hence sigma<=p^A K^-1 m^{1-(d+1)s}. The factor K^-1<=p eventually, and the R50.B threshold therefore applies with fixed enlarged exponents. Boundary components vanish or are treated by actual support. Since old restricted u,v are feasible, the maximum L over true prices is at least one, so ignoring L<1 loses no maximizer. Gibbs and R50.B yield
    log max_{a,c} E_tau F
       <= C_H+(1-s)log sum_z m_z(tau_z/m_z)^{1/(1-s)}
                                           exp[-xi R_z/(1-s)].        (73.10a)
The same calculation assumes no unchecked bound on a postselected variational sigma. By the exact polar, this raises the uniform ray factor in §4 by the actual rebate whenever it dominates the older bound. For ordinary tau<=D m the RHS is at most C_H+s log D (use D(sigma||m)<=D(sigma||tau)+log D); in particular the eligible flat old ray mass can be taken as exp(-C_H)D^-s, or min(1,that) if writing a stand-alone sufficient estimate.

For the geometric corner of §5 the exact radial inverse is
    radial_C(tau)^-1=max_{a,c actual feasible} E_tau sqrt((a/u)(c/v)).
Indeed its entropy dual is (G_u+G_v)/2, and the two feasible price suprema commute with the Gibbs supremum. Equivalently a feasible nonnegative corner polar test f obeys f_z<=1/sqrt(u_z v_z) by the true singleton test; f=1 feasible by Cauchy. The maximizing Gibbs posterior is again genuinely paid, now with exponent d+1/2. Apply R50.B to it to obtain one actual pair of true incidences with pointwise product
    r_z t_z>=a_H² tau_z²,
    a_H²>= exp(-C_H) [sum_z m_z(tau_z/m_z)^{2/(2-s)}
                               exp(-xi R_z/(2-s))]^(-(2-s)).         (73.11a)
Thus one shared physical opposite-packet root on all but e of tau has original weighted mass density >= e a_H²/2. This gets the fixed-H static rebate in an actual joint-incidence lower bound, rather than applying the rebate unconditionally to an unpaid Gibbs dual. No assumption of equal atom grades. However if xi log p dominates Gamma_H and source/target stable income is small, this does not force the named-cut surplus in (73.6).

### Lossless cap-two old packet incomes from the geometric ray
If the pointwise product above holds, with 0<a<=1, let r'=min(r,2tau) coordinatewise. It is an actual old stable incidence by downward closure. Let H_r={r>2tau}, q=tau(H_r). On the complementary real stock Cauchy gives sum_{H_r^c}r >= a²(1-q)²/sum_{H_r^c}t >=a²(1-q)², with zero-mass convention. On H_r the clipped mass is 2q. Therefore |r'|>=2q+a²(1-q)²>=a². The same holds for t'=min(t,2tau) independently. This is actual clipping at original prices and loses no product-ray lower mass (as opposed to the separate-price Jensen loss under cap 2).

On two actual disjoint B,S with chosen priors sigma,tau=m_S, using each geometric ray and two independent stable packets gives
    T_x >= (m(S)/4)[a_B²+a_S²-1]_+,
    n_native(B,S)>= [a_B²+a_S²-1]_+/4.
First delete hit B vertices, each S hit probability <=(2/m(S))min(1,sum m_z/u_z), source incidence<=2sigma. For the second use actual old-native mincut then delete the cheaper endpoints of remaining true conflicts; unary deletions cost <=2 and pair cost <=4 times their original bills, so total <=4 n. Both inequalities preserve the exact named banks. The cap-two improvement removes a clipping error but still needs a positive sum-of-incomes margin.

## 8. Uniform hereditary surcharges from a true cold cut

Let tau be the paid actual probability on T, D>=1. Optimize both genuine old packet incidences jointly via the compact convex corner C of §5:
    A_T(D)=max_{r∈R_T(u),t∈R_T(v)} sum_z min(D tau_z,sqrt(r_z t_z)).
If r'=min(r,2D tau), let q=sum_{r>2D tau} min(D tau,sqrt(rt)). On this actual stock clipped mass >=2q; on the complement Cauchy gives sum r >=(A_T-q)^2 (the opposite t mass <=1). Thus |r'|>=2q+(A_T-q)^2>=A_T² since A_T<=1; similarly for t'. These are two literal old-price packet laws with caps 2D tau. On actual B,S the original mincut/expected old conflict payment proves
    A_B(D_B)^2+A_S(D_S)^2<=1+4D_BD_S n_native(B,S)          (73.12a)
if n is the positive native flow (use the actual stable packets); same bound for the negative native flow using the actual clique packets. One-sided scalar T_x version replaces n by T_x/m(S) for tau=m_S, using direct hit estimates as above.

The joint concave objective has the exact convex dual
    A_T(D)=min_{0<=f<=1} [ h_C(f)+D E_tau(1-f) ],
    h_C(f)=max_{r,t}sum_z f_z sqrt(r_z t_z).
This follows from min(a,b)=min_{0<=f<=1} f a+(1-f)b and finite convex minimax over the genuine corner, not over nonlinear packet pairs. Choose a minimizing f and T'={f>=1-e}, e∈(0,1). Then tau(T')>=1-1/(De), and h_C(1_T')<=A_T(D)/(1-e). The latter is exactly the maximum paired old mass affinity on T' (project real packets, or extend real T' packets by their literal inclusion). By Dot2 R54.D's genuine minimax with prescribed product multiplier 1, the least combined stable/clique normalization on T' equals h_C(1_T')². Thus there exist ACTUAL feasible local normalized prices a,c on T' with
    a_z c_z >= u_z v_z (1-e)^2/A_T(D)^2 for EVERY z∈T'.      (73.13a)
The minimizer exists in finite log coordinates after equalizing budgets, as in R54.D, since old prices are positive and singletons constrain both directions. This is uniform product improvement, not an expectation that changes with a later prior. If A_T/(1-e)>1 we simply get a negative claimed gain, not a contradiction.

On two cold banks let g_T=log[(1-e)^2/A_T(D_T)^2]. Equations (73.12a),(73.13a) give
    e^{-g_B}+e^{-g_S}<=(1+4D_B D_S n)/(1-e)^2.
For polynomially paid D, small e, and supercold native n, at least one genuine almost-full bank admits product increase by 2-o(1) EVERYWHERE. The same two normalized local prices restricted to ANY actual nonempty U⊂T' are feasible and satisfy the same uniform product inequality. Therefore for EVERY prior sigma on U, original proper comparison forces B_U(sigma)>=g_T. In particular with sigma=m_U,
    y_U(m_U)>=p^-1 exp[(eta+g_T-xi)/xi] m(U)^lambda,
dropping favorable actual activity only. This is hereditary rank and density inflation on the physical trimmed bank; it does not assert global feasibility of those inflated local prices. This increases the strength of the cold-cut obstruction beyond a single conditional average gain. Both original rank prices and every later actual restriction are accounted.

A truly nested hierarchy would now suffice: if each improved parent contains a literal paid cold cut into two disjoint children, apply the geometric-corner argument to its actual feasible parent prices (no full-optimizer property is used in the cap-two gluing or minimax). On the chosen high-g physical child replace each price by half old-parent plus half actual normalized trial, feasible there. Each price >=old-parent/2 and product >=old product ((1+exp(g/2))/2)^2 by AM–GM. Thus constant g near log 2 yields a constant log product gain per stage while native caps at depth j increase by at most 2^j compared to original ones. After k=O(xi log p) = o(log p) stages even that factor is subpower. If a surviving leaf has width >=p^-C, all these pointwise gains accumulate on that actual leaf; original proper comparison and R50.B at its actual m_leaf cap them by xi(log p+1)-eta-Gamma_H+Cs log p (drop favorable activity). A longer hierarchy, with sufficiently cold true cuts at all stages and the measured leaf width, gives an actual strict positive original comparison. This is an exact conditional recursion, not a proof of the required hierarchy. R72's many receiver arms share the same source B and are not nested children of it; after restriction to B one CANNOT rerun against the original exterior S_x without paying a new global feasibility argument. That is the remaining composition gap.

Quantified nested version: assume a predefined full binary tree of genuine nested partitions, all leaves of original mass>=p^-C, depth k=O(t log p+1), and EVERY original sibling cut has native capacity superpolynomially small in at least one sign at its actual original conditional priors, uniformly in nodes. Choose D=p^{C+3}, e=p^-1. Actual trimming along chosen branch costs <=p^{-C-2} per level in original mass, so at every future descendant reconditioning multiplies the old conditional densities by 1+o(1), uniformly. Let theta=exp[-min(t^{-1/2},sqrt(log p))]. Mix each improved price with fraction theta of inherited price instead of half. After j levels every retained price>=theta^j old, and theta^{-k}=p^{o(1)} since k=O(t log p+1). The actual new native flow on each trimmed sibling cut is <=(1+o(1))² theta^{-k} times the original cut capacity: scale its unaries back and use the exact true pointwise cap inequality. Thus it remains supercold to the geometric test at the chosen D,e. One actual child at each step obtains g>=log 2-o(1) from (73.12a)-(73.13a), and the mixed price product gain is at least [theta+(1-theta)e^{g/2}]² by AM–GM. It tends to 2. At the final real leaf of m>=p^-C(1-o(1)), original R50.B at its actual conditioned m gives
    k(log 2-o(1)) <= xi(log p+1)-eta-Gamma_H+Cs log p+o(1).
Longer such a tree within the specified depth scale is impossible under the full original optimizer. Non-nested repeated cuts sharing one old bank, and conditional laws not preserving actual descendant width, do not satisfy these hypotheses.

## 9. Original-price reset and laminar Kraft bound: polynomial-depth combs

The preceding nested proof need not accumulate its price floor by depth. Stronger: consider ANY actual finite binary laminar tree, both sibling stocks disjoint literal subsets of their parent and all leaves original width>=p^-C, fixed C. They need not be balanced or exhaust their parent. The root is a true physical stock (possibly V); there are at most p^C leaves and maximum depth L<=p^C (contract unary levels). Suppose each sibling cut has true original native capacity superpolynomially small uniformly in the actual nodes, in at least one sign. All node priors are originally normalized restrictions of m. Choose theta=e=p^{-C-3}, D=p^{4C+10}. Begin with original feasible prices. Apply §8 cap and reciprocal-product test on the two actual sibling stocks with the current inherited prices after ancestral trims. Each child loses at most 1/(D e) original ordinary mass in its actual dual trim. Along a path this costs <=L/(D e)<<p^-C; normalize old priors after trims by factors 1+O(p^-C-7). At every node maintain price floor >=theta times ORIGINAL u,v: after a trial a,c on the actual child, set its new prices to (1-theta)(a,c)+theta(u,v)|child, genuine feasible. If parent product>=G_parent uv pointwise, child product>=G_parent(1-theta)^2 uv/Z_child, where Z_child=h_C(1_trimmed child)^2 relative to the parent prices. Thus lower floor costs ONLY theta^-1, not theta^-depth. The new true native cut capacity is <=(1+o(1))² theta^-1 times its original cold cut by scaling exact unaries and actual pair caps. No full local optimizer assumption. With both actual children and their independent cap tests,
    Z_0+Z_1 <= [1+4D² theta^-1(1+o(1)) n_old]/(1-e)^2.
All losses uniform. Define true scalar share P_leaf=product_{path} Z_child/(1-theta)^2. The total child share multiplier is <=1+o(1/L) at every node since L theta,L e→0 and old capacities supercold at fixed powers. By induction on the literal finite tree (unused remainders harmless),
    sum_leaves P_leaf <=1+o(1).                              (73.18)
And final actual leaf feasible price product >=uv/P_leaf at EVERY retained label. Its real mass w'_leaf equals original leaf mass w_leaf(1-o(1)) uniformly. The original proper conditional-prior score bound and R50.B at that same paid actual m_leaf give
    P_leaf >= max{ exp(eta-xi)(w'_leaf)^t,
                   exp(eta+Gamma_H-xi)p^-xi (w'_leaf)^s }.
(One may keep favorable xi E_{m_leaf}R.) Thus necessarily
    sum_leaves max{exp(eta-xi) w_leaf^t,
                   exp(eta+Gamma_H-xi)p^-xi w_leaf^s} <=1+o(1).   (73.19)
For a nontrivial tree the leaves are actual proper supports; if starting at a proper stock root the original trial on it is still feasible, same proof. The quantified leaf count is <=(1+o)exp[xi log p-Gamma_H+Cs log p+xi-eta]=p^{o(1)} when t→0. This now rules out even a long skew comb of polynomially many genuine cold leaves without depth-uniform per-level width: only fixed original leaf width, actual hierarchy, and cold true sibling cuts required. It does NOT prove that R72's many physical arms or repeated named B--S_x cut can be arranged into this laminar tree (especially cut coverage, price floors and actual parent/child inclusion); that is the concrete outstanding extraction task.

Keeping the one actual remainder also yields a global coverage-sensitive version independent of the static rebate. Let all proper surviving leaves have total width W, q_i=w'_i/W, and let E be their actual full complement, omit it if empty. For true local gain G_i evaluated at actual conditional old prior, G_i>=-log P_i. The exact original partition comparison (active terms cancel once) gives eta+sum w'_i G_i+m(E)G_E<=t H((w'_i),1-W), with G_E>=0. Gibbs on the true scalar shares implies sum -w'_i log P_i>=W[H(q)-log sum P_i]. Combining exactly,
    eta+(1-t)W H(q)<=t h_2(W)+W log sum P_i.                 (73.20)
In particular a genuinely nearly whole-owner many-leaf cold tree is impossible even without the fingerprint rebate. For a partition of the whole graph into two broad ordinary banks, choose theta,e,D so total trim and share errors o(p^-C) when both widths>=p^-C, and H(q)≥Ω(p^-C); either actual sign's supercold unit-native cut contradicts (73.20). The narrow original B+S_x covers only a small fraction of V, and this remainder term can absorb its gain. Never omit it in a localized argument.

### Hereditary terminal decomposition at fixed precision
This tree need not be supplied ahead of time to get a structural theorem. On ANY actual nonempty U of width>=zeta=p^-C, recursively split a current actual block by any covering partition into two original widths >=zeta if one of its original signed unit-native capacities is <=tau=p^{-(10C+26)}. Stop if none. The finite tree has at most p^C leaves, depth<=p^C, all leaves actual width>=zeta. In the proof above D² theta^-1 tau=p^{-(C+3)} at the chosen fixed power scales, enough for total Kraft error O(p^-3). Thus there is an actual disjoint terminal decomposition of U, with at most (1+o)e^{xi-eta-Gamma_H}p^{Cs+xi}=p^o leaves (the trivial one-leaf case needs no comparison if U=V). Each leaf has the **original** property that every covering split into two actual widths>=zeta has BOTH signed native capacities>tau. Its own normalized priors and original prices are used in that statement, not the intermediate improved ones. For proper U all terminal leaves participate in (73.19)-(73.20); if U=V and nontrivial decomposition the same holds. For fixed ordinary lower width of U, (73.20) bounds its terminal conditional entropy by O(t)+o(1) and thus forces a dominant block. For U of polynomial small width, (73.19) is useful even though the complement entropy/width can be large. This is a true general hereditary decomposition necessary for the hard owner, not a local hard-optimizer transfer. It is not a one-hop expansion between arbitrary noncovering subsets of a block: outside mediators inside the same block can pay every covering cut, as the named median gate illustrates.

## 10. Simultaneous old price tail on ordinary-paid labels
Write M=max m, K0=e^-xi p^-xi, choose w either old price and threshold h in (0,1], k=floor(1/h) with s k<1. On actual labels of m in (b/2,b] and w>=h there is no homogeneous set of w-type of size k+1, and no homogeneous set of opposite type of size >r=K0^-1(2/b)^s, by old singleton floor for the other price and its true budget. Elementary Ramsey R(k+1,floor r+1)<=binom(k+floor r,k) bounds actual bin count by <=(k+1)r^k (bound the product (r+i)/i by r^k product(1+1/i), r>=1). Sum dyadic true bin masses to obtain
    m{w>=h} <= (k+1)(2^s/K0)^k M^{1-sk}/(1-2^{-(1-sk)}).
In the hard regime for fixed e>0 and h=s/(1-e), this is M^{e-o(1)} because log(K0^-k)=O(xi log p/s)=o(log(1/M)) and log(k+1) is negligible there. Hence both original prices are <=(1+o(1))s in the ordinary-mass sense E_m w<= (1+o(1))s, by taking fixed e→0 after the hard limit; any actual polynomially ordinary-dominated prior has the same exceptional tail bound, not a uniform pointwise bound on every atom. This can remove equal-label terms from genuine rooted packet replays. It does not imply a polynomial bound on inverse prices or on the actual conditional private-donor tariffs.

### Simpler exact full-cover two-bank entropy test (independent check of coverage limitation)
For real V=B⊔S, w=min(m(B),m(S))>0, h=h_2(w), t<=1/2, in either sign choose actual local old stable/clique incidence minimizing KL at its local conditioned old prior. Clip at D_i>=1; true old income >=exp(-G_i-1/(e_math D_i)) by log-tail and Jensen as in R50. Independent real packets and actual wrong-sign native mincut give sum clipped incomes <=1+D_B D_S n. Weighted logsum and original proper partition bound (total two-rank G may only increase) therefore yield
    log(1+D_B D_S n)>=(1-t)h+eta-w/(e_math D_B)-(1-w)/(e_math D_S).
Take D_B=1 on smaller stock, D_S=4/h. Since h>=2 log2*w, clipping penalty <=h[1/(2e_math log2)+1/(4e_math)]<.36 h; RHS>=.14h. As log(1+z)<=z, n>=.14 h²/4>=h²/32. Same original normalized priors, both signs separately. This establishes robust covering-cut expansion directly; the narrow named B,S do NOT cover the original owner. More generally with W=m(B∪S), q=m(B)/W, actual remainder E, the identical calculation and exact partition comparison give
    W log(1+D_BD_S n)>=eta+m(E)G_E+(1-t)W h_2(q)-t h_2(W)
                      -W[q/(e_math D_B)+(1-q)/(e_math D_S)].
Use true total rank gain G_E on the one actual remainder, zero for empty. This exhibits quantitatively the unpaid exterior term at width O(1/p).
