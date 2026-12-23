# Round 84 — Grade-free directed contraction tax and a global cold-width exclusion for low-discrepancy rows

**PARTIAL / Narrow-role width OPEN.** R83 showed why purely combinatorial private-array forcing cannot suffice. This round returns to EXACT original-score comparisons and gives a stronger quantitative contraction test on actual multi-role rows. No comparable atom-mass assumption is needed in the expected directed error bill, and row concentration now depends on the total non-dominant mass instead of total contracted mass. Combined with R82/R83's global cover, this actually pays all projections of a proper-capped master on rows satisfying an explicit low-discrepancy/entropy condition, without assuming any native cut gate. That condition has NOT been derived from arbitrary fixed H.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 d8f1669aae6b3e157fe300485e204d7a697748d3; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R64 (64.1)-(64.3) original-support contraction; R82 global weighted alteration; R83 ensemble. Distinguish the following exact optimizer theorem from the sufficient extra condition in section 5.

## 1. Ratio-free expected directed star invoice

Use the EXACT full owner and variables of R64: actual m, sparse positive y=1/p, s,xi>0, t=s+xi, active prior pi, positive eta with every proper actual support optimized score nonpositive. Both old rank prices remain original. For a fixed actual partition into nonempty cells C (singletons allowed), c_C=mu(C)<=y. Independently select the real representative R_C with conditional law m_r/c_C. Use the same nominal uniform-between-cells factorization and ACTUAL representative quotient of R64. Nominal graph is algebraic only; proper comparison is the actual induced representative graph.

For every x,r in one cell C define the genuine directed distinguishing masses OUTSIDE C:
    delta_e(x,r) = mu{z notin C: G(x,z)=e, G(r,z)=1-e},
    e=0,1.
Write F(a,b)=(a+b) h_bin(a/(a+b)) with F(a,0)=0. Define
    J(C) = sum_{r in C} (m_r/c_C) sum_{x in C, x!=r}
                 [F(m_x,delta_0(x,r))+F(m_x,delta_1(x,r))].

**Theorem 84.1.** There is an actual error-star independent-set law for each sign, on the old physical labels, whose total expected unnormalized entropy cost satisfies
    E mathcal E_all <= sum_C J(C).                        (84.1)
No atom ratios, number of labels per cell, or independence of actual errors is assumed. Earlier R64 (64.4) paid a deterministic (1+L) ratio factor for equally scaled pairs. Here the random representative expectation and actual directed assignment eliminate it, even for arbitrarily many labels per cell.

Proof. Fix once a total order of the cells. For C<D and x in C,z in D, inspect the actual two-switch path of bits
    G(x,z) -> G(R_C,z) -> G(R_C,R_D).
When the actual and nominal bits disagree exactly one switch flips (all bits binary). If the first flips, assign that actual error to a star centered at x with direct leaf z. If the second flips, assign it to the star centered at z with leaf x. The center is necessarily nonrepresentative. The true wrong sign e fixes the sign of that switch. Every actual error between cells is assigned once; within-cell bits are unchanged. In the first case z is an actual distinguisher of x,R_C in its respective direction. In the second case R_C is an actual distinguisher of z,R_D in that direction, even though the charged leaf is x.

Fix x in C and condition on R_C=r. For each sign e, the direct leaves assigned to x inhabit ONLY later cells and have total mass <= delta_e(x,r) on later cells. The indirect leaves leading to x inhabit ONLY earlier cells D. Their mass in D is <=c_D 1_{R_D is an e-distinguisher of x,r}. By the actual independent choice of R_D its expectation equals the e-distinguishing mass in D. Domains of these two charges are disjoint, so the conditional expected sum of all assigned leaf masses at x of that sign is <=delta_e(x,r), not twice delta and without a comparison between m_leaf and m_representative.

For a real star of center x and leaf total A_e, use the actual independent-set law selecting center with probability m_x/(m_x+A_e), and all leaves otherwise, including all off-star labels. When A_e=0 retain all. Its unnormalized log inclusion cost is F(m_x,A_e). Independently intersect these allowed choices across the stars of the given error sign; the intersection is an independent set in the corresponding whole actual error graph and the log inclusion costs add. No independence of the errors is asserted. Conditional Jensen in A_e, using concavity and monotonicity of F(m_x,A_e), bounds cost by F(m_x,delta_e(x,r)). Sum over both signs and actual representatives with their original probabilities. QED.

