# Round 25 — amortized local rank descent excludes a new hard-parameter window

PARTIAL, general EH OPEN. Main new general-target theorem: on the same entropy-prime normalized hypothetical counterexample, for a target-dependent constant c_H>0 one necessarily has
\[
  \boxed{s\log p\ \ge\ c_H\log(1/s)}
\]
for all sufficiently late owners (or equivalently every subsequence with s log p=o(log(1/s)) is impossible). This is an actual contradiction for arbitrary fixed H in that window, not a proof all counterexamples lie in it. The descent is entirely on original physical labels with fixed original μ,u,v, not a new local entropy owner. Developed by fresh worker and root, with independently audited local cost structure.

## 1. Inputs

Use entropy-prime normalized owner of round23: P(T)=α_u(T)ω_v(T), P(G)=1, θ=ξ=ζ/q=t−s, λ=s/θ→0, p=1/y→∞. For every actual nonempty T,
\[
P(T)\ge e^{-\theta}p^{-\theta}\mu(T)^s,\qquad
y_T\ge e^{-1}y\mu(T)^\lambda,
\quad\mu_{\max}\le p^{-(1-o(1))/s}.
\]
The sharp full form has max(μ(T),y)^θ; the weaker form above is enough. By finite Davis chain at a fixed stabilized age horizon, fix a present type J_+ with no actual negative relaxed lift in the sparse positive orientation, and a present type J_- with no analogous lift in the opposite orientation. Equivalently take a fixed large enough horizon and choose unliftable present type separately for each oriented graph and complement. The index types are fixed, including all their finite pivot histories; no growing Davis power.

**Exact product input and re-entry audit.** The finite-history same-owner product proof in [round13 exact products](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1d26fe734a0d2c92d560827e1199de0be1b82e47/notes/dot2-exact-same-owner-and-marked-crowns.md), §1, uses bounded actual history types, literal absent extensions in fixed stabilized age, and uniform occurrence counts in actual scopes. It works for ANY fixed present initial type (mark all main pairs; auxiliary pivot uses H−v, which has fixed relative omission exponent). For weighted entropy owner replace counting measure by true conditional μ-product measure. On actual U mass w, Q=p w^{−λ}, IID sample size m=Q^K for fixed K, the maximum-degree replay before cutoff w/m² gives rank ≤Q^{1+o(1)}, collisions ≤m² μmax/w. Thus for eligible U each fixed present history type T occurs with conditional ordered copy mass ≥Q^{-D_T}. Freeze actual auxiliaries by averaging; disjointify main projection roles by random finite coloring of real labels (distinct actual tuple labels; retained mass at least a constant of its value); every possible transversal of the projected sets has the required bits, because a wrong pair would instantiate the literally absent stopped move with those same physical auxiliaries. Thus any fixed present J has actual exact Cartesian role banks of mass ≥w Q^{-D}, fixed D, provided the indicated replay collision cutoff holds. This is not a transversal embedding from uncolored occurrence counts alone: the finite-history pivot and absent moves are essential. In the range used below Q≤p^3 and w≥p^{-O(1/λ)}, so μmax/w≤p^{-(1-O(θ)-o(1))/s}, hence collision bound and all finite recurrences uniform. No requirement of whole-host ordinary rank or positive cardinal scale.

Use qualitative weighted Rödl on ANY actual T: for fixed small η>0 there is true U⊂T, μ(U)≥c μ(T) for c=c(H,η)>0, such that in some sign its true maximum open degree within U ≤η μ(U). See round23 entropy-prime note §2.2: independent-clone blowup avoiding fixed prime supergraph, fractional restricted stock of fixed mass, independent selection of each real label with fractional inclusion ratio, concentrate total mass and discard negligible high-degree mass. Since μmax/μ(T)=p^-ω in the range here, this round-to-actual-stock step and fixed constants are valid. Local sign may vary. We do NOT transplant local optimizer, degree or weights.

## 2. A local rank normalization paid by one nonnegative global potential

Set
\[
E(B)=\log P(B)+\theta+\theta\log p-s\log\mu(B)\ge0,
\quad E(G)=\theta(1+\log p).
\]
From current true B choose nonempty actual T⊂B minimizing P(T)/μ(T)^{2s}, finite minimum exists with positive weights. Then
\[
 E(T)\le E(B)-s\log(\mu(B)/\mu(T)).
\tag{9}
\]
And for every nonempty W⊂T,
\[
 P(W)/P(T)\ge(\mu(W)/\mu(T))^{2s}.
\]
Each of the TWO separately normalized ranks also has this inheritance because the other rank cannot increase on restriction. This is an exact LOCAL property of a selected actual T and original u,v; no assertion that local normalized μ or ranks optimize old Ψ.

