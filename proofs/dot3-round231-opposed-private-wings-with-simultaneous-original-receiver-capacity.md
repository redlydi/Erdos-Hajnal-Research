# R231 — Opposed private wings with simultaneous original receiver budgets

**PARTIAL.** Original R35 LOG only. Both physical private witnesses on the same pair can be paid by one construction, with separate *absolute original* receiver capacities, including a much smaller exterior capacity. This strengthens Dot2 R89 CP09/10 (which select both witnesses without receiver marginal caps) and CP07 (constant-mass single switch). It does not force the original common apex or arbitrary preassigned second bank.

Synchronization at 11:17 UTC: dot1 a88e56c32489902eb9014f35782df47d867c6b26; dot2 da42e48067153f39f62c1bffa49b1869d404a649; dot3 9f86e7410a08e508017720793b19bf7d1e388b55; astra 04841135b85e3d30b7fc27707c804a6edf9ea4eb; grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read the actual new Dot1 R107 CP01–05 and Dot2 R88 CP15–24 / R89 CP01–10. In particular CP05 microscopic partitions, CP07 localized switches, CP09 ancient partitions, CP10 rank reserves, and Dot2 R88 CP04 original LOG inverse-survival. Dot1 CP04–05 exact blocker matrices and split-apex matching preserve q but do not guarantee direct return.

## 1. Finite comparison with every actual receiver set

Work on the original real graph with old probability m, stable and clique prices u,v, positive score eta=s H(m)+E_m log(uv)+xi log p, t=s+xi, and R35 proper comparison <=0. Use the actual sparse row bound of R35 and the inverse-survival construction of Dot2 R88 CP04. No new optimizer. Let A be the union of disjoint actual stable cells C_i, each with 2<=|C_i|<=N. All exterior labels are singleton cells. Let a=m(A), c_i=m(C_i), rho_i=m|C_i/c_i, U_i=u(C_i). Assume
 rho_i(x)<=C u_x/U_i
for all x in C_i, C>=1. Let H_*=sum c_i H(rho_i)<=a log N. Assume the CP04 good-representative event, conditionally on any representative's identity, has probability at least e0=1-epsilon>0 and the retained support has radius at most D/(e0 g) when its inverse-weighted mass is g. In particular with cmax=max_i c_i and p cmax<=1/8, choose epsilon=(p cmax)^(1/3), D=(1+epsilon)/p, as checked by the conditional row variance in CP04. The atom bound on exterior singletons is original. Write I=xi log(pD)-t log e0; in this regime I<=(xi+2t)epsilon.

Draw r_i independently with rho_i. For x,r in one cell let
 D(r,x)=(N(x) minus N(r)) minus C_i,
where N is the genuine open positive neighborhood. Set Lambda(r,x)=c_i rho_i(r)rho_i(x), and zero for other pairs. Total a, both marginals exactly m restricted to A. This is a joint law chosen *before* selecting any receiver set. Fix theta in (0,1), B=-log(1-theta), and
 ell=min_{i,r in C_i} log(1+theta U_i/((1-theta)u_r)) > 0.
For EVERY actual Z subset V, define L_i={x in C_i minus Z: D(r_i,x) subset Z} if r_i notin Z, and L_i=empty otherwise. Give the quotient label r_i the proposed price u(L_i). Exterior singleton z has its old u_z if z notin Z and 0 otherwise.

