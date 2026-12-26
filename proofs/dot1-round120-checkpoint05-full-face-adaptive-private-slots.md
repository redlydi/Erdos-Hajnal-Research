# R120 CP05 — full-face arbitrary-age fixed-domain private flow with adaptive physical slots
PARTIAL. R35 LOG only. Parent f2261e6ca2c48c102208682357ce3d66006a0348; Astra2/Astra3 02ce0183f246ba74b93d9f56b556154a358b43a2; Dot3 R244 20595a53b3894e9814c02f0b6e3ed2fbb9898e39; Dot2 R102 final 2bbae80651e2c9af8775ca5957d89a418d0cac28; Astra1 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok unchanged. The audit lane developed the adaptive-slot upgrade below; coordinator checked all inequalities and monotonicity. CP03-C04 dependencies. This is a true arbitrary-age all-face improvement, not a simultaneous two-wing theorem.

## 1. Marker-specific Poisson lemma
In CP03 §1 permit each actual marker a its own fixed actual donor subset Y_a of a common domain Y. Define d'_x=tau{a:a~x and x in Y_a}. Suppose 0<d'_x<=p^-1/3 and d_x=tau(N(x))<=2d'_x on the tested centers. Use own designated hits (a~x,x∈Y_a), exclude the full N(x) and B_x={a:n(x,N(a)∩Y_a)>=p^-C d'_x} on other streams. All previous constants unchanged: overlap of designated hit sets integrates in z at most d'_x/p using actual sparse rows; exclusion <=(2+p^1/16)d'_x. For longer-clock x and shorter-clock y, the hit marker of y has y∈Y_a and is outside B_x. Thus ordered native debit still <=3 kappa p^-C. All CP03 proof steps apply. Therefore on all except p^-1/4 original center mass, tau(B_x)>p^1/16 d'_x.

## 2. Adaptive slot theorem
Let X⊂Y with actual hot rows P_x at rho=p^-D0 and integrated marker cap exactly as CP03 §2. Use L=p^{D0+5}. There is an actual private triple sublaw G(x,a,y), x∈X,y∈Y, ax-,ay+,xy+, with mass >=m(X)-p^-1/5 and caps
 G_X<=m, G_A<=L tau, G_xa<=m_x tau_a/(rho u_x),
 G_ay<=4L tau_a m_y/(rho u_y),
 G(x,a,y)<=8p^C rho^-2 m_x tau_a m_y/(u_x^2 u_y).             (120.9)
All actual labels; every nonempty projection has fixed AP cap under original old prices, including omitted-x. No price orientation is needed. A private donor's actual rate may still be superpolynomially small.

Proof: impose all the displayed constraints except replace ay bound by the ADAPTIVE, stronger cap
 G_ay <= L tau_a m_y / max(d_y(lambda),rho u_y/4), 
 lambda_a=tau_a-G_A(a)/L>=0, d_y(lambda)=lambda(N(y)).
There are finitely many variables. The feasible set is compact and nonempty (zero), all denominators strictly positive at every physical y. Maximize total mass. Increasing any triple only decreases lambda, hence only INCREASES all adaptive pair capacities; previously feasible slots never become invalid. This is a direct augmentation argument, not max-flow/mincut on changing capacities.

At an extremizer let D_a be the physical y whose ay slots are saturated at the current cap. Exclude unsupported markers tau_a=0. The lambda mass is >=1-1/L. The markers with lambda_a<tau_a/2 have total tau-mass <=2/L. Integrated old hot cap gives loss <=2/L of weighted rows; except at x mass <=4/(L rho), the other labels contribute at least rho/2 to P_x, whence d_x(lambda)>=rho u_x/4. Restrict to these good x. For saturated ay slots at y=x, the denominator is exactly d_x(lambda); summing their capacity at x gives
 sum_{x good} m_x [lambda{a:a~x,x∈D_a}/d_x(lambda)] <= |G|/L <=1/L.
