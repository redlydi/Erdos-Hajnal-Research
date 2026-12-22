# Round 62 — Uniform density-scale gate and grade-free lifting

**PARTIAL / OPEN.** An exact reduction of all-role narrow-width extraction to a single density-parametric two-cofiber native inequality, together with a proof of that inequality under an explicit either-shore matching certificate. The reduction does not need comparable atom ages, a bounded score scale, or a separately assumed original width for the other final bank. The new fingerprint argument also removes the small-largest-atom hypothesis for samples of *distinct labels*: when the large term of the original radius is an atom, record its label and delete just that atom. That is a valid encoding step, not a transfer of an open-degree bound.

Synchronized inputs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 8161ac46422aad939aed3b33ede21393598312cb; Astra da45f0ad7aae3d70c383ad2407d21e337c7ec2df. Compare Dot-2 R41 Theorem 1 and universal-role barrier, R39 weighted replay, Astra R35(3), R39.5a and Dot-3 R61. R41's grade-specific matching proof uses a small-atom buffer and a certificate on the specifically finer X-shore. The proof below allows an either-shore certificate, and separates the exact density-uniform native implication from the entire multi-role grade accounting. R41 §2's fixed 8-vertex matching-book obstruction prevents assuming such a certificate for every H.

## 1. Original atom-or-open-row fingerprint, with no atom buffer

Use one actual original probability mu=(m_x)>0 on a finite graph, original p>=2, lambda=s/xi>=0. Assume the original radius floor

    y_U(mu_U) >= (ep)^(-1) mu(U)^lambda                      (62.1)

on every nonempty actual U. This is Astra35(3) and is valid on the full owner as well. Here y is the maximum of the largest conditional atom and the smaller of the two maximum conditional open-row masses. For any conflict sign, at least one of a largest atom and a maximum open conflict row therefore has conditional mass at least the RHS. No need to decide the sparse orientation on U.

Let rho be ANY probability on actual vertices with rho<=D mu, D>=1, and draw n>=2 iid labels. We bound homogeneous sets of DISTINCT labels represented in this sample. Put w=(D n^3)^(-1), q=(ep)^(-1) w^lambda, and R=ceil(q^(-1) log(1/w))+1. For either sign, any set I of distinct mutually compatible sampled labels admits an encoding as follows. Begin on the actual original stock (or the full owner). At each step with original mass >w choose a deterministic largest atom OR maximum open conflict row, whichever has the larger old conditional mass, including a deterministic tie rule. If the chosen vertex is not in I, delete just that vertex. If in I, record its actual label. In the atom case delete that vertex only; in the row case delete its closed conflict neighborhood. In both cases no other label of I is discarded: in the row case the open conflict sign is absent within I. Each recorded step reduces the current actual mu-mass by a fraction >=q; other steps only decrease it. Thus there are at most R recorded labels before mass <=w. This also applies if a single heavy atom removes the entire stock. No condition on max m_x has been used.

The recorded list, or its label set, determines the stopped stock by replay, testing membership in that list: every member of I that was inspected before the stop was recorded, and other removed labels of I cannot occur. For the random sample choose one distinct sample position per recorded label. There are at most (n+1)^(R+1) lists of at most R positions if R<=n (if R>n the homogeneous bound is vacuous). Conditional on those exposed sample values the stopped stock is fixed, has rho-mass <=D w=n^-3, and other positions are still iid. If |I|>=R+L, then >=L further sample positions have labels in the stopped stock. A union bound over lists and such positions yields

    Pr(some homogeneous set of >= R+L distinct labels)
       <= 2 (n+1)^(R+1) n^(-2L).                            (62.2)

Repeated sampled labels do not invalidate this bound: choose positions representing distinct members of I; no assertion of sample injectivity is made. If a separate literal matched-array construction forces no repeats, it can use (62.2) immediately. In particular with T=pD, n=ceil(T^k) for fixed k>=4 and lambda tending to zero, R<=T^2 eventually uniformly for ALL D>=1. Indeed
    w^(-lambda) <= 2^(3lambda) T^((1+3k)lambda),
    log(1/w) <= (1+3k)log T+3log2.
For lambda<=1/[4(1+3k)] the polynomial exponent of the bound for R is at most 5/4 apart from the logarithm and fixed factors, hence R<=T^2 for all T>=p sufficiently large. With L=R+2 the right side tends to zero uniformly (n>=T^4 and R<=T^2, so (1+1/n)^(R+1)<=2 eventually). Both homogeneous numbers of the distinct-label sample are at most 2T^2+2 with probability 1-o(1). The same conclusion holds for rho<=2D mu, n=ceil(T^k), by using w=(2D n^3)^-1 and harmless fixed factors. This proves the claimed grade-uniform fingerprint.

## 2. A density-parametric fixed-cut native gate

For any two actual disjoint cofibers X,Y of reached genuine fixed pins, let E be the required full signed interface on them (distinctness and fixed bits already paid). Let sigma,tau be probabilities on the actual banks with sigma,tau<=D mu. Assume one true weak sign law with these exact unaries. Write w_x for the original consumed sign price, 0<w_x<=1. Native unit maxflow m uses unaries sigma,tau and arc tariff
    sigma_x tau_y/max(w_x,w_y)
