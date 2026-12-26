# R104 CP04 — pooled exact conditional stock-splitter capacity, no minimum history mass

**PARTIAL.** Descent lane; independent audit PASS. Extends original R101 CP02 ebed444d251657b2fe22830cd67de1e4cf06c68c (arbitrary small actual modules, uniform entropy invoice (101.2), true representative contraction), R100 CP03 087d0e1... exact score accounting. R35 LOG only. Gives simultaneous donor-unary AND per-record conditional density for an arbitrary family's genuine nonconstant splitters. No assertion that a particular mixed word or balanced split is forced.

## 1. The exact pooled flow theorem

Let finite actual record law Γ_h≥0, total W<=1 (no positive lower bound), each record an arbitrary true stock S_h⊂V, b_h=m(S_h)>0, b_h<=1/(4p). Every frozen guard of record h lies outside S_h and has a constant actual bit on all S_h. Assume max_{x∈S_h}m_x<=ε0 b_h for ε0<=1/4, and the SAME normalized membership cap
 sum_h Γ_h 1_{x∈S_h}/b_h <= L0 for every actual label x.
This holds, for example, if a supplied ordinary-unary donor label law was decomposed into these actual conditional stocks (see §3). It must not be inferred from separate marginal histories.

Let eligible exterior y be outside S_h and all frozen guards, with genuinely nonconstant adjacency on S_h. The actual flow P(h,y)>=0 is supported on eligible pairs, with row cap Γ_h, common donor column cap L2 m_y, and exact conditional cell cap
 P(h,y)<=L1 Γ_h m_y/b_h.
Write c=1/(2 max(1,L0)), θ=1/(8p), c0=1/25 (101.2), Q*=3 θ² c0 ξ/8, A0=s+ξp+3Q*. If L1>=4 A0/Q*, any maximum flow has deficit
 W-|P| <= 4 A0 W/(Q* c L2).
For polynomial L0, all constants needed to achieve any specified inverse polynomial relative error are polynomial in p (s/ξ→0). No absolute atom-scale error, no minimum b_h or W. This is a true physical flow on SAME record histories.

## 2. Proof by one pooled deletion and actual module contraction

Let δ_h=Γ_h−sum_y P(h,y), δ=sum δ_h. Define D saturated common donor columns, with m(D)<=W/L2. For every residual row δ_h>0, define D_h as exterior eligible saturated cells of that row; m(D_h)<=b_h/L1 by summing their used capacities. Every eligible splitter from this row belongs to D or D_h, else one positive increment is feasible. No residual path assertion needed.

Independently select each record with probability τ_h=c δ_h/b_h. This is <=1/2 by normalized membership (for any label in its stock, Γ_h/b_h<=L0). Remove ONE actual union T=D∪union(selected h)D_h, mass d. Then
 E d<=W/L2+c δ/L1.
Every selected residual S'_h=S_h\T is a true module in the actual G[V\T] (ignore empty). Indeed any label outside S'_h in retained graph was outside original stock, and if not constant on S'_h then originally was a splitter, hence in D or this selected D_h, unless frozen guard already homogeneous. No edge edit.

Expected sum selected b_h=cδ, and expected total pair overlap <=(c²/2) sum_x m_x (sum_h δ_h 1_S/b_h)^2 <=c² L0 δ/2<=cδ/4. The union before deletion thus has expected mass >=3cδ/4. Partition residual stocks into intersection-connected components, take actual module union B of each component as in R101 CP02. The sum of heaviest atom masses of these B is at most sum of maxima of selected original S_h (choose a source stock containing each heaviest atom; different unions use distinct stocks), with expectation <=ε0 cδ. Write spread(B)=m(B)−max atom. Thus expected spread total >=cδ/2−E d. Discard realizations d>=1/2, losing expected spread <=Pr(d>=1/2)<=2 E d, so retained expectation >=cδ/2−3 E d.

