# Round 113 — Direct native pair projections of actual masked old-rank packets

**PARTIAL / Narrow-role width OPEN.** A stronger version of R112's forced-occupancy gate, avoiding its mincut pretrim, old-odds hypothesis, receiver-weight tail and maximum receiver-atom price condition. Use the pointwise conditional incidence bound in R108's physical masks before averaging, not merely the averaged unary cap. This directly pays genuine pair projections, with an edge-specific tariff and a variable old occupancy deficit. It remains necessary to force the requisite occupancy or a different strict original-score violation for arbitrary fixed H.

Synced HEADs (unchanged on all branches since R112): Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 afc2bf87f96852e104bd9e9ca3907b1276163615, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R108.1/108.3 and the R112 original outside-rank measurement. No new agents or Lean.

## 1. Original-score packet law on physical independent panels

Exactly the original owner m,u,v,p,s,xi, positive score eta, old stationary R and chosen sparse radius y=1/p; s+xi<=1. Both prices are actual feasible homogeneous weights, all <=1. Fix arbitrary disjoint original banks X,Y, a required sign e, and the compatible old rank w (=v for e=1, =u for e=0); write w_e for the other original price. Original bank laws sigma,tau satisfy m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1. Let n be the true native optimum with unaries sigma,tau and legal edge capacity sigma_x tau_z/max(w_e(x),w_e(z)).

Choose any disjoint physical cells C_i, each contained in one bank or outside both. All other labels are treated as singleton cells. Let c_z=m(C_i) for z in C_i. Independently select one representative per cell with probability m_z/c_z, place trial mass c_z on it, zero on the others. Singleton cells are deterministic, and one need not bound their mass by b in applying the conditional row test: only genuinely random cells contribute randomness. Suppose all nontrivial cells have mass<=b<=delta*y/2, 0<delta<=1. Set
    L=sum_z m_z log(c_z/m_z),
    beta=exp(-delta^2 y/(16b)),
    S=s L+xi log(1+delta)+4 beta.
For all-singleton masks take L=0 and beta=0 (no failures). Apply R108.3: delete true exceptional rows; choose the genuine reoptimized w* packet law in the actual retained graph; weight by retained raw r<=1; clip each label back to old w with factor min(1,2w*/w); discard packets of old deficit >q for 0<q<=1.

Let lambda^omega be the resulting conditional sublaw given the original representative choices omega, lambda its average, and ell_x=E_lambda[w_x 1_{x in J}]. Crucially, BEFORE averaging,
    E_{lambda^omega}[w_x 1_{x in J}] <= 2 rho_x(omega),      (113.1)
where rho is the actual trial prior. This is the pointwise R108.1 clipping identity and remains true after either kind of actual deletion. Each packet is an actual w-homogeneous J of weight at least 1-q, and unaries ell_x<=2m_x.

For any deterministic nonnegative test f_x supported in any physical stock, bounded by F=max f_x, retain a more useful weighted version of the R108.2 error:
    sum_x f_x ell_x >= sum_x f_x m_x
         - sqrt(8 S sum_x m_x f_x^2)
         - 2 beta sum_x m_x f_x - 3 S F/q.                   (113.2)
Proof: conditional clipping error relative to retained rho is bounded by sqrt(8 r Delta * sum_ret rho_x f_x^2) by R108.1's squared-ratio bound and Cauchy. Average using E r Delta<=S and unbiasedness. The actual row deletion contribution is <=2 beta sum m_x f_x by the conditional row tail. Old packet deficit trimming loses mass <=3S/q and a true packet has total w<=1, hence weighted test loss <=3 S F/q. No new rank transfer.

## 2. Direct physical pair law

Define the nonnegative pair array on X times Y
    Q_xz = E_lambda[w_x w_z 1_{x,z in J}].
Because J is a literal homogeneous packet, every nonzero entry is an actual required-sign pair. Its two unary sums are <=ell_x,ell_z, respectively, since w(J)<=1.

**Lemma 113.1.** For every x in X,z in Y,
    Q_xz <= 2 m_x m_z min(w_z/c_z,w_x/c_x).                 (113.3)
Proof: distinct banks have distinct cells. Since z must be selected for any packet to contain z, (113.1) gives Q_xz <= 2w_z E[rho_x 1_{z selected}]. The representative choices of these two distinct real cells are independent, including a deterministic singleton. This expectation is exactly m_x m_z/c_z. Interchange x,z for the second bound. Independence concerns ONLY random representative masks, not the conditional packet coordinates; the latter can have arbitrary dependence. If one cell were allowed to straddle both banks, pairs in that cell have zero Q, so the inequality still holds for distinct labels.

For each real legal pair put
    M_xz=max(w_e(x),w_e(z))*min(w_z/c_z,w_x/c_x),
    A_xz=max(1,M_xz).
Then
    Q'_xz=Q_xz/(2 D_X D_Y A_xz)                             (113.4)
