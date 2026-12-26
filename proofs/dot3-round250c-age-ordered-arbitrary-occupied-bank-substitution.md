# R250c — Simultaneous arbitrary fixed-many occupied-bank motif substitution, all actual cross signs and age-ordered conditional caps

**PROVED scoped composition; PARTIAL for universal unoccupied-bank NRW / mixed CC / original strict overlap / general EH.**

Uses R250b rooted capped motif packing, commit 11bd3c2c8699e81adff13d49fa0b10fdf471fd1f. We now remove the sequential conditional-width gap for an arbitrary fixed collection of ALREADY jointly realized anchor roles when each has a *measured one-coordinate conditional cap* in the original law. Expand from youngest to oldest, and ensure the new complete-record cap is a SUBKERNEL against the actual original record, rather than merely a cap against a separate product prior. This is stronger than separately applying R250b to different histories. Every cross-role edge and nonedge is literal, even for an arbitrary cyclic mixed-sign graph of the old anchor roles. The result is not a way to force an absent role or arbitrary new cross bits. All original prices/measure retained. Actual independent Astra 6.2 MAX audit PASS; no Lean.

## 1. Input and precise output

Use the original inputs (250b.1) and the original actual atom limit. Fix r>=1, arbitrary actual finite original history h, and r distinct assigned anchor labels q_1,...,q_r. A genuine probability sublaw H(h,q_1,...,q_r) has mass W>=p^-B0. The fixed prescribed physical bank B_i(h) contains its q_i, and the actual anchor graph is the desired (arbitrary fixed) graph R on r roles. Banks may overlap physically. All required signs to h already hold on the anchors. Exclude all previously named labels whenever adding new ones; never duplicate a physical label across different roles.

Require for EACH i a genuine one-coordinate cap on the SAME input H:

    H(h,q_1,...,q_r) <= A_i lambda_i(h,q_{-i}) m_qi^(1-d_i s),       (250c.1)

where A_i<=p^C, d_i>=0 fixed, lambda_i is an actual nonnegative ceiling of total <=1 on the remaining original history. Lambda need not factorize and is not presumed to be a conditional probability of H. This is not implied by all proper-face caps or unary caps. It is the general interface of Dot2 R108 CP05 (both measured conditionals) extended to r roles. The actual history may carry further original caps including old native pair caps and all AP faces; each will be propagated below in the precise scope.

For each i fix a graph F_i with designated root and independently certified EH omission exponent (or singleton). The desired graph is the induced substitution R[F_1,...,F_r]: attach f_i-1 new labels to q_i, all physically in its original B_i, induce precise F_i, and give every cross pair between the expanded i,j roles exactly the prescribed original q_i q_j sign. Also reproduce required signs of q_i to h. Any additional unconstrained cross bits may simply be set to their actual anchor graph bit on a selected history; no inference of unavailable required signs.

**Theorem 250c.1.** For every fixed E>0, for sufficiently late original owners there exists an actual common sublaw of such full physical expanded records of total at least (1-O(p^-E))W. It retains original H as a dominated projection. Every required sign and injectivity constraint holds. It preserves all initial all-face AP ceilings, with fixed new atom exponents depending only on E, given C,B0,d_i,r and the certified finite motifs. Moreover for any projection using at most ONE coordinate per expanded bank, its law is dominated by the corresponding original H projection on physical labels substituted for those coordinates, multiplied by product of fixed-power factors L_i=(f_i-1)p^E (or 1 for the original anchor / singleton). Therefore every original cross-role ordinary/native price cap transfers to any such cross-role projection with these factors. Within-bank multirole faces have new AP caps. No claim of ordinary product for arbitrary ancient new donor-donor pairs.

The same statement at effective Q>=p holds for genuine atom-relative banks with all eligible m_y^s<=Q^-1, polynomial Q caps/W, replacing p by Q in losses and coefficients. More generally the explicit loss of (250b.5) applies at each invocation. No restriction on relative bank ages or shared bank widths.

## 2. Strengthening R250b to a true subkernel

Take any invocation with current input H_cur(c,q) satisfying (250c.1) for the role q at history c (which includes all other existing actual labels). On each bank age band z/2<m_q^s<=z first physically discard rows for which

    H_cur(c,q) < A_i lambda_i(c) z^B m_q,

