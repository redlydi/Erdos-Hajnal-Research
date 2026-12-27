# R296 — Fixed-witness Hall–LOG does NOT telescope relative rank gains: explicit two-rank fixture

**PROVED obstruction to a proposed relative-entropy cancellation, not to NRW or EH.** Parent 4dc969247da4761cae9f11429629be22264e6414. Latest checked partner heads Dot1 298443147ebd4762e8180d2c02101f65c8548675 R149 CP03, Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read Astra63 persistent b87be1c0429f4bfb245ba7dca2aaf7ef54f25b97 (fixed SAT Hall–LOG) and Dot1 R149 CP02–03. The absolute LOG bound is correct. The tempting move to replace absolute gains by their RELATIVE tag increments, to pay a narrow history without its full age bill, fails even at exact fixed-prior old two-rank stationarity.

## 1. Literal graph and exact old stationarity

Let U={0,1,2,3,4} induce the literal red cycle C5 in cyclic order. Let I={z0,z1,z2} be an actual independent (stable) set. Partition U into three actual red cliques C0={0,1}, C1={2,3}, C2={4}. Add between U and I exactly the red edges x-z_i whenever x∈C_i; all other such pairs are blue. This is one actual eight-vertex graph.

Give every vertex old stable price u=1/3. Every stable set meets each C_i at most once, and if it meets C_i it cannot contain z_i. Thus stable cardinal <=3 and u is feasible. I is saturated, and for each x∈U replacing its unique z_i in I by x gives another true saturated stable packet. Take old SAT distribution assigning probability 1/2 to I and 1/10 to each of five single replacements. Its original weighted incidence defines positive prior m:
    m_x=1/30 for x∈U;
    m_{z0}=m_{z1}= (1-2/10)/3=4/15,
    m_{z2}=(1-1/10)/3=3/10.
Sum 1, exact u_x Pr(x∈SAT)=m_x. Therefore u is an actual old fixed-m stable price optimum. Independently choose actual clique-price optimum v at this SAME positive m (existence, positive optimizer and true fixed-prior clique KKT are standard finite log optimization). No stationarity transferred or claimed on any different carrier. This graph has not been shown to be a full positive least-support R35 optimizer; its atoms are obviously not hard tiny.

## 2. Two distinct actual tag priors with ZERO relative two-rank gain

Take two equally likely tags J=0,1. d0 uniform on actual U minus {4}, d1 uniform on actual U minus {0}. Both induced P4s. The constant local price 1/2 on all U is feasible in BOTH ranks (C5 alpha=omega=2). Restricted to either P4, both stable and clique fixed-prior optima attain exactly that value: pair the two stable pairs in one rank and the two edge pairs in the other, choosing each packet with probability 1/2. Every label weighted incidence 1/4. Thus the same local price vector is optimal for both actual supports and both ranks. It is also optimal at the mixture d=(d0+d1)/2 on U by mixing those literal KKT laws or restriction upper bound and equality.

For each sign w separately let f_w(d_i) be its exact fixed-prior log optimum and G_w(d_i)=f_w(d_i)-E_{d_i}ln(old w). Since the true local optimum is the common constant 1/2 at d0,d1,d,
    **(G_w(d0)+G_w(d1))/2 - G_w(d) = 0.**
This holds for both signs including the original clique price v, regardless of its values. Thus total relative two-rank price gain from conditioning on tag is exactly zero.

## 3. Fixed-witness tag disclosure is nevertheless unavoidable

Use the EXACT old saturated stable witness I above, as allowed in Astra's theorem. Each source x∈U has exactly ONE permissible actual conflict label in I, its own z_i; equality impossible since U disjoint I. Even allowing any adaptive tag-dependent unit native kernel into I, K(z_i|x)=1 is FORCED. Unit cap holds since u_x=u_z=1/3. Therefore output laws at actual z0,z1,z2 are
    r0=(1/2,1/2,0), r1=(1/4,1/2,1/4).
Their mean r=(3/8,1/2,1/8). Exact tag leakage
    **I(J;Z)= (3/8) ln(4/3)>0.**                          (296.1)
Computation: (1/2)D(r0||r)=1/4 ln(4/3); (1/2)D(r1||r)=1/8 ln(4/3). No choice of kernel for this fixed physical witness can remove it, even if optimizing both ranks and tags together. The absolute Hall–LOG cost at stable sign is respected: G_u(d_i)=ln(3/2), and D(r0||uniform_3),D(r1||uniform_3) <=ln(3/2). The obstruction is precisely to the proposed relative inequality
    I(J;Z) <= sum_i q_i G_w(d_i)-G_w(d),
or even to replacing its RHS by the sum of relative gains in BOTH ranks. Both right sides vanish here. If choosing a different witness I depending on tags, that is a different theorem (not the fixed common physical witness needed for same-b history); this example does not refute a measured claim for some other selected witness.

## 4. General exact accounting of the missing gap

For any actual reference d and tag conditionals d_j, use the known price-optimal packet incidence subprobabilities r_j^w(x)=d_j(x)w_x/b_j(x) with actual local price optimum b_j. Let bar r=sum q_j r_j (actual genuine old packet-hull subprobability). On finite labels write actual source posterior q(j|x)=q_j d_j(x)/d(x), and reference posterior qtilde(j|x)=q_j r_j(x)/bar r(x). KL chain rule to subprobabilities (cemetery convention) gives

    sum_j q_j G_w(d_j)
      = D(d||bar r) + E_d D(q(.|x)||qtilde(.|x)).

Since G_w(d)=min_{r in actual old incidence hull} D(d||r), relative convexity gap controls this posterior mismatch plus excess of the aggregate reference over its true optimum. It does NOT control how much tag is disclosed after fixed-witness Hall transport. The fixed witness uses another actual kernel, with geometry of which columns a source can reach. In the example the tag posterior mismatch is zero (local price ratio b/w common on U) but the physical witness still reveals (296.1). Similarly D(r_j^out||c_w)<=G_w(d_j) in Astra LOG is an absolute upper bound; subtracting G_w(d) from the sum without an independent LOWER bound on common-column entropy or exact matched slack is invalid.

## 5. Handoff

Dot1 R149 CP03 needs robust same-b Gibbs mixing or new original score argument, and its R149 CP02 two-hop fixed-witness paths do not supply a literal same-b step. This obstruction shows a specific tempting fix fails: relative local nearcriticality of the source cannot be used to cancel absolute fixed-witness column disclosure without additional physical slack control. Even exact two-rank common optimal source prices do not suffice. The example is finite and analytical, not a hard full-optimizer or EH counterexample. Need exploit actual positive full LOG and tiny atoms to rule out analogous conditional witness obstructions, or find a different direct rank argument. NRW OPEN; no new agents/Lean.
