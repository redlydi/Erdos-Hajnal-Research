# Round 154 — Full logcard comparisons exclude the R153 prime tensor cold-cut family

**PROVEN exclusion of this obstruction family; Narrow-role width OPEN.** R153's countermodels satisfy exact fixed-price power optimality even on prime H-free graphs, but do not satisfy the selectable full R64–R65 logcard owner asymptotically. Here we prove that assertion for *every fixed base and fixed parameter choice*, including the equality case of the relevant exponent. It is not a proof that every cold specified cut must have such a tensor representation. The distinction between fixed-weight and full variable-reference/cardinality optimization is essential.

Synchronization: Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 786d4b159ad98f3515a2c3961e8bef2b68e2455f; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read actual R153 proof plus Dot2 proofs/dot2-round64-hybrid-cardinal-reference-owner.md, proofs/dot2-round64-logcard-hybrid-heterogeneous-cover.md, proofs/dot2-round65-same-order-prime-substitution.md at 9f60ede72f88159478c90f69d4c85244038bfe8b. No Codex, new workers, or Lean.

## 1. Precise comparison

Use the separately selectable R64 logcard / R65 same-order owner, not R35 or R153 as if they were identical. Fix forbidden prime H and constants S=s+zeta, c=s-epsilon>0, E=S-c=epsilon+zeta, chi=2epsilon>0, xi>0, a0>0, q as there. For an actual graph of order n, feasible homogeneous prices U,V, physical positive measure m, reference lambda, score is
    F = S H(m)+sum m log(UV)+c sum m log lambda
        -xi log Y(G,lambda)-zeta log n+chi log(1+log n).
Here H(m) is entropy, not the forbidden graph; a0<=Y<=1+a0 for all actual references. A full owner is a positive-score least-order H-free graph, with global maximum at that order. R65 proves that, under the hypothetical failure hypotheses allowing a fixed finite insertion witness, there are positive finite constants c1,C1 independent of n with
    c1/n <= m_x <= C1/n.                                  (154.1)
We use this *entire* assumption, not the weaker R64 age exponent. It is a property of the R65 owner, not of a generic fixed-price optimizer.

Theorem. Fix any base Q0, positive mu,u,v, Z>1,d0,T as in R153, and its single fixed forbidden H. For all sufficiently large k the actual representative graph G_k with the actual R153 measures and prices cannot be a full logcard owner at any one fixed parameter choice as above satisfying (154.1). Equivalently, if there were an unbounded subsequence of such full owners, one of the following contradictions occurs:
(i) nonuniform base mu contradicts (154.1);
(ii) uniform base mu and epsilon below a fixed tensor exponent imply nonpositive full score for every reference;
(iii) uniform base mu and epsilon at or above that exponent admit an actual strictly smaller H-free positive-score comparison graph.
Constants may depend on the fixed base and all fixed parameters. This theorem does not quantify uniformly over bases changing with k.

## 2. Actual representative measures retain the base-product age distribution

Let l=k+1, B_l be the actual N^l labels before R153 top matching twists, m0=mu^{tensor l}, u0,v0 tensor prices. R153 obtains optimized actual support M'_k with prices a*,b*, constant Z'_k=1+O(exp(-ck)) and measure
    m'(z)=m0(z) [(a*_z b*_z)/(u0(z)v0(z))]^(1/T)/Z'_k.
Here and below the constant c in exponential O bounds can be replaced by a distinct positive constant; it is not the reference exponent c. R153 proves L1(m',m0)=O(exp(-ck)) on the old labels, extending m' by zero for this comparison only. The actual complete-index prime core P contains m' mass 1-O(exp(-ck)). Each genuine maximal module C of M'_k meets P in at most one label. R153 chooses that actual label as representative whenever present, sets r_C=m'(C), U_C=alpha_a*(C), V_C=omega_b*(C), and obtains a true induced H-free graph on representatives.

Define r(z)=r_C for z in P belonging to C and r(z)=0 for old labels outside P. The omitted representative modules altogether have mass <=m'(M'_k minus P)=O(exp(-ck)). On P the increase r(z)-m'(z) is nonnegative, totaling at most that very same exterior mass, once per module. Thus
    sum_{z in B_l} |r(z)-m0(z)|=O(exp(-ck)).              (154.2)
In particular the set Good={z in P: 1/2<=r(z)/m0(z)<=2} has m0 mass 1-O(exp(-ck)), and its actual representative mass is also 1-O(exp(-ck)), by (154.2) and the omitted module bound. No Lebesgue/cardinality inference from a weighted bound is needed. The number n_k of representatives is <=N^l and tends to infinity by R153's max-atom estimate.

If (154.1) holds on these representatives, then on Good
    c1/(2n_k) <= m0(z) <= 2 C1/n_k.
Hence under product mu^{tensor l}, log m0(z) lies in a fixed-length interval of length log(4 C1/c1) with probability tending to one. If mu is nonuniform, choose two symbols i,j with distinct probabilities. Condition on the locations occupied by these two symbols, and on every symbol at the other locations. The number L of these locations is Binomial(l,mu_i+mu_j) before conditioning. Chebyshev gives L>=l(mu_i+mu_j)/2 except with probability O(1/l). Given the conditioning, the log product is a constant plus B log(mu_i/mu_j), B~Binomial(L,mu_i/(mu_i+mu_j)). Every interval of fixed length therefore contains at most a fixed number of possible integer B values. The maximum atom of that binomial is O_{mu_i,mu_j}(1/sqrt(L)) by the elementary binomial mode formula and Stirling's factorial bounds. Uniformly over interval position the probability tends to zero, contradicting the probability tending to one. This proves case (i); no assumption of uniform original atom ages was made on the reduced model itself.

