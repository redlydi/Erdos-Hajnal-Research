# R259 — robust bounded-length compression and original-price gates for arbitrary fixed crowns

Parent a2d606228d6c63905e461bc27bceb227789080f3. **PROVED general finite compression / paid arbitrary fixed-size rooted crowns at measured moderate original prices; PARTIAL for all-age NRW / pinned SO / CC / EH.** Induction supplied by independent actual GPT-6.2 MAX worker r258_crown_audit after R258 final audit; fresh independent worker r259_robust_induction_audit checks generalization. Original R35 LOG only. Other heads Dot1 c400126c55e288503d887fb9cdd28a1b79c0a72a, Dot2 23765fb5a7fe8cd11364e4965eec524a3af16c40, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No Lean.

## 1. Robust finite test compression

Take any finite set of actual tester labels with a finite nonnegative measure ν of arbitrary total (no normalization required). Each actual row r partitions tester labels into P_r (clean positive), N_r (clean negative), M_r (marked; a true sign not usable as a clean one). Assume ν(M_r)<=δ for every row. Exclude a CLEAN negative identity of size d+1: d+1 distinct tester labels y_i and row labels r_i, with y_i∈N_ri and y_j∈P_ri for all j!=i. This is the cross crown K_{d+1,d+1} minus a matching, with BOTH colors real, not an ordinary zero in an erased red matrix.

Let b_d=d(d+1)/2, L_d=4^d(d+1)!, eta>0 and δ<=eta/L_d. There exists a randomized ordered test list g of length at most b_d such that every row r positive-clean on ALL entries of g has ν(N_r)<=eta. Each output list (tag its length, allow repetitions as internal sampling bookkeeping) has pointwise probability

    Pr[g=(y_1,...,y_l)] <= C_{d,eta} prod_{i=1}^l ν(y_i),
    C_{d,eta}=2^d(d+1)! max(1,L_d/eta)^{b_d}.                 (259.1)

Constant independent of the total mass ν or absolute min atom. The conclusion is a bound on missed NEGATIVE measure for the surviving rows, not exact intersection compression in the ternary domain. Hence diagonal-mark example in R258c §4 (where exact generator length is unbounded) is not contradicted.

### Induction proof

For d=0 the forbidden size-one negative identity means no row has a clean negative, so empty list. Similarly if B={r:ν(N_r)>eta} empty, return empty. Otherwise choose r0∈B minimizing ν(N_r); T=N_r0, ν(T)>eta. Put a=1/[2(d+1)]. Type-1 bad rows B1 are those with ν(N_r\T)<=a eta. By minimality, ν(T\N_r)<=a eta: subtract the two intersection formulas and use ν(N_r)>=ν(T). An independently drawn tester of normalized ν|T is thus clean-negative for every fixed type-1 row with probability >=1-a. This uses the genuine N_r, not a row containing marked states.

Draw d iid T-testers, conditioning on killing ALL type-1 rows, where a row is killed iff it is NOT clean-positive on all of the d testers. The success probability of this event is at least 1/(d+1)-a=a. To prove this without assuming row-sampling independence, draw d+1 iid testers first. For each position i, examine only the d other testers. If they fail to kill all B1, choose a canonical surviving independent-of-test-i row r_i∈B1 (fixed rule; depends only on other tests). Conditional on those d testers, if such row exists its own fresh tester is clean-negative with probability >=1-a. If all d+1 positions had a surviving r_i, and each own test was clean-negative, the original off-diagonal clean-positive and diagonal clean-negative conditions would give the forbidden clean identity. Rows/test labels automatically distinct when d+1>=2 (the opposite bits rule out equal characters). The union bound and exchangeability give

    1 <= (d+1) Pr[all B1 killed by d] + (d+1)a.

Thus the conditional d-block has pointwise density <=2(d+1) eta^-d prod ν(y_i), valid even when no B1 at all.

All remaining original bad rows r survive clean-positive on the entire d-block. They are type 2, so ν(N_r\T)>a eta. Since M_r0 has ν mass<=δ and P_r0 is the third part outside T, ν(N_r∩P_r0)>a eta-δ>=eta' with eta'=eta/[4(d+1)]. Restrict the tester measure to ν'=ν|P_r0 and candidate rows to just these remaining original bad rows; marked row mass remains <=δ<=eta'/L_{d-1}. This restricted actual relation has NO clean identity of size d. Otherwise add r0 as a row and the first already drawn T-tester y* as the new test: y* is a true clean negative at r0; it is clean positive for each surviving row; all new internal testers are in P_r0. This respects actual distinct identities (y* outside P_r0, r0 killed by its own negative first test) and yields forbidden size d+1.

