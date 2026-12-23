# Round 76 — Two-sided native motif expansion without comparable atom ages

**PARTIAL / Narrow-role width OPEN.** R75 replaced one end of a funded opposite-sign interface by a fixed smaller induced type with full projection caps. This round replaces BOTH ends by arbitrary fixed EH-certified motifs on their original banks, with every cross bit equal to the supplied literal sign, collective original unary budgets and all physical atom-power projections (including full record). In particular no common atom grade of the two ends is required. The asymmetric strengthening in section 5 removes the receiver atom buffer for the actual mass-efficient R74 exit uniformly over D. The construction uses the original radius fingerprint, not a bound on the number of fine grades. It does NOT force a native interface on a previously cold designated cut or arbitrary mixed foreign signs. For prime H this uniform cross-sign composition generally is not itself H.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 52070bb6bd965292b14b60493b845f531cc34bc9; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R62.1–2 (original atom-or-open-row sampling fingerprint), R68/70/74 for small-atom funded exit, R75 for one-sided contrast. No reliance on a global EO/H-free regularity theorem or on EH of the actual minimal absent H.

## 1. Statement

On one actual hard owner use original probability m>0, stable/clique weights u,v, price W for the supplied sign, both original budgets one, W>=K m^s, K=e^-xi p^-xi, p->infinity, s,xi,lambda=s/xi->0. Assume the original radius floor (62.1) on every actual induced nonempty set. Let F_1,F_2 be fixed nonempty labeled motifs, sizes h_1,h_2; assume their verified relative EH bounds c_i n^delta_i on F_i-free induced members of the original class. For example these are proper types in the previously stabilized minimal-absent-type setup when their EH bounds are actually supplied. Write h=h_1+h_2.

Let X,Y be genuinely disjoint fixed banks with a real native law b of mass g>=c_*/D, D>=1, c_*>0 fixed:
    b_X<=m|X, b_Y<=m|Y,
    b(x,y)<=m_x m_y/max(W_x,W_y),
    supp b lies in the actual supplied sign relation E.
A mask of the actual sign is permitted: every desired cross pair will lie in supp b itself, not just in E. Assume all labels in the supported banks have m_x<=a_max with
    a_max <= C_* (pD)^(-L_*),
where C_* is fixed and L_* is sufficiently large depending only on the two motifs and their EH bounds (explicit below). Section 5 removes the both-end buffer under the mass-efficiency condition actually supplied by R74, using only tiny source atoms and the global hard receiver atom bound.

**Theorem.** There is a genuine sublaw P on injective labeled copies of F_1 on X and F_2 on Y with every cross pair in supp b, such that
    |P| >= g/[32(2^h-1)],
    sum_{i in F_1} P_i(x) <= b_X(x),
    sum_{j in F_2} P_j(y) <= b_Y(y),                       (76.1)
and for every nonempty subset I of all roles, including the full record,
    P_I(x_I) <= (pD)^C prod_{i in I} m_{x_i}^{1-d_* s}.    (76.2)
Here C,d_*,L_* are fixed. The law preserves the original physical banks and all prescribed within-motif and uniform cross signs. There is NO assertion that each cross pair separately inherits the exact old unit native cap (its full atom-power cap is proved), or that any extra mixed sign holds. The bounds are polynomial in density pD, not p alone for arbitrary D.

## 2. Grade division on the coarser endpoint ONLY

Partition pairs of b into two orientations according to which endpoint has the larger old atom; assign ties deterministically. Keep one orientation with mass >=g/2, but retain the prescribed motif on its original bank. Call the coarser role bank X_c and its motif F_c, and the finer bank Y_f with F_f. They may exchange names X,Y, not physical identity.

Grade only the actual coarser endpoint by
    a_j=a_max exp(-j/s),   a_j exp(-1/s)<m_x<=a_j.