where B>0 is a deep fixed power. The lost mass is at most A_i sum_c lambda_i(c) sum_q z(q)^B m_q <=A_i (2M^s)^B, because for each c the actual bank's m-mass <=1. This bound does NOT require the root marginal itself to have an ordinary density. Zero-ceiling rows already carry zero H. Bank eligibility may depend on the entire current history. 
Apply R250b with its own deep residual exponent B (increase B uniformly), e=p^-E' with E'>E chosen fixed, to the retained input. Root projection remains <=H_cur. Each donor resource remains <=L_i H_cur(c,y), even if some root rows discarded. Its full tuple cap gives on every retained actual record, since q and all new bank labels have exactly one common band,

    P(c,q,y_1,...,y_{f-1})
       <= A_i lambda_i(c) z^-D_i m_q prod_l m_yl
       <= H_cur(c,q) z^{-(D_i+B)} prod_l m_yl.                (250c.2)

The second inequality uses ONLY the just-retained root threshold; no lower bound for arbitrarily chosen prefixes. This is a genuine subkernel bound relative to H_cur, including extremely tiny positive conditional root masses. If no new label is retained use the exact root projection bound, not a sum of the RHS with unbounded inverse age. If some new label is retained, sum others with their m factors and charge z^{-(D_i+B)} to any retained new label (its own age). Thus multiplying previous face caps and summing omitted old coordinates preserves every AP face with only fixed extra exponent on new labels. Conditional laws need not be independent.

## 3. Age-ordered simultaneous construction

Partition H into the finitely many permutations of the ORIGINAL q_i by nonincreasing atom mass (youngest first), tie-break literally. Each restriction still satisfies (250c.1) with SAME numerical ceiling. It is not necessary to normalize even very rare permutations. Work independently on each sublaw, no artificial independence; at the end sum them. The eventual absolute losses will be chosen negligible relative to the TOTAL W and hence also valid after summing permutations, even if some permutation individually has smaller mass.

For a fixed permutation expand in this order; write current i. All other original q_j are retained, and so are all previously generated labels. Define its real bank B_i^*(c) as the ORIGINAL B_i(h), restricted to the required bits to h, every other anchor, and ALL new labels already generated in every earlier role, excluding all named labels in c. Prescribe to each earlier role-j record label the true original R_ij bit. The actual q_i belongs to this restricted bank: earlier expansions were already required to match that bit to q_i even though role i had not yet expanded. Thus this is genuine occupied-cofiber replay, not an assumption of an unoccupied overlap. The input H_cur at this history has q_i in that exact actual bank. Apply §2 to generate F_i there, preserving all named old coordinates. If F_i singleton skip.

We must prove the conditional incidence envelopes (250c.1) for EVERY as-yet unexpanded j do not disappear when we append these new labels. On this age permutation, m_qj<=m_qi, so for the common band's z in (250c.2),

    z^{-(D_i+B)} <= m_qj^{-(D_i+B)s}.

Indeed m_qj^s<=m_qi^s<=z, regardless of how much older q_j may be. Multiply its previously verified incidence cap by (250c.2)'s new-label factor. The updated true envelope is

    H_next(h, old labels, y_1,...,y_{f-1})
     <= A_j [ lambda_j(h,old labels excluding q_j) prod_l m_yl ]
                      m_qj^{1-(d_j+D_i+B)s}.                (250c.3)

The bracket is a bona fide subprobability ceiling on the ENTIRE new context excluding q_j: sum over new labels of product ORIGINAL m <=1, then sum the previous lambda_j<=1. This is the essential age-order argument. It does NOT merely multiply lambda_j by an AP product whose total mass might diverge. Do not expand oldest first: then the extra inverse ages of new labels need not be payable by the remaining younger root. The current context can be arbitrary, including ancient named anchors; they remain inside lambda_j, not in an unverified conditional renormalization. For each next role use its updated finite exponent d_j; the number of steps is fixed, so R250b exponents D_i and B remain fixed recursively independent of minimum atom. The given A_j is unchanged on each fixed permutation.

As for actual signs, the new within-role F_i realization is induced by R250b; all signs to every other existing actual label were assigned by the genuine bank restriction. Future roles enforce their own cross signs to these new labels. Distinctness follows from excluding all previously named labels, not from small collision probability. Thus at the end all prescribed substitution signs hold on ONE physical record, regardless of cycles in R and overlaps between original B_i. Original H projection is dominated after every step. Choose B large relative to fixed C,B0,E,r, and e=p^-E' with E'>E, e.g. E'=E+3 and B>C+B0+E'+5. The root threshold losses and R250b residue losses sum over fixed number r*r! of invocations to O(p^-E W); no need to assume each permutation has polynomial mass. The relative e-loss sums on current mass. Finite summation preserves all AP ceilings with at most a fixed factorial factor (can choose stronger projection accounting where previous sublaw dominance applies). This proves mass, all signs, conditional replay and AP bounds.

## 4. Original cross-bank cap inheritance, including native

