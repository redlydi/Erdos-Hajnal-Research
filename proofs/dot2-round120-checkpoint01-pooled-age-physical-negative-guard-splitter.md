# R120 CP01 — pooled all-age history extraction with physical negative-guard splitter

**PARTIAL.** Original hard R35 LOG only. Parent 9b713fef397efe7016616e7a818a59f7fe848a61. Inputs Dot3 R284 284c19da12c08a05e59fbb9bffd116a6906a43b2, R283b 552ca362f49936d999854acbf631d5b5a1c62687, R284c c44d79f4e642c00461d958c5846647c5178f19e4; Dot1 R137 CP02 70cebebcee9a5cbb1f19187286e96f3ed9dbd187; Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee. Combining actual negative-guard posterior charging with a pooled fine-age construction removes the need to **assume** small conditional marker information for subpower-ordinary-width history-dependent cofibers. Does not force positive-pinned splitter placement.

## 1. Statement

Assume fixed H and omission-certified F=H−v as in R283b, hard R35. R is any actual probability on histories h of at most k fixed distinct physical labels. Let E_h be any actual cofiber disjoint from h with m(E_h)≥γ, where log(1/γ)=o(log p). It can impose arbitrary actual positive and negative signed requirements to h; assumed merely to have this measured ordinary width. Fix any subset of the recorded labels to which a new splitter is required BLUE (nonadjacent), and optionally exclude a fixed additional mask U with m(U)≤p^-c, c>0 fixed.

Then there is one true law on (h,x,y,z), x,y distinct in E_h, z distinct from x,y and every h-label, exactly one of zx,zy RED, z BLUE to every indicated negative guard, z outside U. Both x,y are in a common fine grade of m^s, potentially varying arbitrarily with h. All original signs among h,x,y retained. One can choose a deterministic disjoint partition of the endpoint banks and one actual sign xy with positive retained mass. Before normalization the output mass is ≥c0/D for an absolute c0, D=O(γ^-3)=p^o(1); its splitter marginal ≤10 ln(1000D)m. There is a genuine probability P(h,x,y) on those pairs whose full record marginal dominates the output by O(ln D)/D; after normalization domination O(ln D). P's combined endpoint cap is ≤D m. No claim all-face conditional AP or preservation of a previously specified pair law: P is constructed on the original histories/cofibers, not imposed arbitrarily. This distinction is essential.

## 2. Pooling all fine grades without paying the number of bins

Let g0=M^s≤p^{-1+o(1)}, fixed δ=1/100, g_j=g0/(1+δ)^j and G_j={g_j/(1+δ)<m_x^s≤g_j}. For any actual law P on distinct pairs in the same grade (grade not fixed), combined ordinary cap D≤p^{O(1)}, perform R284's single actual star assignment simultaneously across all grades, root shore chosen globally with ≥half pair mass. Root-leaf arcs never cross a grade. Each cell has width ≤3g_j^{1/s}. R284's actual local packet credit, old price KKT, truncated integral T=1000D, average history/splitter caps apply verbatim regardless of the grade of other cells. The radius is the only issue.

Condition on actual star partition; for each grade let W_j=sum of widths of its nonsingleton cells, W_j≤1. For the centered row fluctuation X_z^{(j)}, the actual R283b VC bound on U_j (nonsingleton labels of this grade) gives E max(0,max_z X_z^{(j)}) ≤ sqrt(3 g_j^{1/s} W_j ln L_j/2). Indeed external tester traces shattering F forbidden; all atoms in U_j have m^s>g_j/1.01, both original weights at least K g_j/1.01, and |U_j|≤(1.01/g_j)^{1/s}. Thus

 ln L_j ≤ C_H (K g_j)^(-1/δ_F) [1+ln(1/g_j)/s].

Empty grade contributes zero. Sum the expected maxima by subadditivity (no independence across row choices assumed). With A_j=ln(1/g_j), the upper series after multiplying ξp is bounded by

 C_H ξp K^(-1/(2δ_F)) Σ_j exp[-(1/(2s)−1/(2δ_F)) A_j] sqrt(1+A_j/s).

A_j=A_0+j ln1.01, A_0≥(1−o(1))ln p, s→0, K=p^-o. The geometric series, including its polynomial square-root factor, is p^-ω(1). Uniform over every finite star partition, even if grades of tiny mass arbitrarily numerous. Hence radius error o(1/D); R284 outputs a single actual splitter receipt with |Λ|≥1/(100D), Λ_R≤4 ln(1000D)P/D, Λ_Z≤10 ln(1000D)m, and the R284c conditional younger-root bound when used. No normalization on individual grades. If D were superpolynomial in p this radius estimate alone would not ensure o(1/D); here D is subpower.

