# Round 61 — Coherent incidence affinity for all projections of physical histories

**PARTIAL / OPEN.** An exact (up to a fixed square loss) certificate of simultaneously paid all-projection record mass, including a common physical terminal for multiple arms, with shared original witness incidences. This extends Astra R39.1 and 39.5a from one entry tariff per system to arbitrary full-record projection ceilings. In particular there is no atom-grade comparability requirement in the equivalence at a fixed shift of exponent. There is STILL no polynomial lower bound from arbitrary fixed H and the full original optimizer.

Inputs synchronized: Dot-1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot-2 d708907f8f46511625340388bdfeae7f402b6bab; Dot-3 ff856afb643ba3ccf4ad1a77b8b1c3aac271c721; Astra da45f0ad7aae3d70c383ad2407d21e337c7ec2df. Read Astra R39 proof, audit and handoff, especially (39.3)–(39.5a) and audit B. The audit B fixed-P5 example shows that a genuine independently sampled homogeneous master, even flexibly rebuilt, can have negligible affinity on a warm native cut. We therefore use its incidence relaxation, NOT a further attempted lower bound on R60 A_0. The R60 saturation example's reversed X/Y layers are corrected in this commit as noted by Astra.

## 1. Literal record and weak constraints

There are k finite systems i, each with a finite set L_i of permitted FULL records r. A record is a tuple of actual vertices in prescribed actual banks (and may include actual fixed pins/metadata). All distinctness and all prescribed signs within the tuple are already verified. Any forbidden combination is simply absent from L_i. The terminal t_i(r) is an actual common label or a physical tuple of shared labels; all systems have the same finite terminal prior nu of total <=1. For a common tuple terminal, the literal labels, not just colors, must agree. Signs between different arms not in their records are NOT asserted.

Let Q be a family Q_i(r)>=0 satisfying one finite system of linear inequalities A Q<=b of nonnegative coefficients and finite nonnegative bounds. Include all intended weak ceilings, in particular on each needed unary role j in system i, (Q_i)_j(x)<=sigma_ij(x), and (Q_i)_T<=nu. Priors may be subprobabilities, omit zero-prior records. Weak ceilings can be pooled across systems; all downward thinning preserves them. All record masses are at most one. For each i choose a finite family S_i of nonempty role subsets S, including the full role set if a full atom cap is needed. Let c_iS(z)>0 be the required actual projection ceiling at z=r_S. Zero-cap projections can be removed with their records. These ceilings can contain all original denominators, powers and any true fixed labels, not a surrogate nominal type. An empty S_i is permitted.

Define F to be the maximum common-terminal mass achieved by actual families P_i that obey the weak ceilings and every paid projection bound (P_i)_S<=c_iS, with identical terminal marginals. Equivalent maximum: sum_t min_i (P_i)_T(t), since thinning conditional on each actual t attains the pointwise minimum without increasing other budgets. This is a finite packing optimum, not assumed positive.

## 2. Shared real packet incidences

For each (i,S) designate one actual role j(i,S) in S. Assign it a group g(i,S). Group g has an actual bank X_g containing every label used at those designated roles and one original consumed homogeneous price w_g (stable or clique). Let C_g be the convex hull of all arrays (w_g(x) 1_{x in K}) on X_g for actual w_g-homogeneous packets K (include empty). Thus any a_g in C_g is nonnegative, sum_x a_g(x)<=1. Several projections, even in different systems, may share ONE a_g. No master is selected independently per record. These are incidence vectors, not joint tuple probability laws.

An auxiliary family R must be on the SAME full legal record sets, obey A R<=b, and for some shared a_g in C_g obey

    (R_i)_S(z) <= c_iS(z) * a_g(z_j)/sigma_ij(z_j).      (61.1)

Again no inference from the existence of separately consistent proper projections: R itself is a family of entire actual legal records. The allowed R form a compact convex polytope after adjoining the packet probability variables.

Set
    Z = max_{Q,R,a} sum_{t} min_i sum_{r in L_i:t_i(r)=t} sqrt(Q_i(r) R_i(r)),
    n_* = sum_i |S_i|.

**Theorem 61.1.** With only the stated constraints,
    F >= Z^2/(1+n_*).                                     (61.2)
If for some shared incidence family a_g, all of its designated unary priors satisfy a_g(x)>=chi sigma_ij(x) with 0<chi<=1, then also
    Z >= sqrt(chi) F.                                      (61.3)
