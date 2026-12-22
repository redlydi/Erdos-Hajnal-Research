# Round 67 — Mixed-template atlas and depth-free native entropy taxes

**PARTIAL.** This builds on R66's physical partition tax and Dot-3 [R55 fractional native atlas](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b2a3619dd5cccaf2b439820000562732da25297f/proofs/dot3-round55-fractional-native-atlas-tax.md). No new owner is selected. Pure native conflicts and adaptive mixed conflicts remain distinct.

## 1. Original notation

Use old probability μ, old feasible stable/clique prices u,v, actual regularized sparse radius y=1/p, s,xi>0, t=s+xi, positive optimum η, original active prior π and κ=sμ+xiπ. Original stationarity log(uv)=log K+η+s log m+xi π/m. All proper actual induced supports have nonpositive optimized score for every prior; full owner score at every other prior is at most η. For a literal prior ν write P_e(ν)=max Eν log w' in either actual sign, w=u if consuming positive conflicts, w=v if consuming negative distinct conflicts, and g_e=P_e−Eν log w. Each nonnegative. Let Φ(ν)=sH(ν)+P_+(ν)+P_−(ν)−xi log y_T(ν).

A native flow between physical priors α,β has unaries α,β and real conflict cap α_iβ_j/max(w_i,w_j). On overlapping sets include equality as a conflict whenever proving a packet UNION (never as an actual requested sign); denote its augmented maximum by M_e. Dot-3 R55.3 bounds equality mass by the actual inverse-price diagonal, superpolynomially small on fixed atom-power envelopes. All signs/prices throughout are on the same original owner.

## 2. A relative-width refinement of R62.2 (including overlapping priors)

Take arbitrary actual priors σ,τ (possibly overlapping), mixing θ∈(0,1), ρ=θσ+(1−θ)τ. Write h for binary entropy and m=M_e(σ,τ) for the augmented pure native conflict maximum. Define

    ε(θ,m)=min(1/2, inf_{T>=1}{2θ(1−θ)/T+Tm}),
    d(θ,m)=min(h(θ),h(ε(θ,m))).

Then for the actual optimized single sign prices
 
    P_e(ρ) <= θ P_e(σ)+(1−θ)P_e(τ) − h(θ)+d(θ,m).       (67.1)

This improves the previous absolute O(sqrt(m)) defect in highly unbalanced mixtures. If m=0 use the limit T→∞. In particular with a=min(θ,1−θ), m≤a/4096 implies d≤h(θ)/2.

Proof. Choose actual local optimal homogeneous witnesses at prices f_X,f_Y (separate real stocks). In the proof experiment each occurrence of a label has its tagged comparison price θ f_X or (1−θ)f_Y. These tags are not new vertices. Independently sample the two packets. Trim occurrences where f_X<w/T_X, f_Y<w/T_Y with T_X=T/(1−θ),T_Y=T/θ; by Eσ(w/f_X),Eτ(w/f_Y)≤1 their total expected *weighted* pasted-price incidence deficiency is ≤2θ(1−θ)/T. Take a minimizing augmented old native cut of bill b_X+b_Y+c=m. Delete all its indicated endpoint occurrences, then the cheaper PASTED-PRICE occurrence of each remaining actual conflict (including equal physical labels). The pasted weighted expected unary debit is at most max(θ,1−θ)(b_X+b_Y). For each kept conflicting arc the actual clipped expectation is bounded by the native tariff times T, since
     
    min{θ/f_Y(z),(1−θ)/f_X(x)}
                    ≤ T/max(w_x,w_z).
    
Their sum is ≤Tc. Thus total expected deficiency in the tagged nominal prior of masses θσ and (1−θ)τ is at most 2θ(1−θ)/T+Tm. The genuine surviving packets are homogeneous and contain each physical vertex at most once.

