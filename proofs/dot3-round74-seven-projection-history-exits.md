# Round 74 — All-projection capacity of a history-tagged native exit

**PARTIAL / Narrow-role width OPEN.** R73 pooled the opposite-sign exits without carrying the actual history-specific native ceilings. Here a single finite seven-resource packing gives a true law simultaneously paying ALL nonempty projections of (history, source label, receiver label), including original global unaries and pairs. This is stronger than merely pooling old-price exits or separately selecting a warm exit per history. It still changes the required cut and sign: it is NOT G(C) on the original designated cofibers.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 b785769f125d3470ddedda71f9c76f55f95ec900; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. No new neighboring proof. Inputs: R73 actual price packet reconstruction and R70/R66/R72 leaf budget. All capacities use the one original feasible homogeneous price W.

## 1. Seven projection resources on literal exits

Use the hypotheses and notation of R73 section 1: genuine disjoint cells C_i=G_i0 union G_i1, each compatible across its two groups for the same sign; fair fixed forward revelation order; actual posterior z_h; supported leaf laws with old-price incidence a_l<=4z_l, z_l<=2m, E z_l<=m. Write A=E|a_l|, A_M=E a_l(M).

A history tag r=(h,j) consists of the genuine prefix before revealing cell i and one of its two directions j. Set lambda_r=P(h)/2, S_r=G_ij intersect supp(z_hj), T_r=(V outside C_i) intersect supp(z_h,1-j), a_r=z_hj restricted to S_r, b_r=z_h,1-j restricted to T_r. These are unnormalized old-owner posterior submeasures. In particular S_r and T_r are disjoint actual vertex sets. Legal full records (r,x,y) have x in S_r, y in T_r and an actual incompatible sign at xy. No records are inferred from proper projections.

Let F be maximum total mass of a nonnegative law f on these literal records with the following simultaneous ceilings (sums over free indices denote true marginals of this one law):
    f_r       <= lambda_r |a_r|,
    f_x       <= m_x,
    f_y       <= m_y,
    f_rx      <= lambda_r a_r(x),
    f_ry      <= lambda_r b_r(y),
    f_xy      <= m_x m_y/max(W_x,W_y),
    f_rxy     <= lambda_r a_r(x)b_r(y)/max(W_x,W_y).
All indices refer to original labels and measured histories. The r projection ceiling sums to E z_l(M), not to the number of cells; for each x its cell is exposed once, and each tag fixes its real source group. No artificial uniform distribution over histories is introduced.

**Theorem.** Under these hypotheses

    1792 F >= [A+A_M-1]_+.                               (74.1)

Thus a single funded exit preserves all seven actual projection ceilings, without a cell-size-dependent old-price change, or a dependence on the number of histories.

## 2. Finite packing dual and selected resource cover

The packing LP has a nonnegative price for each of the seven families of resources, its objective is the sum of each price times the corresponding ceiling, and the sum of the seven prices covering each legal triple is at least one. Finite LP duality gives minimum objective F. Select every resource whose dual price is >=1/7. Every actual triple is covered, and the sum of ceilings of selected resources is at most 7F. In particular we need neither pairwise feasible projections nor a guessed joint law. Zero-ceiling resources can be omitted from the primal support and selected freely if needed; the proof remains valid.

Denote capacity sums for the selected global x/y resources by U, for the selected tag r resources by J, for selected rx and ry resources by Ls,Lt, for selected global xy resources by E, and selected full rxy resources by E_loc. The cover satisfies
    U+J+Ls+Lt+E+E_loc <=7F.

## 3. Replay against the full cover, using actual old-price packets

As in R73, delete the union of all globally charged x/y labels once at the leaves. This costs <=4U in the leaf total price and <=4U in its marked part. Write pruned baselines A',A'_M. Build parent laws bottom-up, independently sample its two already reconstructed actual child packets, choose j with probability 1/2, retain receiver packet and try to insert the source mark trace. The following repairs take place before outputting the actual homogeneous parent packet:

