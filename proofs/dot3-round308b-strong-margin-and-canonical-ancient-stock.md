# R308b — stronger selectable margin and a guaranteed actual ancient stock

**PROVEN.** Improves R308 using the established R307e weak-EH minimum age, rather than only H(m)>=log 2. On genuine selected full R35 owners the maximal original age differs from log(actual order) by O(log log order), and at least half the actual labels lie in a very narrow old cardinal-age band. This eliminates the need to assume existence of such an ancient history stock in the selected sequence. It still leaves the existence of an appropriately younger stock, and the arbitrary-owner/universal-sign issues, open.

## 1. Stronger original entropy slope

Use the finite hereditary host and parameter interval [S,2S] at fixed xi=sqrt(S) from R308. For any choice of s and true positive minimum-order owner in the interval, original p->infinity uniformly late by the standard qualitative Rödl argument (Dot-1 R153); the hard maximum atom bound follows from the actual original stable law and Euler. The proved R307e age cutoff, applied to rho=m, gives actual mass 1-o(1) on ages >=gamma_H/s^2. Consequently
    H(m)=sum_i m_i log(1/m_i) >= gamma_H/(8 S^2)
late, uniformly on the interval. This is the entropy of the SAME actual optimizer whose true LOG score is being evaluated, not a surrogate.

In the plateau argument of R308, replace log 2 by c_H/S^2 (some fixed positive c_H). Thus the total parameter length on which eta(s)<f(n(s)) is bounded by
    O_H(S^2) sum_{n<=|G_*|} f(n).
For f(n)=1/[n(log(n+1))^(1+epsilon)] with ANY fixed epsilon>0 the sum to infinity is finite; this is O_H,epsilon(S^2)=o(S). Genuine full original owners with the corresponding margin can therefore be selected for almost every parameter in the interval, with the original xi and the min-positive-support comparison intact.

For the explicit external C7 construction, choose the original host order N_*=m^a with m=2^(40a^92), S=14/a, so log N_*=Theta(S^-93). The uniform feasible host has positive LOG already at S, as recorded in Dot-1 R153. We may choose even f(n)=1/[n log(n+1)] since the finite sum to N_* is O(log log N_*)=O(log(1/S)), still giving total bad length O_H(S^2 log(1/S))=o(S). More generally for fixed b in (92/93,1), f(n)=1/[n(log(n+1))^b] gives finite sum O((log N_*)^(1-b))=O(S^(-93(1-b))), and the bad length remains o(S). In what follows use the simple selectable margin

    eta >= 1/[n log(n+1)]                                   (308b.1)

on the actual selected original R35 owner of ACTUAL order n, not the size N_* of its sole admissible exterior host. Its score is genuinely globally optimized on that support, and all actual proper supports have nonpositive original LOG.

A further constant improvement is possible on the same explicit external host. Take
    f(n)=c/[n S log(n+1) log(1/S)]
with small fixed c>0 depending on H. The finite sum is O(c/S), since log log N_*=O(log(1/S)). The uniform inverse slope is O_H(S^2), so for sufficiently small c the total bad length is < S/2. This selects eta>=c/[n S log(n+1) log(1/S)], still on the same true original optimizer. The simple weaker (308b.1) is enough for all conclusions below; no comparison with 1/n is reversed.

## 2. Every original selected atom has age at most log n+O(log log n)

Apply the exact original age-score invoice (307b.2), with A_i=log(1/m_i):
    eta exp(A_i) <= s A_i - (1-xi)log p+t+log2
                  <= s A_i+2
for late parameters. Using (308b.1),
    exp(A_i) <= n log(n+1) (s A_i+2).

First A_i<2 log n for late n: the function exp(A)/(sA+2) is increasing for A>=0 and s<1; at A=2log n it exceeds n log(n+1), since n>log(n+1)(2s log n+2) for large n. Substitute A_i<2log n back into the bound:
    A_i <= log n+log log(n+1)+log(2s log n+2)
         = log n+O(log log n),
    m_i >=1/[n log(n+1)(2s log n+2)].                        (308b.2)

This is sharper than (308.3): NO factor p in the atom lower bound, because the exact Euler-plus-stable-rank age invoice was used. The result is a statement on the actual original prior of the true selected owner.

## 3. Guaranteed huge old physical stock

In any probability on n labels at most n/2 labels have m_i>2/n. Thus at least n/2 actual labels of the selected owner have ages in the band
    [log n-log 2, log n+O(log log n)].

Write E_*=log n. By the classical R307e age cutoff applied to original m, log n>=gamma_H/s^2-O(1). Uniformly for E_*>=gamma_H/s^2-O(1) the quantity log E_*/(s E_*) tends to zero (the ratio decreases at large E_*, and at the lower end is O(s log(1/s))). Hence this old stock's log-age spread is o(s E_*); its cardinal is at least exp(E_* - log 2), and its atoms are between exp[-E_*(1+o(s))] and 2 exp(-E_*). This is an actual count-rich ancient stock with more than sufficient AP exponent slack, and the ordinary original mass lower bound follows directly from (308b.2):
    mass(stock)>=1/[2 log(n+1)(2s log n+2)].
No comparison of virtual replicated histories is used. Even if this ordinary mass is not polynomial in p, the AP-count property is guaranteed.

## 4. Selected-owner age alternative, with explicit limitations

For the C7-free original graph (and the certified actual edge sign), this ancient stock is a ready supply of potential history labels for R307c/f. If some count-rich YOUNGER actual endpoint stock of age A has
    E_*/A -> infinity,
    zeta=s E_*/A ->0,
    zeta log(1/s) ->infinity,
then the explicit finite AMS construction in R307f applies using the GUARANTEED old stock of §3 in place of its assumed rich history grade. Its within-stock log-age spread o(sE_*) is even narrower than the permitted O_H(sE_*) slack. Split actual younger endpoint labels, retain true required-sign pairs, and use actual fixed guard-word selection. This would give a genuine same-original-owner counterexample to universal historical all-face width. No need now to extract a separate old history grade. It remains NECESSARY to find the indicated younger AP-rich stock; the full original comparison does not imply its existence.

Conversely, if every role of a supplied legal weak proper-AP law has age at least c log n for some fixed c>0 except negligible mass, then (308b.2) bounds total historical age by (j+o(1))log n and R304e comparable regime applies with fixed L>j/c, proving all-face width for that law under the certified matching sign. Again the stated concentration of the role law is an additional condition, not a proved all-law property.

Thus selection solves the existence of an ancient cardinal stock and the maximum age ceiling, but not the needed original AGE CONCENTRATION versus separation theorem. In particular (308b.1) is still an inverse-cardinality margin, not automatically p^(-A/s), because no upper bound log n=O(log p/s) is known for these true owners. The theorem does not apply to a preexisting owner with arbitrary fixed s unless its margin is independently verified. The standalone arbitrary-sign two-bank gate remains open.

Independent real Astra 6.2 MAX lane independently sharpened the entropy slope, finite host summation and exact age-log-n bound. Coordinator verified uniform dependence on S, size n of the chosen owner versus exterior host, monotonic plateau argument, and physical old-stock cardinal/mass. No alternative LOGCARD optimization used. General EH remains independently kernel-refuted; no new Lean formalization asserted.