Use the R62.2 fallback: with probability one half choose each original local witness, so its tagged-pasted incidence is half that nominal prior. For ε<1/2, mix the retained witness and fallback with weights 1−2ε,2ε, using ε as the deficiency bound. The incidence r' then has KL from the nominal tagged prior at most h(ε), by the same convex-chord argument (and ε=1/2 fallback is immediate). For any actual feasible price f on the union of physical stocks, E_{r'} f/(tagged pasted price)≤1 because each output packet has no duplicates; Jensen gives the upper bound for
     
    Eρ log f −θ Eσ log f_X−(1−θ)Eτ log f_Y +h(θ).
    
This proves the upper h(ε). Trivial actual price restriction gives upper h(θ) on this same defect even for intersecting stocks. No use of pasted prices as a physical global comparison was necessary for overlapping priors.

If m≤2θ(1−θ), choose T=sqrt(2θ(1−θ)/m), so ε≤min(1/2,2 sqrt(2θ(1−θ)m)). For m≤a/4096, ε<a/20. The binary entropy upper at a/20 and lower h(a)≥a log(1/a)+a/2 imply h(a/20)≤h(a)/2 for 0<a≤1/2 (compare coefficients and evaluate the smallest log(1/a)=log2). All constants explicit. QED.

## 3. Arbitrary-depth signed native information tree

Take an actual probability tree whose root prior is ν, each internal prior equals the exact mixture θσ+(1−θ)τ of its two actual children, and each node carries its original tree probability r_node. Supports may intersect (equality charged as in §1). Choose ONE sign on each internal node, independently of other nodes. All leaves have literal proper supports, unless their total full-support probability is explicitly allowed below. Let W be the atom-width μ(T) of root support if ν=μ_T. For each node let B_node=[h(θ)−d(θ,M_e)]_+. Let J be leaf index and Z~ν with actual conditional leaf prior.

**Theorem 67.1.** If the root is the original μ, then

    Σinternal r_node B_node
      <= s I(J;Z)+xi E_leaf log(p y_leaf)
                      −η·Pr(leaf support proper).        (67.2)

More generally for μ_T root of width r and a real disjoint binary hierarchy on T,

    r Σinternal r_node(B_node−t h(θ)) + rη
       <= κ(V\T),                                         (67.3)

provided all leaves proper. For actual overlapping arbitrary-prior trees the exact form is (67.2) with the actual root score and radius instead of η and y; equivalently
     
    Σ r_node B_node <= s I(J;Z)
             +xi(E log y_leaf−log y_root)
             +E Φ(leaf)−Φ(root).
    
Proof. (67.1) plus genuine opposite-sign price restriction gives P_tot(parent)≤weighted P_tot(children)−B_node. Telescope arbitrary finite tree (not necessarily balanced). Entropy telescopes to I(J;Z), and actual radius costs telescope to the log ratio displayed. Leaf comparisons are true original proper/full comparisons, with no price transfers. At μ root Φ=η; at full-support leaves Φ≤η, giving (67.2). For a real disjoint hierarchy rooted at μ_T, I=H(leaf weights)=Σ r_node h, and y_T>=w_leaf y_leaf for each conditional leaf because each sign's original maximum row and largest atom dominate its scaled local counterpart. Thus radius difference≤H(leaf weights) and all actual proper leaf scores≤0. Original stationary score lower at T is at least η+t log r+xi(π(T)/r−1) by y_T≤y/r. Rearrange: r Σ(B−t h)+rη ≤−trlogr+xi(π(V\T)−μ(V\T)) ≤κ(V\T). This independently checked depth argument uses no limit on number of levels or assumption that signs agree across levels.

In particular on a literal T, if internal cuts are cold at the RELATIVE threshold M_e≤min(θ,1−θ)/4096, every such split pays ≥h(θ)/2. Hence the sum of entropy increments on these cold cuts is at most 2t H(leaf weights)+2κ(V\T)/r−2η. It cannot provide most of the entropy of an old wide stock at positive hard score if remaining entropy loss/budget is small. This is a true measured obstruction to spanning by arbitrary signed cold cuts, beyond R66's bounded wrong-degree structural hierarchy. A local co-matching frame does NOT supply a spanning hierarchy or low conditional entropy barycenter.

## 4. Mixed nominal-template fractional atlas (not necessarily one sign)

