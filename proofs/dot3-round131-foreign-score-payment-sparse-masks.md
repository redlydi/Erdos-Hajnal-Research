# Round 131 — Foreign simultaneous rank-payment by sparse compensated masks

**PARTIAL / Narrow-role width OPEN.** R130 controlled each physical cell's partial deletion rank credits on that cell, but did not pay rank gains in other cells or on the exterior. This round proves a genuinely pooled FOREIGN rank-response inequality: disjoint small actual deletion groups can impose rank loss on the same exterior labels, and all their above-threshold log demands are paid simultaneously at the original entropy deletion tariff, without paying the active field xi pi separately for each group. The mechanism is not an unsupported summation of old gains: rare independent actual deletion choices and a true saturated-packet counting bound control repeated usage of each exterior label. No assumption of small connected components of the cross-cut graph, grade equality, or independence of graph signs. Fixed-H forcing of enough such demand remains OPEN.

Synced HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 eefd7af810bdaae3289410563a9b04e897b14aa2, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R114 actual old price upgrade and fixed-deletion Hall, R118 conditional original radius comparison, R129 small-cell radius tail, R130 unbiased compensation. No new agents or Lean.

## 1. Literal foreign responses to single real deletions

Use exactly one full original optimizer, original probability m>0, feasible original homogeneous prices u,v, eta>0, s,xi>0, t=s+xi<=1, y=1/p in the chosen sparse orientation, original stationary field R=pi/m, E_mR=1. Original atom/open rows have mass <=y. As before
    eta = sH(m)+E_m log(uv)+xi log p,
    log(uv)=s log m+eta-xi(log p+1)+xi R.
Every actual induced support at any normalized prior and feasible prices has score <=eta (proper supports even <=0; we do not need that stronger rebate). Both old price optima at m are separately exact; in particular each actual label lies in an actual old saturated packet for each rank. This follows by the original KKT law w_x Pr(x in J)=m_x, w=u,v. No new owner is used.

Take ANY disjoint nonempty actual cells C_i, c_i=m(C_i), b=max c_i, and for each choose an actual deletion F_i subset C_i with r_i=m(F_i)/c_i in [0,1/2]. Fix L>=theta>0. For every original label x OUTSIDE C_i and each w=u,v, define the actual foreign deletion log-gap
    g_i^w(x)=-log max{w(J): x in J subset V minus F_i,
                                J actual w-homogeneous}.
This is the original rank response to deleting exactly F_i, with no restriction on the other original cells. Put
    d_i^w(x)=1-exp(-g_i^w(x)).
These are nonnegative, finite actual quantities (the singleton x is available). All F_i are real vertices, no edited edge or virtual receiver occurs.

**Lemma 131.1 (saturated incidence count).**
For any original x,w,
    sum_{i:x outside C_i} d_i^w(x) <= 1.              (131.1)
In particular the number N_x^w(h) of such i with g_i^w(x)>h is <=1/(1-exp(-h)) for all h>0.

Proof. Choose one true original saturated w-packet J containing x, w(J)=1. For each i with x outside C_i, J minus F_i is a true packet containing x on the actual support V minus F_i, so
    w(J minus F_i)<=exp(-g_i^w(x)),
    w(J intersect F_i)>=d_i^w(x).
The F_i are disjoint, hence their packet intersections are disjoint, proving (131.1). The count follows since each demand above h is strictly bigger than 1-exp(-h). The same old packet pays all deletions at once in this counting argument. QED.

The bound does NOT say the log gaps add as actual rank gains; in general log gaps can be much larger than d_i. We next obtain a valid averaging inequality rather than directly adding them.

## 2. Sparse independent actual deletions and capped foreign gain

Let 0<epsilon<=min(1/4,1-exp(-theta)). In each actual C_i use q_i=m|C_i/c_i. With probability epsilon omit F_i and place the normalized subset prior nu_i=q_i|S_i/(1-r_i), S_i=C_i minus F_i. With probability 1-epsilon use the actual full-cell compensating prior
    nu_i^0=(q_i-epsilon nu_i)/(1-epsilon).
(For F_i empty the two choices agree.) It is positive, nu_i^0/q_i in [1/2,2]; all retained ratios in either branch are in [1/2,2]. The mixture exactly equals q_i and preserves cell mass c_i in every outcome. Choose all these actual cell branches independently, raw mass rho=c_i times chosen prior in C_i, original unchanged m elsewhere. Thus rho is a probability in EVERY outcome and is unbiased. We assert no independent endpoint selection inside cells or graph sign independence.

Let B_i denote the Bernoulli event that F_i is selected for deletion. For x,w use the foreign credit functional
    Y_x^w=max_{i:x outside C_i, B_i=1} min(L,g_i^w(x)),
