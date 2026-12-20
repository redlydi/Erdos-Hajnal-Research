# Round 30 — narrow-source marked Hall with constant true edge cap

PROVEN extension of SC2/MC1. Unlike the near-stationary global version, this is a narrow-source kernel with p^o receiving cap. Averaging the actual mincut inequalities cancels the random selection losses from many small guard-coordinate lists and actual individual-label blacklists. This preserves the two-endpoint cap needed for viable record pruning. It does NOT turn missing private-positive contacts into paid exclusions.

## 1. Hypotheses and parameters

Original entropy owner with exact old matched stable law, alpha_u<=1, f_y>=K mu_y^s, K=e^-xi p^-xi, atom M=p^(-(1-o(1))/s). Real source types (y,z) have probability rho, physical y marginal <=H mu (H<=p^C fixed). Target L consists of actual labels with fixed inverse-power excluded mass Delta=1-mu(L). It carries genuine coordinate maps, every coordinate-value fiber of old mass <=1/p. For every source type its forbidden TRUE positive destinations have a representation:
- a list of coordinate symbols, union with its own code padded to h distinct symbols (private dummy colors are available; h is fixed for the polynomial guarantee, or explicitly bound growing h);
- at most k_f actual destination labels, e.g. prior realized returning apex labels at that SAME source, padded with private dummy events to exactly k_f (include y itself to remove equality if necessary);
- residual forbidden true neighbors of old mass <=epsilon u_y, epsilon<=1/8.

GOOD allowed pairs are literal positive edges outside these exclusions. We may choose all listed parameters before the flow for each actual retained state and each actual previous set of sampled functions. In particular NO small-set requirement on a source's private-wing MISS exclusion is assumed: it would be another substantive hypothesis.

Choose trim threshold eta=p^-A, k colors with r y k²=o(k^(1-h)), independently mark actual target labels with probability theta, with k_f M=o(theta). Define
    b_*=(1-s)K (eta theta^k_f / (C H k^h))^s.
Require
    Delta + 2r/k + 4theta <= b_*/8                                   (NH1)
with sufficiently large constants in the harmless thresholds. In fixed h and fixed k_f this is possible for polynomially dominated H and eta by taking polynomial k small-exponent enough and theta fixed-power small (K and s→0). More generally when k_f<=1/(8s), choose theta=p^-eta0 with eta0=o(1) larger than xi+s times fixed exponents, k sufficiently large compared with b_*^-1 and allowed by its color constraint, and Delta fixed-power. In that case b_*=p^-o. State the actual inequality NH1 rather than importing compatibility for unspecified growing h.

## 2. Result

There exists one actual supported GOOD-positive sublaw pi(y,z,x), with
    total mass >=1-eta,
    source marginal <=rho,
    receiver marginal <=C0 mu|L / b_*,
    pi(y,z,x) <= C1 rho(y,z) mu_x / max(u_y,u_x),                     (NH2)
where C0,C1 absolute constants (fixed h color-count constants absorbed if necessary). In particular the individual edge cap DOES NOT multiply by k^h theta^-k_f. This matters when k_f grows.

Proof via every finite Hall cut. Fix source type cut S of mass m>=eta and receiving cut T⊂L. Randomly color each actual coordinate symbol and each private dummy color uniformly into k bins. Independently Bernoulli mark every target label at rate theta (and private blacklist padding dummies at that same rate). Retain a type if all its h symbols have same color t and all its k_f blacklist bits are marked. Its chance of retaining in SOME bin is
    t0=k^(1-h) theta^k_f,
identical for every type, including dummies. The true coordinate-bucket widths are <=2/k except probability O(r y k²); the probability of bad colors relative to a fixed source's monochromatic event is o(1) by the displayed condition. The independent physical-target marking law even conditional on that source's blacklist marks has expected old covered mass <=theta+k_f M, so the actual marked domain has mass <=4theta with conditional probability >=1/2 for all sufficiently late parameters. Thus expected source mass retained in good histories and all bins >=c m t0, with absolute c>0. Drop bins of retained source mass sigma_t <c' m theta^k_f/k^h for sufficiently small absolute c'. Total dropped mass per history <=c'm t0, so expected retained mass in remaining good bins still >=c'' m t0. These are selection events on the actual source TYPES, not presumed new independent labels.

For each remaining actual source bin, with sigma_t mass, the normalized physical-y prior is <=H mu/sigma_t. Sample its genuine equalized stable packet, carrying source types conditionally on included y, with expected old rank b_t>=(1-s)K(sigma_t/H)^s>=b_*. Independently sample one globally matched stable packet, restrict to true receiving labels in L outside T, outside all actual color-t coordinate buckets, and outside all marked blacklist vertices. On this retained receiver stock EVERY listed or blacklist forbidden contact from the typed source bin has been excluded by a real sign/label test. Residual forbidden actual edge bill is <=epsilon b_t using min old u endpoint and actual row budget; allowed actual edge bill has expectation <=(b_t/sigma_t) times the GOOD weighted cut bill from these source types to actual receivers outside T. Duplicate equality labels have been excluded as stated (or charged separately by the old tiny-atom bound). All corrections remove actual labels, not edges of a fake graph.

Old stable cap and matched target weight therefore imply for each such bin
    (1-epsilon)b_t <= mu(T)+Delta+2r/k+4theta
                +(b_t/sigma_t)·bill_t.
If mu(T)>=b_*/4, the stipulated receiver capacity C0 mu(T)/b_* already covers the entire cut for C0>=4. Otherwise NH1 implies bill_t>=c''' sigma_t. AVERAGE over the actual coloring and marking histories, summing all retained bins. Each typed source is retained in at most one bin, with exactly probability t0 before additional dropping. Hence E sum_t bill_t<=t0 times TOTAL actual GOOD cut bill for S and receivers outside T. The lower bound is c m t0. Cancel t0: actual GOOD cut bill >=c m with no selection-factor penalty. Thus for source cuts mass>=eta one of the specified receiver/edge capacities covers the cut, and cuts below eta cost at most eta. Max-flow min-cut proves NH2. The same proof allows nonuniform original source posteriors provided their physical marginal domination H is explicitly verified. No common-source posterior conditional on all guards is manufactured by per-state success normalization.

## 3. Application and limitation

This gives a literal fresh guard-negative apex from a fixed actual common donor posterior with bounded label exclusions, or a genuine return from a private donor law under the stated domination. Projection capacity can use the CONSTANT two-endpoint cap; conditional freshness need not introduce a superpolynomial edge cap merely because a whole list was deleted. Combined with the atom-usable private-return law, this controls actually signed partial records quite strongly. It still cannot represent a missing private POSITIVE contact by one of the above small blocklists: an apex may miss a private wing almost everywhere in the original old prior. Applying NH2 after adding that test requires verifying the actual residual mask or a genuine nearfull positive capacity. No three-way matching flow follows merely because three such separate return laws share an unflagged receiver cap.
