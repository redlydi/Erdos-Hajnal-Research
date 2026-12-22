# Round 67 — Complementary-mask native payment and a fixed-H replay countermodel

**PARTIAL / Narrow-role width OPEN.** A direct same-cut inequality combines R66's exact original-price replay, a paired representative comparison, and actual native mincut. It accounts for the cost of synchronizing exterior packet cores and their conditional incidence excess, with no nominal error graph. A new fixed-P15-free family has a superpolynomially cold native cut despite exact old optimal-price replay of BOTH ranks under BOTH complementary masks. Its original exterior discord is unavoidable for the specified exact stable replay. It fails the hard singleton floor, so it is not a counterexample to the full optimizer implication. This identifies a precise remaining task rather than assuming old packet replay alone implies the gate.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 08a045e3d44d0268367c310fe905ba9002f24b13; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R66 (66.1),(66.2), R62 native gate, R63 marked matching inverse; Astra35 original stationarity; R58–R61 distinguish common packet incidence from common master. Work only on narrow width.

## 1. Exact complementary-mask comparison, including unequal atoms

On the exact original owner let actual disjoint paired labels be (x_i,y_i), with shores X,Y and exterior Z. Let c_i=m_{x_i}+m_{y_i}, q=sum c_i>0. Form Q_X=G[X union Z], Q_Y=G[Y union Z], with pushed priors rho_X,rho_Y assigning c_i to the selected endpoint of each pair and unchanged old m_z to every exterior. Neither support is virtual, and both are proper. Let y_X,y_Y be their actual normalized radii (or honest upper bounds). Original prices u,v, eta>0 full score, and stationarity as R66. Define g_X,g_Y to be the sum of exact nonnegative original-price gains (66.1) on the respective actual supports. Define
    J=(1/2) sum_i c_i log(c_i^2/(m_xi m_yi)),
    A=pi(Z)+(1/2) sum_i c_i (pi_xi/m_xi+pi_yi/m_yi),
    B=s J+xi[(1/2)log(y_X y_Y/y^2)+1-A].
Then proper score comparison on both supports yields
    (g_X+g_Y)/2+eta <= B.                                 (67.1)
Proof: on either pushed prior insert the original stationarity equation into the score at the optimized feasible prices. The entropy/log-mass contribution is minus s times sum_i c_i log(c_i/m_selected), the active term is xi times (sum rho pi/m-1), and the radius term is xi log(y/y_support). Average the two inequalities. No assumption of equal atom ages. If paired atoms are equal, J=q log2, A=1. In that case the radius penalty is the LOG GEOMETRIC MEAN, not the larger of the two radii. For example, if in the chosen sparse orientation both unnormalized radius maxima are attained at one common exterior row, their average is <=y (the actual paired row contributions average to the original row), hence y_X y_Y<=y^2. This example requires the genuine radius max, including the atom bound, to obey the stated common-row condition. In general the radii must be measured, not assumed favorable. If B<=0 the contradiction is immediate. Otherwise g_X+g_Y<=2B.

The inequality uses full original comparisons; it is different from R66's independent per-pair mask and does not require independent orientations. In particular very thin stocks can be compared when the actual geometric-mean radius bill is o(q); this favorable bill is not established by matching alone.

## 2. Same-cut native mincut versus exterior discord and conditional excess

Choose one sign of homogeneous packet, with OLD price W (u for stable, v for clique). On the two actual Q supports choose any minimizing packet-incidence laws of (66.1) for that sign. Write K,L for their packets. Their old weighted incidence vectors are a,b. Let D_X,D_Y be their respective divergences, so D_X+D_Y<=g_X+g_Y<=2B. Their original weight deficits have means <=D_X,D_Y, and (66.2) on the marked shores gives
    E W(K intersect X) >= q-2D_X-2 sqrt(q D_X),
    E W(L intersect Y) >= q-2D_Y-2 sqrt(q D_Y).
The common exterior Z is actual; let C=K intersect Z and F=L intersect Z. Couple the exterior laws in ANY way, then sample the marked packet traces independently conditional on this pair of exterior sets, from the actual original conditional laws. This is a construction of a coupling, not an independence assumption about actual graphs. The optimal coupling can minimize
    d_ext=E W(C symmetric-difference F).
Set a_x(C)=W_x Pr(x in K | C), b_y(F)=W_y Pr(y in L | F). Let sigma_xi=tau_yi=c_i/q. Let E be the complete actual cross relation of signs INCOMPATIBLE with the chosen homogeneous packets (positive for stable, negative for clique). Its native maxflow m_nat has unary caps sigma,tau and arc capacities sigma_x tau_y/max(W_x,W_y) on actual E. An arbitrary extra mask cannot replace E.

