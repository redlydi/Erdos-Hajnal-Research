# R136 — direct full-original-LOG attack through collective star-fiber contraction

**Status: PARTIAL.** This round allocates all six worker lanes to the complete proof, no independent audit lane. Main attack: obtain a strictly positive original score, not a local surrogate. Starting dfa19976a56bd2c2371dd9d28fc2363740745ecb. New inputs Dot2 R117 CP04 7402600d30448a54421d3b329053f010575a8475 (one all-donor near-twin law and original smoothing) and CP05 4bd0a286048ee757d97cf24fe05839cfd3059f13 (same-history replay only); Dot3 R282 b51baf821f878b4708dc46efe9295e22aafb4f97; Astra62 strict 057ef640b638a168d6ebfe7ed5efe7eec725a47f; Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee.

## Exact simultaneous fiber contraction as a full proof test

In one actual Astra6 record, stable S, stable X0 and stable fibers S_x⊂N(x), old rank s_x=u(S_x)≥u_x. Write CP135.1 stable increase, stable outside fractional shrink h_u(z). For each x choose a real r∈S_x by u_r/s_x. Define vbar_x=Σ_{r∈S_x}u_r v_r/s_x. Since X0 stable, any actual clique contains at most one x. Add selected r to a clique containing x. Charge actual BLUE conflicts with each z∉X0 by cheaper old v endpoint; charge equality r=z as duplicate with cost v_r. Define
 h_v(z)=max_{x∈X0} Σ_{r∈S_x : rz BLUE or r=z} (u_r/s_x) min(v_r,v_z)/v_z .
In particular 0≤h_v≤1. Expected repaired clique rank≥v(K)+vbar_x−Σ_{z∈K\X0}v_z h_v(z), so for every 0<ε<1,
 v'_x=v_x+ε vbar_x,
 v'_z=v_z(1−ε h_v(z))
is globally feasible (cliques meeting no center only shrink). Use simultaneously CP135.1 u'_x=(1−ε)u_x+ε s_x, u'_z=u_z(1−ε h_u(z)). Both genuine full graph feasible. As s_x≥u_x,
 u'_x v'_x≥ε² (u_xv_x+Σ_{r∈S_x}u_rv_r).
Move ALL original S masses into their own x, on actual proper V\S, w_x=m_x+m(S_x); all other m_z unchanged. Let W=Σ_x w_x and E=Σ_x w_x H(m_{U_x}), U_x={x}∪S_x. Log-sum on each cell and entropy decomposition give gain at old/new prices ≥(1−s)E+2W ln ε. For ε≤1/2, outside log-price loss bounded by 2ε Σ_{z∉S∪X0}m_z(h_u+h_v). Sparse radius increases by at most m(S) before normalization (total new mass stays one). Thus true proper-support contradiction follows if
[
\eta+(1-s)E+2 W\ln ε-2 ε\sum_{z\notin S\cup X_0}m_z(h_u(z)+h_v(z))-ξ\ln(1+p m(S))>0.       (136.1)
]
No derivative or surrogate score used. This is verified by direct objective difference, no active-row correction needed because both actual old and new scores are compared directly. If a fiber leaves a clique duplicate, its equality must be charged, as in h_v. The target is to force this strict inequality or a simultaneous disjoint-family version.

The actual collective old rank s=Σ s_x≥γ, even nearunit support, does not bound ordinary mass W below a fixed power. More importantly the entropy of U=S∪X0 obeys, since each is stable and u_z≥K m_z^s,
 H(m_U)≤[s ln(1/m(U))+ln(2/K)]/(1−s).
Hence the maximum available cell entropy is controlled at old price scale rather than raw m-age. Unmeasured exterior h sums can dominate. A fixed p^g rank ratio in each fiber does not imply a positive (136.1).

## Direct simultaneous repair route under full R35

There is a genuine disjoint-family construction: across actual good records the q,x,z unaries ordinary poly dominated m. Given a used physical U of very small ordinary mass, the expected source rank fraction hitting U, fiber mass whose x is in U, and matching-receipt fraction in U are each ≤poly m(U). Choose a surviving record, trim actual labels, drop fibers whose retained rank becomes <half original p^g u_x, and preserve a constant fraction of γ in the one original matching. Repeat until ordinary used mass is a fixed inverse power. This removes the objection that one entire packet has ultra-small μ mass. It does NOT give cross-record compatibility or low exterior mismatch.

Direct LP repair would choose one actual representative per disjoint cell, actual clipped local packets with normalized expected old incidence r_i/R_i≤age-power·μ_i. For any compatible representative witness, lift its actual packets, pay cheaper endpoints on wrong cross signs. The minimal ordinary weighted repair LP has witness dual marginals λ_i R_i≤W_i; this is useful because expected lifted inclusion at a real label y is then ≤age-power·m_y/w_y. However conflict costs involve simultaneous witness membership λ_ij, not independent λ_iλ_j. Marginal bounds alone give min(λ_i,λ_j); replacing by their product is illegal. The all-donor near-twin payoff of Dot2 CP04 lacks a bound for this adaptive two-cell pair of incidences at comparable ancient ages. This exact obstruction must be removed to close (136.1) collectively.

## Why the newest exact guard replay does not settle it

Dot2 R117 CP05 genuinely preserves a fixed finite set of tested old guards on an oldest-label history, and R117 CP04 controls one common Q against every fixed donor. These preserve SAME words; no forced changed-word splitter in the required missing wing. On actual prescribed D, the near-twin law cannot simply query arbitrary outside physical labels in the global score repair. On full D the stronger *free marker* absence condition is not the pinned Strict Overlap failure. Neither inference allowed.

We are attacking the strict sign of (136.1), a true fixed-history paid W, or a full EH bypass. No closure claimed.
