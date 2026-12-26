# R92 CP02 — Exact-source cold split, and the precise information cost still missing

**PARTIAL.** Integrates the six-lane investigation into CP01 (0dc00a3b7d3121b92827691ef7a499e41bd31ea6), R233 (cb0ce7c5dd46af152c10378340a85db64f0f5790), and actual original R35 LOG. This is not a universal cyclic law. All graphs and costs use physical labels.

## 1. Almost exact current-source endpoint packing without independent histories

Assume a minimum-order, minimum-edge omitted fixed graph H, prime, with an edge e=ij; F=H-e has an EH bound in the stipulated hereditary class (minimality must be established before choosing the original hard owner). Work in H-free G. For a positive probability rho on S subset V, assume rho_x <= L m_x^(1-as), where a,L are stated parameters. Assume F-free actual subsets U have max(alpha_unweighted(U),omega_unweighted(U)) >= c |U|^delta. The normalized original prices u,v belong to the stable and clique polytopes. For q>1/delta, such a U has
 sum_U (u_x v_x)^q <= C_F = c^(-1/delta) q/(q-1/delta).
Indeed u,v<=1 and each coordinate in {uv>=z} has both prices >=z. Both homogeneous cardinal ranks there are <=1/z. Thus there are <=c^(-1/delta) z^(-1/delta) labels; integration of the threshold count gives the inequality. The constant (instead of a norm bound one) suffices here.

Using original uv>=K m^s and M_S=max_{S} m, every F-free subset U of S obeys
 rho(U) <= epsilon = L C_F K^(-q) M_S^(1-(a+q)s),
provided the exponent is positive. Greedily choose an actual labeled induced F on the positive residual of rho. For its distinguished endpoints x_i,x_j, subtract d=min(residual_i,residual_j) from BOTH endpoints, and record mass 2d on this single actual tuple. Do not subtract other guards. At least one residual label is exhausted per step. Termination leaves an F-free residual of mass <=epsilon, so the resulting physical F-record sublaw has mass c0>=1-epsilon and fair endpoint aggregate exactly rho-residual. Reusing the guards is permitted here; it does NOT establish any guard marginal cap.

Normalize to P_pack. Its fair aggregate q_pack is within epsilon in TV of rho and is pointwise <=rho/c0. Since H is prime and e exists, i,j differ in their signs to at least one other role (otherwise the pair is a module). Fixing the guard tuple h, the two cofibers have disjoint support; every pair of labels in the cofibers is a nonedge by induced H-exclusion. All other distinctness is enforced by excluding the guard labels themselves. Consequently the set Omega of physical F records is rectangular in these two coordinates at every fixed h.

Take any strictly positive baseline B on Omega factorizing over unary terms and required pairs OTHER THAN e, with no e-factor. Mix P_pack with a small positive multiple of B/sum B. Choose delta0>0 sufficiently small so each contribution delta0 q_B(x)<=epsilon rho(x) (finite S; if epsilon=0 use an arbitrary tiny error bound instead). The new fair endpoint aggregate q0 satisfies q0<=((1-delta0)/c0+epsilon)rho and TV(q0,rho)<=epsilon+delta0. Maximize H(P)+E_P log B over distributions on Omega with this EXACT fair endpoint aggregate q0. A positive feasible point exists; a maximizer cannot have a zero coordinate, because mixing toward the positive point has +infinite entropy slope. Linear constraints and finite-dimensional first order conditions therefore give
 P(x_i,x_j,h)=Z^(-1) B(x_i,x_j,h) exp(f(x_i)+f(x_j))
for finite f (the factor 1/2 in the aggregate constraint absorbed into f). The conditional law of the two endpoints given h is a product on the actual disjoint cofibers, entirely anticomplete. No replacement of pinned guard labels occurs. More generally the same maximum-entropy argument is valid with exact named role marginals if one starts with a positive feasible law and appropriate rectangular conditional supports. Existence of those extra marginals is NOT established by the greedy construction.