with empty maximum zero. Any globally retained x after ALL these chosen deletions (and any extra actual deletions) has true old compatible rank-through-x >= w_x and at most exp(-Y_x^w). Indeed its retained support is a subset of V minus F_i for every selected i. The two ranks may be paid simultaneously; the maximum ensures shared received gains are not counted twice within a rank.

For h in [theta,L], the event Y_x^w>h is that at least one of N=N_x^w(h) independent Bernoulli foreign choices succeeds. Bonferroni or the direct binomial bound gives
    Pr(Y_x^w>h)=1-(1-epsilon)^N
       >= epsilon N - epsilon^2 N(N-1)/2
       >= epsilon c_theta N,
    c_theta=1-epsilon/[2(1-exp(-theta))]>=1/2.
Integrating h from theta to L,
    E Y_x^w >= epsilon c_theta sum_{i:x outside C_i}
                               [min(L,g_i^w(x))-theta]_+. (131.2)
The raw rho_x is determined only by x's own cell choice or is constant exterior; it is INDEPENDENT of the foreign choices that determine Y_x^w. Thus E rho_x Y_x^w=m_x E Y_x^w. This is independence of explicit randomized physical deletion groups chosen by us, not an independence assumption on certificates.

Define the total above-threshold demand
    T=sum_x m_x sum_{w=u,v} sum_{i:x outside C_i}
                             [min(L,g_i^w(x))-theta]_+.
Equations (131.1)–(131.2) justify compressing all reused foreign labels into just ONE actual credit per label per rank in each mask, with expectation at least epsilon c_theta T. No assumption about a bound on the number of cells; large reuse at very small gaps is explicitly removed by theta.

## 3. Exact original entropy and radius ledger

The expected relative entropy of the whole true prior is the sum of cell expenses. Per cell D(nu_i||q_i)=log(1/(1-r_i)). The chi-square bound for the compensated branch gives
    (1-epsilon)D(nu_i^0||q_i)
       <= epsilon^2 r_i/[(1-epsilon)(1-r_i)] <=3 epsilon^2 r_i.
Let
    D_F=sum_i m(F_i),
    E_F=sum_i c_i log(c_i/m(S_i)).
Thus
    E D(rho||m) <= epsilon E_F+3 epsilon^2 D_F.         (131.3)
This is the full entropy bill, inclusive of restoring the mass of unchosen deletions. It is not a sum of normalized local priors on different owners.

Fix 0<delta<=1, b<=delta y/2, beta=exp[-delta^2 y/(16b)]. R129's actual conditional row argument applies verbatim because the raw cell mass is exactly c_i in every outcome and choices across disjoint cells are independent. For clarity an original binary row has independent cell contributions in [0,c_i], with variance sum <=b y and mean <=y. Conditioning on any retained label, first fix its actual cell outcome; the mean shift is <=b, other choices are unchanged; Bernstein at deviation >=delta y/2 gives conditional tail <=beta. Delete each physically retained center failing its old atom or sparse row raw cap (1+delta)y. Denote the actual support A and raw mass r=rho(A). Its actual radius at normalized retained prior <=(1+delta)y/r if r>0. Expected removed raw mass d and old stationary mass d_R obey d,d_R<=2beta. Omitted labels from F_i already have zero raw mass, so none of their old active mass is spuriously charged as an additional deterministic deletion.

For retained z use the TRUE original price upgrade w'_z=w_z/R_A^w(z), w=u,v, where R_A^w(z) is the original maximum w-packet weight on A through z. Every actual homogeneous packet J has R_A^w(z)>=w(J) for all z in J, proving both price feasibilities simultaneously. Its raw log-price gain G_rho on A has lower bound
    E G_rho >= epsilon c_theta T-4 beta L.
Indeed the pre-extra-deletion foreign credit at x is <=2L for both ranks together, and expected deleted raw mass <=2beta. Combined deletions cannot otherwise decrease computed gains.

Insert into the full original comparison (R130 algebra):
    G_rho <= s sum_A rho log(rho/m)
              -xi sum_A rho(R-1)-t r log r
              +xi r log(1+delta).
For r=0 all terms are zero. Positive multipliers >=1/2 so restoring the deleted negative entropy terms costs at most (log 2)d. Unbiasedness gives the exact expected active cancellation d_R-d; -r log r<=1-r; r<=1. Thus
    E G_rho <= s E D(rho||m)+s(1+log 2)d+xi d_R
                               +xi log(1+delta).
Combining the three bounds proves:

