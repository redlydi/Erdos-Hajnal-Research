# R289 — original sparse ADDITION saturation and arbitrary-switch active-field receipt

PROVED. Original R35 LOG, graph-wide optimum selected at the beginning, not new objective. Dual of R216 only for the addition direction, and a new exact receipt for arbitrary degree-preserving switches. This aims at the **missing required positive edges themselves**, not exterior rescue. Not a proof that all physical cold cuts admit paid signs.

## 1. Sparse-addition maximal selection

As R216 choose the same original hereditary class (or complement-closed union for choice of orientation), least n supporting positive R35 score, maximum full score among all actual n-vertex graphs/priors/feasible u,v. Restrict only after this to sparse orientation, and choose one with the **largest**, not smallest, number of sparse-red edges amongst full maximizers. Finite tie-break. All original proper comparisons and Euler remain true. This selection is DIFFERENT from R216's sparse-edge-minimal selection: cannot assert its strict deletion certificates simultaneously without proof. Work in hard M=max m<y=1/p (true late). No graph edits made on original owner to claim an actual physical edge.

For ANY nonempty actual absent-red edge mask E, let edited competitor G'=G+E, and let d_i(E)=sum_{ij in E} m_j. If all actual old red row slacks pay the additions,
 m(N_G(i))+d_i(E)<=y for every i,                        (289.1)
