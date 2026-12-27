# R287 — arbitrary asymmetric matched shores and exact same-owner exterior transport

PROVED quantitative necessary rank test; PARTIAL for NRW, not an unconditional width gate. Extends R286c by removing *all* automorphism, equal atom, matching shore graph, and equal outside profile assumptions. The two comparison graphs are actual proper induced supports; no quotient changes signs. The remaining transport obstruction is exposed as a single measurable cost, even with arbitrary old ages and unmatched extra cross errors.

## Theorem 287.1 (original asymmetric two-shore bill)
Fix an original positive least-support R35 LOG owner (G,m,u,v), score eta>0 and original radius y. Partition V into nonempty X,Y and exterior Z, all actual disjoint sets. Write W=m(X)+m(Y), theta=m(X)/W, q^A_x=m_x/theta on X, q^B_y=m_y/(1-theta) on Y, and q^A_z=q^B_z=m_z on Z. Both q^A,q^B are probabilities on actual proper supports A=X union Z, B=Y union Z. No lower bound on W, theta or atoms. Optimize actual two prices on each fixed prior separately solely to obtain trial witnesses; original prices remain u,v. Write a^i,b^i for their true stable/clique prices, G^i_u=E_{q^i} log(a^i/u), G^i_v=E_{q^i} log(b^i/v), G_i=G^i_u+G^i_v. All gains nonnegative. Put Gbar=theta G_A+(1-theta)G_B, and same notation Gbar_u. Exact proper comparison gives

 Gbar <= E = s W h(theta)+xi[theta log(y_A/y)+(1-theta)log(y_B/y)]-eta. (287.1)

Here y_i is the actual radius at q^i, h is binary entropy, no approximation. Indeed weighted average q^i equals m, old prices cancel, and entropy decreases by exactly W h(theta).

Let I_A,I_B be genuine saturated stable witness laws for the two fixed-prior price optima, J_A,J_B genuine clique witness laws. In each support inclusion probabilities are p_x=q_x/a_x, k_x=q_x/b_x, respectively; D_i=sum_{z in Z} p_z^i k_z^i is the expected actual physical exterior intersection under independent stable/clique draws on that support, hence 0<=D_i<=1. Define r^i_u=u/a^i, r^i_v=v/b^i. R_i=sum_{x in shore i} q_x^i r^i_u(x), E_i=sum_{z in Z}q_z^i r^i_u(z).

Take ANY coupling pi of I_A,I_B with the stated actual marginals. Its exterior loss is
 L_pi = theta E_A+(1-theta)E_B - E_pi u(I_A intersect I_B intersect Z) >=0.
Let C_pi be expected original-u minimum weighted vertex cover of the ACTUAL red edges between I_A intersect X and I_B intersect Y. Such a cover always exists, with no counting of a vertex twice. Then
 (1-theta)R_A+theta R_B <= Gbar_u+L_pi+C_pi. (287.2)

Proof: union of the two stable shore pieces, one actual common exterior, minus a true cross vertex cover, is stable in G. Its expected weight is R_A+R_B+theta E_A+(1-theta)E_B-L_pi-C_pi<=1. On either fixed support old prices feasible imply E_q r<=1, and Jensen E_q r>=exp(-G^i_u)>=1-G^i_u. Inserting weighted average of these inequalities proves (287.2). No agreement of outside profiles required. There is a companion formula with signs and prices exchanged, for ANY coupling of the clique witness laws, with actual blue cross vertex cover and q^i unchanged. These are simultaneous old-price inequalities on the same carrier.

The exact best cost in (287.2) is a finite transportation LP. Its dual uses one pair of functions on the actual packet alphabets, not separate local gain tests: maximize E f(I_A)+E g(I_B) subject to f(I)+g(J)<= theta E_A+(1-theta)E_B-u(I intersect J intersect Z)+tau_u(I intersect X,J intersect Y), where tau is actual minimum weighted cross cover. This is simply the finite coupling transportation dual, with guaranteed attained optimum. The constants E_A,E_B are fixed. In particular any measured coupling exhibiting L+C less than the left side minus Gbar_u contradicts original optimization and rank feasibility. Using a different exterior independently per shore is not a valid merged packet.

## Matching case: exact quantitative exterior correlation/induced-rank obstruction

Let M be ANY genuine red matching between X,Y (not necessarily perfect); require no special graph inside either shore. Other true cross red edges are permitted and will be paid once. Let
 C_M(pi)=sum_{xy in M} min(u_x,u_y) Pr_pi(x in I_A,y in I_B),
 C_0=sum_{xy in M} min(u_x,u_y) p_x^A p_y^B,
 Delta_pi=C_M(pi)-C_0.
