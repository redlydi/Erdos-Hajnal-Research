# R148 CP03 — a direct relative full-score debit for FAILURE of the common star (not pairwise coldness)

**PROVED, PARTIAL.** Parent 7aa41c4cf634921377baea77af22421bdb610bb1. A direct same-carrier dual to CP02, upgrading Dot3 R294e (609665e401b7aedf919d12c8febd84f5bf1b285b). This invoices the actual missing common column even if every pair has a good native flow. Dot3 latest b8e42b5376d1ed3b2bc201e57a7b13ed739cb968 R294f; other verified heads CP02.

## 1. Relative common-star deficit

Actual disjoint banks Y_1,...,Y_k,X, actual normalized priors d_i,d_X, d=sum θ_i d_i + θ_X d_X with positive θ summing to one. All arms use the SAME conflict sign, red for consumed stable price w=u, or blue for consumed clique w=v (canonical Strict Overlap uses all red arms). Define
 n_i(x)=sum_{y in Yi required-sign to x} d_i(y)/max(old w_y,old w_x),
 j=E_{d_X} product_i min(1,n_i(x)).
No pairwise cut-cold assumption. Write f_U for maximum single-rank log-price income at prior d on true union U, f_i on actual bank i at d_i. Let w_U be its local true optimum and mix w'=(1−δ)w_U+δ old w, feasible on U. For every bank j0 select genuine local saturated compatible packet with its own local optimal price p_j0 and independently clip labels with probability min(1,L p_j0(z)/w'_z). Let R_j0 be expected retained w'-rank, G_j0=f_j0−E_{d_j0} ln w'. As in R294e, old restricted w' feasible and local KKT imply E_d(w'/p)<=1; Jensen and ln_+(z/L)<=z/(eL) give
 ln R_j0 >= −G_j0−1/(eL), 0<R_j0<=1.
Actual clipped incidence <=L d_j0(z)/w'_z.

Fix h0 in (0,1). Partition literal physical X into X_1,...,X_k and Hot by the first i with n_i(x)<=h0; Hot has d_X mass <=j/h0^k. Use ONE actual clipped X packet; let R_{X_i} be expected retained w'-rank of its part in X_i, and R_Hot similarly. R_Hot<=L j/h0^k, and sum_i R_{X_i}=R_X−R_Hot exactly. For each i, merge its independently drawn clipped Yi packet with X packet restricted to Xi. Delete a cheaper endpoint for every actual cross conflict. Its expected price cost <=L² h0/δ because w'>=δ old w and n_i(x)<=h0 on Xi. The merged set is genuinely compatible, w' feasible, so
 R_i+R_{X_i}<=1+L² h0/δ.
Sum these inequalities, never charging different entire X packet copies:
 R_X+sum_i R_i <= k + E,  E=kL²h0/δ + L j/h0^k.                 (148.1)
With a=min_j θ_j, use −ln R>=1−R and the Jensen bounds to get
 sum_j θ_j G_j >= a(1−E)−1/(eL).
Since E_d ln w'>=f_U+ln(1−δ), this yields
 **sum_j θ_j f_j−f_U >= a(1−E)−1/(eL)+ln(1−δ).**              (148.2)
A sharper explicit gap is the minimum of −Σ θ_j ln R_j over 0<R_j<=1, ΣR_j<=k+E, minus the same two clipping/mixing terms. No phase entropy is charged.

For j→0 choose h0=j^(1/(2k)), δ=h0^(1/4), L=h0^(−1/8). Then E=O(k h0^1/2 + j^1/2 h0^−1/8)=o(1), other costs O(h0^1/8). j=0 use the limit. In hard superpoly-small j families, errors are superpoly-small. This remains valid with arbitrarily ancient or unbalanced θ; a may be supertiny, so strict gain needs a larger than errors. The theorem is for simultaneous star failure, not inferred from three independent flows.

## 2. Original full-score relative comparison and atlas

Other rank's optimum on U <= weighted bank optima by true restriction. Exact entropy split and actual radius restriction give
 **F_U(d)<= Σ_j θ_j F_j(d_j)+(s+ξ)H(θ)−a(1−E)+1/(eL)−ln(1−δ).** (148.3)
Thus on a proper U with fixed balanced θ, cold joint j forces a fixed absolute deficit, even if NO pair is cold. For an actual probability atlas d^h on actual physical supports with barycenter original m, apply Dot3 R294c exact old-score identity. Weight (148.3) by actual atlas probabilities. Since M_j<=0 for proper true banks, a full original contradiction follows if
 E_h[a_h(1−E_h)−1/(eL_h)+ln(1−δ_h)−t H(θ_h)]
            > s I(H;Z)+ξ E_h ln(p y_h) −η.
This is strict old-score payment, with precisely one use of each actual mixture weight. No requirement of pairwise coldness and no entropy of the internal Xi phases. If all branches balanced with fixed θ and overall actual information/radius overhead o(1), no joint-star-cold atlas can cover original m.

For fixed ordinary priors d_i<=D_i m and target d_X<=D_X m, literal original J on these banks controls j from above by D_X ∏ max(1,D_i) J (max old denominators >=w_y). Thus original numerical noJ implies cold j uniformly at fixed polynomial D_i. The converse needs actual reference bank width and guards. For native donor priors d_i<=poly m/u_y, this argument instead measures a higher-price joint star; numerical noJ does NOT imply cold j.

## 3. Balanced-star version of CP02

CP02 can use balanced reference weights bounded below by a fixed constant instead of a nearwhole X. At penalized local optimum draw FLAT packets on X and each source, all b_i,b_X>=1−o_const(1) from the conditional local hereditary rank floor (choose κ sufficiently tiny). Actual independent packet merge gives unnormalized flow to X with mass>=b_i+b_X−1, columns<=b_X ρ_X/ρ(X), rows<=b_i ρ_i/ρ(Y_i), cap product b_i b_X normalized priors/max local price. The target column common to all arms has mass>=b_X−Σ_i(1−b_i). Trim by old-price Markov and density as CP02; all next estimates unchanged up to fixed constants. Mixed sign allowed for this constructive version, since normalized X marginal is the same although its stable/clique packets differ. CP03 dual uses one consumed sign. This is one actual local comparison, not separate optimizers on each pair.

**Remaining**: construct actual low-cost cold atlas of literal original wings, or force measured nearcriticality of a reference with ordinary conditional wing priors. CP144's aggregate ordinary donors do not imply this; ultraancient narrow source probabilities and high conditional information can still dominate (148.3). No full original proof.