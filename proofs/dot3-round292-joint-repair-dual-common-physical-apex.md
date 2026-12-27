# R292 — Joint exterior repair dual and a genuine two-sign apex on the SAME old root

**PROVED, PARTIAL.** Original R35 physical labels and old priors. Start fb0aead4b8c2599fb1b731983e1f570b40785e39. Partner heads read: Dot1 917905b43123301819ffd6f56666d1946ce59f8a (R145 final, CP03–06); Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee; Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. This extends R291f's one-rank exterior dual: simultaneously optimize both rank repairs and couple their **actual** active-label KKT incidences at a common exterior label, even with arbitrarily ancient atoms. An exterior common apex is not the prescribed direct X–Y edge; the theorem identifies exactly what extra overlap is needed.

## 1. Two simultaneous capped repair programs, with active prices optimized rather than fixed

Let G be the actual old graph on V=A disjoint union Z. Let G' be any comparison graph obtained by changing signs **only within A**, so all Z-internal and A–Z signs are unchanged. Fix actual m_i>0 with sum 1 and old feasible stable/clique weights u,v>0. For w=u,v independently maximize

    F_w = max sum_i m_i ln(a_i/w_i)

over positive feasible rank prices a for the **actual edited graph G'**, with a_z <= w_z for z in Z; no extra floor or cap on active prices (apart from actual rank constraints). Stable and clique problems have independent price variables but the same G', A, Z and prior m. The feasible region is a finite polytope, nonempty in the positive orthant (take prices sufficiently small). A maximum exists strictly positive, by log divergence at zero; all prices <=1. Thus the optimizer a^w is unique. Neither new price is silently treated as an old price.

For each sign there are actual compatible-packet multipliers lambda^w_C >=0 and cap multipliers kappa^w_z>=0 such that
    m_i/a_i = sum_{C contains i} lambda_C + 1_{i in Z} kappa_i,
    lambda_C>0 => a(C)=1,
    kappa_z>0 => a_z=w_z.
These follow from finite polyhedral KKT (strictly feasible positive prices exist). Multiply stationarity by a_i and sum:
    L_w := sum_C lambda_C = 1 - sum_{z in Z} kappa_z a_z <=1.
For every active i, a_i sum_{C contains i} lambda_C=m_i.
For every *strictly repaired* exterior z (a_z<w_z), a_z sum_{C contains z} lambda_C=m_z. For exterior without a strict repair the corresponding incidence is <=m_z. Thus lambda is a true subprobability on real edited compatible packets, and its a-weighted label incidence is bounded by the ORIGINAL m at every vertex; no arbitrary guide normalization or cap on age.

If C has lambda_C>0 and contains a strictly repaired exterior z, then C must intersect A: otherwise C is an original compatible packet, w(C)<=1 and a(C)<w(C), contradicting a(C)=1. Furthermore a(C intersect Z)=1-a(C intersect A), and all of C intersect Z is a genuine *original* compatible packet.

