# R234 — Mixed cold index rank, exact relative entropy tax, and common-parent packet saturation

**PARTIAL for general EH.** A genuinely funded missing-factor clique of R233 can carry an arbitrary MIXED signed index graph. Its failed native factors force the exact weighted two-rank payment of that finite index graph relative to ONE actual parent price pair. This generalizes Dot2 R92 CP01's pair relative log-two and monochromatic many-way absolute debt. In the monochromatic case the relative debt saturates conditional label entropy; it also forces one actual auxiliary parent matched packet law to have balanced physical color ranks, with explicit stability estimates. No identification of auxiliary prices with old global prices. The precise full R35 parent-history budget remains unproved.

Synchronization at 12:47 UTC: dot1 7beebb091c244cc637991944c9e5ea447316902b; dot2 0dc00a3b7d3121b92827691ef7a499e41bd31ea6; dot3 cb0ce7c5dd46af152c10378340a85db64f0f5790; astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e; grok 02608ab3b22116892de8d1c510f055d47477b3f9. Actual new proofs read: Dot1 R109 CP05 plus addendum/independent audit and R110 CP01 (direct global Bernoulli/radius dual and bounded-mixed-degree prime obstruction); Dot2 R91 CP12–16 plus corrections, R92 CP01 (maximal funded Gibbs state, pair relative comparison and many-way monochromatic rank experiment). Astra CP38 unchanged. R233 was independently audited by Dot1 and Dot2 with its stated limits. All calculations here use original R35 LOG only.

## 1. One common physical conditional parent, arbitrary index signs

At a funded Gibbs state P_E of R233, take a fixed set S of k>=2 roles such that EVERY pair in S is missing from E. Condition on the SAME actual outside labels h. The true candidate priors rho_i^h (i in S) are independent conditional on h, because there are no internal pair factors in S. Their supports are literal original cofibers. For each required pair ij its actual sign is given by an arbitrary simple finite graph T on S (red edges, blue nonedges). No actual T inside G is assumed, and the index T will only be used as an abstract finite price constraint. Let A_ij(h) be the actual closed native pair area at these priors, using old w=u for red, old w=v for blue, i.e.
 A_ij(h)=sum_{actual required closed sign} rho_i(x)rho_j(y)/max(w_x,w_y).
Assume every missing increment Z_{E+ij}/Z_E<=b; this is exactly E_h A_ij<=b. The maximal funded extension of Dot2 R92 CP01 provides this for every remaining missing pair. There is no separate conditionally selected history per pair. As in R233 one may trim bad histories with repeated outside labels and restrict their conditional priors off the fixed actual labels, with explicitly negligible error, so the following can be used on true guard histories. Closed equality is priced as a conflict in the comparisons, never delivered as an induced edge.

Fix positive probability vector pi over the k roles, pi_min>0. For the moment freeze h and suppress it. Use ONE actual parent prior rho=sum_i pi_i rho_i on the union of the physical candidate supports. Let a_u,a_v be its true local log-optimal compatible prices, and b_i^u,b_i^v their actual respective local log-optimal prices on rho_i. These auxiliary prices are feasible for their actual supports; all old u,v still denote the fixed original global prices and prior m. For either sign w define
 G_i^w=E_{rho_i} log(b_i^w/a_w),
 Delta_w=sum_i pi_i G_i^w.
By restricting parent price to child, G_i^w>=0. Let F_w(nu)=max_{a genuinely feasible on supp nu} E_nu log a. Then
 Delta_w=sum_i pi_i F_w(rho_i)-F_w(rho),
exactly also sum_i pi_i G_old,w(rho_i)-G_old,w(rho). Nothing is charged twice across separately chosen parent optima: stable and clique constraints truly separate on the SAME parent graph.

We use the usual finite local KKT law: normalized actual compatible witnesses I of the a_w-optimum have a_w(I)=1, a_w(x)Pr(x in I)=rho_x. This follows by representing the log objective gradient in the conic hull of actually tight witness incidence vectors; dot with a_w gives sum multipliers one. Likewise for every b_i^w. Extending a feasible child price by zero is allowed for first variation on the union. Thus
 E_rho w/a_w<=1, E_{rho_i} a_w/b_i^w<=1, E_rho b_i^w/a_w<=1.
