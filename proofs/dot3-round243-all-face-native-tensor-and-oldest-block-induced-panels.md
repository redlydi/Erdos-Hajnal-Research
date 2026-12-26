# R243 — All mixed faces of native AND matching; induced oldest-block panels preserving omit-one caps

**PARTIAL for general EH.** Parent R242 `7540ee965cc99053f7e89f5cd56a25516c2e3101`. Actual final synchronized inputs: Dot1 R118 `ffe416c9d59a6f211d839cb89352e579e39e0ae3`, Dot2 R101 `9d78a698028b8a3b816173db20901eb5a1559853`, Astra CP42 `5fc24a5cfca968db4c0cf05554d88ad79b26578a`, Grok `02608ab3b22116892de8d1c510f055d47477b3f9`; also read Astra2 CP03 `c752a33b56b4289ceaec8326692a5b388aa3f245`. R118 CP01–04's actual oriented and robust quotient receipts and R101 CP01–05's module, native row, omit-one and rooted motif results are used within their stated assumptions. This checkpoint makes two new multi-role composition interfaces precise: (a) the old R96/R97 AND-seam law can preserve a genuinely correlated source and **all** mixed projections, with a priced off-diagonal error bound not containing unnormalized omitted native rows; (b) an actual oldest comparable age BLOCK of arbitrary supplied all-age histories admits simultaneous literal induced motif expansion with all omit-one caps, without an externally supplied coarsest-first leave-one-out envelope. Neither result creates the polarized word missing from every actual prototype.

## 1. Finite native energy and product-clone construction for arbitrary normalized measured references

Fix d>=1 and one original sign e_i per coordinate. For red take old u prices w_i, for blue take v; a conflict of same label is included for energy accounting, but actual clone sign edges are always between DISTINCT physical labels with the indicated original sign. Let each nu_i be a genuine probability on its actual physical bank (arbitrary overlap). Write nu=product nu_i and
$$
 \Delta=\max_{i,x}\nu_i(x)/w_i(x).
$$
No lower bound on least atom. Let P be a true subprobability on injective d-role physical tuples x, total W<=1, with P(x)<=D nu(x), D>=1 fixed or measured. It may have arbitrary further joint constraints and true guard bits. All additional actual constraints of P remain on both x and y. Given 0<omega<1 set
$$
 \tau=\omega/4,\quad \delta=\omega/(16D),\quad
 \epsilon=\omega\delta/(32Dd),\quad L=\lceil32\epsilon^{-2}\rceil .
$$
Assume
$$
 \Delta\le\min\{\epsilon/4,\omega/(16D d^2 L)\}.       \tag{243.1}
$$
This measured test suffices; constants deliberately conservative.

**Claim.** There is an actual symmetric law F(x,y) with common corner marginal q<=P, mass >=W-omega, such that all 2d labels distinct and x_i,y_i carry e_i for every i. Furthermore it has the following simultaneous face caps:
* For a specified full old corner x and a subset J of new coordinates,
$$
 F_{x,y_J}(x,y_J)\le {D\over\tau}P(x)
   \prod_{j\in J}{L\nu_j(y_j)\over \max(w_j(x_j),w_j(y_j))}.       \tag{243.2}
$$
For empty J the exact domination q<=P holds. The bound also holds with the two corners exchanged.
* For arbitrary I of old coordinates and J of new ones, put
$$
 k_i(b)=\sum_c{\nu_i(c)\over\max(w_i(c),w_i(b))}.
$$
The true mixed-face bound is
$$
 F_{x_I,y_J}\le D
 \prod_{i\in I\setminus J}\nu_i(x_i)
 \prod_{i\in I\cap J}{L\nu_i(x_i)\nu_i(y_i)\over\max(w_i(x_i),w_i(y_i))}
 \prod_{i\in J\setminus I} L\nu_i(y_i) k_i(y_i).             \tag{243.3}
$$
Every such face has also the bound obtained by swapping x,I with y,J. In particular k_i(b)<=1/w_i(b). These are actual finite face projections, not a sum over an AP reference of unbounded total mass.

**Proof.** The elementary energy inequality in R118 CP03 works for ANY probability rho, even without R237 ordinary price receipts. Independently generate Poisson counts with rate T rho_x/w_x at physical x. Remove a cheaper label occurrence on each actual unordered conflict pair (including duplicates). Actual retained set has original rank <=1, whereas expected added rank is T and expected deletion overestimate is T² E(rho)/2, with
 E(rho)=sum over ordered conflict xy including equality of rho_x rho_y/max(w_x,w_y).
