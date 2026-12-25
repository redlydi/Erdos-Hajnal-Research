# R86 CP01 — overlapping stochastic native seam ledger on the original owner

PROVEN conditional exact original-score test, not cyclic closure. Root generalization of actual two-rank CP15 R85 final 6ed892b7cba24f220a29b50e03522ebdddf48623, CP08 stochastic selector, Dot1 R100 CP05/06 80cd4d61ecb40c8e4dd6db25ad63f81ff2b70694. Current synchronization: Dot2 46ae50d240f410446fac379723ff1cec691589cb; Dot3 R198 de93b933a3acaf8a7290a41e9bf9f71bf110edea (LOGCARD distinct); Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59; Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## Statement
Take a finite actual probabilistic tag J on a real X~m, with q_j=P(J=j), conditional prior ρ_j. For each tagged history j designate a deterministic binary partition B of support of ρ_j with probabilities a_j,1−a_j, and two literal disjoint actual stocks carrying conditional priors ρ_{jb}. Across DIFFERENT histories stocks may overlap arbitrarily, with different desired cross signs σ_j. Let E_j be actual native conflict area Σ ρ_{j0}(x)ρ_{j1}(y)1_{σ_j}(xy)/max(w_{σ_j}(x),w_{σ_j}(y)), where original w_red=u, w_blue=v. An unsplit history has a_j=0, E_j=0 and no seam construction. Define r_{jb} as maximal mass of actual original sparse-sign rows and atom rows under the unnormalized submeasure q_j P(B=b|j)ρ_{jb}, and v_{jb}=q_jP(B=b|j). Let r_{jb}=0 for empty tags and ignore their log terms. Define
 L_j=−log(1−γ_j)−log(1−δ_j)+E_j/[γ_j² γ0_j δ_j(1−γ0_j)]
for split histories with parameters in (0,1); L_j=0 for unsplit. Then necessary in original R35:
```
Σ_j q_j[(1−s) h(a_j)−L_j]
 ≤ s I(X;J)+ ξ Σ_{jb} v_{jb} log(p r_{jb}/v_{jb}) − η W_proper,
```
where W_proper=Σ_{jb: support ρ_{jb} proper} v_{jb}. By concavity of log the radius term is at most ξ log(p Σ r_{jb}). This is one full original comparison, not a sum of independent old-price improvements on overlapping labels.

## Proof
For each split j copy the CP15 second audit construction on REAL stocks with ρ_{jb} instead of normalized m. It works for ANY probability ρ_j: choose auxiliary c=γ0 w+(1−γ0)z maximizing E_{ρ_j}log c over actual feasible local compatible z. Gradient LP supplies actual packet with inclusion (1−γ0)ρ_j/c. Use local optimal compatible prices for ρ_{jb}, blend with γc, thin saturated packets, independently draw both packets, delete each genuine incompatible pair’s cheaper c-endpoint. Expected deletion cost ≤E_j/(γ²γ0); mix with δ auxiliary packet to give actual coordinate inclusion floor δ(1−γ0)ρ_j/c. Averaged log loss ≤L_j. In other rank mix actual optimal local packet laws with probabilities a_j,1−a_j. Entropy dual then gives D(ρ_j)≥Σ_b a_{jb}D(ρ_{jb})+h(a_j)−L_j. For unsplit j identity. All feasible-set optimizations are only physical packet construction, all native area uses original w.

Mixture: for BOTH ranks separately, actual tag mixture over true local packet laws (or concavity of D as minimum of negative log-price linear functionals) gives D(m)≥Σ q_j D(ρ_j). Since D(m)=sH(m)+ξlog p−η, H(m)=Σ q_j H(ρ_j)+I(X;J), and H(ρ_j)=Σ_b a_{jb}H(ρ_{jb})+h(a_j), substitution yields
 D(m)−sH(m)≥Σ_j q_j[(1−s)h(a_j)−L_j]+Σ_{jb}v_{jb}[D(ρ_{jb})−sH(ρ_{jb})]−s I(X;J).
Actual proper support test yields latter bracket ≥ξlog(1/y_{jb})≥ξlog(v_{jb}/r_{jb}); on full support (only possible unsplit histories), all-prior global comparison gives same lower bound minus η. The proper normalized radius is ≤r_{jb}/v_{jb} because only actual internal rows can contribute. Rearrangement proves the stated inequality. No activity duplication, no edge editing. Mixed seam signs across j are allowed because each old entropy rank is concave in the SAME original m.

## Consequences and precise limit
If both colors of every split j are uniformly row-balanced r_{jb}≤v_{jb}/p, the entire rank bill is at most s I(X;J)−η W_proper, not t times log number of histories. If total split mass Q and h(a_j)≥c, L_j≤c/4 on that mass, then observed conditional seams yield strict contradiction whenever s I(X;J)+ξ log(pΣ r)<Q c/2 (s≤1/4). For deterministic disjoint tag partition, I=H(J) and large conditional narrowness can still make bill huge; do not conclude from overlap alone. This is the two-rank seam equivalent of stochastic failure-menu CP08, not heterogeneous receiver credit CP13. A future step must show failed single-lap cycle induces MANY real cold conditional seams with a LOW INFORMATION original tag, or another profit path. R85 CP21 alone supplies only circulation, not such a decomposition.
