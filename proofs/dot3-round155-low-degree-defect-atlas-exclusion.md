# Round 155 — No whole low-degree-defect module atlas in the full logcard owner

**PROVEN conditional structural exclusion; Narrow-role width OPEN.** R154 excludes a specific fixed-base tensor obstruction. Here the quotient, the actual banks and their sizes may all vary. A full R64–R65 owner cannot have a partition into large-enough actual cells, no dominant cell, and ANY nominal quotient whose total cross-defect graph has sufficiently small maximum degree. We extract an actual H-free quotient rather than assume it. The price repairs use actual packets and the same original measures; the heavy-cell case removes the small-cell premise of the R64 Hardy cover argument. Still no proof that an arbitrary cold specified cut admits such a whole atlas.

Synchronized Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 e0f9b5cfb384ed4ca1195ce494fbd4f8fd84897e; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R64 logcard/Hardy and R65 uniform atom-ratio proofs at 9f60ede72f88159478c90f69d4c85244038bfe8b; R63 weighted fractional Rodl; R67 physical hull/error accounting checked for sign and collision. No new agents, Codex or Lean.

## 1. Exact finite exclusion criterion

Fix the separately selectable full logcard owner R64–R65 for a prime fixed forbidden H (not a generic R35 owner). Write n=|G|, m for the original prior, lambda for the original reference, u,v for actual feasible unit stable/clique prices, Y for original weighted closed radius. Use E=epsilon+zeta, S=s+zeta, c=s-epsilon>0, xi>0, chi=2epsilon, f(k)=k^(zeta/E)/(1+log k)^(chi/E), with f nondecreasing. Original score eta>0 and original Gibbs identity
    uv lambda^c = exp(eta) f(n)^E Y^xi m^S.
Actual proper H-free graphs have score <=0 for every feasible trial. Radius always in [a0,1+a0], gamma lambda<=m. Original R64–65 genuine floor and uniform atom ratios:
    alpha_u(A) omega_v(A) >= K m(A)^d,
    d=3epsilon, 0<K<=1,
    c1/n<=m_x<=C1/n.
Each rank separately and each singleton price obeys the corresponding lower bound. K denotes here the actual sharpened R64 floor (including its c1 factor), not the earlier unsharpened constant. R65 gives c1,C1>0 fixed at the parameter selection.

Fix the R64 weighted fractional Rodl constants rho, psi>0 and C0=1.2: if an actual reference probability on an H-free graph has atom maximum <=psi, a retained fractional stock has reference mass >=rho and after normalization has radius <=C0 a0, using its actual induced support. Also use the genuine constant C_* in the R64 Hardy inequality. All these are finite and positive; rho,psi can be decreased to <=1. Take a0 small with C0 a0<1+a0. Assume a proposed actual partition (B_i) of all n physical labels, k_i=|B_i|, r_i=m(B_i), min k_i=k_min>=2, max r_i<=1-omega where 0<omega<1. Assign an arbitrary symmetric bit to each distinct pair of banks, no requirement yet that the resulting graph Q is realizable. Let D_err be the real graph of all interbank pairs whose literal sign disagrees with that assigned bit. Suppose maximum degree of D_err <=Delta, including all interbank defects at once.

Choose constants 0<delta<1/4 and L>=4/delta; write
    kappa = L C1 Delta n^d / (K c1^(d+1) k_min),
    J = ceil(exp[(xi/epsilon) log((1+a0)/(C0 a0))
                    +(E/epsilon) log(1/psi)]),
    r_* = min(1/(2J),omega/2).
Assume the following explicit finite conditions:
    k_min >= max(2,8Delta, 2 C1/(c1 psi)),     kappa<1;    (155.1)
    (2-kappa)(1-delta) K
                [(1-1/(L delta)) r_*]^d > 1;              (155.2)
    xi log(1/C0)+c log gamma
       +2 log(1-delta)+2 log(1-kappa/2)
       +E log(rho(1-2/(L delta))/2)
           > E log(C_*/rho)+xi log(C0 a0).                (155.3)
Then the proposed partition and error graph cannot occur on the actual full owner. These conditions do not impose a special class of H, quotient or bank-size distribution. They are sufficient measured exclusions, NOT implications of cold native mass alone.

## 2. Actual representative extraction

Choose one physical representative uniformly and independently in each bank. For each real erroneous cross pair xy with x in B_i,y in B_j, bad event E_xy is that those exact two labels are drawn. Its probability p_xy=1/(k_i k_j). Events are independent of any collection not involving either bank. For weights x_e=2p_e<1 (k_min>=2), the sum of x_e over events involving a fixed bank i is <=2Delta/k_min: there are at most k_i Delta incident erroneous edges, each contribution <=2/(k_i k_min). Consequently the sum over neighbors of any event is <=4Delta/k_min<=1/2. Their product of (1-x_e) is >=1-sum x_e>=1/2 (elementary induction), so p_e<=x_e product_{f neighbor e}(1-x_f). The asymmetric local lemma yields positive probability of avoiding all errors. For completeness its elementary induction bounds Pr(E_e | no events in T)<=x_e: split T into nonneighbors and neighbors of e, use independence from the former, divide by the successive conditional probabilities of avoiding the latter (each >=1-x_f by the smaller-conditioning induction). Multiplying all successive avoidance probabilities proves positive probability. If Delta=0 no bad events are present.

