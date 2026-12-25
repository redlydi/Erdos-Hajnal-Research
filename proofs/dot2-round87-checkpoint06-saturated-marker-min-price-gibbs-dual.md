# R87 CP06 — complete physical foreign-constraint price extension via marker Hall

**PROVEN full original R35 necessary condition**, new route to rank payment. Rank lane + root extension. Sync CP01. Unlike tangent comparison of R86 CP15, this constructs actual feasible prices on EVERY original label and pays all foreign compatible packets in one Hall argument. Dummies below encode unused rank capacity only, never actual graph vertices or edges.

## Saturated and near-saturated true marker extension
Let I be an actual stable packet of old u-weight a<=1. For each actual x define closed-red footprint D_I(x)=I∩N_red[x] (identity allowed in this rank invoice). If a<1 include one abstract tariff slot 0 of weight 1-a available at EVERY x; if a=1 no slot, D_I(x) nonempty by maximality. Let r_a=u_a on I, r_0=1-u(I), genuine probability on the tariff index set. For any positive multipliers lambda_j with sum r_j lambda_j=1, define the actual price
 u'_x=u_x min_{j available at x} lambda_j.
It is feasible on the SAME original graph. Indeed for any actual stable S and T⊂S, the real stable union T ∪ (I\N_red[T]) gives u(T)<=u(D_I(T))+1-u(I). Weighted Hall sends actual row weights u_x of S to marker capacities r_j by the genuine closed red footprint arcs and slack slot. Sum of actual u'_x over S is <= sum_j r_j lambda_j=1. If T intersects I, closed neighborhoods remove duplicates, so union disjoint. The same proof for actual clique J, old v, closed blue footprints (identity plus actual nonedges), gives simultaneous feasible v'_x=v_x min available kappa; every actual clique constraint is paid. There is NO assumption a locally optimal price is globally feasible.

For any actual prior rho, define K_I(rho)=min over real row-rho footprint couplings (with slack slot if present) of D(marker marginal||r). Then
 sup_{lambda>0, E_r lambda=1} E_rho log min_available lambda = K_I(rho).
Proof for fixed lambda, rowwise min equals min over row-rho couplings of expectations of log lambda. On compact multiplier simplex with each lambda>=epsilon small, minimax (concave continuous log in lambda, linear in joint coupling) swaps max/min. As epsilon↓0, for any fixed marker marginal gamma, sup E_gamma log lambda=D(gamma||r), by Gibbs. Passing min to limit valid by compactness of couplings: each finite epsilon objective continuous, monotone to continuous KL on finite positive r, so uniform convergence (or compact limiting optimizer argument). No external service or graph model. Mirror K_J.

R35 Euler from Astra Round35 §1 (d4c0d12... branch lineage) implies necessary for every rho on actual labels
 K_I(rho)+K_J(rho) <= s D(rho||m)+xi log(p y_V(rho))+xi(1-p E_rho theta).
Here theta is the old genuine active atom/open row mixture of original sparse orientation; both extension signs share ONE prior rho. This follows by evaluating original objective with the two feasible prices, then taking independent multiplier suprema at the SAME rho. For rho with zeros use continuous limit, unit original feasibility unchanged. At rho=m, both KL costs exactly zero, equivalent actual weighted Hall couplings to original marker tariffs.

## Exact row Gibbs version
Fix multipliers and let ell_x=log(u'_x/u_x)+log(v'_x/v_x). Let rows be all actual open red indicators and atom indicators; Y(rho)=max_R E_rho R (chosen original sparse branch, an upper bound on actual winning y). Since original full score bounds the choice, for each beta>0 some actual convex row mixture theta' satisfies
 s log sum_x m_x exp((ell_x+xi p theta_x-xi beta theta'_x)/s)+xi log(beta/p) <= 0.      (*)
Derivation: original Euler gives E_rho ell+xi(p E_rho theta−1)-sD(rho||m)-xi log(p Y(rho))<=0. Use exact -log(p Y)=sup_{beta>0}{log(beta/p)+1-beta Y}. For any fixed beta maximize over rho, replace -beta Y by min over actual convex row mixtures -beta E_rho theta', and apply finite concave-linear minimax on compact simplices. Gibbs optimization over rho yields (*). Both prices already true feasible on full V, so this is not a rooted comparison. If winning sign changes for rho, chosen red radius can only weaken test (correct direction).

## Simultaneous physical row cut certificate (root)
At beta=p, for an actual list of sets W_i of masses w_i>0 on which ell_x>=ell_i, Jensen in (*) gives each necessary lower constraint for the SAME theta':
 p sum_{x∈W_i}m_x theta'_x >= pi(W_i)+(w_i/xi)[ell_i-s log(1/w_i)],
 where pi=p m theta.
Therefore for EVERY nonnegative vector b_i,
 max_actual_row R p sum_i b_i m(R∩W_i)
 >= sum_i b_i{pi(W_i)+(w_i/xi)[ell_i-s log(1/w_i)]}.                  (**)
If strict opposite inequality is established, original full optimizer contradicted. Even overlapping sets allowed: one actual row, one linear separator is used, not separate independent radius refunds. For a genuine protected stock all its stable marker footprints lie inside prescribed groups, choose lambda high there; exterior labels pay min factor as in true price definition. If nearunit I has slack slot, choosing its multiplier small caps the gain on all labels; include that cost honestly.

A stronger version uses arbitrary mixture weights q_i over DISJOINT actual W_i, log-sum over these contributions in (*) to get weighted sum of row constraints with s D(q||w) in place of sum q_i log1/w_i. This follows directly by applying Gibbs on the terms m(W_i) exp(ell_i/s+xi(pi(W_i)-p theta'(W_i)_m)/(s w_i)); no omitted exterior assumed favorable.

**Limits:** original full optimizer DOES imply these exact constraints; what remains unproved is a family of protected real phase stocks with enough gain and incompatible actual-row coverage under arbitrary no-ring. If every label hits many marker groups, the min-factor can be small and the Gibbs test vacuous. Partial stationary or rooted constraints alone are not substituted.