is a true feasible native sublaw. Indeed its two unaries are at most m_x/(D_X D_Y)<=sigma_x and m_z/(D_X D_Y)<=tau_z. Its arc cap follows from (113.3) and original domination on each bank. In particular
    n >= (1/(2 D_X D_Y)) sum_{legal xz} Q_xz/A_xz.          (113.5)
This pays the original required sign on the exact designated banks; no native mincut pretrim, new owner, source odds or extreme price tail.

## 3. Variable old occupancy gate

Define the actual outside gap for each x in X by
    k_x=1-w_x-r_w({z outside (Y union {x}): G(x,z)=e}),
with r_w the maximum original w-weight of a homogeneous set. It lies in [0,1] by adjoining x. Every old packet of weight >=1-q containing x must have receiver weight >=(k_x-q)_+. This is exactly R112's physical occupancy argument.

Let A_x=max(1,max_{z in Y:G(x,z)=e} M_xz), with empty maximum zero. For arbitrary actual B subset X define f_x=1_{x in B}(k_x-q)_+/A_x. Then

**Theorem 113.2 (direct grade-sensitive native cut).**
    2 D_X D_Y n >= [
       sum_x m_x f_x - sqrt(8 S sum_x m_x f_x^2)
       -2 beta sum_x m_x f_x -3 S max_x f_x/q ]_+.           (113.6)

Proof: (113.5), restricted to x in B, is at least sum_{x in B} (1/A_x) E_lambda[w_x 1_{x in J} w(J intersect Y)] by the exact pair identity. The forced receiver requirement gives the lower bound sum_x f_x ell_x, now apply (113.2) and nonnegativity. No unproved conditional independence, and no movement of either prescribed bank.

A simpler uniform consequence: if B has mass c>0, k_x>=kappa on B, q<=kappa/2, A_x<=A on B, beta<=1/16, S<=q c/512, then (113.2) with 1_B gives ell(B)>c/2 (sqrt(8q/512)+1/8+3/512<1/2), so
    n >= kappa c/(8 D_X D_Y A).                             (113.7)
If there are no legal receivers for a row its k_x cannot support positive near-saturated incidence; the proof above correctly forces the incidence/error alternative. In the receiver-only panel mask case with each receiver cell volume >=b0, A<=max(1,max_{legal xz} max(w_e(x),w_e(z))*w_z/b0). Unlike R112, neither O_X exp(-kappa/(16W))<=1/4 nor the Bernstein small-mean condition for receiver weights is used. Even large old compatible receiver prices are directly invoiced through A. Two-sided masking uses the **minimum** of the two ratios, not their product, so coarse and fine banks may be quite unequal. (113.6) further allows heterogeneous deficits and tariffs, without a common minimum grade.

One may phrase this as a necessary obstruction inequality: if n is smaller than the claimed gate, then the original weighted outside-gap test is at most its displayed actual mask and projection invoice plus 2 D_X D_Y n. It is not a claim that the gap itself must exist. The measured entropy cost sL may still prevent polynomial A in an arbitrary ultra-fine bank.

## 4. All-order homogeneous packet extension (limited, not global sign gluing)

For any finite set T of distinct labels, define Q_T=E_lambda[product_{z in T}w_z 1_{T subset J}]. If at least two labels share a nontrivial cell this is zero. Otherwise the choices belong to distinct cells, and the same conditional clip on any i in T yields
    Q_T <= 2 (product_{z in T}m_z) min_{i in T} product_{z in T-i}(w_z/c_z).
This proves all higher paid projections of ONE homogeneous packet without multiplying conditional packet marginals. It does NOT turn a homogeneous packet into an arbitrary induced pattern, nor turn separate stable and clique laws into a joint law. It is relevant only when the relevant actual role block already has that homogeneous sign. Old price ratios and cost of masking still need justification.

## 5. Audit and first remaining implication

Finite deterministic JS checks on actual weighted clique packets with arbitrary conditional laws clipped to the bound (113.1): 240 actual eight-label graphs/masks, 2,880 literal pair caps and signs, 240 outside-occupancy inequalities, 13,440 triple projection bounds. These check the algebra and physical-array claims of sections 2–4, not the existence of the hypothetical full optimizer; R108's original score theorem is used as established. No Lean certificate or independent agent run.

This is a genuine strengthening of the preceding conditional native gate: the joint pair law is directly extracted, with flexible projections, without requiring an exponential old-odds tail or truncating the receiver on the basis of unknown mincut. The main implication remains OPEN: prove that under the full original optimizer and a fixed H some affordable physical mask has sufficiently large old occupancy deficit at polynomial tariff on the prescribed cut, or turn the alternative of small occupancy into a strict old-score violation or independently paid required-sign replay. R111's high-order decoder fixtures and prior cold matching fixtures explain why a uniform deficit cannot be deduced from marginal laws or primeness alone; they do not satisfy all full hard-score assumptions. No proof of the arbitrary-H gate G(C) from R62, and no all-role unconditional width conclusion.
