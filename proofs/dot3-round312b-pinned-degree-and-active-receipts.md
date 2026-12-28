# R312b — exact internal-degree quantiles and pinned literal-sign receipt gates

**PROVEN.** Direct product-mass width on specified physical banks from exact original R35 degree floors, with an active-stock refinement. These results need no supplied weak W, packet coupling or xi power lower bound. They are conditional on measured real degree/receipt inequalities; that full optimality forces them on every narrow pair is not proved.

Use the actual original R35 owner V,m,u,v with largest atom M and actual original sparse orientation row masses <=y=1/p. Write lambda=s/xi>0, eta>0 and original active probability pi_x=p m_x theta_x, 0<=theta_x<=1. All pi and weights remain original. For actual U define d_U(x)=m(N_sparse(x) intersect U), I_m(U)=sum_{x in U}m_x d_U(x), I_pi(U)=sum_{x in U}pi_x d_U(x). All these are literal physical row masses, not proxy degrees.

## 1. Exact no-age ordinary quantile

For bank A of mass a>0, put T_D={x in A:d_A(x)<=D}, b=m(T_D). If b>0, y_T(m_T)<=max(M,D)/b. The inherited original R35 floor (3) gives y_T>=e^-1 y b^lambda. If T=V the latter is trivially true by the actual original y. Consequently
    b <= (e max(M,D)/y)^(1/(1+lambda)).
With q=1+lambda and L_A=e^-1 y a^q this means the conditional distribution of d_A under m_A obeys
    Pr_{m_A}(d_A<=D) <= min(1,(max(M,D)/L_A)^(1/q)).
Integrating the tail, if M<=L_A, gives the exact
    E_{m_A}d_A >= [L_A - M (M/L_A)^(1/q)]/(q+1).           (312b.1)
The integral follows by splitting [0,M] and [M,L_A], since the bound is constant below M; no asymptotic or discreteness assumption. A weaker version valid in all cases is E d_A>=L_A/(q+1)-M (if M>L_A this is trivial). Thus
    I_m(A)>= (y/[e(2+lambda)]) a^(2+lambda) - a M.          (312b.2)
The same holds for density in the opposite sign by using the corresponding maximum open row upper for T; only the sparse sign has the global old absolute cap y.

As a simpler pointwise corollary if lambda<=1 and M<e^-1 y(a/2)^(1+lambda), at least half the actual A mass has d_A(x)>=c y a^(1+lambda), c=1/(8 e_math). Otherwise the actual low set of mass >=a/2 violates the inherited floor.

## 2. Pinned NONEDGE receipt, no weak law

For disjoint actual A,B,Z, a=m(A), b=m(B), the actual mass of original sparse NONedges between A and B satisfies
    Q_0(A,B)=sum_{x in A,y in B,xy nonedge} m_x m_y
      >= sum_{x in A}m_x [ b+d_A(x)+d_Z(x)-y ]_+
      >= a(b-y)+I_m(A)+sum_{x in A}m_x d_Z(x).              (312b.3)
This is the actual row budget d_A+d_B+d_Z<=y and a positive part; union of the known external receivers is counted once. In particular with (312b.2), if
    E_{m_A} d_Z >= y-b - y a^(1+lambda)/[2e(2+lambda)]
and M<=y a^(1+lambda)/[4e(2+lambda)], then
    Q_0(A,B) >= y a^(2+lambda)/[4e(2+lambda)].              (312b.4)
Or use the half-high-row bound in §1: if the true original row receipt d_Z is uniformly >=d on A, and b+d>=y-(c/2)y a^(1+lambda), then Q_0>= (c/4)y a^(2+lambda). If the uniform receipt only holds on a measured old A-subset of mass >=3a/4, the intersection with the high row set has mass >=a/4 and the bound is (c/8)y a^(2+lambda).

The ACTUAL law putting m_xm_y on every literal nonedge A x B has original marginals <=m_x/a, m_y/b and full raw cap (m_xm_y)^(1-s). Thus (312b.4) is a direct same-prescribed-bank AP width, polynomial when a>=p^-C and lambda bounded, with no supplied compatible law. It applies also with no exterior receipt Z (b close to old y), or when a measured physical external receiver fills the missing row budget.

Conversely any tiny full legal nonedge maxflow at those ordinary unary ceilings bounds Q_0 from above (this old product is a feasible flow), so (312b.3) gives an explicit necessary same-bank original receipt deficit. The premise itself forces b not below the per-row guaranteed missing mass scale; this is not a gate forcing polynomial flow into an arbitrarily superpoly-small ordinary bank.

