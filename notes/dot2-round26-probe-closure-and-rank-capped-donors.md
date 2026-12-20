# Round 26 — exact probe closure for separated missed roles, and diffuse common donor transport

**PARTIAL, arbitrary H OPEN.** Same original physical normalized owner (μ,u,v, y=1/p, s=r/q, ξ=ζ/q, t=s+ξ). The new probe theorem below completely excludes an actual class of missing-lift obstructions even in the hard s log p window. This is not a conditional-to-unconditional promotion: extraction of this failure class for arbitrary fixed H remains unproved. Fresh discovered the exact discrete probe argument, ent derived capped transports; root and proofaudit checked signs, entropy, widths.

## 1. Main exact closure: a broad separated missed-role class is impossible

Let J be the fixed actual *unliftable* index type in working sparse sign (finite age chosen beforehand). Suppose B_1,...,B_f are disjoint genuine exact Cartesian banks with actual cross bits J_ij. Consider actual exterior stock D of mass μ(D)≥p^-β for fixed β<1. Every x∈D misses exactly the SAME nonempty set S of roles (no neighbor in B_i for i∈S) and hits every other role. Assume:
* S is independent in J, and each j outside S has at most one neighbor in S. Equivalently distinct S roles have distance at least three in J.
* For every j∈N_J(S), μ(N(x)∩B_j)/μ(B_j)≥p^-A for all x∈D, with A fixed.
* For each j outside S with no S neighbor, any |S|+1 chosen rows of D have a true common nonneighbor in B_j. Sufficient: each such row has relative positive degree strictly below 1/(|S|+1), or there is a literal common negative sentinel. The degree condition may be arranged at loss O_H(y) for fixed f by Fubini/Markov, since the unconditional mean of relative degree into ANY actual B_j is ≤y; this loss is negligible compared with μ(D)≥p^-β. For β<1 no assumption of broad bank mass is needed for this particular trimming.

Then the hypothesized owner contradicts its own rank capacity, with NO edge edits and no density-to-cover inference.

**Proof.** Bin the finitely many actual hit fractions into dyadic bins [a_j,2a_j] between p^-A and 1. A fixed bin choice retains μ≥μ(D)/poly(log p). In each relevant role j, draw a real list of ℓ_j=ceil(C/a_j) IID physical markers from μ conditioned on B_j. Repetitions allowed (a positive marker is still a real vertex); for each x in the retained stock, its count of positive marker occurrences has mean between C and 2C+2. Empty-word probability ≤e^-C; count>L probability ≤(2C+2)/L. Choose constants C,L depending only on f so simultaneous counts in {1,...,L} across all relevant roles has probability≥3/4. Fubini selects one actual collection of probe lists retaining constant fraction of that true mass. Optionally fix count vector losing ≤L^f, not needed when choosing disjoint supports. If N_J(S) empty no probes necessary: common negative defaults give a lift as soon as x has |S| actual donor neighbors; true hereditary degree floor on broad D guarantees that (atom cap negligible); or D has bounded ordinary degree, contradicting original rank floor by coloring.

Partition remaining donors by their full actual binary marker words across roles. Number of cells ≤∏_j Σ_{i=1}^L binom(ℓ_j,i)=p^{O_{A,f}(1)}. For a sufficiently large FIXED D_0, discard cells of mass <p^-D_0; total loss o(p^-β/polylog p). All retained cells are real disjoint sets with mass≥p^-D_0, with common nonempty bounded support of positive probe indices for each relevant coordinate.

Greedily select a family of cells with pairwise disjoint positive marker supports in EVERY coordinate. Selecting one cell forbids only cells sharing a positive occurrence index in some coordinate; every donor in such cells is a true positive neighbor of that actual marker, of old total mass ≤y per index. At most fL indices per selected cell, hence at most fLy mass removed per choice, including the selected cell. Thus there are
\[
 M\ge p^{1-\beta-o(1)}
\]
selected physical cells. They are not assumed homogeneous to each other.