Use any finite family of actual priors σ_i with positive mixing probabilities λ_i, barycenter ρ, and exact R55 available budget
     
    B=s[KL(ρ||μ)+I(i;Z)] +xi E log(p y_i)
          +xi(1−E_ρ π/m)−eta P(support proper).
    
Then Σ λ_i(g_i^++g_i^−)≤B. Select any finite family of groups J, masses q_J>=0, each group with k_J slots of those actual labels (repeats permitted), and positive slot weights θ_{J,a} summing one. Weighted aggregate slot marginal ≤λ. For each group only, prescribe a finite numerical sign template F_J (no assumption it is an actual quotient). Let C_J=sum of all augmented actual M^+_{ij} over its nominal nonedges plus augmented M^-_{ij} over its nominal edges. Assume the template has known numerical product-price moment bound: for any unit feasible stable and clique prices A_a,B_a on F_J, Σ(A_a B_a)^{qexp_J}≤1 with qexp_J≥1. For example any cograph has qexp=1 by elementary join/union induction; any finite k-vertex graph has qexp=log_2 k for k>=2 using pairwise product-sum≤1 and convexity. A verified EH-known hereditary class of nominal templates has some fixed qexp: count level sets of the feasible product weights by its homogeneous-set bound, take qexp sufficiently large and integrate the tail below min(f_max,1−f_max) to pay the remaining mass (no general EH assumed for arbitrary template class).

**Theorem 67.2.** For every R>=1 the following holds:
     
    Σ_J q_J [H(θ_J)−log(1+qexp_J R² C_J)]/qexp_J
                      <= B+ 2 Σ_J q_J/(eR).               (67.4)
    
Proof. Use R55.4 separately for both signs on every actual slot. Old clipped incomes a_a^+,a_a^-∈(0,1], with −log a≤g+1/(eR). Independently sample all actual packets per sign. On each nominal nonedge in F_J delete the endpoint bills and cheaper occurrences of every remaining true positive conflict or equality, using its one actual minimizing cut. For nominal edge do the negative-sign experiment similarly. Each expected deletion ≤R² M_ij^e exactly as R55.5. Take union of occurrence deletions over ALL relevant nominal pairs in the group. For either sign, any homogeneous subset of nominal slots now has a genuinely homogeneous union with distinct physical labels. Hence the expected actual surviving weights b_a^+,b_a^- are NUMERICALLY feasible sign prices on F_J. No assertion that F_J itself embeds or replaces an induced graph is used. Furthermore
     
    Σ_a [(a_a^+−b_a^+)+(a_a^-−b_a^-)] <=R² C_J.
    
Since all weights lie in [0,1],
     
    Σ_a(a_a^+a_a^-)^{qexp}
       <= Σ_a(b_a^+b_a^-)^{qexp}+qexp·R² C_J
       <=1+qexp·R² C_J.
    
Here x^qexp is qexp-Lipschitz and the product difference is bounded by the sum of both weight losses. Gibbs/log-sum with probability θ gives
     
    −Σ_a θ_a log(a_a^+a_a^-) >=
                      [H(θ)−log(1+qexp R² C)]/qexp.
    
Use the clipped gain upper and then the weighted slot quota. This proves (67.4). Both signs were clipped, so the error is truly 2/(eR), not one. Independent audit checked feasibility, equality, Lipschitz and exact quota. In particular a balanced cograph group earns log k even across alternating genuine required interfaces; not merely log2 or one homogeneous nominal group.

Another useful quota improvement: if using R55's original one-sign groups, one may use two DIFFERENT group families, each separately slot-dominated by λ, one for each consumed sign. Their rank charges add because Σ λ_i(g_i^++g_i^−)≤B and each uses only its own sign. No license to reuse one sign quota twice.

