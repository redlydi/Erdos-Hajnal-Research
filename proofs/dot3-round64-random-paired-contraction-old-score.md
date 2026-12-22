# Round 64 — Small-atom paired contraction with a single original entropy bill

**PARTIAL / OPEN.** Quantitative full-optimizer obstruction to many simultaneously almost-twin physical pairs, including pairs of extremely small total original mass. A randomized actual representative contraction has a controlled sparse radius after deleting only genuinely bad cells; no log(number of vertices) penalty and no new measure optimization. A hybrid directed two-label inequality pays upward disagreements by original active deletion and downward disagreements by their exact star entropy. These are valid original-score constraints on any proposed marked matching array of R63. We cannot deduce that an arbitrary-H cold matching array has sufficiently low discrepancy entropy, so the two-bank gate remains open.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 85c5894a0e8f18e51f5908d778bc6da6ead37103; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: Dot2 R23 §2.3 exact primeness, §5 entropy quotient comparison, §5.3 active deletion; Dot2 R37 true-module randomized quotient; Dot3 R54 overlapping exterior comparison; R62–63. We do NOT rediscover exact primeness; the new ingredient is random representative radius control and explicit oriented-star discrepancy payment for approximate paired contractions. Astra R40's larger matched-path obstruction still lacks such a discrepancy bound on the actual exterior.

## 1. Old objective and true discrepancy charge

Use actual original graph G, mu=(m_x)>0, original prices u,v, eta>0 and original proper-support scores <=0 as in Astra35. Working sparse sign is positive after complementing the graph and all weights consistently if needed. Let y=1/p be original radius, so all positive open rows of mu are <=y and max atom M<=y. Write t=s+xi and pi for the original active probability. The old stationarity equation is
    log(u_x v_x)=eta+xi log y-xi+s log m_x+xi pi_x/m_x.

For one actual partition into nonempty cells C_i (singletons allowed), choose a literal representative r_i in each cell. The quotient Q=G[{r_i}] is an ACTUAL induced graph; its pushed prior gives mass c_i=mu(C_i) to r_i, not a local reoptimization. Nominal graph G* on the original labels keeps the actual within-cell graphs and uses the selected representative bit on each cross-cell pair. It need not be H-free and is NOT used as a proper comparison. It is only an algebraic factorization tool.

On any residual union of cells of total mass w=1-r>0 (delete actual whole cells of original mass r), let E_+ be true edges edited to nonedges by the nominal bits, E_- true nonedges edited to edges. For an actual error graph E and any actual probability law on E-independent sets with inclusion a_x>0 set its unnormalized entropy cost to -sum_{x residual}m_x log a_x. Let mathcal E be the sum of any such certified costs for E_+,E_- (or take the infimum). Multiply original stable prices by inclusion a^+ and original clique prices by a^- on the unchanged labels. For any nominal stable set its intersection with an E_+-independent set is a true stable set, so expected old weight <=1. The clique statement follows with E_-. Hence these modified prices are genuinely feasible on the nominal factorization, and their mean log product cost at the same conditional original prior is mathcal E/w. No assertion their transfers are feasible on another actual graph without this check.

Let d_i=D(C_i,mu_Ci)-s H(mu_Ci), where D is the sum of the two optimized negative-log rank price objectives, as in Dot2 R23. Proper comparison on the actual cell implies d_i>=-xi log y_i>=0. For a singleton d_i=0. For a pair {x,z}, independent of its bit, one rank entropy is binary entropy, the other zero; hence c_i d_i=(1-s) F(m_x,m_z), where
    F(a,b)=(a+b) h_bin(a/(a+b)),  F(a,0)=0.
The exact factorization on nominal cells gives quotient feasible prices by using each cell's two actual homogeneous ranks under the respective modified prices; corresponding within-cell normalized scores can be bounded by their optimum, so the quotient entropy-part is at least the nominal entropy-part plus sum_i(c_i/w)d_i. This is precisely the R23 substitution chain, not a comparison on G* itself.

Suppose the actual retained quotient radius, at its own pushed conditional prior, is <=(y+d)/w, d>=0. Substitute the original stationarity formula in the unchanged-price entropy part on the residual. The actual quotient's score then satisfies
    w L_Q >= w eta + t w log w + xi(r-pi(R))
                 - mathcal E + sum_retained c_i d_i
                 - xi w log(1+d/y).
Here R is the actual deleted union of cells. Since w log w>=-r, if Q is proper (true whenever a nontrivial cell was originally present and some labels have been removed or contracted), minimum support requires
    mathcal E + s r + xi pi(R)+xi w log(1+d/y)
        >= w eta + sum_retained c_i d_i.                    (64.1)
If w=0 the inequality with both retained terms zero is trivially satisfied. This exact comparison includes the active prior only on actual deleted labels. It does NOT silently normalize original ranks.

## 2. Probabilistic radius control without a union bound over the original vertices

