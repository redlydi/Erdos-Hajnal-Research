# R301 — PROVEN prescribed-bank edge width for induced-C6-free graphs under the original old price assumptions

**New scoped positive result, despite external C6 negative EH theorem.** Joint development of independent Astra 6.2 MAX barrier-audit lane and root, with full analytic verification below. It proves the literal prunable two-bank NRW gate for required actual EDGE on original C6-free graph (and by complement for required nonedge on complement-C6-free graph). No full EH, no arbitrary H, no opposite sign on C6-free graph. This is genuinely unconditional relative to the original old price and atom hypotheses; no local score comparison or stronger global optimizer assumption needed. It therefore also explains why the external C6 disproof cannot simply be used as a counterexample to this edge-width gate.

## 1. Induced CROSS-matching structural lemma

Let an induced-C6-free graph contain n pairwise distinct actual aligned pairs (x_i,y_i), i=1,...,n, with edges x_i y_i and all foreign crosspairs x_i y_j (i!=j) NONedges. No constraints on edges inside X or Y. Put A=G[X], B=G[Y] aligned by index, k=max(alpha(A),omega(A),alpha(B),omega(B)). Then
  **n <= C k^(2+1/delta5)**                         (301.2)
where delta5>0,c5>0 are the established EH constants for C5-free graphs (Chudnovsky–Scott–Seymour–Spirkl; [published result](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.12504)), and C depends only on these constants. Proof:

If n<2k trivial. Otherwise B has average degree >= n/k-1>=n/(2k), by Turan bound via alpha(B)<=k. Choose TWO independent uniform vertices of B, with replacement. Common-neighbor stock U0 has E|U0|=sum_i (deg_B(i)/n)^2>=n/(4k²). An unordered pair of vertices with at most ONE common B-neighbor belongs to U0 with probability <=1/n², so expected number of such bad pairs in U0 is <=1/2. Delete one endpoint for each bad pair (union of deleted labels), get U with all pairs having at least two common B-neighbors (in B, not necessarily U) and for some outcome |U|>=n/(4k²)-1/2.

If A[U] contains literal induced C5, select any two nonconsecutive indices i,k on it. If y_i y_k is red, take the three-edge arc of the A-C5 between x_i,x_k. Its induced P4 plus both end rungs plus y_i y_k gives actual induced C6 (six distinct vertices; all foreign crosspairs nonedges; no A chords). If y_i y_k blue, there are >=2 distinct common B-neighbors. Choose one y_l whose index l is different from the middle j of the two-edge A arc x_i-x_j-x_k. Then induced path y_i-y_l-y_k plus two rungs and A two-edge arc again gives actual induced C6. Indices l!=i,k by being common neighbor, l!=j by choice, so all foreign cross chords absent. Either impossible. Therefore A[U] is induced-C5-free, hence max homogeneous >=c5 |U|^delta5; bounded by k. Thus n<=4k²[(k/c5)^(1/delta5)+1/2] giving fixed C. No EH for C6 assumed; no no-long-hole assumption used.

For comparison there is simpler proof in all-long-holes>=6-free class without C5 EH input: if B[S] is 3-connected and A[S] contains induced x1-x2-x3-x4, B[S] minus {2,3} has shortest y1-y4 path; combine with end rungs and that x path for induced hole>=6. Hence A[S] cograph, |S|<=k². Every not-3-connected graph admits order<=2 nontrivial separation (pad separator to exactly2 when needed, retaining nonempty sides); induction yields e(B[T])<=max(k²,3)(|T|-2) for |T|>=3. Thus B degeneracy<=2 max(k²,3), n<=2k max(k²,3). But (301.2) already covers C6-free directly.

## 2. Fixed weighted edge norm for every actual cross-matching

Let u,v be any original actual feasible unit stable/clique weights, t_i=u_i v_i<=1. For a true cross-matching above, define q_i=t_{x_i}t_{y_i}. Restrict to q_i>=z; each involved old u,v>=z, so k<=1/z on that subset. By (301.2), count <=C z^{-d} with d=2+1/delta5. Layer-cake:
    **sum_{matching i} q_i^r<=C_r=C r/(r-d)**    (301.3)
for any fixed integer r>d. Exact actual matching norm, independent of host size. No ordinary full EH for C6 asserted.

## 3. General weighted matching-to-AP mincut lemma, all old ages

