# Round 65 — Shared shielding invoice for literal representative contraction

**PARTIAL / OPEN (Narrow-role width).** R64's separately paid stars may charge the same original exterior label arbitrarily many times. There is a common threshold law which pays such a label only once per rank sign. Combining it with actual optional deletion gives an exact capped shared-leaf invoice, and, for bipartite discrepancy graphs, an exact minimum of the error-entropy-plus-deletion objective under a specified fixed representative/mandatory-deletion policy. No lower bound on ordinary mass of the covered cells is needed. The missing step is still extraction from fixed H and the full owner of a payable physical structure or a native receipt.

Synced HEADs before this round: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 2e07e633135596a34e752d559e045225d2dff950; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R64 (64.1), Dot2 R23 §5, §5.3, and Astra35 normalization. This is a continuation of R64, not a new proof of exact primeness.

## 1. Fixed actual quotient and deletion policy

Same old optimizer and notation as R64: original positive prior m, normalized old feasible homogeneous prices u,v, eta>0 full score, every proper actual support at every feasible price/prior has score <=0; original sparse radius y and active prior pi, s,xi>0. Partition actual labels into cells C_i with c_i=m(C_i)<=y, including singleton leftovers. Fix one actual representative r_i of each cell. The quotient is literal G[{r_i}], with pushed masses c_i. Define the two actual cross-cell discrepancy graphs E_+,E_- by comparing true bits to representative bits; no within-cell edits. No discrepancy has both endpoints representatives.

For d>=0 delete whole cells whose unnormalized pushed positive open row exceeds y+d. Call their actual union B. We may include additional predetermined whole cells in B. Assume at least one nonsingleton cell survives. All remaining nonsingleton cells will be kept; optional deletions are only surviving singleton cells. This restriction is part of the certificate, not an asserted optimal deletion policy. Let N be surviving nonrepresentatives and R surviving representatives; J subset R are singleton representatives, and R0=R\J. Work with E_+,E_- restricted outside B. The actual quotient after any optional singleton deletion S subset J is proper, nonempty, and has radius <=(y+d)/w, w=1-m(B union S). Indeed its remaining unnormalized rows cannot increase and its pushed atoms were <=y.

Keep the exact gains g_i=c_i[D(C_i,m_Ci)-s H(m_Ci)] for surviving nonsingleton cells, G=sum g_i. R64 (64.1) implies
    mathcal E + sum_{z in B union S} T_z + w h >= G,          (65.1)
where T_z=s m_z+xi pi_z, h=xi log(1+d/y)-eta, and mathcal E is any certified actual sum of discrepancy entropy costs. This follows by moving the w eta term to the left. Pair gains are (1-s)F(m_a,m_b) exactly. No optional deletion changes a retained cell's local prior or gain.

## 2. A shared, literal error-law certificate

For each e in {+,-}, choose theta_x^e in (0,1] for every x in N, subject to max_{x adjacent to z in E_e}theta_x^e<1 at every surviving representative z with an incident discrepancy. Also choose ANY actual E_e[N]-independent-set law with positive inclusion b_x^e. Such a law always exists (e.g. singletons). If E_e[N] is empty, take b=1.

Define
    a_e(z)=max({theta_x^e : x in N, xz in E_e} union {0}),
    L_z=-m_z sum_e log(1-a_e(z)),
    C=-sum_{x in N} m_x sum_e log(theta_x^e b_x^e).
All quantities use actual original labels, not bank names.

For each sign, draw a common uniform T in [0,1]. Include nonrepresentative x when T<=theta_x^e; include representative z when T>a_e(z). Independently intersect the nonrepresentatives with the chosen E_e[N]-independent set. There are no edges between representatives in E_e. A discrepancy edge xz across the two sides cannot have both endpoints included, since a_e(z)>=theta_x^e. The extra intersection pays all actual discrepancies within N. Thus this is a real independent-set law of the whole error graph. Its inclusions on nonrepresentatives are exactly theta_x^e b_x^e and on representatives exactly 1-a_e(z). Restrict this law to the labels remaining after an optional deletion S. It remains valid with unchanged inclusions on those labels. Consequently
    mathcal E <= C + sum_{z in R0} L_z + sum_{z in J\S}L_z.
Notably the leaf cost uses a MAX of the actual incident thresholds, not a sum of star costs; one exterior label is paid once per sign, even if it distinguishes many pairs. The two signs are distinct original stable/clique feasibility bills, as in R64; there is no claim of independence of their respective constraints.

