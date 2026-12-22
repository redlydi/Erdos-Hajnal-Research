# Round 68 — Bulk physical star extraction and group-mask old-price replay

**PARTIAL / Narrow-role width OPEN.** A cold density-parametric two-bank gate now forces an inverse-polynomial amount of actual vertex-disjoint, one-orientation star cells, rather than only a large marked matching of possibly negligible total original mass. The construction controls the largest cell by the cold native capacity itself, uniformly in the domination parameter D. A new group-mask comparison pays only the binary entropy between a center and its entire leaf stock, NOT the internal entropy of the leaf labels. It yields simultaneous original-price replay of both homogeneous ranks after independent physical group masking, even for arbitrarily separated atom ages. These are unconditional necessary conditions for any counterexample to R62 G(C), under its original optimizer inputs. They do not prove that the resulting stars must violate this replay condition.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 e6644c990081da23a55fb7f9ca7b9e0d8ed375e2; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R62 density-uniform G(C), R63 marked matching inverse, R66 (66.1),(66.2) direct packet replay, R67 complementary-mask payment. We do not assume any arbitrary-H matching certificate. In particular the bulk star extraction below has a different guarantee from R63's induced matching (foreign signs between stars are NOT prescribed).

## 1. Bulk star cells extracted directly from an actual weak sign law

Let X,Y be actual disjoint cofibers, a full required signed relation E, original probability m, and genuine weak law P of mass one on E with marginals sigma,tau<=D m, D>=1. Native unit maxflow M_nat uses unary caps sigma,tau and arc tariff sigma_x tau_y/max(W_x,W_y), where original consumed homogeneous price 0<W<=1. No sign or width assumption outside these banks.

First
    M_nat>=sum_x sigma_x^2,   M_nat>=sum_y tau_y^2.         (68.1)
Indeed the row-scaled law f_xy=sigma_x P_xy respects unary caps and arc tariffs (P_xy<=tau_y and max W<=1); its mass is sum sigma^2. The column version is symmetric. This is a true physical sublaw with no independent marginals substitution.

Discard x if sigma_x<m_x/4 and y if tau_y<m_y/4. The lost P mass is <=(m(X)+m(Y))/4<=1/4. Remaining actual atoms obey m_z<=4 sqrt(M_nat) by (68.1). Scale the surviving weak law by 1/D. It is now a real fractional edge law F with each total vertex incidence <=m_z, and mass g>=3/(4D). All its arcs have the actual required sign.

**Star packing lemma.** For any finite actual bipartite graph and nonnegative edge law F with vertex incidence <=m_z, one can find vertex-disjoint physical stars, each centered at an actual label of mass a_i, with leaf stock of total mass b_i<=2a_i, such that every individual leaf has mass <=a_i and
    sum_i min(a_i,b_i)>=|F|/3.                             (68.2)
Stars need not be induced on the leaf side (leaf bits untested). No claim of absence of foreign edges between stars.

Proof: while a positive edge of the current remaining F exists, take a label of maximum original atom mass among all incident labels. Collect its actual positive-flow neighbors until their total old mass reaches its own mass, or all such neighbors are exhausted. All leaves have mass <=a_i, so if the threshold is reached b_i<=2a_i. Remove center and leaves as one actual star cell. In the threshold case lost law mass is <=a_i+b_i<=3 min(a_i,b_i), by actual vertex capacities. In the exhaustion case b_i<a_i, all remaining law incident to the center also meets the chosen leaves, and all removed arcs meet these leaves; in particular loss <=2 b_i (indeed <=b_i). Sum over the disjoint cells, until no positive flow remains. No atom splitting, no reassignment of an edge to an unverified physical pair. QED.

Here the initial balance in (68.2) is >=1/(4D). Discard stars with min(a_i,b_i)<(a_i+b_i)/(8D); since all cells disjoint in an original probability space, this loses balance <=1/(8D). Keep the orientation of centers (all X or all Y) giving at least half the remaining balance. For these retained star cells C_i, c_i=a_i+b_i, q=sum c_i, Amax=max c_i, we have
    sum_i min(a_i,b_i)>=1/(16D),
    q>=1/(8D),
    min(a_i,b_i)>=c_i/(8D) for every kept star,
    Amax<=12 sqrt(M_nat).                                  (68.3)
