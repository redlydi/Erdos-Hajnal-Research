# Round 176 — Conditional profile entropy pays actual quotient repairs, including correlated prescribed pivots

**PROVEN:** the adaptive actual quotient of R175 has an alternative global payment entirely in terms of actual packet-profile entropy and one conditional dependence charge. The potentially large old-price distortion of a local packet restriction cancels its own Nash income; no relative atom comparability, uniform per-packet income, or per-row raw tariff threshold is needed. A genuinely supplied correlated pivot history is preserved, and its correlation enters the bound at most twice times the maximum affected original bank mass. Narrow-role width OPEN: fixed-H/full original optimization does not yet force a sufficiently low-entropy physical atlas on the required cofibers.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 8287260b7e69f68f266c9c7526a5747d3261afc4; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Exact inputs R173 Nash inverse moment, R174.1 common-pivot law, R175 actual adaptive quotient and log-Hardy outer rule. No agents, Codex or Lean.

## 1. Conditional true profile partitions of actual old packets

Use the R175 disjoint actual banks B_i with original masses r_i and true probabilities pi_i on their actual substocks. Each bank has the two R173 genuine Nash packet laws L_{i,w}, old prices w=u or v, relative weighted incidence d_i^w(z)>0 on supp(pi_i), and saturated trial weights tw_i(z)=w_z/d_i^w(z). Fix ANY already supplied actual joint pivot law Q on Z=(Z_1,...,Z_k) with these exact marginals, and produce the two sign packet families by R174.1 common-pivot conditional sampling independently between banks given Z. The joint Q can depend strongly on all roles; no new compatibility is inferred. Each single packet marginal is exactly L_{i,w}.

For either sign w, denote the entire family of actual selected packets by J^w. Given J^w choose a physical partition of each packet J_i^w, depending only on this sign family (and, if needed, further randomness conditionally independent of the pivots given J^w). Denote its actual class label containing Z_i by C_i^w. Require that between any two different actual banks the sign is constant on every pair of chosen cells. Such partitions always exist: partition each J_i^w into equality classes of literal adjacency vector to the union of ALL other packets in J^w. Indeed if x,x' share their full row and y,y' share theirs, the sign xy equals x'y and then equals x'y'. Other coarser genuinely verified constant-sign partitions are also permitted. Include any extra partition randomness in the conditioning notation J^w below; it does not affect the likelihood arguments.

Keep the actual packet cell containing each pivot, in each sign. Write A_i^w for its true total OLD weight. The actual representative graph q on Z is a literal induced graph; in each compatible sign its two retained cells have exactly the actual pivot sign, and within bank the original packet is homogeneous in that sign. Thus A_i^u,A_i^v are true per-realization feasible quotient prices, by the SAME actual union test as R175. Each pivot survives, so A_i^w>0. This is a particular legal cover rule for R175, without assuming tiny raw errors or a nominal signing. Distinctness follows from disjoint banks.

## 2. Exact entropy/cost identity on one genuine packet cell

Given J^w let P_i be the ACTUAL conditional distribution of Z_i and T_i(z)=tw_i(z) 1_{z in J_i^w}. T_i is a probability by Nash packet saturation. P_i is supported on that very same actual packet. For a realized cell C, let P_{i,C}, T_{i,C} denote the corresponding conditional laws, and W_{i,C}(z)=w_z/A_i^w on the actual cell. For every cell of positive P_i probability, all these references are positive on the actual cell, and ordinary finite entropy algebra gives
    log A_i^w
      = E_{P_{i,C}} log d_i^w + log T_i(C)
            - D(P_{i,C}||T_{i,C}) + D(P_{i,C}||W_{i,C}).
Indeed w_z=T_i(z)d_i^w(z) on the packet; substitute into the difference of the two relative entropies. Taking conditional expectation over the ACTUAL cell law, the chain rule gives the exact identity
    E[log A_i^w | J^w]
     = E_{P_i} log d_i^w
          - H(C_i^w | J^w=j)
          - D(P_i||T_i)
          + E[D(P_{i,C}||W_{i,C}) | J^w].          (176.1)
Here H(C_i^w | J^w=j) is the entropy at the realized packet family (and the displayed expression holds for each such family). This follows because
    E[log T_i(C) - D(P_{i,C}||T_{i,C}) | J^w]
       = -H(C_i^w | J^w=j)-D(P_i||T_i).
All distributions are physical, no inserted reference is claimed to be the original prior. The final KL term is nonnegative. Now take expectation over J^w:
    E log A_i^w >= E_pi_i log d_i^w
                        - H(C_i^w|J^w) - K_i^w,
    K_i^w=E_{J^w} D(P_i||T_i).                     (176.2)
This is the key cancellation: the old-price distortion of retaining a true cell is absorbed in the same R173 Nash income, and only its actual profile entropy plus actual posterior KL is debited. In particular for independent pivots the K terms vanish, and a high spread of original weights within the cell cannot by itself produce an extra log loss. No use of arbitrary externally pinned prefixes being automatically paid.

## 3. Dependence paid once over the whole pivot history per sign

Theorem 176.1. Put I_Q=D(Q||prod_i pi_i), the ordinary total correlation of the supplied actual pivot law. Then for each sign
    sum_i K_i^w <= I_Q.                             (176.3)
More precisely sum_i K_i^w <= I_Q-D(P_{J^w}||R_{J^w}), where R is the law obtained by using independent pivots with the SAME single-bank packet channels and the SAME partition rule.

Proof. Under the reference independent pivot law, posterior of Z given J^w is precisely the product of T_i, by R174.1 and independence of banks. Under actual Q, the conditional channel from Z to the single-sign family is unchanged. Therefore the exact joint KL of the two (Z,J^w) laws is I_Q, even if the partition rule adds common randomness dependent on the family but independent of Z conditional on the family. By the KL chain rule
    E_{P_{J^w}} D(P_{Z|J^w}||prod_i T_i)
       = I_Q-D(P_{J^w}||R_{J^w}).
