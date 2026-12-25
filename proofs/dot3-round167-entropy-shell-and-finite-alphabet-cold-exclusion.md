# Round 167 — Entropy-shell witness and finite-alphabet cold-family exclusion

**PROVEN full-logcard exclusion of a strictly broader obstruction family, WITHOUT atom comparability. Narrow-role width OPEN.** R154 excluded the fixed-base prime tensor countermodel R153 using the extra R65 uniformly comparable atom theorem. Here the logcard comparison alone suffices: select a genuine induced probability shell of a lexicographic power, rather than a whole uniform tensor or exact multinomial type. The shell penalty has coefficient epsilon/2, independent of base alphabet size, and is beaten by the original chi=2 epsilon correction. Consequently even an arbitrary heterogeneous tensor sequence from a FIXED FINITE set of base graphs, with nonuniform ages, cannot model a full selectable hard owner under the measured approximation conditions below. No general theorem that cold cuts have this form is claimed.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 5db5ddad90fb40ecd0f580b6a8e5a6aba03993dc; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read actual R154 and use R153's fixed-price power and actual module representative estimates as imported/proved there. No new agents, Codex or Lean.

## 1. Original logcard owner

Use R64 logcard selection (as in R154), with fixed H prime (or any H for which the indicated powers are H-free), and fixed constants S=c+E, E=epsilon+zeta, c>0, epsilon>0, zeta>0, xi>0, chi=2epsilon. On a real H-free graph of order n, feasible homogeneous prices U,V, positive prior m and positive reference lambda, score
    F = S H(m)+sum m log(UV)+c sum m log lambda
        -xi log Y(G,lambda)-zeta log n+chi log(1+log n),
where a0<=Y<=1+a0 for every real reference. The full selectable owner has positive score and least possible positive-score order among actual H-free graphs. Unlike R154, we do NOT assume c1/n<=m_z<=C1/n here.

For every such price pair, write P_z=U_z V_z. The entropy identity with nonnegative KL and H(m)<=log n gives, independently of reference,
    F <= epsilon H(m)+sum m log P_z
           +chi log(1+log n)-xi log a0.                (167.1)
Indeed SH+c sum m log lambda = E H-c D(m||lambda), so subtracting zeta log n leaves at most epsilon H. This is different from replacing H by log n before combining the price term.

## 2. One fixed actual graph with nonnegative epsilon-partition gives a smaller witness

Theorem 167.1 (entropy shell). Let Q be any fixed real H-free graph with a genuine feasible homogeneous price pair u,v, both products positive on at least two labels. Remove zero-product labels if necessary (retain an actual induced graph with all products positive). Suppose all lexicographic powers of this actual reduced Q are H-free; for prime H this follows from the usual genuine module property, since any induced prime H using several vertices from one substituted module and another outside would have a nontrivial module, and a one-per-module copy projects to its actual H-free quotient. Put
    Z=sum_{z in Q}(u_z v_z)^(1/epsilon).
If Z>=1, then there exists an actual finite H-free graph with a feasible score strictly positive, at THESE fixed original parameters. Moreover it can be chosen as an actual induced subset of Q^[j], for a finite explicit j depending only on the fixed parameters and Q, and the conclusion includes equality Z=1 and completely nonuniform original price products.

Proof. Let pi_z=(u_z v_z)^(1/epsilon)/Z, a probability vector with pi_max<1. Use genuine lexicographic tensor price pairs on Q^[j], feasible by induction: each actual compatible packet projects to an actual compatible packet of Q, and the internal sum in a fiber is at most the corresponding outer price. On the genuine tensor labels z=(z_1,...,z_j) put pi^j(z)=product pi_zr. Their product price has exact formula
    log P^0(z)=epsilon[j log Z+log pi^j(z)].