Apply induction on d-1 to that actual restricted measure and rows. Since all retained bad rows have ν'(N'_r)>eta', the recursive certificate kills all of them. Concatenate the d-block and that certificate. Length <=d+b_{d-1}=b_d. At each recursive level the threshold is >=eta/L_d, and conditioning cost <=2(j+1) at level j. A given stopped tagged list has deterministic block sizes according to d and stopping. Its successive conditional pointwise bounds multiply by the actual tower rule, not assumption of independence across levels. Since ν'≤ν, the product coefficient is bounded by the stated C_{d,eta}, also for the empty list or early stop. This proves (259.1). For purposes where tests must be distinct, simply take support of the list; its set imposes the same signs. When retaining pointwise list caps use ordered lists with repetitions and their tag; sum_{list length l} prod ν when ν is a probability or subprobability <=1, including repeated positions. No inference of physical distinctness from the sampling list; physical identities were separately verified in every forbidden matrix witness.

## 2. Original R35 direct consequence with robust cross masks: q-rooted arbitrary crown

Use original R35, real nearwhole source X with m(V\X)<=O(p^-c), disjoint fixed broad Q. Fix k=d+1>=2. Output is k actual distinct test vertices x_i∈X, k+1 distinct donor vertices q,r_1,...,r_k∈Q, with ALL x_i q red, all x_i r_i blue, all x_i r_j red for i!=j. ALL internal shore bits free. In particular k=3 gives literal 3 two-positive pairwise words on r_1,r_2,r_3 and common full-positive COLUMN q. It contains cross 111/110/101 on actual q,r_1,r_2 and x_1,x_2,x_3. This isn't the general H pattern. The extra q is a real label, not a dummy common row. Bare crown (without the added donor) follows by projection.

