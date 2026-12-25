# R185 — All-orders atomic viability and arbitrary designated block replay in the actual logcard owner

**PROVEN downstream width, conditional on genuine complete-record capacity. Narrow-role width OPEN at the initial extraction gate.** In R64's actual selectable logcard owner, its verified cardinal floor and maximum-atom bound give a uniform original atom-ratio inequality. This removes the order selection in Astra28 Theorem 1 and removes R184's grade-selected role restriction, even for arbitrarily designated roles on an already paid complete history. More generally the same argument applies to a measured relation-wise age envelope (e.g. Dot2 R71 CP09 same-grade prototypes) without replacing the optimizer. We can prune simultaneously for ALL partial assignments and ALL next positions, including arbitrary orders chosen adaptively later. Every retained nonempty choice set passes the absolute atom-sensitive width test, and the original full/proper caps of the retained law are untouched. It does NOT supply a legal complete-record law from weak or proper-only faces.

Synced Dot1 8e91935cfd13d9d32b4e34629104709287e2c7eb (R88 CP01–04), Dot2 09668e556e63e7faf527ecb023a52a679283150e (R71 CP01–10), Dot3 6c9034a7234d7efa6a80637d90c9395d6a178f85 R184, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Astra Round28 §1–3, R64 hybrid and logcard cardinal equations, Dot2 R71 CP04,06,07,09,10, R70 CP14, Dot1 R87 CP08/R88 CP03. Dot2 CP09 correctly pays arbitrary designated replay on *new selected same-grade* prototypes under R35; CP10 applies Astra28 only in an atom-sorted order for arbitrary star/cluster full histories. The present theorem does not import the R35 normalizer into R64, and gives a stronger downstream arbitrary-order statement whenever the actual original age envelope is available. The fresh fixed-anchor and strict/cyclic extraction work in the other branches does not supply the generic fixed-bank native gate. No new agents, Codex or Lean.

## 1. Measured age envelope for a complete legal relation

Let m be the actual original probability on finite V, positive atoms m_x, M=max m_x. The symbol s0>0 is the exponent unit for atom powers (e.g. the R64 inherited floor exponent epsilon+chi=3epsilon, NOT the R64 selection parameter s). Fix h physical roles in given actual banks, a relation R of complete distinct-label records obeying ALL the currently imposed real signed constraints, including any fixed exterior pins. Let Q be any finite nonnegative measure supported on R. For every nonempty projection U suppose
    Q_U(z_U) <= L prod_{i in U} m_{z_i}^{1-d s0},          (185.1)
for fixed d>=0, L>=1. These are uniform original absolute caps, not necessarily native omit-one caps, and include the full projection. The relation may already incorporate arbitrary further tested signs. No assertion untested signs are satisfied.

Assume one of the following actual conditions (parameter c0 in (0,1], theta in (0,1]):
    m_{z_i} >= c0 m_{z_j}^{1/theta}
    for every record in R and every pair of its roles i,j. (185.2)
It suffices for (185.2) to hold only on the support of Q, in which case take R to be that support. This is a relative age envelope on actual record labels, not an asserted lower bound on cardinalities of arbitrary banks. A genuine global (185.2) holds if all original atoms obey c0/n<=m_x<=n^-theta: indeed m_y^{1/theta}<=1/n.

For d>=0 define
    D=d[1+(h-1)/theta],  C_age=c0^{-(h-1)d s0}.
At any occurring (S, z_S, i, x) with i outside S, (185.2) implies the actual density bound
    prod_{j in S} m_{z_j}^{1-ds0} * m_x^{1-ds0}
       <= C_age (prod_{j in S} m_{z_j}) m_x^{1-Ds0}.       (185.3)
This is simply multiplying the true comparisons for each fixed label with the same actual next x. It removes every inverse power of earlier atoms from the bill, WITHOUT requiring a sorted order or comparability of actual conditional masses. More generally any measured envelope (185.3) at fixed D,C_age suffices for the theorem below; the pairwise bound is one convenient sufficient condition.

## 2. Simultaneous all-order atomic pruning

For nonempty current relation R', partial physical assignment z_S and i not in S, write
    F(R',S,z_S,i)={x: there is a record in R' extending z_S with z_i=x}.
Call F B-usable if for some 0<a<=M,
    m(F intersect {x:m_x<=a}) >= a^(B s0).
