# Round 80 — Joint internal-block replay and the coarsest-receiver capacity gate

**PARTIAL / Narrow-role width OPEN.** R79 permits only a single internal role replacement, in addition to original pair repair. A rigid actual record can forbid every single-slot move but permit a jointly legal many-slot move. We extend the hybrid amplification to arbitrary fixed blocks of internal roles on their ORIGINAL banks. Crucially, one cannot amplify a product of small receiver atoms and then claim every smaller projection remains paid. A single coarsest-receiver weight pays all conditional projections simultaneously, without comparing to the finest input age. We also give the explicit native-motif eligibility interface and finite obstructions to single-coordinate mobility and to product-age weighting. Fixed H has not yet been shown to force a successful block.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 5d1a145aa9d3d846267910a73c8f413ddf07f33c; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R62 grade lifting and real proper-capped master, R78 power gate, R79 actual pair-record hybrid amplification, R77 conditional old-price motif replay. No proof of the actual fixed-H extraction gate assumed. No strict-overlap/cyclic claim.

## 1. Batch replacement candidate and exact condition on its full records

Use the R79 setup unchanged: actual disjoint role banks, h fixed, externally committed labels never moved, one actual legal full master P with all proper nonempty projection caps L prod m^(1-ds), L<=p^A. Choose finest input role X and partner Y on a positive part of P as in R62. For each actual separator tuple b (other h-2 labels) and retained finest grade a, use its true conditional weak law q(x,y), true unaries <=D(a)m. Actual pair-record stock trims normalized to q' have unaries <=D' m. All structural tests of X,Y and the old b already hold on q'.

Let J be ANY nonempty subset of the INTERNAL UNEXPOSED separator slots eligible to be replayed (not the external pins, and not X,Y). A legal batch replacement (x,y,J,z_J) consists of
* a genuine retained q' pair record (x,y);
* actual vertices z_j in the SAME original bank of slot j, distinct as required from each other, x,y and every remaining old role or external pin;
* with ALL literal signs inside the new batch and to x,y and b outside J (and external pins) correct for the target.

The original labels at slots J are removed from the record, not from the graph; no externally fixed labels are changed. All old assignments outside J are kept. Roles may not be relabeled merely to accommodate a convenient motif. There is NO requirement on the relative age of any new label.

Fix d_R>=0, kappa>=0, B_R>=0. A genuine unit batch law R on these literal replacement records has one shared source-pair cap R_xy<=q' (across all choices J), and for each fixed J, each nonempty S subset J, and actual tuple z_S,
    R_{x,y,J,z_S}(x,y,J,z_S)
             <= q'(x,y) prod_{j in S} m_{z_j}^{1-d_R s}. (80.1)
The full new-block projection S=J is included, and these are projections of the SAME actual law on full batch records, not separate compatible faces. Write
    omega(z_J)=(max_{j in J}m_{z_j})^(-kappa s)
               =min_{j in J} m_{z_j}^(-kappa s).
The candidate gate BG(C,B_R,kappa,d_R) asserts, for every actual retained pair-record restriction q' in the R79 setup (including both real vertex trims and pair-record trims), at least one of:
(i) strict original optimizer contradiction;
(ii) true original required-sign unit power capacity M_1 with q' exact marginals >=(pD')^-C;
(iii) some true unit batch law with (80.1) and weighted receipt
    sum omega(z_J) R(x,y,J,z_J) >=p^-B_R.                (80.2)
Constants fixed independent of D', all old atom ages, grade a and history count. This generalizes R79.2 (J singleton, d_R=1). It does not assert that a graph merely containing the individual smaller motifs has a full legal batch; full support is mandatory. The gate remains an open condition.

## 2. Coarsest-receiver multiplier lemma

For a fixed actual row (x,y) and batch J, consider any genuine unit batch law R with (80.1). Multiply each of its actual full records by omega(z_J), leaving all original labels and signs unchanged. Call the resulting nonnegative array V. For every nonempty S subset J,
    V_{x,y,J,z_S} <= q'(x,y) prod_{j in S} m_{z_j}^{1-(d_R+kappa)s}. (80.3)
Indeed on any full record projecting to z_S, omega is <=m_zj^(-kappa s) for EVERY retained j, and hence <=prod over S of these factors (each >=1). Pull that bound out of the sum over omitted new labels. No comparison to an omitted coordinate's atom is needed. The total weighted row mass may increase and **does not have to respect the source-row probability yet**; the next LP restores that cap. The multiplier is the coarsest (largest) actual new atom, not the finest. This distinction is essential and demonstrated in section 5.