Thus a polynomial paid all-projection mass and a polynomial coherent incidence affinity are equivalent under a fixed-power domination. Both estimates hold for arbitrary finite system counts; for fixed H they cost only target-dependent constants if k and the role counts are fixed.

Proof. Take actual Q,R and their incidences. Form a FULL sublaw of Q by recordwise clipping
    P_i(r)= Q_i(r) min(1, min_{S in S_i} c_iS(r_S)/(Q_i)_S(r_S)),
at positive Q, zero elsewhere (empty min infinity). This preserves A Q<=b, all metadata and literal signs. For each S and z, summing over its fiber gives (P_i)_S(z)<=c_iS(z). Write p_i(t)=(P_i)_T(t). By Cauchy at each terminal,
    (sum_{r:t} sqrt(Q_i(r)R_i(r)))^2 <= p_i(t) L_i(t),
where L_i(t)=sum_{r:t,Q_i(r)>0} R_i(r) Q_i(r)/P_i(r).
The denominator P_i is positive on the summed records. The ratio is a maximum, bounded by 1+sum_S (Q_i)_S/c_iS. Therefore
    L_i(t) <= (R_i)_T(t) + sum_S sum_{r:t} R_i(r) (Q_i)_S(r_S)/c_iS(r_S).
For each i,S, sum the second bill over all terminals and use (61.1):
    sum_z (R_i)_S(z)(Q_i)_S(z)/c_iS(z)
        <= sum_x a_g(x) (Q_i)_j(x)/sigma_ij(x)
        <= sum_x a_g(x) <= 1.
The bills use the actual full law and its projections; there is no product of marginal success probabilities. Since each (R_i)_T<=nu, sum_t max_i L_i(t)<=1+n_*. At each t the squared minimum affinity is at most min_i p_i(t) max_i L_i(t). Sum its square root, use Cauchy again and thin to the common p(t)=min_i p_i(t). This is (61.2). One can reconstruct all the common-terminal records by conditional sampling at the same actual t, provided any additional foreign signs are subsequently paid; no such signs are present in the theorem.
For (61.3), take an attaining paid family P with common terminal. Q=P, R=chi P satisfy all constraints by downward closure and the simultaneous incidence domination. The affinity at each t is sqrt(chi) times the common load, proving the bound. QED.

The bound applies even when Q and R are correlated in all their roles, and the same original physical packet incidence is used across arbitrarily overlapping projections. It does NOT replace a legal full record by independent extensions on its proper faces. If the record is already the combined H tuple, all signs are present by the definition of L_i, not by the clipping proof.

## 3. Exact nonnegative dual, with shared witness price

Write A^T alpha on the record coordinate i,r as f_ir. For every (i,S,z) take a nonnegative price l_iS(z), and take nonnegative alpha,beta for the weak inequality list. For each actual terminal t let lambda_i(t)>=0 sum to one over i. Define
    W_g(x) = sum_{(i,S):g(i,S)=g} sum_{z:z_j=x}
                l_iS(z) c_iS(z) / sigma_ij(x).
All sums are on actual realized projection values. Then
    2 Z = inf [ b·alpha + b·beta
                  + sum_g max_{K actual w_g-packet} sum_{x in K} w_g(x) W_g(x) ],    (61.4)
subject to f_ir>0 (or limiting positive perturbations) and the inequalities
    (A^T beta)_ir + sum_{S in S_i} l_iS(r_S)
         >= lambda_i(t_i(r))^2 / f_ir                          (61.5)
on every actual legal full record i,r. All denominator, incidence and unary prices in (61.4) are original given data. The opposite price may be used for a separate score comparison but not moved into the tariff. Sharing a group means the single packet max uses the SUM of the actual projection fields, not independent maxima on incompatible chosen witnesses.

Proof. Express min_i at each terminal by its simplex lambda. For every record use 2 lambda sqrt(Q R)=inf_{d>0}(d Q+lambda^2 R/d). The expression is linear in compact convex primal variables and jointly convex in (d,lambda), by the quadratic perspective. Convex minimax gives
    2Z = inf_{lambda,d>0} [ max_{A Q<=b} sum d Q + max_{R,a} sum lambda^2 R/d ].