For R>=1 define the actual conditional incidence clipping costs
    C_X(R)=E_C sum_x [a_x(C)-R q sigma_x]_+,
    C_Y(R)=E_F sum_y [b_y(F)-R q tau_y]_+.
Then

    d_ext+C_X(R)+C_Y(R)+max(Rq,R^2 q^2) m_nat
         >= q-3B-2 sqrt(q B).                             (67.2)

Proof. Let c_min(K,L) be the minimum old W-weight of a deletion from the actual union K union L that leaves an old homogeneous set. The proper old budget W<=1 on homogeneous sets implies c_min>=W(K union L)-1. Since marked shores are disjoint, union weight exceeds W(K) by at least the marked weight of L, and vice versa. Averaging the two lower bounds and using the incidence/deficit estimates gives
    E c_min >= q-(3/2)(D_X+D_Y)-sqrt(q)(sqrt(D_X)+sqrt(D_Y))
             >= q-3B-2 sqrt(q B).
This bound holds on EVERY joint coupling, no double count of shared exterior.

For an upper certificate, remove actual unequal exterior labels, paying expected d_ext; the common exterior is compatible with both marked traces. Conditional on the original exterior pair, thin each marked label with factor min(1,R q sigma_x/a_x(C)) or its Y analogue (zero-incidence labels do not appear). This removes expected old weight exactly C_X+C_Y. Thinning does not create any wrong signs. On the literal native mincut, delete its charged unary rows and columns, paying expected old weight <= Rq times the unary bill. Remaining actual wrong cross edges have conditional expected sum of smaller endpoint weights at most
    sum_E min(W_x,W_y) * (R q sigma_x/W_x)*(R q tau_y/W_y)
    =R^2 q^2 sum_E sigma_x tau_y/max(W_x,W_y),
where the sum is only over the remaining arcs of the minimizing cut. Conditional independence here comes from the specific sampling protocol. Delete the smaller endpoint of each remaining true wrong edge, deleting an already removed label only once. This leaves an actual old homogeneous set together with the common exterior. The sum of both mincut parts is bounded by the maximum of their two multipliers times m_nat. Upper and lower certificates give (67.2).

No matching hypothesis was needed for (67.2), only complementary physical reps, full original cross relation and original comparison (67.1). On a true signed matched array it directly tests the cold cut of R63. If B<=bq with 3b+2sqrt(b)<1, and d_ext+C_X+C_Y<=a q with a<1-3b-2sqrt(b), it yields
    m_nat >= (1-3b-2sqrt(b)-a)/max(R,R^2 q).               (67.3)
For q<=1 and R polynomially bounded in pD this is a density-uniform polynomial receipt provided the margin is inverse-polynomial. Importantly, the cap clipping uses a real mincut and pays even a high-degree label at most once in the clipping phase. This is a conditional route to R62; its input priors are the paired pushed c_i/q, not arbitrary priors from a different owner. Neither the favorable radius nor the small exterior/conditional invoice is automatic.

## 3. Countermodel: exact two-sign old-price replay does not bound exterior discord

Here is an explicit fixed-H family. It falsifies any proposed implication of a polynomial native receipt from the two complementary exact old packet replays and fixed H alone. It does NOT satisfy the full hard optimizer.

Let r>=3, n=2^(r-1), b=1/(r+1). One component has exterior pairs {z_{j,0},z_{j,1}}, j=1..r, with exactly the r matching edges within the exterior. X is a clique indexed by even-parity binary words of length r, Y a clique indexed by odd-parity words. Match these index sets by any bijection and let these be the only positive cross edges between X and Y. A marked vertex with word w is nonadjacent to exactly z_{j,w_j} at each exterior pair, and adjacent to the other label. Every edge and nonedge is literal.

Take d disjoint copies; use the following original prior: within each copy total mass 1/d, each marked label mass b/(2dn), each exterior label mass (1-b)/(2dr)=b/(2d). Old stable price u=b/d at EVERY label, old clique prices v=1/n on marked labels and 1/2 on exterior labels.

Check genuine feasibility.
* Within a component, an independent set contains <=1 X and <=1 Y label. If neither, <=r exterior labels. If one, at most r exterior labels; if two (they must be unmatched) their words differ in >=1 coordinate, so <=r-1 common compatible exterior labels. Thus size <=r+1 and u weight <=1/d per component. Across d components total <=1.
* A clique lies in a single component. It consists of at most all n labels from one shore, or at most one label from each shore if it uses both. If it contains two exterior labels, they must be an exterior edge, and no marked label is adjacent to both. If it contains one exterior label, at most n/2 labels from a single shore are compatible (each parity family balances each coordinate); if it contains both shores then at most two marked labels, of total weight <=2/n<=1/2. All clique weights <=1. This includes cliques consisting only of marks or only of exterior.

