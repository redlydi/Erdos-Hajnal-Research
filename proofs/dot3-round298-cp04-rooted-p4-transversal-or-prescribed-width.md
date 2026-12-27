# R298 CP04 — ORIGINAL-R35 fixed-marker P4 transversal gives exact prescribed-bank AP width

**PROVED unconditional quantitative alternative in original R35 (not the separate cograph optimizer).** Parent 2fe1d7283f270d3a00b5abe422d45d388d221581. Derived from testing actual cotree extension. If one real guard distinguishes two given banks, the ABSENCE of a specific rooted P4 makes the relevant connected-component partition a genuine uniform trace decomposition. Original rank sums then pay conditional widths even at arbitrary ancient ages and exponentially small actual bank mass. Conversely AP coldness forces a robust rooted-P4 witness packing covering nearly all weak marginal mass. This is not a forbidden-H contradiction for arbitrary H.

## 1. Exact physical and quantitative statement

Use original old R35 m,u,v,K and uv>=K m^s, hence each w=u,v>=K m^s, true global rank budgets 1. Actually nothing else from optimum is required in this lemma. Fix actual distinct marker z, disjoint banks X,Y outside z such that all X see z with one sign and all Y the opposite. First take z-X blue/nonedges, z-Y red/edges. (Complement for reverse guard; use old v instead of u and swap red/blue below.)
Let W be any actual required-sign e-pair sublaw on EXACT X,Y, mass g>0, unaries bounded by original probabilities alpha on X,beta on Y, alpha_x<=D_X m_x^(1-Bs), beta_y<=D_Y m_y^(1-Bs), constants (or measured factors) and fixed B,s with (B+1)s<1. Required sign e can be EITHER red/blue, independent of z's bits.

Call rooted obstruction a triple of distinct actual x,x' in X and y in Y with xx' red and xy≠x'y. With the fixed marker z, these four distinct vertices induce actual P4 z-y-(its red X-neighbor)-(the other X-label). All six signs are checked by definition. Let t be minimum weight of a real transversal of these triples with cost alpha_x on X, beta_y on Y (x and x' same resource). For ANY delta>0 there exists an actual required-e sublaw on the SAME banks, with original upper marginals alpha,beta, mass >=[g-t-delta]_+ and point cap
  **(D_X D_Y)/(delta K) (m_x m_y)^(1-(B+1)s).**       (298.9)
No bank replacement, no independence assumption on W's conditional laws, no age ordering, no need to test local width before using it. In particular with NO rooted P4, retain arbitrarily near-full required-sign weak mass at full AP.

## 2. Component proof and actual resampling

Choose minimum transcription cover R_X,R_Y (actual labels removed). Restrict W to both survivors, mass >=g-t, marginals still old alpha,beta. If no mass left assertion trivial. On actual X\R_X let A_j be connected components in RED sign. For any retained y, adjacency to y is constant along every actual red edge of X survivor, because a differing bit would form the forbidden triple not covered. Thus each A_j has one constant literal sign to y. This is exact, NOT approximate twin inference.

Let w_j=alpha_u(A_j) be original stable rank of each component, not raw mass. Components are pairwise genuinely anticomplete, so union of actual maximizing independent sets gives sum_j w_j<=1. Also for every x in A_j, w_j>=u_x>=K m_x^s. Put r_j=W'_X(A_j) for the actual surviving W' marginal. Discard all weak records with component r_j<delta w_j; total mass <=delta sum w_j<=delta. (Use same component graph, not resampling after later deletes.) For others r_j>=delta K m_x^s for EVERY actual x in A_j.

Let P(j,y)=sum_{x in A_j}W'(x,y), where discarded components omitted. Define true successor law
  L(x,y)= W'_X(x) P(j,y)/r_j for x in retained A_j.
Every positive P(j,y) came from actual required e pair to some x in A_j, so uniformity gives actual required e for every resampled x. Its X-marginal is W'_X on retained components, Y-marginal is original retained W'_Y, hence both ceilings unchanged, and mass >=g-t-delta. Since P(j,y)<=beta_y,
  L(x,y)<= alpha_x beta_y/(delta w_j)
          <=(D_X D_Y)/(delta K) m_x^(1-(B+1)s) m_y^(1-Bs),