Known exact anchor stocks can be added in (67.4) without clipping if they have true specified uniform signs to the retained slots and to each other, and no overlapping physical labels. Their two old homogeneous maximizing witnesses need not coincide. The sum of their old product ranks^qexp is then an extra subtractive rebate from the right side of the template moment inequality. For actual fixed pins a,x in the strict overlap row with x missing a,b and common T seeing a,x, the nominal positive B–T graph augmented by these pins (after fixing actual ab bit) is a cograph. The rebate includes f_a+f_x, often atomically tiny; broad exact exterior anchor banks with true uniform bits could give more, but are NOT supplied by current cold Hall alone.

## 4a. Do not recycle a finite list into arbitrary cold depth

Suppose a true posterior tree is generated from one latent finite index J of size k and fixed real priors σ_j: each node and each child is an actual mixture of those SAME priors (there is a joint latent tree law with these conditional index weights). For each σ_j and each sign a pure native self-coupling (including equality) of mass at least 1/8 with old unit caps exists. Indeed take its actual local sign-optimal saturated packet stationary coupling and note E_{σ_j}(w/w')≤1. Discard labels w>4w' on either endpoint (loss≤1/2) and divide flow by four; exact old cap then holds. Equality is only for overlapping numerical packet union.

If node children have component distributions α_j,γ_j, summing α_j γ_j times these real self-couplings gives a feasible pure flow between their actual mixtures: unaries are bounded by the mixtures, and the sum of these diagonal component products is at most the full product. Thus M_node>=Σ_j α_j γ_j /8. Bayes error for predicting the child bit from the true latent J, at this node of left weight θ, is
     
    e_node = Σ_j min(θ α_j,(1−θ)γ_j)
            <= sqrt(k θ(1−θ)Σ_j α_j γ_j)
            <= sqrt(2 k M_node).
    
Fano for a binary child and the chain rule, weighting each actual node, give
     
    H(leaf) <= H(J)+Σ_node r_node h(min(1/2,sqrt(2k M_node))).
                                                              (67.5)
    
In particular a fixed pair of preexisting banks cannot provide arbitrarily many independent clean bits by nominal replay through a polynomial-depth tree of superpolynomially cold cuts. No claim for unrestricted enormous depth without the explicit error sum. This is a genuine obstruction to manufacturing a high entropy atlas by simply reweighting two fixed old priors. New actual conditional stocks are essential.

## 4b. Matched groups force same-tag cross-history native positives (measured sign alternative)

Take real paired histories (two slots per h), with true old pure negative capacities M_h^-. Independently sample k such histories conditional on any predeclared actual common tag C (for example the original x); tags/conditional probabilities come from the old history law. First use the k negative groups once per sample, each with weight 1/k. Secondly choose one slot uniformly per history and use their k-member positive group. Each family uses at most its own sign quota λ; the two together use one original gain budget B. Applying R55 (or (67.4) to the disjoint-union-of-edges numerical template), weighted Jensen gives

    log(2k)−B <= 2/(eR)+E log(1+R² M_h^-)
        + E log(1+R² Σ_{j<l} M^+_{h_j i_j,h_l i_l}).

Equality arcs are always billed; they can be removed only under actual tiny-atom projection bounds. Thus if B≤C0 log p and the actual same-pair PURE negative receipts are superpolynomially cold, take k fixed-power sufficiently large (e.g. k>=exp(B+2)) and fixed R large enough. This forces a fixed-power average POSITIVE native receipt across a pair of independently rerandomized slots on that SAME declared tag. Conversely if these cross-history positives also remain cold on the genuine measured priors, then such growth overcomes B. It is not necessarily the required negative arm or the right target role; actual recipient may be a marker or another common donor, and all other original pins of the two random histories must still be compatible. Source/receiver marginals are the actual sampled slots, not free new banks. No independent history relabeling produces Strict Overlap by itself.

## 5. Boundary

The new results use original native maxima and true overlapping priors, and allow alternating signs, depth and mixed nominal templates. They do not assert that the actual weak-v/full-u mixed Hall failure produces these cold pure-input conditions, a genuine recursively useful atlas, or a low entropy/radius bill. Large row/posterior disclosures can absorb the tax. The companion R67 mixed-receipt paper addresses conversion and original witness side information; its remaining gap must be retained. No arbitrary-H closure.
