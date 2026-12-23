# Round 114 — Exact original occupancy Hall bill and obstruction to the uniform masked native gate

**PARTIAL / Narrow-role width OPEN.** R113 gives a genuine direct native pair law if the original outside-rank gap is substantial and two-sided representative masking is affordable. We now use the full proper-support optimization to prove an exact pooled Hall inequality for all original occupancy demands. Combined with R113 and the hard singleton floor this yields a necessary active-row concentration condition for its uniform gate, and an explicit incompatibility of that gate with deep fine low-activity banks. Thus trying to universally force R113's hypotheses, without a new mechanism, is not justified. This is an obstruction to a sufficient criterion, not a counterexample to EH or to the full narrow-role implication.

Synced HEADs, all other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 a2cf206404c450fa637c31941761e870fe87ee5d, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: original R35/R104 stationarity and strict proper comparisons, R113 direct packet pair caps. No new agents or Lean.

## 1. Both-rank exact deletion upgrade

Use the original owner m,u,v,p,s,xi, eta>0 and old stationary R, pi=mR (probability). Set t=s+xi. Original stationarity is
    log(u_z v_z) = s log m_z + eta - xi log p + xi(R_z-1).
Every genuine proper nonempty induced support has score <=0 for *all* priors and feasible two-rank prices; the original radius is y=1/p in the chosen sparse orientation. Old prices are positive and individually feasible. Since m_z>0 and each old rank separately maximizes its expected log at m, each label belongs to some exactly saturated old packet of each type (the original finite KKT packet law).

Fix a nonempty proper deleted physical set F and A=V minus F, r=m(A)>0. For either old rank type w let
    R^w_A(x)=max{w(J): J an actual w-homogeneous subset of A, x in J},
    x in A.
It satisfies w_x<=R^w_A(x)<=1. Define actual trial prices w'_x=w_x/R^w_A(x) on A.

**Lemma 114.1 (simultaneous original price upgrade).** Both new rank types are feasible on A. Moreover,
    G(F):=sum_{x in A}m_x[ -log R^u_A(x) -log R^v_A(x)]
        <= -r eta + xi(pi(F)-m(F)) - t r log r
        <= s m(F)+xi pi(F)-r eta.                           (114.1)

Proof. For any nonempty actual old-type packet J subset A, R^w_A(x)>=w(J) for all x in J. Thus sum_{x in J}w'_x<=w(J)/w(J)=1, and this holds independently for both ranks on the same induced support. No claim that these trial prices are optimal. Use original conditional prior m|A/r and these two actual feasible trial prices. If y_A is the true smaller radius (or just the restricted original orientation for a lower bound of score), then y_A<=1/(pr). Substitution into the score, times r, yields exactly
    r eta + xi(m(F)-pi(F)) + s r log r -xi r log(p y_A)+G(F).
Since the actual proper score <=0, and -xi r log(p y_A)>=xi r log r, the first inequality follows. The second uses -r log r<=1-r=m(F) and t-xi=s. In particular the linear deletion tariff is s m(F)+xi pi(F), not (s+xi)m(F)+xi pi(F). For F empty the original saturated packet property gives R^w_V(x)=1 and G=0; use the linear inequality without -r eta in that case. QED.

The log scaling is paid simultaneously across all retained vertices; we have not just increased a common local rank constant. This is a literal original proper comparison.

## 2. Pooled Hall occupancy payment on the prescribed cut

Fix nonempty disjoint X,Y in the original graph. For each x in X and sign e in {0,1}, write w_e^+ for the compatible price (v for 1, u for 0). Define
    a_{x,e}=w_e^+(x)+r_{w_e^+}({z outside (Y union {x}): G(x,z)=e}),
    d_{x,e}=m_x log(1/a_{x,e}).
Here r_w is the true original maximum homogeneous weight. Then 0<a<=1, d>=0. A source may ask for either or both signs. Receiver z in Y has one shared original cost
    b_z=s m_z+xi pi_z.
Its adjacency to x determines whether it is an eligible real receiver for source tag (x,e).

**Theorem 114.2 (exact Hall transport of both occupancy deficits).** There is a nonnegative transport of actual triples (x,e,z) with G(x,z)=e, x in X,z in Y, with source-tag sums exactly d_{x,e} and shared receiver sums <=b_z. In fact for every nonempty set T of source tags, with actual eligible union F=N(T) subset Y, if F is nonempty then
    sum_{(x,e) in T}d_{x,e}
      <= -m(V minus F) eta +xi(pi(F)-m(F))-t m(V minus F) log m(V minus F)
      <= b(F)-m(V minus F) eta.                              (114.2)
If F empty all these demands are zero.

Proof. On V minus F each x in the source tags is retained; no compatible receiver from Y remains for that tag, since all its eligible labels belong to F. Hence R_A^{w_e^+}(x)=a_{x,e}. In (114.1) the sum includes each requested tag once, even if both ranks at the same actual source are requested. Restrict its nonnegative terms to T. For F empty use the original saturated property. These are precisely the weighted Hall inequalities for a finite bipartite flow from source-sign tags to actual eligible receivers with capacities b. Maxflow/mincut supplies the asserted transport. No duplicated receiver charge across signs. QED.

This is not a native product arc cap. It is an unavoidable original **deletion-price** bill for mandatory old rank occupancy, proven without a broad-source assumption, prior weak law, representative masking or small atom hypotheses. In particular on any stock B subset X with required sign e and outside gap k_x=1-a_{x,e}>=kappa,
    kappa m(B) <= sum_{x in B}d_{x,e} <= b(N_e(B) intersect Y).
