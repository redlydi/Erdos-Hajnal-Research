# Round 87 — Pointwise zero-radius-inflation hybrid mincut on the original owner

**PARTIAL / Narrow-role width OPEN.** R85–86 used a broad isolated-array ensemble to fund distinguishing receipts; an additional polynomial mean row entropy and control of (1/s) were needed. This round removes both conditions for obtaining an actual row-normalized physical receipt. The price is a distinguishable second kind of arc: a dangerous upward error that must be paid by actual vertex deletion, not by an entropy edit. A submodular bipartite mincut gives the exact certificate, including whole-star entropy ceilings, even on a SINGLE arbitrarily imbalanced genuine record. No assertion that this is already a native or affordable legal return.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 80587688789a37d59db84ac4aabb47a2e8fcdabc; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R64 (64.1) actual representative comparison, R84 (84.4) true cell gain, R85 (85.1) deletion loss and actual score, R81 one global projection cover. The theorem concerns Narrow-role width only.

## 1. One actual row, dangerous upward labels, and its original tariff

Use the EXACT full optimizer with actual atoms m>0, sparse positive radius y=1/p with p>=2, 0<s<=1,xi>0, active prior pi, positive full score eta and every proper actual support optimized score nonpositive. As in R64, y bounds every old open positive row and old maximum atom. Put T_z=s m_z+xi pi_z. Let C be ANY actual set of at least two labels of total old mass c<=y, and r in C ANY literal representative. We do not change the original optimizer. Optimize the two local log-rank-price objectives on the actual C with normalized old prior to define the numerical gain
    g=c[D(C,m_C/c)-s H(m_C/c)].
This is the within-cell gain in (64.1), not transferred local weights. In particular g>0: C has at least two positive atoms, its own normalized radius is strictly less than 1, and its proper-support comparison gives D-sH>=-xi log(y_C)>0. For |C|<=h and s<=log(2)/(2 log h), R84 (84.4) also gives g>=kappa c H(m_C/c) with kappa=log(2)/(2 log h). No lower bound on this entropy is assumed.

Write X=C minus {r}, Y=V minus C. The only possible error edges in the nominal contraction are between X and Y. A literal error xz is *downward* if G(x,z)=1,G(r,z)=0; *upward* if G(x,z)=0,G(r,z)=1. No pins or role labels are silently changed in the construction of a final record. The contraction here is only an actual proper-score comparison.

Fix any d>=0. For each y-label z in Y define its actual untrimmed pushed row
    D_r(z)=d_mu(z)+c G(r,z)-sum_{x in C} m_x G(x,z),
where d_mu(z) is its old open positive row. Call z dangerous if D_r(z)>y+d. Only upward discrepancies can contribute to this excess. In fact dangerous z has G(r,z)=1 and
    U_r(z):=sum_{x in C: G(x,z)=0} m_x
                > d + (y-d_mu(z)).                     (87.1)
In particular it is an actual near-max row, d_mu(z)>y+d-(c-m_r). For d>=c-m_r no label is dangerous.

Costs on the old labels are
    k_x=T_x+(2-s)m_x(1+log(c/m_x))   (x in X),
    k_z=T_z                        (z in Y).
These are the R85.1 deletion-loss bounds, with the representative never allowed to be deleted. For each x let A_x be its set of dangerous upward error testers; let S_x^0 be its remaining (safe) upward error testers and S_x^1 its downward error testers. These are disjoint actual subsets of Y. Non-discrepancies are in none of them. Set F(a,b)=a log(1+b/a)+b log(1+a/b), F(a,0)=0. For every L subset Y define
    q_x(L)=min(k_x, k_x 1_{L intersects A_x}
              +F(m_x,mu(L intersect S_x^0))
              +F(m_x,mu(L intersect S_x^1))).           (87.2)
The incidence cap k_x applies also when no tester is dangerous. F is nondecreasing concave in the second variable; a concave function of a nonnegative modular set function is submodular by diminishing returns. The nonempty-intersection indicator is submodular, and truncation of a nonnegative monotone submodular function at a constant is again monotone submodular (compare the marginal increment to the remaining distance to the cap). Hence q_x is normalized, monotone and submodular.

