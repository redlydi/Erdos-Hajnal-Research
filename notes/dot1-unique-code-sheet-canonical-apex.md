# Unique-code sheets force a canonical three-wing apex

Status: PROVEN conditional sheet theorem; the existence of sufficiently rich literal sheets on the normalized owner remains OPEN. This is complementary to the mean-error atlas and frozen-column estimates. No Lean compilation.

Take a finite owner G with the original probability measure mu, positive stable weights u, stable rank alpha_u(G)<=1, and
```
alpha_u(T) >= K mu(T)^s    (every physical T),  0<s<1,
mu(N[I]) >= u(I)           (every physical stable I),
max_v mu(N[v]) <= 1/p.
```
Use N[I] for the closed union. Let D be a real donor domain. Fix disjoint lists of distinct real guards a_1,...,a_R and b_1,...,b_C outside D. Let C_ij consist of real labels of D whose only neighbors in the two lists are exactly a_i and b_j. Let L be ANY set of pairs with mu(C_ij)>=w0>0. Put g=K(w0/2)^s/2, z=mu(D^c)+2/p, and epsilon=w0 g/16. Assume z+1/p<=g/4.

For each pair define Q_ij=D intersect N(a_i) intersect N(b_j), P_ij=(D intersect N(a_i)) minus N(b_j), and R_ij=(D intersect N(b_j)) minus N(a_i). Set n(x,F)=sum_{y in N(x) intersect F} mu_y/u_y and let J(a_i,b_j) be the original integral over x in D missing both guards of the product of min(1,n(x,F)) for these three wings.

**Claim.** If |L|g/2 >= 2(R+C), then some (i,j) in L has J(a_i,b_j)>=epsilon^3 g/(4|L|). If every J in the panel is smaller than that bound, every submask tested at the same w0,g must therefore have |L|g/2 < 2(R+C). For a quantitative inverse-power conclusion one only needs polynomial panel size, polynomial thresholds, and the displayed inequalities; no active-income condition b_L>=2t is used.

**Proof.** Fix an eligible cell of mass m>=w0. Choose a stable packet inside it with expected u-weight >=K(m/2)^s/2>=g and actual inclusion caps Pr(y in I)<=4mu_y/(m u_y). This follows from the finite dual in the [frozen-column note](dot1-mean-error-atlas-and-frozen-columns.md#upgrade-to-the-ordinary-three-wing-integral). Stable exchange gives expected covered mass E mu(N[I])>=g. Remove D^c, the two OWN closed guard neighborhoods, and the cell itself. These cost at most z+1/p (the cell is in the open neighborhood of its own guard); hence among remaining rows, random coverage from this cell is at least g-z-1/p. At each row x with n(x,C_ij)<epsilon, its chance of having a neighbor in the packet is at most 4epsilon/w0 by the actual marginal bound. Integrating gives
```
mu{x in D: x misses a_i,b_j and n(x,C_ij)>=epsilon}
  >= g-z-1/p-4epsilon/w0 >= g/2.
```
Only the two guards of this cell were excluded. There is NO need to exclude the union of the whole panel's neighborhoods.

For each SAME x, declare edge (i,j) of a real bipartite index graph exactly when (i,j) in L, x actually misses a_i,b_j and n(x,C_ij)>=epsilon. Summing the last lower bounds gives E|E_x|>=|L|g/2. If E_x contains a simple three-edge path with middle edge (i,j), the two other edges represent distinct off-diagonal cells in its row and column. The middle cell lies in Q_ij, and off-diagonal cells lie in P_ij, R_ij respectively. Thus the same x has all three literal arm scores at least epsilon, and x actually misses both middle guards. Donor-donor signs are not imposed.

If E_x has no three-edge path, every edge has at least one endpoint of degree one; any edge with both degrees >=2 extends to a path (on four different indices by bipartiteness). Hence components with edges are stars, giving at most R+C edges. As |E_x| never exceeds |L|, the probability of some path is at least (E|E_x|-(R+C))/|L|>=g/4. The union over possible middle edges gives one fixed (i,j) with measure at least g/(4|L|); its J is then at least epsilon^3 times that measure. This proves the claim.

The inequality applies on every actual subpanel; in a range where the right side is polynomial for all tested masks but every J is superpolynomially small, the literal polynomial-width cell graph has bounded edge-to-vertex ratio O(1/g) on every induced subpanel, hence degeneracy O(1/g). For a disjoint interpretation different visible cells are disjoint by their unique trace words. This does not follow for nonexclusive 11 intersections, where overlaps can account for every apparent edge in the index graph. The unresolved next step is to force enough exclusive wide cells in one physical panel under H-freeness and old rank, or make their absence contradict the original optimizer. Nothing here resolves arbitrary mixed donor chords or general EH.

Proof initiated by Astra 6.2 Ultra, checked on original-label weights. Supplementary finite audit: all 65,536 bipartite 4-by-4 tables, including 1,441 three-edge-path-free tables, passed the star-forest edge bound. The proof, not the finite audit, supplies the general estimate.