(a) If tag r is selected, remove the entire added trace. This costs expected old price <=4 |a_r| conditional on tag, because the current source cell has not yet been merged. Otherwise remove the selected rx marks from the added trace and selected ry labels from the receiver exterior. Their conditional costs are <=4 a_r(x) and <=8 b_r(y), respectively. These are actual label removals, not deletion of abstract triples.

(b) Remaining true incompatible pairs between added trace and receiver exterior must be covered by a selected xy or rxy resource, because all other covering resources have already been handled. Delete the cheaper actual endpoint of each surviving conflict, counting a vertex only once per repair. For a full local pair the expected smaller OLD weight is <=32 a_r(x)b_r(y)/max(W_x,W_y), by deliberate independent child packet draws and the incidence bounds (4 for source, 8 for receiver). Multiply by lambda_r to obtain the aggregate invoice 32 E_loc. For a selected pooled xy resource, a fixed x determines its cell and direction. The sum of lambda_r over its possible prefixes is at most 1 (in fact at most 1/2), and a_r(x)<=2m_x, b_r(y)<=2m_y. The aggregate invoice is at most 128 E. Double coverage is harmless for these upper bounds.

No incompatible pairs inside source trace, inside receiver, or between the two current cell groups need paying, since their real signs are compatible. Removing vertices does not alter other graph bits. Every output is a genuine old-price homogeneous packet. The 4z/8z cap induction in R73 is unchanged: at a cell's unique merge its incidence can at most double, elsewhere it is just conditional averaging followed by physical deletion. This also applies if a tag is discarded entirely.

Let C=sum_h P(h) E(actual repair price at h), including deleted trace/receiver labels in (a). The above gives
    C <= 4J+4Ls+8Lt+128E+32E_loc.
Let T be the cumulative prospective inserted trace price BEFORE any repairs (including before the entire-tag deletion). Exactly as in R73 the root mass is A'+T-C<=1, and T>=A'_M-C because every marked label's incidence before its own unique merge was only averaged and possibly deleted. A deletion can lower the prospective trace price of that label at most once in the entire weighted telescope. All local tag and unary deletions are included in this same C; no extra future loss is omitted.

Therefore
    A+A_M-1 <= 8U+2C
               <=256 (U+J+Ls+Lt+E+E_loc)
               <=1792 F.
QED. This argument proves a paid joint law via the true finite seven-resource LP; independent child sampling is merely the explicit repair experiment and does not assume the law on triples exists beforehand.

## 4. Full-optimizer consequence on the ORIGINAL density scale

R73 section 2 supplies actual leaf packet laws from the R70 original comparisons with
    A>=1-R-3B,
    A_M>=q-L-R-4B-2sqrt(Bq).
Thus
    1792 F >= [q-L-2R-7B-2sqrt(Bq)]_+.                  (74.2)
In the R68/R70 cold regime q>=1/(8D), B=o(q), L=o(q), R=o(q) uniformly in D>=1, F>=q/3584 eventually. In particular this is polynomial in the ORIGINAL density D, even if each individual occupied cofiber is superpolynomially narrow.

The bookkeeping x and y labels may occur in opposite roles in different records. Split the real labels randomly into two disjoint physical banks and retain records with x in the first, y in the second. Each literal record survives with probability 1/4 since x!=y; some split retains mass >=q/14336. Every projection ceiling is preserved, including all the original local history caps. The resulting sublaw has two original-bank-support restrictions of m with masses >=q/14336, so separately normalizing the bank priors gives density at most 14336/q<=114688D. This normalization only enlarges the global native caps; it is NOT used to replace the actual history-specific ceilings. In particular an actual joint history-tagged exit is available before any re-entry. No condition is asserted on *every* history.

## 5. Exact R71 countermodel to a proposed exit-to-return implication