Let B_pi be expected actual minimum weighted vertex cover of the cross red edges outside M in the original sampled shore pieces. Deleting the cheaper endpoint on each matching tie and a cover of the remaining cross edges pays all conflicts, so C_pi<=C_M(pi)+B_pi; overlap between charges only helps. This is a true physical deletion union. When M contains all cross red edges, B_pi=0 and C_pi=C_M(pi).

For EVERY d in (0,1/2), define c_d=(1+d)/(2(1-d)). Then
 W <= Gbar_u + L_pi + Delta_pi + B_pi
      + c_d sqrt((1-D_A)(1-D_B))
      + 8 d^(-2)(G_A+G_B)
      + 2 sqrt(W)[(1-theta)sqrt(G^A_u)+theta sqrt(G^B_u)]. (287.3)

Proof with explicit old prices. Let phi(r)=r-1-log r. For each price, E_q phi(r)<=G^i_w and (sqrt(r)-1)^2<=phi(r). Consequently R_i>=W-2 sqrt(W G^i_u). Call a label in shore i bad if r_u>1+d or r_v<1-d. On r_u>1+d, phi(r_u)/r_u>=d^2/8, since this function is increasing for r>=1 and elementary integration gives d-log(1+d)>=d^2/[2(1+d)]. On r_v<1-d, phi(r_v)>=d^2/2. Thus total old stable incidence on bad labels <=8 d^(-2)G_i, splitting by whether r_u is high; in the second part r_u<=1+d. Each bad label occurs in at most one matching pair, and that pair's contribution to C_0 is <=q_x^i r_u^i(x). Therefore bad matching contribution <=8 d^(-2)(G_A+G_B).

For a good pair xy in M, the *actual* red edge implies v_x+v_y<=1. Thus b_x^A+b_y^B<=(1-d)^(-1) and sqrt(b_x^A b_y^B)<=1/[2(1-d)]. Let d_x^A=q_x^A p_x^A/b_x^A, d_y^B analog. Then
 min(u_x,u_y) p_x^A p_y^B
 <=sqrt(u_x u_y) p_x^A p_y^B
 =sqrt(d_x^A d_y^B b_x^A b_y^B r_u^A(x)r_u^B(y))
 <=c_d sqrt(d_x^A d_y^B).
Sum on the DISJOINT matching, Cauchy, and the actual at-most-one stable/clique intersection on each support: sum_{x in X}d_x^A<=1-D_A, sum_{y in Y}d_y^B<=1-D_B. Therefore C_0<=c_d sqrt((1-D_A)(1-D_B))+8d^(-2)(G_A+G_B). Inserting in (287.2), with the lower R_i bound, proves (287.3).

For INDEPENDENT coupling Delta_pi=0. On good endpoints B_pi is at most (1+d)^2 sum_{xy in red cross outside M} q_x^A q_y^B/max(u_x,u_y), by deleting cheaper endpoints. Bad endpoint costs are at most 8d^(-2)(G_A+G_B). For dependent coupling this product estimate is invalid; B_pi must be measured on the actual coupled packets. The companion BLUE matching theorem uses swapped ranks and no change of the actual radius formula.

## Scope and consequence
At balanced theta bounded away from 0,1, (287.1) bounds G_A+G_B by E/min(theta,1-theta). If E=o(W), then for every fixed d all gain-error terms in (287.3) are o(W). For W=1, no exterior, independent coupling and exact entire red matching, D_A=D_B=L=Delta=B=0, contradicting (287.3) as c_d<1 for d<1/3. This recovers the no-exterior obstruction WITHOUT any coherent shore graph or price/atom symmetry. More generally, if independent stable/clique intersections on both actual proper supports are nearly full on exterior and their common exterior coupling has small L+Delta+B, (287.3) produces strict contradiction. The theorem includes approximate matching native errors, but only under a measured genuine coupling budget.

For an arbitrary cold predetermined signed cut, major exterior mass may genuinely pay (287.2)-(287.3): marginal packet laws need not admit small common-exterior cost, thin matching support need not cover all required edges, and their actual induced graphs need not have coherent profiles. No assertion that these hypotheses follow from fixed H or old rank floors. First remaining implication is original positive global R35 -> polynomial compatible required-sign law on the two prescribed banks, or a strict original-score violation of these actual transport/cost inequalities. No full NRW proof, no Lean. Coordinator check of entropy identity, KKT, transport dual, real conflict union and constants.