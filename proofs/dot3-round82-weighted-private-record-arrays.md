# Round 82 — Price-weighted private-record arrays from one global cold width LP

**PARTIAL / Narrow-role width OPEN.** R81 reduced the necessary repair to one dual cover of the full physical record set. This round uses that cover in the opposite direction: a cold full LP forces large old-price-weighted arrays of actual records, globally and without fixing any atom grade. The strongest array forbids *every* mixed assignment of its rows, not just pairwise swaps. For a selected single role, a better quadratic estimate yields a private compound matching on the original bank versus the actual kept faces. This is a new necessary structural obstruction, not the assertion that the full optimizer excludes it.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 f4064ed2d609bb3e50fa61c7ce11149cc829bb8b; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R81 global projection cover, R63 marked matching inverse (two banks), R75 omission norm and Dot2 R41 compound cuts. All old weights belong to the same original graph. No native return or broad-source hypothesis.

## 1. Setup and two actual array invariants

Fix h>=2 and disjoint physical role banks; allow arbitrary tested pair signs and external fixed pins. L is the finite set of legal FULL tuples, with all tested signs, all pinned signs and distinctness. Let P be a true sublaw of mass a>0 on L, with a<=1 and each nonempty PROPER projection bounded by

    P_I(z_I)<=B prod_{j in I} m_zj^(1-ds), B>=1, d>=0.

No full projection assumption. The old atoms m form a probability on the original owner. Let W_x=u_x v_x be the original product of the feasible stable and clique prices, so 0<W_x<=1, W_x>=K m_x^s, 0<K<=1. (The theorem below needs only these pointwise price bounds; the omission corollary also needs the rank budgets.) Fix q>0. All exponents and h are fixed, not growing with atom ages. Set N=2^h-1.

Define actual arrays of DISTINCT input records in supp P:

* A fully isolated record array A: for any assignment of the h role slots to rows of A which uses >=2 different rows, the resulting physical tuple is NOT in L. This includes assignments with repeated rows and more than two source rows. It is not simply a set of pairwise distinct tuples. Its mark at row r is ell_r=max_j W_rj^q.
* An i-private array A_i, for a specified role i: for every ordered pair of distinct rows r,t in A_i, replacing only t_i by r_i gives a tuple NOT in L. Its mark is ell_r=W_ri^q. The unchanged h-1 tuple is the actual physical face, not a vertex of an auxiliary graph.

Let T_all and T_i be the maxima of total marks over these respective arrays in supp P. These are quantities on genuine records in the original banks. A fully isolated array has distinct physical labels within each shore: if r_j=t_j for distinct rows, taking slot j from r and all others from t gives the legal t with a mixed assignment. Since banks are disjoint, there are no cross-bank collisions either. An i-private array has distinct i-labels and distinct WHOLE kept faces by the same reasoning, but may reuse individual labels in other shores. We do not infer distinctness of those other shores.

## 2. Global inverse via weighted alteration, with no age comparison

For all nonempty I including full, define the full LP ceilings

    c_I(z)= (B K^-q)^h prod_{j in I} m_zj^(1-(d+q)s).

Let M be its maximum total law mass on L. For any real Z>=1,

    T_all >= sum_r min(ell_r, Z P(r))
             - N M [Z+h^h Z^h].                          (82.1)

For any prescribed role i, use instead ceilings

    c^i_I(z)=B^2 K^-q prod_{j in I} m_zj^(1-(d+q)s);

denote the corresponding optimum by M_i. Then with the i-private marks,

    T_i >= sum_r min(ell_r, Z P(r))
           - N M_i [Z+Z^2].                              (82.2)

These exact finite inequalities require no broadness or small-atom assumption. In particular they remain valid for extremely different age scales.

### Proof of (82.1)

Take an optimal finite nonnegative dual for M. Each legal tuple has sum of its projection prices >=1. Select the actual projection tuples of price >=1/N, so they cover every legal tuple. Their total capacity C<=NM. Drop from P every record meeting any selected PROPER projection. Because the old proper bound is <=c_I, the dropped mass is <=C. Write P0 for the actual surviving sublaw. The full selected tuples need not be dropped. This is exactly one global cover, not masks on different incompatible carriers.

Independently select each source record r of P0 with probability min(1,Z P0(r)/ell_r). Its expected marked sum is sum min(ell_r,ZP0(r)), at least sum min(ell_r,ZP(r))-Z C by the Z-Lipschitz bound in P.

For each selected resource (I,z_I), partition I into k>=2 nonempty groups J_1,...,J_k, ordered canonically e.g. by smallest position to avoid multiplicity. A conflict is a choice of k DISTINCT source records r_1,...,r_k whose projections on these groups equal z_{J_1},...,z_{J_k}. If all k were sampled, delete one actual record of minimum mark among them. It is harmless to count a conflict even when it does not extend to an actual full legal tuple. All groups are proper because k>=2. For every such group and retained projection,

    sum_{r:r_J=z_J} P0(r)/ell_r
      <= B K^-q prod_{j in J} m_zj^(1-(d+q)s).             (82.3)

