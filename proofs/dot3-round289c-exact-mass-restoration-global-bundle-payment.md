# R289c — exact receiver-mass restoration and global rectangle-switch payment

PROVED. Removes xi*p times rounding cost in R289b by physical prior compensation plus original Euler cancellation. Extends same construction to arbitrary many label-disjoint bundles, paying real stable/clique changes together, not summing independent local rank tests. Edited graph allowedness remains the central missing step. Original R35 objective and original owner, no new objective.

## 1. Exact mass restoration — arbitrary ages, actual new rows

Take R289b literal bundle z,w,A,B. More generally finite family k of such bundles with ALL physical labels across bundles pairwise disjoint (each A_i,B_i actual nonempty, z_i,w_i nonadjacent originally, original z_i-A_i and w_i-B_i red-complete). Perform precisely its switches simultaneously: delete only listed spokes, add listed z_i-w_i and all missing A_i-B_i red edges.

Let r_{z_i}=m_{z_i}-m(B_i)>=0, r_{w_i}=m_{w_i}-m(A_i)>=0, r_j=0 on others, r=sum r_j<1. They are actual greedy atom rounding gaps, possibly very different. Define actual subprobability m^0_i=m_i-r_i (positive if A_i,B_i nonempty), rho=m^0/(1-r). On EDITED G', all red rows measured under m^0 are bounded by THEIR own original red row masses under m:
- at z_i, deleted A_i mass m(A_i), newly added w_i mass m_w_i-r_w_i=exactly m(A_i), cancellations exact (other decreased weights only help);
- at w_i analog;
- at a in A_i, lose old spoke z_i mass m_z_i, gain missing B_i mass<=m(B_i)<=m_z_i; b mirror;
- all other rows have no changed incident pairs and only receiver weights decreased. Across different bundles further decreased coordinates only help.
Atoms of m^0 <=old atoms, so actual radius at rho <=y/(1-r). This is an EXACT physical mass restoration, not approximate row regularity and not using slot counts as masses.

Let ANY positive trial prices u',v' feasible on actual edited G', define Gamma_i=ln(u'_iv'_i/(u_iv_i)), total old-price gain G=sum m_i Gamma_i. If G' allowed in the original class, exact full original comparison at rho and old Euler imply
 **G <= (1-r)s D(rho||m)
          +sum_{receiver i} r_i [s ln(1/m_i)+ln(1/K)-eta].**    (289.9)
