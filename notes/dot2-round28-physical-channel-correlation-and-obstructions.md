# Round 28 — true marker-channel information and the surviving obstruction

PARTIAL. This note upgrades the second-moment test to information on the unsampled actual marker channels. All signs and weights are as in the multiport moment note, in particular free replacement-replacement bits. It does not derive the remaining contradiction to general EH.

## 1. True physical total correlation from absent full profile

Let D have mu-mass w>=p^-beta, beta<1 fixed, and nu=mu|D/w. For each watched physical bank A_j with normalized measure pi_j, every x in D has h_j(x)=pi_j(N(x)) in [a_j,2a_j] with a_j>=p^-A0 for a fixed A0. Original max open mu-degree is 1/p, atoms are superpolynomially small, and the original actual stable floor is alpha(T)>=K mu(T)^s with K=p^-o(1), s=o(1). The prescribed full profile on an independent missed role set is absent as defined in the multiport moment note. Draw X~nu and independent real markers Z_j conditional on this same X, according to pi_j restricted to true N(X). Then their actual total correlation satisfies

    TC(Z_1,...,Z_r) >= [2^(1-r)(1-beta)-o(1)] log p.                     (TC)

For strict 110/011, the coefficient improves to 1-beta. This holds for unbalanced dyadic hit rates too. TC is sum marginal entropies minus joint entropy (natural logs). The theorem is a necessary consequence of missing full physical realization; it is not a sufficient EH closure.

Proof. Take m_j=max(1,floor(1/(2a_j))) and L=ceil(C log log p) independent trials of probe lists of length m_j in coordinate j. Given donor X, each trial succeeds (exactly one genuine hit) with probability bounded below by an absolute constant; the first successful trial's marker has exactly pi_j restricted to N(X). The coordinate procedures are independent given X. Failure of any coordinate has probability o(1) uniformly in X. Write T_j,I_j for first successful trial and slot, P_j for all raw probe lists and T_j (public data), and U_j=(P_j,I_j). We condition on all coordinates succeeding.

For fixed raw lists, each choice vector T denotes a disjoint actual donor group. Delete cells of original mass below p^-D0, with fixed D0>r A0+beta+3: at most L^r prod m_j cells occur in all groups, so deleted donor probability is o(1). Delete groups of nu mass less than 1/(log p)^2 (or (log p)^(-r-3)); there are at most L^r groups, so this also costs o(1). These conditions are deterministic in the lists and X. In each remaining group the law of the donor is nu restricted to that actual group and its surviving wide cells. Its coordinate probabilities are now dyadically binned. Discard values below p^-D1 for fixed D1>A0+2 (total discarded o(1)), and joint bin combinations of conditional mass less than (log p)^(-2r-2). There are O((log p)^r) such combinations, so discard o(1). All deletions total o(1) in the joint experiment.

Within a remaining group/bin, the conditional law is on actual disjoint cells, each of mass >=p^-D0; the physical group/bin mass is w p^-o(1). Let n_j be the represented coordinate counts in that bin. Since a coordinate fiber lies under one actual marker neighborhood of mass <=1/p, n_j>=p^(1-beta-o(1)). The bin is defined using marginal probabilities in the original group: all values in that bin have original probabilities within factor 2. Thus each one has conditioned probability at most 2/(n_j times joint-bin probability), even if some values disappear in the joint bin. Consequently H(I_j|group,bin)>=log n_j-O_r(log log p). The actual rank and box bound M5 gives

    H(I_1,...,I_r | group,bin)
       <= sum_j log n_j - 2^(1-r) log(min n_j) + o(log p).

For strict overlap use M5's sharper count O(n_1+n_2)p^o(1), subtracting log(min n_j). All cell deletions concern actual vertices, and the absence of the full profile is inherited. TC within each retained bin thus has the bound in (TC). Bin labels are coordinatewise functions of I_j for fixed public lists, so by entropy chain rule TC of indices conditional on the public data is at least the average of their bin-conditional TC. Averaging over the (now conditioned) real public data gives the same lower bound for TC(U_1,...,U_r): the nonnegative TC of public variables and the inequalities H(I_j|P_j)>=H(I_j|all P) give this directly.

It remains essential to remove the public probe arrays: they are not actual markers. Define a reference experiment R: draw X and actual Z_j exactly as in the statement, plant each Z_j in uniformly selected trial and slot among L m_j choices, and fill every other entry with raw independent pi_j. Conditional on the real marks, the U_j augmented arrays are independent of one another and of X, and each contains its real Z_j deterministically. Let P be our successful first-hit experiment after the above o(1) deletions. Its density with respect to R on (X,all U) is at most O_r(L^r): before conditioning, for each planted slot the raw-to-conditioned likelihood times choice count is L m_j h_j(X)=O(L), and the first-success indicator is at most one. Conditioning costs 1+o(1). Thus KL(P_U||R_U)<=O_r(log L).

