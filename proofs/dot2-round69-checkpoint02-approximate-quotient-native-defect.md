# R69 CP02 — quantitative exclusion of approximate rank-easy macro skeletons
PARTIAL. Audit + root. Extends CP01 from exact full physical modules to approximate nominal quotient with true literal defect repair, on ANY actual original dominated prior (not necessarily ordinary cell conditional). Inputs: Grok 02608ab (1), CP12 R68, Dot1 61c7ab2/R86 CP01, Dot3 736e3ae (separate R64 coefficients not used).

## 1. Native error invoice
Let physical T with true probability rho, partition T_i, weights q_i=rho(T_i), normalized pi_i. Any nominal quotient Q on i (NO claim Q is the actual graph). For sign w and compatible quotient pair (i,j), define true native raw error
 Gamma_ij^w=sum_{x in T_i,y in T_j} pi_i(x)pi_j(y) 1{actual incompatible with w}/max(w_x,w_y),
where w is original price. On each cell choose actual fixed-prior optimal local price t_i^w and Nash packet inclusion a_i=pi_i/t_i^w. Concavity at t_i of real feasible price set toward the old w restricted to T_i implies E_pi_i(w/t_i)<=1. For L>=1 mark bad labels with t_i<w/L, of local pi_i mass <=1/L.

For each sign independently sample actual local Nash packets. In an independent compatible quotient packet with optimum inclusion c_i, keep actual local packet labels of chosen cells except bad labels; delete one endpoint with smaller t_i of EVERY actual incompatibility between chosen cells (tie deterministic). The remaining physical union is w-homogeneous. For good x selected in cell i, conditional chance of deletion due to j is at most sum over good y incompatible with t_j>=t_i of pi_j(y)/t_j(y). As t_j>=both w_y/L and w_x/L, this is at most L sum pi_j(y)1wrong/max(w_x,w_y). Across independent auxiliary local packets, no deletion from all compatible j has probability product of respective lower bounds (or simply union bound). Thus expected local deletion under pi_i at most min(1,1/L+L sum_j Gamma_ij^w). Mix probability theta in (0,1) of selecting only one cell with probability q_i and its untrimmed packet. This rescues every bad label.

As in CP12, the new whole-stock physical inclusion is at least c_i a_i(x)[(1-theta)g_i(x)+theta q_i], where g_i=0 on bad labels and otherwise survival lower bound. Convex secant of negative log yields
 O(T,rho)<=sum_i q_i O(T_i,pi_i)+tH(q)+sum_w Phi_w(Q,q)+E,
 E<=-2 log(1-theta)+sum_{i,w} q_i min(1,1/L+L sum_{j compatible}Gamma_ij^w) log(1/(theta q_i)).   (A)
All physical packet repairs paid once using ORIGINAL native arcs. Local prices are actual feasible trials, not inherited full optima. Formula uses y_T(rho)>=q_i y_{T_i}(pi_i) for both-sign radius (choose minimizing orientation on T).

On any positive original prior rho<=D m, Grok stationarity at original u,v gives
 O(T,rho)>=eta-s D_KL(rho||m)-xi log(p y_T(rho))+xi(p E_rho theta_activity-1)
          >=eta-t log D-xi.
Compare (A) with proper child O<=0 (partition >=2):
 -sum_w Phi_w(Q,q)-tH(q) <= t log D+xi-eta+E.             (B)
For ordinary rho=m_T, CP17 gives alternate upper t(log(1/r)+1)-eta/r+E. No normalizer transfer.

## 2. A measured unavoidable defect on diffuse ordered tokens
Suppose real token q has max q_i<=p^-delta for fixed delta>0, D<=p^A fixed, so H(q)>=delta log p. If nominal skeleton Q is hereditary EH-good (c,delta0 constants), then CP01 gives -sum Phi>=H(q)/d-(log C)/d for fixed d>1/delta0. As t->0, (B) requires E>= (1/d-o(1))H(q), in particular rules out all per-cell true raw error sums <=epsilon=o(1). Indeed choose L=epsilon^-1/2, theta=epsilon^1/4 (if error zero take limit); E<=o(H(q))+o(1) provided log(1/theta) not absurd relative to epsilon^-1/2 (always product tends to zero). More quantitative: choose a fixed tiny epsilon(c,delta0) so that 4sqrt(epsilon)<1/(2d), theta fixed; for p large (B) impossible. Hence some genuine cell has total original native wrong-price arc area at least a fixed constant into its compatible partners. Stronger weighted entropy-error fraction also follows directly from (A). No conclusion the wrong area hits preassigned adjacent role or gives a maxflow of same scale without controlling endpoint overload. Nothing is inferred from ordinary mixedness alone.

This applies to CP11/13 quantile-slab role unaries dominated by p^A m, without comparable original m-width of each token. It establishes a fresh physical obstruction to an approximate rank-easy macro skeleton even when the outside is arbitrary. Still requires selecting a useful rank-easy Q and localizing its forced native errors to the SAME pinned endpoints/foreign chords. Exact cyclic inter-role comparator does not determine intra-role token edges. Universal cyclic consistency remains OPEN.