Let beta_a be its real pair mass at grade a. Discard grades beta_a<g a^s/16. Total loss <=g/[16(1-e^-1)]<g/8, so the retained weight sum is >=3g/8. All endpoint labels within a retained grade pair law have m<=a, and the coarse endpoint has m_x>a exp(-1/s). No grading or mass loss for the finer endpoint, which may have unbounded log-age relative to the coarse one.

Let sigma,tau be the exact normalized marginals of this retained grade pair law, of mass beta_a before normalization. They are <=m/beta_a. Put
    D_a=64/(g a^s),    T_a=pD_a.
Then both priors are <=D_a m/4. We shall find a fixed mass of the desired two-motif records relative to these same grade priors, then restore beta_a.

## 3. Robust actual sampling at each grade

The following proof works after arbitrary unary deletions of total sigma+tau mass <1/8. Such deletions remove <beta_a/8 of the actual input law. Additionally remove x with sigma(x)<m_x/8 and y with tau(y)<m_y/8; their total normalized unary mass is <=1/4. Let sigma',tau' be the separately normalized restrictions to survivors. They are <=2 sigma,2 tau pointwise, hence <=D_a m. The remaining real grade pair law has mass >=beta_a/2. For every remaining actual supported pair,
    b_grade(x,y) <= m_x m_y/max(W_x,W_y)
                 <= 64 e K^-1 a^-s sigma(x)tau(y).
Here W_x>=K m_x^s>K a^s/e uses the coarser grade, regardless of the finer age. Thus the product probability of the actual relation supp b_grade under sigma' times tau' is at least
    beta_a K a^s/(128e) >= g K a^(2s)/(2048e).
For sufficiently large p with K>=p^-2 this exceeds T_a^-4 uniformly. The only deletions used are from actual measured supports. The fact that the product pair law may use pairs not sampled by the original coupling is harmless: every surviving tested edge is restricted to supp b_grade.

Here is an explicit choice of constants for a sample. Put delta_min=min(delta_1,delta_2), h_max=max(h_1,h_2). Take an integer B>max(4,4/delta_min), t=2h_max+2, and an integer k>max(12, B+5t+3) large enough that
    k(h_max-t)+Bt < k-5t-3 .
Such k exists since h_max<t. Let n=ceil(T_a^k). The original R62.2 fingerprint, applied separately to the two actual iid n-samples with priors <=D_a m, gives with probability 1-o(1) homogeneous numbers of their distinct-label induced samples <=2T_a^2+2, uniformly for all D_a>=1. This needs lambda sufficiently small depending only on k, not atom age. For completeness its encoding stops at mass (D_a n^3)^-1 by repeatedly recording a selected largest-atom or open-conflict-row vertex and deleting its atom/neighborhood; there are <=T_a^2 recorded positions eventually and the remaining sampled labels hit the stopped stock with probability <=n^-3. R62's bound is the one invoked.

All labels are distinct within each sample with probability 1-o(1) as well. Indeed each sampled atom has probability <=D_a a, and the total two-sided collision probability is <=n^2 D_a a
    <= C (p/g)^(2k) g^-1 a^(1-(2k+1)s)
    <= C' (pD)^(2k+1) a^(3/4)
eventually for s<=1/[4(2k+1)]. Choose L_*=8(k+2), for example, so the bound tends to zero uniformly in D. Banks disjoint excludes cross-sample repetition. This explicit buffer is stronger than merely having each atom <a fixed inverse power p; it is used only here.

The sampled true cross density is >=T_a^-5 with probability 1-o(1). In fact its mean is >=T_a^-4, and its variance is at most 2/n because indicators of pairs with disjoint sample positions are independent and every shared-position covariance has absolute value <=1. Chebyshev at half the mean gives failure <=8 T_a^8/n=o(1). For large T_a, half T_a^-4>=T_a^-5.

On a sample with these three properties, every subset of >=ceil(T_a^B) labels on its own bank contains the indicated motif: failure would give a homogeneous subset of size >=c_i (T_a^B)^delta_i>2T_a^2+2. No EH assertion on the full owner is used.