## 2. A paid relative gain on every history, but no unconditional original-score violation

Let nu_i^h,nu_j^h denote the actual two endpoint conditional laws, nu_h=(nu_i^h+nu_j^h)/2. Write G(rho) for the sum of the two LOG local feasible-price gains against the OLD prices on the actual support of rho. Since the endpoint cofibers are disjoint and anticomplete, a feasible stable-price vector on their union must allocate total stable budget at most one across the two; the fair mixture log optimum allocates 1/2 to each. Clique constraints are separate. Therefore exactly
 (G(nu_i^h)+G(nu_j^h))/2 - G(nu_h)=log 2.
This is on one physical parent support per h, not an assumption of separate independent ancestor rank budgets. In particular E G(nu_J)>=log 2, where J=(h, fair role) and actual random endpoint X has marginal q0. All child supports are proper in V.

For clarity, let rho=mu on the original V in §1. Then epsilon is superpolynomially small in p under the original M bound for fixed q,a,L=p^O(1). The fair q0 obeys q0<=C mu with C=1+O(epsilon+delta0) and TV(q0,mu)<=epsilon+delta0. For every tag j of probability w_j>0, nu_j<=C mu/w_j. On its actual support the sparse-sign row ceiling, and atom ceiling, are <=C/(p w_j). The exact average R35 proper comparison (2), keeping the active row term and eta, gives
 E G(nu_J) <= s[I(X;J)+D(q0||mu)] + xi E log(p y_{supp(nu_J)}(nu_J)) + xi(1-p E_{q0}theta)-eta
 <= s I(X;J)+xi H(J)+t log C+xi p TV(q0,mu)-eta,
since theta in [0,1] and E_mu theta=1/p. Thus any such cold extraction from nearly the original source MUST pay
 s I(X;J)+xi H(J) >= log 2 + eta - o(1).
The error bound here is uniform in the smallest original atom. There is no claim that H(J) is small. A guard tuple can identify an extremely ancient endpoint cell. In particular exact source preservation and conditional independence alone do not prove a global contradiction. A baseline factorization does not give a feasible entropy budget or all-face caps to this endpoint-constrained optimizer.

## 3. More efficient partition funding (audit correction to CP01)

Instead of greedy accumulation, for a FIXED comparable age grade maximize Z_E b^(-|E|) over partial target factors. Each missing factor has ratio <=b, and erasing a face's incident factor set E\E0 yields Z_E0/Z_E<=b^(-|E\E0|). For edge-specific thresholds the corresponding product bound holds. This pays only erased edges, not all role pairs. It follows directly by comparing objective values. On arbitrary age tuples the threshold must be payable by every retained atom (e.g. use the coarsest age), not only the oldest. If E is selected separately in different age bins, group by finitely many E (with the corresponding actual references); a reference cannot silently depend on an erased bin through the choice of E. This is the precise scope of CP01 §1, noted in the independent audit. A degree-capped family permits only admissible additions; saturated roles need not have cold missing pairs. The local accounting does not license increasing role count with unbounded external degrees.

## 4. Exact remaining hinge

The new source-preserving split removes marginal drift but not its information invoice. The needed implication is: at least one cold split or many-way cluster on a near-critical original parent has the genuine joint gain larger than its full original conditional-information and radius bill. No fixed-size log k gain establishes this at unbounded ancient ages. A recursive repetition of a loss of order s times the current age can still cost order s^2 times that age per step; this is precisely the old hard regime, not an eliminated one. The first unproved step is a gain/funding theorem for the SAME original source and the actual complete history. No R64 coefficient imported, no polynomial Rödl assumption. No claim that H is proved.

Audit: the layer count, endpoint consumption, rectangular product, positive constrained optimizer, exact two rank factorization and original score calculation were checked separately from CP01. Independent CP01 audit PASS at comparable ages, with scope clarification above. Independent endpoint-extraction audit requested.