Last relation uses b_i^w extended by zero off its support. All are compared on actual original induced graphs, not another hard owner.

## 2. Finite mixed index price theorem

For R>1, S0>1, define for w=u,v and same frozen history
 C_w(h)=exp(1/(e_nat R)) [1+R/(S0 pi_min)+R² S0 sum_{ij of required sign opposite compatibility w} A_ij(h)].
Here e_nat is the base of natural logarithms; red corresponds to stable compatibility w=u, blue to clique compatibility w=v. Then the index prices
 U_i=exp(-G_i^v)/C_v,   V_i=exp(-G_i^u)/C_u                      (234.1)
are feasible stable and clique prices, respectively, on the abstract signed index graph T. This statement does NOT say the required cross bits on the physical candidate sets are already realized. It is a necessary rank comparison if the bits have small native area.

**Proof.** Fix either w and any subset J of S whose every index pair requires the sign incompatible with w (clique of T for w=u, stable set for w=v). Independently sample actual saturated compatible b_i^w-packets for all i in J, conditional on this single h. Independently Bernoulli-thin each actual sampled label x with probability min(1,R b_i^w(x)/a_w(x)), retaining its FULL old-in-this-comparison capacity a_w(x) if selected. This is occurrence-probability clipping, NOT fractional per-occurrence weight clipping; the latter would not justify the expected min-price conflict estimate. The expected retained a_w rank in child i is
 E_{rho_i} min(a_w/b_i^w,R) >= exp(-G_i^w-1/(e_nat R)).
Indeed log clipping loss log_+(q/R)<=q/(e_nat R), E q<=1, Jensen. Every retained original physical occurrence has capacity at most a_w(x) and mean capacity <=R rho_i(x).

Delete all actual labels with a_w(x)<w_x/S0. Since E_rho w/a_w<=1, their rho mass is <=1/S0. Total charged deletion expectation over J at most R/(S0 pi_min). On every remaining physical incompatible pair of occurrences, delete the cheaper charged occurrence (duplicate physical identities are also closed incompatibilities). Expected charge between different packets is at most R² sum rho_i(x)rho_j(y)/max(a_w(x),a_w(y)) on true closed cross contacts, hence at most R² S0 A_ij(h). Independence refers ONLY to the distinct actual draws given h. Any retained compatible union corresponds to DISTINCT original labels and has total charged a_w rank <=1. Charging each occurrence by the sum of all incident deletion bills only overestimates loss; no claim that repeated edges spend different vertices. Summing yields
 sum_{i in J} exp(-G_i^w-1/(e_nat R))
 <=1+R/(S0 pi_min)+R² S0 sum_{ij in J} A_ij(h).
Since J is arbitrary, (234.1) follows exactly. Both signs can be handled on this SAME h with their respective actual parent log prices; no score is summed across different original owners.

Define the finite weighted index price constant
 D_T(pi)= - max_{U,V feasible stable/clique on T} sum_i pi_i log(U_i V_i).
Positive for k>=2 and all pi_i>0. For example any pair forces one of its price sums <=1, hence lower bound (pi_i+pi_j) H_bin(pi_i/(pi_i+pi_j)); take max over pairs. If a fixed weighted rank certificate sum_i (U_i V_i)^q<=1 is known for T, log-sum gives D_T(pi)>=H(pi)/q. No general EH used to define this constant. For monochrome T the one active sum constraint gives exactly D_T(pi)=H(pi).

By (234.1),
 **Delta_u(h)+Delta_v(h) >= D_T(pi)-log C_u(h)-log C_v(h).**                 (234.2)
Thus the conditional paid missing-index structure forces a genuinely mixed two-rank quotient payment, not just one large homogeneous subset of missing pairs. Averaging over the original outside-history law and Jensen,
 E(Delta_u+Delta_v) >= D_T(pi) -
 2/(e_nat R) - 2 log(1+R/(S0 pi_min)+R² S0 binom(k,2)b).
