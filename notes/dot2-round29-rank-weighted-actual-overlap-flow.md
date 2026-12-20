# Round 29 — rank-weighted actual overlap flow at arbitrary cell widths

PROVEN finite transport lemma, then a limitation. Uses repeated-profile lemma RG1, independently checked in this round. No minimum width of intersections is imposed.

## 1. True projection inequality with actual stable ranks

Let D,A,B be actual stocks with missing strict 110/011 as in RG1. Let pi_A,pi_B be any fixed probability laws with every x in D hitting fractions in dyadic intervals [d_A,2d_A],[d_B,2d_B]. Fix K_A,K_B repeated markers and let Q=pi_A^K_A times pi_B^K_B, a law on actual tuples, with repetitions allowed. C(z)=D cap (intersection over all actual tuple markers' neighborhoods). For ANY actual relation F in the two full tuple banks,

    integral_F alpha_u(C(z)) dQ(z)
      <= C^(K_A+K_B)(K_A+K_B+1)
             [d_B^K_B Q_A(proj_A F) + d_A^K_A Q_B(proj_B F)].         (AF1)

Use the actual probes in each repeated list, of length m=max(1,floor(1/(8d))). Conditional on the specified slots' actual labels z, every y in C(z) survives all other probe entries with probability >=c^(K_A+K_B). Restrict a FIXED maximum actual stable witness of C(z) to visible exact-one cells in that history. Linearity gives expected physical stable rank >=c^K alpha(C(z)), including arbitrarily small intersections. For each history apply RG1 to every occupied cell whose real marker tuple lies in F. Its A projection has cardinality bounded by the number of A-side slot-tuples whose true marker tuples lie in proj_A F; expectation equals prod_A m_j times Q_A(proj_A F). Similarly B. Sum over the real slot-tuples and divide by prod_all m_j. No sample-threshold or positive-mass indicator is required: rank averaging replaces it. This proves AF1.

Consequently any nonnegative actual tuple measure with density dominated by alpha(C(z)) w.r.t. Q can be allocated by finite Hall flow to either full real side tuple, with capacities
    C^K(K+1) d_B^K_B Q_A(A-tuple)
    C^K(K+1) d_A^K_A Q_B(B-tuple).
This includes microscopically thin intersections that were excluded from the fixed-power overlap relation in prior work. It does NOT make the allocated markers adjacent, nor bound their neighborhood union.

## 2. Rank-relative vacancy transport preserving actual labels

Use original entropy optimizer with EXACT matched old measure mu: for any true stable set I and J subset I, u(J)<=mu(N[J]). Let eta be a probability prior on actual A labels, with density at most p^C0 relative to normalized old mu on A; A is p-wide. Suppose the actual common replacement reservoir R is nearfull, mu(R^c)<=p^-c, and W is a prescribed true forbidden stock of mu-mass <=p^-c (e.g. union of a polynomially small number of true B-guard neighborhoods). A may be removed from R or include its full mass in the forbidden stock. Then there is a successful subprobability coupling of A~eta and real Y in R\W with YA a true edge, whose A marginal is dominated by eta, total mass 1-o(1), and Y marginal dominated by p^o(1) mu. Moreover on successful labels
    joint(a,y) <= eta(a) mu_y/u_a.                                  (AF2)
The upper cap on the whole Y marginal and the per-label relative coupon are distinct statements.

Proof. Layer-cake the density eta/(mu|A) into mixture of original conditionals on actual superlevel sets C. Explicitly eta(a)=∫ [1_{density(a)>=t}/mu_A(C_t)] mu_A(a) · mu_A(C_t) dt. Since t<=p^C0, total mixture weight of sets of relative mass less than p^-D0 is <=p^(C0-D0). Choose D0>C0+2. On each remaining C, take actual equalized stable packet law with rank b_C=(1-s)K0 mu(C)^s>=b_*=p^-o. For any realized true stable set I the exact old exchange inequality gives Hall feasibility of transporting source mu to target capacities u_a (a in I), using actual closed-neighborhood edges. Their total demand is sum u(I)<=1. Average over I, and multiply by b_*/b_C: source marginal <=mu, target exactly b_* mu_C. Per label pair flow bounded by mu_y (b_*/b_C) Pr(a in I)=b_* mu_C(a) mu_y/u_a. Mix layer-cake components, normalize by b_*, and remove source labels in R^c or W or A (if A not already removed), whose cost is at most their true mu mass divided by b_*. In the intended role-bank interface A is p-wide BUT has fixed inverse-power small absolute mass (thin exact product bank); explicitly require this for the extra removal, or remove only equality labels with total expected mass <=max_a mu_a/u_a =p^-omega. Successful pairs are real edges, preserve the original posterior A up to the stated lost total mass, and satisfy (AF2). Independent conditional choices of other marker references are allowed only after applying this argument per actual certificate; no implicit joint transport is concluded.

This works for the true posterior of an A marker given a fixed actual common donor Y and finitely many B-tag references, since its conditional density is <=1/d_A relative to pi_A when A sampled independently given Y. It proves broad genuine averaged exclusive wings even if each individual wing is atom-scale. It does not force the source of the coupling into an arbitrary narrower eligible apex stock.

## 3. Local common-positive apex transport

Let D itself be an actual exact local theta-rank-inheriting stock, normalized OLD stable weights by alpha(D), with theta∈(0,1). Then for every true stable I⊂D and every J⊂I,
    mu_D(N_D[J]) >= 1-(1-u_loc(J))^(1/theta) >= u_loc(J),
by the stable addition of J to the actual anticomplete complement and the exact local rank floor. Thus the same Hall transport works on D with its own conditional mu_D, without claiming locally optimized matched witnesses. For a p-wide common positive wing C(z) INSIDE D, take its posterior donor distribution (density within fixed factors of mu_C under bounded-many dyadic guard hit probabilities), then layer cake/true equalized stable packets on locally inherited sub-stocks. This yields a real joint donor-apex law in which the apex lies in D and actually sees the common donor. Remove equality (original tiny atom floor) and all actual guard neighborhoods; for fixed r, this costs <=r y/(mu(D)b_*)=p^-Omega(1) when D width>=p^-beta, beta<1, and b_*=p^-o. Thus conditional on each such fixed actual guard tuple there is a genuinely diffuse common-wing apex law, NOT just a separate witness. If posterior support C is merely atom-scale, its b_* may be too small; the stated p-wide requirement is substantive.

## 4. Why these flows do not yet close strict overlap

AF2 can transport individual marker roles to diffuse exclusive-donor posteriors, and §3 can supply the common-wing apex. But these margins live at different conditionings: an exclusive donor marginal averaged over A conditional on B need not be diffuse after pinning the actual pair (a,b). The common apex is diffuse after pinning that pair in the local eligible stock; it need not meet either pinned exclusive wing. Flow allocation AF1 is a bound on actual *rank-weighted* overlap relation, not the min-cut theorem for simultaneous common positive neighbors of three distinct donor stocks. In particular do not replace conditional-on-B diffusion by conditional-on-(A,B) diffusion, or compose two deficit-o(1) Hall kernels without a common conditional prior on the apex. These are the remaining exact interface gaps, not just narrow absolute widths.
