# R239 — All-age corner-synchronous boxes on overlapping physical banks, with every corner-relative face paid

**PARTIAL for arbitrary H.** Original old-price framework only. Parent R238 49640e411c9b9f267e455199e4bf3e39efe1c6ca. Synchronized Dot1 94121133b29df8042bb91bc910d38487a8009866 (R114 CP02), Dot2 121c2b0230a10a43007e9de528035fa45dceb6c0 (R97 CP04), Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read intervening proofs. Dot1 R114 CP01 now preserves an actual ordinary-capped prescribed q,x JOINT root law, native marker-pair cap, and both private native widths in ONE real record with FREE markers; fixed A/B and ordinary product-planted marker pair remain unpaid. R114 CP02's perfect profile quotient is conditional on total absence with one fixed marker and all the others free; it is not the fixed two-marker setting. Dot2 R97 CP03 proves conditional stationary coordinate changes but only one triangular family of mixed signs; CP04 gives exact equal corners for ordinary full product stock. This checkpoint resolves the *coherent* box problem for nonordinary correlated histories on arbitrary overlapping banks, under the explicit leave-one-out envelope needed for R232. It sharpens simple transitive replay by preserving the same original corner submeasure and providing relative caps for every representative and any subset of extra labels, without assuming independent endpoint draws.

## 1. Symmetric panel lemma with simultaneous proper and full projection limits

Consider a finite actual support S and probability nu there. Let F be a legal relation on k>=2 distinct actual positions, invariant under a transitive permutation group Gamma of these positions. For a graph motif this means a subgroup of its actual automorphism group acts transitively on its roles; K2, a nonedge, homogeneous k-sets, cycles, and vertex-transitive types are examples. A relation with free signs is allowed only if its stipulated invariance is literal. Suppose d_x>0 and
$$
 \sum_{x\in T} d_x\le C
 \quad\text{for every actual }T\subset S\text{ containing no full legal F tuple}.
 \tag{239.1}
$$
Fix 0<epsilon<1. Set A=max(4,4C) and assume
$$
 A\nu_x/(\epsilon d_x)\le1\quad(\forall x).
 \tag{239.2}
$$
Then there is a real Gamma-invariant law L on F tuples, common unary q<=nu and mass >=1-epsilon, such that EVERY nonempty projection J of size >=2 satisfies
$$
 L_J(y_J)\le E_k\,\min_{j\in J}d_{y_j}\prod_{j\in J}\frac{\nu_{y_j}}{d_{y_j}},
 \qquad E_k=2^{k+3} k A^{k-1}\epsilon^{-k}.
 \tag{239.3}
$$
There is no inference of one simultaneous law from separately bounded face marginals.

**Proof.** For any probability rho with A rho_x/d_x<=1, retain actual labels independently with these probabilities. Give each retained label capacity d_x. While a true legal F tuple remains on positive residual capacities, put the minimum of its k capacities on that tuple and subtract it at all k labels. Each step saturates a coordinate; the actual remaining positive stock is F-free and has total residual capacity <=C. The expected initial sampled capacity equals A. After averaging and dividing by A, the actual archive has mass >=(A-C)/(Ak)>=3/(4k), each labelled unary <=rho. Its J-face mass for fixed distinct labels is <=A^{|J|-1} min d_j prod rho_j/d_j: consumption at a fixed participating label is <=d_j, and all distinct labels in that face must have been sampled. This proves all face bounds at once; no selected tuple independence.

Now maximize mass in the compact finite LP of Gamma-invariant F-laws with every unary <=nu and every nonunary face capped as in (239.3). Variables can be one common mass per permutation orbit. By transitivity all role marginals coincide. If final deficit >=epsilon, take T={x:nu_x-q_x>0}, so nu(T)>=epsilon. On T apply the archive above with rho=nu_T, possible by (239.2). Every legal F tuple wholly inside T must hit at least one saturated nonunary face slot. Otherwise its entire Gamma orbit can be increased a positive amount: all unary residuals on its labels positive, and invariance maps every potentially affected face slot to one of this tuple's slots with the same cap and same current mass. Finite many constraints, so a sufficiently small increase is feasible. For any one face type J the archive mass using saturated face slots is at most
$$
 \frac{A^{|J|-1}\epsilon^{-|J|}}{E_k}
    \sum_{\text{saturated slots}} L_J(y_J)\le \frac{1}{2^{k+3}k}.