then either G' is outside the chosen hereditary class C0 (contains actual forbidden induced pattern in G', not necessarily G), or original clique price is infeasible on G':
 omega_v(G')>1.                                        (289.2)
Proof if G' allowed, old u feasible since adding edges only removes stable sets. If old v feasible also, use same old m,u,v. New red max<=y; actual regularized min-sign radius <=y; hence trial score>=eta. Strict excluded by graph-wide max. If equality, y'=y>M, so min of new sign row maxima=y. Red max<=y implies red max=y and blue max>=y, thus actual red still sparse orientation (choose that tie). More red edges violates secondary tie-break. QED. If not at hard M<y, explicit condition new red stays sparse at equality needed.

For a SINGLE nonedge xy with true available slack m_y at x, m_x at y, non-forbidden edited graph, (289.2) yields LITERAL old common-neighbor clique J:
 gamma_xy=v_x+v_y+v(J)-1>0, gamma_xy<=min(v_x,v_y).     (289.3)
Indeed overweight clique in G' must contain both newly adjacent endpoints; J all genuine original common neighbors, true clique; removing either endpoint gives original clique<=1. If edge addition makes forbidden H, its witness is an actual H-e in original G on same labels, with precisely the xy bit changed. With finite forbidden list same statement on actual selected type. This is dual missing-edge receipt on EXACT cold cut, not extra exterior path.

## 2. Arbitrary allowed edited competitor — no sign monotonicity needed

Retain ANY original graph-wide full maximum, no tie-break required for this part. Let G' ANY graph on SAME labels permitted by original class. For any positive feasible u',v' on G' put ell_i=ln(u_i v_i/(u'_i v'_i)). Let P' be convex hull of all actual red-open-neighborhood indicator rows of G' and actual atom rows. It is not necessary for red to remain sparse in G'. Define Delta=max(0,max_{r in P'} E_m r - 1/p). Original active mixture theta as R35, E_m theta=1/p. Then there exists ONE actual row mixture r' in P' with
 sum_i m_i exp([xi p(theta_i-r'_i)-ell_i]/s)<=1.        (289.4)
Proof exact original Euler and comparison for every prior rho on G':
 0>=L(G',rho;u',v')-eta
   =-s D(rho||m)+xi(p E_rho theta-1-ln(p y_G'(rho)))-E_rho ell
   >=-s D(rho||m)+xi p[E_rho theta-max_{r in P'}E_rho r]-E_rho ell
because actual radius <= maximum red-open/atom rows, and log b<=b-1. Finite convex-concave minimax plus exact Gibbs variational formula yields (289.4), single jointly chosen r', as in R216 but NO monotone deletion.

Put a_i=[xi p(theta_i-r'_i)-ell_i]/s. Jensen of (289.4) implies E a<=0. Moreover E(e^a-1-a)<=-E a<=(E ell+xi p Delta)/s. Scalar e^a-1-a >=(1/(2e)) min(a^2,|a|) gives
 **sum_{ell_i=0} m_i min([xi p(theta_i-r'_i)]²/s,
                             xi p |theta_i-r'_i|)
       <= 2e (E_m ell+xi p Delta).**                     (289.5)
This pays the real old ACTIVE FIELD even if the switch is not an inclusion-monotone edit. If actual red weighted degrees at m unchanged (including arbitrary same-mass matching switches), Delta=0. For a general edit with each actual positive row increase<=d, Delta<=d. Thus comparison yields an exact quantitative old-price constraint even on switches preserving old maximum row value or actual total red degrees; feasibility is always on real edited graph in class, not virtual induced configuration.

## 3. Opposite rank gain / radius receipt for ANY allowed addition

For G'=G+E allowed (not necessarily (289.1)), define actual rooted stable maxima d_i'=max u(I) over original-u-weight stable sets in G' through i. Positive d_i'<=1, and u_i/d_i' feasible on G' (every denominator on a given compatible set dominates its own old weight). Put K_s(G')=sum m_i ln(1/d_i'). For ANY feasible positive v' on G',
  sum m_i ln(v_i/v'_i) >= K_s(G')+xi ln(y/y').          (289.6)
This is exact full score comparison at same prior. New radius y'<=y+max_i d_i(E), so RHS>=K_s(G')-xi p max_i d_i(E). Unlike deletion, actual radius cost can offset new stable gain. For single addition, stable maxima through x,y computed avoiding opposite endpoint.

If gamma=omega_v(G')-1>0 for SINGLE addition, gamma<=min(v_x,v_y). Repair reducing only v_x by gamma (or y) is feasible: every new overweight clique contains x,y; all others were old. For gamma<v_x (boundary trivial) (289.6) yields
 gamma >= v_x [1-exp(-[K_s(G')-xi p max(m_x,m_y)]_+/m_x)].
Also using (289.5) on trial old u and this repaired v, define A_x(E)=min_{r in P'}sum_{i !=x} m_i min([xi p(theta_i-r_i)]²/s,xi p|theta_i-r_i|). Then
 gamma>=v_x[1-exp(-[A_x(E)/(2e)-xi p Delta]_+/m_x)].
Mirror y. These are simultaneous lower bounds on ONE actual old clique margin, not independent local rank bills. If old v feasible (gamma=0), these inequalities force K_s<=xi p max m and A_x<=2e xi p Delta when tested with unchanged old prices. With (289.1) and addition-max selection, gamma>0 unless forbidden witness. If no row slack, quantitative active/radius bill may be zero: no fake universal margin inferred.

## 4. Same-bank implications and persistent barrier
For any literal cold required-positive X×Y cut in this one addition-max original owner, every absent pair with actual row slack is either (i) real H-e witness on SAME labels, or (ii) exact old common-positive exterior clique with margin (289.3). This complements actual exterior stable-packet red repair of R288, but they must be paid on same owner; R216 deletion strictness NOT imported. An actual red 2-switch x-z1,y-z2 -> x-y,z1-z2, if old row masses preserved and edited graph stays in class, obeys (289.4)-(289.5) with Delta=0. If edited graph excluded, an actual witness uses changed pairs. To prove desired width still need actual safe edits that strictly improve old score, or translate forbidden/near-saturated clique certificates into direct required physical signs on exact original banks. Cannot simply make an edited edge and call it induced in G. Active rows may exhaust slack at every disputed absent pair; old price repair may cost more than gain; fixed H does not automatically make switches safe.

Analytic audit: full maximum before finite tie-break; hard M<y ensures orientation at equality; monotonicity of stable constraints on additions; actual singleton positivity; minimax exact comparison for arbitrary allowed edits; new positive rows can increase so Delta is paid explicitly, not assumed zero. No Lean/fresh agents. NRW remains OPEN.
