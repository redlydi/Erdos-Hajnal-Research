# Round 24 — rank-relative coupon payment and forced thick defects

PARTIAL, general EH OPEN. This is a new payment method on the actual entropy-prime owner of round 23, without transferring rank from another prior. It is not a proof of the required cover-or-lift extraction. All graphs and packets below are actual induced carriers, and every error is a real edge/nonedge.

## 1. Hypotheses and conventions

Use the minimum-support entropy-prime violation of round 23:
\[
 \Psi(G,\mu)=\exp(r H(\mu)-q D(G,\mu))/y^\zeta>1,
\quad s=r/q,\ t=(r+\zeta)/q,\ p=1/y,\ \lambda=r/\zeta.
\]
Use the two ORIGINAL optimal weights u,v, each with global corresponding capacity at most 1; D is the sum of fixed-prior rank entropies. On each positive atom x,
\[
r\log(1/\mu_x)+q\log(u_xv_x)\ge\log\Psi+\zeta\log y-\zeta.
\]
Write K=e^{-\zeta/q}p^{-\zeta/q}; then u_x,v_x≥K μ_x^s since the other weight is ≤1. For actual T, alpha_u(T),omega_v(T)≥K μ(T)^s. Proper carriers, including any actual quotient on literal representatives with any prior, have score at most 1.

The hard asymptotic statements use s,t,λ→0, q≥1, 1/s, q, 1/ζ=p^{o(1)}, μmax≤p^{-(1-o(1))/s}. For each relevant fixed PRESENT motif F for which the relative omitted class has a fixed weighted norm exponent q_F, the round-23 minimum-support argument gives the following local omission bound, with no atom lower bound:
\[
T\text{ omits }F,\ \max_{x\in T}\mu_x\le a\quad\Rightarrow\quad
 \mu(T)\le e^{O_F(\zeta/q)}p^{O_F(\zeta/q)}a^{1-sq_F}.
\tag{1}
\]
Indeed D(G[T],μ_T)≥H(μ_T)/q_F and the weighted omission norm applied to the original normalized rank weights gives a bound on Σ_{x∈T} μ_x^{s q_F}; then compare μ_x^{1-s q_F}≤a^{1-s q_F}. Only motifs with justified relative omission theorem are used. In particular this is not the assertion that every arbitrary H-free graph has this property.

Let B_i be disjoint genuine banks of masses w_i, and J an actual representative quotient (one vertex per bank, originally chosen before trimming, not necessarily in a later witness packet). Nominal 0/1 is precisely J_ij. E_s consists of real edges between nominally anti-joined distinct banks, E_c real nonedges between nominally joined distinct banks. No within-bank discrepancy is used. Write W=Σ w_i, c_i=w_i/W.

## 2. A finite packet lemma, with exact weight budgets

Fix 0<ε<1/4. Let A_i be the minimum α_u(T) over T⊂B_i with μ(T)≥(1−ε)w_i, and C_i dual. Begin with every label in B_i live. At continuous time select a maximum-u stable set of live labels. Consume the actual weight u_x per time unit from label x's budget μ_x while selected, expire labels when the budget reaches zero, then choose a new maximum set. Stop on first expiration of total mass ≥εw_i. This finite algorithm has positive time T_i (each transition expires at least one label). Every pre-stop packet has weight≥A_i, and exhaustion of εw_i budget costs at least εw_i time because all stable weights sum to ≤1. Sample a uniformly random time in [0,T_i). Thus
\[
u(I_i)\ge A_i,\qquad \Pr(x\in I_i)\le{\mu_x\over\epsilon w_i u_x}.
\tag{2}
\]
There is a separate clique law using v, with C_i. Choose whole packets independently across banks. No independence of labels within a packet is asserted.

For each selected E_s edge delete from the stable packets the endpoint with cheaper normalized loss c_i u_x/A_i (or c_j u_y/A_j), taking a union of deleted labels so multiple charges can only overestimate. Then all remaining stable packets are genuinely cross-anticomplete on every nominal 0 pair. Analogous clique deletion handles E_c on nominal 1 pairs; stable and clique realizations need not use the same labels (both are on the same banks and same actual quotient).