Write a=min(c,1). Fix any 0<A<a/b_d. If Y={q∈Q:u_q>=p^{-A/s}} on original stable prices has inverse-polynomial old mass, then there exists an actual law of the specified rooted crowns with ALL donors in Y, old total mass >=c_k m(Y), aggregate old label caps m and (BOTH signs) all k(k+1) CROSS-pair caps γ(x,r)=m_x m_r/max(u_x,u_r). Here c_k>0 is a sufficiently small fixed constant depending on k only. It also holds with the actual old atom criterion m_q>=p^{-A'/s²}, A'<a/b_d, by the original u>=K m^s and small fixed slack. No all-face AP or within-shore mask guarantee for this new output yet.

### Proof using exact original CP04 comparison

Finite packing variables on the specified actual legal rooted crowns. If optimum<c_k m(Y), mark dual prices >=1/R for R=2k+1+k(k+1), the resource count. Total actual label mass + old cross mask γ capacity <R c_k m(Y). Remove marked labels, keeping actual X0 nearwhole and Y0 still broad. Choose eta=1/16, δ0<=eta/(10 L_d) fixed; require also eta+2δ0<1/8. Trim donors q whose ORIGINAL cross marked row sum over X0, sum_{marked xq}m_x/max(u_x,u_q)>δ0. Their old mass <=R c_k m(Y)/δ0. For example c_k=δ0/(100R) suffices for these trims. Now each remaining q's conditional marked cost ≤δ0 at its own price. Let S_q⊂X0 be true clean-positive neighbors. Drop donors with d_q(S_q)=sum_{x∈S_q}m_x/max(u_x,u_q)<c0=1/16. Their actual original d(q,X0)<=c0+δ0, hence old mass p^-omega by the original nearwhole CP04 veto (257.1) / quantitative (258c.5). Thus the remaining good actual bank D retains a constant fraction of broad Y.

For each q∈D, use §1 with tester set S_q and ν=m_x/max(u_x,u_q) there. Candidate rows r∈D with u_r<=u_q; their ν-marked mass ≤δ0 by same endpoint max denominator and original row trim. If a clean negative identity of size k arose on S_q, q itself (all S_q true CLEAN-positive) is different from any negative-diagonal donor, and appending q gives a legal clean rooted crown in actual X0,D. This would evade all marked labels and cross states, impossible by dual cover. Thus §1 applies. Let g be its certificate list. Among ALL good donors in D with clean positives on g choose the minimum original u-price one r_g, tie break fixed. This is independent of q, because the good bank and literal tester list are fixed. q itself eligible, so u_rg<=u_q and it was a valid candidate in the compression proof. From (259.1), any true negative of r_g in S_q not clean-negative must be marked, which costs ≤δ0 under ν. The actual original q-positive states omitted from S_q were q's marked reds with d-cost ≤δ0. Therefore for each selected real q,g,

    d(q, X0\N_X0(r_g)) <= eta+2δ0.                         (259.2)

No discarded red used as a blue. All reps are literal original donors. This is a containment guarantee, not an asserted exact common domain.

For each certificate tag/list g, let D_g be actual q with positive selector probability for that list. Put U=X0\N(r_g), genuine nearwhole because original red row <=1/p. All q∈D_g satisfy (259.2), U and D_g disjoint. Original CP04 old stable packet addition/deletion at real prices then yields alpha_u(D_g)<=2eps_U, eps_U<=Ct e(1+ln(1/e))/m(U), e=m(V\U)<=O(p^-c)+1/p. Thus

    m(D_g)<=p^{-(a-o(1))/s}                                  (259.3)

uniformly, retaining maximal strength of hereditary old weighted rank floor. 

Using actual q-marginal m_q in the selector, (259.1) and u_q<=1 give

    Gamma(q,g) <= C m_q/u_q^{b_d} prod_{x∈g}m_x,
    sum_{tagged g}prod m_x<=b_d+1,
    sum_g Gamma(q,g)=m_q.

Multiply by u_q^{b_d} before summing over the certificate family to obtain the exact old price moment obstruction

    sum_{q∈D} m_q u_q^{b_d} <= C'(b_d+1) p^{-(a-o(1))/s}.   (259.4)

This does NOT require normalized Γ on a narrow bank, summing AP masses, bounded #certificates, or using the same representative for different lists. On broad D⊂Y the left side >=m(D)p^{-A b_d/s}, contradiction since A b_d<a. Hence finite cross LP mass >=c_k m(Y). This handles dual deletions of BOTH actual colors, not just removal of positive states followed by false negative inference.

## 3. Stable-source crown (all genuine negative guards among the k sources)

A stronger geometry on sources, with a=min(c/2,1/2), follows by the same robust compression on ONE actual old CP04 stable I⊂X. For fixed k≥2, broad specified Y={q∈Q:u_q>=p^{-A/s}}, A<a/b_d, output the same rooted crown law with x_1,...,x_k all in an ACTUAL independent set (their own internal edges all blue), same nine-or-more CROSS native caps, arbitrary internal donor bits. For k=3 this contains precisely the unpinned SO of R258c with negative center-marker guards through choosing a=x_1,b=x_2, center=x_3, common q, private y=r_2,z=r_1. R258c has sharper two-test exponent for that specific pattern; this section is for arbitrary fixed-size rooted crown.

Proof changes all accounted: use label/cross LP as above with the additional true source-independence condition. Let b bound total actual marks (old label + γ native) by R c_k m(Y). Remove marked labels, define X0,Y0. Draw ONE CP04 old stable packet I on X0; expected deficiency p^{-c+o(1)}, expected conflict ℓ_q=u(I∩N(q))<=2m(Nq)/m(X0)=O(1/p), expected sum m_q d_q^I(masked cross states)<=3b by its weighted inclusion. Here d_q^I(A)=sum_{x∈I∩A}u_x/max(u_x,u_q) and includes both marked colors. Markov, as in R258c §5, yields one actual I with deficiency <=p^-c/2, at most Y0 mass/8 of high-ℓ (>p^-1/2) donors, at most Y0 mass/8 with d_q^I marked>δ0, for c_k chosen even smaller e.g. δ0/(10^5 R). Drop high rows. Drop low actual clean-positive degree d_q^I(S_q)<1/16 whose true positive degree <=1/16+δ0: append actual maximal stable donor packet C to I, delete cheaper endpoints of real positives cost <=(1/16+δ0)alpha_u(C). Original budget implies alpha(C)<=const p^-c/2, so mass p^-omega by floor. Retain broad D⊂Y. S_q true unmarked positive inside I.

Use §1 on ν=u_x/max(u_x,u_q) on S_q. Same price-ordered row constraint yields exact (259.2) with d_q^I, and any prohibited identity gives a legal rooted crown on true stable source labels I (no inside-shore masking assumptions). For each generator class choose min-u r_g among good candidates sharing clean positives, thus also low actual conflict rank ell_rg<=p^-1/2. Remove TRUE I∩N(r_g), append true max stable C of D_g and pay cheaper endpoints at total old cost <=(eta+2δ0)alpha(C). Hence alpha(C)<=C(p^-c/2+p^-1/2), class mass <=p^{-(a-o(1))/s}. Selector bound (259.4) uses prod_{x∈g} u_x instead of prod m_x; sum of references <=b_d+1 because ACTUAL u(I)<=1. Price gate follows identically. NO source pair native tariff claim: source independence itself is real and imposed, but only label/cross pair dual marks were used. The rank packet may give singular within-source co-inclusion and cannot be silently assumed ordinary.

## 4. Limits

We have robust general negative identity/crown compression with arbitrary fixed d, including marked red AND marked blue and original extreme native degree unbounded. The new selector length is independent of atom ages; no sample-size-dependent dirty domain. This is a substantive generalization from exact crown-free learning and SO laminar selection, and yields genuine original-price gates for every fixed-size crown, including actual negative guards in the stable-source case. It does NOT force arbitrarily prescribed mixed incidence words, full inside-donor graph, all-face width of the crown law, root/marker histories or original J. If original u_q is super-small (<p^{-Theta(1/s)}) on every broad donor stock, then the moment (259.4) is compatible with that distribution. The full fixed forbidden H / least-support score must force a different inequality, not simply higher k. Static high-girth obstruction in R257b still lies below this price threshold. General EH OPEN.

Independent audit details to follow; no claim complete EH or Lean formalization.