which implies (298.9). This is an exact component-local conditional denominator payment from old rank, not absolute-width inference from nonemptiness. In the reverse guard case use BLUE components, pairwise complete across components, old clique budget sum<=1, same proof.

One can also use any actual partition of X into groups with uniform literal cross profile to retained Y and total old homogeneous rank sum<=1, without connectedness. For example in the alternate cograph owner replace w_j by max cograph q-weight when groups are joined/disjoint in cograph quotient; but no such q imported into R35.

## 3. Robust actual rooted-P4 packing if prescribed AP fails

Let F(delta) be maximum mass attainable on all literal required-e pairs with the exact upper ceilings alpha,beta and point cap (298.9). Then
  **t>=g-delta-F(delta).**                             (298.10)
Every rooted-P4 obstruction is a triple with TWO X labels and ONE Y label. The weighted LP minimum fractional cover is at least t/2, by a sharp elementary rounding: for feasible cover weights a_x,b_y in [0,1] and uniform threshold theta in (0,1), select y if b_y>=theta, select x if a_x>=(1-theta)/2. Any uncovered y has b_y<theta, then on any incident triple a_x+a_x'>1-theta, so at least one x selected. Expected cost <=2 sum_X alpha_x a_x+sum_Y beta_y b_y<=2 LP. Thus fractional packing dual supplies an ACTUAL rooted P4 triple law of mass >=(g-delta-F(delta))_+/2 with total X incident load (both roles counted) <=alpha_x and Y load<=beta_y. It carries the SAME actual z and real distinct x,x',y and every induced P4 bit. Does NOT infer full triple AP; at this point only unary packing. This is robust against all cheap deletions in the fixed role banks, not just existence of a P4 example. If full polynomial AP mass on desired pair fails and g polynomial, take delta<<g; actual P4 packing mass near g/2. In particular to close NRW in a context that forbids these rooted P4s by actual fixed additional H roles, (298.9) immediately gives full prescribed sign.

## 4. General fixed-core compatibility sanity check

For a fixed actual cograph core O, if every extension by at most THREE candidates is cograph, and candidate labels have DISTINCT literal adjacency profiles to O, then their whole union with O is cograph. Proof: any induced P4 not already detected must consist of four candidates along path 1-2-3-4. For any z in O, absence of P4 on z and any three of them forces its four-bit row to be 0000, 0110 (both internal path labels), or 1111 (check 16 rows; can also list by number of neighbors). Thus endpoints 1,4 have identical whole O profile (and 2,3 also), contradiction. If O empty, distinct profiles means at most one candidate and nothing to prove. This is a purely actual structural lemma. In the alternate cograph owner, choosing max-price representative per profile yields q(O)+sum_profile max q<=1 under triple compatibility. More generally deleting a transversal of rooted P4s among at most three candidate reps suffices; fractional hypergraph packing prices excess/3.

PAIR compatibility alone is false even with distinct profiles: O=(a,b) independent; four candidates c0,c1,c2,c3 have profiles empty,{a},{b},{a,b}, respectively. Actual candidate edges c0c2,c1c3,c2c3, no others. Every O+one/two candidates is cograph, but c0-c2-c3-c1 is induced P4 (also a-c3-c2-c0). Finite check below. Therefore cannot use separate pairs to justify the stronger triple premise.

For nested distinct profiles P_X proper subset P_Y, choose z in P_Y\P_X. If every extension of O by at most three candidates of the two banks were cograph, that would exclude the rooted obstructions and (298.9) applies, giving original-R35 full AP at arbitrary age. If profiles incomparable and both distinguishers in O, mixed adjacency between same-profile two labels and other bank violates at least one of two rooted P4s irrespective of internal bit; actual uniformity stronger. None of these hypotheses is forced automatically for arbitrary H.

## 5. Scope

This is a full prescribed fixed-bank width theorem in the EXACT rooted-P4-free case and robust obstruction alternative otherwise, using only original true rank capacities. For arbitrary fixed H a root P4 is generally permitted, and choosing two roles from the SAME bank with same old guard may be impossible (prime H has no twins, arbitrary H need not have P4 roles sharing outside profile). Do not label rooted obstruction as induced H. Need convert the actual robust rooted P4 packing into a genuine fixed-H contradiction or force paid desired sign another way. In particular one may exploit multiple real guard profiles and exact component-constant structure rather than pure pairwise marginals. General NRW OPEN.