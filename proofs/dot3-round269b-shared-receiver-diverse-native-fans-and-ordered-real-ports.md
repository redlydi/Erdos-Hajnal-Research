# R269b — shared receiver with many distinct physical tag cells; paid triangular multi-port return

Parent 30862477744b8e3c1cf7187c7bd5a3c53483cd90. **PROVED:** one exact old native flow on the actual E/F failure seam whose conditional columns avoid every single concentrated tag. This eliminates the earlier 'separate flows may use disjoint receiver support' problem for bounded-footprint tag lists on this seam. New literal common apex and ordered private-port signs on fixed E/F with all nonempty original atom-power faces. Not pinned original A,B,Q or numerical J. Independent R269 audit (actual GPT-6.2 MAX worker r269_cold_partition); no Lean. EH OPEN.

## 1. Minimax converts pointwise tag avoidance to one common receiver law

Use Theorem269.1 with the same actual E,F, arbitrary fixed d source tags per vertex and physical footprint ≤p^-c. For late p let delta=2 eps^(1/8), so the at-most-1/delta heavy labels at each receiver satisfies its allowed mean target count. Let Kset be the nonempty compact convex set of all genuine flows of mass ≥1−eta_p with eta_p=o(1) uniform in the target tag map, exact row caps r_F, col caps L r_E, L=(f eps)^−1, exact original sign-specific native pair caps. These flows need not yet avoid any prescribed tags.

For each actual flow K and each actual target y define
    K_i(y)=Σ_{x:i∈L_x} K(x,y).
The finite adversary chooses a tag i(y) at each y and earns Σ_y K_{i(y)}(y). A mixed adversary has actual probabilities lambda_{yi} summing to one at each y. Mark as forbidden at y all tags with lambda_{yi}>delta; at most 1/delta. Theorem269.1 gives K∈Kset avoiding all these tags, and therefore its expected bill
    Σ_xy K(x,y) Σ_{i∈L_x} lambda_{yi} ≤ d delta.
By finite-dimensional minimax (Kset compact convex, finite pure adversarial maps) there is ONE K∈Kset with
    Σ_y max_i K_i(y) ≤ d delta.                         (269b.1)
This asserts actual conditional diversity, not the mere availability of a different flow for every fixed map. All constraints are the unchanged original native tariffs. Randomized adversary argument uses no independent assumed marginals; its λ are actual convex combinations of maps.

## 2. Simultaneous fan on one real receiver

Write c_y=Σ_x K(x,y). On actual receiver y of measure c_y attach k independent draws from the genuine conditional row K(·,y)/c_y (k fixed); skip c_y=0. Each donor has original marginal ≤r_F, receiver ≤L r_E, each donor-receiver pair retains its old native arc cap. For one pair of donors the probability that tags intersect, multiplied by c_y, is at most
    c_y·Σ_i (K_i(y)/c_y)^2 ≤ d max_i K_i(y)
because total tag incidence is d c_y. Summed over y it is at most d² delta. Discarding all intersecting pairs loses ≤binom(k,2)d² delta=o(1). Since d≥1, repeated physical donor labels are among rejected events. Distinct shores prevent donor–center collisions. Discard low columns c_y<eps r_E(y) for another loss ≤eps. Remaining law mass 1−o with all actual prescribed incidences of this chosen sign and pairwise disjoint actual source tag sets.

For any nonempty fixed face R of the k donors and center, its density is bounded by p^o ∏_{i∈R} m_i^(1−s). Indeed with j specified donors and center, the unrejected law's projection is at most
    eps^(−(j−1)) r_E(y) ∏_{l=1}^j [r_F(x_l)/w_{x_l}]
for j≥1 using exact pair caps, c_y≥eps r_E(y), max(w_x,w_y)≥w_x. When center omitted sum r_E=1; when no donor use c_y≤L r_E. Nonempty donor subsets retain the same estimate regardless of the total k; summing omitted donors uses their exact conditionals before rejection. Original w_x≥K0 m_x^s where K0=e^−xi p^−xi, f^−1, L, eps^−1, K0^−1=p^o. Each estimate uses only the actual old m, no reoptimized weights. In particular k=2 achieves an actual two-port receiver with distinct cells, with no independent assumed endpoint distributions. Noncentral graph signs remain unprescribed.

## 3. Random physically marked panel yields a paid triangular physical configuration

