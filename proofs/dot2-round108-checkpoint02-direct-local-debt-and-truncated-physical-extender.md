# R108 CP02 — direct local clipped debt, truncated stationary surplus and actual four-label extender

**PROVED, no CP30 or fixed-H copy assumption needed for the new numerical gap. PARTIAL for arbitrary cyclic consistency/EH.** Strengthens and greatly simplifies CP01 d64ddfef7ce8965cda9c85b647ab0805913978a4. Ancient lane direct local P3 proof independently audited PASS. The final extender proof supplied by coordinator; audit requested/recorded separately. Inputs original full R35 56fa40b... (1),(3),(20), R107 CP03 f9ded6d..., Dot1 R124 2a4fe30..., Dot3 R248b 5bc109c..., Astra CP42 5fc24a5..., Grok R3 02608ab....

## 1. One true induced P3 forces old packet branching

As CP01, w is either original u or v, the conflict sign is red/equal or blue/equal respectively, J is the actual saturated opposite-compatible packet, and d_x(J)=sum_{y in J conflict x} min(w_x,w_y)/w_x>=1. Let x,y,z be an actual induced conflict-color P3 with nonconflicting leaves x,z (distinct labels). Suppose their actual prices all lie in [b,1.01b]. For EVERY actual saturated packet J containing the center y, at least one of d_x(J),d_z(J) is >=1.1.

Proof. If d_x<1.1, y contributes >=w_x/1.01 to the min sum, so NO other conflict in J can have weight >= w_x. Consequently the actual total conflicting weight of x in J is <=1.11w_x (only y may exceed w_x, and by <=.01w_x). Likewise for z if d_z<1.1. The union of the two conflict sets includes the same y, so remove their union and append x,z (compatible to each other; neither lies in J since they conflict with y). This valid old-budget witness has weight >=1+w_y-.11(w_x+w_z)>1, contradiction. No probabilities or local optimizer used.

For any actual comparable-price stock T, draw the old packet J then y with conditional law w_y on J, and independently x,z with old probability m. The projected (x,y,z) distribution is EXACT m^3 by old matched inclusion. Let E3(T) be the actual ordered induced conflict-P3 area in T. The deterministic conclusion gives
```
sum_{x in T} m_x E_J min(1,d_x(J)-1) >= E3(T)/20.             (108.2)
```
It applies also after requiring any subset of the actual P3 event. In an actual star with k distinct pairwise compatible leaves of comparable prices, at most ONE leaf can have d_leaf<1.1 in a packet J containing the center, by the same two-leaf comparison.

## 2. Explicit fixed-power global result and genuinely local ancient result

On any actual T of m(T)>=p^-1/10, E3(T)>=p^-20. Otherwise trim centers whose opposite leaf area within actual conflict neighbors of T exceeds p^-8; trim mass <=p^-12. By R35 (3), a remaining actual center has conflict-neighbor stock of mass >=p^-2 for late p. The opposite sign area inside it is <=p^-8 by the center test, but (20) (or the elementary original degree scan in CP01 §4) is >p^-6. Contradiction. Both signs work even though only red is sparse.

Let e denote the global clipped excess of CP01. If e<=p^-22, on the low-price set S={w<=p^-4} we have closed conflict area <=p^-4(1+.1)m(S)+10e by the packet B argument of CP01 §4, with fixed delta=.1. Hence m(S)<p^-1/4 by (20). The remaining price region has O(log p) ratio-1.01 bands, some T with m(T)>=p^-1/10. Apply (108.2) and the P3 count, contradiction. Thus BOTH e_s>p^-22, e_c>p^-22. This proof assumes only original hard point/degree floors, not the stabilized fixed-copy hypothesis. No approximate PSD required.

**Ancient local form.** Fix B>=1; let a<=M, Q=a^-s, and T be an actual stock of labels of atom <=a, m(T)>=Q^-B, with same old prices within a ratio-1.01 band. Then
```
E3(T)>=Q^(-8B-30),  sum_{x in T} m_x E_J clip(d_x(J)-1)>=Q^(-8B-30)/20. (108.3)
```
Here no local reoptimization and no requirement Q<=fixed power p.
Indeed p<=Q^2 late by original M bound. For every fixed-width-exponent substock of these labels of mass w>=Q^-C, atom branch cannot supply the (3) bound since actual atom <=Q^-1/s, so each actual sign has an open row of mass >=e^-1 Q^-2 w² (late lambda<=1). Greedily remove largest rows until half volume removed; ordered area >=c Q^-2 w³ with absolute c>0. If E3<Q^(-8B-30), trim bad centers with opposite leaf area >Q^(-6B-20); remaining mass >=Q^-B/2. Its true conflict max-row stock has mass >=Q^(-2B-5), by the preceding bound, but opposite area there >=c Q^(-6B-17)>Q^(-6B-20), impossible. Equation (108.2) gives the result. Constants independent of absolute age. Sampling the above J,y and x,z then conditioning on this actual P3 yields a true three-label law dominated by Q^(8B+30) m_x m_y m_z, same actual J containing y, and one guaranteed surplus leaf; every nonempty face satisfies old atom-power caps on T, since Q^C<=m_x^-Cs for each retained x. This is a local old-price packet-branch law, not arbitrary preassigned mixed profiles.