Since Z is a coordinatewise function of U, the chain identity gives

    TC(P_U)-TC(P_Z)
       = sum_j H_P(U_j|Z_j)-H_P(U|Z)
       <= E_P KL(P_{U|Z} || product_j R_{U_j|Z_j})
       <= KL(P_U||R_U).

The first inequality subtracts the nonnegative sum of the marginal conditional KL terms; the last is KL chain rule. Therefore TC(P_Z)>=the lower bound minus O_r(log L).

Finally, before the o(1) physical deletions and conditional on all trials succeeding, given X the first-hit actual Z_j have exactly the desired conditional marker laws. The success probability may depend on X, but is 1-o(1) uniformly. Hence the original actual law R_Z is a mixture containing this successful actual marker law with weight 1-o(1), and after the further deletions still contains P_Z with weight c=1-o(1). For Q=product of the marginals of R_Z, the mixture KL identity gives KL(R_Z||Q)>=c KL(P_Z||Q)-h(c)>=c TC(P_Z)-log 2. This proves (TC) for real physical markers, with no transfer of synthetic indices to actual adjacency.

## 2. A concrete obstruction: independently testable groups

Here is a finite model showing why even strong collective expansion of each guard family is not sufficient. Take k groups of donor vertices, each split into p equal tokens, and no real edges between donor groups (arbitrary edges inside each group). Each bank A,B has markers indexed by independent strings c in [p]^k, with uniform prior. A marker c sees exactly token c_l in donor group l. The two banks use identical incidence rules, but are disjoint real vertex sets. Their internal edges and cross edges are irrelevant to the corner test. Every donor hits exactly 1/p of each bank; every marker sees exactly 1/p of donor mass. At every actual donor x, N(x) lies in its own group, and both marker families restricted to N(x) are disjoint-token palettes, hence cross-laminar; no strict corner. On the other hand any marker subset of relative size m has coordinate projection sizes d_l with prod d_l >= m p^k, so its collective donor neighborhood has mass sum_l d_l/(kp)>=m^(1/k) by AM-GM. For k=p^gamma even p-wide marker subsets see 1-o(1) of all donors. This contradicts any proposed deduction of GLOBAL laminarity or a small collective footprint from only local laminarity plus strong expansion of markers.

It is not a normalized EH counterexample: the k donor groups are truly anticomplete, and if groups are p-wide then sum of their inherited stable floors would be p^(gamma-o(1))>1. Moreover if an apex touches three foreign distinct groups, the freely chosen actual marker strings realize the 10,11,01 patterns in those three groups while independently missing the apex token in its own group; hence even allowing arbitrary intergroup edges in this specific model forces each corner-free apex to touch at most two such groups. Rank activation across groups then excludes the model for k polynomial. The missing general extraction is precisely a decomposition into independently testable real groups (or a suitable replacement with a global rank budget), not just the large marker expansion.

## 3. Ordered first-hit version (near-full source)

Order each real probe list and assign donors to their FIRST positive slot in both lists, with no restriction on later hits. If x misses all probes, a touched ordered corner (i,j'),(i,j),(i',j) with i'>i,j'>j realizes exact strict overlap: later first-hit proves the desired earlier marker nonedge. Thus each touched cell is last in its touched row or last in its touched column, so at most l+r touched cells. On any true source X missing all probes take its maximum stable witness. With m target cells, average over a target cell: deleting its true neighbors from that witness costs at most (l+r)/m in expected old stable weight (normalized total <=1), then add its actual stable witness; the source and target are disjoint. Therefore if each target has stable rank >=b,

    b <= 1-alpha(X)+(l+r)/m.

Short lists with l*max hit rate and r*max hit rate small retain a near-full source. This removes the exact-one sampling loss but still admits matching code graphs (m comparable to l+r); it does not prove a global cover.

## 4. Remaining gap

The new lower bound on genuine multichannel dependence is not an entropy gain from an admissible redistribution of weights. A highly correlated channel need not be a near-pure quotient of the donor graph. The independent-group model shows why collective footprint alone cannot bridge the gap. A quantitative theorem deriving common physical group decomposition, cyclic return mass, or strict old-rank debit from the high-correlation conditional structures is still missing, as is extension to arbitrary prescribed internal replacement signs. General EH remains OPEN.