This is Astra28's actual absolute test; not a claim of polynomial absolute width. Choose B>D with Bs0<1. Iteratively, while any nonempty actual fiber fails this test, delete EVERY current record through that partial assignment. Check ALL S subset of [h] and EVERY other position i. Stop when no such fiber exists. Finite termination: a deletion removes at least one actual record and once a particular typed context (S,z_S,i) is deleted its prefix cannot recur. Arbitrary earlier/future order is allowed.

**Theorem 185.1.** With (185.1) and (185.3), the resulting relation R_* satisfies
    Q(R minus R_*) <= h 2^(h-1) L C_age [B/(B-D)] M^((B-D)s0).       (185.4)
Hence if the RHS is less than Q(R), all actual surviving partial assignments in R_* have B-usable choices in EACH unassigned role. Every admitted next label still admits a completion in the SAME final relation R_*. One can choose any ordering of the remaining roles, even based on previously revealed labels, and select any viable label; all completed leaves obey the exact imposed signs. Restricting Q to R_* preserves all original caps (including any extra native projection caps not needed in proof). No reweighting to another owner.

Proof. At the moment of deleting a context, let F be its actual current fiber. For every 0<t<=M, m(F intersect atoms<=t)<t^(Bs0). Partial summation over the finite positive atoms gives
    sum_{x in F} m_x^{1-Ds0}
      = M^(-Ds0)m(F)+Ds0 int_0^M t^(-Ds0-1)m(F intersect atoms<=t) dt
      <= B/(B-D) M^((B-D)s0).                           (185.5)
This holds for D=0 with the integral absent. All actual tuples removed through z_S use x in F. By the ORIGINAL cap on projection S union {i} and the actual envelope (185.3) on those tuples, their ORIGINAL Q mass is at most
    L C_age (prod_{j in S}m_{z_j}) [B/(B-D)] M^((B-D)s0).
A context (S,z_S,i) can be removed only once; for each fixed S,i sum products over its actual different partial assignments is <=1 (sum over the full Cartesian original measure, injectivity restrictions only decrease). Empty S contributes empty product one. There are exactly h 2^(h-1) types. This proves (185.4) even if removing one context makes other fibers unusable later. We did not assume independent deletions or multiply conditional survival probabilities. At termination all surviving fibers pass the stated test by construction. QED.

In particular for L<=p^A, mass>=p^-D0, C_age<=p^C0 and M^s0<=p^-kappa (fixed kappa>0), choose
    B > D+(A+C0+D0+2)/kappa .
Then for large p the loss is o(p^-D0). This is a fixed B, no h! partition factor, and no chosen order restriction, unlike the general Astra28 estimate. If the measured M^s0 is not a fixed inverse power of p, retain (185.4) as the exact sufficient inequality.

## 3. Actual all-orders capacity criterion and finite obstruction certificate

Use Astra28 capacity C_d(R), the maximum mass of a true nonnegative law with every nonempty projection dominated by prod m^{1-ds0}. If there is no nonempty subrelation in which ALL partial assignments are B-usable in every next role, the above deletion algorithm removes every record. Its list of actual cylinders (z_S fixed, x in then-current F for i) covers R. Give weight one in the projection LP dual to each actual elementary partial assignment (z_S,x) in each removed cylinder, counting multiplicities. Every complete record gets total cover >=1 because it was in its actual removed cylinder. Charge cost against the original product bases m^{1-ds0}, but include only x actually in the fiber. Envelope (185.3) for that prefix+x and (185.5) give total cost <=h2^(h-1) C_age [B/(B-D)] M^((B-D)s0). Therefore
    C_d(R) <= h2^(h-1) C_age [B/(B-D)] M^((B-D)s0)        (185.6)
in this failure case. This is a true integral cover of the legal relation (no rank assertion about arbitrary deleted vertices).

Conversely if a nonempty all-order B-usable subrelation exists, choose any order, and at every retained history use normalized original m on a usable atom cutoff of the actual next fiber. Every label chosen has an extension; future viable options are in the same subrelation. For selected x, conditional probability <=m_x/a^(Bs0)<=m_x^(1-Bs0) since m_x<=a. Iterated conditional expectation, integrating omitted roles at their genuine normalized kernels, gives product m^{1-Bs0} on every face in that order. Thus C_B(R)>=1. This reverse implication does not need the age envelope. Together with (185.4)/(185.6), under the measured envelope and the appropriate explicit scale loss there is an exact equivalence of polynomial all-face capacity and atomically viable strategy in EVERY order (indeed a single all-order subrelation).