## 2. Exact polymatroid mincut and a pointwise positive original receipt

Let M_r(d) be the optimum mass of a nonnegative actual flow f_xz, satisfying
    sum_{z in L} f_xz <= q_x(L)  for every x in X,L subset Y;
    sum_{x in X} f_xz <= T_z    for every z in Y.         (87.3)
All arcs are actual distinguishing triples (r,x,z): nonedges of the error bipartite graph have zero singleton cap. Whole subsets of safe testers of either sign have the original shared entropy ceiling F(m_x,mu(subset)). Dangerous arcs may instead use vertex deletion price, still with actual unary source and receiver caps. In particular no fake entropy ceiling is imposed on those arcs.

**Theorem 87.1.** On this exact original optimizer, for every such C,r,d,
    M_r(d) = min_{Z subset Y}
          [sum_{z in Z}T_z + sum_{x in X} q_x(Y minus Z)]
      >= g - xi log(1+d/y) + m_r eta.                   (87.4)
In particular M_r(0)>g. With d=g y/(2xi), M_r(d)>=g/2. Uniformly for every genuine source row (of any entropy, any age ratios), a true distinguishing law can be scaled to mass exactly g at d=0 or g/2 at the latter d. No array, number-of-cells concentration, bad-row probability, age bound or lower bound on s is involved.

Proof of the cut equality, self-contained. For a finite normalized monotone submodular q and nonnegative vector a, the maximum of sum a_z f_z over the polymatroid sum_{z in L}f_z<=q(L), f>=0 is the greedy value: sort a decreasing, allocate q(L_j)-q(L_{j-1}) at the j-th label. Diminishing returns proves feasibility on every subset (its increments in the full order are no larger than increments using only the preceding labels in that subset). Summation by parts proves optimality and the value equals integral from 0 to infinity of q({z:a_z>=t}) dt. Dualize just the shared receiver inequalities in (87.3) by finite LP duality; equivalently add each local polymatroid's LP dual and minimize it at the indicated a. The optimum is
    inf_{lambda_z>=0} [sum_z lambda_z T_z
                +sum_x max_{f_x in P(q_x)} sum_z (1-lambda_z) f_xz].
Negative coefficients can be ignored (downward closure); replacing lambda>1 by 1 cannot increase this objective. Thus restrict lambda in [0,1]. Its first term is integral over t in [0,1] of T({z:lambda_z>t}), and the local greedy support terms together are integral over the same t of sum_x q_x({z:lambda_z<=t}) (change variables in the support integral; finite endpoints have measure zero). The result is an average of the displayed actual cut bills, at least their minimum. Taking lambda the indicator of a minimizing Z yields equality. Alternatively weak cut inequality follows simply by allocating each arc to its receiver if z in Z and to its source otherwise. All finite maxima exist by bounded caps.

Proof of original payment. For any cut Z, physically delete Z, and for each x such that q_x(Y minus Z)=k_x, delete x. If x remains, no dangerous upward tester survives there, otherwise q_x would equal k_x. Pay all surviving actual errors incident to x by two true star independent-set laws, one per error sign, with leaf stocks S_x^0 minus Z and S_x^1 minus Z. The cost is at most the sum of the two F tariffs, precisely q_x(Y minus Z). The remaining cell C' still contains actual r, and all other retained cells are singletons. Every exterior row that was safe before deletion now has pushed row at most y+d, since actual deletion only decreases pushed masses. At any formerly dangerous retained label z, ALL surviving members of C' are adjacent to z: the representative is adjacent and all nonadjacent x were deleted. Its new pushed row is therefore exactly its old positive row restricted to the surviving labels, at most y. The representative's pushed open row to remaining actual singleton exterior is just its old row restricted there. The pushed atom of r is <=c<=y, and singleton atoms <=y. Thus the retained ACTUAL quotient on representative and singleton labels has radius at most (y+d)/w, w for original retained mass. It is proper since C originally had at least two labels and all but r either contracted or deleted. No comparison on a nominal graph.