Indeed lambda<=tau and every saturated slot is counted at most once in the total ay projection mass. Thus another deletion of mass <=2/L ensures that removing D_a from the donor domains leaves at least HALF the old lambda incidence at each retained x. Set tau'=lambda/|lambda|, Y_a=Y\D_a. Now d'_x=tau'{a:a~x,x∈Y_a}>=rho u_x/8 and tau'(N(x))<=2d'_x. Remove d'_x>p^-1/3 at cost <=p^-2/3 using the original sparse averaging. Apply section 1 to these actual fixed sets Y_a and tau' chosen AFTER the extremum, then fixed for the proof. Except another p^-1/4 mass, good B_x has tau'-mass>p^1/16 d'_x and each such a has native row inventory >=p^-C d'_x on N(x)∩N(a)∩Y_a. Exclude a adjacent x, at cost <=2d'_x. Exclude tau'_a=0 (no mass). Every remaining a has lambda_a>0, i.e. unsaturated marker unary.

If row x is unsaturated, any such a must have its xa slot saturated. Otherwise all the eligible y triples for this a would need to have their individual caps saturated, because the ay slots are unsaturated by Y_a, marker unary and source row and xa all slack, and adaptive capacity cannot decrease on augmentation. The sum of those individual triple caps is at least
 8p^C rho^-2 m_x tau_a/u_x² * (p^-C rho u_x/8) = m_x tau_a/(rho u_x),
which would saturate xa too. Therefore all these eligible a have saturated xa slots. But summing their xa caps is at least |lambda|(p^1/16-2)m_x/8>m_x, impossible. Every retained x row must be full. Total exceptions O(1/(Lrho))+O(p^-2/3)+p^-1/4=o(p^-1/5) gives the claimed mass, actual adaptive cap implies the displayed fixed ay cap. This proves (120.9).

For AP projections: full cap as shown; xy by summing tau, ay by its paid slot, xa explicit; y-only by summing a in its paid slot, a and x by their paid unaries. Use original u>=K_floor m^s and original polynomially dominated marker prior. All faces have exponent at worst 1-2s per retained label, with polynomial prefactor (fixed D0,C and marker-prior exponent). No inverse power of an omitted x was integrated. This corrects the older need for the retained age orientation in CP03.

## 3. Fixed foreign guard extension
As CP04 §2, for each actual b freeze the physical foreign-negative domain Y\N[b] and X restricted there. Apply (120.9), then multiply by the original tau_B(b) and average b. The result has genuine all-face AP constraints on (a,b,x,y) (condition on b before summing, then use its original polynomial prior ceiling), including ordinary a,b projection cap L tau_A tau_B and ordinary b,x projection. Actual signs ax-,bx-,ay+,xy+,by-. Global mass >=m(X)-1/p-M-p^-1/5. Mirrored law for B-private branch. Still TWO different joint (a,b,x) laws, no common original q and no proof of their overlap. The original numerical J does not follow from these AP constraints.

## 4. Explicit fractional-cover dual refinement
CP04 (120.8) can use the EXPLICIT original activity mixture zeta0=(s/t)m+(xi/t)pi. In fact R35(2) at actual m_T (proper T, w=m(T)), with p y_T<=1/w, gives
 (alpha(T)omega(T))^{1/t}>=exp(eta/t) w exp[(xi/t)(pi(T)/w-1)]
 >= exp(eta/t)[(s/t)w+(xi/t)pi(T)].
The last inequality is exp(z)>=1+z. Thus zeta0 is a canonical dual measure for every actual proper set; it obeys zeta0(D)<=m(D)(1+ln(1/m(D)))-eta m(D)/t by CP01. In particular omitted ordinary polynomial remainder has small zeta0. This clarifies why the scalar fractional cover alone cannot remove the low-income obstruction: actual activity already supplies one feasible dual. Do not equate zeta0 and original m or pin using it without paying the change of law.

## First unpaid implication
The full-face individual private laws can now be paid at arbitrarily ancient atoms even after fixing one foreign guard. The two opposite conditional histories still need a genuine common (a,b,x) with original paid q. Comparable marker traces can send the two individual private laws in opposite order on disjoint tuples. Furthermore hot X and fixed donor domains are explicit prerequisites; Astra2 failure can place one source outside the hot regime. No inference of unconditional Strict Overlap or EH.
