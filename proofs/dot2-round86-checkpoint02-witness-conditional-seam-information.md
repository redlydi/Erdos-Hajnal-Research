# R86 CP02 — actual witness-conditional seam information, no absolute width tax

PROVEN splitter lane + root checked. Strengthens CP01 in a different regime using a SINGLE actual old compatible witness, not a local reoptimizer. Original R35 stable (mirror clique) price w=u, original R23 entropy dual. Dot1 R100 CP05 exact conditional witness menu, CP06 averaged actual defects; latest synced 80cd4d61ecb40c8e4dd6db25ad63f81ff2b70694. No assumption of narrow cell mass.

Let (J,X,H) be any actual joint law: J a literal stable set with old weight w(J)∈[1−ε,1], 0≤ε<1; X|J is EXACTLY w_x/w(J) for x∈J. Marginal b=P_X arbitrary (in full saturated Nash law ε=0, b=m). For each actual history h split the physical support of X|H=h into two disjoint literal role banks (possibly overlapping other histories' banks), R=f_h(X) deterministic, θ_h=P(R=0|H=h). Write E_h for the actual red native area at its two conditional priors as CP01; take E=0 and zero loss for unsplit h. Let L_h=−log(1−γ_h)−log(1−δ_h)+E_h/[γ_h²γ0_hδ_h(1−γ0_h)] as CP01.

**Theorem.** Under this single true witness coupling,
```
I(R;J|H) ≤ I(X;H|J) + E_H L_H − log(1−ε).
```
Mirror uses actual clique packet, old v, required blue. For m and original saturated J, ε=0; for H sampled before J and X subsequently sampled by exactly w/w(J) on J (so X ⟂ H | J), first term vanishes. The bound is thus independent of any tiny old source mass. It is an upper bound on the information role assignment reveals about the actual old packet, not automatically a lower bound.

Proof. Write D_w(b) for min negative log compatible feasible weight at b. Entropy dual D_w(b)=H(b)+max E_b log P(x∈S) over actual compatible witnesses. For actual conditioning T=(H,R), r_t(x)=Pr(J∋x|T=t) is an actual witness inclusion; support of J|X=x,T=t lies inside event J∋x. Log-sum gives KL(P_{J|x,t}||P_{J|t})≥−log r_t(x). Hence E[log r_t(X)|T=t]≥−I(X;J|T=t), so D_w(b_t)≥H(X|J,T=t). Thus Σ_t q_t D_w(b_t)≥H(X|J,T). Old feasible w and actual weighted draw imply D_w(b)≤−E_b log w=H(X|J)−E log w(J)≤H(X|J)−log(1−ε). Therefore
 D_w(b)−Σ_t q_t D_w(b_t)≤I(X;T|J)−log(1−ε).
On each history the real local packet CP15 auxiliary-floor construction works at b_h without old width normalization: D_w(b_h)≥h(θ_h)+Σ_r P(r|h)D_w(b_hr)−L_h. Concavity of minimum negative log feasible price implies D_w(b)≥E D_w(b_H). Combining gives H(R|H)≤I(X;H,R|J)+E L_H−log(1−ε). As R=f_H(X), expand I(X;H,R|J)=I(X;H|J)+H(R|H,J). Subtract to obtain theorem.

For near-saturated true reservoir J' from Dot1 R100, if H precedes weighted draw X then low native area enforces small conditional KL between packet role-mass proportions P(R|J',H) and mean proportions P(R|H). If measured I(R;J|H)−I(X;H|J)>c>0, choose constant γ,δ small with −log(1−γ)−log(1−δ)≤c/4 and −log(1−ε)≤c/4; average E_H E_H(native)≥c γ²γ0δ(1−γ0)/2. No factor 1/m(W_h) and no t log 1/w. In more than two disjoint role banks, all pairwise cold red seams can be cleaned at same c after one common floor; add pair conflict areas and use H(R|H), same proof.

Critical limit: a preexisting pinned donor law is not generally the exact old weighted X|J law; replacing its root with a different old packet vertex could change required signs. Also missing single-lap cycle does not yet imply high conditional role information in a true reservoir. Need a rank certificate that forces that measured information, not merely that the role labels differ. This complements CP01 rather than assuming high entropy for arbitrary narrow history. Next use actual periodic or phase structure to force dispersion of ranks on old true witnesses.