**Finite dependent choice on the two actual sampled banks.** Write l=ceil(T_a^B). Independently sample t labels uniformly with replacement from the fine sample of size n. Their common actual neighbor set U in the coarse sample has expected cardinality >=n T_a^-5t by Jensen applied to normalized degrees in the literal relation. Call an h_c-set of coarse labels bad if its common actual fine neighborhood has <l labels. The expected number of bad sets wholly in U is <=n^{h_c}(l/n)^t. The latter is O(T_a^{k(h_max-t)+Bt})=o(n T_a^-5t). Some U therefore has |U|-#bad sets >=(1/2)n T_a^-5t>l. Remove one real coarse vertex for every bad set still contained in U. The survivor has >=l labels and contains an actual F_c copy; its actual common fine neighborhood has >=l labels and hence an actual F_f copy. This is a true joint pair of motifs with all cross bits via supp b_grade. No induced minors, graph-bit independence, or arbitrary between-bank completion. The outer sample law consequently contains a desired full configuration with probability >3/4 eventually, uniformly after the stated small unary deletions.

## 4. Simultaneous all-projection packing, at constant grade mass

On each retained grade define an LP on all true labeled joined motif records. One shared unary resource per X_c label of capacity sigma_x counts its total occurrence across all h_c roles; one per Y_f with tau_y similarly. For every subset I of at least two role positions and actual projected tuple impose a resource ceiling
    2^h n^{|I|} prod_{i in I} rho_i(x_i),
where rho_i is its original measured grade prior sigma or tau. Full projection included. There are exactly at most L_h=2^h-1 resources per legal record.

If an optimal dual cover had cost <1/(8 L_h), select each resource with price >=1/L_h. Every genuine full record is covered, total selected ceiling bill <1/8. Delete the selected physical unary labels (sum normalized widths <1/8) and perform the additional marginal trim in section 3. Sample n labels on each remaining real bank as above. For any selected higher projection, the probability of its ordered labels appearing at some specified-by-existence distinct sample positions is <=2^{|I|} n^{|I|} prod rho_i: conditioning each bank changed its prior by at most factor 2. Sum over all selected projections, even full ones; union probability <1/8. Section 3 guarantees with probability >3/4 a true joined motif record. Therefore some sample contains a true record avoiding all selected higher projections and all selected unary labels, contradiction to the cover. Finite LP duality gives mass >=1/(8 L_h) per grade. This is a proof of joint projection capacity, not just existence of a sample or separate marginal laws.

Restore each grade weight beta_a and sum. Mass >=3g/(64 L_h)>=g/(32 L_h). Summing collective unary ceilings over the actual grade laws gives exactly (76.1), since every beta_a sigma and beta_a tau is the true input grade marginal and grades form disjoint events in the original b law. All signs, labels and banks remain fixed.

For a nonempty projection with r roles and fixed labels, use n<=2 T_a^k, beta_a>=g a^s/16 and rho_i<=m_i/beta_a. For r>=2,
    P_{a,I} <= beta_a 2^h (2 T_a^k)^r beta_a^-r prod m_i
            <= beta_a C_0 (p/g)^(kr) g^-r
                              a^(-(k+1)rs) prod m_i
            <= beta_a C_0 (p/g)^(kr) g^-r
                              prod m_i^(1-(k+1)s).
Because *every* retained output label is in the measured input grade marginal support, every m_i<=a, even if none of the coarse roles appears in the projection. Thus we can retain beta_a and sum <=1 over arbitrarily many grades without paying a grade-count factor. For r=1 collective exact unaries suffice. Take d_*=k+1 and C fixed large enough (e.g. C=(k+2)h+5 after absorbing fixed c_*, constants for large pD). This proves (76.2) with no comparable log-age assumption. QED.

## 5. Asymmetric strengthening: remove the receiver buffer for a mass-efficient exit

