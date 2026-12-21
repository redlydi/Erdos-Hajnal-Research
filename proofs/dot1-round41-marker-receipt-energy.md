# Dot-1 Round 41 — charge the same two-thin receipt, not a surrogate source

**PARTIAL.** The full fixed-bank return for arbitrary original optimizers remains open. This round gives strict original-price exclusions in concrete energy/degree-consumption regimes, rather than a universal return theorem. All cuts below use the original physical carrier, `μ,u,v,π,p,s,ξ,η`, and the one original receipt. No new optimizer is selected.

Inputs at start: Dot-1 d3f005b; Dot-2 60f1b4f; Dot-3 3c3fb935776d12b270802b0220f8958cfaad08cc; Astra 56fa40b. Use [Round 40 §7](dot1-round40-original-rank-closure.md) only under its stated qualifying fixed two-thin / tiny-J / actual first U-return hypotheses. The original owner is in [Astra comparison (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md). Write t=s+ξ, λ=s/ξ.

## 1. Direct cold toll on the actual receipt, with no second packet trim

Let T be the genuine physical first-receipt stock, and use the exact decoder construction on each nonnegligible losing direction of T separately. Choose the losing direction once per actual x before decoding; real disjoint surviving stocks Y_i are still disjoint. Their actual retained marker stocks S_i are in the original marker banks, outside T. Set w_i=μ(Y_i)>0, w=Σw_i, a_i=α_u(S_i), and suppose the decoder has proved
```
 d_i = sup_{x in S_i} sum_{y in N(x) intersect Y_i} μ_y/u_y .
```
When two-thin arguments apply with superpolynomially small j, d_i can be taken below an arbitrarily fixed inverse power; almost all relative μ-mass of the qualifying broad assigned direction survives. This does NOT mean both directions are broad. Any negligible branch stays in the remainder.

For each i take one genuine maximum old stable I_i in S_i. Define h_i(y)=min(1,u(I_i∩N(y))/u_y) for y in Y_i. Its average on the original conditional μ_{Y_i} is at most e_i=a_i d_i/w_i by summation over the actual marker witnesses. For any stable packet K in Y_i, delete for each y the cheaper of y and its true I_i-neighbors, accounting for the union of deletions, to obtain
```
 sum_{y in K} u_y(1-h_i(y)) <= 1-a_i.
```
Thus for any 0<=b<1 the old stable trial price u_y(1-b h_i(y))/(1-b a_i) is actually feasible on the WHOLE Y_i. The original clique price is unchanged. The logarithm chord and optimization in b give G_i>=D_Ber^-(e_i||a_i), where the one-sided divergence is ordinary Bernoulli KL if 0<=e_i<a_i<1 and zero for e_i>=a_i. The boundary cases follow by limits; if a_i=1, every y has h_i(y)=1 since the singleton y is a true stable packet, so e_i<1 would itself contradict feasibility. This proof assumes no lower bound on individual marker prices and needs no extra packet trim of the receipt.

Put R=V\⋃Y_i. Summing the exact original score test using μ conditioned on each true part, including ONE actual remainder, cancels π exactly. If each nonempty part is proper (as it is when the selected receipts do not cover the owner as one part), absence in the decoder regime therefore implies
```
 Σ_i w_i D_Ber^-(e_i||a_i) + η
   <= s H((w_i)_i,1-w) + ξ Σ_{all parts Z} μ(Z) log(p y_Z(μ_Z))
   <= t H((w_i)_i,1-w).                                      (P)
```
A local alternative keeps the active concentration by omitting the remainder comparison: the right side is then Σ_i [s w_i log(1/w_i)+ξ w_i log(p y_i)]+ξ(w−π(⋃Y_i)), and η on the left becomes η w. When the (at most two) retained classes' relative widths are q_i=w_i/w, (P) gives
```
 Σ_i q_i D_Ber^-(e_i||a_i) <= t[log(1/w)+1+H((q_i)_i)] − η/w.
```
This is a full original-price necessary test with no double per-history decoder charge. Strict violation on the true classes excludes the tiny-J branch for those pinned banks.

## 2. A real exclusion criterion from marker-side average degree / common-wing consumption

The following uses [Dot-3 3c3fb93, original tilted energy](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3c3fb935776d12b270802b0220f8958cfaad08cc/notes/dot3-round48-ultra-rank-and-decomposition.md). For clarity, write E_+(S)=Σ_{x in S}μ_x²+Σ_{unordered actual positive edges in S}μ_x μ_y, including atom contributions once. If s_i=μ(S_i), define the OLD internal average scale D_i=2p E_+(S_i)/s_i. Then
```
 a_i >= e^(η−ξ) s_i^t / [(1+λ/2) D_i]^ξ.                   (M)
```
To verify, optimize only a constant scalar trial on the **actual** marker stock: the feasible stable weight is u/a_i, and the feasible clique price is v exp(−ξp θ_x). On each actual subset F of S_i apply original (2) to conditional μ_F and restrict both prices literally. The active terms cancel and yield
```
 p y_F(μ_F) >= e^(η/ξ−1) μ(F)^λ a_i^(−1/ξ).
```
In the sparse sign on F the defining maximum closed row / atom is at least this lower radius. Delete such a maximizing actual label and charge its atom square plus all surviving incident positive pairs. Its cost is at least μ_x μ(F)^{1+λ} e^(η/ξ−1)a_i^(−1/ξ)/p. Sum over the genuine peeling, using the integral of z^{1+λ} over removed mass. This is exactly E_+(S_i) and rearranges to (M). No selected set's radius estimate has been transferred to another carrier.

Substituting (M) into (P) (use a fixed small upper bound on e_i, since a_i<=1) gives a sufficient original-price EXCLUSION of superpolynomially small j on the fixed slice. The substitution is monotone: D_Ber^-(e||a) increases with a and decreases with e on e<a. If the RHS of (M) exceeds 1 then the marker stock already violates the original comparison. Unlike a max-degree test this sees an exponential improvement of the true marker mean positive energy even when rare high rows exist.

A concrete physical way to force small D_i is actual near-saturation by the shared U. The qualifying two-thin guards are outside U and all have μ(N(g)∩U)>=μ(U)−ε0. Thus there is at most Δ/p internal mass in either whole marker bank row, with Δ=1−p μ(U)+p ε0≥0 under the original open-degree cap. Counting unordered internal edges gives D_i<=Δ+2pM; this whole-bank bound survives ANY retained marker subset without reweighting its row. More generally the same proof applies to any one verified external positive footprint using that much of EACH tested marker row.

**Quantitative balanced marker/receipt example (not an assertion about the low-income marker scale).** Suppose s_i^t→e^{-1} for each nonnegligible chosen losing bank, w^t→e^{-1}, and the tiny defect yields e_i→0. If for some fixed b>log(e−1) one has D_i<=exp(−b/ξ) on every nonnegligible chosen marker direction, then each corresponding old a_i>=exp(b−1−o(1)) by (M). For b>1 this is impossible already; otherwise the weighted divergence in (P) has liminf >1, while its allowed upper bound has limsup <=1. Directions whose receipt proportion goes to zero can be assigned to remainder: this keeps w^t→e^{-1}; the strict margin on the surviving directions is unchanged. Consequently the tiny-J branch is actually excluded in this regime. For μ(U) within the stated exponential deficit of the ambient maximum this criterion is attained directly, with ε0 and the atoms suitably smaller. More generally in this hard-scale regime, failure forces excess INTERNAL marker energy: at least one losing marker stock with nonnegligible receipt fraction must have D_i above exp(−[log(e−1)+o(1)]/ξ), unless one of the decoder or scale premises fails. When ξ/t→1, a proportionately mixed internal marker would have D_i on scale s_i≈exp(−1/t); the needed energy concentration is a genuinely larger old scale. No theorem currently forces the favorable internal-energy inequality on all pinned two-thin slices.

## 3. Transport across the actual partition: exactly what the old-u cut removes

For any real private-first-reach edge law γ_i from S_i to the old owner, with source dominated by τ_i on that fixed marker stock and true old pointwise cap L τ_i(s) μ_z/max(u_s,u_z), the actual mass landing in the SAME color Y_i is <=L d_i. This follows by the stronger 1/u_z bound, with no division by an ultralight marker price. For an original untrimmed source, add the exact mass lost to the source-tail restriction. In particular with target density ℓ μ on a real first-receipt set Z, ℓ μ(Z∩Y_i) <= d_i+τ_i(S_i^c) at native multiplier one. This is stronger than ordinary sparse-edge density and still only excludes that same physical receipt. For any longer true record law dominated on its s,z projection by that cap, the SAME event has the same bound without counting anything twice.

In particular if almost all of the private first-reach z marginal is in this same receipt, almost all such positive paths must first land in the opposite color, or elsewhere outside the retained union. If their final x is in the designated color Y_i, the intermediate return z→x then uses the actual cross-color interface. Its mass is bounded by the REAL return projection of those records (or an original cap on that projection), not by independently picked successful arms. This is the precise point a closing proof must pay. The standard old optimizer has not yet been shown to put each private first-reach inside the common receipt, or to make the crossed return cheap enough for contradiction. Neither the old direct marker cut nor a matching of unrelated signs establishes that.


## 4. Real closing routes that avoid inventing a private return

### 4.1. Pay the two foreign negatives on the crossed actual donor colors

In the reverse identification suggested by §3, put private A-donor z_A in Y_B and private B-donor z_B in Y_A. On ONE candidate legal-core law, suppose the actual pairs (a,z_B) and (b,z_A) have caps
```
  L τ_A(a) μ_{Y_A}(z_B)/max(u_a,u_{z_B}),
  L τ_B(b) μ_{Y_B}(z_A)/max(u_b,u_{z_A}).
```
Then the total mass of these two foreign positive defects, on already retained original markers S_A,S_B, is at most L(d_A/w_A+d_B/w_B). If original untrimmed marker priors are used, add the actual discarded two source masses, by the true unaries. This pays those two specific negative signs even when old prices on both ends are ultralight. It does NOT place z_A,z_B in the required colors or give their true positive returns to x. It also does not replace the two guard-negative-to-x tests or the tests at q.

A sharper form of the same observation applies if the decoder proof only gave per-center exceptional sets. Give each physical recipient in Y a single owner x_j among the n covering centers and let D_j be that center's actual exceptional marker set of τ-mass at most η0. The independent physical product mass of pairs with b in D_{owner(y)} is <=η0, rather than nη0. On good tags the old cut costs at most L nℓ0/μ(Y). On the residual event with a wrong positive bit, if an honest law with the stated old cap still loses β and the previous bill is <β/4, at least β/2 of its original mass lies on real low-low endpoints, both u smaller than 4Lη0/β (or use a smaller verified raw-product mask budget). The high-price part is bounded by Lη0 divided by the cutoff. When one can globally discard the actual union ⋃D_j by the true marker unary at small total cost, do so instead; then no ultralight estimate is needed for this particular mask. Do not equate this owner partition with conditioning on the genuine current apex x when the tested neighborhood is a different one.

### 4.2. A raw first-receipt criterion conditional on ONE physical pin

Take the true first U-flow γ_U(q,x) with source capped by μ_U, receiver dominated by μ on X, and old pair cap μ_U(q)μ_x/max(u_q,u_x). For each i=A,B let γ_i(g,z) be any REAL first tagged positive flow into its actual Z_i in D\U, with source≤τ_i, receiver ℓ_i μ_z on Z_i (and old pair cap τ_i(g) μ_z/max(u_g,u_z)). It need not already return to x. On a given actual q,x restrict each γ_i to z~x, g~q, g not~x. Its mass m_i(q,x) is at least ℓ_i μ(Z_i intersect N(x))−β_i(q,x), where β_i is the actual τ_i mass of the union of the two guard failures at this same pin. Two genuine branches are sampled conditionally on this same q,x, not tied together via an independently drawn apex. Their own prescribed positives are now literal. Their two foreign positive defects have unnormalized-product costs ≤ℓ_B ε0 m_A+ℓ_A ε0 m_B, since every guard leaks at most ε0 ordinary neighbor mass outside U and each unnormalized donor marginal is at most ℓ_i μ. Consequently the real product-prior integral on the fixed slice obeys
```
 E_{τ_A τ_B} J >= μ(U) ∫ [m_A m_B − ℓ_B ε0 m_A − ℓ_A ε0 m_B]_+ dγ_U .
```
To check the upper domination by J, fix an actual guard pair and apex after deletion. Sum the true γ_U cap over its q in Q_ab, bounded by μ_x min(1,n(x,Q_ab))/μ(U) using both cap and target unary. Sum each first tagged cap over its now literal private wing: ≤τ_i(g) min(1,n(x,private wing)), using its source unary as well. This gives exactly the displayed inequality, without a second-hop inverse old price or any independence claim about marginal success. This is weaker than demanding a full secondary flow into an entire X, but genuine opposite-color first receipts with raw co-incidence still are not proved forced.

### 4.3. Guard reset separates a legal old-capped law from ordinary planted mass

Suppose a true four-role core law Π on (q,x,z_A,z_B) has the three genuine star bits around x (including q~x) and completed root-star bounds
```
 Π_(x,y_J) <= C μ_x prod_{j in J} μ_{y_j}/u_{y_j}
```
for EVERY subset J of its three leaves, including the empty set. These are bounds on the selected single law, not on three unrelated projections from different laws. Let its four unary bounds be C_q μ_U,C_x μ_X,C_A μ_{Z_A},C_B μ_{Z_B}. Discard any old tag attachment. Resample markers independently under the two FIXED original τ_i at the same actual core, and keep the two own marker–donor positives. Its mass is W=∫τ_A(N(z_A))τ_B(N(z_B)) dΠ. The six other guard tests cost, in total, at most
```
 E = ε0[2 C_q/μ(U)+2 C_x/μ(X)+ C_A/μ(Z_A)+ C_B/μ(Z_B)] .
```
These are raw marginals after reset, prior to conditioning on own positives. Hence a true legal sublaw of mass at least W−E survives. For each actual a,b,x, its three leaves lie in the true Q,P,R; apply EACH subset projection bound and minimize pointwise over J to get exactly C μ_x prod min(1,n(x,wing)). Thus
```
 E_{τ_A τ_B} J >= (W−E)_+ / C .
```
This routes around the small-old-price problem on the two secondary positive hops, provided raw own-tag degrees can be replayed. A polynomial mass legal law with native price caps need not make W polynomial: it can attach each tag to ultrathin but costly true neighbors. Concretely, if a tagged law of mass m projects to Π, j is tiny, and r=sqrt(4(E+Cj)/m), then all but m/4 of its core has at least one of the two true raw own-tag degrees <r by Markov. One actual tagged own-positive pair therefore carries >=3m/8 such mass. If its native pair cap is L τ_i ν_i/max(u_a,u_z), the part with either old price ≥8Lr/m has mass at most m/8, from the raw product budget r. Thus at least m/4 remains on a genuine LOW-LOW own-tag subflow. No fabricated failure of nominated local laws is used. A one-marker reset after fully paying the OTHER real guard's masks gives a linear degree threshold by the same calculation with only one own-tag factor; it still needs that paid branch.

In the exact-pin limiting case, if common U is literally complete to both marker cohorts and the actual globally removed decoder union covers every eligible opposite neighbor at the tested receivers, any positive off-decoder true a→z→x path from the losing marker has actual a~x (else it was eligible). Native two-hop composition bounds those true shortcuts, and the original uniform cold cut to Y pays them even with arbitrarily tiny u. Exact J=0 alone does **not** make a cheap global list of all exact maxima. With approximate trace, q-miss and rare high-score eligible tags are distinct residual events; neither may be silently charged to the direct shortcut.

## 5. Approximate real module exclusion at original prices

One independent conditional full-score exit quantifies when a nearly common marker footprint actually behaves like a module. Let S be a proper real stock of mass w and s0∈S any actual representative. Remove a genuine outside exceptional set, leaving T=X union S of mass r; the proposed smaller **induced** graph is on X union {s0}. Its prior keeps μ_x/r for x∈X and places the real mass w/r at s0. Let e_row upper-bound the positive outgoing row *increase* for every outside x under that transfer, in original absolute masses. Use the same old sparse sign throughout.

Take actual stable and clique packet laws inside S with expected old incomes A,C>0. For every outside x compatible with s0 in the respective homogeneous sign, require that the expected loss of adjoining that packet across x, with cheaper physical endpoint deletion, is at most ε_s u_x or ε_c v_x. More explicitly the loss is the expectation of the minimum of the old weight at x and the total old weight of its true offending packet neighbors in that sign. These are evaluated on actual labels in the old graph; ordinary module density by itself does not verify them. Then the physical quotient with representative s0 has feasible prices A,C at s0, and (1−ε_s)u,(1−ε_c)v on X. Indeed any actual homogeneous witness using s0 corresponds to an outside witness with these compatibilities, and adding the true packet while deleting the union of cheaper-endpoint conflicts bounds its proposed weight by one; witnesses avoiding s0 retain the old bounds.

Test the actual prior and these prices on this proper induced graph. Its radius is at most max(1/p+e_row,w)/r, including the compressed atom; the representative's exterior row is a true original row restriction. The original KKT formula for u,v, the entropy drop under assigning S to s0, and original comparison restricted to S with both old local maxima normalized, give the explicit LOWER score
```
 η + t log r + ξ(π(T)/r−1) − ξ log max(1+p e_row,pw)
   + (w/r)[−ξ log y_S(μ_S)+log(AC/(α_u(S)ω_v(S)))]
   + (μ(X)/r) log[(1−ε_s)(1−ε_c)].
```
Here the original proper comparison on S uses legitimate normalized old prices there; the output prices on the smaller induced graph were separately proved feasible. Strict positivity contradicts the original proper-support exclusion. In particular a genuine exact module of mass <=1/p cannot persist on a positive-score minimum owner (choose both maxima, no errors, no outside trim). In the approximate case physical deletion costs enter once via r,π(T); the actual rank losses and radius increase are exposed separately. Uniform thin marker traces give excellent ordinary estimates but do not yet bound the two required old-price packet losses in the ultralight exterior.


## 6. A genuine mixed-q repair on a fixed diffuse history law

Fix a true physical off-U history sublaw H(a,z,x) BEFORE selecting a decoder list. Its bits are a~z,z~x,a not~x, and all three real domains have the stated distinctness. Assume H_x<=C_X μ_X on the same broad receipt X from γ_U, and use the exact true q|x from that receipt. Suppose every history being tested has both q~a and q not~a at conditional q|x mass at least h>0. For each x let K_x be a set of actual acceptable opposite marker decoders, all negative to x, with original τ_B-mass >=d0. Sample k actual markers from that fixed τ_B and remove once the union E of their actual off-U neighborhoods, of ordinary mass <=kε0. For a history with φ(x,z)=τ_B({g in K_x:g~z})>=d0/2, probability to survive z outside E is <=exp(−k d0/2). Thus some ONE physical list leaves at most |H| exp(−k d0/2) mass of such histories. This is measured under the fixed original H, not a law recomputed after seeing the list. On remaining good histories, at least d0/2 of the ORIGINAL opposite guard prior is negative to BOTH x and z.

Generate independently at the SAME x two real q witnesses from its fixed q|x law and an original τ_B guard b. Retain q_hit positive to a, q_miss negative to a, and b in K_x missing z. This has raw mass at least (d0/2) h² times the good retained history mass. Now reject either missing b–q positive; this costs at most 2 C_X ε0/(ℓ μ(X)μ(U)) by the original U-source unary of γ_U and the uniform two-thin error (bound before restricting the independent b test). Every surviving record is a true canonical joint apex: q_hit realizes 11, q_miss realizes 01, z realizes 10. The two q labels are different because their a-bits differ. This is a genuine mixed-fiber repair, in particular not an inference from ordinary decoder coverage to conditional independence. If the history law also has the true (a,x) and (a,x,z) rooted caps against τ_A μ_x and τ_A μ_x μ_z/u_z, respectively, the three donor subset argument of §4.3 bounds its legal mass by a fixed priced multiplier times original product-prior J. Otherwise it only certifies a legal signed law (not its ordinary planted mass). It does not force both q signs in the hard branch where a misses almost every q in the true q|x law.

### Why tiny ordinary q-miss cannot be discarded solely by old path caps

There is a literal reduced-scope example. Use four disjoint banks of Q equal-prior actual types A,U,Z,X. True A–Z, Z–X, U–X bits are positive iff the types agree, true A–U is positive iff types differ, and A–X entirely negative. Each whole bank is internally stable. A real added decoder label can be complete to U while anticomplete to Z,X. For every true pin q~x the q-miss fraction of the fixed A bank is exactly 1/Q, and every eligible a (positive to that q) has ZERO off-decoder neighbor z also seeing x. Nevertheless select one common type uniformly and real labels independently within it. This is an exact matched path law U–X–Z–A with actual unary priors, cap density Q on each pair, and every chosen a misses q; every z remains physically outside that decoder. Fixed-old-prior stable and clique log optima can be chosen type-symmetric by averaging over the literal permutations; in each whole stable bank the uniform old stable price is <=1/Q, so its native old positive cap can accommodate this path law. This example has exact A–X coldness yet total q-miss, not just rare defect frequency. No full score, robust subcuts, or compatible approximate criticality is claimed.

Under actual nearly complete guards there is nevertheless a useful alternate structure on the residual. If a real q-miss sublaw of whole histories has mass m and original q unary ≤μ_U, take k independent WHOLE histories (no independence within any one). Their off-diagonal a_i–q_j positives fail in unnormalized mass <=k(k−1)(ε0/μ(U))m^{k−1}, since a_i is then fixed independently of q_j and the true q_j cap is original. Collisions cost O(k² times the largest real unary atom times m^{k−1}) whenever the roles to be compared have those caps. If m≫k² ε0/μ(U) and these atoms are small, one obtains a literal crown table with each matched a_i–q_i negative and all off-diagonal contacts positive on the same retained records. Finite homogeneous extraction on both shores follows by Ramsey on the paired labels; a prescribed homogeneous shore type or a forbidden prime target does not follow. This is an honest alternative to scalar q-miss payment, not a full price contradiction.

## 7. A jointly diluted score test on the two physical cuts

Besides the individual covariance price comparison of §1, it is possible to TEST both directions with the same residual row law without treating almost-duplicate supports as independent. Write m_i=μ(S_i), w_i=μ(Y_i). Use a weight b_i=z_i w_i of the genuine μ_{Y_i} component for 0<=z_i<=1, use all actual μ_{S_i}, and take one unnormalized residual measure rρ_R=μ−Σ_i μ|S_i−Σ_i z_i μ|Y_i. All parts are actual priors on proper physical supports (the nonempty marker supports are removed from the residual). Let
```
 I(b)=Σ m_i log(1/m_i)+Σ b_i log(1/w_i)
      +Σ(w_i−b_i)log(1−z_i)−r log r .
```
This is exactly the weighted original relative entropy of the split priors, including the fractional residual. Let d'_i be the actual positive crossing old-price integral against μ_{S_i}×μ_{Y_i}, with denominator max(u_s,u_y), so d'_i<=d_i/w_i from the old structural cut. For any L>=1 the original price gains for these two actual parts have weighted total at least
```
 (m_i+b_i) h_bin(m_i/(m_i+b_i))
 −(m_i+b_i)[1/(eL)+log(1+L²d'_i)].
```
Indeed use local optimal old-conditional stable prices and the actual packet thinning calculation of Round 40 (§4) on each side to earn k_S,k_Y≥exp(−G_s−1/(eL)). The genuine crossing cover loss in expectation is at most L²d'_i, so k_S+k_Y<=1+L²d'_i. Minimizing the weighted negative log incomes at fixed sum allocates these incomes in the actual weight proportions m_i,b_i. Full (2) averaged with the residual charges only
```
 s I(b) + ξ [Σ m_i log(p y_{S_i})+Σ b_i log(p y_{Y_i})+r log(p y_R(ρ_R))]
```
against these two gains plus η. The U/V active averages cancel exactly.

This gives a concave physical sufficient-contradiction test with ONE blocking row mixture. For b_i<w_i the residual support is fixed after removing both S_i. On that support let D(b)=max_l(M_l−Σ_i b_i v_li) over actual positive open rows and all singleton indicators, with M_l=p μ(R_at_b0∩row_l) and v_li=p μ_{Y_i}(row_l). Thus p y_R<=D(b)/r, and −r log(D(b)/r)>=r−D(b). Subtracting these upper expenses from the price lower bound gives a concave function of b (the entropy I(b) is convex: its Hessian diagonal entries 1/(w_i−b_i) with subtraction of the all-ones matrix divided by r are positive semidefinite by Cauchy). The last term ξ(r−D(b)) is the minimum over genuine affine old-row bills. On a closed interior range of b, finite convex minimax yields ONE common row mixture blocking the positive test if the maximum is nonpositive; there is no independently chosen residual row for each direction. At each interior optimum for a fixed mixture the derivative test is
```
 log(1+m_i/b_i) = κ_i + s log[r/(w_i−b_i)]
                  + ξ[log(p y_{Y_i})+1−mean(v_li)],
 κ_i=1/(eL)+log(1+L²d'_i).
```
This tests a quantitative actual rate of removing the same blocking neighborhoods. It does not prove that the real row mixture has the requisite removal rate in the exponentially small marker regime.


## 8. Charging the remaining branch on its actual marked record law

For an actual capped pair projection Γ of a real failed mask E, assume Γ<=L ν_iν_j/max(u_i,u_j), let δ be the physical product-prior mass of E, and let b=Γ(E)>0. Then
```
 integral_E max(u_i,u_j) dΓ <= Lδ .
```
In particular under the actual conditional failed-mask projection both expected old prices are at most Lδ/b, and both mean negative log prices are at least log(b/(Lδ)). If ν_i<=C_i μ, original stationarity, v<=1 and θ>=0 then imply
```
 s H(Γ_i given E) >= log[b/(Lδ)] − ξ(1+log p) + η − s log(C_i/b).
```
Indeed the conditioned unary has density <=C_i/b against μ, so E log(1/μ_x)≤H+log(C_i/b); the pointwise stationarity formula gives −log u_x≤s log(1/μ_x)−η+ξ(1+log p). This is a lower, not an upper, entropy bill on the ACTUAL low-low state law.

For a polynomial actual first-failure mass and a polynomial true old cap, Dot-2 R39's weighted KST upper bound implies a genuine wrong-sign biclique on these low-old-price endpoints, on the same physical pair. To see the scale, if a mask has no K_{k,k}, its product mass restricted to atoms ≤a is at most `[O(k²) C a]^{1/k}` (average common neighbor intersection of k different independent labels plus the repeat probability). Integrate this bound against a^{-s}, using u≥K μ^s, to get weighted intensity <=`K^{-1}(O(k²) C)^{1/k} M^{1/k−s}/(1−ks)`. For true polynomial prior domination, usual M≤p^{−(1−o(1))/s}, and flow intensity ≥p^{-D}, k=floor(1/((D+3)s)) suffices eventually. This is a real marked obstruction, NOT a proof of an original-score violation. In particular projecting a wrong sign on two endpoints does not pay foreign signs on the original histories. If instead retain one actual full first-failure record event of polynomial mass under validated forest caps, Round 40 replay may install whole relative-present motifs on that same event. The previous missing/failed sign remains wrong; for a prime H a constant-sign blow-up of a wrong index pattern cannot by itself repair it, since different shore blocks are modules in that restricted decorated graph. No exact cyclic geometry is silently inferred.

### When finite atom order actually removes a low-low obstruction

Suppose one failed branch has actual endpoint cutoff u_x≤p^{-B} and projected unary dominated by p^{O(1)} μ, and all old atoms obey u_x≥K μ_x^s with K=p^{-o(1)}. If the owner additionally has order n≤p^{C/s} for fixed C<B, then μ({u_x≤p^{-B}})≤p^{-(B−C−o(1))/s}; this branch has superpolynomially small actual mass. The same works with a true bulk lower-atom condition. The full normalization does not give either an upper bound on order or a bulk lower atom bound, so this is a genuine conditional window, not a way to dismiss the low-low branch in the arbitrary optimizer.


## 9. Broad escaping centers forced by one tilted original-prior comparison

This upgrades a scalar cold toll to an actual outside stock. Assume BOTH cold marker/receipt directions satisfy §7, the two nonempty marker masses m_i=μ(S_i) are at most (1+o(1))/p and each m_i≥p^{-O(1)}, while min w_i=p^{-o(1)}. Put m=Σm_i, w=Σw_i, and use one finite packet cap L for which κ=max κ_i≤1. Let
```
 β=exp(20[1+t log p+s max_i log(1/m_i)]),
 q=min_i w_i/(64β),
 V=3+λ+κ/ξ+(1+λ)[log(1/w)+2log 2].
```
In the sparse asymptotic setting s,ξ=o(1), so β=p^{o(1)}, m=o(q) and q=p^{-o(1)}. If wV=o(1) (as in the usual hard regime with κ small), there is an ACTUAL center stock E of mass >q/10 disjoint from S with, at EVERY center x in E,
```
 p μ(N(x)) >= 1−wV,
 p μ(N(x) intersect S) <=wV,
 p μ(N(x) intersect (Y_A union Y_B)) <=2wV.
```
Consequently the physical bank Z=N(E) minus (S union Y_A union Y_B) has μ(Z)>=(1−4wV)μ(E), via a genuine ordinary positive transport. It is disjoint from those actual selected banks, not necessarily from the original surplus T\Y. This is a new forced diffuse outside first receipt, not a proof it returns to the prescribed arms.

**Proof.** Exclude any additional actual center stock C disjoint from S of ordinary mass c<=q/10 (including the case c=0). Set Y'_i=Y_i\C, w'_i=μ(Y'_i), and w'=Σw'_i. Trimming these o-relative pieces increases the verified cold integral by only 1+o(1); use κ to bound the actual new κ_i as needed. Use ONE tilted prior `barρ=(1−q)μ+q(μ_{S_A}+μ_{S_B})/2`. Expose the true two marker priors at weights m'_i=(1−q)m_i+q/2, expose C at weight (1−q)c, give each true Y'_i prior weight b_i=(1−q)w'_i/4, and put the ONE leftover in its actual residual law. The source and receiver price comparison for each pair in §7 holds at these weights; in particular each b_i>=β m'_i for sufficiently large p, so its binary price term is at least m'_i log β. Total active error is at most ξq because p E_{barρ}θ≥1−q from the original exact active mean. All those proper-support comparisons use the same list of physical subsets/conditional priors.

Let B=w'/4 and r=(1−q)(1−m−c−B). Let A range over actual sparse rows centered outside S∪C and the actual singletons there, measured on V\(S∪C). If none of these rows/singletons satisfies
```
  1−p μ(A)+(p/4)μ(A intersect (Y'_A union Y'_B)) < B V ,
```
then the residual radius contribution is bounded by p y_R<= (1−q)(1−B V)/r. The inequality −r log(p y_R)>=r−(1−q)(1−B V) then returns ξ[(1−q)(B(V−1)−m−c)] to the old score test. Empty residual cannot occur in the stated width regime.

For completeness the original entropy bill of the split is at most
```
 Σ_i m'_i log(1/m_i)+(1−q)c log(1/c)
 +(1−q)B[log(1/w')+H(w'_i/w')]+1−r .
```
The residual entropy contribution uses −r log r<=1−r, dropping actual nonpositive log(1−q) and log(3/4) terms. The actual Y'_i radius upper bound contributes at most ξ(1−q)B[log(1/w')+H(w'_i/w')]; for marker and C parts use ξ log p per unit mass. Together with the κ cost of B and the entropy cost (1−q)B, all B expenses are canceled by ξ(1−q)B(V−1), since w'≥w/2. Remaining expenses are the marker costs, the active ξq and terms of order t(q+m+c)+(1−q)c[s log(1/c)+ξ log p]. They are strictly less than Σ_i m'_i log β: use m=o(q), c<=q/10, log(10/q)=o(log p), and c log(1/c) decreasing as c decreases in this range. This would give a strict ORIGINAL score violation. Thus the literal row test must succeed. It cannot be a singleton, since the original atoms are tiny and B V=o(1).

