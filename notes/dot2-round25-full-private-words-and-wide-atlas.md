# Round 25 — full private-word theorem and universal p-wide atlas

PARTIAL, general EH OPEN. These are simultaneous TRUE higher-order results, not inference from pair projections. Original fixed-prior entropy owner, original sparse sign, exact stable/clique weights u,v, measure μ and atom cap, as in rounds 23–24. Put p=1/y, s=r/q, ξ=ζ/q→0, K=e^-ξ p^-ξ. Use:
- exact matched law α_u(T),ω_v(T)≥μ(T) on actual T;
- sharp floor α_u(T),ω_v(T)≥K μ(T)^s;
- true two-sign degree floor y_T≥e^-1 y μ(T)^λ;
- μmax≤p^{-(1-o(1))/s}, 1/s=p^{o(1)};
- fixed present-type omission property: on actual U with atoms≤a, if U omits present type J with established relative EH norm q_J then μ(U)≤p^{O(ξ)}a^{1-sq_J}. Fixed horizon/type precedes the sequence.
All comparisons use same weights, not a renormalized owner. Exact rank coupon lemma of round24 uses stable packet weight ≥K(μ(T)/2)^s and inclusion probability ≤2 μ_x/(μ(T)u_x).

## 1. Uniform private-neighborhood exclusion, even with arbitrary frozen guards

Fix constants 0<ε<1, 0<β<ε, D0>β+1. Sort actual labels by atom size (fixed tie-break) and take a top quantile X of mass p^-ε+O(μmax); make an actual, disjoint split X,L with source atoms≥τ, light atoms≤τ. The boundary tie can be split by labels (not atoms). Thus μ(L)≥1−p^-ε−o(p^-ε). Let Q be ANY actual guard set, of size p^{o(1)}, and
\[
D=L\setminus\bigcup_{z\in Q}N[z].
\]
The complement mass is p^-ε+O(|Q|/p). For this SAME D define cold source labels
\[
C_Q=\{x\in X:\ \mu(N(x)\cap D)\le p^{-D_0}u_x\}.
\]
Claim μ(C_Q)<p^{-β/s}, *uniformly in all actual Q*, not merely for average guards.