With T'_z=T_z-h m_z, substitute this certificate in (65.1) and minimize over S. Each singleton contributes either its actual deletion price T'_z or its actual shared leaf invoice L_z. We obtain the following necessary original-optimizer inequality for EVERY permitted choice of partition, representatives, d,B,theta,b:

    C + sum_{z in R0} L_z + sum_{z in B} T'_z
      + sum_{z in J} min(T'_z,L_z) + h >= G.                (65.2)

T'_z can be negative, which causes no issue: retain all nonsingleton cells and choose the minimizing singleton decisions independently. The correction h is included ONCE with its original retained mass w, since w h=h-h m(B union S). This is an actual strict contradiction if the displayed left side is less than G. Alternatively use the weaker strict necessary condition
    C + sum_{z in R0} L_z + sum_{z in B} T_z
      + sum_{z in J} min(T_z,L_z) + xi log(1+d/y) > G.       (65.3)
Indeed for any selected S, w eta>0, xi w log(1+d/y)<=xi log(1+d/y). There is no statistical independence assumption about actual error edges.

**Exactness for bipartite discrepancies.** If both E_e[N] are empty, optimization of the left side of (65.2) over thresholds (allow limits at 1) is exactly the minimum of the objective in (65.1) with *optimal graph entropy* of both remaining actual discrepancy graphs, over the specified optional singleton deletions. Proof: for any independent-set inclusion vector p, p_x+p_z<=1 on every error edge. Once the nonrepresentative inclusions p_x are fixed, the largest possible representative inclusions are 1-max_{x neighbor z}p_x; the common threshold law realizes these simultaneously. The entropy objective is decreasing in each inclusion. Hence for each fixed S the infimum of its entropy is given by the threshold laws above, with b=1. The infimum over theta commutes with the finite minimum over S; restricting theta<1 for all original incident centers changes only a possible boundary infimum (approximate from below, and retain no representative with zero allowed positive-mass inclusion). Formula (65.2) is exact for this graph-entropy/deletion comparison, NOT for the full optimization problem over arbitrary quotient choices. If E_e[N] is nonempty, the intersection construction is an upper certificate, not an equality.

## 3. Grade-free necessary shared-shield lower bound

A useful special case: disjoint actual pairs and singleton leftovers, at least one pair, c_i<=y, fixed reps, actual pushed radius <=y. Assume every inter-cell discrepancy has one endpoint an unchosen pair label and the other an exterior singleton. Thus no discrepancy lies between paired cells. There can be arbitrarily many pairs per distinguisher and arbitrarily unequal atom ages. These are explicit structural hypotheses, not a consequence of matching alone.

Let B empty, d=0, b=1, G=(1-s)sum_pairs F(m_a,m_b)>0 (s<1), btot=sum of original unchosen pair atom masses>0. Put theta_x^e=exp(-G/(4 btot)) for both signs, so C=G/2. Let k_z in {0,1,2} be the number of signs for which exterior singleton z has at least one discrepancy. Set ell=-log(1-exp(-G/(4 btot))). By (65.3),
    sum_{z exterior} min(s m_z+xi pi_z, k_z ell m_z)>G/2.  (65.4)
This is a genuine old-score constraint even at superpolynomially small total paired mass; no row-count or grade-comparability condition. The left side is a capped original active invoice, not ordinary mass. It may be small despite every pair having many distinguishers: the shared set is charged only once and the charge per singleton is the cheaper of real deletion and jointly paid error entropy. There is no use of full-H EH.

For illustration of the gain over separate stars, take k equal-mass disjoint pairs, total paired mass q, selected labels a_i and unselected b_i, and one shared exterior label z of mass q/100. Put true positive edges b_i z only; keep all a_i z nonedges and all inter-pair bits equal. Deleting none and using all a_i as actual reps creates only the down-error graph K_{k,1}. Its entropy cost is F(q/2,q/100), by taking all centers together versus z; conversely restriction to this complete bipartite graph and the preceding inclusion argument gives the same optimum. It is less than 0.05q (direct substitution gives ~0.04922q). Paying each star individually instead costs k F(q/(2k),q/100), whose ratio to q tends to infinity as k grows; the R64 small delta_i/min atom test also fails, with ratio k/50. With all cells <=y the pushed rows do not increase, and G=(1-s)q log2>=q log2/2 for s<=1/2. So this shared discrepancy shape is excluded by (65.3) on a hard optimizer without a lower bound on q or count. The illustrative shape itself is merely a finite graph/prior construction, not a hard optimizer or an EH counterexample. An active deletion invoice may also be small in some such cases; the threshold certificate does not require that it be small.

## 4. Remaining implication and audit

R63/R62 produce real induced cross matchings in a cold native cut under their precise inputs. Neither those matchings nor fixed H as currently used force the shared-shield hypotheses in §3: same-shore edges can create many discrepancies within N or to retained paired representatives. Those costs occur in C and sum_R0 L_z in (65.2), which cannot be dropped. R64's probabilistic bad-cell removal remains available but does not imply a small retained discrepancy bill. The first open implication remains: from fixed H and exact original comparisons, on the reached two-bank cofibers force a density-uniform native receipt (R62) OR a true contraction with positive exact score gain (now testable by the shared invoice), OR another strict old comparison. No Narrow-role width closure, no cyclic-consistency or strict-overlap research, and no implication of general EH.

Coordinator proof audit: every quotient is actual; nominal graph used only via R64's algebraic factorization; optional deletion never changes any retained pair's weights; entropy laws are constructed on actual error vertices. No new priors for the original ranks, no separately summed shared leaf charge, no assumption of independence of true signs. All results are deterministic finite inequalities. Computational check in experiments/check-dot3-round65.js covers 2,000 random physical partitions, 15,015 threshold choices, 30,334 inclusion checks, 100,415 actual retained row/atom checks, and 25,818 exact optional-deletion minimization cases. These are finite audits, not a proof of the open implication; no independent agent or Lean verification in this automated round.