All labels still belong to the exact input banks. Other labels, including discarded stars and unused endpoints, remain on the old graph as singleton cells, not deleted or transferred. This proves an inverse-polynomial bulk-mass statement with arbitrary atom grades. It differs from obtaining polynomially many slots whose aggregate original mass may be superpolynomially small.

## 2. Group-mask replay with no internal leaf entropy bill

The following theorem applies to any disjoint nontrivial actual cells C_i of total mass q, each partitioned into two nonempty actual groups G_{i,0},G_{i,1} of masses a_i,b_i (one center and leaf stock in §1), and singleton leftovers. No assumptions on their literal edges are needed for the score comparison. Assume Amax=max nontrivial cell mass<=y=1/p. Use the full exact original optimizer hypothesis and the original stationarity of R66, with t=s+xi.

Independently for each block choose one entire group with probability its actual original mass divided by c_i. Keep every original physical label in that group, scaling its prior by c_i/m(G_{i,j}); keep singleton leftovers unchanged. Thus the random untrimmed prior nu has mass one, is zero on omitted labels, and is >=m on each retained label. For every original label x, E nu_x=m_x exactly. All possible masks omit actual labels of every nontrivial cell, so their nonempty retained supports are proper. No representative is repeated, and no assertion is made that the deleted labels have been realized.

Expected log-prior cost and active-density average are
    Jgrp=E sum_selected nu_x log(nu_x/m_x)
        =sum_i c_i h_bin(a_i/c_i)<=q log2,
    E sum_selected nu_x pi_x/m_x=1.                        (68.4)
Proof: conditional on group j, each label in it is scaled by the same c_i/m(G_{i,j}), and their pushed mass is c_i. Taking expectation gives a_i log(c_i/a_i)+b_i log(c_i/b_i) exactly. No contribution H(m conditional within the group); all leaf labels survive together rather than being contracted to one representative. This is the essential distinction from R66's arbitrary cell representative collapse, whose cost is s sum c_i H(m_Ci).

Fix d0>0. For every retained physical row x, conditional on its own selected group, the original pushed open positive row has its own block contribution <=Amax. Other nontrivial blocks are independent variables in [0,Amax] with total conditional mean <=min(q,y), since their unconditional expected priors are the original m, and all other original positive row mass including singletons <=y. The same exponential-moment proof as R64 gives
    Pr(row_x(nu)>y+Amax+d0 | x selected)
       <= beta:=exp[-d0^2/(4 Amax(min(q,y)+d0))],
with beta=0 if d0>=q.
For singleton x the argument is the same with deterministic own choice. For a selected label its original group choice determines its exact nu_x, so the conditional inequality applies also after multiplication by any fixed original active density pi_x/m_x.

Delete individual actual bad selected rows (not entire blocks); let w be the remaining pushed mass, Q the genuine induced graph on remaining labels, rho=nu|Q/w. Every remaining row loses only mass and every original pushed atom was <=y. Therefore the normalized radius is <=(y+Amax+d0)/w. Exact conditional accounting gives
    E(1-w)<=beta,
    E sum_bad nu_x pi_x/m_x<=beta,
    E sum_bad on marked cells nu_x<=beta q.                 (68.5)
There is no union bound over the number of labels in a potentially enormous leaf group. We may lose members of a chosen group in this radius trim: all claims about packet replay are on the actual remaining labels, and the loss in their expected pushed mass is charged explicitly. The selected prior of a fixed retained cell need not remain whole after deletion.

Write g(Q,rho)=g_u+g_v as the EXACT original-price gains (66.1) on this actual proper Q. As in (66.3), after inserting stationarity in the genuine proper support comparison,
    0>=w eta -s sum_ret nu_x log(nu_x/m_x)
          + t w log w +xi(sum_ret nu_x pi_x/m_x-w)
          -xi w log(1+(Amax+d0)/y)+w g.
For empty residual w=0 use all terms zero. The retained entropy sum has expectation <=Jgrp because each selected scaling is >=1; use (68.4),(68.5), w log w>=-(1-w) for the active term. Thus
    E(w g)+(1-beta)eta
        <= Bgrp:=s Jgrp+t beta+xi log(1+(Amax+d0)/y).        (68.6)

This is the direct old-score budget for arbitrary *whole group* masks; no nominal graph, error entropy, independent endpoint coupling or transfer of old prices is used.