Hence 1>=T-T² E/2 for all T, implying E>=1/2. If max rho_x/w_x<=1/4, the diagonal contributes <=1/4, so actual offdiagonal sign energy >=1/4. The blue variant uses the old clique budget. No graph edit or assertion about a clone being an actual original vertex.

For each i, take N arbitrarily large, with n_i(a)=floor(N nu_i(a)) auxiliary clones over a. For each unordered actual e_i pair ab put exactly
 e_i(a,b)=floor(N L nu_i(a)nu_i(b)/max(w_i(a),w_i(b)))
edges chosen uniformly among all pairs of their clone fibers, independently between distinct physical fiber pairs. For finite original data all choices feasible at sufficiently large N. If a candidate independent clone set has at least epsilon N vertices, its fibers have fractions r_a and mass a0=sum nu_i(a)r_a>=epsilon. Then rho_a=nu_i(a)r_a/a0 has max rho_a/w_i(a)<=Delta/epsilon<=1/4. By the energy above the probability of independence of that fixed clone set is at most
 exp(-N L a0²/8+|V|²).
This follows from elementary hypergeometric avoidance in each fiber; actual unordered energy is half the ordered energy and flooring loses at most one per pair. Since L epsilon²>=32, a union bound over <=2^N choices is <1 at sufficiently large N. Freeze a clone graph for each i with independence number <epsilon N.

Remove an independent set I and its current closed neighborhood whenever |I|/|N[I]|>delta. The chosen I's form one independent set in the original clone graph, so all removals together cost <=epsilon N/delta. Each remaining factor has a(G_i)<=delta. By Ágnes Tóth, [arXiv:1112.6172](https://arxiv.org/pdf/1112.6172), Thm 3, a two-factor categorical product of such graphs has a<=max factor a when both <=1/2; induction gives independence ratio <=delta for their mixed d-fold product. This is a cited finite combinatorial theorem, not an independence assertion about any physical conditional laws.

Trim P-density below tau relative to nu (total lost <=tau). Before the auxiliary pruning choose for each actual tuple x at most floor(N^d P(x)/D) available clone tuples over x, taking as many as possible. Total shortfall up to a rounding o(N^d) because P/D<=nu and each fixed tuple fiber size divided by N^d tends to nu(x). The chosen set is arbitrary inside these counts. On removing factor-pruned clones, total deleted tuple count <=d epsilon N^d/delta.

For injectivity, the original P tuples are injective already. Additionally delete any selected row clone tuple with coordinate j adjacent in factor j to ANY clone belonging to the physical fiber of another coordinate i!=j's label. The fraction of ALL product clone tuples of this type is at most
$$
 L\sum_{a,b}\nu_i(a)\nu_j(a)\nu_j(b)/\max(w_j(a),w_j(b))
 \le L\Delta.
$$
This counts real factor edges and is valid if a lies outside bank j (then nu_j(a)=0). Sum over ordered i!=j. A tensor-edge match of surviving rows cannot identify any x_i=y_j with i!=j, because that would use just such an excluded factor edge from x_j to a clone of x_i. Equality on its own diagonal was already excluded by factor construction. Each row or col corner is internally injective.

Take a maximal matching in the true surviving auxiliary tensor graph induced on selected tuples. Its unmatched rows are independent, at most delta N^d. Give BOTH orientations of each matching edge mass D/N^d and project to actual x,y. Each source clone tuple used once in that oriented law, hence the identical corner marginal <=P (the exact selected count ceiling). The aggregate lost mass is at most
 tau + D[d epsilon/delta + d(d-1)L Delta + delta] + o(1) < omega
for large enough N and (243.1). All outcomes are actual original signs and tuple constraints; auxiliary matching only accounts for capacities.

Now fix actual x and y_J. Since every oriented source clone tuple appears at most once, count possible SOURCE clones whose j-coordinate has any edge into the specified y_j fiber when j in J, and otherwise unrestricted source x_i clone. Per-coordinate counts are at most e_j(x_j,y_j) for the former and n_i(x_i) for the latter. Multiply, then scale D/N^d. This uses no sum of native product weights over omitted y. The resulting bound is D nu(x) times the product of the displayed conditional factors; use P(x)>=tau nu(x) on the retained stock. This proves (243.2).

For (243.3) use the SAME SOURCE-clone injectivity: at a paired coordinate count e_i(x_i,y_i), at an old-only one n_i(x_i), at a new-only one at most sum_c e_i(c,y_i), and at an omitted coordinate count N. Their product bounds the number of oriented matching records even when some old coordinates are omitted. Notice that counting the NEW clone alone at a new-only coordinate would not be justified by matching: a mixed corner need not determine a matching edge. Multiplying the stated upper bounds proves (243.3). Symmetry gives the reverse. All statements are about the ONE chosen matching, not independently selected face laws. QED.