Fix actual x in a selected cell. If x hits |S| distinct OTHER selected cells, choose one actual neighbor y_i from each, indexed by i∈S. Produce a forbidden real negative relaxed J lift as follows (apex=x):
* For j∈S choose any default z_j∈B_j; x and all y_i miss that entire bank, and J[S] has no edges.
* For j outside S with a unique S neighbor i, choose z_j equal to any positive probe of y_i in B_j. The probe-support matching ensures x and every other y_l literally miss this marker. Thus all required y_i–z_j bits match J.
* For j outside S with no S neighbor choose z_j a real common nonneighbor to x and all y_i, by the guard hypothesis.
* Put b_i=y_i for i∈S, and for j outside S choose b_j∈N(x)∩B_j (nonempty). Since all z_j miss x, b_j≠z_j. All actual labels distinct by bank and donor disjointness. Between different banks exact cross signs ensure z_i z_j and z_i b_j of old-bank replacements match J. Interactions of donor replacements with defaults checked above. Each b_i sees x; each z_i misses x. Own b_i–z_i and all b_i b_j bits are genuinely free.

This is precisely the forbidden negative relaxed lift, contradiction. Hence each real vertex in a selected cell touches at most |S|−1 other selected cells. Let r=|S|. In each cell choose an actual maximum stable packet in original u. Independently activate each selected cell probability 1/r (if r=1 activate all), retaining its packet vertices only when no other truly touched cell is active. The union is an actual stable set; each selected packet vertex survives with probability at least (1/r)(1−1/r)^{r−1}≥1/(er) (r=1 gives 1). True original rank floor supplies each packet weight ≥e^-ξ p^-ξ (p^-D_0)^s=p^{-o(1)}, since s,ξ→0 and D_0 fixed. Expected union rank ≥M p^{-o(1)}/(er)>1, contradicting original rank normalization. No assumption s log p bounded. QED.

For singleton S this excludes the broad unique-failure case for *any* fixed unliftable J. An equivalent sharper pair criterion: for actual x with unique miss i and any true adjacent exterior y meeting the common-negative default condition, if each positive-role trace of y has a point outside x's trace then b_i=y completes the lift. Hence no-lift implies directed containment in at least one j∈N_J(i). On equal Hamming count classes of real markers this becomes equality of one word, yielding exact anticomplete cells by distinct-word matching. The multi-miss proof above is stronger for distinct separated roles and uses disjoint positive supports.

**Necessary unresolved gate.** In an arbitrary fixed Cartesian product, even a common failure class of broad mass might miss several roles with positive edges BETWEEN them, or with overlapping nonidentical neighborhoods in J. Then defaults in missed roles or shared positive defaults need compatibility of multiple y_i on the same bank. The disjoint-marker argument gives only one positive type per role. A true common miss mask, broad mass, and p-wide hits at relevant roles are not yet extracted from H-freeness. Do not claim every failure set is separated.

## 2. Large actual atlas: many signatures or a real rank contradiction

Build k disjoint fixed J-products in successive true residuals of mass≥1/2 by the fixed-history weighted exact product lemma. Choose fixed D above its width exponent; trim equal bank masses to [w,2w] w=p^-D. Stop at k=floor(1/(8fw)), so total bank mass bounded away from 0 yet ≤1/4. Choose one default real vertex in each bank. For exterior donor x, atlas j spoiled if x sees any of its f defaults. By Fubini of actual sparse degree, expected spoiled fraction ≤f y (there is no union of k neighborhoods loss). Discard actual donor mass≤f√y so remaining donors have ≤√y fraction spoiled. At every other atlas, no-lift supplies at least one actually missed bank (else choose actual b_i in each hit role). Record its chosen index, plus spoiled symbol. For EACH real signature class W, the union of its selected missed banks is literally anticomplete to W, of mass Ω_H(1). Original α floor on that union ≥1−O_H(t), hence α(W)≤O_H(t) and μ(W)≤(C_H t)^{1/t}. Thus failure-signature min-entropy on the nearfull donor stock is Ω(log(1/t)/t). On a true locally selected T with 2s rank inheritance (Round25), same constant-coverage construction inside a fixed-width true Rödl stock, small constant spoiled fraction, gives min-entropy ≥(log(1/s)−O_H(1))/(2s). The union mass and rank are on the SAME T; no separate donor marginals.