The graph is P15-free uniformly in r,d: an induced path is connected and lies in one component; it uses at most two labels from each clique X,Y (three would form a triangle). Removing <=4 marked labels leaves <=5 path segments within the disjoint exterior edges, each of size <=2. Thus path size <=14. No claim about arbitrary prime H follows.

In one fixed component pair X and Y labels by the existing matching, and compare the two complementary masks keeping all of one shore with pushed mass b/(dn) per kept label, exterior unchanged, all other components unchanged. In a component with only one shore retained, an original saturated stable packet is one uniformly chosen word label plus its entire exact allowed exterior transversal. It has weight 1/d; each kept marked label then has stable incidence b/(dn), and each exterior label incidence b/(2d), precisely the pushed prior there. In untouched components use the same local law with a fair choice between X and Y. The product over components is an actual stable set of weight 1 and has the exact desired full prior. For clique packets, choose a component uniformly, then with probability b choose its entire kept shore, and with probability (1-b)/r choose each exterior edge. For untouched components split the b probability equally between full X and full Y. Every packet weight is 1, every incidence is exactly its pushed (or original unchanged) prior. Thus both original prices are fixed-prior optimal on the original graph and on BOTH genuine mask supports by (66.1); the exact price gains are g_X=g_Y=0. No appeal to graph entropy approximation.

In the modified component every exact saturated stable packet must contain exactly one kept marked label and its entire allowed exterior transversal: total cardinality must attain r+1 in that component (global saturation needs all components maximal), and one kept shore is a clique. Exact incidence requires the uniform distribution on the words. Thus ANY exact replay law in Q_X or Q_Y has exterior core there in respectively the even or odd code family. For every coupling the cores differ on at least one exterior pair, so weighted symmetric difference is at least 2b/d=2q, q=b/d. This is an actual exterior mismatch, despite exact matching of every exterior unary incidence. Rechoosing exact packet laws cannot eliminate it. The original weights do not allow replacing one core label with another while preserving the original required signs.

The literal positive cross relation is the matching. At the two-bank priors sigma=tau uniform 1/n and stable price W=b/d, D=2d/b dominates them by the original prior. Native maxflow is exactly d/(bn) for n>=d/b: each matching arc capacity d/(b n^2) is then below its unary cap 1/n, and all arcs can saturate. Original sparse radius is y=1/(2d): marked positive row has exterior mass (1-b)/(2d) plus own-clique and matching mass b/(2d), exterior positive row b/d<=1/(2d); atoms also <=y. The opposite sign has maximum row at least 1-1/d when d>=2, so the normalized minimum radius is exactly y for d>=2. Both mask radii in that component are <=(1+b-2b/n)/(2d), with other components unchanged. Take d=r. Then p=2d, D=2d/b are polynomial in r, but native m_nat=d/(b n) is exponentially small. The example uses no changing forbidden H, and neither weak law existence nor either mask replay is simulated.

**Critical limitation:** its marked original product u_x v_x=b/(dn)=2m_x, exponentially below the hard singleton floor K m_x^s for s<=1/2, xi bounded and r tending to infinity. In particular this is NOT a full asymptotic hard optimizer, nor does the fixed-prior optimality imply full score stationarity or proper-support comparisons. Its hard rank tests fail explicitly. The family instead proves that the missing step in (67.2) cannot be supplied by exact two-sign replay + fixed H + matched bank pattern + common unaries alone. Full original optimization must add a genuine quantitative restriction. It also shows why separately optimal exterior witnesses cannot automatically be coupled with small cost.

## 4. Audit and exact remaining gap

There is now a direct quantitative route (67.1)–(67.3) to the R62 gate on a complementary paired cut, including an explicit penalty for the actual same-carrier synchronization. To close narrow width, one must use the hard original comparisons and fixed H to force low combined exterior and conditional-incidence debt with affordable geometric-mean radius on a real cold-cut array (or give another strict score contradiction, or prove R62 directly). The fixed-P15-free countermodel identifies necessary extra leverage but does not disprove that implication with the full hypotheses. No proof of Narrow-role width or general EH is claimed.

Coordinator algebra audit; no independent agent or Lean. experiments/check-dot3-round67.js checks 5,000 score identities and clipped mincut/collision calculations, 770,036 true union-cover/repair instances, and parity fixture r=3..7 (348 exact incidence entries, 100 clique checks, 5,704 stable checks, 5,456 cross-core differences). The analytical path exclusion and asymptotic estimates are given above, not inferred from computation.
