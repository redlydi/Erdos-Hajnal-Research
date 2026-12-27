# R296b — Deterministic near-substitution quotient from actual cold native cuts (no simultaneous representative law)

**PROVED, PARTIAL.** Original R35. Combines the R295 mixed rank/entropy direction with R268b's quotient accounting and Dot2 R53's actual mincut repair. A true H-free **comparison graph** on physical cell indices is obtained by a *finite H-transversal counting test*, not by claiming all interfaces can be realized on one representative tuple. This allows deterministic row radius and measured cut capacity (including concentrated error) instead of expected raw mixed area. The forcing of a sufficiently pure partition remains open.

## 1. Actual partition and deterministic pair signs

Partition V into actual nonempty cells U_i with b_i=m(U_i), r_i=m|U_i/b_i. At least one cell nonsingleton so number k of indices <|V|. Choose a deterministic sign e_ij (red or blue) for each pair of distinct cells. This declares the adjacency of a comparison graph Q on the index set, **not an induced representative graph**. For pair i,j, define epsilon_ij as the actual maxflow in the WRONG sign (opposite e_ij) with marginals <=r_i,r_j and arc cap r_i(x) r_j(y)/max(old w_x,old w_y), where w=u if wrong sign red, v if wrong sign blue. This actual finite capacity is unchanged original price accounting. Let d_ij be normalized product ordinary wrong-sign mass.

Since old singleton price <=1, a true mincut with marked source rows, marked target columns, and residual wrong-sign capacity gives
    **d_ij <= epsilon_ij.**                             (296.2)
The marked unary costs bound all incident ordinary error, residual native area bounds residual ordinary error. Thus for any h distinct indices, independent actual representatives chosen with r_i have probability of realizing ALL these h-pair signs at least 1−sum_{i<j among them}epsilon_ij. If this sum <1 for each h-set (suffices max epsilon<1/binom(h,2)), an induced H in Q would create a literal induced H on actual distinct representatives of ONLY ITS h cells. Hence Q is genuinely H-free. No requirement or assertion that a whole k-representative tuple realizes Q. Original full least-support optimization permits this smaller true H-free comparison by the proved H-freeness, even though Q need not be an induced graph of G.

Deterministic radius: fix original sparse orientation red (or swap colors at the outset). For each i, its actual average old red row toward all other cells is <=1/p. Every Q-red j contributes b_j(1-d_ij) actual normalized old red degree to this average. Thus Q red row with prior b satisfies
    sum_{j:Qij red} b_j <=1/p + sum_{j:Qij red} b_j epsilon_ij.
If max b_i<=(1+alpha)/p and max_i sum_Qred b_j epsilon_ij<=alpha/p,
    **y_Q(b)<=(1+alpha)/p.**                            (296.3)
This is deterministic, no random representative bad-row union bound, and uses the true original row cap on actual labels.

## 2. Original rank price subsolution from actual mincuts

For each cell i let f_i^w be its genuine optimal one-rank log-price income under r_i, p_i^w local optimal price, and G_i^w=f_i^w-E_{r_i}ln old w. Independently for each involved cell draw its true saturated compatible packet with these local prices, and clip inclusion by min(1,L p_i^w(x)/w_x), L>=1. Let R_i^w be expected retained OLD rank. Exactly as in R294e:
    ln R_i^w >= -G_i^w-1/(e_math L),
    expected retained old incidence <=L r_i(x).
For a compatible index packet I of Q in this rank, union actual selected disjoint-cell packets. Wrong conflicts between different cells occur exactly on pairs having compatible quotient sign, and corresponding epsilon_ij is the appropriate real old-native wrong-sign cut. For each of these pairs choose a genuine mincut: mark its real endpoint rows/cols and leave residual wrong edges. Delete marked labels from the ONE actual union (the union of marks suffices); then remove a cheaper old-weight endpoint of each remaining actual conflict. No repeated endpoint discount: the sum of charges may overcount, but never undercounts. Expected rank cost <=L² sum epsilon_ij over these index pairs, using independent actual cell samples, old caps and distinct physical labels. The final union is actually compatible in the original graph and hence rank<=1.