Under pi^j, the independent real symbols have random variables log pi_zr of finite variance sigma^2. By Chebyshev the interval centered at j E_pi log pi with radius 2 sigma sqrt(j) has mass at least 3/4 (if sigma=0 all mass lies at one point). Divide this interval into bins of length at most one, using at most 2+4sigma sqrt(j) bins. A bin has pi^j mass p>=3/[4(2+4sigma sqrt(j))]. Let T be ALL actual labels in that bin. It is an actual induced subgraph of Q^[j], not a type-count approximation or a virtual subset. If k=|T|, every pi^j(z) in this bin differs by a factor at most e; therefore
    log k + (1/k)sum_{z in T} log pi^j(z) >= log p -1.
Also k>=p/pi_max^j. Use the actual restricted tensor prices and uniform identical prior/reference on T. These satisfy every feasibility/positivity requirement. The score is at least
    epsilon j log Z + epsilon(log p-1)
              +chi log(1+log k)-xi log(1+a0).
Writing A=3/[4(2+4sigma)] gives p>=A/sqrt(j) for j>=1. Let d=-log pi_max>0. Choose j large enough that j d + log A -(1/2)log j >=j d/2; then log k>=j d/2. Hence
    F_T >= epsilon j log Z+(chi-epsilon/2)log j
          +epsilon(log A-1)+chi log(d/2)-xi log(1+a0).  (167.2)
For Z>=1, chi=2epsilon>epsilon/2 makes the right side eventually strictly positive. For example any sufficiently large integer j meeting the preceding size bound and
    (chi-epsilon/2)log j >
       xi log(1+a0)+epsilon(1-log A)-chi log(d/2)
suffices. This is a fixed finite comparison independent of any proposed ancient owner size. QED.

The width cost is crucial: a single exact multinomial type can lose (|Q|-1)/2 times log j in cardinality. The scalar probability shell loses at most (1/2)log j in log MASS, regardless of alphabet size, and the price/entropy identity cancels its actual center and any sqrt(j) offset. No false assertion that all product ages are comparable is needed.

## 3. Heterogeneous tensor exclusion

Theorem 167.2. Fix a FINITE library of real H-free graphs Q_a, with positive actual feasible prices u_a,v_a, at least two labels each, arbitrary positive measures mu_a (not necessarily Gibbs or uniform), and genuine H-free lexicographic powers. Use fixed parameters of section 1. For each length l take any sequence a_1,...,a_l from this library. Write Omega_l for the tensor label set, mu^0 for the product of those mu_a, and P^0 for the product of base u_a v_a. Consider a sequence of actual H-free graphs G_l with genuine chosen distinct physical labels injected into Omega_l, n_l<=|Omega_l| and n_l tending to infinity. Suppose their actual prior r extends by zero to Omega_l and
    ||r-mu^0||_1=o(1).
Suppose a real good subset of representatives carries r mass 1-o(1) and their actual feasible price products P satisfy
    log P(z) <= log P^0(z)+o(l)+T log(r_z/mu^0_z)        (167.3)
there, for one finite constant T>=0; the o(l) upper error is uniform over this good stock. On other actual representatives assume only ordinary real feasible prices (P<=1). Then these graphs with those prices and priors cannot be full selectable positive-score least-order owners for arbitrarily large l, for ANY choices of actual references. No atom ratio assumption.

Proof. For every fixed library member define Z_a=sum (u_a v_a)^(1/epsilon). If any Z_a>=1, Theorem 167.1 already supplies a fixed finite actual positive-score H-free comparison graph. For all sufficiently large n_l this graph has strictly smaller order, forbidden by the original least positive-order rule. It need not occur as one of the chosen factors of the candidate sequence, because the comparison rule ranges over actual H-free graphs.

It remains the case all Z_a<1. Finiteness of the library gives a FIXED strict gap delta=-max_a log Z_a>0. Let N=max_a |Q_a| and let L=-log(min_{a,z}mu_a(z))<infinity; likewise absolute log price products on the finite library are bounded by a fixed constant C, so |log P^0(z)|<=C l. Bound the positive part of the last term of (167.3) under r. On labels with r_z<=2mu^0_z it is at most log 2; on those with r_z>2mu^0_z, their total r mass is at most 2||r-mu^0||_1=o(1), and log(r_z/mu^0_z)<=Ll. Thus its expectation is o(l). On the bad actual representatives, log P<=0 and log P^0>=-Cl; their total additional possible contribution is o(l). Consequently
    sum r log P <= sum_{Omega_l} r log P^0+o(l).