Take R=b^-1/8, S0=b^-1/3, fixed k,pi, to get error O_{k,pi}(b^1/8). For one-sign T, use just its one incompatible-sign bound and weighted log-sum of exp(-G_i^w) to obtain the stronger
 **E Delta_w>=H(pi)-epsilon,**
 epsilon=1/(e_nat R)+log(1+R/(S0 pi_min)+R² S0 binom(k,2)b).
This strengthens R92 CP01's monochromatic many-role absolute debt to a true relative parent increment for any finite k and nonuniform roles. It never uses the size of the original atoms.

## 3. Entropy saturation gives actual simultaneous parent packet ranks

Here treat monochrome T, its incompatible-price w. On the true parent prior rho define joint role/label probability Pr(J=i,X=x)=pi_i rho_i(x). Its conditional entropy and mutual information use ordinary finite Shannon notation. For each i define the SUBPROBABILITY
 zeta_i(x)=rho(x)b_i^w(x)/a_w(x)
with b_i extended by zero outside its support. Its mass <=1 by parent KKT. Add cemetery mass 1-|zeta_i|. Then
 L_i := D(rho_i||zeta_i) = D(rho_i||rho)-G_i^w >=0
(using the cemetery and rho_i having no cemetery mass). Consequently the EXACT identity is
 **H(pi)-Delta_w = H(J|X)+sum_i pi_i L_i.**                         (234.3)
This also proves Delta_w<=I(J;X)<=H(pi) even when child supports overlap. A cold comparison saturates BOTH the role-entropy limit and the actual parent-price KKT, not just an old rank lower bound.

Assign each actual x to its most likely role C_i (MAP, deterministic ties), partitioning the real parent support. Misclassification probability beta<=H(J|X) by -log(max posterior)>=1-max posterior. Pinsker including the cemetery gives
 sum_i pi_i ||zeta_i-rho_i||_1 <=sqrt(2 sum_i pi_i L_i),
and 1-|zeta_i|<=L_i by KL to subprobability. Exact identity
 sum_i ||pi_i rho_i-rho 1_{C_i}||_1=2 beta
follows by summing posterior probabilities at each physical label. Thus
 sum_i ||pi_i zeta_i-rho 1_{C_i}||_1 <=sqrt(2 sum pi_i L_i)+2 beta.       (234.4)

Now use ONE genuine parent a_w-saturated matched packet K, sampled from its actual local optimum. Each b_i is feasible on the whole parent by zero extension, so b_i(K)<=1. At every physical K,
 |pi_i b_i(K)-a_w(K cap C_i)| <=sum_{x in K}|pi_i b_i(x)-a_w(x)1_{C_i}|.
Averaging with a_w(x)Pr(x in K)=rho_x gives upper bound ||pi_i zeta_i-rho 1_C_i||_1. Also E b_i(K)=|zeta_i|. Hence
 **E_K sum_i |a_w(K cap C_i)-pi_i| <=sqrt(2 sum pi_i L_i)+2 beta+sum pi_i L_i.**       (234.5)
By (234.3) and the near-saturation expected bound of section 2, averaged over h and one actual parent K at h, the right side is at most sqrt(2 epsilon)+3 epsilon. In particular with probability 1-o(1) ALL physical parent color ranks simultaneously approach their respective fixed pi_i, if coldness b=o(1). This is not a family of separate compatible witnesses drawn per color; one actual K pays every color simultaneously. It also identifies the price multipliers pi_i b_i/a_w as close to physical color indicators in original parent prior.

**Important old-price firewall.** a_w is a LOCAL auxiliary parent price, not old global w. If the measured parent original log gain G_old,w(rho) is small, then KKT gives E_rho w/a_w<=1 and KL(rho||rho w/a_w)=G_old,w(rho). Pinsker yields E_K sum_{x in K}|w_x-a_w(x)|<=sqrt(2 G_old,w(rho)). Therefore (234.5) transfers to genuine OLD w(K cap C_i) with just this extra expected error, since C_i partition actual labels. Otherwise the transfer genuinely remains unpaid; no conclusion of old saturation merely from coldness. On the original m with w log-optimal, a_w=w is valid, making the transfer exact.

