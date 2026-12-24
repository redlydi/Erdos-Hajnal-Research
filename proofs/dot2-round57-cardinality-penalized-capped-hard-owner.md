# R57: Selectable cardinality-penalized log-prior optimizer

PARTIAL. This changes the initial selection of a hypothetical bad owner, BEFORE any fixed banks are chosen. Do not silently import the old R35 unpenalized proper score<=0. This is a true selectable alternative to R22's weight-based cardinality normalizer, with EXACT common fixed-prior KKT (not approximately matched priors). The separate R56 record-cardinality tax is not needed here.

## 1. Definition, existence and genuine stationarity

For fixed H hereditary presumed non-EH class, let 0<c<s<1, xi>0, t=s+xi, eps=s-c. Let y(q)=max(max_i q_i,min_e max_i q(N_e(i))) on actual distinct open rows; optionally cap from below at a0>0, Y(q)=max(y(q),a0). p=1/Y(m). Set
 S(q,u,v)=s H(q)+E_q log(uv)-xi log Y(q),
 F=S-c log n.
Under failure EH, for EVERY eps>0 positive F exists: on uniform genuinely bad graph u=1/alpha,v=1/omega, D=-log(uv)=log(alpha omega)<eps log n, and Y<=1. Choose least n with positive F and maximize at that n over true H-free graphs, priors and two price polytopes. At fixed n finite support/graphs and compact upper-semicontinuous extended score ensure maximum. Zero prior label could be deleted, preserving feasible prices, not increasing normalized radius and reducing cardinality cost. Hence every label positive, so both old prices positive, log-optimal at m, actual saturated packet laws with exact same incidence m as in R35. Write eta=F>0. EVERY actual H-free smaller k-support at any prices/prior satisfies S<=c log k, not S<=0. If desired choose minimum sparse edges among positive owners of that order before maximizing at that chosen graph (then full same-graph optimizer and actual proper comparisons retained; global across edited graphs use min-edge positive criterion, not score-max claim).

Fixed-n prior KKT yields active field R with E_m R=1, 0<=R<=p and
 log(uv)=s log m+eta+c log n-xi log p+xi(R-1).
Use the actual sign achieving min radius. The max-row active mixture exists as R35; if radius cap is active a constant floor is an additional active function, represented in centered tangent by R=1. Both signs remain in definition. pi_i=m_i R_i.

Elementary bounds (R56 price-radius proof): for any actual feasible u,v, D=-E log uv>=log(1/y)>=log p and D>=H log2/log n. For latter, products r_i=u_i v_i satisfy r_i+r_j<=1. Set a=log_2 n: if max<=1/2 then sum r_i^a<=1; else d^a+(n-1)(1-d)^a<=1 by convex endpoints. Gibbs proves claim. Positive eta implies
 (1-xi) log p <= eps log n,
 log n>log2/(eps+xi) (since P<=H and H<=log n).
Stationarity and uv<=1 imply M<=exp(xi/s)n^{-c/s+xi eps/[s(1-xi)]}. In regimes eps/s->0, xi->0, xi/s bounded (in particular xi<<s), M=n^{-1+o(1)}, p<=n^{o(1)}.

## 2. Deterministic cardinal deletion tax and near-uniformity

For Fdel actual deleted stock (avoid score notation confusion), r=1-m(Fdel), k=n-|Fdel|>=1, use old restricted prices, exact stationarity and Y(m_T)<=Y(m)/r. Smaller-support comparison gives
 r[eta+c log(n/k)] <= -t r log r+xi(pi(Fdel)-m(Fdel)) <= s m(Fdel)+xi pi(Fdel).
In particular EVERY label m_i>=c/[2n(s+xi p)] from singleton deletion (m_i>1/2 trivial). Also, writing b_n=log(n/(n-1)),
 (s+c b_n)m_i+xi pi_i>=c b_n.
Let a_n=c n b_n/(s+c b_n). Thus sum (a_n/n-m_i)_+<=xi/(s+c b_n); TV(m,uniform)<=1-a_n+xi/(s+c b_n) when a_n<=1 (else even stronger). Already nearuniform when c/s->1 and xi/s->0.

Sharper small fixed-cardinality random deletion. For gamma in (0,c/s), gamma<=1/2, let B={i:m_i<tau/n}, tau=c/s-gamma, b=|B|. Delete uniformly exactly d=floor(gamma b/8) labels from B, if b>=16/gamma, q=d/b between gamma/16 and gamma/8. Scale all retained B masses by 1/(1-q), exterior unchanged. Actual random raw A has E A=m. Total T=sum A, E T=1, 0<T<=2; support cardinal k=n-d deterministic. Old raw entropy loss exactly m(B)log(1/(1-q)). Largest raw atom <=2M<<Y(m) in hard regime. For each original sparse open row, change sums centered, exposed sample of d labels without replacement from B with entries in [0,tau/n]. Bounded-difference martingale for the conditional expected sum of the remaining sample gives subgaussian deviation O((tau/n)sqrt(b)); applying union bound to n actual rows and integrating gives E Delta<=C tau sqrt(b log(2n))/[n(1-q)], where Delta=max positive raw row perturbation. Deleting labels cannot increase the row totals, and the capped raw radius is at most Y(m)+Delta after multiplying normalized radius by T, except the floor term a0 T; if T fluctuates and a0 active use max(Y+Delta,a0 T) <=Y+Delta+a0(T-1)_+. Include total raw mass as one more centered row in Delta, so max bound <=Y+2Delta (or define Delta as max including that row with absolute value). Consequently E T log(Y(A/T)/Y(m))<=2p E Delta*2−E Tlog T. Compare actual proper unnormalized scores at all outcomes using old prices:
 eta+c log(n/k) <= s m(B)log(1/(1-q))+C xi p E Delta,