Specialize to RED and take R268c's genuine exact native flow from F→E. Except for F width o(f) its row is ≥r_F(x)/2, so Σ_{a∈E∩N(x)} r_E(a)/max(u_x,u_a)≥1/2. For each actual a∈E independently mark with probability
    q_a=min(1, (4 log p) r_E(a)/u_a).
Fix one deterministic order on physical E labels (not depending on marks). Give each x∈F the tag a which is its earliest marked actual red neighbor; if none, give x its own dummy label. Every true tag has F footprint ≤m(N(a))≤1/p; every dummy footprint ≤hard max atom p^-omega. On the good original-source rows above, probability of no marked neighbor is ≤p^-2: if any q_a=1 it is zero, otherwise sum q_a≥2 log p and independent marking gives product bound. Thus expected uncovered r_F mass=o(1). This works at arbitrary ancestral ages; q_a may be far larger than its ordinary atom but q_a≤p^o m_a^(1−s). No sampled cardinality bound assumed. The proof uses a finite vertex universe, so the set of all marked panels is finite.

For EACH realized marked panel choose the single K and conditional fan of §§1–2 on the resulting tag map. Discard any uncovered donor x (total expected loss ≤k times expected uncovered r_F mass=o(1)), and sort the k actual donors x_1,...,x_k by the fixed order of their distinct tags a_1,...,a_k. Sorting multiplies any fixed-face density bound by at most k! (sum over the fixed permutations). Since tags are chosen as earliest marked actual red neighbors, the following are all literal graph facts:
    y x_i + for every i;
    a_i x_i + for every i;
    a_i x_j − whenever i<j.
Keep a_1,...,a_{k−1}; discard a_k as output (may keep a_k if proved distinct from y). Each kept marker is different from y because y sees every x_j but a_i misses x_k for i<k. All retained vertices distinct: E-shore markers have different true labels, source donors different tags, source and receiver shores disjoint. Input graph is never edited. For k=2 this gives a genuine alternating P4 on the four roles (a_1,x_1,y,x_2), with actual closing cross nonedge a_1x_2. For arbitrary fixed k, the common apex y, k donors and k−1 actual markers support the displayed triangular signed port matrix. ALL earlier-to-later foreign negatives are simultaneously verified. Opposite triangular entries and within-shore signs are not asserted.

**All-face proof for the MARKERS as well:** for any fixed face including a subset of kept marker labels and of the source donors/center, conditional on each realized panel its density on the specified donor/center variables is bounded uniformly by §2 times k!, whether or not a marker constraint is also imposed. Nonzero mass on a specified marker label implies that label was actually marked. For any specified distinct kept markers the probability all were marked equals the product of their q_a, by the external independent marking (not by independence of later graph roles); if collision repeat such a face is absent. Hence average that uniform face bound only over the event all named labels marked:
    P(face) ≤ k! p^o ∏_{specified donor/center} m_i^(1−s) ∏_{specified marker} q_a
            ≤ p^o ∏_{all specified labels} m_i^(1−s).
This also proves faces consisting only of markers (conditional sublaw mass≤1), and faces omitting both central y and a donor paired to a kept marker. It is not legal to multiply projections from two differently conditioned flows; here the uniform face bound holds on EVERY panel before requiring membership. Thus the FULL true (2k)-coordinate law and every nonempty projection have the original atom-power cap at mass 1−o, for fixed k. Its endpoints are NOT claimed to have ordinary product caps (nor R35 scalar J).

## 4. Implications and limits

In the actual no-J partition, failure of a shared original A,B,Q receipt has now forced on its two largest target banks a genuine paid arbitrary fixed triangular port configuration with one actual common receiver. It rules out diagonal-only and one-dominant-tag-per-receiver mechanisms there. This is stronger than existence of a single unpriced cross P4. One may use finite pigeonhole on all unprescribed signs; no identity of the selected completion with arbitrary H follows. In particular original markers from A and B have not been kept: the panel is chosen from the SAME E target bank and need not intersect those prescribed external source distributions. Neither native edge a_i−x_i nor tagged path a_i−x_i−y asserts a_i y+; possible internal chords must be checked before interpreting alternating P4 as an induced P4 of the full graph. The R35 exact numerical J requires ordinary original marker/endpoint caps, not solely full AP. First open implication remains actual direct original A,B,Q common submass or a strict original optimizer gain. Arbitrary pinned NRW, general cyclic consistency, original SO/J and general EH OPEN.