## 3. Truncated original debt is strictly above one; actual bounded stationary surplus

For either conflict sign put theta=p^-100 and
```
Htheta_xy = 1_conflict/equal(x,y) m_x m_y /max(w_x,w_y,theta),
Btheta=sum Htheta_xy.
```
Then Btheta>1+p^-22 separately for both signs. If Btheta>2 immediate. Otherwise on S={w<theta}, ordinary closed conflict area <=2theta, so by (20) m(S)<p^-25 (atom branch excluded at this fixed power; lambda<=1 gives lower area >p^-77 if volume >=p^-25). Remaining price bands in [theta,1] number O(log p); some T has mass >=p^-1/10. For every x outside S, truncated row equals full original row m_x E_J d_x(J)>=m_x. Therefore Btheta>=1-m(S)+sum_{x in T} m_x E_J clip(d_x(J)-1)>1+p^-22 by (108.2).

For actual independent saturated packets I,J with old w-rank 1 choose a true weighted Hall edge law F_{IJ}(x,y) with marginals w, support conflict/equal; on ordered pair of reversed packets use transposed law, for I=J use equality law. Actual Hall follows by replacing in J the neighborhood of any compatible subset of I with that subset. Form the **tagged truncated residual**
```
c_IJ(x,y)=1_conflict/equal w_x w_y/max(w_x,w_y,theta),
R_IJ=c_IJ-min(F_IJ,c_IJ).
```
After averaging independent packets, c_IJ becomes Htheta, total residual >=Btheta-1>p^-22. R on equality identically zero: a shared label is only conflict of itself within the other packet, and F on this row is forced to full w. All projected residual edges are real open conflict edges. Pair measure averaged over actual packet draws is symmetric, stationary and bounded by theta^-1 m_xm_y; this is a genuine surplus FROM ONE SAME OLD SATURATED PACKET PAIR, not artificial edge editing. Global unconditional stationarity achieved at fixed polynomial cap. It need not survive arbitrary conditioning on planted apex history.

## 4. Every retained surplus record has a genuine four-label alternative; cross-face caps

Let delta=p^-25. Discard each tagged residual record (I,J,x,y) on which either w_x-F_xy<delta w_x or w_y-F_xy<delta w_y. At most one such edge per row/col (late delta<1/2), and R_xy<=min(w_x,w_y)-F_xy on all positive residual records. Each bad row costs <=delta w_x, each bad column <=delta w_y; total discard <=2delta. Retained law mass >=p^-22-2delta. For each retained record, choose z in I other than x according to F_zy/(w_y-F_xy), choose y' in J other than y according to F_xy'/(w_x-F_xy), independently conditional on THIS actual packet pair and record. Then x-y, z-y, x-y' have true conflict sign, x-z and y-y' have true opposite sign, z-y' free. All four labels distinct: x not in J and y not in I since xy is open conflict between compatible packets; if z=y' were a shared label, it would not conflict with y in J, contrary to F_zy>0. In red sign this is actual P4 or C4; in blue sign its complement. No independent apex merging.

Conditional on fixed I,J the four-label law satisfies
```
P_IJ(x,y,z,y') <= theta^-1 delta^-2 F_zy F_xy'.
```
because R<=c<=theta^-1 w_xw_y and the retained alternative denominators are >=delta w of corresponding endpoint. **R109 correction (independent audit PASS):** only (x,y) and (z,y') have ordinary product caps <=theta^-1 delta^-2 w_a w_b. The alternative faces (z,y) and (x,y') have only <=theta^-1 delta^-2 F_ab <=theta^-1 delta^-2 min(w_a,w_b). Averaging independent actual packets gives ordinary caps p^150 m_a m_b on the former faces and native caps p^150 m_a m_b/max(w_a,w_b) on the latter. Same-bank pair cap is only p^150 w_a w_b Pr(a,b in original packet). All singleton caps follow from the ordinary cross-bank pairs. No assertion of full ordinary/AP caps for the same-bank pair or all four-variable face: old compatible packet co-inclusions may be strongly correlated. Actual physical signs, distinctness and mass are unchanged. See [R109 CP01](dot2-round109-checkpoint01-corrected-native-alternative-projections.md).

## 5. Remaining obstruction and synthesis

The direct branching theorem yields true conditional surplus even inside arbitrarily ancient comparable-price stocks, and the truncated gap gives a polynomial ordinary-cap actual old-packet surplus law. Extender supplies physical cycle candidates (one chord free), not a specified sign of that chord. Need either force the required z-y' bit on the original pinned banks/histories, or use the entire same-packet alternative to produce an allowable original-price improvement. Neither truncated stationary surplus nor correlated same-packet choice establishes simultaneous arbitrary mixed H. The missing comparison is not the scalar debt gap any longer. General EH OPEN.