Proof substitute old Euler:
 L(G',rho;u',v')-eta
 =-sD(rho||m)+E_rho Gamma+xi[p E_rho theta-1-ln(p y_G'(rho))]<=0.
Since y_G'(rho)<=y/(1-r) and p E_rho theta=(1-p sum r_i theta_i)/(1-r), multiply by 1-r, obtaining lower bound
 G -sum r_i Gamma_i -(1-r)sD
    +xi[r+(1-r)ln(1-r)-p sum r_i theta_i].
The r+(1-r)ln(1-r) term nonnegative. Necessary G <= (1-r)sD +sum r_i(Gamma_i+xi p theta_i). Exact old Euler says
 Gamma_i+xi p theta_i=ln(u'_iv'_i)+s ln(1/m_i)+ln(1/K)-eta
                     <=s ln(1/m_i)+ln(1/K)-eta
by actual feasible singleton new price product<=1. QED. No assumption theta small, no blanket xi*p times row rounding. If no mass gaps (r=0), comparison gives G<=0 exactly.

Entropy cost has both actual bounds
 (1-r)D(rho||m)<= (1-r)ln(1/(1-r))<=r;
 (1-r)D(rho||m)<= [sum r_i²/m_i-r²]/(1-r)
by density upper bound and chi-square KL bound. Thus true penalty scales with tiny target rounding *RECEIVER logarithmic age*, not p nor unrelated worst ancient age. For any many bundles the sum over actual receiver labels paid ONCE. If r_i bounded by max target atom in its bundle, choose those scales measured; do not infer generic polynomial amount from arbitrary age alone.

## 2. One globally feasible stable trial for ALL bundles

Write a_i=alpha_u(A_i)<u_z_i,b_i=alpha_u(B_i)<u_w_i (actual measured). Define globally repaired base u^0 by subtract a_i at z_i,b_i at w_i, others old. Any real stable set C in edited graph contains at most one receiver in each bundle (z_i-w_i added). For each contained z_i remove C∩A_i; for each w_i remove C∩B_i. Their actual old weights <=respective a_i,b_i. Removed sets disjoint; after removing, all deleted spoke conflicts gone. All actual added red bits prohibit pairs that were allowable before, so surviving set truly old stable. Subtracted costs cover true removed union once; u^0 globally feasible.

Moreover for receiver z_i, every such stable set C through z_i omits w_i. The surviving true old stable set still contains z_i (only target labels removed), hence u^0(C)<=d_z_i^(-w_i) defined R289b. For receiver w_i mirror. Define D_j these respective actual old rooted upper bounds on receivers, and D_j=1 on all other labels. For each REAL edited stable C and each j∈C, D_j>=u^0(C)>0 by preceding arguments and feasibility; thus coordinate division u'_j=u^0_j/D_j globally feasible, even with many simultaneous scaled receiver roles. This uses rooted normalization theorem, not multiplying simultaneous per-bundle maxima. Exact total old stable log gain
 S=sum_i [m_z_i ln((1-a_i/u_z_i)/d_z_i^(-w_i))
          +m_w_i ln((1-b_i/u_w_i)/d_w_i^(-z_i))].       (289.10)
Every other price unchanged. One real stable trial valid on whole edited graph.

## 3. Safe global clique payment

New clique may use added pairs from many bundles. For each receiver pair z_i,w_i independently choose one endpoint, with respective retention probabilities t_i,1-t_i. For each target pair A_i,B_i independently choose one whole side, with retention p_i,1-p_i. Keep all other labels; choices across disjoint bundles defined on original label set. Intersect ANY edited actual clique with chosen kept labels. All added red pairs removed (receiver pairs exactly one endpoint kept, new target cross pairs only one side kept); deleted red edges irrelevant (original graph had at least those extra edges). Surviving set genuinely old clique. Therefore globally feasible v'_j=old v_j × respective retention (others old), by expectation. Optimize each entropy bill choose t_i=m_z_i/(m_z_i+m_w_i), p_i=m(A_i)/(m(A_i)+m(B_i)). Exact safe total clique log loss
 C=sum_i [(m_z_i+m_w_i)h(t_i)+(m(A_i)+m(B_i))h(p_i)].     (289.11)
No common clique's original rank is charged more than once. Can improve by a single actual global convex program on edited clique constraints, possibly with zero/very small loss on some added pairs. Individual clique excess estimates on isolated switches DO NOT automatically compose; (289.11) is universally safe and actual.

Inserting combined trials into exact comparison (289.9) yields
 **S-C <= (1-r)sD(rho||m)+sum_receiver r_i[s ln(1/m_i)+ln(1/K)-eta]**      (289.12)
if edited graph permitted. This is a genuine GLOBAL cumulative rank-payment test with compensated rows, irrespective number/ages of disjoint bundles. It can be used with any improved actual simultaneous feasible trial. It does NOT prove strict gain under arbitrary fixed H: actual rank quantities and graph allowedness still needed.

## 4. Finite forbidden-witness localization of arbitrary count of bundles

If (289.12) violated, some fixed forbidden H appears in edited graph (original H-free). Every changed pair belongs uniquely to one switch, and every endpoint of changed pair is a physical label in that bundle. Therefore witness on h labels touches <=h actual disjoint bundles, and all its edited signs are already exactly those of the graph after applying JUST the switches whose bundle labels occur in witness. Hence if every subcollection of <=h switches yields H-free graph, full family is H-free (for finite forbidden list use max h). If not, exact forbidden edited witness localized to that bounded subset of bundles, no enormous virtual quotient. It may still contain several changed pairs and is not automatically original H; lifting those signs needs genuine same-bank placement. This reduces graph-wide allowedness checking to finite target-dependent local obstructions, NOT to assumption independent repairs.

## Scope
R288e common guide exterior broad cofibers can supply candidate old mass bundles under explicit requirements R289b, but forcing many disjoint bundles with a_i<u_z_i etc, or enough joint gain S>C+true rounding, or actual recovery of H from bounded edited witness, remains OPEN. This new theorem now charges old mass restoration exactly even if role ages asymmetrically ancient and many operations; no row rounding ξ p multiplier. It directly changes missing A-B signs only in allowed comparison graph; never reports these as original physical edges. Analytic audit Euler sign and K, subprob actual rows, positive feasible stable normalized capacities, simultaneous convex clique repair, finite witness locality. No Lean/fresh agents. 