At one step, for each produced donor role y from bank i, R250b's resource inequality (250b.3) gives its entire joint law with all *old history except q_i* <=L_i H_cur(c,y). This is a pointwise substitution of actual label y for q_i in the OLD sublaw. If the projection retains instead q_i, old-submeasure domination suffices without L_i. This statement remains true after dropping arbitrary old coordinates, since all measures nonnegative and all terms refer to the literal same labels; including for native inverse-price factors depending on pair labels. 

For any final projection containing no more than one label from each bank, integrate backward over stages. At a given stage either no new donor is retained, so projection is dominated by old law, or precisely one donor is retained AND q_i is omitted, so use the pointwise replacement inequality. This leaves an exactly corresponding earlier projection on old actual labels. Iteration yields product of the L_i (only those with retained donor replacing anchor) times the corresponding original H projection for the physical representatives. Sum over age permutations: each original H_pi is restricted sublaw, their sum is H, so this particular bound needs no factorial if L_i uniform. E.g. for cross roles i,j originally

    H(q_i=a,q_j=b) <= C m_a m_b/max(w0_a,w0_b)

in the prescribed sign, the genuine final pair of any one physical label from i and any one from j has <=L_iL_j C same ORIGINAL native denominator (L_i=1 when original root retained). No use of incompatible measures or separate output laws. Faces with multiple labels in a single role use the AP subkernel bounds in §2, not this replacement estimate. All actual cross bits are as already established in §3.

## 5. Relation to three barriers, exact limitation

This proves an arbitrary actual finite **occupied-anchor substitution** on one law: all profiles, cyclic cross bits, overlapping banks, arbitrarily unequal atom ages, all-face AP and individual old-price cross caps are continued with arbitrarily small polynomial relative loss. It eliminates the age-order/conditioning obstruction for this interface, rather than merely obtaining another unconnected panel. In particular with r=2 or 3 actual occupied donor cofibers on a given x and original guards, one can simultaneously replay any fixed certified rooted motifs there if the original joint law has the measured incidence caps (250c.1). Cross signs must be the ones already verified on the original anchors and targeted by this substitution; the theorem cannot create a missing cross sign by renaming it.

For general EH a minimal bad H is prime under known substitution property. Thus this alone is not the universal missing extraction. For Cinna Davis relaxed lifts (reviewed R220), z and b of each role must have opposite bits to one newly selected apex. Same-profile substitution does NOT force the missing opposite-apex anchor. For original Strict Overlap, both separate old private return laws still need one common physical a,b,q,x BEFORE the above composition can jointly amplify them. For disjoint required banks no uncolored copy-count theorem ensures the initial jointly occupied legal roles. In particular no circular invocation of EH for H and no claim that AP-only marginals imply (250c.1).

First genuinely open implication remains: from ORIGINAL R35 force the initial coherent measured conditional anchors in EVERY needed different signed bank, or derive strict original score gain. Once those actual anchors AND the true one-coordinate incidence interfaces are supplied, arbitrary fixed-many substitution replay now handles the full induced cross pattern with explicit projection accounting and without ancient atom limitations. Other kinds of mixed sign changes still require their own physical extraction. General EH OPEN.

## 6. Audit, immediate input source, and AP-only obstruction
Independent r249_debt_audit PASS on the general d_i copy-count, true subkernel trim (including zero references), youngest-to-oldest inequality (using old q_i, not age of newly produced y), unchanged A_j, subprobability summation of updated lambda_j, actual cofiber membership and all cross-sign / distinctness accounting. The original R250b band law supplies (250c.1) among its same-band bank roles whenever Lambda(c) is subprobability: charge the entire inverse z power to the tested coordinate, take lambda_i=Lambda(c) prod_{other bank labels}m. A full ordinary product input supplies the same immediately. This gives recursive replay without a new conditional normalization at those interfaces.

A generic all-face AP law still does not imply the needed conditionals. Explicit independent static diagnostic: take n young x labels of mass 1/(2n), and nN much older y labels of mass 1/(2nN), with N private y's assigned to each x. True graph has exactly the assigned xy edges (disjoint union of stars, in particular P4-free). Law H(x,y)=1/(nN) on assigned pairs has both marginals ordinary with coefficient 2. Choose N so m_y^(-cs)>=2 m_x^(-(1-cs)) for a fixed positive c and s small; then H<=m_x^(1-cs)m_y^(1-cs), a full AP product cap and all unary AP caps. At each fixed y the only x having the required red bit is its single assigned x, so no additional x-label can preserve that edge. Any conditional x bound of the form (250c.1) with exponent d fixed must satisfy A_x>=m_x^(-(1-ds)) by summing over y and using sum lambda<=1. Choose n superpolynomial in p and N even older. Thus the original AP-only promotion is false even with diffuse marginals and fixed forbidden P4; this fixture does not satisfy the full hard optimizer. No extrapolation to an EH counterexample.

No Lean verification.