## 3. Pinned EDGE internal-degree deficit

For disjoint actual A,B and U=A union B of mass w, exact real degree identity gives
    2 Q_1(A,B)= I_m(U)-I_m(A)-I_m(B),
where Q_1=sum old m_xm_y over all literal sparse edges across the banks. Using (312b.2),
    Q_1 >= (1/2)[ y w^(2+lambda)/(e(2+lambda)) - w M-I_m(A)-I_m(B) ]_+.  (312b.5)
Thus if actual internal invoices fail to pay this inherited union floor by a polynomial gap, old product over actual legal sparse edges is a genuine direct polynomial AP flow on these same banks. Example for lambda<=1, sufficiently late polynomial w and hard M: I_m(A)+I_m(B)<=y w^(2+lambda)/(8e) yields at least y w^(2+lambda)/(16e), with slack in the constants. No condition on bank balance, atom age, xi lower power or a weak joint law. A tiny actual sparse EDGE maxflow conversely forces the two literal internal invoices to pay the whole union floor up to twice its value.

## 4. Active-mixture quantile and degree receipt

For the same actual low set T_D, b=m(T_D)>0, the full original proper comparison at conditional old prior gives
    0<=B_T(m_T)
      =s ln(1/b)+xi ln(p y_T)+xi(1-pi(T)/b)-eta
for proper T. Therefore
    pi(T_D)<=b[1+ln(max(M,D)/y)-(1+lambda)ln b-eta/xi].
For T_D=V, eta term is not in the nonnegative proper debt; use the weaker eta-free version (trivially holds as max(M,D)>=y when T_D=V and pi(V)=1). In particular maximizing the eta-free expression over b>0 yields
    pi(T_D)<=L (max(M,D)/y)^(1/q),   L=q exp(-lambda/q), q=1+lambda.
If all low sets are proper one may improve L by factor exp(-eta/(xi q)); the stated unconditional L suffices.

Let P=pi(A)>0 and L_pi=y (P/L)^q. The same quantile integration under normalized pi_A (now an original active-receipt prior, not a rank transfer) gives
    I_pi(A)>=P [ L_pi - M (M/L_pi)^(1/q)]/(q+1) when M<=L_pi,
    I_pi(A)>=P [ L_pi/(q+1)-M ] in all cases.                (312b.6)
Since pi_x<=p m_x, I_m(A)>=y I_pi(A). Unlike ordinary (312b.2), this can be much stronger when the actual active receipt P is large relative to a (although P<=p a automatically). It counts active physical labels, not active row centers (that inference would be invalid).

For nonedges between the specified A,B and actual exterior receiver Z, apply pi<=p m and the same exact pointwise deficit:
    Q_0(A,B) >= y sum_{x in A}pi_x [b+d_A(x)+d_Z(x)-y]_+
              >= y [P(b-y)+I_pi(A)+sum_{x in A}pi_x d_Z(x)]_+.        (312b.7)
Insert (312b.6) for the actual internal active degree. Positive polynomial deficit is direct actual AP flow. A large pi(A) alone does not ensure the needed row receipt in the SPECIFIED Z.

For sparse edges with U=A union B, pi<=p m on each nonnegative cross row gives
    2 Q_1(A,B)>= y [I_pi(U)-I_pi(A)-I_pi(B)].
Combine with (312b.6) using P=pi(U):
    Q_1(A,B)>= (y/2)[P(L_pi/(q+1)-M)-I_pi(A)-I_pi(B)]_+.   (312b.8)
This is a second genuinely actual direct edge gate when active internal invoices are small, even if ordinary U mass is much smaller than its active stock. It uses no global radius sign swap or nominal adjacency.

## 5. Scope and audit

These pinned receipt gates account for both signs through actual old product masses and exact original quantile/active constraints. In the nonedge case external physical degree receipts are needed, and in the edge case the two actual internal degree invoices can be too large. Full original optimality does not yet force the measured inequalities for every prescribed narrow pair. They are stronger explicit direct fixed-bank tests than free atlas existence but neither universally forces the inputs nor redefines a different bank as the required one. R312 activation-sensitive rank debt remains the complementary width criterion; when both degree and rank tests fail, no general same-pair closure is known.

Independent retained Astra 6.2 MAX lane independently verified ordinary quantile integral including atomic correction, actual pointwise old nonedge receipts, internal sparse-edge identity, active quantile maximization and both active receipts. Coordinator checked the T=V eta-free exception and all exact constants. No Lean compilation claimed. General EH remains independently kernel-refuted.