Assume only (301.3) on every actual induced CROSS-matching of legal sign e, plus old singleton floor t_x>=K m_x^s and tiny atoms M=p^-omega with M^s<=p^{-1+o}. Fix arbitrary preassigned actual disjoint X,Y (per-role fixed pin guards already included). Let W probability on TRUE legal e-pairs with unaries <=sigma,tau, where sigma_x,tau_y<=D m^(1-Bs), polynomial D, fixed B. The unary budgets may exceed actual W marg but probability can normalize a nonzero weak sublaw separately with measured polynomial cost. NO pair-specific extra eligibility mask: every e-pair between X,Y is legal for rerouting.

Use finite physical maxflow with old exact upper unaries sigma,tau and RAW arc cap
     (m_x m_y)^(1-(B+2r)s)
on each actual legal e-pair. Any mincut pays removed source and target budget and residual legal arc area. If unary bill >=1/4 done. Otherwise W on residual has mass >=3/4 by its true unaries. Restrict to ONE common atom-order direction retaining >=3/8, say m_x<=m_y for all these pairs. Opposite direction symmetric. Keep actual old W on retained pairs, no normalization.

Set T=8(C_r+1). Independently sample each true residual retained record e=(x,y) with probability pi_e=T W_e/q_e^r, q_e=t_x t_y. Legitimate late: q_e>=K²(m_xm_y)^s>=K² m_x^(2s), W_e<=D m_x^(1-Bs); hence max pi<=TD K^(-2r) M^(1-(B+2r)s)=o(1) for fixed r,B and hard M. Expected sampled q^r-weight >=3T/8.

For any unordered pair of sampled records which share an endpoint OR have a legal foreign cross edge, remove their cheaper q^r record (union of removals, overcount safe). Each shared endpoint implies at least one foreign legal edge automatically (equal x or equal y makes foreign pair equal to an original legal diagonal). True survivors are distinct actual induced cross-matching records. Their weight <=C_r by (301.3).

For a pair of different records e=(x,y), f=(x',y'), expected cheaper-record charge <=T² W_e W_f/max(q_e^r,q_f^r). If the actual foreign legal edge is x-y', use max>=q_e^r>=K^(2r)m_x^(2rs), paying the ENTIRE inverse cost by the actual x endpoint of the very foreign edge. Sum all such pairs with both foreign directions (overcount <= factor2):
   E total loss <=2 T² K^(-2r) sum_{actual residual legal x,y'} sigma_x tau_y' m_x^(-2rs)
                <=2 T² K^(-2r) D² sum_{actual residual legal x,y'} (m_x m_y')^(1-(B+2r)s).
In reverse common atom order charge older? More precisely charge the SMALLER MASS endpoint y' of f, not a nominal label. This is why the inverse old age loss is absorbed on the charged physical pair; no ratio of ages, no stratification into tiny histories.

Comparing expected preweight >=3(C_r+1) to actual survivor maximum C_r yields residual legal raw arc area >=K^(2r)/[64(C_r+1)D²]. This applies to EVERY unary-cheap mincut, so by exact finite maxflow:
   **there exists a true required-sign sublaw on EXACT X,Y, unaries <=sigma,tau,
       full cap (m_xm_y)^(1-(B+2r)s),
       mass >= min{1/4, K^(2r)/[64(C_r+1)D²]}.**        (301.4)
Polynomial p since K=e^-xi p^-xi, D polynomial, fixed F,C_r. If W original mass g polynomial normalize budgets then scale final law by g; still fixed polynomial exponent and original upper unaries. This is all-age full AP, not merely proper faces, and rerouting allowed on ALL actual legal pairs on original banks. No independent draws of endpoint marginals of weak W substituted for W itself.

## 4. Consequences and limits

Apply (301.3) from C6-free actual edge matchings to (301.4), e=actual edge. Whenever original R35 owner has induced forbidden C6 in its actual working graph, edge NRW gate holds on EVERY prescribed disjoint two-bank instance with genuine weak AP unary law. For actual complement-C6-free graph, complement and swap u,v, the analogous NONEDGE gate holds. Sparse orientation may choose either; do not infer both signs. The external counterexample is even all-long-hole-free in original orientation, hence its actual edge-sign width gate is structurally protected, not falsified by disproof of EH. This is not a claim that arbitrary H or opposite sign is solved, nor a conditional full-record multi-role law; additional history-specific pair masks would invalidate foreign-edge accounting unless they are actual per-role pinned banks as specified.

Independent Astra 6.2 MAX barrier-audit lane proposed the DRC/matching and age-oriented sampling argument, root independently checked both. Mathematical proof above. External EH disproof is other authors' work; this scoped two-bank theorem addresses the project's own valid local target after the disproof.