## 2. All-face omit-one and a paid induced-sign cleaning test

If all measured bases satisfy nu_i<=p^E m (ordinary dominated, possibly on different actual physical stocks), the hard old point floor gives Delta<=p^E K^-1 M^{1-s}, superpolynomial-small. More generally nu_i<=p^E m^{1-Bs} gives Delta<=p^E K^-1 M^{1-(B+1)s}. Thus (243.1) holds at fixed p-power D,omega^-1, for late hard owners. All constants are fixed functions of d,E,B and the density/loss exponents, no min atom. The theorem itself applies to any true probability bases with the measured test.

With ORDINARY dominated bases, (243.3) proves the **entire omit-one family** of R101 CP04 for F: orient the formula so the distinguished retained coordinate belongs to the old corner. If it is old-only its factor is ordinary; if it is paired use max(old,new price)>=new price to charge the inverse price to the other label. Every other retained factor is at worst an ordinary atom times one fixed inverse power using the point floor. Thus for every nonempty mixed face and every chosen distinguished label the bound has that distinguished atom to the ordinary power, other atoms to fixed AP powers. This strengthens R96's full native pair cap and R97's injectivity to full partial faces of a SINGLE genuine AND law, not inferred by summing a product of native rows. If the references are only AP, use (243.2) with the original P face caps; ordinary omit-one does not automatically follow from AP bases.

For offdiagonal i!=j the two orientations of (243.3) give the particularly useful bound
$$
 F_{x_i,y_j}(a,b)\le D L\nu_i(a)\nu_j(b)
        \min(k_i(a),k_j(b))
 \le {D L\nu_i(a)\nu_j(b)\over\max(w_i(a),w_j(b))}.          \tag{243.4}
$$
Thus the paid cross error is proportional to ONE measured native pair area at each foreign pair, not a product of d inverse native row sums. For any prescribed cross bits (need not be equal to the old inner T bits), let Bad_ij be the actual wrong physical pairs. Then the same matching, rejecting every wrong record, has remaining mass >=
$$
 W-\omega-D L\sum_{i\ne j\ \mathrm{required}}
       \sum_{(a,b)\in Bad_{ij}}\nu_i(a)\nu_j(b)\min(k_i(a),k_j(b)).       \tag{243.5}
$$
All old face limits survive. If cross constraints are invariant under swapping the two corners, the resulting law remains symmetric; for asymmetric requirements only both separate corner dominations survive. All same-corner/guard bits follow from the actual original P. This is a true general finite induced-sign completion criterion with no further unmeasured dependence: given the native-area receipt in (243.5), every required bit is enforced on one joint physical tuple. It does not force that receipt.

For example, on a prepared comparable age scale z=a^s, with atoms in [a^{C_1},a^{c_1}] and bases ordinary relative densities <=z^{-B_1}, D and loss chosen as fixed powers of z, all prices >=K z^{C_1}. Then sufficiently small measured reference-product cross error z^e pays (243.5) with a fixed e. The mixed bounds can be used after actual history-specific preparation, not after silently replacing its correlated P by independent source marginals. A broad product rectangle from R98/R241 is not automatically known to retain the old joint law; that input must be verified. For general p-polynomial ordinary cross error and arbitrarily ancient prices the RHS of (243.5) can still be large. The equality cap and offdiagonal count should not be confused.

## 3. Actual oldest-block composition without the external conditional envelope; all omit-one faces survive

We now give a distinct direct coherent replay theorem that forces all inherited foreign signs of a supplied oldest-block history, without needing the cross receipt in (243.5). Uses the actual local panel LP R239 (transitive) and Dot1 R115 CP03 (nontransitive), plus oldest-block relative reduction R117 CP04. In contrast with R239, a full original AP cap on the whole starting law suffices for the block, not all original leave-one-out envelopes. In contrast with R101 CP05, ANY fixed number of original roles in this oldest block can be expanded together, not just one rooted role. Each retains its physical role bank and its actual guard/history bits.

