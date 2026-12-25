# R85 CP13 — collective heterogeneous credit barrier

Status: theorem in the original R35 LOG model; not cyclic closure. Extends CP12 (ab76055ee58a54771cb4e451149f62f43e559465). Counter lane derivation, root algebra audit.

Let m be the old probability law, π the old normalized incidence law, t=s+ξ and η>0 the original score, with P=log p. Write B(ρ)=−sH(ρ)−Eρ log(uv); original proper-support comparison gives B(ρ)≥0 for feasible old prices on actual supports. Use CP12's soft tags a_i≤m, Σ_i a_i≤m, q_i=a_i(V), and certified debts D_i≥0. Write P(W)=Σ_i D_i a_i(W), R=Σ_i q_i D_i. The exact removal debit is C_ex(V\W)=−t m(W)log m(W)+ξ(m(W)−π(W)). For any disjoint physical stocks W_j, put W=⋃W_j, w=m(W)>0 and w_j=m(W_j); omit zero masses. Let J denote the actual stock index, and I the randomized source tag (including residual tag 0 with debt 0), under m conditioned on W.

**Theorem.** Assume whenever a_i(W)≥ε q_i, the actual conditional tag law ρ_i=a_i|W/a_i(W) satisfies D_i≤B(ρ_i). Then
```
Σ_j [P(W_j)−C_ex(V\W_j)]
 ≤ ε R + w[s I(X;I|W)−η−ξ log(1/(pw))−t H(J|W)]
 = ε R + s Σ_j w_j I(X;I|J=j,W)
   −s w H(J|I,W)−ηw−ξ Σ_j w_j log(1/(p w_j)).
```
There is no loss proportional to the number of stocks. The hypotheses are actual old-price certificates on the union-conditioned tag laws, not local reoptimizations.

Proof. Test each tag for viability on the union once. Bad tags contribute at most εR; each good tag contributes a_i(W)D_i≤a_i(W)B(ρ_i). The residual contribution is nonnegative by the old rank comparison. CP12's exact entropy chain and Euler identity then give P(W)−C_ex(V\W)≤εR+w[s I(X;I|W)−η−ξ log(1/(pw))]. Disjointness gives exact additivity of P and π, while −Σ_j w_j log w_j=−w log w+w H(J|W). Subtract the extra t w H(J|W). Because J is a deterministic function of X, I(X;I|W)=I(J;I|W)+Σ_j(w_j/w)I(X;I|J=j,W), and I(J;I|W)=H(J|W)−H(J|I,W). Finally Σ_j w_j log(1/(p w_j))=w log(1/(pw))+w H(J|W). Substitution proves the second expression.

In particular, if there are at most k nonresidual tags, each w_j≤p^−C with C>1 and s log(k+1)≤ξ(C−1)log p, the entire collective excess is at most εR−η w. This remains true for arbitrarily many disjoint narrow receiving cells. Taking k≤p^A, the inequality holds for large p if (s/ξ)A<C−1 with a strict margin (or use the exact log(k+1) inequality).

Audit and limitation: this is an obstruction to paying cold deep cells merely by aggregating heterogeneous source debts; it is not a graph obstruction to EH. It neither manufactures a literal desired edge nor proves the tag certificates for arbitrary histories. It is essential not to replace B(ρ_i) by an unrelated reoptimized rank on another support. Positive receiver credit still needs an additional physical placement argument. Next step: obtain the physical common reference from true old-price packet income, or use a genuinely nonlocal alternative to credit.