dropping nonnegative t E Tlog T. Since log(n/k)>=d/n, c q -s tau log(1/(1-q))>=s gamma q/2 by q<=gamma/8. Hence
 b<=C (xi p/(s gamma²))² log(2n)+16/gamma.
This is exact cardinality cost (not only a record-gap fee). For fixed parameter choices with n large, uniform across all labels; if parameter ratios inverse subpower n and eps->0, exceptional count n^{o(1)}. For every other actual label m_i>=(c/s-gamma)/n. Therefore TV<=eps/s+gamma+b/n (using negative part). All comparisons remain on original labels.

## 3. Capped sparse owner at chosen moderate p scale

This is a permissible diagonal choice, not a property of all previous hard owners. Choose p0=1/a0→infinity slowly through integers. Let rho>0 be actual fixed-accuracy unweighted Rödl retention at tolerance a0/10 (use ordinary Rödl exactly as in R22/R74), so some actual T with k>=rho n has one max open degree <=a0 k/10. Pick s→0 with s log p0→0. Pick xi much smaller than s, and eps<<xi with (eps/xi)log(2/rho)→0. Choose gamma=xi²/s small, c=s-eps; choose xi so small (relative rho,p0,s) that b/n=o(xi/s) for all n>=exp(log2/(eps+xi)) using displayed polynomial exception bound and p<=p0. Also require eps/s+gamma+b/n<<rho a0. This diagonal is possible since the exponential lower bound on n dominates all fixed polynomial factors in xi^-1 for each fixed p0,s,rho. Then TV tiny; actual T has r=m(T)>=rho/2 and each true degree row <=a0 k/(10n)+TV, max atom tiny. Its true normalized y_T<=a0 and Y_T=a0. Further k/n<=r/(c/s-gamma)+b/n, so c log(k/(n r))<=O(eps+s gamma+s b/(rho n))=o(xi) by choosing parameters sufficiently small. Apply proper old stationarity comparison:
 0 >= eta+eps log r+c log(r/(k/n))+xi log(Y(m)/a0)-xi.
Thus Y(m)<=e^{1+o(1)} a0. In particular original actual sparse rows <=e^{1+o}/p0, effective p between e^{-1-o} p0 and p0. This works even with xi<<s, unlike the usual unpenalized regime, since eps/xi rather than s/xi controls the Rödl comparison. The cap keeps t log p=o(1), so all ordinary-poly-paid direct cut tests are in moderate regime. Strong *actual uncapped* lower radius is NOT claimed; comparisons use capped radius throughout.

## 4. True old rank floors and effective exponent

For actual T of mass r, k labels, scale old restricted prices to unit ranks to get product improvement G=-log(alpha_u(T) omega_v(T)). Exact proper comparison gives
 G<=s log(1/r)-c log(n/k)+xi log(Y_T/Y(m))+xi(1-E_T R)-eta.
Using crude m_min gives k/n<=2(s+xi p)r/c. Consequently
 alpha_u(T) omega_v(T) >= e^(eta-xi)[c/(2(s+xi p))]^c r^eps (Y(m)/Y_T)^xi.
Both individual ranks satisfy it (each<=1), also for singleton uv. Since Y_T<=Y/r and <=1 obtain both r^(eps+xi) and p^-xi r^eps floors with the same prefactor. At broad cardinality/mass scales use sharper almost-uniform lower instead of crude prefactor. General local arbitrary-prior comparison is R35 upper minus c log(n/k), so clipped old rank proof for ordinary priors <=p^A m only improves. In particular R55 moderate direct native gate on any fixed ordinary paid banks still gives mass 1-o(1) when (s+xi)log p0=o(1); it uses only relative comparisons, not unpenalized proper score<=0. CHECK all other earlier theorems individually. Extreme age posteriors have possible debt eps^2 log n even on flat grades; eps log n not bounded above in p0, so no full arbitrary atom-power law or composition follows.

## Audit / gap
Independent root and audit worker reached deterministic fee normalization independently. Exact near-uniform mask proof and cap stationarity checked jointly. Nondegenerate parameters and minimum-support comparison are explicit. Both old prices stay genuinely fixed-prior log optimal. Positive global score with chosen parameters exists under assumed EH failure. But an actual narrow required sign may restrict an endpoint prior by an atom factor n^a, not p0^A. Neither the cap nor nearuniformization alone resolves that remaining step.