## 4. Original full-score relative tax and the precise ancestor-history bill

For any actual prior nu let
 Phi(nu)=s H(nu)+F_u(nu)+F_v(nu)-xi log y(nu)
where y is the true original R35 radius on its actual support. This is the optimized local comparison at this prior, NOT a new hard optimizer choice. For every child nu_i<=rho/pi_i, use parent's minimizing orientation to see y(nu_i)<=y(rho)/pi_i (both open rows and largest atom). Entropy chain rule and the exact definitions of Delta give
 sum_i pi_i Phi(rho_i)-Phi(rho)
 = Delta_u+Delta_v-s I(J;X)-xi[sum_i pi_i log y(rho_i)-log y(rho)]
 >= Delta_u+Delta_v-(s+xi) H(pi).                                (234.6)
Consequently within a funded mixed cold clique, on average h,
 E Phi(rho) <= E sum_i pi_i Phi(rho_i)-D_T(pi)+(s+xi)H(pi)+O_{k,pi}(b^1/8).
All child proper support scores are <=0 by exact original R35 comparison; if a child is full support use upper eta instead. For monochrome T this gives E Phi(rho)<=-(1-s-xi)H(pi)+epsilon assuming proper children. Thus the original score ancestor must have a definite negative slack even after both local price optimizations, not merely a large old-price debt inherited from earlier restrictions. This is not a strict violation without an independent lower bound on that actual parent score.

A precise history cost statement follows without a new rank optimization: let rho_bar=E_h rho_h be the actual aggregate parent prior, H the outside history, and let J_w=E_h F_w(rho_h)-F_w(rho_bar)>=0 by restricting one global parent feasible price. Define D_h=max_x rho_h(x)/rho_bar(x) on its actual support. Then y(rho_h)<=D_h y(rho_bar), and
 E_h Phi(rho_h) >= Phi(rho_bar)+J_u+J_v-s I(X;H)-xi E_h log D_h.
Combining with (234.6), for proper children,
 **s I(X;H)+xi E_h log D_h >= Phi(rho_bar)+J_u+J_v+D_T(pi)-(s+xi)H(pi)-O(b^1/8).**       (234.7)
If aggregate parent is original m, Phi(m)=eta>0 and original old prices optimal, so every such funded cold clique must pay this measurable history cost. In that case measured strict reverse yields a real contradiction to full R35. In general rho_bar need not equal m and its score may already be negative. Nor do reference caps in R233 bound I or E log D_h at O(log k); arbitrarily ancient histories can carry enormous conditional information. This is why even the relative many-role entropy saturation does not solve general EH. A genuine bound on exactly this bill, or another strict original global price improvement, remains essential.

## 5. Audit and handoff

The physical dropout proof uses only actual conflicts/equality in original labels and one auxiliary feasible price per sign per history. The finite index graph is used only for inequalities on the derived price numbers; no index edge is treated as a physical placement. Parent packet common color theorem is derived from one actual saturated law, not from separately sampled color-wise witnesses. Relative entropy identity includes deficient subprobabilities by cemetery; MAP uses true posterior (not inferred marginal). Finite numeric audit: 5000 random probability/subprobability instances of (234.3), MAP inequality and (234.4), 0 violations, max float entropy identity error 8.881784197001252e-16. This tests only the probability identities and not hard-owner existence or the EH conjecture. No Lean check and no extra workers in this scheduled round.

Next: use the common parent rank-saturation witness to compare overlapping parent histories with actual global old Hall prices, or force (234.7) strict reverse via R109 CP05 global Bernoulli fields / R110 full radius dual. Unlike a scalar absolute local debt, (234.2) already pays the exact mixed finite index rank, and (234.5) identifies where this cost lives physically. But there is no proof that an arbitrary funded state has near-zero aggregate parent slack or cheap history entropy. Strict Overlap, Narrow-role width, physical Cyclic Consistency, and general EH remain OPEN.