Independently intersect the star independent-set laws for each sign, giving actual rank-price correction on the old retained labels, as in R64. The total log-price cost mathcal E is bounded by the sum of q_x for nondeleted sources. The original cell-gain loss due to deleting nonrepresentatives is at most the sum of their b_x=(2-s)m_x(1+log(c/m_x)) by (85.1). All deleted labels pay their old T exactly once. Equation (64.1), applied with the ACTUAL new within-cell gain and then (85.1), gives
     cut bill >= g + w eta - xi w log(1+d/y)
              >= g + m_r eta - xi log(1+d/y).
This is true for every cut, proving (87.4). In particular it uses the original pi on deleted physical labels, not an active law on the quotient. QED.

**Important distinction:** unsafe upward errors were covered by actual deletion before using a radius comparison; a law paying their entropy alone would not ensure the sparse radius. For safe/upward and downward errors we keep the simultaneous subset ceilings (87.3), which is stronger than just individual F per arc. The theorem is exact even when the original radius is saturated. It does not claim that deleting the chosen labels and then using their roles is allowed; deletion is solely the score comparison, and subsequent receipts use unchanged original labels.

## 3. Global replay interface with no entropy or grade hypothesis

Suppose P is the R81 genuine proper-capped master on h>=2 distinct actual role labels in the original banks with required signs and all external pins, mass a>=p^-A0. Assume each source cell mass c<=y (automatic in the hard-atom regime for fixed h). Fix one target full LP with all actual projection ceilings c_I=p^{A+U+h+2} prod m^{1-D_*s}, D_*=max(d_old,D+kappa_0), where A,d_old are P's original proper exponents, U,D,kappa_0 fixed. Use its one rounded dual cover as in R81; N=2^h-1, optimum M. Trim from P only its selected proper masks of this SAME cover to obtain Q<=P of mass >=a-NM. We need NO isolated-array selection.

For each r0 in Q let C be its real row, choose representative r in C with probability m_r/c (any fixed law would suffice), and apply Theorem 87.1 with d=0. Take a maximizer of (87.3) and scale to mass exactly g. The resulting tagged actual receipt R(r0,r,x,z) is f_xz/g times Q(r0) m_r/c. It has total mass EXACTLY |Q|, independent of the entropy of each individual row. In particular for every original source row r0, the actual tester conditional mass is bounded by its OLD active deletion price divided by g, and the original source usage by k_x/g. More precisely define
    b(r0,r,x,z)=min(k_x,T_z,
                  F(m_x,m_z) if z is a safe-upward or downward tester,
                  +infinity otherwise)
on actual error arcs, and zero on nonerrors. Then
    R(r0,r,x,z) <= Q(r0)(m_r/c) b(r0,r,x,z)/g.            (87.5)
For each fixed source/representative also the entire collective safe-star cap is q_x(L)/g times its old tag mass, and tester usage summed over x is <=T_z/g times tag mass. One can instead use d=g y/(2xi), scaling to mass g/2, in which case all dangerous arcs satisfy the stronger (87.1); total mass then |Q|/2. This removes R85's extra polynomial mean-entropy hypothesis and 1/s bound for obtaining a genuine row-normalized receipt. It is not a claim that the normalization by g gives an atom-power cap.

For each tag select at most one eligible INTERNAL UNEXPOSED slot i literally replaceable by z: physical z in its assigned original bank, distinct from all retained labels, all prescribed signs to retained labels and pins true. Discard ineligible tags. Put
    theta=min(1,p^U g m_z^{1-Ds}/b(r0,r,x,z))
on the positive eligible tags; no division by zero needed on their support.
    W=sum_{eligible tags} R theta m_z^{-kappa_0 s}.      (87.6)
By (87.5), sum over reps (their old tag probabilities sum to one) and at most h source labels: the clipped actual conditional replacement cap for each slot is <=h p^U Q(r0)m_z^{1-Ds}. After atom weighting, the R81 proof pays all changed selected projections via actual proper faces; unchanged selected masks have zero usage, since Q avoids them. The factor h times h slot choices is covered by p^{h+2} for p>=2,h>=2. Consequently
    W <= N M.                                           (87.7)