Expected total stable loss, measured by Σ_i c_i deleted_weight_i/A_i, is at most
\[
 {1\over\epsilon^2 W A_{\min}w_{\min}}
 \sum_{xy\in E_s}{\mu_x\mu_y\over\max(u_x,u_y)}.
\tag{3}
\]
For an oriented pair x∈B_i→y∈B_j with μ_x≥μ_y (break ties globally), the sharper bound obtained by charging deletion of y is μ_x μ_y/(ε² W w_i u_x A_j). Thus define
\[
 b_s(x)= {1\over w_i u_x}\sum_{j\ne i}{\mu(N^{{\rm wrong},\le\mu_x}_s(x)\cap B_j)\over A_j}.
\]
The mean normalized bill is ≤ ε^{-2}Σ_x μ_x b_s(x)/W. The same formula holds with b_c and v,C. These are exact directed, rank-relative error statistics. Small wrong edge density alone does not bound them.

If every surviving row has outgoing wrong mass (to atoms no greater than its own) ≤δ w_min u_x separately on E_s and ≤δ w_min v_x on E_c, then (3) and direction give both total expected bills≤δ/(ε² A_min) and δ/(ε² C_min). Choose a realization with sum of bills at most their sum. Discard banks with either relative loss >ℓ. Their total mass fraction≤(bill_s+bill_c)/ℓ. On surviving literal indices, (1−ℓ)A_i are feasible stable weights and (1−ℓ)C_i are feasible clique weights: lift any index stable/clique set by union of the corresponding real retained packets, then use the ORIGINAL global budget. There is no edited-graph capacity inference. Same quotient for both signs, two legitimate witnesses.

## 3. Broad unequal-bank contradiction with NO bank entropy cost

Assume the original atlas has W≥1/2, local normalized y(B_i)≤s0 for a sufficiently small fixed s0, w_min≥p^-D, proper cells, and a literal J with degree y_J≤C y/W for C fixed (or directly a bounded raw pushed-prior degree). Assume small total mass of bad rows violating the outgoing cap in §2. Remove those rows; discard banks losing >ε of their μ mass. Total mass lost≤badmass(1+1/ε). Use the surviving ACTUAL masses as the new prior. Raw quotient weighted degree cannot increase by reducing bank masses; normalization loses only a bounded factor. Local y_i increases ≤1/(1−ε). Old representatives remain literal and can stand for their trimmed banks; no assumption about their presence in the packets. Recompute capacities on these actual trimmed cells and use (3), with w_min changed only by a bounded factor. If δ=p^-γ, γ>0 fixed, the rank floors ensure A_min,C_min≥p^{-o(1)} and bad-bank loss=o(1) even with ℓ=ζ/(100q). Choose badmass≤ε/100, so final retained mass W'≥1/3 for large p. If one uses a per-destination cap δw_min u_x rather than the total cap, take δ small enough that the polynomial bank count factor still gives p^-γ.

To prove score gain, intersect minimizers for A_i and C_i; actual intersection U_i has mass≥(1−2ε)w_i and local normalized y(U_i)≤y_i/(1−2ε). Proper score of G[U_i] at its actual conditional prior is ≤1. Original u/A_i and v/C_i feasible there, so KKT lower bound and score give
\[
 q\log(A_iC_i)\ge
 \log\Psi+\zeta\log y-\zeta+r\log w_i+
 (r+\zeta)\log(1-2\epsilon)-\zeta\log y_i.
\tag{4}
\]
Details: D_U≤−E_U log(u_xv_x)+log(A_iC_i), while q D_U≥r H(μ_U)−ζ log y(U_i); combine to cancel H(μ_U) with r E_U log(1/μ_x). This uses the pointwise lower bound, so no assertion that a local optimizer equals the old one.

On actual surviving quotient J', prior c_i=w_i/W', the capacities in §2 and (4) yield
\[
\log(\Psi(J',c)/\Psi(G,\mu))\ge
 r\log W'+\zeta\left[\log(y/y_{J'})-\sum c_i\log y_i\right]
 -\zeta+(r+\zeta)\log(1-2\epsilon)+2q\log(1-\ell).