If false take a literal subset C' of C_Q with mass in [p^-β/s,2p^-β/s], possible since μmax≪p^-β/s. Coupon sample one actual stable packet I⊂C'. Every packet has original weight ≥K(μ(C')/2)^s=p^{-β-o(1)} and
\[
 {\bf E}\,\mu(N(I)\cap D)
 \le\sum_{x\in C'}\Pr(x\in I)\mu(N(x)\cap D)
 \le2p^{-D_0}.
\]
Choose a realization with union mass ≤2p^-D0. Actual S=D\N(I) is disjoint from I (X and L disjoint) and anticomplete to it. Exact matched-law gives α_u(S)≥μ(S)≥1−p^-ε−O(|Q|/p)−2p^-D0−o(p^-ε). Adding stable sets contradicts global α_u(G)=1 since β<ε,1. No bound on packet cardinality, no lower atom bound on whole owner. This proves claim. All source rows outside cold have **actual light private positive stock** against every guard in Q:
\[
 \mu(N(x)\cap D)>p^{-D_0}u_x\ge p^{-D_0}K\mu_x^s.       \tag{1}
\]
Every such stock contains ANY fixed justified present motif: atoms≤τ≤μ_x, and omission bound p^{O(ξ)}τ^{1-sq_J} is uniformly negligible relative to p^-D0 K τ^s. This is thick at the source atom scale, not necessarily p-wide.

## 2. Simultaneous all f full singleton words on ONE prescribed induced F

Let F be any fixed present type with the required relative age exponent. Its augmentation by a universally adjacent label and then an isolate is a present type if the usual finite-age substitution closure is fixed for this bounded horizon (in minimum-order failure F=H−v has EH, so these two joins/unions have EH outright). Weighted replay in actual X gives conditional probability ≥p^-C (C fixed) of an ordered actual F-copy eligible in the sense that it has p-wide common all-positive and all-negative cells in X. This is the identical uniform counting argument from Dot3 7d4e79b; no new pair-projection inference.

Draw an independent f-tuple from μ|X. For each role i condition on the other actual labels, use Q consisting of those other roots in §1. The conditional probability that x_i is cold is ≤p^{-β/s}/μ(X) = p^{-β/s+ε+o(1)}. A union bound over f is negligible versus p^-C. Repeated-label probability is p^-ω. Thus choose one literal eligible F-core (x_1,...,x_f) such that **every** full word with precisely one positive bit, at role i, has actual light stock of width ≥p^-D0 u_{x_i} and contains every fixed justified present motif. This is on same core, not separate F-copies; cells satisfy all other f−1 required nonedges *literally*. The allzero word over the full original graph has ≥1−O(f/p) mass; allpositive word of this core is p-wide (need not be light). For f=3 this gives every positive singleton with both extremes, still not necessarily the three double-positive words.

For H minimal-order forbidden in WORKING sparse orientation, if a vertex v has one neighbor then F=H−v and this theorem supplies its full actual word, contradiction. If v isolated use allzero. This is a closure for leaf attachment in the working orientation, not automatically in the opposite dense orientation. General H with minimum degree≥2 remains unhandled. The stronger point is that the entire set of singleton words exists on ONE arbitrary prescribed core and each word cell has full fixed age.

If instead of x_i a whole positive motif P is to be chosen in one actual p-wide source region U⊂X, all of whose rows have SAME true signature to Q, then discard C_Q, choose a dyadic bin a/2<μ_x≤a of μ≥a^{Cs} as in round24 atom DRC (sum of a^{Cs} over bins ≤p^{-C+o}, choose C larger than p-width exponent). Each x has (1) ≥a^{O(s)}. Apply that multi-source DRC to literal U∩bin and target D; returns a true induced P and simultaneous common light donor stock W of μ≥a^{O(s)}, containing every justified fixed motif and wholly missing Q. This is an actual multiple-positive word to arbitrary fixed internal P with prescribed SAME guard signature; cannot use different positive source signatures independently. All W atoms≤a. This is a meaningful higher-order private common-donor theorem, but for the same-profile case the induced target is substitution-type.

## 3. Every physical bank simultaneously has p-WIDE positive and negative fibers around ONE actual center

Round24 many-heavy theorem was proved by score payment. The following simpler, stronger **supply of positive roles** uses the actual degree floor and atom cutoff; rank payment of weak defects in round24 remains important separately.

In actual sparse open sign, write d(x)=μ(N(x))≤y. A set of ≥1/2 mass all with d(x)<c y would have normalized local positive maximum closed mass≤2c y+o(y), violating y_U≥e^-1 y μ(U)^λ for small absolute c. Thus μ-average d(x)≥c_1 y. Orient every actual edge toward smaller atom, resolving all ties by fixed total actual label order. Integrating out-degree d↓:
\[
\int d^\downarrow(x)dμ(x)=\tfrac12\int d(x)dμ(x)\ge c_1 y/2.
\]
Together with d↓≤y this gives an absolute positive mass of real rows with d↓(x)≥c_2 y. No prior lifted quotient, no relative tiny atom lower.

For arbitrary fixed A>1, k=ceil(p^A), independently color actual labels uniformly into k physical banks. Bernstein concentration of the total mass gives all banks (1+o(1))/k. For each x of this positive-mass good set, its outgoing positive neighborhood of mass≥c_2 y scatters into EVERY bank with actual mass≥c_2 y/(2k), except with probability ≤k exp(−c y/(k μmax))=p^-ω. Likewise each actual row has total positive degree ≤2y/k into all banks outside exceptional μ mass p^-ω. Integrate both bad probabilities over original μ; choose one actual partition with exceptions p^-ω. Removing these rows globally costs p^-ω, negligible compared to y/k, and discard anomalously trimmed banks (o(k)). All surviving designated good rows x have, in EACH retained bank other than own if desired:
\[
\mu(N^\downarrow(x)\cap B_i)\ge c_3p^{-A-1},\qquad
\mu(B_i\setminus N[x])\ge (1-O(y)-o(1))/k.            \tag{2}
\]
Thus all positive (including smaller-atom) and negative stocks are p-WIDE absolutely, with atom cap p^-ω, full fixed age, simultaneous around the SAME actual center. Compared with round24 atom-relative widths μ_x^s, this is strictly stronger on the selected good centers. Actual representative graph still sparse Δ≤O(ky) by independent reps and Chernoff; the majority of positive fibers are wrong-positive for nominal nonneighbors. Need not assume positive nominal interfaces pure; ordinary rank replay for panels from now p-wide fibers is available.

Optional useful strengthening: after choosing a fixed core and finitely many real p-wide words, partition can be sampled AFTER them; the same Bernstein proof scatters all those words into every bank. It does not create missing words.

## 4. Honest obstruction remaining

For f≥3 even all proper projections on an actual F-core, all singleton words, and both extremes do not force the mixed full word in actual H-free graphs. Explicit analytic C5-free fixture (root P4): core r0−r1−r2−r3, five clique labels c0,...,c3,c* with c_i adjacent to all core except r_i, c* adjacent to all; four other labels l_i adjacent just to r_i, and isolated label z. Words are all eight odd-parity words plus 0000,1111. Every proper coordinate projection is full (extend with omitted coordinate to odd parity). The desired C5-finishing 1001 is absent. Actual induced-C5 prohibition: leaves/isolate excluded; if a 5-set contains ≥3 clique labels triangle, if exactly 2 then each sees at least 2 of its 3 roots and other clique label, if 1 sees ≥3 roots, and with 0 there are only 4 roots. Thus no C5 at all. C5 is prime, substitution of arbitrary C5-free graphs into roles preserves C5-free. Connect isolate via bridge to a leaf, then add a private pendant to every vertex of connected base; resulting corona is prime (a module containing two old vertices forces their private leaves, then all connected old vertices and leaves; two leaves or old+leaf also force two olds). Neither bridge nor corona creates an induced cycle. This retains all actual root-word data. By using crown blowups and large numbers of private zero labels, can give each role both actual pair signs with many exact zero splitters, sparse p=n^{o(1)}. It has broad independent sets and violates hard rank normalization; NOT a counterexample to EH or the theorem sought under full hypotheses.

Stronger p-wide atlas (2) also does not by itself force mixed index: sparse union of many color components, each with a clique of designated centers joined to disjoint C5-free auxiliary stocks, satisfies all-bank common center positive/negative supply under random distribution of labels to banks. A center's neighbors in its own component are anticomplete to all its nonneighbors elsewhere, so no nonempty-edge relaxed index on that center; bridge tree through auxiliary labels + private corona can make globally prime. It fails weighted rank/entropy hypotheses, as genuine modules / low-error repair pay. These are actual method barriers, not hypothetical normalized H-free failures.