Let U be actual local Rödl stock of T with μ(U)≥c μ(T), true maximum open degree ≤η μ(U) in chosen sign. Fix unliftable index J of that sign, order f, and choose exact Cartesian banks B_i in U as §1. After increasing fixed D, trim actual bank masses to [w Q^{-D},2w Q^{-D}], possible due atom cap; Q=pw^{-λ}, w=μ(U). All bank-to-bank signs remain exact, disjoint. Choose one actual default z_i in each bank. Let D_0 be U minus all banks and closed neighborhoods of all defaults in CURRENT chosen sign. If η<1/(10 f), then μ(D_0)≥μ(U)/2≥(c/2) μ(T); we explicitly deleted entire banks to make sources disjoint, and the total bank masses o(w). Defaults have actual opposite sign to all donors in D_0.

If a donor x∈D_0 sees at least one label b_i in each bank in chosen sign, then z_i z_j=z_i b_j=J_ij for i≠j by exact cross signs, apex sees b_i, misses z_i, all labels actual distinct. b-b and own b-z bits free. This is a genuine forbidden relaxed lift. Therefore for EVERY x∈D_0 some B_i has no neighbor x in chosen sign. Partition D_0 into real missed-bank classes W_i. Take α_σ to mean stable rank in chosen sign and original corresponding weight (u or v). If ALL a_i=α_σ(B_i)/α_σ(T)≥C s, then true stable addition on disjoint actual W_i,B_i yields α_σ(W_i)/α_σ(T)≤1−C s; local inheritance gives
\[
 \mu(W_i)/\mu(T)\le (1-C s)^{1/(2s)}\le e^{-C/2}.
\]
For fixed C large enough that f e^{-C/2}<c/2 contradiction. Thus one actual deficient B_next=B_i satisfies α_σ(B_next)≤Cs α_σ(T); opposite rank monotone, so P(B_next)≤Cs P(T). All estimates in original weights.

Let L=log(1/s) and b_U=log_p(1/w). The role deficiency therefore yields
\[
 E(B_{\rm next})\le E(T)-L+\log C+s\log(1/c)+sD(1+\lambda b_U)\log p.     \tag{10}
\]
This is a LOGARITHMIC rank drop L per step rather than the older constant template rank gain.

## 3. Complete amortization and constants

Suppose s log p≤c_* L with c_* fixed sufficiently small depending on D,c,C (e.g. c_*<1/(100(1+D))). Work inductively maintaining λ b_U≤3. Then role step (10) reduces E by at least L/2 for all sufficiently late owners, because log C fixed, s log(1/c)=o(1), and [sD(1+λ b_U)logp]≤4D c_* L. Every re-minimization (9) is nonincreasing too.

Consequently #role steps before contradiction ≤2E(G)/L+1≤O(θ log p/L)+1. Total log-mass loss from ALL re-minimizations before any step is at most E(G)/s by telescoping (9), since E≥0 and role steps decrease E. Crucially this is ONE total budget, not repeated at each depth. In b=log_p(1/μ) units it costs ≤θ(1+o(1))/s=(1+o(1))/λ. Every Rödl step costs log(1/c)/log p, and every exact role extraction costs ≤ D(1+λ b_U)+O(1/log p)≤4D+o(1). Thus additional total λ b over all role steps before contradiction is bounded by
\[
 (4D+o(1))\lambda(2\theta(1+\log p)/L+1)
 \le (8D+o(1))s\log p/L+o(1)
 \le 8D c_*+o(1).
\]
Including possible current step/rounding still <1/2 for chosen c_*. Starting b=0 this validates λ b_U<3 throughout (first violation impossible by the same budget). All actual re-minimum T and U satisfy sb=θ λ b=O(θ)=o(1). Thus μ(T)≥p^{-O(1/λ)}, exponentially above μmax on this scale; Q≤p^4, atom-cap weighted replay/mass rounding uniformly valid. No circular use of role extraction after atoms become too large.

Every iteration strictly decreases E by ≥L/2 except the already-paid nonnegative re-minimization loss, so after floor(2E(G)/L)+1 legitimate steps E<0, impossible. This proves asserted parameter exclusion. No new fixed age, no growing history, and no changing optimizer during descent.

## 4. Why the remaining range is actual

For arbitrary hard owner, s log p may exceed any fixed multiple of log(1/s). Then in (10) the cost sD log p can exceed gain log(1/s). The current proof cannot claim E decreases. More precisely original stronger restriction gives E(B)≥−θ log y_B + (logΨ)/q, so effective local logarithmic inverse degree may be bounded by E(B)/θ. A version of the recurrence replaces global log p at a local step by O(E(B)/θ+1) plus relative re-entry. This accelerates descent after E/θ falls below c log(1/s)/s, but cannot by itself get the initial E(G)/θ≈log p below that threshold. Need a stronger rank drop than Cs or a near-free-width exact role extraction in the remaining hard window. Neither follows from higher-order trace abundance or rank cut expansion alone.

This is a substantial new exclusion in the arbitrary-H normalized proof: previous fixed product rank tree used constant gain and only forced s log p≥constant; now s log p must be at least order log(1/s). It is NOT a complete proof of EH, because no theorem yet forces the optimizer's parameters into the excluded window.
