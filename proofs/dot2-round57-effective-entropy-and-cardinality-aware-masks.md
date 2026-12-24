# R57: Effective exponent for any actual posterior; annealed physical entropy with the cardinal fee

PARTIAL. This uses the selectable revised original owner of the previous R57 paper, eta=S(m)-c log n>0, 0<c<s, eps=s-c, t=s+xi, capped or uncapped Y. Smaller actual k-supports have S<=c log k. Do not apply to a previously selected R35 owner without new canonical selection.

## 1. Layer-cake extension of original price gain (actual arbitrary posteriors)

Let a=c/[2(s+xi p)] <=1 (or any valid stronger uniform lower atom n m_i>=a on the stock considered). For every true T and any ONE actual feasible local price pair a',b' on T, same-owner comparison yields
 E_{m_T} log(a'b'/(uv)) <= eps log(1/m(T)) + xi(log p+1)+c log(1/a).
Indeed k/n<=m(T)/a and cardinal fee cancels c of s log(1/m(T)); full T=V covered by global KKT. This is a true comparison for each physical substock.

For ANY real probability rho supported on T and any such SAME local price pair, write f_i=rho_i/m_i and w(z)=m{f_i>=z}. Layer cake rho=int_0^infty w(z) m_{f>=z} dz; restrictions of the SAME trial prices are genuinely feasible on each threshold. Thus need upper bound on int w log(1/w). Let Z have density w(z), which integrates to one. Exact E log Z=D(rho||m)-1. Also E[−log Z]_+<=1 as w<=1 on (0,1). Therefore E|log Z|<=D+1. Differential entropy under L=log Z transforms as
 h(Z)=h(L)+E log Z <=log(2e_math(D+1))+D−1 =D+log(2(D+1)),
by comparison to centered Laplace density of scale D+1 (relative entropy nonnegative). These finite threshold distributions always have bounded support and integrable log; zero f labels simply omitted. No conditioning on atom bins. Consequently
 G_u(rho)+G_v(rho) <= eps[D+log(2(D+1))]+xi(log p+1)+c log(1/a).
Take the maximizing two feasible price trials on actual supp rho; this is exactly the same-prior local gain bound. For one true history family rho_h averaging to m, take expectation and Jensen in logarithm to replace D by I(H;Z). A fortiori applies to arbitrary age-flat posteriors without silently requiring near-equal atom grades. On the good original labels from the R57 normalization a can be replaced by c/s−gamma; then c log(1/a) tiny. This is a real improvement from s to eps, not proof eps D=O(1) or O(log p).

For a normalized posterior family with actual supports k_h, the simpler exact direct identity is
 E(G_u+G_v)<=eps I(H;Z)+c(E D(rho_h||uniform supp rho_h)−D(m||uniform V))+xi E log(pY_h)−eta
when all support proper, using stationarity and E rho_h=m. If some full supports, their comparison bonus eta omitted with actual probability. Near-uniform original prior alone does not force near-uniform posterior, hence layer-cake bridge above is important.

## 2. Arbitrary joint histories, physical masks, proper leaf card tax

On true history h, let raw posterior rho_h>=0 with E_h rho_h=m. Actual mask inclusion r_{h,z}>0 whenever rho>0, with retained raw A_z=1_U rho_h(z)/r_{h,z}; E A=m, T=sum A, q=A/T when T>0, k=|supp A|. No independence necessary for price invoice. For T=0 all weighted terms zero. On actual mask choose (possibly adaptively) W subset U and any actual sign-pure binary hierarchy on W. The real complement U\W is one unconstrained leaf. Assume all terminal leaves proper in original V. Set W0=A(W), leaf conditional weights lambda on W, beta all terminal weights on U including exterior, k_L actual leaf cardinalities, κ_L=k_L/k. Then exact bound:
 (1−t+c) E[W0 H(lambda)]+eta+c E[T D(beta||κ)]
 <= eps[log n−E T log k]
    +s[E T D(q||uniform U)−D(m||uniform V)]
    +xi E[T log(Y(q)/Y(m))]+(t−c)E[T h_2(W0/T)].

Proof on any actual pure split: price budgets for compatible homogeneous union add, so weighted average log rank cost is at most minus the actual split entropy. Entropy plus radius contribution adds at most t times it: Y(parent)>=relative child mass times Y(child) for either sign (also capped). On unconstrained split only the latter gain is needed. Normalize true old price restrictions on leaves and apply their actual proper score upper bound c log k_L. Thus
 T S(q,old)<=c T log k+(t−c)T h_2(W0/T)−(1−t+c)W0 H(lambda)−c T D(beta||κ)
by exact identity sum beta log k_L=log k−H(beta)−D(beta||κ). Average and use E A=m, E T=1. Lower old score expectation s E T H(q)+E_m log uv−xi E T log Y(q). Substitute eta. Exact net entropy debt
 s[H(m)−E T H(q)]−c[log n−E T log k]
 =eps[log n−E T log k]+s[E T D(q||uniform U)−D(m||uniform V)].
This proves the formula. If a single leaf is full V, use its old score including eta instead of proper score in that outcome. No independent history resampling; every physical label represented exactly through its Horvitz mass, all original exterior included.

Specialization: choose r_{h,z}=L_h rho_h(z)<=1 (no saturation; zero rho omitted). Then all retained labels have equal raw weight 1/L_h, q is EXACT uniform on actual U, beta=κ; joint history information AND mask sampling fee become the effective eps cardinality debt, minus s old dispersion. This does not imply the mask is large. If one samples thin native cut with normalized posterior and inclusion L_h rho, for unary marked labels remove at expected raw mass rho(label); for remaining actual signed conflict xy delete cheaper retained raw endpoint, expected cost L_h rho_x rho_y. Thus measured small raw cut repair via same original native mincut follows when L_h times its true price-weighted raw arc mass is small. Actual row radius term still needs checked; with capped Y and effective p<=p0 it is at most xi log p0 since E T=1. In moderate normalization this is negligible. But if genuine mask size L_h≈1/w is subpower order n, eps log(n/k) may greatly exceed one pure-cut entropy bit. This is the exact residual debt; not automatic original contradiction.

## 3. Consequence for general histories with near-uniform retained labels
If one true history/mask law has E T entropy dispersion small and many genuine sign-pure partition bits, the above test gives a strict global contradiction without paying separate conditional log-price losses. In particular with uniform HT, any proper hierarchy satisfying
 (1−eps−xi) E W0H(lambda)>eps(log n−E Tlog k)+xi log p0+(eps+xi)log2
is impossible (drop favorable eta and old dispersion). This is a finite sufficient criterion on a physically sampled graph; actual extraction of such a hierarchy from arbitrary fixed-bank no-J remains open. Do not replace narrow fixed histories by broad free ones.

Independent audit: root and information worker derived same tax algebra; audit worker supplied threshold differential entropy proof (checked exactly above). Radius cap affects row concentration in sampling, not entropy identity. The old static R50.B rebate needing genuine lower degree is NOT available automatically in capped owner. No EH claimed.