on E. Define the following candidate gate G(C):

    For every D>=1 (possibly growing, not just a fixed power of p),
    on every such actually reached pair and its actual subbank restrictions
    supporting a true weak sign law with the stated priors,
    m >= (pD)^(-C), OR there is a strict original optimizer contradiction.

Here the exponent C depends only on the fixed target and stated finite architecture. A proof must apply to the real subbank restrictions too, not silently choose other cofibers. This is an OPEN candidate in general. Its dependence on D is essential for the grade transfer.

**Theorem 62.1 (verified matching-certificate case).** Suppose every actual matched array of n distinct pairs on these cofibers with sign e on diagonal and opposite bit on every foreign cross pair contains a homogeneous set of at least c n^delta on EITHER shore, with fixed c,delta>0, hereditary under restricting the banks. This may also mean a specified shore; it need not be the finer final role. Then G(C) holds using only (62.1) and the old feasible prices, with C=2k+1, for integer k>max(4,3/delta), for sufficiently large p and sufficiently small lambda, uniformly in D. No full score transfer and no largest-atom bound.

Proof. Choose T=pD, n=ceil(T^k). If native maxflow m<1/(64n^2), take an actual minimizing cut, paying discarded unary mass u and remaining actual arc bill c0, u+c0=m. The old weak exact law loses at most u on the discarded labels. Normalize it on the surviving pair, obtaining a true legal pair law with unaries <=2sigma,2tau. For an independent draw from those two actual unaries the probability of required e is <=4 c0, because max(w_x,w_y)<=1 and the old product bill on the remaining E is <=c0. Take n iid draws of whole true pairs (not independent coordinates). For i!=j their foreign cross probability is <=4 c0, since records i,j are independent. Union bound gives probability <1/16 of any foreign e. On its complement all x labels, and all y labels, are distinct (a repetition would turn a diagonal e into a foreign e). Apply (62.2) to each shore's own iid marginal with cap 2D mu; with probability 1-o(1) their homogeneous numbers are <=2T^2+2. There is a true matched array contradicting c n^delta>2T^2+2. Hence m>=1/(64n^2)>=1/(256 T^(2k))>=T^(-C) eventually. This is a fixed bank calculation. If E is an extra arbitrary pair mask rather than all required-sign arcs on the reached cells, its omitted e-arcs must be charged before using this matching argument; no mask-to-sign inference is permitted. QED.

The fixed-H matching certificate remains unavailable in general; in particular consult R41 universal-role atom barrier §2. This theorem cannot assume it as a hidden consequence of absence of H.

## 3. Amplify a uniform weak gate to half-mass on the same banks

Assume G(C) for the applicable full required sign and every actual trimmed pair, and assume no strict score contradiction occurs on the owner. For sigma,tau<=D mu as above there is a real sublaw of mass at least 1/2, unaries <=sigma,tau, with enlarged entry cap

    4 (2pD)^C sigma_x tau_y/max(w_x,w_y).                  (62.3)

Proof: consider any cut in the enlarged network. If the paid unary bill u>=1/2 it is sufficient. Otherwise a true weak-law restriction survives with mass >=1-u>1/2. Normalize; its measured priors sigma',tau' are <=2sigma,2tau, so G(C) applies to these actual residual banks with density <=2D. Its native mass is <= the sum of residual native tariffs for those priors, bounded by four times the original residual unit arc bill. Hence that last bill is >=(2pD)^(-C)/4. After the enlargement it costs >=1. Every cut pays at least 1/2. Maxflow on the actual enlarged network gives the claim, with no assumption that a particular existing weak law can be retained. Additional projection caps on this weak pair are not asserted: they will be handled in the real separator reconstruction below.

This amplification matters because the guarantee (pD)^(-C) itself can be superpolynomial in p on an old atom grade. The extra factor is applied to ARC tariffs, not taken as a mass loss, so a fixed fraction is kept at each grade.

## 4. All roles from G(C), with arbitrary atom grades

Work on one original hard owner in the R35 regime, w_x>=K m_x^s in either sign, K=e^(-xi)p^(-xi), M=max m_x<=p^(-(1-o(1))/s). Let h>=2 fixed and L<=p^A, A,d>=0 fixed. There is one probability P on actual legal full h-tuples in fixed disjoint banks with all proper nonempty projection caps

    P_J(z) <= L prod_{j in J} m_{z_j}^(1-ds).

The separator may be empty; its product is then one. All bits among roles already in a record are true. Suppose for every possible finest role X (minimum old atom of the record, ties settled once) one can choose a second role Y distinct from X for which G(C) applies at every reached fixed separator of the other h-2 labels, to the actual cofibers and all their subsequent real subbank restrictions. If the X-Y pair has no tested sign, use the product law instead of (62.3); no gate is needed for it. It suffices to have a single such fixed ordered role pair on at least 1/h of P. The gate may use an either-shore certificate from §2; it need not use the finer shore. We make NO assertion that this choice of partner exists for every fixed H without G(C).