Thus there exists a set of actual distinct representatives whose interbank signs all equal the prescribed bits. Q is this actual induced graph; in particular Q is H-free, of order number of banks <n. No nominal quotient is used in the score comparison. This argument has no q^2 or bank-number penalty.

## 3. Simultaneous physical price repair

For each bank choose actual w-compatible packet laws for w=u and v maximizing their total expected old weighted incidence b_{i,w} subject to coordinatewise cap L m_x/r_i. Here a packet can be empty, and expected incidence includes the factor w_x. These are true finite downward hull optima. Precisely, the maximum total mass of a law in the down-closed convex hull of weighted packet indicators, with the given cap, equals
    min_{0<=h<=1} [rank_w(h w)+L sum_{x in B_i}(m_x/r_i)(1-h_x)].
This is LP separation/duality: maximize sum incidence with upper caps, dual nonnegative cap multiplier y, support-function term rank_w((1-y)_+ w); clip y to <=1 since larger y cannot help. A dominated incidence can be made exact by thinning each included label with its own conditional probability, still a genuine compatible packet. Convex hull is finite compact. Since b_{i,w}<=1, every attaining dual has E_{m_B}(1-h)<=1/L. By Markov the actual highset h>=1-delta has m-mass >=(1-1/(L delta))r_i and rank there times (1-delta) <=b_{i,w}. The intersection C_i for the two true duals has mass >=(1-2/(L delta))r_i, simultaneously
    b_{i,u} b_{i,v} >= (1-delta)^2 alpha_u(C_i) omega_v(C_i).
This obtains near-full rank income without pretending a locally maximal packet law automatically has diffuse marginals.

Write eta_i(x) for actual expected weighted incidence of the selected w-packet from bank i. It sums to b_{i,w} and eta_i(x)<=L m_x/r_i. All old singleton w_x>=K(c1/n)^d. For compatible i,j in actual Q the exact expected cheaper-endpoint deletion cost of erroneous cross pairs is
    e_ij = sum_{xy erroneous across i,j} eta_i(x) eta_j(y)/max(w_x,w_y).
Independence is used ONLY to draw actual packets on distinct banks, not to assert an induced configuration. Each x has at most Delta real erroneous neighbors in all other banks, every eta_j(y)<=L C1/(n r_j)<= L C1/(c1 k_min). Thus
    sum_{j != i, compatible} e_ij <= kappa b_{i,w}.        (155.4)
For any actual compatible subset of Q draw those genuine packets, delete the cheaper vertex of each real erroneous compatible-sign conflict, paying each deletion once by union bound. Remainder is genuinely compatible in G; expected old weight <=1. Hence sum of b's in subset minus half the sum of incident e costs is <=1. Equation (155.4) implies that
    a_{i,w}=(1-kappa/2)b_{i,w}
are actual feasible outer prices on Q for both signs. The two repairs need not use the same homogeneous packet draw: feasibility of independent stable/clique price polytopes is all that the score requires. No transferred old rank or unsupported local reoptimization.

The same argument for two actual disjoint stocks, one bank and any union of other banks which all have the SAME assigned sign to that bank, gives b_X+b_Y-kappa b_X<=1 for the compatible price. Both use cap L m_stock normalized by actual stock mass, and each stock has at least k_min labels, so the very same kappa bound holds. Intrastock defects are irrelevant since packets are truly homogeneous there.

## 4. Heavy-cell contradiction

If some bank B has mass r_B>=1/(2J), all other banks together have mass >=omega. Among them choose the actual union D of those assigned one common sign to B with mass >=omega/2. For that sign's compatible old price w, apply the one-dual highset construction of section 3 and the original actual rank floor to B and D. Both b's are >=(1-delta)K[(1-1/(L delta))r_*]^d. The actual pair cost inequality b_B+b_D-kappa b_B<=1 contradicts (155.2). This needs neither quotient EH validity nor a separate rank comparison on D. It rules out a nonnegligible heavy cell plus a broad remainder, even if the remaining cells are numerous.

## 5. All-small-cell contradiction by exact full score

All r_i<1/(2J) now. Each actual C_i of section 3 has reference m normalized on C_i with max atom <=C1/[n(1-2/(L delta))r_i]<=2 C1/(c1 k_min)<=psi. Apply weighted fractional Rodl to this actual graph, with that reference, obtaining normalized probability nu on actual retained support T_i subset C_i, radius Y_i<=C0 a0. Its density relative to original m is <=1/[rho(1-2/(L delta))r_i]. The actual ranks U_i=alpha_u(C_i), V_i=omega_v(C_i) are valid normalizers on T_i; u/U_i, v/V_i genuinely feasible there. T_i has size <=k_i<n. Use prior AND reference nu and these prices in the full actual smaller-graph comparison. Expanding original Gibbs identity exactly yields
    log(U_i V_i)
       >= eta+xi log(Y/Y_i)+E log(f(n)/f(|T_i|))
          -E D(nu||m)+c E_nu log(m/lambda).