The conditional relative entropy to a product is the sum of its conditional marginal relative entropies PLUS its own nonnegative conditional total correlation. This proves (176.3), no assumed conditional independence in the actual law. QED.

If Q is independent across actual groups of banks, the same statement applies groupwise to the packet channel and posterior. In particular if the correlations are confined to a specified subset M (all other pivots mutually independent and independent of these), K_i^w=0 outside M, and
    sum_i r_i K_i^w <= (max_{i in M} r_i) I_Q.       (176.4)
Partition maps may inspect packets of all the banks; because their extra randomness is independent of pivots conditional on the family, they do not alter this conclusion. Arbitrary joint histories can use M=all indices. Thus imposing an already legal dependent weak pair can cost at most 2 max(r_X,r_Y) I_Q in the two-sign sum, rather than paying a separate conditioning loss for every other bank or projection. No new native arc law follows.

## 4. Global entropy-funded literal quotient contradiction

Adopt the exact original R64 fractional reference and inner comparison assumptions of R175 on these actual banks, or more generally the actual R173 benchmark lower bound
    B_i(beta_z/pi_i(z))^S >= F_i,
    F_i=G0 [f(n)/f(k_i)]^E r_i^E,
    G0=e^eta (Y/(C0 a0))^xi gamma^c rho^E.
The old inverse-moment identity (173.2) yields E_pi_i log(d_i^u d_i^v)>=log F_i. By (176.2) we obtain on the same already legal full pivot law
    E sum_i r_i log(A_i^u A_i^v/F_i) >= -L_code,
    L_code=sum_{i,w} r_i [H(C_i^w|J^w)+K_i^w].      (176.5)
By (176.3)–(176.4) this bill is at most
    sum_{i,w} r_i H(C_i^w|J^w)+2 r_M I_Q,           (176.6)
where r_M is the maximal mass in the correlated group union; use rmax if unspecified. One may keep the more precise K terms, or even subtract the nonnegative last KL surplus of (176.1), if measured. This is not a sum of independent per-role success probabilities. It follows directly from actual probability laws.

Theorem 176.2. Define all actual outer quantities as in R175:
    C_out=C_* rho_outer^(-1)(C0 a0)^(xi/E),
    a=C_out/G0^(1/E), R=sum_i r_i, Rmin=R-J0 rmax,
    B0=max_{|D|<=J0} sum_{i in D} r_i[(-log G0)_+ +E log(1/r_i)].
If Rmin>0 and a<Rmin, necessarily
    L_code+B0 >= E Rmin log(Rmin/a).                 (176.7)
Proof. The actual adaptive quotient and its repaired prices are feasible in every realization by section 1. The proof of the actual weighted log Hardy bound (175.6) therefore applies verbatim: after true top J0 deletion the sum of retained r_i times log of the price-product ratio is <=E Rmin log(a/Rmin). Every removed log term is bounded above by its deterministic original charge in B0. Take the actual expectation and compare with (176.5). QED.
In particular strict violation of (176.7) using the explicit upper bound (176.6) is a strict violation of the original proper/H-free optimizer comparisons. This version needs no prior estimate of relative packet-weight loss, no preassigned nominal q, and no separate probability of actual quotient feasibility. It accepts a weighted conditional code length bound instead of entropy as well: for each realized J^w any verified prefix code of its real profile cells has actual expected length in natural-log units >= the cell entropy (Kraft/logsum inequality). Only genuine constant-cross-sign cells count. A code for marginal or nominal signs without actual pair constancy cannot substitute.

The decisive unproved input is now visibly a bound on the profile entropy of a broad physical atlas (or another native gate). This must be small on the original parameter scale of the R64 score, not merely finite. Depending on the atlas the method in R175 with cheaper actual global conflict covers may beat full-profile refinement; (176.7) is a new sufficient route, not a claim that profiles always minimize repair cost.

## 5. Countermodel, precise limits and audit

For the fixed-3K1-free R173/R175 fixture of two N-cliques joined only by matched positive arcs, with original feasible u=1/2,v=1/N, uniform actual marginals and the actual uniform matched-pair law, both local clique packets are full deterministic banks. Their true full adjacency-profile partitions are singleton cells, since different labels have different matched neighbors. Thus H(C_X^v|J^v)=H(C_Y^v|J^v)=log N, and K_X^v=K_Y^v=0 (the posterior marginal remains uniform). The exact retained clique packet weights are 1/N, and (176.1) is equality for that sign. A correlated weak law and exact old packet income cannot alone give a small entropy bill. This is NOT a full hard-owner counterexample: original singleton Gibbs comparison fails as shown in R173. It is also not a counterexample to EH.

Analytic audit: all packet laws and trial posterior weights are the genuine Nash laws with exact saturation; conditional KL identity expands with actual positive old weights; J^w must be the same sign family, and partition randomness must not peek at the pivot conditional on it, for the KL bound; the two sign families are not assumed independent; all-profile exact cells really make every considered cross pair constant; the quotient is induced on actual distinct bank pivots and both weight vectors are truly feasible; original Nash joint income charged once. Outer J0 trim and cardinal Hardy unchanged, no transfer of optimizer. No new worker, Lean or optimizer-existence test.

First OPEN implication: derive a sufficiently small actual code bill in (176.7) on a sufficiently large, genuinely reference-funded physical atlas, or force the required-sign native capacity on the original specified cofibers directly. Full original comparison and fixed H have not been shown to guarantee either. In particular the existence of exact but very numerous profile cells is not a proof of adequate width. Narrow-role width OPEN; general EH OPEN.