**Theorem 62.2.** Under this gate hypothesis, either a strict original optimizer contradiction occurs, or there is a real sublaw of mass at least 1/(8h) on the SAME fixed banks with all nonempty projections (INCLUDING FULL) bounded by

    p^D0 prod m_{z_j}^(1-D1 s),                              (62.4)
    E = d(h-1)+1,
    D1 = max(d, 1+(C+1)E),
    D0 = C+(C+2)A+4

eventually, with fixed constants h,d,A,C (enlarge D0 by a fixed constant if necessary for the normalization conventions). No comparable log-atom grades, bounded xi log p, or ordinary target-bank width is needed.

Proof. Keep the P-records of one chosen ordered pair with X finest of mass >=1/h. Let beta(b) be their retained marginal on the actual separator b. Delete separators with beta(b)<(2h)^(-1) prod_{z in b}m_z; their total mass <=1/(2h), since the sum of the separator products is at most one on the original disjoint banks. Retain the same measured marginal beta. At each surviving b the conditional pair law q is real in its two literal cofibers. Grade X by
    a_j = M exp(-j/s),   a_j exp(-1/s)<m_x<=a_j, j=0,1,...
(with a fixed endpoint convention). Let gamma_a be the conditional mass of this grade. Discard grades gamma_a<a^s; the total conditional loss is <=M^s/(1-e^-1)=o(1), uniformly over b. KEEP ALL other grades rather than select one whose mass could be negligible.

For a retained grade a, normalize q there. Its unaries sigma_a,tau_a obey, for z on either shore,
    sigma_a(z) or tau_a(z) <= 2h L gamma_a^(-1) m_z
                         * m_z^(-ds) prod_{v in b}m_v^(-ds)
                       <= D(a) m_z,
    D(a)=2h exp(d(h-1)) L a^(-E s).                        (62.5)
Indeed by the old proper projection omitting the other role, divide the corresponding actual face mass by beta gamma_a. Every retained label including all separator labels has atom >=a exp(-1/s), since X was finest on the protected records. We used the LOWER atom bound on all these labels to get ordinary D(a)-domination, not relative comparability of their logarithms. The new actual pair stocks are the supports of these measured unaries; they obey the fixed separator signs. If the gate rewirings fail to preserve finest ordering between X and Y, that is harmless: finest ordering was used only for the input domination, X stays on its grade, and the final pattern does not prescribe an ordering by atom sizes.

Apply §3 to these actual grade stocks (or its free-pair variant) to obtain F_a of mass >=1/2 with its two measured unary ceilings and (62.3). Using w_x>=K m_x^s and m_x<=a, the entry bound is
    F_a(x,y) <= 4 (2p)^C D(a)^(C+1) K^-1 m_x^(1-s) tau_a(y)
             <= const p^[C+A(C+1)+2] m_x^[1-(1+(C+1)E)s] tau_a(y).
Here K^-1<=p^2 eventually and a^(-s)<=m_x^(-s). Fixed constants may be absorbed by an extra p factor for large p. If C chosen nonnegative, the same bound covers the free-pair product. Unlike an output proportional to (pD(a))^-C, this law keeps constant mass on each arbitrarily fine grade.

Restore the record by multiplying F_a by beta(b) gamma_a on each actual b,a, then integrating over all retained b,a. New total mass >=(1/(2h))(1-o(1))/2 >=1/(8h). It has every required sign and distinctness. Any projection missing X or Y is dominated by the corresponding original proper face, because grade flows obey both measured unaries; projections missing both likewise. For a projection containing x,y and any subset of separator roles: a is uniquely determined by the output x and the cap above pulls out the fixed power of m_x. Sum the remaining term beta gamma_a tau_a(y) over omitted separators (and if useful over all grades, which only increases it). It is bounded by the original proper face omitting X, with exactly the retained y and separator labels. Thus the remaining factor is <=L times their old atom powers. Absorb constants into D0 as in the statement, and use D1>=d. This proves (62.4) for ALL projections in one real output law. QED.

This is a fixed-height single rearrangement, not an iteration multiplying conditional likelihoods of arbitrary externally pinned prefixes. More generally if one starts with a subprobability of inverse-polynomial mass, normalize it by increasing A by that mass exponent, then scale back; the proof preserves inverse-polynomial total mass with the same finite exponent changes. The proof starts with a real common full record law and proper caps; it cannot construct that law from inconsistent face laws.

## 5. Exact open gate after this reduction

The missing statement is G(C) on the actual reached two-bank cofibers for arbitrary fixed H (and their actual mincut trims), with exponent independent of D. The proof above converts that one gate into all-role atom-power replay in the presence of the stipulated true record law, even at extremely separated atom grades. A theorem restricted to D<=p^A for one fixed A is insufficient: conditional D(a) in (62.5) can be superpolynomial. One may prove a weaker version just for the measured grade priors and their real trims, provided it has the same uniform polynomial dependence. The first open implication is thus a concrete quantitative two-bank theorem, not an additional grade-comparability assumption. The either-shore matching certificate closes this gate only where verified independently of the conjecture; general fixed H remains OPEN. Other induced-composition prerequisites, especially existence of the initial legal common law, are unchanged.