For its real center x outside S and C the mass deficit 1−p μ(A) also bounds p μ(N(x) intersect (S union C)) because original ambient positive degree is <=1/p. The row test gives the displayed wV bound on its deficit and marker mass, and p μ(N(x) intersect Y) <= w' V+B V<=2wV. This holds for some actual x for EVERY arbitrary C of mass <=q/10; otherwise choose C to be the entire stock of all such centers. This proves diffuse width. Lastly use the true ordinary subflow p μ_x μ_z on actual x∼z from E to Z. Both endpoint caps follow from the same ambient sparse rows, and its mass is at least (1−4wV)μ(E); hence the true receiving bank width follows. When t^2 log p is bounded and min w_i^t has a positive fixed lower bound, q^t remains bounded away from zero (use m_i≥p^{-O(1)} and s<=t). Thus in that hard scale the new stock has material old rank under the known inherited AM floor. It has not been made compatible with the prescribed missing private return; forcing it to return to the same pinned roles is the next genuine step.

### Tilted-rank obstruction on ultrathin actual arms

Round 40's all-three-cap rooted test requires polynomial old tilted stable budget K0. On a TRUE rooted arm T with stock prior ν and actual posterior ρ, put K=α_u weighted by density ρ/ν, i.e. K=max actual stable I in T Σ u_x ρ_x/ν_x. Testing u(ρ/ν)/K and v/ω(T) on the literal support (original proper comparison, not a transferred weight law) gives
```
 log K >= D(ρ||ν)+log(1/ω(T))−B_T(ρ).
```
In particular if ρ=ν_T and relative width w0=ν(T), then K=α_u(T)/w0>=e^{-ξ} μ(bank)^t w0^{t−1} by the true original floor. Ultra-small w0 on broad banks therefore forces, rather than rules out, enormous K. This remains a relevant-mass obstruction: for local optimal stable prices a′, matched exchange gives Eρ(u/a′)<=1, hence Eρ log_+(u/a′)<=1/e. Then
```
 ρ{log[u/(w0 a′)] < (1−epsilon)log(1/w0)}
 <= [t log(1/(μ(bank)w0))+ξ+1/e]/[epsilon log(1/w0)]
```
by (2) and Markov on log_+(a′/u). Thus on actual superpolynomially thin flat arms most labels can require the high tilt. It is incorrect to assume a universal polynomial tilt clamp from the original optimizer. One has to force genuinely wider relevant arms or use real matching without that clamp.