## 3. Hybrid amplification with genuine multivariate replacement capacities

Fix retained actual b,a and true original conditional q at that grade. The R62 proper cap accounting gives D(a)=2h exp(d(h-1)) L a^(-E_0 s), E_0=d(h-1)+1. Keep the R79 direct signed pair-flow test with arc multiplier T_a=8(2pD(a))^C. If it has mass >=1/4, use it.

For the alternative, fix each actual source row (x,y) and each eligible block J. On its actual full legal batch records define V_{xy,J} as the maximum total mass of a law on those records subject to ALL nonempty new-block projection caps
    law_S(z_S) <= prod_{j in S} m_zj^(1-(d_R+kappa)s).
No source row cap inside this one conditional capacity; all underlying vertices are real and the full projection cap is included. This finite LP has an actual optimizer, because singleton caps bound the total. If no eligible batch record, the capacity is zero. Define V_xy=sum_J V_{xy,J} (finite, at most 2^(h-2)-1 terms).

Consider the following single alternative replay LP across source rows and block choices:
    total usage at row (x,y) <=q(x,y);
    every nonempty new-block projection at that particular row and J
        <= S_0 q(x,y) prod m_zj^(1-(d_R+kappa)s),
        S_0=8 p^B_R.
Its maximum mass is exactly
    sum_(x,y) q(x,y) min(1, S_0 V_xy).                 (80.4)
Indeed for each fixed row, downscale the independent actual conditional packing optimizers for each J to meet the shared source cap. This only mixes different legal full arrays as alternatives, never glues their separate lower faces. Their sum mass before this cap is q S_0 V_xy. Conversely the individual conditional projection ceilings bound every such row/batch mass by its own capacity. Finite independence of resource sets across distinct rows proves the identity.

**Theorem 80.1.** If the stated BG holds on all relevant actual pair-record trims, then either there is a direct power-rematching of mass >=1/4, or this alternative LP has mass >=1/4 (or strict original contradiction).

Proof. If both enlarged mechanisms pay <1/4, take the actual direct power mincut of R79, deleting unary mass <1/4 and leaving unit tariff sum <1/(4T_a). In (80.4) discard all rows with S_0 V_xy>=1; their original q mass is <1/4. The remaining rows satisfy
    sum q(x,y) V_xy <1/(4S_0).
Intersect them with the actual pair records surviving the direct physical mincut. The intersection has true original conditional mass >1/2. Normalize it to q'<=2q with actual marginals <=2sigma,2tau, so D'<=2D(a). All signs and literal replacement legal tests remain the same for surviving rows (we have not revived a deleted source label).

Direct BG branch (ii) contradicts the small unit tariff on the residual true banks exactly as in R79: normalized marginal products increase by at most factor 4, so unit capacity <1/T_a. In batch branch (iii), multiply the true actual batch law by omega as in section 2. For each positive source row, divide by its actual q'(x,y); by (80.3) this is a feasible conditional law in the defining LP V_{xy,J}, with no row cap needed at this step. Hence
    sum omega R <= sum q'(x,y) V_xy
                 <=2 sum_remaining q V_xy
                 <1/(2S_0)<p^-B_R,
contradicting (80.2). Case (i) is the stated strict contradiction. QED. This argument makes no inference from the full-tuple weight to missing lower projections; (80.3) is the exact protection.

## 4. Restoration to all physical roles at arbitrary relative ages

Use the actual R62/R79 separator and finest-grade pruning (original physical P). For each surviving separator and grade choose one of the enlarged repair laws from Theorem 80.1; restore its precise old beta(b) gamma_a mass and sum. Total mass >=1/(16h) eventually. Direct branches are exactly the R78 power rematch and inherit its all-projection exponent.

For batch branches split by the actual chosen subset J (at most 2^h fixed subsets). The source row marginal summed over that J and new labels is <=q by (80.4). Any physical projection I disjoint from J is therefore dominated by the corresponding original proper face (it omits the nonempty batch J). For I meeting J in S, the conditional ceiling on this S is
    S_0 q(x,y) prod_{j in S} m_zj^(1-(d_R+kappa)s).
Restore beta gamma and sum over the actual old separator b including the original labels of J, all unused grades and omitted source coordinates; the remaining true marginal is bounded by the proper face of the original P on I outside J. Thus
    P_new,I <= S_0 L prod_{i in I notin J} m_i^(1-ds)
                            prod_{j in S} m_zj^(1-(d_R+kappa)s).
