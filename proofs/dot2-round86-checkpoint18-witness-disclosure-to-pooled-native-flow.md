# R86 CP18 — measured old-witness disclosure yields actual pooled native flow

Status: width-free conditional positive result, rank charge from a SINGLE real weighted packet law, not universal cyclic placement. Extends CP02 and CP01; same sync as CP14. Splitter lane + root audit.

Use the actual J,X,H,R law and epsilon0 from CP02 (J a genuine compatible packet, X|J=w/w(J), w(J)>=1-epsilon0, R deterministic binary role given H and X). For each h let theta_h=P(R=0|H=h), r_h=min(theta_h,1-theta_h). Let g_h in [0,1] be max ordinary flow mass from conditional role law rho_h0 to rho_h1, row/col caps these normalized priors, and arc caps Lambda rho_h0 rho_h1/max(original sign prices) on the literal incompatible sign. Put g_h=0 when one role empty. For Lambda>=1 and any fixed kappa>0, if
 I(R;J|H)-I(X;H|J)>=kappa and -log(1-epsilon0)<=kappa/8,
then there is c_kappa>0 depending only on kappa, Lambda and the fixed CP02 auxiliary parameters such that
 sum_h P(H=h) r_h g_h >= c_kappa.
This is a genuine pooled conditional physical sublaw: choose at each h a max flow and multiply by P(H=h)r_h; its projections are dominated by the actual conditional role marginals on (h,x), not fictitious independent histories. Different h may overlap physically, but domination holds also after forgetting h. No complete cyclic law claimed.

Proof choose balance c in (0,1/2) with h_bin(c)<=kappa/8, auxiliary gamma,delta in (0,1) and gamma0=1/2 so -log(1-gamma)-log(1-delta)<=kappa/8. Choose z>0 tiny with z/[Lambda(1-z)^2 gamma² gamma0 delta(1-gamma0)]<=kappa/8, and 2 h_bin(3z)+3z log 2<=kappa/4 (take 3z<1/2). Suppose pooled mass <c z². The total prior mass of balanced histories r_h>=c with g_h>z is <z. For any balanced h with g_h<=z, finite actual mincut removes normalized source and target stocks of total relative mass <=g_h, leaving raw original native capacity <=g_h/Lambda; each remaining stock has mass >=1-z. These are literal physical sets. Their renormalized native area is <=z/[Lambda(1-z)^2]. Mark by E=0 all discarded labels at these h, and all labels of balanced h with g_h>z; set E=1 elsewhere, including imbalanced h. Total error e=P(E=0)<=2z<3z: conditional on balanced good h deletion mass is at most g_h, even after weighting the two role probabilities. The event E is deterministic in X,H. Use H'=(H,E), R'=R on balanced h,E=1, constant elsewhere. Original joint (J,X) has not changed, so CP02 gives
 I(R';J|H') <= I(X;H'|J)+E L -log(1-epsilon0)
 <= I(X;H|J)+h_bin(e)+kappa/4+kappa/8.
Here the retained balanced histories use exactly the trimmed conditional priors, while unsplit histories cost zero. For balanced h by the information chain rule,
 I(R;J|H=h)<=H(E|H=h)+P(E=1|h)I(R;J|h,E=1)+P(E=0|h)log 2.
On imbalanced h, I(R;J|h)<=h_bin(c); sum all histories to obtain
 I(R;J|H) <= h_bin(e)+I(R';J|H')+e log 2+h_bin(c).
Combining gives measured disclosure <=kappa/4+kappa/4+kappa/8+kappa/8=3kappa/4, contradiction. Thus c_kappa=c z² works uniformly even on arbitrarily ancient histories. The quantitative constants are explicit in the choices. No requirement of comparable grades and no p factor. The precise remaining assumption to derive is positive disclosure from an actual failed prescribed ring using this same near-saturated true witness law.

## Related original-price hierarchy identity (width free local form)
For a real split rho=q rho_0+(1-q)rho_1 on disjoint actual stocks, define G(rho)=-E_rho log(uv)-D(rho) (nonnegative joint fixed-price gain; D is optimal two-rank negative log price in the definitions of CP01). CP01's auxiliary packet cleaning gives D(rho)>=qD(rho_0)+(1-q)D(rho_1)+h_bin(q)-L, hence
 G(rho)<=q G(rho_0)+(1-q)G(rho_1)-h_bin(q)+L.
This telescopes exactly along any true finite hierarchy of disjoint conditional stocks:
 H(leaf index)<=sum_leaf weight G(rho_leaf)-G(rho_root)+sum_internal weight L.
No old absolute width tax here. For a hierarchy rooted at full original m, G(m)=0 by price optimality. Combining proper-support R35 comparisons with the actual entropy chain instead yields, for all proper leaves and a deterministic global partition tree,
 (1-s)H(leaf index)<=sum_internal weight L +xi sum_leaf weight log(p r_leaf/weight_leaf)-eta,
where r_leaf are genuine original unnormalized radius row maxima as in CP01. In particular r_leaf<=1/p implies the weaker (1-s-xi)H(leaf)<=sum_internal weight L-eta. This is the accumulated actual rank contribution once, not repeated budget reuse. What remains unproved is a low-loss hierarchy or high disclosure of this kind from arbitrary aperiodic failures. 