Multiplying old stable/clique weights by these actual inclusion probabilities is valid for nominal factorization as in R64: every nominal homogeneous packet intersected with the appropriate error-independent set is a true original packet. No new weights transferred to actual proper-support comparisons without this check.

## 2. Radius concentration sensitive to imbalance, and the old comparison

Put q=sum_{C nontrivial} c_C, a=max_{C nontrivial} c_C,
    T=sum_C c_C H(mu_C),  V=sum_C (c_C-max_{x in C}m_x).
Both zero for singletons. Note V<=T, since H(rho)>=-log max rho>=1-max rho. For a chosen pushed row R_C, conditional on its representative the exterior row is a sum of independent other representative terms X_D=c_D 1_{R_C R_D+}, plus deterministic terms. Its mean <=y. For nontrivial D, if alpha_D is the fraction of mass of its heaviest label, the Bernoulli variance of X_D is <=c_D^2 (1-alpha_D): whichever bit the heaviest label has, probability of the opposite bit <=1-alpha_D. Also variance <=c_D E X_D. Thus the sum of variances is <=a min(V,y,q). Centered random terms have absolute bound a. For d>0, put v_*=min(V,y,q), then
    Pr(pushed row > y+d | R_C) <= beta
    beta=exp[-d^2/(4a(v_*+d))].                            (84.2)
If d>=q there need not be any deletions (beta=0). To verify the exponential estimate directly, for centered Y with |Y|<=a, use exp(z)-1-z<=z^2 for |z|<=1, implying E exp(bY)<=exp(b^2 Var Y) for b a<=1. Take b=d/[2a(v_*+d)] and apply Markov to the independent sum. This improves the low-imbalance regime of R64's q-based tail. No union bound over labels and no moving a row to a different physical owner.

Delete the whole actual bad cells exactly as in R64. The expected deleted old atom mass and deleted ACTIVE mass pi are both <=beta, since each fixed cell is bad with probability <=beta. For nontrivial cell C let D_C be the optimum sum of negative logarithms of two rank prices with actual normalized mu_C, and d_C=D_C-s H(mu_C), nonnegative by that actual proper comparison. For a singleton d_C=0. As in (64.1)-(64.3), the ACTUAL retained quotient's pushed radius is <=(y+d)/(retained mass). Restricting the untrimmed actual error-independent law to retained labels only decreases its unnormalized cost. The already verified R64 score comparison therefore gives the exact strengthening
    sum_C J(C) + t beta + xi log(1+d/y)
        >= (1-beta)(eta+G),
    G=sum_C c_C d_C.                                      (84.3)
All gain, active deletion and entropy charge on original cells. Equation (84.3) is a necessary inequality for ANY such actual partition of this full optimizer, not a local reoptimization claim.

## 3. Fixed cell arity: universal old entropy gain independent of atom ratios

For an actual cell of size k>=2, any feasible stable/clique prices u',v' on it have product w_x<=1 and w_x+w_z<=1 for every distinct pair, because either the actual stable budget or actual clique budget contains that pair. Let r have maximum w_r. If w_r<=1/2, negative log product average >=log2. Otherwise all other w_x<=1-w_r and loss >= -rho_r log w_r -(1-rho_r)log(1-w_r). Minimizing over w_r>=1/2 gives log2 if rho_r<=1/2, h_bin(rho_r) otherwise. Hence D_C>=log2 when max rho<=1/2 and D_C>=h_bin(max rho) otherwise.

In the latter case write b=1-max rho<=1/2. H(rho)<=h_bin(b)+b log(k-1), and h_bin(b)>=2b log2 by concavity. Since k^2>=4(k-1), this gives in both cases
    [log2/log k] H(rho) <= D_C <= 2H(rho).                (84.4)
The upper bound uses feasible price vectors u'=v'=rho. For all cells of size <=h with h>=2 fixed, s<=b_h/2 for b_h=log2/log h, set kappa=b_h/2. Then
    kappa T<=G<=2T.
This proves a lower entropy gain for arbitrary signed finite motif cells, including prime motifs and arbitrarily imbalanced actual weights. It is not the assertion that rank grows on an arbitrary omitted age.

