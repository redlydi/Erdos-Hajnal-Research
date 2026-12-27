# R135 CP01 — actual simultaneous stable-fiber price variation and pruning discipline

**PROVED as a new original-score test, PARTIAL for Strict Overlap.** Source: Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee, §8. Original R35 LOG only. Actual record contains stable common donor set S, designated first centers X0 in old stable I (disjoint from S), disjoint stable fibers S_x⊂N(x), old rank s_x=u(S_x)≥p^g u_x, all fibers form one stable union S. Actual matching to Z0⊂I\X0 has row ρ u_r and col ≤u_z. No new old prices or alternate carriers.

For z∉X0 define h_z=min(1, Σ_{r∈S:rz+}min(u_r,u_z)/u_z), and k_x=s_x/u_x−1. For EVERY actual stable K, replace each x∈K∩X0 by all of S_x. The added labels are mutually stable. None of these added labels originally belongs to K because it is adjacent to its own selected x. For each z∈K\X0 remove z if the sum of cheaper-endpoint losses reaches u_z; otherwise remove a cheaper endpoint on each remaining conflicting edge. Deduplicate removals. Total lost old weight at most Σ_{z∈K\X0}u_z h_z. The real resulting stable set cannot have rank above 1. Thus
[
\sum_{x\in K\cap X_0}u_x k_x-\sum_{z\in K\setminus X_0}u_z h_z≤1-u(K).
]
For every 0<ε<1 the following is an actual GLOBAL feasible pair on V:
[
u'_x=u_x(1+ε k_x)\ (x\in X_0),\quad
u'_z=u_z(1-ε h_z)\ (z\notin X_0),\quad v'=v.                 (135.1)
]
Indeed u'(K)≤(1−ε)u(K)+ε≤1. This is a joint replacement, not separately summing incompatible witness variations. Old fixed-prior KKT implies
[
\sum_{x\in X_0}m_x k_x≤\sum_{z\notin X_0}m_z h_z.              (135.2)
]
Matching implies u_z h_z≥F_col(z) on Z0: each entry ≤min(u_r,u_z), the column ≤u_z. Hence Σ_{z∈Z0}u_z h_z≥ρ u(S), an old-rank debit, NOT an ordinary mass debit upper bound.

For an arbitrary actual new prior λ (positive; boundary by continuity on support) put y_s(λ) equal to radius in the chosen old sparse orientation, and r_i=u'_i/u_i. A necessary original full comparison is
[
E_λ\log r_i≤s D(λ||m)+ξ\log(p y_s(λ))-ξ p\langle θ,λ-m\rangle.     (135.3)
]
The right follows directly by substituting original Euler into the actual objective; using the chosen branch is valid because an improvement on it suffices for the true min-sign radius. For literal transfer λ_x=m_x+δ m(S_x), λ_r=(1−δ)m_r on S, λ_z=m_z elsewhere, 0<δ<1, the radius is at most 1/p+δ m(S), and active loss is at most δ ξ π(S). Thus all actual costs explicitly bounded; the exact strict test is the reverse of (135.3), with r given by (135.1). Cannot drop outside-Z0 shrink. No established lower bound on m(S_x)/m_x, and no replacement of old-rank debit by ordinary deletion.

## Same deficient word graft

On C=X0∪Z0 let c=u(C)≥γ/16. Suppose for that one missing word P the original private prior ρ_P≤D m_y/max(u_a,u_y) is available (R133.8), true cold n(z,P)<τ for z∈C. Layer-cake hereditary original rank floor gives a stable packet on P with expected weighted incidence gρ_P, g≥(1−t)e^{-ξ}(u_a/D)^t. Independent graft onto C, deleting cheaper endpoints of actual conflicts, costs in expectation at most
[
Dg τ\sum_{z\in C}u_z/\max(u_a,u_z)≤Dgτ c/u_a.
]
To see this use min(u_y,u_z)/max(u_a,u_y)≤u_z/max(u_a,u_z). Consequently c+g≤1+Dgτ Σ_z u_z/max(u_a,u_z). This is an age-resolved original rank constraint, no fictitious stable union. It excludes a nearunit private packet with sufficiently small measured debit, but g may be ultraancient, and τ/u_a unbounded. It does not force g nearunit.

## New branch and exact obstruction

Dot3 R282 CP01 30206f41c0a62244b31c28f130c1867b99a831d9 is independently audited PASS: in ANY hypothetical hard R35 owner choose actual blue pair x0,y0 of comparable atom width, Y=N_red(x0)∪{y0}, X nearwhole with only blue receiver y0 for x0. Exact scaled marginal on all labels under fixed native/AP cap then has superpoly-small scaling, even though deleting the tiny x0 row permits a funded reroute. Further, an extreme coupling preserving every omit-one face on comparable ages can have no poly funded full sublaw on its own support. This rules out overstrong exact retention; Strict Overlap asks for polynomial mass dominated by original histories, so pruning remains available.

Astra62 strict 9d738d550ceffaca5f4803ab17c89e9a7e02c4b3 gives one fixed exterior T excluding a short real list of opposite guards, control of *unclipped* native sums to all but small marker mass at each center, uniformly for all later chosen ordinary-capped private transports. Astra62 NRW 3e101fdc0ed861179b51e811fae1ea9db22dea47 gives actual reversible conditional phase transport using both original price gains, with mutual information bound (12). Both genuinely relevant, but phase information at rare source masses and age-dependent native prices are not yet sufficient for (135.3) to fail. Dot2 R116 final 7478192e29f9d1de264c1c93eee1815ceecc113b retains frozen-core gap.

## First gap

Find an actual collective record or one averaged feasible variation with the strict positive original score in (135.3), or pay one common positive private spoke without exact-marginal requirement. The rank gain p^g at first centers is real but has a real global debit. A single matching does not upper-bound this debit. No closure.