Assume actual injective old law Gamma of polynomial mass, all AP faces fixed powers. For the omit-one conclusion additionally assume every old nonempty face satisfies the omit-one family in R101(101.5). Partition each tuple by its oldest comparable-age suffix G: sort j_i=s ln(1/m_i), include all oldest consecutive roles until the first downward gap larger than factor 2, using fixed tie order. Use geometric bins [J,2J) for the maximum j_i, J=2^k j0 where j0=(1-o(1))ln p is a verified all-atom lower bound. Let z=e^{-J}. All labels in G have ages in [J/2^{d-1},2J], all other labels h are no older than max age. For each fixed G,bin and h, actual full cap gives
$$
 \Gamma_{G,J}(h,x)\le z^{-A_1}\prod_h m_{h_i}\prod_{i\in G}m_{x_i}
$$
for a fixed A_1: absorb all inverse AP powers using j_i<=2J and all p-powers using J>=j0. Discard h with true sector marginal <z^{D_0}\prod_h m_{h_i}; summing ordinary product reference, total loss across finite G and geometric bins <=2^{d+1}e^{-D_0 j0}, arbitrarily polynomial-small. Remaining actual conditional P=P_{G,J,h} has full point cap <=z^{-A_1-D_0}\prod_{i\in G}m_{x_i}. All actual banks and guard bits are retained. The source family may be indexed by G; one can keep the branch tag, or restrict to a fixed G of polynomial mass before expansion. No claim that all histories have the same G.

For each role i in fixed G prescribe a fixed finite injective panel motif F_i, with a weighted omission certificate on every actual stock omitting it (choose d_i=(uv)^b from the genuinely independently certified proper motif, or d_i=w_i for a signed pair). The old point floor implies d_i>=z^{B_i} for fixed B_i on this measured age range, absorbing K. We build one actual conditional law on all panels, such that **EVERY transversal of choosing one label from each panel with the old h is in the old support**, and its actual projected law is <=the original P. In each panel all specified bits are literal. If all panels have transitive legal role symmetry, every transversal has exactly the same sublaw q<=P. Otherwise only separate domination is asserted; this still keeps every designated original corner as a sublaw of the original history.

**Finite induction.** At stage t current actual joint law A_t has every existing transversal legal and dominated by P, and full raw cap <=z^{-C_t}\prod m over all current real label positions. Initially this is the true conditional input above. Choose next role i (any order within G). Let H consist of the entire other current panels and remaining singles, h fixed. Drop actual H whose current marginal <z^{D_1}\prod_{H}m; total loss <=z^{D_1}, exactly by summing ordinary products. The real conditional source sigma of original i labels thus satisfies sigma_x<=z^{-C_t-D_1}m_x, supported on actual i-cofiber of that full history. In particular EVERY member of its support matches every previously selected panel label in precisely the required inherited bits. Panel eligibility remains on that original physical bank and age interval.

