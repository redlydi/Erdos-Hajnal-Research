# Round 38 — intrinsic rank surplus and true guard-union quotient

Status: PROVEN under the original stabilized hypothetical full optimizer of Astra35 and the finite-age predecessor used in Round37 LR. No universal marked closure is asserted.

## 1. Absolute intrinsic surplus (ILR)

Write D(T,rho)=-max E_rho log(a'b') over true feasible stable/clique weights of budget 1 on T, Delta(T,rho)=D(T,rho)-sH(rho). Original proper-support comparison holds for EVERY prior and prices. Let C be actual proper and a',b' any feasible positive pair there. Define
    Z_i=log(a'_i b'_i/m_i^s).
For every true upper-level T={i∈C:Z_i>=z} and nonempty U⊂T, restrict the prices and divide them by their true rank maxima alpha'(U),omega'(U). Since U is proper, applying the full score to mu_U gives
    alpha'(U)omega'(U)>=exp(z) mu(U)^s y_U^{-xi}.
Indeed sH(mu_U)+E_muU log(a'b')=s log(mu(U))+E_muU Z. No old K or active row term occurs. Hence d(U)=log(alpha'(U)omega'(U)/(exp(z)mu(U)^s))>=0 and y_U>=exp(-d(U)/xi). These are EXACTLY the two hypotheses of the Round37 LR local replay; its pure anticomplete split and monotonicity use only the actual rank weights and this floor. Thus for log(mu(T)/M)>=C_H/(s lambda), LR yields d(T)>=c_H/lambda. Both rank budgets <=1, so
    z<=s log(1/mu(T))-c_H/lambda.
On thinner levels the same bound without c_H/lambda follows directly from the displayed floor (y<=1). Put W*=M exp(C_H/(s lambda)). Under mu_C the q-upper quantile of Z has upper bound s log(1/(q mu(C)))-(c_H/lambda)1_{q mu(C)>=W*}; include full level sets, even if a quantile splits a tie. Integrate over 0<q<1:
    E_muC Z <= s log(1/mu(C))+s-(c_H/lambda)(1-min(1,W*/mu(C))).
Take the maximizing actual local prices. This proves
    Delta(C,mu_C)>=(c_H/lambda)(1-min(1,W*/mu(C)))-s.       (ILR)
In particular all proper polynomial-width stocks have Delta>=c_H/(2lambda) eventually. This is stronger than ES1 even in low income, since lambda tends to zero and the old ES1 had xi h with h=O(lambda^-1 log(1/lambda)). The atom buffer is satisfied since lambda log p→infinity and M≤p^{-(1-o)/s}. No change of owner, no fictitious graph. The only external recurrence is exactly the already proved LR sample replay. This bound uses all feasible *intrinsic* price ratios, not merely the rooted or old-price-relative levels.

## 2. Multiple ACTUAL representatives of one larger bank (MR)

Fix integer k≥2, real C with w=mu(C)≤k/p and w≥p^-D for fixed D; C proper. Choose k true pairwise nonadjacent representatives R⊂C. Existence: alpha(C)≥K mu(C)^s=p^-o and u_i≤mu(N[i])≤1/p+M, from singleton replacement in the old saturated stable law. Thus any old maximum stable in C has more than k labels eventually. On C let u^C,v^C be the real local optimal weights; beta_s(i)=mu_C(i)u_i/u^C_i, beta_c analogously.

Make real bipartite wrong-bit graph C×(V\C) with two disjoint types: positive (iy edge, some r∈R misses y), negative (iy nonedge, some r∈R sees y). Prescribe endpoint caps m_i,m_y and pair caps
    C^+_{iy}=m_y beta_s(i)/max(u_i,u_y),
    C^-_{iy}=m_y[beta_c(i)/max(v_i,v_y)+ xi p m_i/(w g)]
with g=c_H/(8lambda). Let a be actual max flow. Then for fixed k there is c_k>0 with
    a>=c_k w min{1,g/[1+t log(1/w)]}.                    (MR)
Proof. If a≥w/512 done. Otherwise true mincut deletes physical D_c⊂C,D_o⊂V\C with total old mass <=a, and remaining pair-cap sum <=a. Let C'=C\D_c of mass w'≥w-a. For exterior y surviving D_o write chi_s,chi_c for the sums beta_s/max and beta_c/max over residual respective wrong types. Delete actual exterior labels where either chi>1/2 (mass<=2a), or where some r positive to y but p mu(C'\N(y))> w g/(16xi) (mass<=16a by the additive negative cap). Let B=D_c plus deleted exterior labels, q≤19a. Reinsert all k original reps even if in D_c as genuine labels of the quotient; delete their old masses in D_c, as in SM1. Quotient support is (V\(B∪C'))∪R, a true proper induced graph. New mass before conditioning is w'/k on each rep, old m_y outside C∪B. Total mass 1−q. New max atom <=1/p, sparse row of each rep has no internal positive adjacency and outside row of y increases by at most mu(C'\N(y)) if any r positive. Thus y_Q≤(1+zeta)/(p(1−q)), zeta=w g/(16xi).