If all pairs of distinct labels in each cell have
    delta_0(x,r)+delta_1(x,r) <= epsilon min(m_x,m_r),
then concavity over two signs gives J(C)<=2 f(epsilon/2) c_C(1-sum rho_x^2),
where f(z)=F(1,z). Since H(rho)>=1-sum rho_x^2, choose fixed epsilon_h>0 so 2 f(epsilon_h/2)<=kappa/4, and obtain J(C)<=kappa c_C H(rho_C)/4. More generally the latter inequality itself may be verified directly using the directional invoice, no near-twin pairwise condition necessary.

Choose d=kappa T y/(4xi) for T>0, so xi log(1+d/y)<=kappa T/4. Since v_*<=T, y<=1, xi<=1 and kappa<=1/2, (84.2) implies beta<=exp[-kappa^2 T/(128 a p^2)]. If
    T/a >= (128 p^2/kappa^2) log[4(t+2T)/(kappa T)],       (84.5)
then beta(t+G)<=kappa T/4. Equation (84.3), G>=kappa T and eta>0 require sum_C J(C)>=kappa T/2, a strict contradiction if all cells have J(C)<=kappa c_C H/4. This is ratio-free, even when total covered original mass is superpolynomially small. Variance proportional to V instead of q is essential for imbalance; (84.5) is an entropy-to-maximum-cell-mass bound, not a vague count of recorded labels.

## 4. Optional large leaf groups with unbounded cardinality

The gain part also controls true star groups that have one actual center x of old mass a_0, positive leaves P of total b_+, negative leaves N of total b_-, with arbitrary within- and between-leaf edges. Put b=b_++b_-, c=a_0+b. Assume these leaf subsets are proper actual supports (true if nonempty, and contained in a nontrivial cell). From feasibility of rank prices restricted to the cell, v_x+omega_v(P)<=1 and u_x+alpha_u(N)<=1. Scaling the actual group-restricted price by its own homogeneous rank gives feasible normalized prices on the group; combined with the center price, the entropy product of the two scalar budgets is bounded by the binary entropy invoice F(a_0,b_e). Consequently
    c D_C >= b_+ D_P + b_- D_N
                     + F(a_0,b_+) + F(a_0,b_-).
Missing groups contribute zero, and opposite price scaling costs on each group are nonnegative. Subtract the true conditional entropy chain rule; actual proper comparisons give D_P-sH_P>=0 and D_N-sH_N>=0. Concavity of F in second argument and F(a_0,0)=0 give
    c d_C >= (1-s) F(a_0,b) - s b log2.                  (84.6)
If b<=L a_0 for fixed L, then F(a_0,b)>= b log(1+1/L); for sufficiently small s this is >=(1/2)F(a_0,b) on the RHS of (84.6). No small entropy of the internal leaf stock or cardinal bound assumed. The variance term of (84.2) still uses c-max m<=b for this cell. This may be used for the genuine groups of the R68 construction, but does NOT pay their actual external distinguishing entropy automatically.

## 5. Conditional GLOBAL width theorem for low-discrepancy rows (not a per-cofiber gate)

Return to the actual proper-capped full law P on h disjoint role banks from R82, |P|=a0>=p^-A0, proper caps B prod m^{1-ds}, B<=p^A. Work on one exact full optimizer in its hard regime, M0=max atom=p^-omega(1), s,xi->0. For the statement below assume also s^-1<=p^C for a FIXED C (includes the specified hard regime s log p >> log(1/s); we do not assert this for every other regime). Fix E>=0.

Suppose on this law, or on an actual sublaw of the stated mass, each real record r has these TWO measured properties when treated as a physical cell C_r:
    H(mu_{C_r}) >= (max_{x in C_r}m_x)^(E s),
    J(C_r) <= (kappa/4) c_{C_r} H(mu_{C_r}).                (84.7)
J uses actual outside labels in original G and the exact directed star invoice of section 1. The entropy condition permits large atom imbalances, but not arbitrary exponentially small entropy fractions. These are additional explicit conditions, NOT proved by fixed-H optimization. Near-twin rows as in section 3 suffice for the second criterion; neither is assumed in the main open gate.