Nothing depends on m of an OMITTED new label, on the old discarded atom age, or on external bank widths. This works even if neither of X,Y occurs in I, and for FULL physical record. Empty retained-face projections use total mass <=1. Sum the fixed finitely many J and the direct case; absorb that factor into a fixed extra p-power. A fixed exponent bound is
    d_* = max(d+1, 1+(C+1)E_0, d_R+kappa),
    A_* = max((C+2) A+C+4, A+B_R+4)+h.
No need to recondition on an arbitrarily fine source history, or assume successful replacements lie in one grade. True signs and actual original banks/injection were imposed by support. This establishes all-role atom-power width from BG, with its stipulated initial real proper-capped master. It is not a proof of BG itself.

### Kept-face version: the bookkeeping pair need not survive the replay

There is a further harmless strengthening of this sufficient gate. One may allow J to be any nonempty PROPER subset of the h INTERNAL UNEXPOSED role slots, including one or both of the original bookkeeping pair positions X,Y when they are not externally fixed. Require at least one original role retained, so this is not the tautological replacement of the entire requested configuration by a separately postulated full law. A source row (x,y) is still the actual old q record used for accounting. Legal replacement now tests all actual signs internally among new labels and to ALL actual retained old labels, plus external pins, but need not test a label that is actually being replaced. The new label still goes in its original designated bank. Bounds (80.1) still use the old q'(x,y) as a single joint row-resource capacity, even if an old source-row vertex will not appear in the final physical record.

The two-flow proof has no use of persistence of the bookkeeping pair in the replacement branch: it intersects the OLD actual q record support before choosing the repair, and the alternative capacity V_xy is defined on precisely these now permitted true batch records. Similarly, in section 4 all output projections retaining S of the new slots pull out their joint conditional cap; summing over the removed original labels, INCLUDING any removed x or y, just sums the proper original face outside J. No a-dependent factor from either old source coordinate appears. Thus the same mass and width conclusion holds for this even less restrictive gate. In particular removing the originally selected finest atom in a batch is allowed without attempting to transfer its age price to an unrelated role. External pinned labels and their constraints remain untouched. This is a replacement BEFORE actual exposed-role choice, not backtracking an already committed vertex.

In the native-exit eligibility interface of section 6 one may also test this kept-face rule: the actual motif is constructed using the original real source u, but if u is one of the removed slots it is used for payment/accounting only and does not stand in for any target vertex. The new labels and every retained label must realize all prescribed relations. Thus no nominal adjacency of a discarded source is imported into the resulting record.

## 5. Two concrete limitations (why both new pieces matter)

### Single-slot replacement can be genuinely locked although a block moves

A finite simple physical fixture: two disjoint role banks A,B, actual old labels a0,b0 and alternative sets A*,B*, each of size n. Required A-B bit positive. Put positive cross edges only a0b0 and all pairs A* times B*. No edges within either bank. Two additional actual guard vertices x,y with fixed prescribed mutual bit can be connected to both role banks with uniform prescribed bits, so every retained old and replacement A/B tuple sees the guards identically (take both guards nonadjacent to all labels for simplicity). Thus the graph is e.g. triangle-free if guards are nonadjacent, forbidding fixed K3; no hard optimizer claim.

At the actual old tuple (a0,b0), replacing just A while keeping b0 forces the old a0; replacing just B while keeping a0 forces b0. But simultaneous replacement by any pair in A* times B* is legal with all actual guard signs. With old atom a0,b0 extremely small and broad uniform alternative stocks, a conditional one-slot atom-powered replay can have negligible available mass while the batch has a broad product law. This is a true physical lock on fixed banks, not a purported counterexample to R79 (which is sufficient only) or to EH. It shows why restricting alternate moves to a single internal slot is not justified in general. No hard score or proper master concentration claimed in this illustrative fixture.

### Product of inverse receiver ages is invalid for lower projection payment

