# R310e — many narrow ordinary banks cannot all be cold in one fixed sign

**PROVEN.** A many-bank simultaneous original-rank inequality amplifies the R310b entropy test beyond individually broad banks. Even if every individual bank is much too narrow for R310c's two-bank test, a polynomial family of comparable ordinary banks must have polynomially paid interfaces in any ONE specified sign. The result gives many such interfaces and fixed-size cliques in the graph of paid bank-pairs, not an actual joint signed placement.

Use the actual original R35 hypotheses and chosen-rank convention of R310b. Let A_i, 1<=i<=k, k>=2, be pairwise disjoint nonempty actual fixed banks, a_i=m(A_i), w=sum_i a_i<=1, alpha_i=a_i/w, with actual exterior Z. The requested sign is the SAME fixed actual sign e on every pair. Let
    Q_ij=sum_{x in A_i,y in A_j, literal e(x,y)} (m_x m_y)^(1-s).
All legal pairs are included; not an arbitrary mask. For 0<zeta<=1/e_math set
    E0=sum_{i<j} Q_ij/(a_i a_j zeta^2 K^2).
Use H(alpha) the natural entropy of the k bank masses, h the binary entropy, t=s+xi.

## 1. One simultaneous original-rank invoice for all physical interfaces

On each A_i optimize the selected rank prices at its original conditional mass, draw its real saturated homogeneous packet, and omit only labels with ratio of old to local price r_i>1/zeta. As in R310b their conditional bad mass e_i<=zeta, good inclusions at most m_x^(1-s)/(a_i zeta K), and original expected good packet weight R_i=E_{m|A_i}[r_i 1_good]. Use independent draws across these actual disjoint banks. Delete one endpoint for each actual required-sign conflict between selected packets. The remaining set is genuinely homogeneous in the chosen rank on the original graph; actual reused deletion vertices counted once. Its expected old weight is at least sum_i R_i-E0, since the total expected actual conflict count is bounded by the displayed sum, no independence between distinct conflicts required. Thus sum_i R_i<=1+E0.

Let e=sum_i alpha_i e_i<=zeta. Jensen on the good labels (ratio r_i/alpha_i) and the original conditional bound E r_i<=1 on bad labels give weighted old-to-local chosen-log-rank difference <=
    -(1-zeta) H(alpha) + E0 + zeta(1+ln(1/zeta)).
Indeed sum_i alpha_i (1-e_i) ln alpha_i <=-(1-zeta)H(alpha), the good Jensen term <=(1-e)ln((1+E0)/(1-e))<=E0+e; bad contribution <=zeta ln(1/zeta). The other rank has nonpositive old-to-local log difference. Partition the original graph into all actual A_i and Z (omit empty Z), apply their true nonpositive proper LOGs at these original conditional priors and use y_i<=y/a_i. Entropy decomposes as h(w)+wH(alpha). Hence
    eta + (1-t-zeta) w H(alpha)
       <= t h(w) + w [ E0+zeta(1+ln(1/zeta)) ].              (310e.1)
The price charge is on one same original owner, with physical cross conflicts all paid once by the one repair. This is not a sum of independent claimed rank gains.

As in R310d one can instead add the actual original saturated packet on Z, erase its physical union of conflicts with the bank packets, and replace sum_i R_i<=1+E0 by <=w+E0+D, D the expected actual exterior shadow. This gives
    eta/w+(1-t-zeta)H(alpha)
      <= t h(w)/w+(1-e)ln((w+E0+D)/(1-e))+zeta ln(1/zeta).
The same actual exterior law construction works with multiplier (min_i a_i zeta K)^(-1). These additional shadows do not place a role into any other prespecified bank.

## 2. Simultaneous residuals for many actual cold mincuts

For each pair i<j use the literal signed network of R310c: unaries m_x/a_i, m_y/a_j, arcs (m_x m_y)^(1-s). Let F_ij be its maximum full raw AP mass. Fix delta>0. If every F_ij<=delta, for each real mincut take its unary-deleted labels in its two incident banks. For any one bank remove the UNION across all its incident mincuts. The residual A_i' has a_i'>=(1-(k-1)delta)a_i, and for every pair the REAL surviving legal arc area is <=delta. This is because the common union deletes all vertices deleted by every respective original mincut. The relative loss in bank i is at most the sum of its incident mincut unary bills, without any hidden multiplication of probabilities. In particular with (k-1)delta<=1/2, every bank survives and E0' in (310e.1) is at most
    binom(k,2) delta /[(1-(k-1)delta)^2 a_min^2 zeta^2 K^2].
All quantities remain in the original owner. The exterior for the residual test includes all actual erased labels.

## 3. Polynomial-many comparable narrow banks: dense paid-index graph, both separately chosen signs

Consider hard original sequences with p->infinity, t->0, K=e^-xi p^-xi=p^-o(1), and k>=p^c for fixed c>0. Assume each original mass a_i>=p^-C for fixed C, and the ORIGINAL masses are comparable in the loose sense max_i a_i/min_i a_i<=p^o(1) (in particular constants suffice). Necessarily k<=p^C. Fix a requested sign e and make an index graph J_e on the k actual banks, joining i,j when their exact all-legal signed flow F_ij>p^(-D), for D=4C+3.

Then
    alpha(J_e)=p^o(1),                                    (310e.2)
in the sense that for every fixed c0>0 no independent set of size >=p^c0 survives sufficiently late (depending on c0,C and sequence). To prove this, assume a subfamily of ell>=p^c0 banks is independent. Use §2 on this actual subfamily with delta=p^-D. Its residual each retains 1-o(1) of its own original mass since ell<=p^C. With fixed zeta=.01,
    E0' <= O(p^(4C-D) K^-2)=o(1).
The residual masses remain comparable within p^o(1), so its normalized entropy H(alpha')>=ln ell-o(ln p)>=(c0-o(1))ln p. Its real total mass w'>=p^-C/2, so t h(w')/w'<=t(ln(1/w')+1)=o(ln p). Divide (310e.1) by w': for late t, the left rank-entropy term is >=(.98)(c0-o(1))ln p while the right is o(ln p)+O(1). Since eta>0 this is impossible.

In particular the density of J_e is at least p^-o(1) on polynomially many banks by the elementary greedy independent-set bound alpha(J_e)>=k/(averageDegree+1), or Turan. For every fixed integer j it contains a j-clique late: the ordinary finite graph Ramsey recursion R(j,L)<=binom(j+L-2,j-1) gives a polynomial independent set in k if no clique of size j, contradicting (310e.2). This only uses a standard elementary Ramsey bound on the INDEX graph, not the EH assertion for any forbidden H. The result applies separately to either actual sign and to very narrow ordinary banks for which t ln(1/w_pair) may grow without bound.

## 4. Scope

This gives an unconditional actual two-bank existence and many pairwise paid interfaces from a rich atlas of comparable ordinary disjoint banks, even in a regime where one chosen pair cannot be forced by the entropy-broad test. It is not the fixed-prescribed-pair theorem: a specified cold pair may remain outside these paid cliques. The positive and negative paid-index graphs need not have a common paid clique, and the separately paid pairs are not a joint law on all vertices. Arbitrary historical AP marginals, extreme physical age imbalance and mixed sign profiles remain unforced. The result is a simultaneous original-rank receipt for many measured cold cuts, not an assertion that all narrow roles are universally compatible. General EH remains independently kernel-refuted.

This extension uses the exact local-packet rank inequality independently audited in R310b/c, with new simultaneous union-of-mincuts and entropy amplification checked by the coordinator. No Lean compilation claimed.