The first inequality uses -log(1-k)>=k. Comparisons are strict with the displayed eta rebate if the neighbor union is nonempty; we may safely drop that positive rebate in subsequent lower estimates.

## 3. Hard fine-grade obstruction to the uniform R113 gate

Suppose now the hard original singleton floor u_z v_z>=K m_z^s, K=e^{-xi}p^{-xi}. Use precisely R113's disjoint actual representative cells, c_z=original cell mass, singleton if not masked. They give cost
    L=sum_z m_z log(c_z/m_z), S>=s L.
These definitions are those of R113 and do not involve any nominal cell-graph. Fix B subset X of original mass c>0 and required sign e, and assume k_x>=kappa for all x in B, kappa in (0,1). Assume m_z<=a throughout B union Y. Set compatible w=w_e^+, opposite w_e. If R113 has a uniform tariff A>=1 on all actual legal B--Y pairs, it means
    M_xz=max(w_e(x),w_e(z))*min(w_z/c_z,w_x/c_x)<=A.
Write
    L_*=(1-s)log(1/a)+log K-log A.
Consider L_*>0. Define C as the actual subset of B union Y with log(c_z/m_z)>=L_*. For each required pair xz, at least one endpoint j has
    c_j>=w_j max(w_e(x),w_e(z))/A
        >=u_j v_j/A>=K m_j^s/A.
Thus C is an actual vertex cover of the legal B--Y cut. This conclusion needs only the price cap, not any assertion about row complexity or fixed H. In particular the eligible receivers of B minus C are contained in C intersect Y.

**Theorem 114.3 (cost of the native tariff).** For the above real masks and any R0 with R_z<=R0 on Y,
    L >= L_* c min(1,kappa/(s+xi R0)),                       (114.3)
and with no such extra bound beyond original R,
    xi pi(C intersect Y) >= kappa c - max(kappa,s) S/(s L_*). (114.4)
Proof. Hall (114.2) for B minus C gives
    kappa(c-m(B intersect C)) <= s m(C intersect Y)+xi pi(C intersect Y).
The entropy is at least L_*[m(B intersect C)+m(C intersect Y)], since the banks are disjoint and every term outside the cover is nonnegative. Under the measured R0, the right side is at most (s+xi R0)m(C intersect Y). Minimizing total cover mass under the resulting linear inequality gives (114.3) (equivalently, kappa c is at most max(kappa,s+xi R0) times cover mass). Without R0, move the s mass and kappa source charges to the right; their sum is <=max(kappa,s)m(C)<=max(kappa,s)S/(s L_*). This proves (114.4). QED.

**Corollary 114.4.** R113's uniform sufficient gate q<=kappa/2, S<=q c/512 requires
    s L_* <= max(kappa,s+xi R0)/1024                        (114.5)
on any such bounded activity bank. Thus if s L_* exceeds max(1,s+xi R0)/1024, those uniform hypotheses are mutually impossible at those scales. If no bounded activity is assumed and s L_*>=max(kappa,s)/512, the very same uniform gate instead requires
    xi pi(C intersect Y)>=kappa c/2,
    m(C intersect Y)<=kappa c/(1024 s L_*),
    pi(C intersect Y)/m(C intersect Y)>=512 s L_*/xi.        (114.6)
In particular kappa c<=2xi, and necessary original activity R<=p requires xi p>=512 s L_*. Proof: (114.5) follows from S>=s L and (114.3), divided by kappa c; (114.6) follows from (114.4) and the upper bound on S. If the receiver cover were empty the strictly positive activity conclusion would be impossible; thus the division is legitimate. In the actual hard regime a<=p^{-(1-o(1))/s}, s,xi tend to zero, polynomial A<=p^C with fixed C, K as above, one has s L_* >= (1-o(1))log p, since s log K-s log A are o(log p). Consequently bounded R0 (or even xi R0=o(log p)) is incompatible with the uniform criterion eventually. The obstruction is not an example of a full hypothetical optimizer: it is a necessary relation derived *inside* the full comparison whenever the listed parameters are imposed. In the large active regime (114.6) localizes the unpaid resource to the original physical fine receiver cover.

This argument applies to two-sided masks: it is NOT enough to move costly panels to the source bank, because the coarse endpoints form a cover and are charged there too. No small number of code types or equal atoms is required.

## 4. Audit, limits, and next implication

Finite deterministic JS checks on actual graph packets: 160 seven-label graphs, 104,472 simultaneous-label scaling feasibility checks for actual retained homogeneous packets after arbitrary deletions, 9,708 exact-to-linear tariff comparisons, 1,920 legal-pair cover implications. These check the algebra/physical scaling, not the existence of a hard optimizer. Hall proof is ordinary finite maxflow/mincut; no Lean certification.

The essential new fact is the simultaneous old-price occupancy bill with exact shared receiver cost (114.2). The key negative result is the incompatibility (114.5) for R113's uniform gate on low-activity fine grades, and the explicit active-receiver receipt (114.6) in the remaining regime. It explains why simply trying to force R113's measured occupancy and affordable polynomial tariff at all ultra-fine scales is not a promising universal closure. It does NOT refute R113's variable weighted gate (113.6), which may use a much smaller subset or nonuniform tariffs; it does not rule out other actual native mechanisms or prove all legal banks have low original activity.

First open implication after R114: use the actual shared Hall payment on the required cut, OR the small-outside-gap alternative, to force a polynomial original native **arc** cap from the fixed-H restriction and full original comparisons. In particular if a mask gate would put its cost on a highly active tiny receiver cover, prove that the original active-row law can be converted to a literal required-sign paid return or a strict score violation. The new Hall law carries no product arc cap; one must not identify it with the gate G(C) from R62. The original full narrow-role-width problem and general EH remain OPEN.