The R71 fixed-H graph does not merely admit a pooled opposite-sign exit: in its exact fair-mask replay regime it has F=q, the maximum permitted by the history mass ceilings, even if the exit receiver must be in the local exterior Z_i of the SAME paired gadget. This verifies why (74.1) alone cannot close the next implication.

Use the actual R71 graph before complementation, d copies, 0<q<=1/10; the star is the positive pair x_i,y_i and W=v=1/(2d) (clique compatibility). The required original cross-bank relation is the positive matching and consumes stable price u=1/4. The exit sign is negative and thus uses clique price W. No trim. At a tag r=(h,j) revealing cell i, the selected source mark x has a_r(x)=q/d and exactly six exterior nonneighbors z in Z_i, all of which are real receivers with b_r(z)=(1-q)/(9d), unchanged by every history. Put
    f(r,x,z)=lambda_r q/(6d)
on those six actual nonedges, zero elsewhere. For each tag the total is lambda_r q/d, exactly its history and source-history cap. The receiver-history cap holds since q/6 <= (1-q)/9. The full triple cap holds since
    lambda_r a_r(x)b_r(z)/W = lambda_r 2q(1-q)/(9d)
    >= lambda_r q/(6d)
for q<=1/4. For a fixed mark x, sum lambda_r over its own direction and cell prefixes is 1/2, so the global source mass is exactly q/(2d)=m_x. An exterior vertex can be a nonneighbor of at most two of the cell's marks, so its global receiver mass is <=q/(6d)<=(1-q)/(9d)=m_z. Each nonzero global pair has mass q/(12d) <=q(1-q)/(9d)=m_x m_z/W. All seven projection constraints hold simultaneously. Total mass q attains the upper ceiling sum_r lambda_r|a_r|=q.

Yet the original required-sign matching has native mass 4/d and D=2/q, and in R71's complement sparse normalization d=2^r,q=1/r one has p asymptotic to 2r and d superpolynomial in pD. H is fixed K5 in sparse orientation; swapping signs and original prices gives the same seven projection certificate. This is an exact fixed-H obstruction to inferring polynomial original required-sign return merely from fully funded history exits and exact fair-mask replay. It FAILS the hard singleton and radius inheritance and full positive score as documented in R71, and is not an EH or hard-optimizer counterexample.

## 6. Remaining obstruction

What is new relative to R72–73: not merely one warm local interface or pooled old-price native arcs, but one actual sublaw with nonreused original unary resources, pooled pair cap AND the compatible original posterior unary, pair, and total-mass caps at all populated histories. This eliminates the need to retag this particular pooled exit afterwards. The proof DOES NOT fund the original required-sign star edge or a full record containing that cold edge. A star group or exit receiver cannot be used as a replacement for a prescribed narrow role without proving that it has the required actual adjacency to every existing pinned role. No bound on history-conditional absolute width follows just from the aggregate lower bound, and section 5 proves that the R71 fixed-H example saturates even the strengthened seven-cap theorem. It does not satisfy the full original hard optimizer.

First open gate: derive, using fixed H and the full score/singleton/radius hypotheses, an original-required-sign paid law on the specific designated banks or a strict original comparison from the cold-star arrangement and its history-tagged opposite-sign exits. The theorem supplies an exit with the same original owner and all actual history caps, but not a reason that the exit returns to the designated role. Narrow-role width remains OPEN.

Finite audit in experiments/check-dot3-round74.js checks the rounded-cover replay directly with random exact physical cover choices, including nonempty local and global resource deletions: 480 cases, 1280 merges, 115218 actual packet-pair repairs, 22240 incidence/support cap checks, 83 nonvacuous generic gains. The R71 history-cap formulas are also checked in the appended audit: 3012 tags, 18072 full records and 45840 projection comparisons. The LP-duality proof itself is analytic, not inferred from computation. No Lean or independent worker in this scheduled round.
