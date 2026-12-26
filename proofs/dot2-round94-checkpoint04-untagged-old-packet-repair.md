# R94 CP04 — Untagged common original-parent repair, and arbitrary tiny-stock pair avoidance

**PARTIAL.** Stronger for constant-debt R235 tests than CP03 be9002b44aa74f4c26fe26c54af74d0966f11416: no artificial tag entropy at all. CP03's finer O(s) tax remains useful for small debts; this simpler argument has O(t). Inputs R35 original LOG, R235 46c0524fd0ed89b6bbe87804c15357c3bc136e03 and R94 CP01/03. No component-size assumptions in either result below.

## 1. Untagged physical partition: exact aggregate, role-deterministic common old law

Let the actual original carrier V be partitioned into real parent stocks U_h, each itself partitioned into k_h role stocks A_hi, with λ_h=m(U_h)>0, π_i^h=m(A_hi)/λ_h>0. Allow a role-free residual as a parent with one role. Assume every π_i^h≥c>0, where c fixed, number of roles per parent bounded. No a priori number or width bound on actual parents is needed once the partition exists.

Choose exactly one role I_h per parent with its measured probability π_i^h, using independent choices if desired (independence is not needed for the following). Retain exactly that actual bank, with raw prior m_x/π_{I_h}^h. Each parent's retained raw mass is λ_h deterministically, thus total g=1. For the normalized true surviving prior ρ, average ρ=m exactly; pointwise ρ≤m/c. Hence in the old sparse orientation the maximum open row and largest atom on the actual support are ≤1/(cp), so y_R(ρ)≤1/(cp). No row concentration, tag splitting, or deletion of bad centers is needed. Exact entropy:
 D(ρ||m)=sum_h λ_h ln(1/π_{I_h}^h),
 E D(ρ||m)=sum_h λ_h H(π^h).
The original activity term cancels under this average. Original R35 (2) gives
 E(G_u(ρ)+G_v(ρ)) ≤ s sum_h λ_h H(π^h)+ξ ln(1/c) ≤ t ln(1/c).
All supports/weights are actual, proper-support −η favorable if present. For each mask use the exact old packet dual and mix on this SAME draw of physical masks. Joint KL convexity produces one actual old-compatible packet law per sign, references r_w>0 with
 D(m||r_u)+D(m||r_v)≤s sum_h λ_h H(π^h)+ξ ln(1/c).
Every packet in either law meets at most ONE original role per ORIGINAL parent h. Thus H(role|packet,h)=0 and wrong-role posterior repair e=0 in R235, WITHOUT adding tag history. These laws may be near-saturated rather than exactly saturated; CP01's approximate reference chain is the precise valid replacement. With overlapping input role priors of an exact-source polynomial-history master, physicalize by the independent label assignment of CP03 with no extra s-tag, using only total cell masses and native-area expectation/Markov. Relative measured role shares remain bounded below and aggregate m exactly; all roles stay in actual cofibers. Native area averaged changes by at most a fixed factor. For arbitrary nonpoly ancient histories this physicalization may not preserve their masses; §1 asserts only the actual partition case. The literal H−e ordinary source partition in CP03 §4 already gives a direct application.

If only total initial source m_S is covered, retain complementary physical labels untouched as a role-free parent, preserving exact aggregate m. This avoids silent reference change.

### Exact untagged ancestor formula

In the actual disjoint partition, H is determined by X. For either approximate common channel, let E_w be CP01 §4's nonnegative old-channel residual and G_w the original local price gain. The exact mixture chain gives
 sum_h λ_h E_w(m_{U_h}) = E_w(m)+H(H|K_w)−sum_h λ_h G_w(m_{U_h}),
 with E_w(m)=D(m||r_w)−D(r_m||P_w)≤D(m||r_w).
