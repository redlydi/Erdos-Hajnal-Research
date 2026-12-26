# R104 CP01 — ordinary-capped auxiliary rank prior and actual native quotient payments

**PARTIAL.** Original R35 LOG only. Inputs: R103 final d2339172f03225ef9954982320416f1739f6231f (mixed rank-cover dual), independent R104 audit; Dot1 R120 final 568d536cae84ff15563d900547df07962a6e1a1a; Dot3 R245 5bcf6c68f1e630b9ef90ea638882961dc115b860. No optimizer replacement. This result makes the R103 auxiliary prior usable directly in ORIGINAL native deletion ledgers, with only logarithmic domination and no lower atom bound. It gives a quantitative rank test for arbitrary true partitions and extends the two-phase exclusion to any number of pairwise cold phases in the same sign. It does not derive that all phases have these cuts.

## 1. One common ordinary-capped subprior

Use the original notations m,u,v,p,s,xi,t,eta. The independently audited R103 cover theorem gives a probability zeta with
 zeta(T) <= exp(-eta/t) [alpha_u(T) omega_v(T)]^(1/t) (proper T),
 m(D)^2/2 <= zeta(D) <= m(D)(1+ln(1/m(D))) for every actual D.
Fix any constant B>0, L=(B+3)ln p, and define the physical subprobability nu_y=min(zeta_y,L m_y). On D={zeta_y/m_y>L}, the upper set inequality gives m(D)<=exp(1-L), zeta(D)<=L exp(1-L), using monotonicity of b(1+ln(1/b)). Thus Delta=1-|nu|<=L exp(1-L)<=p^(-B-1) eventually. For EVERY actual D,
 m(D)^2/2-Delta <= nu(D) <= L m(D).
For every proper T, alpha_u(T)omega_v(T)>=exp(eta)nu(T)^t. This is the ORIGINAL rank, not a local reoptimization on nu. No normalization is required, so even supertiny positive eta is not lost by clipping.

For any proper nonempty stock T with q=nu(T)>0, either stable or clique packets can have OLD weighted inclusion exactly a_T nu_y/q on T with
 a_T=(1-t)exp(eta) q^t.
For a stable packet prove this by a nonnegative test f: M_f=max_{stable I subset T} sum_I u_y f_y. For z>0 the proper rank bound on {f>=z} gives M_f>=z exp(eta) q^t Pr_{nu/q}(f>=z)^t. Integrating min(1,(M_f/(z exp(eta)q^t))^(1/t)) over z yields E f <= M_f/a_T. Downward closed witness hull separation yields precisely the claimed receipt, allowing empty witnesses and arbitrary point thinning. For cliques exchange u,v. Note a_T<=1 since T proper. Thus all receipts are actual original stable/clique packets, and their inclusion density in the native ledger costs at most L, with no age loss. This is not a claim that nu is an R35 optimum or stationary.

## 2. Arbitrary physical partition, symmetric native quotient test

Let disjoint proper nonempty B_1,...,B_k have m_i=m(B_i)>=p^-D, D fixed. Choose B in section 1 larger than 2D+3, so q_i=nu(B_i)>=m_i^2/3. Write a_i=a_(B_i). For distinct i,j define actual symmetric OLD stable-conflict average
 C^u_ij = sum_{x in B_i,y in B_j, xy edge} m_x m_y/max(u_x,u_y) /(m_i m_j).
Similarly C^v_ij is the sum over NONEDGES (distinct labels automatic) with max(v_x,v_y). There are no nominal quotient bits in this definition.

For any I of cell indices with C^u_ij<=h for every distinct i,j in I, sample independent actual stable packets by section 1, then delete a cheaper OLD-u endpoint on every cross conflict (duplicate deletions are charged only once or overestimated). A conflicting pair contributes expected payment
 (a_i a_j/(q_i q_j)) nu_x nu_y min(u_x,u_y)/(u_x u_y)
 <= a_i a_j L^2 m_x m_y/(q_i q_j max(u_x,u_y)).
The expected TOTAL debit is <=delta sum_{i<j} a_i a_j with delta=9 L^2 h p^(2D), as q_i>=m_i^2/3. Thus
 1 >= S - (delta/2) S^2, S=sum_{i in I} a_i.