## 3. No hidden increase of prices in the representative quotient

We require an upper bound on the new quotient price product, not just preservation of the old lower rank. For each z in P, let C be its true actual module. On M'_k, keep all old optimized prices outside C. Within C put the respective complete old local ranks U_C,V_C at the ONE real label z, zero at other labels. This is feasible for each sign: any old compatible packet using z has compatible exterior to all of C, by the true module property, so the exterior weight plus the actual maximum compatible price in C was already <=1. Packets avoiding z only decrease. Apply the exact original fixed-price power comparison R153 (153.1) on M'_k to this actual trial. It gives
    1-r_C + m'(z)[U_C V_C/(a*_z b*_z)]^(1/T)<=1.
Substitute m'(z) from the exact reoptimization, obtaining the crucial upper bound
    U_C V_C <= u0(z)v0(z) [Z'_k r_C/m0(z)]^T.            (154.3)
This is a simultaneous price comparison on the original optimized support, not a purported reverse inequality obtained from the quotient rank floor. It remains valid for singleton modules and modules with arbitrarily many exterior labels.

## 4. Uniform-base score bound and actual smaller witness

If mu is uniform, then u_i v_i=(Z/N)^d0 for every base label and u0(z)v0(z)=N^(-b l), with
    b=d0 log(N/Z)/log N >0.
The positivity follows since all base price products are strictly below one (R153 section 2), and N>1. On Good, (154.3) implies U_C V_C <=(2Z'_k)^T N^(-b l). On all other actual representatives U_C,V_C<=1, since these are feasible prices. Their aggregate mass is exponentially small. Therefore at the actual R153 prior,
    sum_C r_C log(U_C V_C) <= -b l log N+O(1).           (154.4)
The exponentially small missing mass times l is harmless; no lower bound for exceptional products is used.

For EVERY positive reference lambda on this same actual representative graph, the entropy/reference term is E H(r)-c D(r||lambda)<= E log n_k. Since Y>=a0,
    F <= epsilon log n_k - b l log N
          + chi log(1+log n_k) - xi log a0 + O(1)
      <= (epsilon-b)l log N+chi log(1+l log N)
          -xi log a0+O(1).                              (154.5)
When epsilon<b this becomes strictly negative. Thus a positive-score owner is impossible eventually, even allowing an arbitrary new reference optimized over all possible lambda. This is stronger than testing the weaker 3epsilon singleton floor from R64.

When epsilon>=b, there is instead an actual comparison of fixed finite order independent of k. Take the unmodified genuine lexicographic power Q0^[j], which is H-free by R153 section 7 (the same fixed prime H is larger than Q0), the actual tensor feasible u,v, and uniform identical prior/reference. Its order is N^j. The score satisfies the explicit lower bound
    F_j >= (epsilon-b)j log N+chi log(1+j log N)
              -xi log(1+a0).                            (154.6)
This tends to +infinity, INCLUDING epsilon=b because chi>0. Choose one integer j with the RHS positive, then for large k, N^j<n_k. This is a genuine smaller H-free graph with a genuine feasible trial and positive score, contradicting the least positive order selection. For example in the equality case any j with 1+j log N>exp(xi log(1+a0)/chi) suffices. No new graph is used as if it were the same old physical bank; it is solely a legitimate global selection comparison. No need to bound the actual new radius by anything sharper than 1+a0.

This proves the theorem.

## 5. Audit and scope

The exclusion uses two extra full-owner properties absent from R153: R65 uniform atom-to-order ratios, and R64 logcard minimal positive-order comparison over all H-free graphs. It works despite optimizing the reference freely, despite the genuine prime quotient in R153, and with fixed H independent of k. It allows arbitrary fixed constants in the atom ratio, not just near-uniform relative error, and handles the exact exponent boundary by the logarithmic cardinal correction. Direct same-price power comparisons alone do not imply either property, so R153 is not retracted as a reduced countermodel.

Analytic audit: (154.2) accounts for each real module's exterior mass once; binomial interval argument valid when probabilities differ and L is random; (154.3) true same-support price trial, all unaffected labels contribute exactly 1-r_C; entropy sign negative KL requires c>0 as in R64; representative count upper N^l and divergence follow R153, no false assumption that all old labels survive; (154.6) uses actual fixed H-free lex power, true tensor feasibility, and real full score including chi log L(n). The argument is asymptotic for each fixed base, not an effective uniform threshold over arbitrary bases or target/temperature sequences. No Lean or independent worker in this round.

**First remaining implication:** prove a structural theorem for arbitrary actual cold prescribed cofibers of a full original optimizer, with the original paid histories and sign. In particular neither cold native mass nor foreign Hall receipt has been shown to imply a near-tensor representation, an entropy age spread, or an actual smaller positive comparison with the exponent/price control used here. That is still OPEN. This result excludes the entire fixed-base R153 obstruction family from the separately selectable R65 full owner, but does not show general NRW or EH closure.