**Theorem 84.2.** Under (84.7), the full record LP on these SAME original banks with all projection caps at most
    B^h prod m^{1-(d+q0)s}, q0=E+1,
has inverse-polynomial mass or there is a strict original-optimizer violation. More explicitly take Z=p^k, k>A0+2C+5 fixed. Eventually its optimum is at least
    a0/[2(2^h-1)(1+h^h Z^(h-1))],                        (84.8)
unless one of the assumed original comparisons fails. Thus this sufficient case pays all roles at once and needs no native flow gate uniform in D or grade.

Proof. Repeat R82 full isolation and R83 ensemble, but mark each row by ell_r=(max_{x in C_r}m_x)^(q0 s), which is at most 1 and whose inverse is bounded by the product of inverse atom powers on EVERY nonempty projection. The proof of (82.3) now uses B only, no K. All actual mixed-projection conflicts cost at most Z^h times the stated LP ceilings per partition, so the exact ensemble Q(r)=ell_r Pr(r retained)/Z <=P(r) has total mass
    |Q|>=a0 - N M_full(1+h^h Z^(h-1)).
There is no clipping eventually because P(r)/ell_r<= B M0^{1-(d+q0)s}. Every sampled surviving array is fully isolated with disjoint cell rows, in the same actual graph. If M_full violates (84.8), |Q|>a0/2.

Grade rows by their coarsest atom into a_j/2 < max m <= a_j, where a_j=M0 2^-j. These are actual grades of rows, not substituted age labels. For ANY realized array and any nonempty grade subset of n_j rows, use ONLY those row cells in the partition of the full owner and leave every other vertex a singleton. J(C_r) is unchanged because it was defined outside the row in the original graph, not in the array. All cells have mass <=h a_j<=y eventually. Since Es<=1 eventually, (84.7) implies each row c H>=a_j^{1+Es}/4, and hence T>=n_j a_j^{1+Es}/4, a<=h a_j. Also T<=log h. The second condition gives total J<=kappa T/4. If (84.5) were satisfied this would give a strict original contradiction. Therefore, assuming the exact optimizer exists,
    n_j <= C_h p^2 a_j^(-E s)(1+log(1/a_j))              (84.9)
with fixed C_h (combine T/a>=n_j a_j^{Es}/(4h) with log[4(t+2T)/(kappa T)] <= fixed constant +2 log(1/a_j) using the lower bound on T for just one row; t<=2). This bound holds simultaneously for each actual grade of every array; no probability normalization on the grade and no requirement of ordinary grade mass.

Now Q mass in grade j is exactly Z^-1 E[sum_{r retained in grade j} ell_r]. By (84.9) it is at most
    (C_h p^2/Z) a_j^((q0-E)s)(1+log(1/a_j)).
The sum over all grades is <=C'/s^2 for q0-E=1; this follows by shifting the initial M0 to the adjacent dyadic power and summing the geometric series and its index-weighted series. (The bound is uniform even at arbitrarily small M0.) Thus |Q|<=C_h' p^2/(Zs^2)<=C_h' p^{2+2C-k}<a0/2 eventually. Contradiction. This proves (84.8) with fixed exponents. No summation across incompatible measures, no fictitious merged vertices in proper-support comparison, and no multiplying a separate small grade receipt. QED.

The entropy threshold and bound on 1/s are spelled out precisely because the dyadic sum and the original deletion probability must actually pay the real grade count and entropy imbalance. If s^-1 is superpolynomial in p this summation argument as stated is insufficient; if row entropies are below a fixed atom power the count estimate does not by itself control marks. No silent extension to those cases.

## 6. Status and first missing implication

The R83 broad private-array ensemble is now linked directly to an actual full-score contraction obstruction on rows, with sharper ratio-free directed errors and variance, and a precise global sufficient case. Existing fixed-H information has NOT forced (84.7), or any alternative strict contraction payment, on a polynomial mass of the actual master. Particularly the actual exterior distinguishing entropy may be much larger than its local cell entropy, even for pure star-pattern row arrays; R83's H* obstruction prevents replacing that issue by a uniform finite palette. The exact unresolved task remains to use fixed H and the full exact owner to force such paid low-discrepancy / other strict score certificate or real replay on the specified bank record law. No general two-bank or arbitrary-H narrow-role-width result. No Lean or independent worker; finite audit is separate from the proof.