In a literal pure opposite mixed quotient at each h, R235 (235.3) with the untagged role-deterministic packet law gives E_w(parent)−sum_i π_i^h E_w(child_i)=d_w(π^h), not merely d_w−H(role|K,h). (In general mixed-cold approximate stocks use R234's measured Δ_w and the chain identity with the corresponding error.) Therefore the exact necessary inequality for pure parents is
 sum_h λ_h[d_u(π^h)+d_v(π^h)+G_u(m_{U_h})+G_v(m_{U_h})]
 <= H(H|K_u)+H(H|K_v)+t ln(1/c).
No hidden tag entropy. On a single whole-owner parent this would contradict D_T>0. For a partition into many parents with histories of polynomial ordinary masses, H(H|K_w) can still be O(log p), not bounded by the O(t) reference tax. This is the first specific outstanding transition. We cannot replace H(H|K_w) by the entropy of the auxiliary mask or assume common history alignment.

Audit clarification to CP03: zero posterior REPAIR alone does not force zero role entropy or a compulsory full d_w drop; the one-role mask construction here actually gives zero conditional role entropy on ORIGINAL parents. CP03's tag mask has that property only conditional on the tag.

## 2. Arbitrary forbidden pairs on a genuinely small stock: no component hypothesis

Fix any true stock U of mass b<1, and one old compatible price w (stable or clique). Let w^opp be the other old price and J a genuine original *matched saturated* opposite packet, with Pr(x∈J)=m_x/w^opp_x. Retain all of V\U and only the actual U∩J. Raw prior Z=m outside U, Z_x=w^opp_x 1_{x∈J} inside. Define Z_U=sum_U Z, g=1−b+Z_U∈[1−b,2], ρ=Z/g. E g=1. Weight masks by g, so aggregate ρ exactly m. Each actual w-compatible packet now contains at most one label of U (because J is opposite-compatible and graph simple). In particular all distinct forbidden pairs within U are eliminated, regardless of component/degree/age.

Both old prices restricted to R remain feasible. Original sparse row and atom upper bound y_R≤(1/p+Z_U)/g, and
 E[g D(ρ||m)]=sum_U m_x ln(w^opp_x/m_x)−E[g ln g].
Original activity cancels exactly under the same g-mixture. Jensen with weights g and g≤2 gives E[g ln(1+p Z_U)]≤ln(1+p E[g Z_U])≤ln(1+2pb). Hence
 E_g G_w(ρ) ≤ E_g(G_u+G_v)
 <= s sum_U m_x ln(w^opp_x/m_x)+ξ ln(1+2pb)−t E[g ln g].
The final term nonpositive. Again exact dual + joint convexity yields ONE actual old w-compatible packet law avoiding ALL distinct pairs in U with
 D(m||r_w)≤s sum_U m_x ln(w^opp_x/m_x)+ξ ln(1+2pb).
For comparable ancient a, b≤a^(B s), A=ln(1/a), the absolute tax is ≤s b(A+ln2)+ξ ln(1+2pb), which is o(1) if b s A=o(1) and p b=o(1). These conditions hold for B sufficiently large in appropriate ancient/hard windows and must be checked, not assumed for every bank. This defeats all local Palm correlations on a genuinely tiny selected union U when only an absolute global reference error matters.

It does NOT give a small RELATIVE tax conditional on U (may be s A). Nor can costs be independently summed over overlapping U to claim a common law avoiding their union. For multiple separate forbidden stocks choose one union and pay its full original mass/entropy, or use one explicitly measured joint mask. Thus no universal cheap ancestor repair follows.

## 3. Remaining core

R235 high-Palm obstruction is now removable at O(t) on an actual source-preserving role partition, and arbitrary geometry on one genuinely tiny stock also admits an explicit original-price approximate reference. The remaining information in H(history|packet) is a real original conditional quantity, not a Palm tail or an injected tag. Neither R94 nor the other branches force it small or derive a strict full-score violation when it is high. No universal cyclic law, no general EH proof.