Use f nondecreasing, gamma lower, true density cap and actual radius bound. Thus
    U_i V_i >= exp(eta) (Y/(C0 a0))^xi gamma^c
          [f(n)/f(k_i)]^E [rho(1-2/(L delta)) r_i]^E.
With A_i=(a_{i,u} a_{i,v})^(1/E) and section 3 repairs, this proves measured genuine inner income:
    A_i f(k_i) >= f(n) r_i rho(1-2/(L delta))
       [exp(eta)(Y/(C0 a0))^xi gamma^c
                     (1-delta)^2(1-kappa/2)^2]^(1/E).   (155.5)
Actual supports, exact original prices, and a legitimate global trial with new reference: no assumption that the new trial inherits the old optimizer.

Outer comparison on the ACTUAL Q: for any subset of its vertices with size j and genuine restricted prices a, prior=reference proportional to their product-power gives
    sum A_i <= (1+a0)^(xi/E) f(j).
Discard the J largest A's (or all if fewer). In fact there are >2J banks since every r_i<1/(2J). Every remaining A_i is <=(1+a0)^(xi/E) f(J)/J<=psi (C0 a0)^(xi/E), using f(J)/J<=J^(-epsilon/E) and J's definition. For any actual subset of remaining labels, if normalized A is diffuse (max atom<=psi), weighted fractional Rodl on that true induced quotient stock, using actual reference proportional to A and genuine prices, gives
    sum A_i <= rho^-1 (C0 a0)^(xi/E) f(j).
This is exactly R64 Hardy section 3; expanding prior=reference on fractional stock gives retained A mass>=rho sum A, score <=0, cardinal f monotonic. If nondiffuse, sum A_i<=max A_i/psi<= (C0 a0)^(xi/E), which also implies displayed bound. Zero total trivial. Apply actual heterogeneous Hardy R64 (64.L) with k_i positive integer and sum k_i<=n. On retained indices R:
    sum_{i in R} A_i f(k_i) <= C_* rho^-1 (C0 a0)^(xi/E) f(n).
Old retained mass >=1/2, by the genuine all-small bound and at most J discarded. Sum (155.5) on R, compare and take E log. Necessarily
 eta+xi log(Y/(C0 a0))+c log gamma
   +2 log(1-delta)+2 log(1-kappa/2)+E log(rho(1-2/(L delta))/2)
 <= E log(C_*/rho)+xi log(C0 a0).
But eta>0 and Y>=a0, contradicting (155.3). This handles arbitrary numbers/widths of actual banks. QH-freeness and both feasibility inequalities were proved before importing Hardy. No target-dependent quotient shape assumed.

## 6. Parameter regime and audit

Conditions (155.2)–(155.3) can hold in the existing parameter hierarchy. For example fix omega>0, fixed q>=2 and fixed a0 with log(1/a0)>20, fixed H and the Rodl constants. Take delta=xi/100, L=4/delta, kappa<=xi/100, E/xi->0, xi->0. Then c log gamma >=-2xi(1+1/q) for the R63–65 gamma for small parameters. The log losses in (155.3) from delta,kappa are O(xi/100), and all fixed Rodl/Hardy factors cost O(E)=o(xi). Hence (155.3) holds. Also
    d log(2J) <=3[xi log((1+a0)/(C0 a0))+E log(1/psi)+epsilon log 4] ->0.
The sharper R64 K tends to one (actual c1 tends to one). Therefore (155.2) holds for late parameter choices. C1 need not be controlled uniformly; it appears explicitly only in finite condition (155.1) and kappa. For fixed chosen parameters, cells with k_min>=n^a, where a>d, and total per-label error degree Delta=o(n^(a-d)) satisfy the size/repair conditions for large n. This includes arbitrary varying quotients and bounded total defect degree, not just fixed-base matching twists. No assertion that a least-order owner is large enough absent the explicit size hypotheses. Do not mix quantifiers of the parameter hierarchy, H and n.

Analytic audit: asymmetrical LLL dependency is by physical bank, error-degree counts all interfaces; exact hull caps are upper incidences, not normalized unaries; all conflict charges have genuine max(w_x,w_y) denominator from deleting cheaper endpoint, and the total incident bill uses Delta once; heavy branch union uses one common required sign to B; two dual highsets are intersected before comparing local price products; all local fractional selections use actual support and explicitly normalized new reference, not silent old measure transfer; J logarithmic bound uses f(J)/J<=J^-epsilon/E and discards actual highest product prices, not largest banks; retained mass loss <=1/2 only in all-small case. All estimates use true actual order in proper comparisons. No Lean/new independent worker.

**First remaining implication:** a cold specified cofiber pair in an arbitrary full optimizer need not come with a whole nearly-module partition whose cross-defect degree is as in (155.1). R155 gives a stronger structural exclusion if such a partition is extracted, including all growing-quotient/matching-perturbation examples at the stated scales. Proving that coldness (or nonconvertible foreign receipts) supplies that atlas or some other comparable genuine full-score contradiction is OPEN. No general NRW/EH proof.