Put E_w=sum_{i<j with compatible Q sign for rank w} epsilon_ij (only the corresponding wrong-sign cuts, not all signs counted twice). Thus for EVERY compatible I of Q,
    sum_{i in I} R_i^w <= 1+L² E_w.
So a_i^w=R_i^w/(1+L² E_w) are true feasible rank prices on Q, with strictly positive all coordinates. This is a feasible price test on the genuine H-free index comparison, not old weights asserted to be feasible after transferring arbitrary vertices. The exact quotient one-rank optimum f_Q^w(b) obeys

    **E_m ln old w <= sum_i b_i f_i^w + f_Q^w(b)
                              + 1/(e_math L)+ln(1+L²E_w).** (296.4)

Proof rearrange ln R lower bound, average under actual b, and test feasible a at quotient. Concentrated errors are paid by actual mincut covers, not required to have small raw native area. Optional per-compatible-index or endpoint-specific invoice can sharpen E_w, but the stated simple sum suffices for arbitrary finite k with measured total cut bill.

## 3. Exact full old score with radius receipt

Let F_i be local full fixed-prior old-R35 optimal score on actual U_i,r_i, and y_i its true conditional radius; all proper, so F_i<=0. F_Q(b)<=0 because Q itself genuinely H-free and smaller than original owner, verified in section 1. Entropy decomposes exactly H(m)=H(b)+sum_i b_i H(r_i). Sum (296.4) BOTH ranks and use their actual score expressions, deterministic radius (296.3):
    eta <= sum_i b_i F_i+F_Q(b)
            +xi[sum_i b_i ln y_i + ln(y_Q/y)]
            +2/(e_math L)+ln(1+L² E_u)+ln(1+L² E_v).
In particular with C_int=sum_i b_i ln(1/y_i)>=0,

    **eta+xi C_int <= xi ln(1+alpha)
                      +2/(e_math L)
                      +ln(1+L² E_u)+ln(1+L² E_v).**     (296.5)

A strictly negative slack is an actual contradiction at the original score, with no guessed independence of representative choices and no need margin eta polynomial. For example if the actual partition has average internal radius receipt C_int>=c>0, alpha=o(1), E_u+E_v=p^-omega(1), original xi>=p^-O(1) (true in usual hard R35), choosing L=(E_u+E_v)^-1/3 yields contradiction late. Or use a concrete measured stronger cutoff. If all pairs are typed with a superpoly-cold WRONG-sign full-AP cut at their actual normalized conditional priors (with fixed old AP caps), their old-native cut values are superpoly-small, hence the hypotheses on their sum hold for polynomially many cells. No assumption of raw wrong native area.

## 4. Potential cut-forcing use and exact gap

If one could build such a physical partition while including the exact two given role banks X,Y under test (or their actual paid trims) as distinguished cells, with every OTHER interface cold in at least one chosen wrong sign, then absence of a polynomial AP law of desired sign on X,Y would make ALL pairs typeable; the contradiction forces a paid sign on those same banks. This is a concrete global composition strategy that tolerates pairwise inconsistent representative realizability. H-freeness of Q follows from FINITE H patterns, not from arbitrary cyclic transversals, so we avoid the spurious global representative premise.

But neither arbitrary H-freeness nor a single prescribed cold cut currently gives the required pure-type exterior partition, small internal radius receipt, or polynomially paid conditional priors for very ancient cells. A partition into tiny singleton cells has no receipt and no proper quotient; a mixed exterior cannot be declared pure from the given cut. The result strengthens existing quotient necessary score tests (R268b/R283) by using actual cut minima and a deterministic verified comparison instead of raw-area averages under random representatives. It is not a universal proof or a counterexample to EH. NRW OPEN; no new agents or Lean.