The sum F_u+F_v is the exact optimized log-rank gain for these repair restrictions; for a genuine allowed H-free edit and unchanged radius, the original global maximum gives F_u+F_v<=0. More generally the comparison pays xi ln(y'/y) on that same actual m. No claim that an arbitrary proposed edit is allowed.

## 2. Simultaneous physical root extraction, not separate existential guides

Define E = {z in Z: a^u_z<u_z and a^v_z<v_z}. Choose any b_z in [0,m_z] supported in E (in particular m restricted to E, or its measured linear/log-clipped repair-overlap stock). Let B_u,B_v be **specified physical subsets of A**, allowed to coincide. For each sign w and root z in E use the true conditional guide law

    P_w(C | z)=lambda^w_C a^w_z / m_z, for C containing z.

It is a probability exactly by stationarity. Draw the SAME exterior z with subprobability b_z, then independently under these true conditional laws draw C_u,C_v. The exterior stable and clique pieces meet in exactly {z}, since G and G' coincide on Z and a stable set and clique can share at most one label. They cannot be treated as independent root draws.

For each w, draw a label i in C_w intersect B_w with **subprobability** a_i^w; total <=1. This is a legitimate possible-failure draw, independently conditional on both actual packets. Keep the records where both succeed. Write x for the stable-side selected active label and y for the clique-side label. The resulting sublaw P on (z,x,y) has only literal ORIGINAL signs zx blue, zy red; z,x,y physically distinct, including x != y because of the opposite signs to z. We do not infer xy or edited active-interior signs in the original graph.

Put R_w(z)=E_{P_w(.|z)} a^w(C_w intersect B_w). Then its exact mass is
    **|P| = sum_z b_z R_u(z) R_v(z).**                    (292.1)
Every individual role has the ORIGINAL ordinary cap: P_z<=b<=m, P_x(i)<=m_i, P_y(i)<=m_i. Proof for x: before active sampling, the marginal weight of any C_u is
    lambda_C sum_{z in C intersect E} (b_z/m_z) a_z <= lambda_C,
since a(C)=1; summing the a_x-weighted incidence gives m_x. The other rank is identical. Conditional rejection only reduces the caps.

For the projected pair (z,x) the exact old-carrier bounds are
    P_zx <= min(b_z a_x^u, (b_z/m_z) a_z^u m_x),
and analogously for (z,y). Here the a coefficients are **measured NEW comparison prices**; these are not claimed to be old native product caps. The first bound follows from total conditional probability <=1; the second from active KKT incidence. The full triple has the product bound
    P(z,x,y) <= b_z min(a_x^u, a_z^u m_x/m_z)
                       min(a_y^v, a_z^v m_y/m_z).        (292.2)
There is no independence between distinct roots; conditional packet draws at the one TRUE root are the only product in this calculation.

In particular, if a measured physical root subset E0 has b(E0)>=p^-C0 and both R_w(z)>=p^-C1 there, the literal mixed two-port law has mass >=p^(-C0-2C1) with ordinary original unaries, irrespective of how small individual m_z,m_x,m_y are. If B_w=A, every root in E has R_w(z)>0 (section 1), but not a polynomial lower bound from that alone. The result remains valid with arbitrary prior d_i>0 of total 1 in the two repair programs, replacing m by d in KKT and caps; to claim old ordinary/AP caps requires an explicit d versus m comparison. We used the original m throughout.

## 3. Exact obstruction to inferring repair-support overlap from expensive separate repairs

A literal P3 on a,z,w with a--w--z. Take m=(1/4,1/4,1/2), original stable weights u=(1/2,1/2,1), and clique weights v=(1/2,1/2,1/2) in order (a,z,w). Both original fixed-prior optima are exact: stable witnesses {a,z},{w} each with probability 1/2; clique witnesses {a,w},{z,w} each with probability 1/2. Their original weighted incidence is m.

Take A={a}, Z={z,w}, and for an illustration of the fixed-active R291f variant prescribe BOTH active prices 3/4. The unique stable exterior optimum is (z=1/4,w=1); unique clique exterior optimum is (z=1/2,w=1/4). Both log repair costs positive (respectively (1/4)ln2 and (1/2)ln2), but the sets of repaired exterior labels disjoint. The same positive costs can be made with the general weighted active objective by tilting active prior relative to passive ones, e.g. d=(3/4,1/8,1/8): with exterior caps, stable active a and z optimize their additive budget in ratio 6:1, so a=6/7,z=1/7,w=1; clique active a,w optimize in ratio 6:1, so a=6/7,w=1/7,z=1/2. Again disjoint repair supports, with feasible positive prices and actual unchanged graph. This does not claim a positive full least-support R35 optimizer or a contradiction to EH. It establishes that even exact original packet stationarity and strict positive two-sided *separate* repair costs do not create a common root. In the unmodified graph with unchanged prior the old optimum simply remains optimum, not the tilted example.

## 4. Audit and what this buys for the ancient two-bank gate

This extracts an actual ordinary mixed center on a shared exterior repair coordinate **without a uniform price ratio, atom-age bound, or separately selected shot at each port**. Both old reference marginals are controlled for the SAME law. The cap stationarity comes from the actual simultaneous optimization over active prices with exterior caps, not from transferring R64 coefficients or assuming active-label incidence caps for a fixed prescribed trial. R291f's fixed-active cost dual has no such active KKT and cannot use (292.2) with m_x without an additional measured cap.

The missing implication is still substantive: on the exact preassigned banks of an actual weak required-sign law, the full original R35 optimizer must force a positive polynomial repair overlap and both measured active ranks, **and** turn the resulting physical opposite-sign contacts into the direct prescribed sign/native full-AP law or a strict allowed original-score gain. Separate nonempty repair supports, or a path through z, do not suffice. The example explains why replacing the joint overlap by separate repair costs is invalid. No universal edited H-freeness, Lean verification or new agents claimed. NRW OPEN; general EH OPEN.