Even for a true law satisfying EVERY unit conditional projection (80.1), a large receipt weighted by prod_j m_zj^(-kappa s) is not sufficient. Take one actual conditional row and two disjoint new role banks. Exactly one eligible label z1 in the first, of atom a=exp(-L) with L tending sufficiently fast relative log p, and many eligible fine labels z2 in the second bank of equal atom b, total old mass <=1/4. Require the same literal sign to the fixed guards and between the two new roles (can use an actual complete bipartite graph, plus isolated guards when appropriate). All eligible pairs (z1,z2) legal. For example take n fine labels of total mass 1/4, b=1/(4n). The law R on pairs with total a^(1-d_R s)/4, uniformly divided over the n fine labels, satisfies the singleton and full conditional caps in (80.1) at d_R fixed, for small s with d_R s<1. The first singleton cap is immediate; fine singleton and pair caps follow since 1/n=4b and b^(1-d_R s)>=b. Now choose n so large that b^(-kappa s) compensates the tiny a factor for any fixed kappa>0. The product-age-weighted receipt can be >=1, yet no actual output law on this row with a fixed polynomial atom-power singleton cap at z1 has more than p^C a^(1-d's)=p^-omega(1) mass for fixed C,d'. The coarsest-weighted receipt on R is instead at most a^(1-(d_R+kappa)s)/4, still tiny, and correctly does not certify width. This is elementary arithmetic on actual physical supports. It invalidates a tempting use of product-age amplification when projecting away fine new labels. These fixtures violate no claimed theorem; they are not hard fixed-H counterexamples.

## 6. Native-exit interface for a genuine batch (using R77)

On a cold conditional pair q' with old marginals <=D'm, R74/R77 provide actual source-and-common-receiver-history native receipts; R78 can restrict the added group to the actual center if useful. Suppose a fixed smaller EH-certified motif J0 can be replayed on the measured receiver stock of the same (r,u) by R77's collective weighted omission argument (original atom floor, true allowed exit sign, selected high relative row). This gives a true physical receiver-motif law U(r,u,v_1,...,v_k), with input collective native receiver resources, and for every nonempty position subset S,
    U_{r,u,v_S} <= C p^A0 s_ru prod m_vi^(1-d0 s),
where s_ru is the original exit row receipt, and all labels share the same actual r,u. These constants depend only on the fixed motif. Integrate over r: sum_r s_ru <=m_u by the original global source unary. The R68 source labels are in their actual active bank with true q' unary >=m_u/4.

Attach the other original pair endpoint w from the ACTUAL normalized q'(w|u). For each full true receiver motif, test actual eligibility to replace a permitted subset J of size k in b: match its ordered labels to the declared ORIGINAL role banks, all literal signs among them and to both original pair endpoints and remaining original pins, and full injectivity. May choose one eligible subset/assignment deterministically; use a fixed finite factor for at most h! label permutations if needed. This is a support restriction, not a claimed existence of eligibility. The center-to-batch signs are uniformly the old exit sign, so only batches with that prescribed bit can qualify; other internal/foreign signs checked separately.

The accepted true record law, scaled by a fixed inverse p-power, obeys (80.1) with d_R=d0 (or larger fixed) and original q' source row cap. Indeed multiplying by q'(w|u) and summing r bounds every new-block projection by the above uniform conditional ceiling times m_u q'(w|u)<=4 q'(u,w). Filtering full records only decreases projected mass, even if eligibility depends on all new roles and w. A finite permutation/slot convention introduces only a fixed factor. Hence if its measured coarsest-receiver weighted eligibility receipt is >=p^-B for one fixed B, it supplies the new BG branch (after adjusting fixed p-powers). No factor depending on number of histories or relative atom ages. If the received labels cannot occupy their predetermined banks, or any of the signs fail, there is NO receipt from that record. This is precisely where a fixed-H structural proof would have to enter.

No fixed H argument yet forces such eligible block replacements or original pair power return on all real retained pair-record trims. The BG reduction weakens the sufficient gate, avoids single-role locks and grade-age losses while checking all projections, but is not a universal proof of it. Wrong sign/escape exterior may still dominate. Neither R77 native replay nor R76 uniform-sign expansion automatically yields a batch in fixed disjoint role banks. Need the missing actual eligibility or strict original comparison, not another nominal composition. Narrow-role width OPEN.

Audit: coordinator checked actual full-record LP row identities, mincut intersection, all subset projection bounds under coarsest weighting, and two explicit scope countermodels. Finite experiments/check-dot3-round80.js: 1000 coarsest-weight cases/88581 joint projection comparisons, 800 actual finite packing LPs/19200 row LP and amplification checks, 1200 row cases, 400 physical grade-restoration cases/32000 projection checks, 294 actual single-lock/batch tests and 15000 product-weight counterexample inequalities; the kept-face generalization additionally checked 400 restoration cases/32000 projections; no independent worker or Lean this scheduled round.
