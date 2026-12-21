# Robust triangle tests: actual low-degree split, old-price costs, and an obstruction

Status: PROVEN quantitative implications and countermodel to a reduced invariant set. The positive transversal triangle under the FULL normalizer, canonical strict overlap, and general EH remain OPEN. The countermodel below has both exact matched rank laws and all-scale degree recurrence, but fails the full rank/score comparison on a real macro-block. It is not a fixed-H-free hypothetical counterexample. No Lean compilation.

Inputs: Dot-1 [a3db4f8](dot1-coherent-both-sign-refinement.md) and [6a91770](dot1-recurrence-countermodel-and-covariance-price.md); read-only Dot-2 60f1b4f, Dot-3 6ae701b, Astra 56fa40b. Real Astra 6.2 Ultra workers checked the price and structural directions. The elementary sparse host used below was independently found in the initial audit.

## 1. Exact consequences of a failed signed triangle on passing banks

Let A,B,C be disjoint genuine stocks with their old conditional priors nu_i, and suppose every pair passes the robust subcut test (at any prescribed sign) of a3db4f8: any two subparts of respective relative masses >=delta have strictly positive integral for the required sign. If no triangle realizes the three prescribed signs, then for every literal label x in each stock at least ONE of its two correct-sign neighbor stocks has conditional mass <delta. Otherwise the two real neighbor sets pass the opposite pair test and complete the triangle. Thus the failed triangle gives a pointwise split on all three original stocks, not the failure of a fabricated joint sample. Raw conditional degree is being tested here; it cannot be identified with the old-price integral.

### An information bill for the actual pair laws

Take each true requested-sign subflow gamma_ij of mass m_ij>=1-epsilon with unaries <=nu_i,nu_j, and let Q_ij=gamma_ij/m_ij, with its own marginals. Define l_ij=nu_i({x: correct-sign degree to j <delta}), so sum_{j≠i} l_ij>=1 in all three stocks. Conditional Y|X at a low-degree x is supported on a set of nu_j-mass <delta, hence its divergence relative to nu_j is at least log(1/delta), by grouping that set against its complement. The Q_ij x-prior of this class is at least (l_ij-epsilon)_+ (the unnormalized marginal has lost at most epsilon from the old prior). The y-marginal's divergence to nu_j is at most log(1/m_ij), since it is dominated by nu_j/m_ij. Chain rule therefore gives
```
 I_Qij(X;Y) >= (l_ij-epsilon)_+ log(1/delta) - log(1/m_ij).
```
Reverse endpoints and average the two estimates. Summing all three pairs yields the necessary inequality
```
 sum_{i<j} I_Qij >= (3/2-3epsilon) log(1/delta) - 3 log(1/(1-epsilon)).
```
No joint triangle law is assumed. The mutual information is of EACH actual normalized pair, and can be large because old prices can be ultralight. This is a sufficient triangle criterion when independently constructed real flows beat the displayed bill, not a proof a cheap-enough entropy law must exist.

### Same-price composition without multiplying caps

In the all-positive target case, compose actual positive transports on A-B and B-C on the true shared conditional prior nu_B:
```
 gamma_tilde(a,c) = sum_b gamma_AB(a,b) gamma_BC(b,c)/nu_B(b).
```
It has mass >=1-2epsilon since its two normalized B-loads are <=1 and their deficiencies sum to <=2epsilon. Both outer marginals are bounded by the old nu_A,nu_C. If the two original edges of the path have individual cap L0 nu_i nu_j/max(u_x,u_y), then gamma_tilde has cap L0 nu_A nu_C/max(u_a,u_c), NOT L0 squared. When u_a>=u_c bound the first factor by L0 nu_A nu_B/u_a and sum the true unary bound of the second; the other ordering uses the second factor instead. No positive triangle means gamma_tilde lands entirely on actual NONEDGES. Thus each outer pair admits a negative flow subject to the ORIGINAL STABLE price cap as well as a positive one at that cap. The conclusion is cyclic in the three stocks. Negative flows from the basic pass criterion used clique prices v; this is a genuinely different bound but not a cyclic gluing theorem.

### Use the genuine optimizer, not a low-raw-degree substitute

For a fixed arrow E subset A with nu_B(N(x))<delta for every x in E, use any actual stable packet in B with expected old income kappa and inclusion caps R nu_B(y)/u_y. On any true T subset E its clipped loss hh(x) from the covariance-price lemma in 6a91770 satisfies, for tau>0,
```
 hh(x) <= R delta/tau + R L_tau(x),
 L_tau(x)=1_{u_x<tau} sum_{y in N(x) intersect B:u_y<tau} nu_B(y)/max(u_x,u_y).
```
Indeed the union bill for the cheaper deletion at a vertex is bounded by the sum of cheaper endpoint weights, and dividing by u_x gives exactly the normalized min-price expression. Pairs with either old price >=tau pay at most R delta/tau. Under the full optimizer's exact (2) we thus have
```
 D_Ber^-(E_{mu_T} hh || kappa)
   <= s log(1/mu(T)) + xi log(p y_T(mu_T)) + xi(1-pi(T)/mu(T)) - eta.
```
This gives a direct conditional threshold: if R delta/tau is small and the budget is less than D_Ber(kappa/4 || kappa), actual low-low-price pairs must supply the residual covariance, or there is a strict price contradiction. Conversely, if L_tau is small at every point of a true T, apply the SAME original packet and inequality on each actual U subset T. Any pointwise guarantee hh<=kappa/4 forces
```
 y_U(mu_U)>=p^-1 exp[(D_Ber(kappa/4||kappa)-xi+eta)/xi] mu(U)^(s/xi)
```
by dropping the favorable active term. Thus a real low-low-price obstruction or a hereditary high internal radius must be paid; small ordinary degree alone does not provide free cleanup.