Limit: arbitrary preassigned prefixes that are absent from this final subrelation are not claimed viable; choosing such a prefix externally changes the task. This is NOT a proof that a weak legal pair law or just proper projections imply C_d(R)>p^-C on arbitrary designated signed roles.

## 4. The actual R64 logcard specialization, with rank re-entry

Read R64 logcard §1 (proofs/dot2-round64-logcard-hybrid-heterogeneous-cover.md) and its base hybrid H4. The logcard version gives
    c1/n <= m_x <= n^-theta,
    theta=(zeta-chi)/(epsilon+zeta), chi=2 epsilon,
    c1=(zeta-chi)/(epsilon+zeta+C xi M) ->1,
and M^(epsilon+chi)=O_{p0,q}(xi), in its stated hierarchy and fixed p0,q. In particular late theta>=2/3 and c1>=1/2. These are from its actual cardinal and singleton comparisons, not features of arbitrary R35 owners. Take s0=epsilon+chi=3epsilon. Then C_age<=2^((h-1)d s0), D<=d[1+3(h-1)/2] fixed. Thus (185.4) is at most
    h2^(h-1) L 2^((h-1)d s0) [B/(B-D)] (C_{p0,q} xi)^(B-D).
At fixed p0,q this tends to zero faster than any specified FIXED power of xi by taking B appropriately. If p0 is varied along an external sequence, use the actual measured M^s0 rather than treating C_{p0,q} as uniform.

This proves actual all-order atomically usable histories for R64 in every fixed-power regime in which the initial legal-record capacity pays this measured loss. The earlier Astra28 order selection is NOT necessary given this real old age comparability. Nothing here assumes that the R35 hard max-atom estimate transfers to a differently selected R64 owner.