The both-side small-atom assumption in section 1 can be REMOVED in the situation actually furnished by R74. Suppose X is a designated narrow source with alpha=m(X)<=C_g g, C_g fixed, and max_{x in X}m_x<=A=C_* (pD)^(-L_*), while the receiver Y only obeys the global hard M=p^(-omega(1)) in p (no relation to D). Assume the same original native law and floors. Then (76.1)–(76.2) still hold, with enlarged fixed exponents (take L_*=16(k+2), d_*=2(k+1), and C=(3k+5)h+10). This is a true density-uniform width statement for expansion of an existing mass-efficient interface at either relative atom age.

Use exactly the original coarser-orientation split and grade weights in section 2. If the source X is coarser then both endpoints in every retained grade have m<=A and the previous proof applies. The hard case is when Y is the coarser endpoint; let its grade a be arbitrary, possibly MUCH larger than A. For this grade write sigma for the normalized fine SOURCE prior, tau for the coarse RECEIVER prior. From the original global native cap,
    b_Y^a(y) <= alpha m_y/W_y <= alpha K^-1 m_y^(1-s).
Since beta_a>=g a^s/16 and alpha<=C_g g, this gives
    tau_y <= 16 C_g K^-1 a^-s m_y^(1-s)
          <= 16 e C_g K^-1 a^-2s m_y
on the genuine coarse grade. In particular its normalized density does not depend on g^-1 or D. The fine prior still obeys sigma<=16/(g a^s) m. Choose the asymmetric ordinary density bounds
    D_c=64e C_g K^-1 a^-2s,  D_f=D_c/g,
    T_c=p D_c,  T_f=p D_f>=T_c.
After any selected unary deletions with measured total mass <1/8, trim coarse labels with tau_y<m_y/8 and fine labels with sigma_x<m_x/(8 alpha). These cost at most 1/4 of the normalized pair mass, because the fine bank has original total mass <=alpha. Normalize separately. Actual priors are <=D_c m and <=D_f m, respectively, and the actual remaining grade law has mass >=beta_a/2. For its supported literal pairs
    b_grade(x,y) <=64e alpha K^-1 a^-s sigma_x tau_y .
Consequently the tested product density between the normalized survivors is at least
    beta_a K a^s/(128e alpha) >= K a^(2s)/(2048e C_g)
    >= T_c^-4
for all sufficiently large p. The crucial original g^{-1} cancels against the actual source mass alpha in this inequality; it does not enter the coarse sample complexity.

Take n_c=ceil(T_c^k), n_f=ceil(T_f^k) with the SAME constants B,t,k from section 3. Apply the genuine R62 fingerprint independently with D_c and D_f. The fine and coarse distinct-label hom bounds are <=2T_f^2+2 and <=2T_c^2+2 respectively. Collision probabilities tend to zero uniformly in D:
    n_c^2 max tau' <= C p^(2k) K^(-(2k+1)) a^(1-(4k+2)s)=o(1),
since a<=M and for small s the exponent of a is >=3/4, while K^-1<=p^2. For the fine sample,
    n_f^2 max sigma' <= C (p/g)^(2k) g^-1 K^(-(2k+1))
                              min(a,A) a^(-(4k+2)s)
                      <= C' (pD)^(6k+3) A^(3/4)=o(1).
The last estimate uses s<=1/[4(4k+2)] and a two-case inequality: if a>=A, then a^(-v)A<=A^(1-v); if a<A, then a^(1-v)<=A^(1-v), for v=(4k+2)s<1. Hence no growth condition on D relative to p or on the receiver atom ages. The stronger fixed L_* suffices.