### Scalar limits and the fixed decoder budget

Writing ε_i=d_i/w_i<1, the cold charge of §1 obeys
```
 D_Ber^-(a_i ε_i||a_i) >= a_i(1−ε_i+ε_i log ε_i),
 D_Ber^-(a_i ε_i||a_i) >= (1−a_i ε_i)log[1/(1−a_i)]−h_bin(a_i ε_i).
```
Expand the two Bernoulli terms; for the first bound use (1−aε)log((1−aε)/(1−a))>=a(1−ε) and for the second drop the nonnegative aε log(1/a) contribution. Thus taking a tiny fixed relative error need not lose an unrelated additive term when the actual old rank is itself very small. With only one direction broad, the direct active bound from §1 is still valid; the diffuse escape argument of §9 genuinely uses both.

For the physical residual q-miss, a literal decoder union has an unavoidable mass budget not present for off-U deletions. If an actual failed return sublaw has q-unary≤D_q μ_U and J_0 is a fixed list of literal guard labels, set E_U=⋃_{b∈J_0}(U\N(b)). Its mass with b in J_0 and b missing q is at most D_q μ_U(E_U): every such recorded q lies in that one genuine union. Thus paying h of that loss by this strategy can require removal of at least h/D_q of the COMMON donor stock, even if each individual missing-label trace is extremely thin. In the equal-type q-miss fixture the exact uniform typed coupling attains this scale. This blocks replacing an actual cap transfer by a cheap union of all exceptions in U.