The R64 hereditary old product lower bound is P(U)>=K' m(U)^s0 with K'=gamma^c[a0/(1+a0)]^xi c1^(zeta-chi), using the actual logcard cardinal floor; equivalently use any verified K' at exponent s0 from the R64 comparison. On any B-usable next fiber choose a witnessing cutoff a, actual V_a=F intersect atoms<=a of mass w>=a^(B s0). Minimize P(T)/m(T)^(3s0/2) over nonempty actual T subset V_a, with the original u,v. Its actual minimizer T obeys
    m(T) >= (K')^(2/s0) w^3,
    P(T) >= (K')^3 w^(3s0),
    P(U)/P(T) >= (m(U)/m(T))^(3s0/2) for every nonempty U subset T.
Proof compares to V_a with P(V_a)<=1, uses old lower bound, then uses the minimizer's defining comparison. Both individual normalized rank floors follow because opposite rank is monotone. All labels in T remain viable for every old remaining role: T was a subset of the actual next fiber of ONE final subrelation used in the theorem. No fresh independent choices of all banks are made. Relative largest atom <=a (K')^(-2/s0) w^-3. At fixed p0,q, -log K'=O_{p0,q}(xi) and M^s0=O_{p0,q}(xi), hence log(1/a)>=log(1/(C xi))/s0. Consequently the relative maximum is <=a^(1-3B s0-o(1)), with o(1)=O_{p0,q}(xi/log(1/xi)). This is an actual tiny-atom local rank re-entry on the same viable next stock. We do NOT invoke the full R35 degree-floor or its normalized mixed-scope theorem without separately checking its hypotheses for R64. In particular no claim of a flat p^-C width of T.

## 5. R184 arbitrary designated block replay and all-block composition in this owner

Suppose now the stronger all-face input (184.3) holds on actual fixed disjoint banks with b_i=m restricted to each bank, common t_i=m^(g s0), g fixed, coefficient C and initial mass M_Q. Use the actual age envelope (185.2), not a newly selected grade. For every designated a, every original record has
    min_i t_i prod_i t_i^-1 <= prod_{i != a} t_i^-1
                            <= c0^(-(h-1)g s0) t_a^(-(h-1)/theta).
Hence R184.4 holds on the ENTIRE law with A=c0^(-(h-1)g s0), d=(h-1)/theta. No pigeonhole, no arbitrary bad-role exclusion, and NO grade-stratum loss. Apply R184 to any fixed EH-certified internal motif F on that same bank. With delta=M_Q/2, old floor uv>=K' m^s0, use ell=(uv)^k/C_F. Sufficient actual eligibility condition:
    (4 C A C_F (K')^-k/M_Q) M^(1-[g(h-1)/theta+k]s0) <=1.     (185.7)
The resulting genuine complete block-and-outside law has mass >=a_F M_Q/2, all original one-block/foreign signed faces dominated, and every full/proper projection with one ordinary omitted atom factor, new uniform exponent
    g'=max(g,g(h-1)/theta+k),
and coefficient C'=C (2 C A/M_Q)^f max(1,C_F (K')^-k)^f.
This is checked from R184.5–6, by enlarging tariff powers to the uniform exponent; each new internal vertex remains in the designated original bank and in the actual conditional eligibility stock around the same frozen outside labels.

For a fixed finite collection of original role banks and arbitrary prescribed certified blocks F_i, iterate this in ANY prescribed finite order on the exact previously constructed full laws, keeping all other labels now in their true roles. Each current graph already has real internal signs of earlier blocks and uniform cross signs where old role literals required them. The next step inherits them all (conditional eligibility includes the entire current outside tuple). R64 global age envelope is unchanged after each expansion, so the proof applies even though all atoms may have very different ages and all previous blocks have different size. If each measured (185.7) holds using the updated h,g,C,M_Q, every block is realized jointly (not a collection of separate expansions), all faces paid with a fixed final exponent and mass >=initial mass times prod(a_Fi/2). In the fixed-arity polynomial small-original-atom regime these explicit tests hold for fixed exponents (using the true original max atom; no local renormalization). This is a genuine extension of R184 two-bank coarse-first theorem: arbitrary designated sequence of block substitutions in the R64 owner, not merely a grade-selected role therein.

Moreover if the initial law has only generic product caps (185.1), not ordinary unaries, a designated replay still gives generic product caps by the same conditional denominator argument: trim history marginal <delta prod outside m, losing delta, use full cap
    tau_Y(x) <= (L C_age/delta) m_x^(1-Ds0)
with D as in §1. Apply the genuine F LP (ell as above) with the corresponding measured 2tau/ell<=1. A face with k block labels is <=padded constant prod m^(1-(D+k_F)s0) by uniform conditional estimates and the original outside-face cap, where k_F is the fixed power in ell. The precise coefficient is L max(1,L C_age C_F (K')^-k_F/delta)^f and exponent max(d,D+k_F). These generic caps permit the all-order pruning theorem; they do NOT retroactively make ordinary unary caps true. If a desired face contains a single new clone and outside labels, its old original projection is still dominated via the true tau singleton. No need to assume full omit-one power for this weaker but useful downstream variant.

## 6. Audit and first remaining implication

The R64 age comparison uses a lower original atom from the logcard singleton deletion test and an upper original atom from its actual cardinal bound, not a row-degree bound. It holds on the one genuine owner under its checked hierarchy. The proof of (185.4) pays each removed partial assignment once, even in a non-monotone ordering of tests, while the actual surviving relation shrinks monotonically. We neither reset the rank inside a bank nor infer global compatibility from separately viable marginals. Local minimizer only uses already viable actual choices; other roles still follow the surviving relation. Arbitrary old external prefixes excluded by the initial/final law remain outside the conclusion. R184's illustrative parity fixture with superdifferent age scales does not satisfy the R64 global comparability when its exponent ratios diverge; arbitrary supplied proper-only faces remain insufficient even with equal ages (deterministic modular parity restriction). Neither fixture refutes the original conjecture.

Important precise distinction: the originally open *arbitrary exposure order after paid full-cap input* is now solved under the actual R64 age envelope, even for all possible retained partial assignments simultaneously. Dot2 CP09 solves an analogous issue on specially selected same-grade prototypes; R185 uses an actual global cardinal comparison instead. No claim for unrestricted R35 ages, and no transfer of proper/full-owner normalization. The strongest unconditional statement about arbitrary signed systems is the capacity-to-all-orders implication (and dual cover), not forcing its antecedent.

First still OPEN: in arbitrary fixed H and the full original optimizer, force positive polynomial C_d(R) of the real required-sign relation on the specified two-bank/partial-history cofibers (or strictly contradict the same score). Then the downstream repeated width loss and order no longer obstruct any fixed finite sequence covered by the measured envelopes. But neither forced legal full faces nor arbitrary foreign sign completion follows from the present theorem. Narrow-role width and general EH remain OPEN.

Finite audit: 800 random finite positive-atom relations of arity 2–3 were exhaustively pruned over every partial-assignment type; 309 retained nonempty subrelations in the second parameter range, and actual removed mass never exceeded (185.4). These are finite checks of the deletion bookkeeping, not evidence of full optimizer existence, nor Lean formalization.
