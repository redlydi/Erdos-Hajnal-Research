# R53 — A true overlapping-prior packet atlas, with one physical assignment

**PROVEN.** Extends beyond a binary partition tree or merely overlapping-barycenter sum of existing R54 comparisons. One shared actual packet feasibility construction pays a specified weighted set of **inter-tag physical conflicts**, including genuine overlapping supports, without summing a repeated entropy bit. This is a covering-atlas criterion; arbitrary failing prescribed X,Y need not provide such coverage.

## 1. Weighted real inter-tag repair invoice

Take finite actual priors σ_i on real supports T_i⊂V, mixture weights λ_i>0 sum1, q_z=Σλ_iσ_i(z). May overlap arbitrarily, not assumed disjoint. Let actual tag posterior a_i(z)=λ_iσ_i(z)/q_z (zero when absent). Fix one required physical sign e and feasible original consumed price w. Local feasible consumed-sign optimum p_i on true support T_i, signed local old gain G_i=Φ_e(σ_i)−Eσ_i log w. Choose its saturated true e-free packet law, inclusion σ_i(z)/p_i(z).

Define a finite tagged cover invoice M_λ(w): minimize over one set E of tagged actual label incidences (i,z) the sum
    Σ_(i,z)∈E a_i(z)σ_i(z)
      + Σ_{i<j,z∈T_i,z'∈T_j,z≠z',G(z,z')=e,
            (i,z),(j,z') notin E}
        [a_i(z)σ_i(z) a_j(z')σ_j(z') / max(w_z,w_z')].
No diagonal conflict, no invented adjacency. This is a multi-bank deletion/true-edge bill (finite minimization); not asserted to be a bipartite maxflow for many tags. It is ≤sum of actual pairwise unit-native mincut values (with tagged endpoint copies and original unaries; weights a_i≤1, mark union of all their unary marks). More precisely can use pairwise subnormalized priors a_i σ_i to reduce cost. No pair count in definition of M. It may of course be large.

**Theorem 53.A.** For any D≥1,
    Σ_i λ_i G_i ≥ I(i;Z)− 1/(e_math D)−log(1+D² M_λ(w)),       (53.A)
where I uses the genuine joint λ_iσ_i, not an invented independent tag.

Proof: draw one actual local saturated packet independently per tag. Independently of packets, assign EACH actual physical z to exactly ONE tag with posterior probabilities a_i(z), independently across distinct labels. Keep only labels assigned to their packet's tag and clip additional inclusion by min(1,D p_i(z)/w_z). The resulting packets are true homogeneous and LITERALLY disjoint despite original supports overlapping. Expected weighted incidence of z in packet i ≤D a_i(z)σ_i(z), inclusion ≤D a_iσ_i/w. Expected old income
    W_i=Σ_z σ_i(z) a_i(z) min(w_z/p_i(z),D)
        ≥ exp[−G_i+Eσ_i log a_i−1/(e_math D)].
Indeed Eσ_i(w/p_i)≤1 by true old price feasibility tested against its actual saturated packet; Jensen on log and E log_+(w/(D p_i))≤1/(eD), adding actual log a_i. For different tags and DIFFERENT actual labels, packet draws and assignments independent, so expected cost of cheaper endpoint of every actual intertag e-conflict ≤D² a_iσ_i a_jσ_j/max w. Delete marked tagged label incidences from ONE actual selected union, then cheaper endpoint of every remaining true conflict. Expected lost weight≤D² M_λ(w); actual surviving set homogeneous old weight≤1. Hence Σ W_i ≤1+D² M. Weighted log-sum:
    Σ_i λ_i log(W_i/λ_i)≤log Σ W_i.
But Eσ_i log a_i = log λ_i + D_KL(σ_i||q), so Σ λ_i G_i≥Σ λ_i D(σ_i||q)−the stated error. All real labels paid once in union; tag-specific cover cost counts actual conflict constraints, possibly upper bounding a deletion more than once but never undercharging. No independence inferred about original source history.

If all pair tests superpoly cold with polynomial number of tags, M superpoly small. More generally use measured weighted invoice irrespective number of tags. If M≤1 optimize D=M^{-1/3}, error ≤(1+1/e_math) M^{1/3}; at M=0 take D→∞. For a finite atlas of actual q-optimal trials one can replace old baseline by w'=(1−δ) a_q+δ w (old feasible restricted), w'≥δ old, so M(w')≤M(old)/δ. Then from (53.A)
    C_e(λ):=I(i;Z)+Φ_e(q)−Σλ_i Φ_e(σ_i)
       ≤−log(1−δ)+1/(e_math D)+log(1+D² M_λ(old)/δ).
This is an actual relative bound for overlapping named priors; no bank union normalization or representative radius. With δ=M^{1/4}, D=M^{-1/4}, error O(M^{1/4}) for small M. All actual prices feasible and output tariffs remain old. Pairwise coldness for overlapping priors does NOT imply a common law by itself; this proof uses real conflict repair with the joint tagged bill, not pairwise marginals.

## 2. Original full-owner entropy obstruction and fractional scopes

Suppose mixture q=μ EXACTLY (verified actual barycenter), and σ_i=μ_{T_i} for actual proper supports; overlapping T_i allowed. Original stationarity + proper comparison for local consumed and opposite price trials implies
    G_i+G_i^{opp}≤s D(σ_i||μ)+ξ[log(p y_i)+1−E_{σ_i}R]−η.
Here log(p y_i)≤log(1/μ(T_i))=D(σ_i||μ) by genuine original row and atom bound. Average R cancels (q=μ), other gains ≥0, so Σλ G_i ≤t I(i;Z)−η. Combined with (53.A):
    (1−t) I(i;Z)+η ≤1/(eD)+log(1+D² M_λ(w)).
Hence every actual conditional fractional atlas with global coverage and tag information I≥inverse polynomial must have polynomial weighted intertag repair invoice. Even overlapping, non-tree scopes; entropy paid ONCE through true tag posterior. For arbitrary priors with q≠μ keep D(q||μ), original average R, and actual log y_i terms, no artificial cancellation. This strengthens the mechanism beyond applying R54 separately to overlapping histories; still not a unit flow on a predetermined pair if M includes conflicts on many other tag pairs.

Warning: if a single cold cut X,Y is refined into arbitrarily many tags of two role colors, this does not force M small for within-color conflicts. One cannot charge H(tag) from just X–Y coldness; those other physical conflicts are exactly the missing bill. In particular including broad exterior labels as a third role adds their real arcs, not free conditioning. A method to produce a sufficiently covering family of actual cold tests from the single originally pinned obstruction remains OPEN.