$$
The sum on the RHS is at most 1, total current mass. Summing over all nonunary face types gives <=1/(8k), contradicting that the archive has mass >=3/(4k) and every tuple must be blocked. Done. The archive itself need not have symmetric optimized rows; only its use as a witness to an unsaturated orbit matters.

A crucial useful reformulation of (239.3) is, for ANY chosen representative j0 in the specified face J,
$$
 L_J(y_J)\le E_k \nu_{y_{j0}}
       \prod_{j\in J\setminus\{j0\}}\nu_{y_j}/d_{y_j}.
 \tag{239.4}
$$
For singleton J the bound is just nu without E_k. In particular with k=2, sign e, take d=w, the original opposite-compatible price u for red or v for blue. The omission stock is w-compatible so C=1, and (239.3) gives the genuine native pair tariff E_2 nu_a nu_b/max(w_a,w_b). For a vertex-transitive omission-certified motif use d=(uv)^b and its weighted omission C as in R232/R238. No assertion that arbitrary prime H has a transitive representation.

## 2. Arbitrary correlated history, overlapping banks, exact common representative law

Fix r original roles (distinct physical positions; quotient any intended equal roles before processing). A physical history parameter h0, if present, is held exactly fixed throughout. Let P be a subprobability of mass g on actual injective role tuples x_1,...,x_r and h0, with any stipulated legal relation R on them (not necessarily just pair signs). Banks may OVERLAP or coincide as subsets of V; the actual P support requires distinct labels whenever intended and the actual guard signs. Assume the measured original leave-one-out envelopes
$$
 P(x_j,H_j)\le L_0 m_{x_j}^{\,1-a_0 s} T_j(H_j),\qquad |T_j|\le1,\quad j=1,\ldots,r,
 \tag{239.5}
$$
where H_j consists of all other actual coordinates and h0. These may be subprobability reference upper measures, not independent distributions or compatible records. Original m is fixed. Let F_i be transitive panels as above, size k_i>=2, with actual omission d_i and C_i on any supplied physical fiber and d_i(x)>=D_i m_x^{b_i s} (for standard old d=(uv)^b take D_i=K^b, b_i=b). Internal panel bits and guard requirements are fixed in the relevant role. We do not assume width at every arbitrary externally pinned prefix. Use the hard M bound only through the explicit sampling condition below.

**Claim.** For any measured thresholds tau,epsilon>0 satisfying the finite feasibility conditions, one actual expanded law Q has mass >=g-r! r(tau+epsilon), all physical labels distinct across roles, all possible transversals legal in R, and invariance under the product of the Gamma_i. EVERY transversal has precisely the SAME original tuple sublaw q<=P, including common h0. Moreover for any fixed representative in EACH block and any specified subset of extra labels in those blocks, the projection satisfies
$$
 Q_{\rm face}(x_{\rm corner},h_0,y_{\rm extra})
 \le P(x_{\rm corner},h_0)
       \prod_{i=1}^{r}\prod_{y\in\text{specified extras of }i}
                  C_i^* m_y^{\,1-B_i^*s}.
 \tag{239.6}
$$
The constants are explicit below, depend on the fixed panel sizes/omission parameters and selected losses, NOT the least actual atom or the number of histories. A face with no representative in some blocks can choose a representative among its specified labels in each nonempty block, add one arbitrary representative in omitted blocks and integrate those missing reps. It then obeys the corresponding original projected P bound times the generic caps for specified extra labels. Common h0 may likewise be integrated. This gives all-face relative control, not just ordinary full-product density.

### Age sectors and native sampling recursion

Partition the actual P into at most r! decreasing-mass sectors (coarsest first, fixed deterministic role ties). Process each sector separately in its order. At intermediate step t, let A_t be the actual joint law on completed panels, still-unexpanded single roles, and the original h0. Initially A_0=P sector. Inductively all its representative projections are dominated by that original sector, every such representative tuple satisfies its original age order, and A_t is symmetric under each completed panel's Gamma_i. We also maintain (239.6) for ALL partial faces containing one rep of each completed panel, all unexpanded singles, h0, and any chosen extra completed labels. This is true initially.

