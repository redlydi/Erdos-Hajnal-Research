# Round 37 — common-owner randomized quotient composition and its budget barrier

PROVEN. This incorporates the full original KKT comparison, not separate local normalization gains.

For an arbitrary finite genuine joint law (X,J) with X~mu, let rho_j=law(X|j), w_j=Pr(J=j), T_j=supp rho_j. Within each actual T_j choose disjoint real modules C_ij, and contract each to a distinct actual representative, leaving a true induced quotient Q_j. Push rho_j to quotient prior. Assume Q_j proper; if any Q_j=V, omit its share of eta. Define G_j=-D(T_j,rho_j)-E_rhoj log(uv), Delta_ij=D(C_ij,rho_ij)-sH(rho_ij), where rho_ij is the conditional prior on that actual module. Then
    eta+sum_j w_j [G_j+sum_i rho_j(C_ij) Delta_ij]
       <= s I(X;J)+xi sum_j w_j log(p y_Qj(push rho_j)).      (RQ)
Proof. For a true module partition the exact graph weighted price factorization follows by normalizing each sign's module price by its own homogeneous capacity and using the resulting capacities as quotient weights. Conversely lift any feasible quotient weights by multiplying by the feasible module weights. Consequently the optimized entropy score on Q_j is the one on T_j plus sum_i rho_j(C_ij) Delta_ij, with its own quotient y. Apply the proper comparison to Q_j for its actual pushed prior. Substitute old KKT into the mean log weights on T_j; sum over j. Active linear terms cancel because sum_j w_j rho_j=mu, and the divergence sum is I(X;J), proving RQ. Modules in different contexts need not coincide, but there must be one actual channel with the original barycenter. This includes the deterministic physical partition case: in T_a of width w_a, every module of original width <=1/p gives y_Qa<=1/(p w_a). The common actual partition then has
    eta+sum_a w_a G_Ta+sum_i mu(C_i) Delta_Ci <= t H((w_a)_a).
Together with ES this forces total pwide local-module coverage W<=4t H(partition)/(xi h), including overlapping modules disjointified within each real partition cell. For one guard pair no-J partitions the negative stock into 3 failure classes X_j anticomplete to their respective wings Y_j; in X_j union Y_j the wing is a module. But their total old width <=2/p, much too small to pay constant entropy in the known hard scales. A common low-entropy failure coloring is now a precise route, not a proved consequence of no-J.

## Exact lower budget bound for pooling a few wings per history
Suppose each j contracts at most k>0 actual modules Y_ij of original mu mass <=1/p. Put gamma_i=rho_j(Y_ij), gamma=sum_i gamma_i, E_j remaining actual support, W=E_j gamma (average over the history variable). Then necessarily the right side of RQ is at least
    t W log(p/k)-t H_bin(W)-xi(1-W).                       (RB)
Proof. y_Q >= every gamma_i since a quotient atom is that mass, and y_Q >=(1-gamma)y_E(rho_E) by restriction of both row signs and atom maxima. The old unchanged-price comparison gives xi log(p y_E)>=-s KL(rho_E||mu)-xi (discarding favorable terms); if residual empty omit. Weight these log lower bounds by gamma_i and 1-gamma. In the exact divergence decomposition
    KL(rho_j||mu)=sum_i gamma_i KL(rho_i||mu)
       +(1-gamma)KL(rho_E||mu)-H((gamma_i)_i,1-gamma),
the residual divergence cancels in s KL + xi log(p y_Q), while KL(rho_i||mu)>=log p. Thus the per-history lower bound is t gamma log p-t H((gamma_i),1-gamma)-xi(1-gamma). Jensen and H<=H_bin(gamma)+gamma log k give RB. If gamma=1 or 0, use the usual zero conventions. This is purely a necessary lower bound on the real budget, not an upper bound on G. It shows why known local ES surplus alone (~xi h W with h<<log p) cannot pay that lower budget when k fixed and substantial W. Need additional original rank prices or almost-p-many contracted modules simultaneously, not merely more independent histories.

## Atom-scale repeated guard pairs
For arbitrary disjoint actual pairs (unequal atoms permitted), let U be the pair/singleton label, h_pair=H_mu(X|U). If one true deletion B of mass q hits every splitter triple {i,j,y} with {i,j} paired and y distinguishing their signs, every intact pair becomes a true module in the remainder. For a pair its D equals binary entropy (regardless of its internal edge), so Delta=(1-s)H(pair). Pushed quotient atom <=2M<1/p. The entropy chain shows intact pairs retain weighted entropy >= h_pair-H_bin(q)-q log2: record deletion flag in addition to U, then any conditional entropy of deleted vertices <=log2. MC1 therefore gives
    (1-s)h_pair <= (t+1-s)H_bin(q)+(1-s)q log2.
If B avoids paired vertices, obtain sharper (1-s)h_pair<=t H_bin(q). This works at arbitrary atom scale; no conversion from raw error density to true vertex cover. It forces actual splitter mass but not its confinement to specified exterior roles.

## Universal single-root two-rank toll (new, exact finite)
For any Q=E union {r} with genuine prior root mass g in (0,1) and conditional rho on E, define
    L(g)=2 H_bin((1-g)/2)-2(1-g)log 2.
Then D(Q)>= (1-g)D(E,rho)+L(g).
Proof: take actual optimizing feasible U,V on Q and optimizing a,b on E. E's actual matched stable law has weighted inclusions rho at prices a. Put A={x in E:x not adjacent r}, alpha=rho(A). Thus E_rho(U/a)<=1 and E_rho[1_A U/a]<=1-U_r: restrict that actual old local packet to A and add r in Q. Likewise E_rho(V/b)<=1 and E_rho[1_{E minus A} V/b]<=1-V_r. Jensen/log-sum yields -E_rho log(U/a)>=d_+(alpha||1-U_r), where d_+ is binary divergence if alpha>1-U_r and zero otherwise. To see the bound, choose total mean ratio<=1, A contribution<=1-U_r, and maximize average log ratio; the unconstrained optimum has contributions alpha,1-alpha, and otherwise optimum at A contribution 1-U_r, complement U_r. Same for clique with 1-alpha. For each sign minimize over root price z∈(0,1]:
    min_z[-g log z+(1-g)d_+(alpha||1-z)]
       =H_bin((1-g)alpha)-(1-g)H_bin(alpha).
The minimizer is z=1-(1-g)alpha, including endpoint conventions. The sum of this expression at alpha and 1-alpha is convex and symmetric (differentiate twice on (0,1)); minimum at alpha=1/2 is L(g). This proves the claimed finite rank toll.

Since y_Q>=max{g,(1-g)y_E}, actual optimized score satisfies
    score(Q)<= (1-g) score(E)+t H_bin(g)-L(g).
For proper E in original hypothetical owner score(E)<=0 at every prior. Consequently ANY positive actual quotient at a prior with one root g must have L(g)<t H_bin(g). In particular for every fixed a0<2log2 and t sufficiently small, g>=exp(-a0/t) excludes a positive score: as g→0 L(g)=2g log2-O(g²), H_bin(g)=g log(1/g)+O(g), and on compact intervals of (0,1] the ratio L/H is bounded below (limit at 1 is 1). This prevents concentrating excessive conditional mass on a single paid wing even if its true local entropy is large. It does not show marked failure impossible because under-threshold aggregate roots remain available.