Rate-distortion version in local T. For a fixed prescribed codeword σ∈[f]^k, suppose real stock D_σ of mass d μ(T) misses its indicated bank on ≥(1−ε)k axes (spoiled axes count as errors). Take m≤k/2 random axes without replacement; joint success probability ≥(1−2ε)^m for each x, ε<1/2. Fubini selects m actual axes with real donor stock W of mass ratio≥d(1−2ε)^m, anticomplete to m genuine designated banks of total mass≥mw. Rank addition and local inheritance yield
\[
 d\le (1-2\epsilon)^{-m}\big[1-(mw/\mu(T))^{2s}\big]^{1/(2s)}.     \tag{R}
\]
A codebook covering fixed mass is impossible if its size times RHS is smaller than that mass. At constant coverage m≈k/2 this tolerates εk≪log(1/s)/s for small codebooks. Proof gives exact physical tradeoff, not a way to compress arbitrary failure codes. It does not derive unique/separated misses.

## 3. Diffuse actual rank-capped Hall (not just one neighbor)

For any actual old stable packet B with b=u(B)>0, subset J0⊂B of u-weight a, define φ(x)=u(N[x]∩J0), equality permitted as dummy. Let L={x:φ(x)≤(a/2)u_x}. For any actual stable I⊂L, remove from J0 all labels in N[I], of total u≤(a/2)u(I). Append remaining J0 to I. Thus α_u(L)≤(1−a)/(1−a/2)≤1−a/2. True proper-score comparison plus active mass bound for a removed set X of mass m gives, for any genuine remaining stock T with rank≤1−A,
\[
 A\le-\log(1-A)\le t\,h_{\rm bin}(m)/(1-m),\qquad
 1-m\le e^{\xi/t}(1-A)^{1/t}.
\]
Indeed use y_T≤y/(1-m) and ν(X)−m≤(1+λ)m log(1/m); discard favorable logΨ term. Apply with T=L, A=a/2. If m=μ(L^c)≤1/2,
a/b−m≤m[(4t/b)log(e/m)−1]≤(4t/b)e^{-b/(4t)}.
If m≥1/2 and deficit positive then a>b/2, so a/b−m≤1−m≤e^{ξ/t}e^{-b/(4t)}. Therefore μ(L^c)≥a/b−δ_b where δ_b=(e^{ξ/t}+4t/b)e^{-b/(4t)}.

Use actual flow from donor label x capacity μ_x to target label y∈B capacity u_y/b. On true positive edges OR equality cap each edge at
\[
 c(x,y)=\frac{2\mu_x u_y}{\gamma b u_x},\qquad 0<\gamma<1.
\]
For source subset X and target subset J0, cut excess E=μ(X)+a/b−1. If a/b≤γ, E≤γ. Otherwise actual capacity from X∩L^c to J0 is ≥μ(X∩L^c)≥ E−δ_b. Max-flow mincut hence sends ≥1−max(γ,δ_b). Restore exact full marginals by arbitrary residual coupling marked FAILED. Successful sublaw has density cap (2/γ) μ_x (u_y/b)/u_x. The dual for clique packet uses v and true nonedges OR equality. All probabilities use one actual pair and actual rank capacities.

## 4. Upgrade to arbitrary actual degree-balanced banks, exact physical marginal

