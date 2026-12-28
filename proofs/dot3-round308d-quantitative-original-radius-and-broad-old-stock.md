# R308d — quantitative original radius lower bound and broad ancient stock on a selected full R35 owner

**PROVEN.** A quasipolynomial density theorem, applied with the true full old comparisons, gives (s/xi)(log p)^2>=c_H for arbitrary fixed forbidden H. This is purely a consequence of the established Fox–Sudakov bound, not a polynomial Rödl assumption. Combined with R308b it makes the guaranteed near-cardinal-age stock genuinely broad in the ORIGINAL ordinary measure (p^-o(1)), not just cardinal/AP-rich. The lower bound is not strong enough to infer log n=O(log p/s).

## 1. Quantitative weighted density reduction under the true original prior

Use J. Fox and B. Sudakov, *Induced Ramsey-type theorems*, Advances in Mathematics 219 (2008), Corollary 4.3, https://people.math.ethz.ch/~sudakovb/induced-ramsey.pdf (p.1785). For fixed H of order h and 0<epsilon<1/2 there exist constants C_H such that a graph on N vertices with fewer than exp[-C_H log^2(1/epsilon)] N^h labeled induced H copies has a subset of relative size at least delta=exp[-C_H log^2(1/epsilon)] of either sign density <=epsilon. Enlarging C_H covers the precise two different constants and all small parameters. This is the established few-copy corollary; no conjectural power-of-epsilon density bound is used.

Let G be the actual original H-free full R35 owner, with original prior m, hard M=max m<=p^{-(1-o(1))/s}, p->infinity, lambda=s/xi. Fix a positive rational approximation m' to m with m'_i<=2m_i. Temporarily take the rational independent-clone blowup (each original label represented by a clone class of size proportional to m'_i). This is only a way to invoke a finite weighted density theorem, NOT a new score optimizer. For arbitrary H the blowup need not be H-free. However any induced H-copy using h DISTINCT original labels would be a true H-copy in G, impossible. Thus every copy uses a repeated-original-label pair, and its labeled-copy fraction is at most
    binom(h,2) max m'_i <= 2 binom(h,2) M
by the union bound on independent uniform ordered clone indices (the count of actual injective clone tuples is even smaller). Hence the few-copy theorem applies whenever this bound is below its specified threshold. This removes the primeness assumption needed to use an exactly H-free independent blowup.

Take epsilon=1/(16 e_math p), where e_math=exp(1). Suppose for contradiction lambda (log p)^2 <=c0, with c0 a sufficiently small fixed constant chosen in terms of H. Then
    s log p <= sqrt(s xi c0)->0.
From the hard M bound, log(1/M)>=(1-o(1))log p/s, much larger than log^2 p because s log p->0. Thus the blowup copy fraction is below exp[-C_H log^2(1/epsilon)], so the weighted reduction is legitimate.

Apply the theorem, then trim the half of the resulting clone stock with excessive degree in its sparse sign: average open degree <=epsilon times its size, so retaining labels of degree <=2epsilon times stock size retains at least half, with induced max degree <=4epsilon times retained size. Project the uniform probability on THAT literal clone subset to original labels; call the resulting true original prior rho on support T. Then
    rho_i<=4m_i/delta,
    max rho_i<=4M/delta,
    max original open-row mass in the selected sparse sign <=4epsilon.
The last inequality holds because for an actual label with positive rho choose any retained clone of it; all same-sign neighbors with different original labels are counted in its clone degree, and discarding same-class clones can only reduce the original open-row mass.

Also log(1/delta)=O_H(log^2 p)=o(log p/s), so 4M/delta<=1/(4e_math p) late. Hence
    y_T(rho)<=max(4epsilon,4M/delta)<=1/(4 e_math p).
This is a genuine probability on an actual induced support; no original rank transfer to the rational blowup.

## 2. Compare the true original score, not a relaxed model

At the original feasible old prices, the R35 full/proper comparison B_T(rho)>=0 (also valid if T=V using global prior optimality) yields, dropping the nonpositive terms,
    0 <= s D(rho||m)+xi log(p y_T(rho))+xi.
Equivalently y_T(rho)>=(e_math p)^-1 exp[-lambda D(rho||m)]. Since rho<=4m/delta,
    D(rho||m)<=log(4/delta)<=C'_H (log p)^2.
Choose c0 sufficiently small so C'_H c0<=log 2. Under the assumed lambda log^2 p<=c0 this forces
    y_T(rho)>=1/(2 e_math p),
contradicting the actual upper bound. We have proved for all late hard full original H-free owners

    (s/xi)(log p)^2 >= c_H>0.                                (308d.1)

This improves qualitative p->infinity and applies also when H is not prime because repeated-class copies were explicitly paid via Corollary 4.3. It does NOT assert ln p >= c s log n.

## 3. Broad actual ancient stock on the selected owner

Now take the genuine selected original owner of R308b from the explicit external C7 host, S=14/a, s in [S,2S], xi=sqrt(S), actual n<=N_*=exp(O(S^-93)). From (308d.1)
    log p >= c S^(-1/4),
    log log n=O(log(1/S))=o(log p).

The selected score margin eta>=1/[n log(n+1)] and exact age invoice prove R308b's actual atom bound
    m_i>=1/[n log(n+1)(2s log n+2)] = n^-1 p^-o(1).

At least n/2 actual labels have m_i<=2/n. Let U be these labels, all with actual m_i within [n^-1 p^-o(1),2/n], ages log n+O(log log n). Their ORIGINAL ordinary mass is therefore at least p^-o(1). In fact partition U into ordinary factor-two atom grades: there are only O(log log n) grades, so some actual dyadic grade carries original mass >=p^-o(1), and has cardinality n p^-o(1). This supplies a broad common-age HISTORICAL stock, not just a count-rich AP stock, on a true selected original full R35 owner. The genuine guard-realized construction of R307f can use it if the required younger endpoint stock and intermediate measured ratio are available.

This narrows the stock issue but does not force any younger stock, nor prove age concentration on the near-cardinal band for all AP roles. It gives no comparison of this selected owner's actual p to the external host's uniform p. In particular (308d.1) and log n<=O(S^-93) are far too weak to imply log n=O(log p/s).

The retained independent actual Astra 6.2 MAX lane supplied the quantitative radius argument in the prime-H case and its selected age-stock consequence. Coordinator verified Fox–Sudakov's original few-copy corollary and extends the rational clone argument to arbitrary fixed H via the repeated-class count; checked trimming, original radius, proper/full comparison and actual broadened stock. No new Lean formalization asserted; general affirmative EH remains independently kernel-refuted.
