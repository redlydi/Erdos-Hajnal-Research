# R105 CP06 — polylogarithmic receiver budget via exact activity-paid deletion
**PARTIAL, independent audit PASS.** Ancient lane, coordinator, audit. Original R35 LOG only. Strengthens CP02 and CP04; no arbitrary-width minimum atom or p² column loss on polynomial-total request families. Inputs R105 CP01–05, R104 CP06–07, R35 (1),(2).

## 1. Exact original deletion cost

Write t=s+ξ, π_y=p m_y θ_y as original probability. Define λ_y=(s m_y+ξπ_y)/t (new symbol for cost probability, not R35 ratio s/ξ). For actual D of mass d, U=V\D, z=1−d, old prices and normalized prior on U give
 z(L_U(old)−η) ≥ ξ(d−π(D))+t z ln z ≥−s d−ξπ(D)=−t λ(D).
Indeed p y_U≤1/z for old sparse rows/atoms, Euler identity (1), and z ln z≥−d. On proper nonempty D old feasible prices yield 0≥dη+ξ(π(D)−d)+t d ln d. Therefore for EVERY D, including empty/full,
 λ(D)≤ f(m(D)), f(d)=d(1+ln(1/d)), f(0)=0.
Also λ≥(s/t)m. This pays old activity exactly, not ξp times deleted mass. No change of reference measure in actual quotient comparison.

## 2. Strengthened pooled receiver theorem

Use CP02 directional native eligibility or CP04 symmetric native eligibility, with original stock spreads/widths, normalized membership L0; W=ΣΓ≤1, e0 target relative deficit. Assume W≥p^-D, e0≥p^-E, L=max(1,L0)≤p^A for fixed A,D,E. Set Q=1+(A+D+E+10)ln p, κ=c0/1000, c=κ/(LQ), L1=C t/s, L2=C L Q²/e0 with sufficiently large fixed C≥1000/(c0 κ). Actual flow row Γ_i, common COLUMN L2 m_y, LOCAL per-entry cap L1 Γ_i λ_y/b_i. Then total deficit≤e0 W. No comparable age bands. In hard s log p≥1, t/s≤O(log p); common receiver multiplier is O(L0 log²p/e0), subpower if L0 and e0^-1 subpower. The local cap is cost-prior cap, not an ordinary independent cap; λ_y≤m_y(1+ln1/m_y) but do not omit this log when projecting.

Proof. Suppose δ≥e0 W. Residual saturated common D and local D_i satisfy m(D)≤W/L2, λ(D_i)≤b_i/L1; m(D_i)≤b_i/C. Select independent stocks probability c δ_i/b_i as CP06. For local saturation expected weighted cost≤cδ/L1 and ordinary ≤cδ/C. Common weighted cost λ(D)≤f(W/L2)≤2Q W/L2≤(2/(Cκ))cδ eventually (increase C fixed, Q grows). Define actual nonnegative deficit density g(x)=Σ δ_i 1_{S_i}(x)/b_i, norm≤L, ∫g dm=δ. By layercake and concavity,
 ∫g dλ≤∫_0^L f(m(g>h))dh≤L f(δ/L)≤Qδ.
Expected λ mass of pair overlaps ≤(c²/2)∫g² dλ≤(c² LQ/2)δ=κ cδ/2. Count weighted overlap once (ordinary multi-stock shrink loss≤2 pair-overlap as CP06). Ordinary overlap expectation≤c² Lδ/2 without λ conversion. Choose real reps after overlap removals. Representative minority deletions and (for symmetric variant) extra per-source minority-to-surviving-representative deletions/discard cost bounded in ordinary expectation O(cδ sup ε_i/b_i)≤O(cδ p^-7) as in CP02/04 (symmetric extra cost no larger). By Jensen/concavity of f, expected λ of that deletion set ≤f(O(cδ p^-7))=o(cδ) because cδ≥κ p^-(A+D+E)/Q. This is why theorem asserts polynomial W and δ≥e0W, not arbitrary superancient W with same log p. Badly shrunk stocks discard without deleting their remaining physical outside labels, all original mass accounting as CP06. Combining same ordinary shrink and bad d≥1/2 bound,
 E Btot ≥ cδ−30'[W/L2+cδ/C+c²Lδ+cδ sup ε_i/b_i]≥cδ/2
for large C (30' fixed enlarged for symmetric variant).
On each actual quotient the factorized packet entropy, local internal invoice, target-weighted repair and true radius correction are exactly CP02/04. Replace the old rough deletion penalty by §1: deterministic (c0/4) ξ Btot≤t λ(D_total). It is one original actual comparison; no λ-normalized rank optimizer substituted. Average and use t/ξ→1, giving
 E Btot≤(8/c0) Eλ(D_total)≤(8/c0)[2/(Cκ)+1/C+κ/2+o(1)] cδ<cδ/2,
contradiction. This proves claim with all original labels and costs. Independent audit PASS on Euler algebra, λ concavity, overlap multiplicities, shrink conversion and subpower scales.

## 3. Consequence and remaining issue
If actual record weights have W≥constant or polynomial and overlap L0 modest, common receiver support no longer forced down to p^-2 even when atom ages are arbitrary. For ANY actual common forbidden target set F of m(F)≤p^-1+o (e.g. union of fixed finitely many original sparse neighborhoods and labels), remove its flow columns at total loss ≤L2 m(F)=p^-1+o when L2 subpower. This pays fixed COMMON negative guards without inflating column widths. Distinct per-history varying guards do NOT follow from this column argument, and if W is much smaller than p^-1 the absolute loss may exceed W. Polynomial-size request families with varying histories still need measured joint guard error. A target support of width ≥W/L2 does not guarantee simultaneous splitting of several stocks. For superancient W use previous CP02/04 uniform p-type bound or develop W-adaptive logarithmic budget with rep errors rechecked. General EH and universal cyclic closure remain OPEN.