This is a deterministic actual-label bound; no transfer of optimum to the tensor graph is assumed.

Apply (167.1) to G_l. The finite Gibbs variational inequality, on the whole tensor label set (including zero r weights), yields
    epsilon H(r)+sum r log P^0
          <= epsilon log sum_{Omega_l}(P^0)^(1/epsilon)
           = epsilon sum_{j=1}^l log Z_{a_j}
          <= -epsilon delta l.
Indeed the difference is epsilon times nonnegative KL to the normalized product-price partition. Also log n_l<=l log N. Hence EVERY reference obeys
    F <= -epsilon delta l+o(l)+chi log(1+l log N)-xi log a0 <0
eventually. This contradicts positive score and finishes the two cases. QED.

## 4. Direct strengthened exclusion of the actual R153 fixture

R153 uses a fixed H-free base Q0, genuine feasible prices u0,v0, positive mu, and its own fixed-price power T. The actual representative graph and actual reoptimized prior satisfy the prerequisites of Theorem 167.2, not merely a formal tensor analogy:

* R154 (154.2) already proved L1 closeness of the core module representative mass to mu^(tensor l), with zero mass outside core, up to O(exp(-c l)). Assign the remaining real representative modules to their actual chosen labels outside the core and add their real masses (total O(exp(-c l))); this gives an actual injective labeling and probability extension r with the same L1 estimate. Distinct modules have distinct representatives. No requirement of comparable original atoms.
* R154 (154.3), from concentrating true old module ranks on its actual core label within the original R153 reoptimized graph, proved P_C<=P^0(z)[Z'_k r_C/m^0(z)]^T, Z'_k=1+O(exp(-c l)). Taking logs gives (167.3) uniformly on the core, which has actual representative mass 1-O(exp(-c l)). Bad labels need only P<=1.
* The fixed H of R153 is prime, genuinely excludes its base/powers, and n_l tends to infinity by the actual max-atom estimate proved there.

Therefore the R153 countermodel is excluded by the least-positive-order full logcard comparison ALONE, even before the separate R65 same-order theorem imposing uniform atom ratios. This handles nonuniform mu without binomial anti-concentration, uniform mu without special product formula, and heterogeneous finite alphabets whenever actual-label approximation (167.3) holds. The fixed-price prime R153 counterexample is not retracted: it never asserted full least-order logcard selection.

## 5. Audit and exact remaining gap

Analytic audit: entropy sign in (167.1) uses c>0 and zeta>0; the finite shell has real labels, actual feasible tensor prices, and a uniform actual reference; scalar shell mass lower bound follows from Chebyshev and finite pigeonhole, including sigma=0; ratio at most e proves the correct log cardinal/product cancellation; pi_max<1 guarantees k grows exponentially despite potentially very imbalanced prices; chi=2epsilon strictly beats the one-dimensional shell mass cost even at Z=1. In section 3 the o(1) exceptional r mass is multiplied only by O(l) constants fixed by the library; no KL control from L1 on arbitrary varying alphabets is used. Numerical arithmetic check of the window/bin mass inequalities using four fixed distributions (including very skewed .999/.001), at j=16,64,256, all 12 checks passed. This is finite arithmetic only; no hard optimizer existence test, Lean or independent worker.

**First remaining implication:** prove that failure of sufficient native physical width on the specified cofibers of an arbitrary full original owner forces a genuine finite-alphabet approximate tensor structure with actual price upper control as in (167.3), OR another actual smaller positive-score comparison. Neither (H)-freeness nor the R164–166 dual-price tester laws have been shown to force this structure. The theorem significantly narrows the admissible obstruction constructions but does not identify a general native-cut extraction. General EH and Narrow-role width remain OPEN.