**Theorem 131.2 (simultaneous foreign log-demand inequality).**
For every choice of arbitrary actual disjoint cells and deletions as above, threshold 0<theta<=L, 0<epsilon<=min(1/4,1-exp(-theta)), and valid radius parameters,
    c_theta T <= s E_F +3s epsilon D_F
        +[2beta(s(1+log 2)+xi+2L)+xi log(1+delta)]/epsilon.  (131.4)
This is an exact necessary inequality on the full original optimum. Its violation is strictly impossible. It pays all above-threshold *foreign* demands from deleting arbitrary small real groups, in both ranks and at all original labels, through one simultaneous original prior and actual score comparison. The necessary subtractions theta and radius terms are explicit. In particular it avoids the old active tariff factor xi p multiplying total m(F_i); the old active field is paid once by the unbiased compensation and conditional row control. F_i may lie in arbitrarily connected regions or cross-interface components of G, and all unremoved cross signs remain real.

## 4. Hard-scale consequence: original foreign demand at entropy price without active tariff

Take a hard sequence s,xi->0, p>=2, max old atom a<=p^{-(1-o(1))/s}. Suppose c_i<=a^gamma with fixed gamma>0, theta<=1 and theta>=p^-A a^(Bs) for constants A,B>=0, L>=theta at most a^{-o(1)} (a constant L is sufficient). Set epsilon=s(1-exp(-theta))/4, delta=sqrt(32 b p log(1/b)), beta=b². For sufficiently hard parameters all radius, epsilon gates hold: p,1/s,1/theta are a^{-o(1)}, while b<=a^gamma. Then c_theta=1-s/8 and error in (131.4) is at most a^{gamma/2-o(1)}. Since D_F<=E_F, conclude
    T <= (1+o(1))s E_F + a^{gamma/2-o(1)}
       <= (2 log 2+o(1))s D_F + a^{gamma/2-o(1)}.       (131.5)
The second bound uses -log(1-r)/r increasing on [0,1/2], with endpoint 2 log 2. If the measured r_i are all o(1), the sharper entropy coefficient becomes 1+o(1) instead of 2 log 2. In particular when the F_i can be padded inside disjoint small cells by actual unrelated mass so r_i=o(1), the foreign above-threshold demand is charged at essentially s times the original deleted mass, not the much larger active deletion tariff. Padding must be actual and disjoint; no universal availability claim is made.

For the specified required-sign banks X,Y one can choose cells inside Y, so ALL x in X are foreign to every cell, and w the genuine compatible original price. Formula (131.5) gives one simultaneous invoice on actual X for all the measured deletions F_i inside Y (and may also charge foreign labels in the original exterior and both signs). It implies a sharp exclusion criterion if actual mandatory old packet occupancy of the prescribed cut is concentrated in sufficiently small groups whose total above-threshold rank response beats this entropy bill. This is not a consequence of R130 alone, which counted only deletions' intra-cell gains. The threshold cannot be set identically zero by this proof: the bound on repeated use in (131.1) only controls the number above a positive gap, and radius error divided by epsilon must remain paid. Actual demand for deleting ALL of Y need not localize to any individual F_i. The latter is precisely the unresolved needed concentration, not an inferred property.

## 5. Audit and first remaining implication

Independent internal proof audit: every log gap is defined on a true literal V minus F_i and through a foreign original x, hence (131.1) uses BARE disjoint intersections of one true saturated packet. The expected maximum in (131.2), not a sum of actual rank improvements, is what enters score; larger sums appear only after proven Bonferroni count control. Independent choices are generated by the mask, with no claim about dependence of physical edge events. The same label's own cell is omitted from its foreign credit, ensuring E rho_x credit=m_x E credit. Entropy restoration for possibly decreased positive multipliers is charged explicitly. True row cap and price feasibility use actual remaining graph and unchanged old active field. All weights/demands are on original owner.

Deterministic JS audit on 200 actual eight-vertex complete multipartite fixtures, actual feasible saturated stable/clique weights and arbitrary positive original test priors: 3,200 exact disjoint-packet deficit sum checks, 12,800 demand threshold count checks, 3,200 expected-max inequalities, 16,000 actual foreign multi-deletion gain comparisons, 600 compensation entropy checks and 1,200 unbiased coordinate checks. These are tests of the finite algebra, not evidence that a hypothetical full hard owner exists. No new Lean or independent worker.

**First remaining implication:** show that an arbitrary fixed-H hard optimizer with a polynomially broad weak required-sign law on a specified physical cut must force either polynomial native capacity on that very cut (R62 G(C)/R78 P_b(C)), or an actual family of sufficiently small deletions with foreign above-threshold rank demand exceeding (131.4)/(131.5), or another strict original comparison. Neither localization of demand to those groups nor a positive lower bound on it follows merely from weak law or H-freeness. Narrow-role width OPEN; general EH OPEN.
