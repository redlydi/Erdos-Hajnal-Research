# Round 28 — adaptive real guard erasure, from tight shadows to donor information

PARTIAL, actual theorem. Combines new Dot-3 [tight-tree/shadow proof, §6](https://github.com/redlydi/Erdos-Hajnal-Research/blob/00f3cf8ede5f91f8bbd95e5bd9c2e508e74dccc9/notes/dot3-strict-overlap-code-rank-and-moment-round46.md) with Round 28's real-marker planted-law transfer. This sharpens the arbitrary-profile box exponent and proves an adaptive conditional positive-donor transport result for the ORIGINAL actual guard channels, rather than synthetic probe indices.

## 1. Hypotheses, and actual shadow rank bound

Use the hypotheses of the Round 28 multiport moment note, including original rank floor alpha(T)>=K mu(T)^s, max atom M=p^(-omega(1)), original cap alpha<=1, fixed r guard banks, all real hit rates in [a_j,2a_j] with a_j>=p^-A0, true donor stock mu(D)>=p^-beta (beta<1), and the absence of the specified full physical profile with free replacement-replacement bits. All other signed roles must already have been certified on the same real product. In particular this is NOT a result for an arbitrary non-independent set of missing roles.

For any family E of occupied real exact-one code cells, let partial E be its TYPED shadow: all projections of its codes onto all but one coordinate, tagged by which one is omitted. Put C0 large enough depending on the finite target profile. For every p-wide subfamily of real cells,

    sum_{e in E} (1-s) K mu(C_e)^s <= C0 |partial E|.                    (S1)

Audit of new Dot-3 argument: build a fixed tight r-partite tree with an all-positive root code; for each requested word branch from that root and replace each zero coordinate one at a time by a globally fresh value in the coordinate. Its terminal has exactly the desired positives, and no new negative value is a designated positive value. A hypergraph with >C |partial E| edges contains that tree: repeatedly peel any positive-codegree face of degree below C and charge its deleted edges to that face once. At most C |partial E| edges can disappear, leaving a nonempty subgraph of face codegree >=C. Greedily grow the tree from any remaining edge, choosing a distinct unused value at each extension. Choose C exceeding the tree's vertex count. All needed real donors can now be chosen as distinct actual neighbors of the same apex if the local strong-neighbor code graph on foreign indices contains this tree. Thus missing physical realization forces that local graph's edge count <=C |partial E|. Own-coordinate cells cost <=r|partial E| by injecting each such slice into its projection deleting that coordinate. Weak cells with fewer than |S| distinct actual neighbors cost p^(-omega(1)) under the original equalized packet law. Activate all selected cells independently at rate of order 1/|partial E|; remove true conflicts against activated strong cells and the actually included weak neighbors. The surviving original stable union has expected rank >=c sum b_e/|partial E| by the same union bound as M5. This proves (S1), including unequal alphabets and every actual subfamily.

Each p-wide cell has b_e>=p^-o(1), so Hall's finite capacitated matching theorem assigns every such cell to one of its r typed faces with load bounded by

    L_* = ceil(C0 / min_e b_e) = p^o(1).

In particular, for all chosen actual codes, after specifying the assigned omitted coordinate and the other coordinates, the missing coordinate has at most L_* possible values. The assignment is made for ONE real probe history at a time. If coordinate counts are n_j, the number of cells is <=p^o(1) sum_j prod_{k!=j} n_k <= r p^o(1) (prod n_j)/min n_j. Thus the geometric and information proofs in the other two Round 28 notes now have exponent 1-beta (instead of 2^(1-r)(1-beta)) for arbitrary fixed independent-miss overlapping profiles. This applies to rectangular probes, not just comparable lengths.

## 2. New adaptive information theorem on actual unsampled markers

Let X~nu=mu|D, and let Z_1,...,Z_r be real markers sampled independently CONDITIONALLY ON X, each with law pi_j restricted to its genuine positive neighbors. There exists an auxiliary J in {1,...,r}, possibly depending on X and all Z, such that

    I(X ; Z_J | J,Z_{-J}) = o(log p).                                    (S2)

The typed tuple Z_{-J} records the other actual guards, not probe indices. The conclusion says one adaptively selected guard carries only sublogarithmic ADDITIONAL donor information after all the other actual markers are given. It does not say a predetermined guard can always be erased or that the remaining guards are independent. Quantitatively, the main retained component has conditional information at most

    log L_* + O_r(log L+1)
      <= (D0*s+xi) log p + O_H(log L+1+xi+s),

where D0 is a fixed chosen width cutoff exponent and L=ceil(C log log p) is a number of repeated probes. The full law has an additional o(log p) exceptional contribution as proved below.

Proof. In each coordinate take m_j=max(1,floor(1/(2a_j))) and L independent raw trial lists of that length. Sample X first independently of all lists. Keep the first trial T_j with exactly one true neighbor of X and denote its slot I_j; all trials succeed simultaneously with probability 1-o(1) uniformly in X. For fixed lists and fixed T vector, form the true disjoint donor cells satisfying this first-success history. Delete cells of original mass less than p^-D0, for fixed D0>r A0+beta+3: at most L^r prod m_j cells occur in all T histories, so the deletion costs o(1) of donor probability. Let P be the joint law conditioned on success and this retained event. In each fixed public history choose a deterministic shadow assignment as in §1 (arbitrary tie breaking), and let J be the omitted coordinate of the assigned shadow of X's actual cell. The public data P_j consists of all raw lists of coordinate j and T_j, and U_j=(P_j,I_j). For fixed J=j, define Q_j=(U_{-j},P_j), precisely the other coordinates' full transcripts plus the chosen coordinate's public data. Given Q_j and J=j, all possible selected I_j belong to the assigned shadow load of size <=L_*. Consequently

    H_P(I_j | Q_j,J=j) <= log L_*.

Z_j is an actual vertex given by (P_j,I_j).

It is essential to prove the public data are not an uncharged source of donor information. Let R be the planted reference: draw the actual X,Z as in the theorem, plant each Z_j in uniformly chosen trial T_j and slot I_j, and fill every other entry independently from raw pi_j. By the same likelihood ratio calculation as the physical-correlation note, P_{X,U}/R_{X,U} <= C_r L^r/(1-o(1)). Indeed each coordinate contributes L m_j h_j(X)=O(L), and the first-success indicator and width filter are at most one. For each j, compare the marginal (X,Q_j) to the reference S_j that first draws actual (X,Z_{-j}) from R and then independently given Z_{-j} generates U_{-j} by the planted construction and P_j by independent raw lists and uniform trial T_j. These two components of Q_j are independent of X given Z_{-j} under S_j. Under R, averaging over the j-th planted slot gives exactly

    dR_{X,Q_j}/dS_j
      = (# genuine hits of X in the designated j-th trial)/(m_j h_j(X)).

This is a finite sum over possible planted slots. On P's support that trial has exactly one genuine hit, so the displayed likelihood is bounded by an absolute constant (m_j h_j(X) is bounded away from zero). Conditioning further on J=j costs at most 1/P(J=j) in the P/R bound. Thus

    KL(P_{X,Q_j | J=j} || S_j)
        <= r log L + log(1/P(J=j)) + O_r(1).

Z_{-j} is a deterministic function of U_{-j}, so KL chain rule and the stated S_j conditional independence show that this KL bounds I_P(X;Q_j|Z_{-j},J=j). Since Z_j is a function of Q_j,I_j,

    I_P(X;Z_j | Z_{-j},J=j)
        <= r log L + log(1/P(J=j)) + O_r(1) + log L_*.

Average over J to obtain the retained bound (H(J)<=log r). No claim that Q_j is actually independent after conditioning on J is used; its dependence has been explicitly paid.

Finally the genuine actual law R_{XZ} is a mixture c P_{XZ}+(1-c)R_0 with c=1-o(1). Before the deletion, conditional on X and all trials succeeding, the first-hit chosen true markers have exactly their desired independent-given-X laws. The success probability is at most one; applying the extra deterministic width filter only decreases the corresponding submeasure. This proves the asserted mixture identity, not merely closeness of two unrelated priors. Extend R to J via P's conditional J law on the first component and set J=1 on the exceptional component R_0. Introduce the binary component label C. KL of R_0 against R_{X,Z_{-1}} times raw pi_1 is at most log(1/(1-c))+log(1/a_1): the mixture density R_0/R is <=1/(1-c), and the genuine conditional hit-law likelihood is <=1/a_1. This KL dominates I_{R_0}(X;Z_1|Z_{-1}). Therefore

    I_R(X; Z_J | J,Z_{-J})
      <= h(c)+c I_P(X;Z_J|J,Z_{-J})
            +(1-c)[log(1/(1-c))+log(1/a_1)]
      = o(log p).

This proves (S2) for the actual unsampled law. All alphabet sizes of the original marks may be enormous; the exceptional term uses a fixed-power actual hit probability, rather than an unjustified bound by log of the physical vertex count.

## 3. Concrete physical reassembly consequence and limit

Preserve the extended actual law of (J,Z_{-J}); conditional on it, draw actual X and actual Z_J independently from their respective posteriors. This is a genuine randomized selection of one common actual donor and r actual markers. The other r-1 markers still all see X since their bits are genuine in its posterior. Relative entropy of the genuine joint law to this decoupled law is exactly (S2); under the genuine law the remaining true edge J is always present. Data processing onto the edge event thus gives

    Pr_decoupled( X sees ALL selected actual markers ) >= exp(-o(log p)) = p^-o(1).     (S3)

This is useful in the ultra-hard window: the extra positive guard can be restored at SUBPOLYNOMIAL cost, after the remaining true selected guards, even when the real original hit rates were fixed inverse powers of p. It does not produce a donor with the required exclusive negative bits, a broad module, or a full arbitrary cyclic record. In an exact matching-token system (S2) can be zero and (S3) can be one while the mixed overlap remains impossible. Turning this positive adaptive redundancy into either a simultaneous negative-bit witness or a strict original-rank contradiction is now the exact next gate. General EH OPEN.

## 4. Other Dot-3 round 46 results audited

The finite atom-ordered motif-tree vacancy proof correctly counts possible actual parent tuples via the minimum parent atom tau and uses all child atoms <=tau; the child omission norm gives bad common-stock mass tau^(1-o(1)), so choosing a fixed L>|parent motif|+2 pays the entire bad-history norm. It gives simultaneous true tree joins/antijoins in narrow conditioned stocks, but its all-active mixed-source extension would require a product of correlated survivor norms and is not proved.

The cyclic-return integral gives exact pair marginals as products of the two arc kernels, and its strict actual chord/collision budget is sufficient. The two reversible returns UU*,VV* are PSD and have trace lower bound (a+c-1)_+²/(ac) by rank-one PSD Cauchy and pointwise product of sub-Markov row sums. It requires the actual demanded roundtrips; inserting them does not realize an arbitrary fixed cycle. Upper transport caps alone give no lower bound for an arbitrary cyclic product integral.

Neither imported result supplies the remaining negative-bit/rank gate in (S3). No Lean compilation; finite analytic proofs.