## 3. Force small conditional guard information from broad cofibers

Call G_j significant if w_j=m(G_j)≥g_j². Total mass of all insignificant grades ≤Σ_j g_j²=O(g0²)=p^-2+o. Draw h~R, grade j with probability w_j. Accept exactly the significant grades on which e_{h,j}=m(E_h∩G_j)/w_j≥γ/2. For every h, mass of acceptable grades≥γ−γ/2−O(g0²)≥γ/3. Then draw x,y independently under μ restricted to E_h∩G_j. This is independence ONLY in this explicit initial construction; later splitter chosen physically by the quotient law. Conditional equal labels cost ≤2g_j^{1/s-2}/γ=p^-ω uniformly on accepted grades. Discard equality, normalize (retained mass ≥γ/4).

Reference pair probability Q0(x,y)=m_x m_y/w_j on same grade, zero elsewhere; both unaries exactly m. Before normalization the constructed history law is bounded by 4γ^-2 R(h)Q0(x,y), because each conditional source density on μ_{G_j} is at most 2/γ. After normalization the bound is B R(h)Q0, B=16γ^-3. Let P0 be the normalized pair-history law. Trim pairs with (P0)_{xy}<Q0(x,y)/8 (cost ≤1/8), then choose a fixed partition into two disjoint physical banks keeping ordered x in first, y in second with at least 1/4 of remaining mass by random independent binary assignment of physical labels and averaging. Retain the more frequent actual sign xy, mass at least half the bank-retained. Normalize all these restrictions. The resulting P satisfies combined unary ≤D m (take D=64B). Most importantly, for every retained pair,

 P(h|x,y)=(P0)(h|x,y)≤8B R(h).

All restrictions after P0 normalization depend only on the actual pair, not h. No multiplication of unrelated history marginals. The sign and partition are genuine measured choices; no prescribed original role bank has been claimed.

## 4. Apply quotient only to the actual pair and keep original history

Run pooled R284 §2 on P_xy, obtaining Λ(x,y,z), then attach h by EXACT original P(h|x,y). This is also the law obtained by R284's independent conditional record choice at assigned leaf, since all subsequent quotient/rank/packet operations are functions of physical endpoints and not h. Thus every output x,y remains in E_h under its true history, and Λ_HXY≤4 ln(T)P/D. Total mass ≥1/(100D).

For h let B(h) consist of all its actual labels, and their open red neighborhoods for the indicated negative guards. Sparse original row bound gives m(B(h))≤k(M+1/p). The unwanted mass is bounded using the posterior bound **before** averaging the actual ordinary splitter marginal:

 Σ_{x,y,z} Λ(x,y,z) P(h:z∈B(h)|x,y)
 ≤8B Σ_z Λ_Z(z) R(h:z∈B(h))
 ≤80B ln(T) E_R m(B(h))
 ≤80B ln(T) k(M+1/p)=o(1/D).

This works even if h,z are correlated through the chosen pair; no independent reselection of negative guards. The fixed external U costs ≤10 ln(T)m(U)=o(1/D). Thus for all late hard parameters mass≥1/(200D) remains with all required distinctness and negative guards. The sign splitter comes from actual mismatch identification, not from an arbitrary path. Old prices were precisely those in R284 actual quotient invoice. Bounds survive sublaw selection.

## 5. Exact relevance and first unpaid step

Astra6 broad absolute-rank deficiencies on original saturated witnesses imply broad ordinary deficient target regions on positive probability of marker/private history by averaging u_x Pr(x∈I)=m_x, provided the target region is defined before I. On any such region of width p^-o, the theorem supplies a history-retaining splitter external to the markers, even across arbitrary ancient source-age distribution. If the desired new role is an ORIENTABLE split of two exchangeable roles and requires only negative signs to old history, this interface genuinely realizes it. For arbitrary fixed cyclic requirements the desired splitter often also needs a POSITIVE sign to one or more old labels or belongs to a prescribed private donor bank: the upper guard posterior and ordinary mass cap cannot force those positive incidences. R284c conditional age tariff helps only on measured old-enough outputs. In particular the literal no-apex frozen SAT chart of R118 cannot be replaced by an arbitrary nearwhole cofiber. No claim universal placement, cyclic consistency or EH.

Next: use the actual splitter on the same negative-guard history either to construct a finite fixed-H extension with required positive guards or to force full original rank payment of its wrong-word exterior. Do not retry independent marginal gluing or charge the radius/entropy twice.