Take a partition all of whose cells have mass <=y, with at least one nontrivial cell; assume each nontrivial cell mass <=a. Let q=sum c_i over nontrivial cells. All singletons are deterministic reps. Independently draw each nontrivial r_i from the actual mu_Ci. All choices of Q remain literal induced graphs. For any chosen row r_i, conditional on its representative, its pushed positive degree S_i on the untrimmed quotient is a sum of independent other-cell terms bounded by each c_j. Its conditional mean is the actual original exterior positive row mass, <=y. The random terms (excluding singleton rows' deterministic contributions) have total conditional mean <=v_*:=min(q,y) and individually <=a, including when r_i is itself a singleton. For d>0 set
    beta=exp[-d^2/(4a(v_*+d))].
Then uniformly for every i,
    Pr(S_i>y+d)<=beta.                                    (64.2)
If d>=q, set beta=0, since the total possible increase over the conditional mean is at most q.

Proof. For t0=d/[2a(v_*+d)] we have t0 a<=1/2. For each random term X in [0,a], convexity of exp gives E exp(t0 X)<=1+(EX/a)(exp(t0 a)-1). Centering and using exp(z)-1-z<=z^2 for 0<=z<=1 yields E exp(t0(X-EX))<=exp(t0^2 a EX). Independence of actual cell choices and Markov imply tail <=exp(-t0 d+t0^2 a v_*)<=beta. Integrate the conditional law over the same r_i. QED.

Delete the whole actual cells whose selected row exceeds y+d. Every remaining selected row loses nonnegative mass, and each pushed atom <=y before conditioning. Thus the retained quotient has radius <=(y+d)/w. No need that ALL original rows simultaneously be good. For the actual deleted set R,
    E mu(R)<=beta,  E pi(R)<=beta.
The latter follows by multiplying each bad-cell probability by its fixed original ACTIVE probability pi(C_i), not by an upper bound p mu(C_i). Likewise E sum_retained c_i d_i >=(1-beta) sum_all c_i d_i. Take expectation of (64.1), using 0<=w<=1 and error costs for the UNTRIMMED nominal graphs (can restrict their independent-set laws, so residual cost is no larger). We obtain the exact necessary inequality

    E mathcal E_all + t beta + xi log(1+d/y)
       >= (1-beta)(eta + sum_i c_i d_i).                   (64.3)

It holds even if the partition comprises extremely tiny cells of superpolynomially small total width. Deletions pay their expected actual old active mass, with no union factor or reoptimization. The partition is fixed before sampling. Selection of low-error representative assignments after looking at errors would require its own probability accounting; (64.3) averages the actual random choices unchanged. This generalizes the degree-preserving part of the R23 approximate quotient gate. It does not assert that the error cost is affordable.

## 3. A pair partition: the exact star invoice for errors

Restrict to disjoint pairs {a_i,b_i} and singleton leftovers. Write Delta_i for the external distinguishing labels of this pair in ACTUAL G:
    Delta_i={z outside the pair: G(a_i,z) != G(b_i,z)},   delta_i=mu(Delta_i).
Suppose the two atom masses in every pair have ratio at most L>=1. Let the random representative be a_i and unchosen label b_i (renaming within each pair for this realized choice).

Every actual discrepancy edge between cells has at least one nonrepresentative endpoint. Assign it to a star centered at such an endpoint as follows.
* If only one endpoint b_i is nonrepresentative and z is a chosen rep or singleton, discrepancy means z in Delta_i, assign to b_i.
* If both endpoints b_i,b_j are nonrepresentatives and the actual bit between b_i,b_j differs from that between a_i,a_j, then either b_j in Delta_i, or a_i in Delta_j. In the first case assign to b_i. Otherwise assign to b_j; charge that real leaf b_i against the distinguishing representative a_i, whose mass is at least m_bi/L. This is only an inequality of leaf masses, not an identification of vertices.

Separate actual errors by sign. At center b_i the sum of assigned leaf masses A_i^++A_i^- is <=(1+L)delta_i: direct leaves counted by their own actual mass in Delta_i, indirect leaves by L times the masses of their distinct paired reps in Delta_i. Every actual error edge is assigned once. This gives honest star supergraphs for each actual error sign. For a star centered at b of mass m with total leaf mass A, choose center only (among star labels) with probability m/(m+A), and all leaves otherwise; all other vertices included. Its exact unnormalized entropy cost is F(m,A). For A=0 include all vertices and pay zero. Independently intersect these real independent-set choices across the stars for that sign. The result is independent in the error graph, and its log inclusion cost is the sum of the individual star costs; no assumption of independence of the errors. Thus concavity of F(m,A) in A gives, for EVERY representative selection,
    mathcal E_all <= sum_i [F(m_bi,A_i^+) + F(m_bi,A_i^-)]
                  <= sum_i 2 F(m_bi,(1+L)delta_i/2).       (64.4)
These are actual old-mass bills, before any bad-row trimming; an intersected law may be used on any retained labels. This argument explicitly pays the potentially wrong double-nonrepresentative pair rather than treating two separate correct projections as global correctness.

In particular suppose delta_i<=epsilon min(m_ai,m_bi) for all these pairs. Define f(z)=F(1,z)=(1+z)log(1+z)-z log z and kappa=(1-s) h_bin(1/(L+1))>0. Then for total pair mass q,
    sum_i c_i d_i>=kappa q,    mathcal E_all<=2 q f((1+L)epsilon/2).
Let a be max pair mass <=y, xi>0. Choose d=kappa q y/(4xi), giving xi log(1+d/y)<=kappa q/4. If d<q, (64.2) yields beta<=exp[-kappa^2 q y^2/(128 a xi^2)] because v_*+d<=2q. If d>=q, beta=0. In particular beta<=kappa q/[4(t+q)] whenever d>=q or
    q/a >= [128 xi^2/(kappa^2 y^2)] log(4(t+q)/(kappa q)). (64.5)
By (64.3) and sum_i c_i d_i<=q, we then require mathcal E_all's expectation >=kappa q/2. Hence for sufficiently small fixed epsilon with
    2 f((1+L)epsilon/2)<kappa/2
the whole simultaneous pair system is impossible in an exact original optimizer. For fixed L and s<=1/2 one can choose epsilon depending only on L using kappa>=h_bin(1/(L+1))/2.

For equal atom-scale pairs q/a is the number of pairs. Condition (64.5) can hold even when q=p^-omega. It is a count and logarithmic-width condition, not an assumption of ordinary polynomial covered mass. Neither the global number of vertices nor a uniform degree estimate after contraction enters. This is a genuine old-score exclusion of such many nearly-twin marked pairs, including actual matched arrays when they have this additional low-discrepancy property. A large arbitrary marked matching in R63 need not have this property. In particular its two same-shore graphs may have abundant actual positive edges producing many distinguishers even though the foreign matched interface is cold.

## 4. One unequal pair: mixed directed discrepancy and active deletion

For actual two labels a,b with m_a+m_b<=y, choose representative a. Define
    U={z outside {a,b}: za+, zb-},
    D={z outside {a,b}: za-, zb+}.
Delete only U. These are precisely upward wrong sparse-positive additions if b is replaced by a. On the remaining actual graph the quotient positive open degree never increases before conditional normalization: every exterior row that sees a also sees b, unless it has been deleted; the representative row to exterior is its own actual row, and its internal pair disappears. The merged atom <=y. Hence quotient radius <=y/(1-mu(U)), so d=0 in (64.1). The only remaining discrepancies are original true edges lost by using a, a single star centered on b with leaves D. Its certified unnormalized entropy cost is F(m_b,mu(D)). The actual proper comparison gives

    F(m_b,mu(D)) + s mu(U)+xi pi(U)
       >= (1-s)F(m_a,m_b) + (1-mu(U)) eta.                 (64.6)

Swap a,b to obtain the opposite directed inequality. This is a hybrid of R23 §5.3 all-distinguisher deletion and its entropy edit gate: upward labels are paid at their real old active deletion price, downward labels by one actual entropy star, never twice. It requires no restriction on the mass of external rows except the small pair atom.

In the nested-neighborhood case U empty, one obtains the purely ordinary-mass necessary inequality F(m_b,mu(D)) >=(1-s)F(m_b,m_a). If m_a>=m_b and s<=1/10, this implies mu(D)>=(1/3) m_a^(1-s) m_b^s. To check: if A=mu(D)<m_a, use dF(b,z)/dz=log(1+b/z)>=b/(b+z), so F(b,m_a)-F(b,A)>=b log((b+m_a)/(b+A)); also F(b,m_a)<=b[log(1+m_a/b)+1]. Consequently b+A>=e^-s b^s (b+m_a)^(1-s); subtract b and use e^-s-2^(-(1-s))>1/3. If A>=m_a the asserted bound is immediate. If m_a<=m_b and s<=1/2, then A>=m_a/16: F(b,c a)<=c F(b,a)+c a log(1/c) by its integral formula, and F(b,a)>=a log 2, so c=1/16 gives ratio <=5/16<1-s. These directed bounds use no minimum atom scale. They cannot be applied with U nonempty while dropping the actual active invoice. A large arbitrary sign cofiber does not force any pair of globally almost nested rows.

## 5. What this does and does not change

The actual quotient of independent representatives, with (64.3), removes a separate radius obstruction for multi-pair comparisons on one old owner. Low expected real discrepancy entropy on many tiny matched pairs now strictly contradicts full optimization under (64.5), rather than merely failing an approximate rank inheritance test. An extremely cold native weak law gives a large marked matching by R63; however neither fixed H nor that weighted inverse has yet forced small enough SAME-PAIR discrepancy on the physical carrier (or some other strict comparison). The R63 matching-overlay diagnostic illustrates why the two internal shore graphs cannot be replaced by a common row code. The required missing implication is still: from fixed H and the full exact owner force a genuine two-cofiber receipt, or enough actual paired contraction gain beyond real discrepancy/degree costs, or a different strict original comparison. No general narrow-role closure is claimed. No work on cyclic or strict-overlap extraction is used except previously proved tools.