For each realization d<1/2, construct disjoint true modules of individual mass<=1/p. Small unions B are used whole. Any larger union has red or blue disconnected graph, and its disconnected sign-components are contained in original residual stocks of mass<=1/(4p); every union of those components is an actual module. This is exactly the partitive proof in R101 CP02 §2. Choose components independently with probability θ, use their union only if mass<=1/p. Each distinct actual pair x,y in B is jointly captured with probability >=3 θ²/4 (their components total mass<=1/(2p); remaining selected mass mean<=1/(8p)). Give a distinct ordered pair weight m_x m_y/m(B). Total such weight >=spread(B), since sum m_x²/m(B)<=max m_x. Captured pair weight in contracted B'<=2 spread(B') (numerator <=2 m(B') spread(B'), denominator m(B)>=m(B')). Hence expected contracted spread >=3 θ²/8 times original total spread. No need designated pair law, which is the new point.

For EACH actual realization with any contracted spread, collapse true disjoint modules to actual representatives; resulting Q is proper induced. Push conditional original m on V\T, so actual red radius and max atom <=1/[p(1-d)] exactly: each exterior vertex has a constant bit to every contracted module, each representative row excludes its own module. Original entropy chain for exact modules and (101.2) give gain c0 ξ times total spread. More explicitly as in R100/R101,
 (1-d)(L(Q,pushed)-eta) >= t(1-d)ln(1-d)+ξ(d-π(T))+c0 ξ contracted_spread
 >= c0 ξ contracted_spread −s d−ξπ(T)
 >= c0 ξ contracted_spread −(s+ξp)d.
The original proper support comparison forces c0 ξ contracted_spread <=(s+ξp)d (trivial when no spread). This is one actual quotient for each realization, no separate overlapping payments. Taking expectations gives
 Q*(cδ/2−3 E d)<=(s+ξp)E d,
 Q*cδ/2<=A0(W/L2+cδ/L1).
Use L1>=4A0/Q* to absorb the residual term into LHS; δ<=4A0 W/(Q*c L2). QED.

## 3. Actual conditional layer stocks from R245-type age laws

Suppose supplied actual donor law Γ(h,y), row weights Γ_h, conditional σ_h(y), all donors have the required constant guard bits to h, and the original donor unary <=L0 m. Suppose further σ_h<=p^C m_y^(1-As) for fixed A,C (R245's actual conditional donor interface). Partition actual donor labels by s log(1/m_y) into dyadic bands [J,2J), z=e^-J, J>=P/2 late. In a band write σ_h=m f, f<=p^C z^-2A. Layer-cake into genuine level stocks S_{h,t}={f>=t}, with record weight Γ_h b_{h,t} dt. Their normalized membership integrates to the EXACT original unary: sum Γ_h/intensity × m_x 1_{x in S}/b = Σ Γ_h σ_h(x). Only finitely many distinct stocks (step functions), so finite theorem applies. Partition each level stock into mass<=1/(4p) using greedy bins; all except a final smaller bin have mass>=1/(8p) late because max atom ultra-small. This preserves membership identically (split record weights proportional to actual mass).

Discard substock bins of b<z^D0 for D0 fixed huge (at most one per level/band, since z^D0<<1/p); per history loss in band <=p^C z^(D0-2A), summable across bands by dyadic z. For retained stocks b>=z^D0, max atom<=z^(1/s), so ε0 condition uniform. All frozen bits preserved, membership upper inherited. Apply theorem to get true same-history exterior splitter with conditional entry cap L1 Γ_h m_y/b_h, donor unary L2 m. The denominator b_h is controlled by a FIXED source age power, not a min atom of the graph; can charge this to a retained source label of that band. This is NOT a pointwise AP law after summing omitted source ages automatically, nor a balanced two-wing law: nonconstant may mean a singleton private wing. It yields the required cap at the actual stock-record level, even for arbitrarily ancient layer stocks.

## 4. Exact next gap

No-H can force certain patterns absent without making all outside traces constant. In a lexicographic F^d panel (F=H−v), an outside y cannot split all f children of any exact F quotient where each child is mixed (else choose the prescribed H bit in each child). Thus fraction of mixed depth-d fibers <=((f−1)/f)^d. But stock masses per fiber fall by f^-d, so the ratio of split fraction to the mass of one fiber GROWS like (f−1)^d. Separate deletions cannot be paid by this counting alone. Need a simultaneous prescribed splitter or truly balanced age-power split with pooled original-price correction. CP04 supplies conditional density of a *nonconstant* splitter and removes the narrow conditional row cap obstacle for that operation, not cycles or all mixed chords. Full EH OPEN.