\tag{5}
\]
Here r H(c)+rΣ c_i log w_i=r log W' exactly. In particular there is NO residual internal entropy term, even if an individual cell has extremely diffuse atoms. Fix ε=1/16, W'≥1/3, y_{J'}≤C' y, λ≤1, ℓ=ζ/(100q). Taking e.g. s0<e^{-10}/max(1,C') (and smaller by fixed trim factors) makes RHS strictly positive by the displayed constants. Proper actual J' contradicts minimum support. This proves an unconditional **conditional-on-actual-atlas** payment theorem.

A broad atlas with local small y_i and polynomial widths itself is available at any fixed local Rödl threshold: partition original mass into p^{-A} comparable parents, A>1; greedily pack genuine weighted Rödl cells from each remaining half-parent (weighted version via clone/prime argument of round 23) until ≥half of its mass covered. Width ≥ρ p^{-A}/O(1) for fixed ρ depending on H,s0; no exponentially small dependence on p. Choose independent actual stratified reps; round-23 degree restoration with w_max≤O(p^{-A}) yields y_J≤O(y/W) after o(1) actual mass discard (integrated Bernstein, not n-union bound). This atlas has no cross-purity assertion. If the owner exists, the theorem therefore forces positive constant actual mass of labels whose oriented wrong degree fails the cap. This replaces the earlier merely high entropy of discrepancy with thick, atom-relative real errors.

In particular, for any fixed present F with (1), a bad row after pigeonholing polynomially many target banks/signs has a genuine wrong fiber S among lighter atoms, of mass≥p^{-O(1)}μ_x^s, all atoms≤μ_x. It contains F: (1) would give at most p^{O(t)}μ_x^{1-sq_F}, negligible uniformly for μ_x≤μmax. Both signs are accounted for. This is a local typed resource, not yet a full lift.

## 4. Thin lifted atlas: bank activation forces MANY thick destinations on ONE real donor

This is a distinct interface in which the literal *given* quotient J already belongs to the relative lift omission class, e.g. it has the genuine relaxed lift of round 23. Let k=p^{d+o(1)}, d>0 fixed, comparably weighted genuine banks with individual μ≥p^-D. Restriction of J has the same weighted norm exponent q0, so its fixed-prior D≥H/q0. No broad coverage is required. Fix 0<γ<d and L=floor(k p^{-γ}). For each real x orient errors toward lighter/equal atoms. Call an outgoing target bank heavy for x if in that bank either sign's outgoing bad μ mass exceeds δw_min u_x or δw_min v_x respectively. Choose δ=p^{-K0} with fixed K0 sufficiently large, e.g. K0>10(D+d+1). All thresholds are in original actual measure. Claim: a positive fraction of atlas conditional mass consists of rows having >L distinct heavy target banks.

Otherwise remove those exceptional rows of sufficiently small conditional mass, discard banks losing >1/8 mass, and retain ≥0.9k banks (comparability constants determine sufficient small exception). Widths remain p-wide and comparable. Use the coupon laws (2) on these banks and independent bank activations of probability a=1/(100 max(L,1)). For each actual selected label x delete it if ANY of its heavy target banks is active. Conditional on own bank active and its packet fixed, expected fraction of that packet's weight lost is ≤aL≤1/100. This uses independence only BETWEEN bank activations, not labels. Wrong heavy pairs cannot survive in both active packets: the heavier-atom endpoint was deleted. Light pairs have total outgoing mass ≤kδw_min times rank weight and are paid by (3), using all packets sampled before activation; normalized expected light bill ≤p^{-K0+d+o(1)}. For each sign, a bank with heavy loss >1/4 of its actual sampled weight is bad with conditional probability≤4/100. A bank with light loss >A_i/4 (or C_i/4) is bad; expected number of these ≤O(k) times bill because prior bank masses comparable. This is o(ka), since a≥p^{-d+o(1)}. Expected number of active banks good for both signs is thus ≥(1−8/100−o(1))a times remaining bank count. Some realization retains Ω(ka)=p^{γ+o(1)} genuine indices and witnesses of both capacities ≥A_i/2,C_i/2. Every surviving nominal sign is obeyed by appropriate packet unions.

Use uniform prior on these indices. Their fixed-prior D_J≤log 4−log A_min−log C_min=o(log p) by feasible good packets and p-wide lower floors. But their literal induced J belongs to the omission class, so D_J≥(γ/q0+o(1))log p, contradiction. Thus for every fixed γ∈(0,d), the claimed exception mass has a positive lower bound (depending on comparability and γ, not p). Each such ONE genuine row has at least L heavy physical destinations; every such actual lighter-atom wrong fiber contains ANY fixed motif with (1). At least half the destinations can be chosen the same wrong sign. If maximum nominal positive degree Δ(J)=o(L), most destinations are positive errors on nominal 0 pairs. If all rows had been trimmed to have ≤δ' actual discrepancy fraction in each target bank, its other, nominally correct stock has ≥(1−δ') of that bank and also contains the motifs. No independent flows have been combined: the common center is one actual label.

This strictly strengthens a bank-distinct matching or a high unweighted wrong-incidence count. It does NOT prove all cross-bits among the extremely thin wrong fibers, nor prove that an arbitrary atlas has J in the lift omission class. Using latter without a genuine lift is circular. In broad §3 the logarithmic rank cost of bank activation could exceed available local score gain. That is the remaining normalization-to-lift gap.