Indeed ell_r >= W_{r_j}^q >= K^q m_{r_j}^{qs} for ANY j in J, and m<=1 allows bounding the inverse of that one factor by the product of inverse factors on J. This is why the mark uses the MAXIMUM old rank product across the row. No assumed comparable ages. By independence only of the artificial record sampling, the expected cost of this conflict family is at most Z^k times the product of the sums (82.3), after relaxing distinctness in the bound. The deleted mark is <=1. This is <=Z^h c_I(z). There are at most h^h partitions for any I. Summing the total paid cost of actual conflicts over all selected resources gives at most h^h Z^h C. The union of deleted records costs at most the sum, so there is no need to charge a record twice in the actual retained sum.

Every remaining row avoids all selected proper projection masks. If a surviving mixed assignment were legal, it would meet a selected resource. A selected resource all from one source row cannot be proper, by the trim. It also cannot be full since the assignment uses multiple source rows. Hence the selected projection splits into >=2 groups by actual source row; this is one of the removed conflicts. Contradiction. The resulting array is fully isolated and the expected retained mark is at least the RHS of (82.1), so a realization achieves at least that value. QED.

### Proof of (82.2)

Use the same dual cover/trim for M_i, total C<=NM_i. Marks now W_{r_i}^q; select independently as before. If a single-slot splice of sender r_i into receiver t_{-i}, r!=t, is legal, a selected mask on it must contain i and at least one other role: every proper mask drawn entirely from r or entirely from t was trimmed. The full mask also has both parts. For each such selected (I,z), the ONE relevant partition is {i}, I\{i}. For each ordered conflict pair r,t, delete the RECEIVER t, not an arbitrary smaller rank label. The expected deletion cost is bounded by

    ell_t Pr(r,t sampled) <= Z^2 [P0(r)/ell_r] P0(t).

This cancels the receiver inverse mark completely, even if its face atoms are much larger or smaller than the sender's. Sum over distinct r,t with the specified source and receiver projections. The sum is bounded by

    Z^2 B^2 K^-q m_zi^(1-(d+q)s)
                           prod_{j in I\{i}} m_zj^(1-ds)
       <=Z^2 c^i_I(z).

No inverse mark is applied to an omitted fine receiver coordinate. Summation over selected resources costs <=Z^2 C. As above, any legal surviving one-role splice would hit one of the removed conflicts. This proves (82.2). QED.

The receiver deletion argument is essential if we want *any specified role's* actual product mark, instead of the coarsest mark. One cannot charge an inverse finest-row atom to a projection possibly omitting its finest label. In (82.2) the inverse mark belongs exactly to the replaced label and the other inverse cancels against the actual deletion cost. Neither theorem applies a price to a fictitious tuple vertex.

## 3. Quantitative hard-owner consequence and precise conditional closure

In the hard asymptotic setting, B<=p^A, K>=p^-2, a>=p^-A0, s->0, M0=max_x m_x=p^-omega(1), with h,A,A0,d,q fixed. The caps in the two LPs are respectively <=p^[h(A+2q)] and <=p^[2A+2q] times the indicated atom powers. Enlarging target p-exponents to these constants is allowed in the width statement.

For each fixed Z=p^k, both marking rules have
    Z P(r)/ell_r <= Z B K^-q M0^(1-(d+q)s)=o(1).
Use one proper unary face for the chosen i in (82.2) and any one role in (82.1); the lower bound on max mark allows the latter. Eventually no sampling probability clips in (82.1)-(82.2), so the first sum is exactly Za. More generally the displayed explicit smallness condition suffices on any finite owner.

Consequently any sufficiently cold full LP implies
    T_all >= Za/2  when M<= Za/[2N(Z+h^h Z^h)],
    T_i   >= Za/2  when M_i<= a/[2N(1+Z)].                (82.4)

If there is a uniform bound T_i<=p^C for even ONE fixed role, choose Z=2(p^C+1)/a; it is bounded by a fixed power of p and meets the no-clipping condition eventually. From (82.2),
    M_i >= a/[2N(1+Z)].
This is inverse-polynomial on the original banks, with all projection caps at the fixed larger exponent d+q. For a bound T_all<=p^C, the analogous inverse-polynomial full mass from (82.1) is Za/[2N(Z+h^h Z^h)]. This is a grade-free direct alternative to per-separator native mincuts, including when h>=3. For h=2 the i-private condition is exactly an induced matched array of the legal sign versus its literal opposite (within the fixed pin cells), consistent with R63's earlier two-bank inverse.

There is thus a new potential route to the exact gap: prove a suitable original-score upper bound on the OLD marked sums of private compound arrays on the actual reached record support or just the actual cover-trimmed substock. One need NOT prove a power-native gate uniformly on each further conditional grade. A polynomial upper bound on all arbitrary arrays is a sufficient stronger assertion, NOT a proved necessary condition for warm width. Broad alternative stock could support a paid law even while an unrelated private array exists. Do not equate array existence with width failure.

