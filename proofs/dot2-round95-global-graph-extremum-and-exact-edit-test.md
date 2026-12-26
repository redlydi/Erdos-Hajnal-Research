# R95 CP02 — actual graph extremum, not another assumed coupling
Status PARTIAL. This moves the comparison outside a fixed graph, but only through legal members of the original hereditary class. Checked independently by rank, ordered-relation and audit lanes.

## Selection and edge-critical dichotomy
Fix s,xi>0, t=s+xi<1, and the precise hereditary forbidden class C in the original minimum-order argument. Suppose some graph has positive R35 score. Let n be the smallest order of such a graph. Among the finitely many labeled graphs in C of order n, choose one maximizing the FULL score over priors and both feasible price polytopes. Finally minimize the number of red edges among maximizing graphs and chosen minimizing sparse orientations. This extra extremum is legitimate whenever the proof is allowed to select any minimum-order graph in C; it is not asserted for an arbitrary preassigned optimizer. Compactness: with weights in [0,1], the log terms extend upper semicontinuously at zero probability (limsup <=0), and y>=1/n. A positive maximizer has full support by minimality of n, and all prices positive there. Write u,v,m,eta,p as R35.

For every red edge xy, either:
* deleting xy exits C, producing an actual newly forbidden induced graph (if C=Forb(H), this is a copy of H with xy its newly created nonedge); or
* there exists an original stable S disjoint from x,y, anticomplete to both, with u(S)+u_x+u_y>1.

Indeed if G-xy belongs to C, old v remains feasible and its radius y at old m does not increase: the old smaller open-row maximum is in the red sign and all red rows decrease, while the largest atom is fixed. If u also remained feasible, the full score could not decrease, contradicting maximum eta followed by minimum red edges. The only new stable sets contain both endpoints, giving S as claimed. In the latter case K=S union {x} is a real near-saturated old stable packet with weight >1-u_y and has closed red trace N[y] intersect K={x}. Similarly the symmetric witness.

The first alternative must track EVERY forbidden type in a stabilized hereditary class, not merely H. Complementing the working sign can reverse an edge-maximal omission choice for H, so no automatic claim that H+e is omission-certified in both orientations.

## Multi-edit exact sufficient comparison
Let E0 be a family of red edges whose simultaneous deletion is verified to keep G'=G-E0 in C. For a random actual E0-independent mask S, assume q_x=P(x in S)>0. Then u'_x=q_x u_x is feasible in G': any G'-stable set I meets S in an original G-stable set, so sum_{x in I}q_x u_x=E u(I intersect S)<=1. Old v remains feasible. At the same m, the gain is at least
  xi log(y_G(m)/y_G'(m)) - sum_x m_x log(1/q_x).
Consequently this expression must be strictly negative for every nonempty legal E0 and every such mask at the graph extremizer: equality already contradicts the tie-break. There is NO s factor in this edit price, unlike the conditional-support mask comparison of R94. H-freeness of individual edits is not enough to license their simultaneous deletion.

A more direct exact single-edit bound: let delta=max(0,alpha_{G-xy}(u)-1). It is <=min(u_x,u_y), since deleting either endpoint of each newly stable set restores original stability. When delta<u_x, reducing only u_x by delta makes u feasible on G-xy; the corresponding loss at old m is m_x log(u_x/(u_x-delta)). The symmetric estimate applies if delta<u_y. Each bound must be paid by actual radius or clique price gain; other active rows can leave the maximum radius unchanged. No general strict sign follows.

## Limitation of common trace payments
For one near-saturated actual stable K with u(K)>=1-d, let S_C={z: N[z] intersect K subset C} for C subset K. Every stable subset I of S_C is disjoint from, and anticomplete to, K minus C, so alpha(S_C)<=d+u(C). R35 proper comparison (3) and y_T<=1/(p m(T)) give alpha(T)>=exp(-xi)m(T)^t, hence m(S_C)<=exp(xi/t)(d+u(C))^(1/t), wherever S_C is proper; for V the same lower bound follows alpha(V)=1. Thus small traces on one fixed K can be quantitatively constrained. The edge-critical argument above gives a possibly DIFFERENT near-tight K for EVERY edge: it does not yield one K or a common conditional history carrying all these certificates. Applying the same packet price repeatedly to unrelated witnesses is not justified.

## Exact remaining target
Find a graph-safe simultaneous edit or an actual selectively restricted packet family such that the R35 full objective gain strictly exceeds its price. No proof that protected/pivotal edges force this is known here. In particular neither the clique of pair-flow witnesses nor the original radius activity ensures that all active rows have a common cheap legal edit. The proof attempt remains open.

Dependencies: R35 original objective and proper comparison (56fa40b5868f6d734115c2f08eca4e3cd4695d16), R94 exact original packet restriction tariff (953772636b258824f01a6eba9875d0793ec7d614), R95 CP01 (5f0693879787adb29b7f1b7cdf0e2ba4abab0dad). No LOGCARD transfer.