The cross density variance is <=1/n_c+1/n_f, counting shared positions even for unequal sample sizes. Its actual sampled density >=T_c^-5 with probability 1-o(1). Use the same t-random-receiver DRC now with l_c=ceil(T_c^B), l_f=ceil(T_f^B). Good coarse common set expectation >=n_c T_c^-5t; bad h_c-sets with <l_f fine neighbors have expected number <=n_c^{h_c}(l_f/n_f)^t. Since T_f>=T_c and B<k, this is <=O(T_c^{k(h_max-t)+Bt}), negligible by our fixed choice of k. Delete one genuine coarse label per bad set; obtain >=l_c coarse labels and then an actual coarse F_c copy with >=l_f common fine labels, which yield the actual finer F_f copy. Both motifs and all cross signs are literal. Thus section 3's success probability remains >3/4 under all small unary deletions even at arbitrarily unequal ages.

Use the same seven-or-more resource LP (all projections, shared unaries) from section 4, with higher ceiling 2^h times the product of n_c or n_f appropriate to the selected positions times the product of their exact grade priors. The same covering proof works word-for-word, since an ordered projected tuple can be tested at at most the product of the relevant sample sizes many distinct position choices. It gives constant grade mass and exact collective input unaries. To account for any projection use n_c<=n_f<=2 (pD_f)^k and both input grade priors <=D_f m. Its cap is at most
    beta_a 2^h (2p^k D_f^(k+1))^r prod m_i
      <= beta_a C_0 (p^k K^(-(k+1)) g^(-(k+1)))^r
                           a^(-2(k+1)rs) prod m_i
      <= beta_a (pD)^C prod m_i^(1-2(k+1)s).
Again every output label is in the actual supported grade banks, so m_i<=a, and summing beta_a eliminates any grade-count loss even for projections with no coarse coordinates. Using K^-1<=p^2 and g^-1<=D/c_* permits the stated fixed C. This proves the strengthening.

### Application

The R74 actual disjoint splitting produced mass at least q/14336 (with q>=1/(8D)); the actual source stock is contained in the original marked cells of total old mass q. Restrict to one original designated source bank contributing at least half the sublaw: g>=q/28672>=1/(229376D) and alpha<=q<=28672 g. Its opposite-sign receiver bank only has the global hard M buffer. Increase the initial assumed cold threshold to T^(-2L_*-2), T=pD, so the R68 cell bound 12 sqrt(native mass) is at most 12 T^-L_*. R70 and R74 estimates remain valid since this is a stronger cold hypothesis. Section 5 now applies uniformly over ALL D>=1. Thus the real R74 exit can be expanded into ANY TWO fixed EH-certified motifs on its actual banks, maintaining polynomial full projection width and exact collective original unaries, without a second atom buffer or a comparison of ages. This includes mixed atom grades inside the fine motif; no grading of it occurs.

## 6. Precise limitations

The symmetric lemma by itself would require a receiver buffer not available uniformly in D. Section 5 removes it only by exploiting the actual mass-efficiency alpha<=C_g g of the R74 exit and the old native price formula. For a general warm law not known mass-efficient, that refinement must not be used. For example arbitrary externally pinned singleton receiver banks cannot be expanded to multi-vertex motifs just because one allowed pair exists.

Even on this fully funded expanded exit, a uniform-sign join/disjoint union of two EH-certified proper types generally cannot represent an arbitrary prime forbidden H. And the exit is not the previously designated cold bank. We proved two-sided genuine narrow-role expansion of an existing paid native interface, including actual all-projective full width, not extraction of that interface from full optimality. The exact first missing implication stays the density-uniform G(C) on the original designated cofibers or a strict original comparison. This result can be used after that gate, or on its genuinely supplied opposite exits, but cannot replace it.

Verification: coordinator checked all grade/trim/LP and fingerprint hypotheses. Finite audit in experiments/check-dot3-round76.js checks 800 actual dependent-choice cases (229 nonvacuous lower bounds, 781 literal K22 records), 100 low-cover sample checks on actual joined motifs, 15000 symmetric and 15000 asymmetric density/atom-cap exponent calculations. No independent worker or Lean this scheduled round. No claim of full EH or closed narrow-role width.