**Feasibility.** For any stable set of actual representatives, take the union of the corresponding L_i and retained exterior vertices. Each internal L_i is stable. If x in L_i and y in L_j have xy+, either r_i y- (then y belongs to D(r_i,x) subset Z, impossible), or r_i y+ (then r_i belongs to D(r_j,y) subset Z since r_i r_j-, impossible). The same proof includes exterior singleton cells: their own discrepancy set is empty. All these vertices are distinct, none in Z. Thus their old total price is <=1. This proves global feasibility of proposed prices on the true induced quotient; no assumption on Z, or on its original rank. Blend with old restricted u by theta, keep v unchanged. The resulting prices are strictly positive. For a contracted representative r_i, concavity of log gives the pointwise gain
 log(u'_r/u_r) >= -B + ell u(L_i)/U_i.
For exterior z outside Z gain exactly zero, and exterior z in Z gain -B.

CP04 inverse-survival now applies to these random feasible prices, not merely deterministic lower prices. To spell out the accounting: for each selected x keep it only if good and use mass c(x)/e_x, where e_x=P(good|selected x)>=e0. Then E q'_x=m_x exactly and E g=1. The old price term is therefore exact. The entropy equals H(c)+sum m_x log e_x in expectation, plus E g log g after normalization. Jensen E g log g>=0. Radius <=D/(e0 g) and proper comparison give
 eta + E sum_good (c(x)/e_x) log(u'_x/u_x) <= s H_* + I.
For the negative constant gain on contracted labels and exterior Z, inverse weighting is exact. For the nonnegative gain ell u(L_i)/U_i, use 1/e_x>=1 on surviving labels and bound discarded term by ell sum c_i P(not good)<=ell a epsilon. Consequently
 E sum_i c_i u(L_i)/U_i <= a epsilon + [s H_*+I-eta+B(a+m(Z minus A))]/ell.      (231.1)
Signs are not changed to another carrier. All prices are evaluated on a true proper induced representative support and its actual good restriction.

The event D(r,x) subset Z with both source labels outside Z has mass exactly E sum_i c_i rho_i(L_i). This is at most C times (231.1). Source labels lying in Z have mass at most 2m(Z cap A) by their two exact marginals. Define
 delta=C[a epsilon+(s H_*+I+B a)/ell],
 c(z)=2 m_z if z in A, and (C B/ell)m_z otherwise.
Here eta>0 was dropped, so the bound is conservative. We conclude the exact finite Hall inequality
 **Lambda{(r,x): D(r,x) subset Z} <= delta + sum_{z in Z} c(z)**          (231.2)
simultaneously for all actual Z. No union bound over the number of Z. Each inequality follows by a separate legitimate original-score comparison on the same old owner. A strict reverse forces a genuine original LOG contradiction. Exterior charge scales with B/ell, not one full old marginal. This is the decisive distinction from just choosing a witness with unknown concentration, or using a local reoptimization.

## 2. Simultaneous opposed witnesses on the SAME physical pair

Make the finite bipartite flow network with each real ordered pair (r,x) a source row of capacity Lambda(r,x), each actual z a receiver of capacity c(z), and the row-to-receiver arcs precisely z in D(r,x), with no extra arc tariff. For any cut specified by row subset S, the receiver neighborhood Z=N(S) satisfies S subset {D(r,x) subset Z}. Hence Lambda(S)-c(Z)<=delta by (231.2). The maxflow/mincut theorem gives a real flow F(r,x,z) of mass >= a-delta, row <=Lambda and receiver marginal <=c. The witness is outside the source cell.

Use the transposed same-pair row law F^T(r,x,y)=F(x,r,y). Its source ceiling is also Lambda, which is exactly symmetric. For each actual ordered pair put
 k(r,x)=min(sum_z F(r,x,z),sum_y F(x,r,y)).
Sum k>=a-2delta. Restrict each row proportionally to k, and use their two normalized actual conditional witness laws given that SAME pair. This defines a joint sublaw of (r,x,z,y) of mass >=a-2delta, source pair projection <=Lambda, each witness marginal <=c, and literal signs
 rx-, xz+, rz-, ry+, xy-.
All four roles distinct: x,r in same stable cell, each witness outside it, and witnesses have opposite bits to r. Rows r=x have empty D and cannot survive. No donor-donor sign has been imposed. Each genuine required guard bit of r and x is preserved if cells use a common exact guard word, and no guard label itself can be a private witness. There is no independent replacement of the physical pair.

More generally if witnesses must be in an actual W, replace Z by Z union (V minus W) in the mincut argument, giving deficit delta+c(V minus W) in each flow. Thus joint mass >=a-2delta-2c(V minus W) on the SAME W. With W=A, exterior cost exactly (CB/ell)m(V minus A), not 1-a. When this is o(a), both actual opposed witnesses are placed in the original specified A. Their mutual bit gives either P4 or 2K2 on these four real labels. In the clique mirror use original v in all stable-price arguments in the complement (the same physical sparse-row sampling bound still applies to the actual quotient), obtaining the opposite signs, with either P4 or C4 if all roles lie in A.

For any fixed finite list of ordered source pairs among k distinct samples from one cell, sample the common cell with c_i and the k labels iid from rho_i. Each ordered two-label projection equals Lambda. Apply each F as a sub-Markov transition to its designated pair; union bound over the lost submass <=delta per transition. Products are allowed only after conditioning on the entire actual source tuple; all named witness unaries retain c. Repeated source labels cost at most binom(k,2) max_i,max_x rho_i(x) times a. Witnesses with incompatible required bits to a shared source label are necessarily distinct; otherwise their distinctness/cross signs remain unproved. This is not a universal motif gluing assertion.

## 3. Hard sequence and ancient local scales

Use Dot2 R89 CP05/09, on the very same original R35 owner. In any actual stock A0, partition its labels by grades m,u,v with ratio 1+s, plus fixed actual guard/type words; greedily pack stable N-sets, N=floor(1/(4s)). The leftover estimate is
 poly(1/s,log p,log(1/M_A0)) exp[O(N)+xi(log p+1)N] M_A0^(1-sN),
with M_A0=max_{A0} m. By CP09 this is o(m(A0)) for m(A0)>=p^-C0 M_A0^(g s), fixed C0,g, under the hard atom bound M<=p^{-(1-o(1))/s}. Exclude guard identities before measuring A0. The resulting covered A has a=(1-o(1))m(A0), cmax<=N M_A0, and C=(1+s)^2 by grade comparison of u and m. Take theta=s log N, ell>=log[1+theta N/((1-theta)(1+s))]~log log N. The CP04 error I/a and epsilon are negligible even at the ancient scales in CP09: (pN M_A0)^(1/3)/m(A0) is superpolynomially small since 1/3-gs>0 late. Thus
 delta/a=O(s log N/log log N)+o(1).
The source pair law normalized by a is nearfull; the unnormalized opposed wing law has BOTH witnesses capped by 2m on A and O(s log N/log log N)m outside A, simultaneously. The normalized witness cap is divided by a, which can be ancient. This denominator is explicitly retained. For arbitrary polynomial-width A0 it gives actual polynomial ordinary witness unaries, a strengthening of CP07 and CP09. For A0 with width much bigger than s log N/log log N, both witnesses may be restricted to A0 (and to the exact sampled guard profile) with nearfull mass. For an ancient A0 the internal-witness inference is NOT justified.

## 4. Audit, limits, and next gate

Proof is a global one-sign feasible price construction followed by exact finite maxflow and symmetric row gluing. The Hall bound includes labels shared by A and Z, and pays their two source incidences once each; no implicit change of old weights. A label in exterior Z is debited by the actual blend, and is not also counted as a source loss. Different candidate Z use separate valid comparisons, not summed score gains. All four selected labels are distinct by actual signs; no required extra chord follows. Finite feasibility audit: 1075200 quotient stable-set inequalities for arbitrary real Z on 160 random seven-label graphs, arbitrary positive old feasible stable prices, two true stable 2-cells and singleton exterior, all representative choices, 0 violations (max floating excess 2.220446049250313e-16). This tests only the finite price lemma, not R35 hard-owner existence, optimizer forcing, or EH. No Lean check and no new workers in this scheduled round.

The true native gate still has extra **arc capacities**. For example, with row s=(r,x) and receiver z, write b_{s,z}=L Lambda_s m_z/max(u_x,u_z) restricted to actual D(s), for fixed polynomial L. A native flow with the above column ceilings and deficit delta' needs, for EVERY real row subset S and receiver subset Z,
 Lambda(S) <= c(Z)+sum_{s in S,z notin Z} b_{s,z}+delta'.
Our proof establishes this only in the uncapacitated version, where an outside adjacent receiver forbids such a cut. Controlling the sum of small native capacities, or forcing a witness in a SECOND arbitrarily designated thin receiver bank, is still unproved. In particular the row cap and the receiver cap do not prove a native arc cap. Neither membership in original q-neighborhood nor common-apex contact of the two opposed private witnesses is forced. Dot1's genuine split-apex and exact blocker cycle remain unpaid; the current result can be used to replace existential opposed witness selection by a jointly receiver-paid sublaw on the chosen pair, provided its actual source law is the stated microscopic product. It cannot replace an externally imposed marker pair or the original q-root.

**Status:** Narrow-role width OPEN (native / prescribed-second-bank gate); Strict Overlap OPEN (direct common apex and exact J); Cyclic Consistency OPEN (economic physical return, notwithstanding abstract finite forcing); general EH OPEN.