There is also a separate exact clique-price saving on an unclipped triangle-free union T=A union B union C. Let q_i=mu(T_i)/mu(T) denote the three BANK fractions, where T_1=A,T_2=B,T_3=C. An actual clique meets at most two of these banks. Taking local actual feasible clique-price vectors and multiplying them by factors d_i with d_i+d_j<=1 for all distinct i,j gives one feasible price on the real union. Writing G_c(i) for the conditional original clique log gain, this gives
```
 G_c(T) >= sum_i q_i G_c(i) - C_2(q),
 C_2(q)=log2 for max q_i<=1/2, and h_bin(max q_i) otherwise.
```
To verify C_2, maximize sum q_i log d_i. If q_max<=1/2, the optimum at all d_i=1/2 has nonnegative multipliers q_i+q_j-q_l on the constraints for ij. If q_1>1/2, use d_1=q_1, d_2=d_3=1-q_1 and nonnegative multipliers q_j/(1-q_1) for the constraints 1j, zero for 23. The objective is concave, so these conditions certify optima. This saves log(3/2) versus the arbitrary-union entropy cost at balanced q, but local gains are not proved large enough. Combine with any TRUE stable-side gain on T before testing (2); using separate virtual carriers would invalidate the comparison.

## 2. A real robust-pass countermodel retaining recurrence and both matched laws

First build a finite tripartite host on N vertices per bank with no all-positive transversal triangle, at least q|S||T|/4 edges on every subcut of cardinalities >=N^(15/16), q=N^-3/4, and max interbank degree <=2qN. Independent Bernoulli(q) edges have at least q|S||T|/2 on all tested subcuts w.h.p.: minimum mean N^(9/8) beats 3*4^N cuts. Chernoff gives the maximum row bound. There are at most N^1 transversal triangles w.h.p. by Markov (mean N^3/4). Kill each original triangle by at most one edge deletion, retaining the subcut bound because N=o(N^9/8). This host alone already refutes an implication from the robust pass test to cyclic embedding with exact uniform ambient rank budgets (u=1/alpha, v=1/2), but fails the inherited floor.

The following lift shows the gap is not repaired by adding weak joint rank floors, both exact matched laws, tiny atoms, and both-sign degree recurrence. Let P tend to infinity through integers, take N=P, q=N^-3/4, d=1/P, t0=P^2, L=ceil(200P t0), k=ceil(200 t0/log P), and n=3LkN floor(exp(t0)/(3LkN)). Partition the real n labels into 3 equal macros of m=n/3. Within each macro use the exact aligned L-sized stable-color and orthogonal k-clique partition construction of 6a91770, with independent Bernoulli(d) on all unforced cross-color pairs. Also divide each real macro into N equal type cells indexed by the corresponding host bank. This type division need not match the other two partitions. Across macro-blocks only host-allowed type pairs can have edges: place independent Bernoulli(d) on those real eligible pairs, excluding same aligned stable color; all other cross pairs are absent. No choice of those Bernoulli edges can give a positive transversal real triangle.

### Robust cross subcut test on ALL physical subsets

For physical S,T in two macros write r_i,s_j in [0,1] for their fractions inside the respective type cells. In the host, count weighted type edges by integrating the unweighted cut counts at every pair of level sets {r_i≥a},{s_j≥b}. If a cut relative width |S|/m is >=2N^-1/16, then ignoring levels with <N^(15/16) occupied types loses at most HALF of sum_i r_i (integral loss <=N^(15/16)). Likewise for T. The host bound therefore leaves at least (q/16)|S||T| real allowed pairs. At most L|S| are excluded by aligned colors. Since m is exponential and tested widths are >=2N^-1/16, eventually at least (q/32)|S||T| remain eligible. The expected number of real edges across these genuine subcuts is >=d q |S||T|/32. A union bound over all real tested cuts, using exp(-Omega(dq delta^2 m^2)) versus 3*4^m, gives actual edge density >=dq/64 on each when delta>=2N^-1/16. Likewise all physical cross rows have degree <=4 d q m: at most 2q m eligible labels per row, Chernoff and union over n. For tested widths delta the density of nonedges is >=1/2 for large P.

### Matched laws, floor and genuine local recurrence