Thus polynomial affordable return suffices to force original-bank full capacity. The genuine total receipt |Q| has no entropy or age losses. But a mask-selected return still must be eligible AND affordable. In particular it is invalid to ignore the division by g (which can be very small). The conditional receiver invoice is not a pooled original receiver budget across different records. If M is superpolynomially cold, the entire normalized receipt either escapes eligibility or has negligible weighted affordable return. This inverse assertion holds for every choice of maximum or scaled feasible flow used in (87.3), not merely one preferred LP optimizer.

## 4. Strengthened diffuse fixture and scope of the theorem

R86's graph can be modified to satisfy the entire new pointwise flow conclusion, even with d=0, on EVERY original source pair and both reps, yet all full atom-power caps are cold. This isolates the remaining missing implication; it does not satisfy full optimization.

Take k->infinity, s=1/k, b=2^{-k^2}, n=2^{k^4}, source pairs (x_i,y_i), replacement z_i. Literal positives x_i y_i and z_i y_i only, X contains x_i,z_i, Y contains y_i. Put m_x=m_y=m=s b/(8n) and this time m_z=4m/s=b/(2n). As R86 add disjoint balanced biclique spike with both side masses b/4 and n tiny vertices each, remaining mass isolated atoms <=b/(4n). The graph consists of disjoint 3-vertex stars, a biclique and isolates, triangle-free and P4-free. It excludes the same fixed H* of R83. y=b/4, p=4/b for large k, max atom<=b/(2n)=p^{-omega(1)}; active pi may be supported on a spike row. A genuine weak law P is uniform on (x_i,y_i), proper caps polynomial. For every fixed A,D, full-cap mass <=2n p^A m_z^{2(1-Ds)}=p^{-omega(1)} by literal pair enumeration.

For one source pair C, g=(1-s)F(m,m)=(1-s)2m log2. Either representative gives only one actual external tester z_i. It is safe: its pushed row has mass at most 2m<<y. Its T price is 4m. The other source label x has k_x=s m+(2-s)m(1+log2). Each is >=g for sufficiently large k; also F(m,m_z)>=g (indeed m_z>=m). Hence assigning f=g on that sole actual discrepancy satisfies ALL subset ceilings (87.3), receiver and source prices, at d=0. The normalized receipt has total 1 with all tags eligible for replacing x_i by z_i, actual tester marginal 1/n and true positive edge z_i y_i. Thus it meets proper atom-power marginals and the pointwise hybrid receipt conclusion. But affinity clipping in (87.6) still has weighted mass superpolynomially small: b>=g and g~m, so theta<=p^U m_z^{1-Ds}, and after fixed atom power this is p^{-omega(1)}. No broad eligibility or proper marginal assumption makes this affordable. For a sufficiently cold target cover the same property is true after its negligible proper trim.

Audit against the full hypotheses: stable X's n old tiny labels violate singleton floor exactly as in R86; actual x_i,z_i are genuine twins and their one-cell contraction with d=0 has NO error arcs and g>0, violating (87.4) on that different cell. The fixture therefore does not claim to satisfy the full optimizer comparisons, nor falsify EH. On the R86 unmodified fixture, even each original source pair fails (87.4) at d=0 since its only tester T=m<2(1-s)m log2. The modified fixture shows why passing those particular row comparisons alone is insufficient; the missing exploit is the other FULL original comparisons and fixed H.

## 5. Status

R87 proves an exact grade-free **pointwise** original optimizer constraint and a constant row-normalized physical distinguishing receipt even on arbitrarily skewed retained rows. Unlike R85, no polynomial entropy or s^-1 condition is needed to obtain receipt mass. We have not proved that these genuine mixed-tariff receipts put polynomial affordable mass into the prescribed role banks. The first open implication remains: from fixed H and the full exact owner force inverse-polynomial W in (87.6) on a true cover-avoiding stock, or another strict original comparison / paid replay. Specifically dangerous upward tags identify genuine near-saturated rows by (87.1); they cannot be silently edited for free. Very small g or comparable extremely tiny receiver atoms can make actual return unaffordable. The next attack must use comparisons on more than just the given source cells (e.g. actual same-bank tester classes); the explicit fixture tests show the issue. No claim of full two-bank gate, general placement or EH. 