Apply R115 CP03 actual same-source panel LP (reviewed proof: dual low unary bins, one independent sample, actual deletion of high face slots, omission contradiction) with error z^{D_1}; in the transitive case use R239 symmetric panel LP. All its sampling probabilities are <=fixed inverse power of z times max sigma/d_i, which is <=z^{2^{-(d-1)}/s-C_t-D_1-B_i}, hence <1 uniformly late for these finitely many stages. This provides a single actual panel law of mass >=1-z^{D_1}, each individual named role <=sigma, full cap <=z^{-C'_t}\prod_{panel}m with fixed C'_t. For example for panel size k_i one may take C'_t=k_i(C_t+D_1+B_i)+(k_i(k_i+1)+2)D_1+c_i, where c_i is a fixed constant absorbing the explicit R115 CP03 constants (or the smaller R239 constants) at sufficiently small z. Indeed its low-bin threshold w0 is at least a constant times epsilon^{k_i+1}, sampling amplification <=constant epsilon^{-(k_i+1)}, and full face constant <=constant epsilon^{-k_i(k_i+1)-1}; epsilon=z^{D_1}. This recursion is finite and chosen before taking the hard limit. Integrate it with A_{t,-i}(H), whose raw cap is <=z^{-C_t}\prod_{H}m by summing one ordinary factor. New full cap <=z^{-C_{t+1}}\prod m, with C_{t+1}=C_t+C'_t explicit finite exponent. Choosing any representative of the new panel projects to a sublaw of A_t since sigma was its true i-law. All previously possible transversals retain domination and legality. Distinctness across different panels follows from injectivity of EVERY old transversal; within each panel actual motif distinctness. In the symmetric version previous panel permutations preserve both A_t and the cutoff, and the same conditional solution is chosen on equal conditional sources, so the existing and new symmetries remain. No reliance on separate independently chosen bank priors.

After finitely many roles loss <=2|G|z^{D_1}, full raw cap <=z^{-C_*}\prod m, and every transversal is dominated as above (equality between transversals if transitive). This is an induced coherent substitution of ALL oldest-block roles, not just a pairwise approximate native law. It preserves the given actual joint source, unlike product preparation based only on unary budgets. Integrate with ORIGINAL sector-history mass. All exceptional losses are bounded by fixed inverse powers of p. No h-probability is assumed broad.

**All new AP/omit-one faces.** A face consisting of h-labels and at most one panel label lies in an actual transversal, so its integrated law is dominated by the corresponding original Gamma face. More generally if a face has at most one representative from each panel the same holds. For any remaining face, at least two panel labels are retained. Sum omitted current panel factors ONLY from the raw ordinary product cap; at fixed h,sector this gives z^{-C_*}\prod_{retained panels}m. If the face has a distinguished panel label, charge the entire z^{-C_*} into the fixed inverse AP power of a DIFFERENT retained panel label. This is legal since that label satisfies m_y<=z^{2^{-(d-1)}/s}, i.e. z^{-C_*}<=m_y^{-2^{d-1} C_* s}. If a distinguished h-label is retained, charge the prefactor into ANY retained panel label, and use the ORIGINAL distinguished-h face cap after integration. The other h-factors obey their original AP bounds, since the total actual sector-history distribution is dominated by the original h marginal. The absorption is made before summing over sectors and h, so no sum of raw inverse-age references appears. This proves the full omit-one family for the expanded history (when the old law had it), with fixed enlarged AP exponents; no assertion of omit-one from an AP-only univariate source. The same proof without a distinguished coordinate proves all ordinary AP faces under AP-only input. All full and partial histories correspond to actual retained labels and actual signs.

This theorem compensates the relative age mismatch for an ENTIRE oldest block without changing the owner. It does **not** make a younger block conditionally diffuse after freezing two or more ultraancient roles, nor permit a panel with foreign bits different from any of its original prototypes. Any fixed certified motif internally can be used; one cannot use omission of the forbidden target itself as a certificate. In the general nontransitive case the named original representative can be chosen in advance, but exact equality of all corner laws would be a false extra assertion.

## 4. Audit, collaboration, and first unpaid implication

- Primary finite categorical product expansion theorem checked directly in Tóth's arXiv PDF (Theorem 3, mixed factors). R96 CP04 builds one native AND matching on product stock and R97 CP01 pays distinctness. R243's extra count uses source clone uniqueness with sums of ACTUAL factor edge incidences for new-only coordinates. It does not count mixed corner codewords as injectively determining a match, and does not sum native factor bounds over omitted coordinates. Tested 200 randomly generated finite factor graphs and actual tensor matchings, enumerated 195624 mixed face counts, no violations, max ratio 1. This is a finite count audit, not an optimizer test or Lean proof.
- R117 CP04 supplies the conditional oldest-block scale. R101 CP04/05 proves single checked parent extension with omit-one family, with at most one older exceptional role and actual coherent stock. R243 §3 extends simultaneous replay of the whole mutually comparable oldest block using actual source local panel LP; nontransitive role marginals remain separately dominated, transitive case permits common corner identity. Uniform raw m-products at fixed conditional relative scale are essential for the all-face induction. R239's original external leave-one-out hypothesis is replaced here ONLY within the oldest block.
- R101 CP03 true module splitter and R118 CP04's approximate quotient and minimum-atom disagreement tariff are rigorously scoped. No missing colored word makes a full module merely by its absence. R101 CP05 gives a prime connected countable H-free graph for which all qualitative twin/splitter axioms coexist with a fixed no-matching-cut 3x3 rook exclusion in both signs; reviewed its private-leaf argument. This is an explicit qualitative firewall against solving arbitrary H by just coherent copies. R243's quantitative extensions and native offdiag receipts are not asserted in that unweighted model. Astra2 CP03's exact history/AP countermodel to numerical J fails the original hereditary rank floor, so neither the new omit-one conclusion nor a marginal-preserving compatible panel proves numeric J.
- No new independent worker and no Lean in this scheduled tick. All analytic arguments are coordinator-checked and keyed to the actual assumptions.

**First remaining implication (OPEN):** from the full original optimizer and a failed required **noncoherent** prescribed multi-root word, force a genuine joint supply of that different word with adequate original caps, or the actual common-deletion module / robust whole-exterior opposite-rank dominance / closed coalitional packet-lock certificate needed for strict original contradiction. Coherent copies, same-source all-face tensor laws, and separately funded splitters do not imply that missing supply. All three global physical barriers and general EH remain OPEN.