## 4. Actual rank richness of the obstruction

Let J have a verified EH inequality max(alpha,omega)>=c n^delta on J-free graphs, c>0, delta>0. Assume the ORIGINAL u,v have their actual stable/clique sum budgets <=1. For a J-free physical stock X and q>1/delta,

    sum_{x in X} W_x^q <= C_J(q)= c^(-1/delta) q/(q-1/delta). (82.5)

For completeness, on the labels W_x>=t, both stable weight and clique weight per vertex are >=t because u,v<=1. Thus both homogeneous cardinalities are <=1/t, so this stock has cardinality <=(ct)^(-1/delta). Integrate q t^(q-1) times that counting bound over 0<t<=1. The conclusion depends only on the verified EH exponent of J and the OLD budgets. No renormalized rank or assumption of EH for the bad H.

An i-private array with total mark >C_J(q) must therefore contain a literal induced J on its i-shore (distinct by section 1). In a fully isolated array, allocate each row's MAX mark to one maximizing role, deterministically breaking ties. A mark-rich array of total >h C_J(q) has a physical shore containing J, on the actual rows allocated to that shore. One can choose q to work for finitely many verified smaller omitted targets and make the marked sum arbitrarily large polynomial in p under the cold premise, by (82.4). Greedily extracting many disjoint J's at a bounded mark cost per extracted copy is also possible. These conclusions apply individually to the actual array and not to a supposed common set of all roles' witnesses. They do NOT automatically extend J to forbidden H.

## 5. Strongly connected wrong-sign digraph on each pair of rows

For distinct rows r,t of a fully isolated array, put a directed arc j->k (j!=k) if the actually tested sign between r_j and t_k is WRONG. The diagonal rows are valid. Fixed-pin signs remain valid on any mixed tuple, and the original banks are disjoint. Thus for any nonempty proper J of the role indices, taking r on J and t on its complement must violate at least one tested CROSS sign. Equivalently the wrong-bit digraph has an arc out of every nonempty proper subset, which is exactly strong connectivity: otherwise a sink strong component is a nonempty proper subset with no outgoing arc. Therefore every pair of rows in this weighted obstruction has a strongly connected literal wrong-sign digraph (its reversed ordering reverses that digraph). In particular all rows have private compound traces at EVERY slot. This does not assume that any single cross-role pair suffices as a mismatch, nor that the digraph is Hamiltonian.

Pairwise strong connectivity is not sufficient for full isolation. Explicit 3-bank graph, 3 rows indexed 0,1,2, required motif positive triangle. All within-row cross-bank edges present, no within-bank edges. For a pair of rows r<t, make exactly the arcs of one directed 3-cycle the WRONG foreign cross bits, all other foreign bits present. For (0,1) and (1,2) use inverse cyclic order 0->2->1->0 of role indices; for (0,2) use 0->1->2->0. Each ordered two-row pair has a strongly connected wrong-bit graph, and every two-row mixed assignment fails. Yet the tuple taking role0 of row0, role1 of row1 and role2 of row2 has all 3 true required edges and is a legal triangle. This is a real graph (3-partite), not independent formal labels. It is K4-free, but is NOT asserted to satisfy hard optimizer assumptions.

Similarly a fixed 3-bank relation with positive X-Y matching, complete X-Z and Y-Z, independent banks, has legal rows (x_i,y_i,z_i) forming an X-private array of arbitrary order while a Z-only mixed assignment remains legal. A singleton-private array is not a full isolated array, nor a same-shore homogeneous set. Again K4-free, not a hard full-score model.

## 6. Status and first remaining implication

The two structural alternatives are strongest when combined with R81: if full-law capacity is cold at the relevant fixed caps, the single actual global dual cover permits extraction of arbitrarily expensive private arrays from the SAME proper-capped physical master after trimming its selected proper masks. No uniform conditional D, no common grade, no common master witness law additional to P, and no free bank movement. These arrays explicitly demonstrate genuine higher-order no-return, and their chosen original rank-rich shore contains every fixed smaller motif with a verified EH exponent (choose q accordingly).

What is NOT proved: that fixed arbitrary H and the exact hard-owner optimized comparisons rule out the expensive private arrays or force an eligible legal replay on this same support. A face is not a physical single vertex; one failed compound test is not a specified sign on any predetermined foreign pair. R41's matching-book-immune H already obstructs treating every two-bank matching as forcing H, and h>2 requires handling strong connectivity or higher-arity no-mix conditions on the actual sign tables, not merely a large homogeneous new color class. The exact open gate is an inverse-polynomial paid full law (or original-score contradiction) on a genuine proper-capped master in the specified banks. (82.1)-(82.4) replace the demand for a uniform gate on every individual cofiber by a global price-weighted private-array obstruction. Excluding that obstruction using the full optimizer remains OPEN.

No Lean, no additional agent launch. Coordinator proof and finite physical-graph/cover audit; not a proof of arbitrary fixed H.