The orthogonal stable color and clique partitions survive unchanged. As in 6a91770, each macro has stable number at most L: for L+1 candidates, a dominant color of at least L/2 costs at least L*ell/2 Bernoulli nonedge trials for ell outsiders and there are at most n^(ell+1)L^(ell-1) candidates; otherwise there are at least L^2/4 trials. Planted positives only help that upper bound. Hence alpha(G)=3L, using the literal aligned classes. For clique candidates k+1 use the entire owner's planted clique partition. A dominant group (m0>=k/2, ell outsiders) costs at least k*ell/2 Bernoulli successes, unless forbidden pairs make it impossible; when all planted groups have <k/2 occupancy there are at least k^2/4 trials. Since k log P>=200 log n asymptotically (the small rounding only improves this), the union bounds give omega(G)=k w.h.p. Consequently u=1/(3L), v=1/k, and uniform actual class / clique laws exactly match the original uniform mu in both signs and optimize both price vectors at that fixed mu. These graphs can be chosen to realize each fixed H (within same-macro trial groups with mutually distinct stable colors and planted clique batches; use disjoint labels across trials), not to obey fixed forbidden age.

For every physical same-macro subset of size >=n^(1/4)/10, uniformly its average degree is between d times its size divided by 2 and 3d times that size, by ordinary Chernoff, deleting at most (L+k) unavailable Bernoulli candidates per row and adding the planted clique edges. The probability uniform over all sizes tends to one because d n^(1/4)>>log n. Given any actual S of size >=sqrt(n), work in its largest macro slice. Repeated min-degree stable selection removes at most a 4/P fraction while above n^(1/4), so gives at least P log n/25 stable labels; repeated max-degree clique selection retains at least a 1/(2P) fraction at each step while above n^(1/4), so gives at least log n/[6 log(2P)] clique labels. Thus the old normalized rank product is bounded below by an absolute positive constant on every such S. For smaller S the singleton product 1/(3Lk) dominates B mu(S)^s when s=1/log P and B a small absolute constant (since mu(S)<=n^-1/2). In particular the optimizer's weaker floor at K=e^-xi p^-xi holds with xi=12 log(log P)/log P, as K goes to zero.

Max global open sparse row is (1+o(1))d/3, since all internal rows are concentrated at that mass and cross rows add O(dq). Hence actual p=(3+o(1))P. Uniform lower Chernoff across every S with |S|>=sqrt(n), counting intramacro Bernoulli tests across its three actual slices, gives average degree conditional fraction at least (1-o(1))d/3 (sum of slice squares >=|S|^2/3). Opposite sign has a positive conditional fraction by the upper bound inside the largest macro slice. For smaller S, alpha and omega <=3L ensure y_S(mu_S)>=1/(6L) by the greedy maximum-degree inequality in both signs when |S|>=6L, and by the largest atom otherwise. This exceeds mu(S)^lambda/(ep) for lambda=s/xi, since log n≈P^2. The full all-scale two-sign degree recurrence therefore holds. All these events have probability tending to one on the SAME owner.

With uniform prices, the actual positive old-price integral on every tested subcut is >=(3L) d q delta^2/64, and the negative is >=k delta^2/2. For example, delta=exp(-sqrt(log p)) is in the allowable scale; so is delta=exp(-b/(2t)) for fixed b>0 and t=s+xi, eventually. Both signs robustly pass at threshold 1/L0 with L0=C delta^-4 for any constant C>=1, since Ld q is polynomially large. The 3 banks truly pass and still have no positive transversal.

The weak absolute floor B here cannot replace the stronger three-bank income or the exact radius-sensitive score: EACH full macro has alpha_u=1/3 and omega_v=1 while w=1/3 and p y_T=(3+o(1)). Thus the proper-support price gain log3 is not paid by (2), and the strong radius-sensitive floor fails as in 6a91770. In particular do not present this as a counterexample to the full precursor of a3db4f8 (which may require a larger old income), or to any fixed-H optimizer. Its purpose is to show that coherent robust cut conclusions plus even matched local invariants do not by themselves imply cyclic placement.

## 3. Next exact gap

The next decisive step is an original-score comparison that forces either a sufficiently low-information compatible triple or a full-price violation in the low-low-price branches. Important scale audit: in the intended broad sparse regime z_i=p^(-o(1)) and delta=p^(-o(1)), the ambient real sparse cap already gives every positive bank degree <=1/(p z_i)<<delta, regardless of triangles. Old matched stable exchange also gives u_x<=mu(N[x])=O(1/p), so a cutoff tau much larger than delta puts all old prices in the low branch. At these defaults neither the raw split nor its bare entropy bill distinguishes the two outcomes. The missing comparison must see substantially smaller, old-price-relative neighborhood scales or directly use the original full-score/covariance test. More or stronger ordinary two-stock transports without that comparison do not finish the cyclic step. General EH remains OPEN.

Supplementary finite checks: 8,192 exact dyadic weighted host-cut identities and 131,072 endpoint comparisons for the preserved price cap. The inequalities proved above, not these finite checks, establish the results.