This alone cannot be rearranged to a linear bound for huge S. But the same inequality applies to EVERY subset of I, with every a_i<=1. For delta<=1/16, if S>1+4delta, take a first prefix with sum S' >1+4delta, <=2+4delta<=2.25; its loss <=2.532delta<4delta, contradiction. Consequently S<=1+4delta. The same proof holds for C^v and actual cliques. Even ONE directed uniform native cut n(x,B_j)<=h on B_i implies C^u_ij<=h/m_j, since 1/max(u_x,u_y)<=1/u_y. No opposite-direction assumption needed. Integrated symmetric capacity is sufficient, and no independence of actual graph signs is assumed.

Equivalently any true cell quotient whose announced stable (clique) pairs all satisfy the relevant cold tests has feasible old rank prices a_i/(1+4delta) in that sign. These prices come from one common clipped rank prior, not independent source optimizers. The quotient need not be physically induced by this statement; for an induced quotient one must separately choose actual representatives with all signs.

## 3. Nearwhole same-sign cold partitions impossible, including arbitrarily unbalanced cells

Suppose k>=2, B_i above cover V except E with m(E)<=p^(-D-2), and every distinct pair satisfies C^u_ij<=h=p^(-10D-10) (or all C^v). Claim impossible eventually, no bound on k except the mass bound and no bound on s log p or xi log p. We prove stable case.

Let B_* largest m, m_*; the total q>=1-Delta-L m(E)=1-o(1). If m_*<=1/2, q_i<=m_i(1+ln1/m_i)<=f(1/2)<.847. Hence S=sum a_i >=(1-t)exp(eta) q f(1/2)^(t-1)>1+c for some absolute c and late parameters. Contradicts section 2.

If m_*>1/2, set b=sum_{i!=*}m_i>=p^-D, e=m(E)=o(b), B_rest their union. Use one OLD original globally matched stable packet restricted to B_*; expected retained old rank is m_* exactly, weighted inclusion m_x. For the other cells use section 1 receipts. Their sum S_rest>=(1-t)exp(eta)nu(B_rest)^t >=(1-t)(b^2/3)^t. For t<.1 late and 0<b<=1/2, ratio (1-t)3^-t b^(2t-1)>=1.4 eventually (uniform in b). Therefore m_*+S_rest >=1+.3 b late. Choose a subset of other cells stopping at first excess 1+.25 b when combined with m_*; total <=2+.25b. Cross debit for chosen nonmain cells <=delta S_rest^2/2 as above. For main vs i, inclusion of main x is m_x/u_x and other inclusion a_i nu_y/(q_i u_y); deleting cheaper endpoint gives <= a_i L h m_* m_i/q_i <=3 a_i L h p^D, in either orientation, no need to normalize main packet. All errors are O(delta)=o(b). Surviving stable union expected rank >1, contradiction. If main alone almost whole but one remaining qualifying cell, same proof works. Clique version uses the original matched clique law.

Thus a true nearwhole partition with at least two polynomial-width cells must have some pair with non-negligible symmetric native interaction in the selected conflict sign. This extends R103's two-opposite-phase payment to arbitrary many same-sign cut phases with only one-way or averaged symmetric cuts. It does NOT assert every arbitrary pinned cell has such a return, and does NOT imply mixed clique gluing. A partition not nearwhole or a directed cut only to an exterior that changes with history is insufficient.

## Audit and next gap

R104 independent audit already passed the R103 auxiliary rank-cover derivation and the AP transfer (including ancient bins) and Dot3 R245 four-word panels. Section 1 clips the auxiliary measure, not original prices, and section 2 pays actual endpoint deletion with min price, not a product of marginal feasibility claims. Section 3 compares one actual union of packets using the same original stable budget. Independent audit of these new sections requested.

First missing step: turn the simultaneous dark/root-cold history failure into a nearwhole partition or fractional family satisfying these actual native cuts, OR derive an original-price contradiction for its noncold residual. The former opposite-visible A/B phases alone do not account for root-cold/both-dark mass. No general cyclic closure or general EH proof.