Choose next unexpanded i. From the induction full point bound using any previous representative selection c and the original envelope T_i, and the age restriction, derive
$$
 A_t(x_i,H)\le L_t\,m_{x_i}^{1-a_t s}\,T_{t,i}(H),\qquad
 L_t=L_0\prod_{j<t}(C_j^*)^{k_j-1},\quad
 a_t=a_0+\sum_{j<t}(k_j-1)B_j^*.
 \tag{239.7}
$$
Indeed each extra physical label from an earlier panel has original atom >=m_{x_i}, because any choice of earlier representative together with x_i is one actual tuple in the original age sector. Thus m_extra^{-B_j^*s}<=m_i^{-B_j^*s}; transfer just that factor to m_i. The remaining reference is T_i on the history with those chosen representatives, times product original m of the extra labels. It has total <=1. This bound holds for every choice; A_t obeys their average. Average the references uniformly over all representative choices, making T_{t,i} invariant under each earlier panel group. This avoids a hidden choice of favorable symmetry-breaking history.

Discard actual H for which A_{t,-i}(H)<tau T_{t,i}(H); total loss <=tau and the deletion is symmetric. On every other positive history use its genuine conditional probability nu on the original i-bank cofiber. Then nu_x<=L_t/tau m_x^{1-a_t s}. The panel lemma feasibility (239.2) holds if
$$
 A_i L_t(\epsilon\tau D_i)^{-1}
           M^{1-(a_t+b_i)s}\le1,\qquad A_i=\max(4,4C_i).
 \tag{239.8}
$$
Apply the actual panel lemma with this nu, error epsilon, d_i. Choose any deterministic symmetric conditional solution depending on the actual nu and allowed tuple relation, which are identical under earlier history permutations (they specify all earlier panels, not a preferred representative). Hence the kernel respects previous symmetries as well as Gamma_i. Integrating it against A_{t,-i} produces A_{t+1}. Its mass>= (1-epsilon)(|A_t|-tau); each new representative projection is dominated by A_t since local unary <=nu. Thus all transversals continue to lie in R and preserve induced signs. Because every representative selection is injective in the actual original relation, no two labels from DIFFERENT panels can coincide: choosing those labels together would violate injectivity in R. Within each panel labels distinct by its own definition. No disjointness of nominal banks was necessary for this argument. Common actual h0 is never copied.

The local conditional face bound (239.4), with any representative, is <=nu_rep times product of generic factor per specified extra, with
$$
 B_i^*=a_t+b_i,\qquad C_i^*=\max(1,E_{k_i}L_t/(\tau D_i)),
 \tag{239.9}
$$
where E_{k_i}=2^{k_i+3} k_i A_i^{k_i-1}epsilon^{-k_i}. For extras nonempty, multiplying E_{k_i} into each factor is safe, and for empty extras the exact unary bound has no extra constant. This is a true measured conditional face of the same selected panel. To obtain the partial bound (239.6) at the next step integrate the omitted new labels first, apply this local face bound times A_{t,-i}(H) (so nu_rep times that factor is exactly A_t with the chosen rep), then integrate omitted older extra labels and apply the inductive partial bound. Constants do not depend on omitted labels or history. This proves (239.6) for all designated partial faces, not just a generic full record cap followed by a potentially huge sum. It also proves the full point bound needed for the next (239.7).

All new labels in the supplied i-cofiber have the required age order relative to any earlier chosen reps and remaining roles, as every legal transversal is dominated by the original sector. This proves the needed age property inductively. There is no assertion that the originally distinguished first endpoint has a different age from the alternatives.

After r steps sum sectors. All representative projections coincide because Gamma_i is transitive, history and all other coordinates unchanged by group action; the common q<=P by sector-wise domination. Every expanded record belongs to a unique original age sector (any of its corners has that sector); alternatively summing bounds over sectors also gives (239.6) with the max constants, since P sectors sum to P. Mass loss <=r! r(tau+epsilon). Thus for original fixed r,k_i,b_i and fixed polynomial L_0,D_i^{-1}, take tau=epsilon=p^{-D}/(2r!r) for any desired fixed D. Recursion gives fixed exponents a_t,B_i^* and polynomial constants L_t,C_i^*. Hard M<=p^{-(1-o(1))/s} then verifies (239.8) uniformly late. If g>=p^{-J} choose D>J for near-full relative mass. If a truly ancient P has smaller g, retain the actual finite criterion (239.8) and losses, not a hidden relative guarantee.