For rigor, truncation d in [1/M,M] adds at most (Q+R)/M per record to the infimum (also when either entry or lambda is zero), uniformly on the compact primal as M tends to infinity. The first linear support function is the minimum b·alpha with A^T alpha>=d. It is finite and attained. Increase d to f=A^T alpha (decreases the second support function); conversely any positive f of that form is an admissible d and b·alpha bounds the first maximization. This gives equality after infimizing. For the second support function dualize A R<=b by beta and (61.1) by l. Removing the R variables with nonnegative unbounded domain yields exactly (61.5); maximizing over each shared a_g in its finite convex hull gives the packet maximum in (61.4). This is ordinary finite LP duality, including the shared packet probability constraints. The original unary or mass rows allow arbitrarily small positive perturbations of alpha to handle zeros. Since beta,l are nonnegative, all infima are nonnegative. QED.

This is an exact certificate on a fixed set of legal records. It makes no claim that the dual efficiently enumerates those records. In a hard owner, the one shared packet maximum for field W_g dominates sum_x m_x W_g(x) on X_g by the genuine original saturated packet. It also dominates
    sup_rho exp(-B(rho)+g_o(rho)+E_rho log W_g),
on the actual positive field support, by comparing old w_g W_g divided by its actual maximum with the old objective (Astra35.2, R39.1). Here B uses the actual support/radius, and g_o is its opposite optimum. These are valid lower tests on each packet term; they are not bounds on the infimum as a whole. In particular the other constraints (61.5) involve FULL physical records, not just projections.

## 4. Grade-free all-projection existence equivalence

Use the original owner mu=(m_x), 0<m_x<=1, and its actual saturated stable and clique laws. Each group uses one of those signs and a physical restriction. Restrict its old saturated packet law to X_g to obtain a_g(x)=m_x exactly. The same vector can serve all designated projections in that group. Suppose for all designated roles sigma_ij(x)<=p^A m_x^(1-ds), where A,d>=0 are fixed maxima (or take individual maxima, increasing them is harmless). All input priors and weak constraints are fixed. In each paid projection use
    c_iS,b(z)=C_iS prod_{j in S} m_{z_j}^(1-bs),
where positive coefficients C_iS are fixed (possibly fixed powers of p). Denote by F_b and Z_b the corresponding paid and incidence-affinity optima. Every projection, INCLUDING each full one, may have a separate coefficient C_iS; none has been transferred to another carrier.

**Corollary 61.2.**
    F_b >= Z_b^2/(1+n_*),
    Z_(b+d) >= p^(-A/2) F_b.                                  (61.6)
For the second bound take a common paid family P at b. Put Q=P, R=p^-A P and use the one actual old incidence m per group. Indeed for any S and its chosen j,
    (m_{z_j}/sigma_ij(z_j)) (c_iS,b+d(z)/c_iS,b(z))
        >= p^-A m_{z_j}^(ds) prod_{j' in S}m_{z_j'}^(-ds)
        >= p^-A.
Thus all reference projections meet (61.1) simultaneously, even where grades differ arbitrarily. No additional exponent charge per projection or conditioning on atom bands occurs. R remains below every weak resource. The affinity has common terminal load p^-A/2 times that of P, as required. QED.

For fixed target and fixed finite record architecture, polynomial paid mass with all atom-power caps at some fixed exponent is therefore equivalent to polynomial common incidence affinity at some fixed exponent. This is an existence equivalence, NOT a reverse theorem at an unchanged native denominator: for prescribed b the forward bound uses exactly b. It also says nothing about every externally pinned prefix. At each recursive use the actual required full record sets and old unary caps must have been supplied; the comparison can be applied once to the whole fixed system, avoiding multiplication of separate face probabilities. This eliminates the need for a common grade **in the certificate equivalence**, not in extraction of a positive certificate. The R53 proper-face problem cannot be bypassed by dropping the full projection cap or the real full law R.

## 5. The precise remaining gate

Astra R39 audit B already invalidates treating independent masters as a necessary condition even at q=0 in R60, on literal pin cells in fixed-P5-free graphs with fixed-prior optimum prices. Those examples fail the positive full-score hypothesis. The incidence family in (61.1) is the correct relaxed witness resource for a necessary-and-sufficient existence test, and it can be kept coherent across all projections by sharing the original saturated incidence. There is no newly proved universal positive value.

For the specified reached cofibers of a fixed-H hard optimizer, force a polynomial lower bound on the actual all-projection incidence certificate (61.4) at SOME fixed atom-power exponent, or exhibit a strict original score improvement. In the first two-bank gate use the actual allowed arcs and the full pair projection. Low dual values cannot currently be excluded by fixed H plus the full original comparison. No further implication is claimed. Narrow-role width remains OPEN.