Set A=sum_C' beta_s, B0=sum_C' beta_c; each rep gets stable price A/k, clique price B0/k. Every surviving exterior y has prices u_y(1−chi_s), v_y(1−chi_c). For a stable quotient witness containing reps, its total rep weight<=A; replace all reps by ONE true local stable witness on C, restricted to C'. Its expected old weight is A. Every exterior y in the witness misses all selected reps, hence each actual positive conflict belongs to positive wrong type; delete cheaper endpoints, expected payment bounded by u_y chi_s. This proves feasibility. Clique proof identical with negative conflicts, total clique rep weight<=B0 (at most one rep in fact). If no reps, original witness bounds suffice.

Jensen for restricted local laws gives log(A B0)>=E_muC' log(uv)+D(C',mu_C')+2log(w'/w). Thus compare true Q at pushed prior and also real B at mu_B; cancel active KKT terms as in NM1. Replacing C' by k equal atoms contributes entropy +w' log k and log-price −2w' log k, for net −(2−s)w' log k. Remaining log-price loss is ≤2∑_y m_y(chi_s+chi_c)≤2a; restriction normalization loss ≤−2w' log(w'/w)≤2a. Drop nonnegative eta and gains on B, obtaining
    w'[Delta(C',mu_C')−(2−s)log k]
        <= t H_bin(q)+xi log(1+zeta)+4a.
By ILR left≥(w-a)·2g eventually. xi log(1+zeta)≤w g/16. With q≤19a and a<w/512, H_bin(q)≤19w[(a/w)(1+log(1/w))+1/e]. Since g→∞, the t w term is absorbed. Rearrange to get MR with an absolute decreased constant (or use initial large-a case). All deleted labels, real edges and true rank budgets accounted. There is NO active-overload or extra xi log k term.

## 3. Averaged literal three-label splitters

Choose true stable panel R randomly as follows. In C use the actual equalized old stable packet with expected weight b=p^-o and weighted inclusions b mu_C (Round37 LR). Restrict to event weight≥b/2, probability≥b/2 since old total weight≤1. Select k different labels in that actual packet in order proportional to u without replacement. Since u_max≤1/p+M=o(b), the remaining packet weight≥b/4 at every step. Each panel slot therefore has marginal ≤8 mu_C/b: before restriction expected weighted inclusion b mu_C; conditioning and sampling give <=(2/b)(4/b)b mu_C=8 mu_C/b. No arbitrary rerandomized copied labels.

For each panel take a true feasible matching of common mass a0 given by MR; retain only internal i with u_i/u_i^C≤L and v_i/v_i^C≤L. Exact local matched laws imply each ratio has mu_C expectation ≤1, so removed old endpoint mass ≤2w/L, independently of panel. Take L=8w/a0. The remaining law mass≥3a0/4. Order actual i and one disagreeing r as (i+,i−) according to its real signs to y. Then y marginal≤mu, i+ and i− marginal≤(1+8k a0/(bw))mu (the actual i uses old endpoint cap, the representative marginal uses the panel cap and per-panel flow mass a0). The positive pair projected law satisfies
    Gamma(i+,y) <= (L+8k/b) m_i m_y/[w max(u_i,u_y)],
and negative pair
    Gamma(i−,y) <= (L+8k/b+xi p/g) m_i m_y/[w max(v_i,v_y)].
For the case i is that signed endpoint use clipped beta and conditional pair cap. When the endpoint is a panel representative, the panel probability ≤8k mu_C(i)/b and true receiver cap m_y; insert denominator (max price≤1). In additive negative cap likewise max price≤1. These are simultaneous projections of ONE actual law; not independently chosen sign contacts.

Apply to C=N(a) union N(b) union {a,b} and k=3, w≤2/p+2M≤3/p. If w p-wide, all exterior y are literally different from and negative to both guards. A positive donor i+ in D belongs to exactly one of canonical 11,10,01; same for negative i− when in D. Loss through D^c is bounded by the actual endpoint marginals of this law; it is not guaranteed negligible relative to a0 if D^c is wider than w. This achieves unconditional two-guard-negative physical placement of a genuine mixed splitter on the full owner. It does NOT force its contacts in all three different words (nor automatically place both donor labels and apex in D).