For each sign, choose the actual old packet law supplied by (66.1) after the mask and trim. Let a_x^W be its old weighted incidence, zero at omitted labels. On the marked cells, original untrimmed selected pushed mass is q. The localized divergence estimate (66.2) then gives
    E sum_{x marked and selected}|nu_x-w a_x^W|
       <= beta q+2Bgrp+2 sqrt(Bgrp q).                      (68.7)
Here a deleted label has zero incidence, and its nu contribution is covered by (68.5). For original old packets having W(K)>=1-delta keep only that real sublaw; replace a by a^{W,delta} at extra expected cost <=Bgrp/delta, since (66.1) bounds mean total old-price deficit. Both rank laws are realized on the SAME actual Q. As R66, they are two homogeneous-set laws, not a simultaneous stable-and-clique packet.

## 3. Uniform application to superpolynomially cold cuts

On the R62 hard regime take T=pD, t,xi<=1, T sufficiently large and suppose M_nat<T^-16. The star extraction gives
    q>=1/(8D), Amax<=12 T^-8, q/Amax>=T^7/96.
In particular Amax<=y. Put eps=T^-1, d0=eps q y/(4xi) (xi>0 as in the original regime). Then Amax<=eps q y/(4xi) eventually uniformly in D, because q/Amax>=T^7/96 while 4 p xi/eps<=4T^2. Hence xi log(1+(Amax+d0)/y)<=eps q/2. If d0>=q then beta=0. Otherwise min(q,y)+d0<=2q and
    beta<=exp[-eps^2 q y^2/(128 Amax xi^2)]
         <=exp[-T^3/12288]
         <=eps q/(2t)
eventually uniformly in D (q>=1/(8D), t<=1). Consequently
    Bgrp<=s sum_i c_i h_bin(a_i/c_i)+eps q
        <=(s log2+T^-1)q.                                 (68.8)
All inequalities are uniform for D even superpolynomial in p. Set b=s log2+T^-1<1, delta=sqrt(b). Then expected total error in (68.7) for the genuinely near-saturated old sublaws is at most
    [beta+2b+3sqrt(b)] q.
As s->0 and p->infinity this is o(q). Unlike earlier matching extraction, the stock q has explicit inverse-polynomial width in the appropriate density scale, and INTERNAL leaf entropy is absent from the budget. The balance guarantee is sum min>=1/(16D), and per-star balance is c_i/(8D); the last o(q) bound need not be o(sum min) when D is huge, so no relative replay of every rare side is inferred. The exact sharper Jgrp bound in (68.8) is retained if needed. No atom comparability among the leaves has been assumed.

## 4. New exact gate reformulation and limit

For every sufficiently cold candidate cut of R62 (unit flow <(pD)^-16), we have now forced at least (8D)^-1 actual mass of disjoint one-orientation center/leaf stars, with actual required center-to-every-leaf sign, and an independent physical two-group mask with the genuine near-saturated original packet-incidence constraints above. Thus any theorem ruling out this bulk masked-star replay on a cold cut of an arbitrary fixed-H hard optimizer would prove a density-uniform G(C) (with exponent at least 16 and any additional fixed exponents from that theorem). Then R62 already gives grade-free full-atom-power replay for its stipulated legal record laws. This reduces the need to pay a potentially negligible mass marked matching. The proof does not show that fixed H forbids the bulk star structure, that stars are pairwise compatible, or that old stable/clique packets can be synchronized across opposite masks. In particular arbitrary same-shore edges occur among leaf stocks, and full R67 exterior/native debt has not been bounded by these constraints. The next missing implication is precisely strict original-score incompatibility or native receipt from the bulk star replay, on the same reached cofibers. Narrow-role width remains OPEN.

Audit: row-scaled real flow yields (68.1); greedy packing pays removed F incidence with actual capacities; no split atom or repeated label; whole groups chosen with correct m probabilities; actual bad rows individually trimmed with conditional mass/active correction. No independent proof agent or Lean in this scheduled round. Deterministic finite audit experiments/check-dot3-round68.js: 4,000 weak flow instances, 9,287 actual greedy stars, 1,024,000 mincut checks; 24,000 group mask enumerations and score identities, 27,000 conditional weighted bad-row checks. The analytic extraction, tail, and asymptotic constants are proved above. No finite computation substitutes for the missing fixed-H theorem.