Let actual B mass w, local regularized y_B. For each nonempty W⊂B the original rank floor yields
\[
 \alpha_u(W),\omega_v(W)\ge c_B[\mu(W)/w]^t,\quad
 c_B=e^{-\xi} w^s(y/y_B)^\xi
\]
(discard logΨ; y_W≤y_B/[μ(W)/w]). Can use c_B≤1. For a genuine stable-law inclusion vector, separation and layer cake give exact u_y Pr(y∈I)=S_B μ_B(y), S_B=(1−t)c_B: for any nonnegative prices f, actual α_{uf}(B)≥c_B sup_a a μ_B{f≥a}^t≥(1−t)c_B Eμ_B f, since integral of r^{-t} over r∈[0,1] is 1/(1−t). The downward-closed convex hull of actual weighted stable incidences contains this vector. Size-bias this real packet law by u(I)/S_B; sampling target u_y/u(I) inside it now gives EXACT μ_B marginal. For each stable packet apply §3, and mix the resulting flows according to the size-biased law independent of the donor x. Average δ_b≤[e^{ξ/t} sup_b b e^{-b/(4t)}+4t]/S_B=O(t/S_B). Choose γ=t/S_B if small. Thus a true successful two-label sublaw on original μ⊗μ_B has failure O(t/S_B), cap
\[
  \pi_{\rm good}(x,y)\le (2S_B/t)\,\mu_x\mu_B(y)/u_x.
\]
Equality dummy contributes ≤(2S_B/t) max_x μ_x/u_x=p^{-ω(1)}, since u_x≥exp(-ξ)p^-ξ μ_x^s and atom cap. Mark equality failed. Dual genuine negative sublaw using v identical. This is a true exact old-bank conditional marginal (after residual coupling), not the uniform-choice of a separate witness. For many selected real banks, draw all partner kernels conditional on the SAME physical x, pay sum of failures. In particular broad banks with c_B≫t admit both signs simultaneously for a fixed number of roles, with genuine diffuse rank-capped marginals.

**True common full-age donor neighborhood at higher arity.** Suppose k disjoint prescribed actual source banks/packets have such successful capped sign flows with common original donor prior μ; target measures ν_i are their genuine old marginals, cap factors Λ_i (define U_i(x)=u_x or v_x for sign). Share x, conditionally draw partners using each actual kernel. True successful joint density ≤\((\prod_i\Lambda_i)\mu_x/\prod_i U_i(x)\) times product target ν_i. For any actual tuple y whose true common signed neighborhood W_y omits a fixed present motif T, its original restricted norm-Q_T sum Σ_{x∈W_y}f_x^{Q_T}≤1. Since U_i≥f_x and f_x≥K_0 μ_x^s with K_0=e^-ξ p^-ξ, the sum of donor density on that tuple is bounded by
\[
 (\prod_i\Lambda_i)K_0^{-(k+Q_T)}a^{1-s(k+Q_T)},\quad a=\mu_{\max},
\]
provided s(k+Q_T)<1. Sum against product ν_i (just a dominating measure; actual tuple law is NOT product). If k≤c/s fixed c<1 and caps p^{o(1)}, bound p^{-ω(1)}; union all true contact failures separately, e.g. k much smaller than S_min/t. Every actual tuple in the resulting almost-all successful law has its full mixed common donor neighborhood containing all fixed present motifs (finite list). Cross bits inside the tuple STILL not prescribed. This extends actual higher-order donor supply and provides a precise joint-cap interface rather than independent existence.

## 5. Remaining obstruction and priority

The probe argument excludes broad unique-failure and separated multiple-failure masks without any small-s logp assumption, and transports give true simultaneous diffuse contacts of both signs. The next missing theorem is to force a sufficiently thick broad separated miss pattern, OR show overlapping missed roles give compatible replacements via physical intersections (not merely trace projections). The current unliftable fixed J may have adjacent or overlapping missed roles on every broad class; each small role bank has small rank in the hard window. Neither the atlas entropy lower bound nor Hall caps alone force the internal signs needed for general arbitrary H. FULL PROOF not claimed.