An alternative relative-entropy test can be stated without factoring any already-paid core. For one true legal core and one appended actual return branch let P0 be the product of those TWO whole records, E the one compulsory last positive edge; d=P0(E)>0. Let P be a genuine joined law supported on E and Δ=D(P||P0 conditioned on E). Suppose the remaining wrong signs in E have actual P0-mass≤e, and all-correct records have actual P0-mass≤G j, verified on the same true marginals. Let h=P(all correct). Binary log-sum gives
```
 Δ≥(1−h)log(d/e)−log2,     Δ≥h log(d/(G j))−log2.
```
Thus if d>e and Δ+log2≤(1−r0)log(d/e) with r0>0, then j≥(d/G)exp[−(Δ+log2)/r0]. This subtracts the compulsory sparse-edge cost log(1/d) exactly and does not charge the dependence within the fixed core. In the genuine tagged factorization where only the last z depends on x before its original marker conditionals, Δ is I(X;z)+log d, not a sum of independent old marginal discrepancies. The hard type alignment can have e on the same scale as d; neither small excess information nor old-cap conservation alone beats that ratio.

## 10. Check and status

Supplementary finite checks: 32,768 labelled six-label actual graphs were tested independently for the direct cold price transfer (184,320 genuine target-stable constraints and 327,680 numerical chord inequalities). Also 3,600 combinations of original incumbent income a, covariance e and damping b satisfy the Bernoulli chord/optimization inequality by direct evaluation; the threshold log(e−1)=0.5413248546 gives exp(log(e−1)−1)=1−1/e. These verify arithmetic only. The original-price comparisons, physical peeling and proved decoder are the actual arguments. In addition, the reset inequality was independently checked on 262,144 finite actual sign tables (64 tuples each); this tests its true sign and truncation accounting, not the asymptotic optimizer. Six existing Astra 6.2 Max tracks were given distinct new assignments. Independent agent audits also tested repeated decoding on fixed physical examples, modelled tiny tag failure under synchronized true flows, and checked a one-prior score bound; their scope is recorded in the handoff. No Lean compilation.

**PARTIAL.** A fixed qualifying two-thin slice has a real strict exclusion under the explicit shared-footprint / average-marker-energy condition. The general marker-to-private-reach transfer and strict overlap remain OPEN, hence no complete EH proof.