## 3. Special mixed native boxes and arbitrary partial extra projections

For k_i=2, F_i is a genuine pair with the chosen red or blue diagonal sign. Group swaps are independent across all coordinates, hence an exact common corner sublaw q for ALL 2^r physical corners, with actual simultaneous OFFDIAGONAL coherent signs if the original P consisted of copies of a fixed signed template. This includes arbitrary correlated P and arbitrary atom ages under (239.5), unlike the ordinary-product CP04 proof. In the full 2r-face, (239.6) can be sharpened by retaining at each expansion the exact native denominator max(w_i(x_i),w_i(y_i)) rather than replacing it by D_i m_other^{b_i s}. It gives for any corner c a bound
$$
 Q(x,y,h_0)\le P(c,h_0)\prod_i
 \frac{E_2 L_t}{\tau}\,
 \frac{m_{\text{other }i}^{1-a_t s}}{\max(w_i(x_i),w_i(y_i))}
 \tag{239.10}
$$
with its actual ordered-sector constants and old w_i=u for red, v for blue. Both numerator and denominator refer to the SAME physical endpoints. For partial faces the generic bound (239.6) has already been proved without summing a product of possibly non-normalized atom-power references. Only relative one-coordinate envelopes, not arbitrary correlations plus separate small marginals, were used to construct the law.

For homogeneous k-panels or any vertex-transitive omission-certified F_i, the same statement applies with arbitrary representatives of all actual panels and identical one-corner law. Nontransitive panel types are not automatically covered by symmetry; R232/R109 give nearfull transversal-wise domination on such preexisting masters but not the exact common marginal through this orbit argument. If an initial legal R already encodes extra foreign signs on the shared history, they are preserved on every real transversal. No graph editing, nominal boxtuple labels or independent replacement of a common separator is used.

## 4. Audit, collaboration, and actual boundary

- Finite symmetric LP proof uses true saturated face slots INCLUDING proper faces; merely maximizing a full-tuple capped law would not give (239.3) on proper faces. The obstruction sum uses archive face limits, not multiplying unrelated marginals. Transitive symmetry gives equal unary residues and every orbit member uses an equally available face slot.
- Role-bank overlap is harmless here ONLY because the original relation is genuinely injective (or explicitly identifies intended repeated roles before construction). Each possible transversal is simultaneously physically legal, so a physical duplicate between any two panels is impossible. Kept shared history labels are checked by the original relation; no arbitrary independently sampled history is called the same.
- Relative face bound obtained by conditional projection and induction, avoiding divergent sum of atom-power references. Symmetric averaging of the reference BEFORE low-history pruning is essential; choosing one arbitrary old corner to define the exceptional set could break exact swap invariance.
- Checked finite 100 random original laws on all distinct pairs of six actual vertices with overlapping identical banks, symmetric conditional flow updates, no violations of global 4-label injectivity, swap invariance, exact equal corner marginals or domination (max numeric excess 7e-18). The general symmetric LP and age envelope proofs above are analytic, not inferred from computation. No Lean, no new workers in this automatic tick.
- R97 CP02 ordinary capped coherent box proof, CP01 actual tensor injectivity, CP03 stationary native transitions and CP04 exact orbit symmetry checked at stated scopes. The tensor theorem without coherent signs cannot be used to replace (239.5), nor does CP03's sequential lower-triangular path assert both directions simultaneously.
- Dot1 R113 CP06 and R114 CP01 are genuine stronger free-marker prescribed q,x ordinary source theorems; native marker caps do not give all-role leave-one-out envelopes automatically. To use (239.10) on their actual full six-role master one must prove those envelopes for THAT history, not assume them from unconditioned marker or donor marginals. Fixed-A/B marker restriction can destroy saturated marker rank, exactly as their proof warns.

**OPEN first implication:** obtain a genuine legal master with REQUIRED polarized/offdiagonal signs for fixed preassigned banks (or a strict full original-rank contradiction if no such master exists). The theorem closes symmetric coherent composition with measured all-role envelopes even for ancient overlapping actual banks; it does not force a new sign different from the one already present in R. All corners can coincide in legal profile, so arbitrary cyclic holonomy, strict overlap and initial Narrow-role Width are still open as needed for arbitrary H. No complete EH claim.
