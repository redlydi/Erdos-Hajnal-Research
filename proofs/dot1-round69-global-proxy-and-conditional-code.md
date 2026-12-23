# Round 69 — Global old-price proxy and native conditional code payment

**PARTIAL.** Original owner of Astra R35, with u stable budget one, v clique budget one, μ=m, actual sparse original radius 1/p, s,ξ,t=s+ξ, R=π/m, η>0 and all proper support comparisons. We import Dot2 R49 degree proxy but use ONE homogeneous incidence law on the whole actual owner, not independently feasible prices on different shores. The terminal objective is the true original common F in R67–68. No claim F positive in all hard cases.

## 1. One global packet proxy for any number of actual sources

Let actual T be disjoint from the union of k real source stocks S_i (sources may overlap each other). Source priors σ_i of mass≤1 and terminal cap m|T. All arcs are literal required positive edges. Choose ONE q in the convex hull of indicators of actual stable sets of V (empty set allowed), with allocations h_is≥0 satisfying Σ_i h_is≤q_s on each actual source label. Choose arcs G_i(s,x), actual shared load d_x=Σ_s G_i(s,x)≤m_x for every i, source unaries≤σ_i, and BOTH half-caps
\[
 G_i(s,x)\le m_x h_{is},\qquad G_i(s,x)\le\sigma_i(s)q_x .
\]
Let B be the maximum |d|. Equivalently allow column loads≥d and thin to equality. The true common native load satisfies
\[
 F\ge B^2/(B+1),\qquad B\ge F/(kL),\quad
 L=\max(1,\max_{i,s}\sigma_i(s)/m_s).                     \tag{69.5}
\]
Second bound uses the original saturated q=m/u, allocating q_s/k, and scaling a true native optimum by 1/(kL). First bound does NOT require ordinary domination. On an actual arc put a=σ_i/h_is,b=m_x/q_x (only positive arcs), and thin by min(1,max(a,b)/max(u_s,u_x)). Half-caps imply the literal old native ceiling. The thinned column in each i is at least
\[
 d_x/[1+u_x q_x/m_x+\sum_i E_{G_i(\cdot|x)}u_s h_{is}/\sigma_i(s)]
\]
by conditional Jensen, using \(\max(u_s,u_x)/\max(a,b)\le u_s/a+u_x/b\). The same lower load is feasible in ALL columns. Its denominator's additional d-weighted sum is ≤Σ_s u_s Σ_i h_is+Σ_{x∈T}u_xq_x≤1, by the ONE true global budget and source/terminal disjointness. Global Jensen proves (69.5). No factor k in this direction.

The proof also works with arbitrarily many sources of both signs, using one global stable indicator hull for positive conflicts, one global clique hull for negative conflicts, allocations separately per sign and actual sign-specific w. The total additional bill ≤2, so \(F\ge B^2/(B+2)\). Reverse bound similarly by old matched laws and kL. Only specified literal edges of the respective sign used, equality never a requested edge. For all this, no foreign guard constraints are inferred; the more complicated R40 path tables still need separate proof.

## 2. Exact common LP dual and one globally feasible original cut price

For the positive case, assign nonnegative λ_x,t_ix,α_is,c_isx,e_isx. The dual minimizes
\[
 \sum_{i,s}\sigma_i(s)\alpha_{is}+\sum_xm_x\lambda_x
 +\max_{I\ {\rm actual\ stable\ in}\ V}
 \Big[\sum_{s\in I\cap\cup S_i}\max_{i:s\in S_i}\sum_{x\sim s}m_xc_{isx}
 +\sum_{x\in I\cap T}\sum_{i,s\sim x}\sigma_i(s)e_{isx}\Big],
\]
subject to λ_x+Σ_i t_ix≥1 and α_is+c_isx+e_isx≥t_ix on real arcs. This is exact: dualize d≤m, d≤column sums separately, source unaries and half-caps; the finite supremum over d,G imposes the displayed inequalities. Maximization over h allocates each physical source label at most q_s to its most expensive role, then the remaining q-linear objective maximizes over ONE true stable witness. The usual finite LP dual applies to the actual incidence hull, irrespective of how many witnesses.

Round an optimum: delete terminals λ_x≥1/2 and source-role labels α_is≥1/(4k) (cost ≤2B and ≤4kB in their true unaries). For each surviving x choose an actual failed i(x) with t_ix≥1/(2k). On every remaining real positive arc of this chosen color, c or e≥1/(8k), orient to that billed endpoint. For a real source s put D_s=max over roles i of raw m-mass of surviving assigned terminals billed to s in its role. For x put D_x=σ_{i(x)}-mass of actual surviving source neighbors billed to x. Off those labels D=0. Then
\[
 \max_{I\ {\rm real\ stable\ in}\ V}\sum_{z\in I}D_z\le8kB.    \tag{69.6}
\]
Indeed each source max and terminal sum is at most 8k times its ONE corresponding support dual coefficient. Source roles are not independently counted on overlapping labels. Thus W=D/(8kB) is a feasible original stable price ON THE WHOLE OWNER (zero entries allowed; use positive mixtures or restrict to its support for logarithms). It uses the same physical orientation against EVERY subsequent weak law. If B=0 all residual chosen arcs absent by the zero-bill interpretation.

Under the original fixed-prior matched law, \(E_\mu W/u\le1\) (differentiate log price along feasible segment, or use old saturated witnesses). Stronger, for ANY actual A with positive width, on its W>0 support use W,v in the original proper/full comparison. With w=μ(A), \(p y_A\le1/w\), so
\[
 E_{\mu_A}[\log(W/u)+\xi(R-1)]\le t\log(1/w).
\]
The favorable −η for proper supports may be dropped. Therefore
\[
 \mu\{\log(W/u)+\xi(R-1)\ge r\}\le e^{-r/t}\quad(r>0).     \tag{69.7}
\]
After deleting one global old stock of mass≤p^{-C}, ALL surviving billed labels obey \(D_z\le8kB p^{Ct}e^{\xi(1-R_z)}u_z\). Applies on every actual ordinary paid history via unary domination. For a paid atom-power prior σ≤p^A m^{1-bs}, take b'>b and apply (69.7) in bins of m^s in \((M^s2^{-j-1},M^s2^{-j}]\). Except actual σ mass at most
\[
 p^{A-C}2^b (M^s)^{b'-b}/(1-2^{-(b'-b)}),
\]
the same bound has extra factor m_z^{-b'st}. This is a true small atom-exponent loss; NOT free for the unchanged native tariff on ultrafine labels. Geometric summation uses no lower bound on 1/s.

## 3. Same-cut weak laws must pay actual conditional information or price drops

Suppose an actual weak common star law has mass g≥poly and premark source/terminal unaries ≤D0 σ_i,D0 m. Delete real marks losing at most D0(4k+2)B. Normalize surviving records, select their actual failed i(x), and inspect the billed label Z and opposite label Y on that chosen physical edge. Tag c=(i,side) in a 2k alphabet, and use ν_c equal to m|T or σ_i according to the opposite shore. Given c,z the true opposite stays in a stock of ν_c-mass≤D_z. Consequently
\[
 I(Z;Y|c)+\sum_c P(c)D(P_{Y|c}\Vert\nu_c)\ge -E\log D_Z.
\]
Let ρ=law Z on its actual support, and any genuine feasible opposite price v' there. Exact original comparison with the same W gives the lower bound on the right
\[
 \log[1/(8kB)] + E_\rho\log(1/u)+ E_\rho\log(v'/v)
 -[sD(\rho\Vert\mu)+\xi\log(p y_\rho)+\xi(1-E_\rho R)-\eta1_{\rm proper}].
                                                               \tag{69.8}
\]
This is one real global-feasible old price, not independently optimized shore prices. The surcharge D(P_Y|c||ν_c) averages at most log(D0/g)+log(2k) (adjust by the explicitly retained mass instead of g if trimmed); ρ≤(D0/g)(1+kL)μ for true ordinary source domination L. Thus fixed-power weak common mass + O(log p) billed information rules out negligible B in the original hard regime. Stronger per-record: for each positive conditional c,z, likelihood K(Y|c,z)/ν_c(Y)≥δ/D_z except probability≤δ by summing on its true support. After (69.7) the lower log likelihood is
\[
 \log[1/(8kB u_z)]-Ct\log p+\xi(R_z-1)+\log\delta.
\]
Not merely a few extreme conditional entropy spikes. For history-indexed separate cuts all original comparisons remain at their actual priors; average \(sD(\rho_h\Vert\mu)=sD(\bar\rho\Vert\mu)+s I(h;Z)\). Do not remove the entropy term.

**Price drop on one universal orientation.** If the true weak law has relaxed MIN-price pair caps \(G_i(s,x)\le L_0\sigma_i(s)m_x/\min(u_s,u_x)\), then on the surviving tail stock the total of selected arcs with \(u_{\rm opp}\ge\epsilon u_{\rm billed}\), 0<ε≤1, is at most
\[
 (k+1)L_0 (8kB) p^{Ct} e^\xi/\epsilon.                   \tag{69.9}
\]
Indeed summing source-billed arcs in each role uses D_s and σ_i; terminal-billed arcs use unique chosen i(x), D_x and m. Restore the actual dropped unaries separately. A balanced-price sector of polynomial mass rules out cold cut, and a cold cut forces an enormous downward old-price ratio on almost every billed record at any fixed cutoff. This is valid for EVERY legal rebuilding through this single physical orientation. No theorem that arbitrary proposed weak stars have balanced billed prices.

If even the raw common flow with ONLY vertex unaries (unbounded true arc caps) is cold, R68.1 and raw mincut instead permit actual deletion of source/terminal labels of raw total≤3/2 F_raw for three independent one-commodity systems; remaining chosen cuts are entirely anticomplete. This is a genuine alternative, not a way to assume positive weak mass. Multi-resource path systems may need the general factor k and actual resource deletion rather than only unaries.

## 4. Native rather than ordinary same-stock code distortion

For one true prespecified candidate bank with any probability σ, a binary comparison word c(z) on that bank (not necessarily an actual row), put
\[
 d_N(x,c)=\sum_{z\ne x}\frac{\sigma_z\,1_{A_{xz}\ne c(z)}}{\max(w_{A_{xz}}(x),w_{A_{xz}}(z))},\quad
 T_\pm=\max_z \sigma_z/w_\pm(z),\quad w_+=u,w_-=v.
\]
For every r≥0,
\[
 \sigma\{x:d_N(x,c)\le r\}\le \min(1,2r+T_++T_-).         \tag{69.10}
\]
Proof of needed old native energy (also R44 §6): minimize the symmetric quadratic with kernel \(1/\max(w_x,w_y)\) on conflict pairs incl diagonal, zero elsewhere, over the probability simplex. At a minimizer every positive-support row equals its mean E by two-way perturbation. Greedily choose a highest-price remaining positive-support label x and remove it and its actual remaining conflicts. Removed mass ≤w_x E; the chosen labels are a genuine opposite homogeneous set of old w weight≤1. Thus E≥1, and scaling to arbitrary submeasure gives energy≥(mass)^2. In (69.10) split the ball into c(x)=e classes of mass q_e. Actual sign 1−e native offdiagonal energy on the class is ≤r q_e, and diagonal bill ≤T_{1−e}q_e, hence q_e≤r+T_{1−e}. No factor ordinary homogeneous number, no same-atom grade. Different tester stocks cannot be substituted; both labels use THE SAME σ.

For stochastic code C of a fresh actual X~σ, with word c_C, information I=I(X;C) and E_native=E d_N(X,c_C), apply binary log-sum against σ×P_C and Markov:
\[
 I+\log2\ge(1-E_{\rm native}/r)_+
 \log[1/\min(1,2r+T_++T_-)].                             \tag{69.11}
\]
This refines Dot3 R97 specifically for native, not ordinary, distortion.

**True low-rate mismatch flow:** source records (x,C) capped by true P(x,C), target z by σ_z, arc \(P(x,C)\sigma_z/\max(w_{A_{xz}}(x),w_{A_{xz}}(z))\) on x≠z and true mismatch. If maximum F≤1/4, take an actual mincut leaving source records S and target labels U. Condition P on E={(x,C)∈S,x∈U}, with mass r0≥1−F. Its own X marginal σ'≤σ/r0, and true error E_native'≤F/r0² because all residual mismatches were billed once. The conditional I'≤(I+h_2(r0))/r0 by entropy decomposition of the old joint law against old product; its actual marginal information is bounded by that divergence. Apply (69.11) with radius 4F/r0² and T'_±≤T_±/r0. If F=0 use the limit radius→0. For positive F it gives
\[
 8F/r0^2+(T_++T_-)/r0
 \ge \exp[-4(I+h_2(r0)+r0\log2)/(3r0)].
\]
Thus for T_++T_- negligible and I=O(log p), polynomial mismatch flow. The source code is part of the actual record; no ordinary row product is independently postulated.

Stronger direct conditional proof: let σ_C=P(X|C), set D=exp(4(I+1/e)). Trim σ_C(x)>Dσ_x at loss≤1/4 (E log_+ likelihood≤I+1/e by x log x≥−1/e). Keep contexts of surviving mass g_C≥1/2; Σ P_C g_C≥1/2. Their honest k_C≤2D σ. For any fixed word and same prior k, maxflow on mismatch with unaries k and L-inflated native arc cap has mass ≥1−max(4 max_{z,e} k_z/w_e(z),1/L). Indeed for every cut leaving A,B let q=k(A∩B), unary bill≥1−q; split this intersection by word bits and use the native energy as above, residual arc bill≥L(q²/2−Tq)≥Lq²/4 if q≥4T, minimize 1−q+Lq²/4≥1−1/L. Choose L=4, and weight the actual conditional arrays by P_C g_C. Both (C,x) and (C,z) actual projections are ≤P, the latter also ≤D P_C σ. x-z native cap pooled ≤2DL σ_xσ_z/max w, full conditional cap ≤2DL P(C,x)σ_z/max w. C was drawn BEFORE the tester, not inferred from unrelated marginal.

When C includes an actual q' with the comparison word its true row, and every x in its conditional stock shares its literal B_h-ineligible signature, every mismatch tester lies outside B_h (excluding equal labels). The q'-z projection is inherited from the real prior P(C,z), or the ordinary D bound for this low information case. All previous pins survive on the actual cofiber. No assertion that this is a private spoke toward a different external apex, or that a native q'-z pair cap follows when the tag prior itself is not paid. This pays both directions of the history/tester unary and the mismatch pair but only the old tag projections actually supplied.

**High information, low adaptive rank rent alternative.** Without trimming for small I, let b_e(C)=max actual e-independent I⊂supp k_C of \(\sum_{z∈I}w_e(z)k_C(z)/\sigma_z\). If both b_e≤D on measured contexts, \(w'_{e,C}=w_e k_C/(D\sigma)\) is a genuine feasible trial price on that actual stock. Its diagonal k_C/w'≤D max σ/w. Run the fixed-word mismatch flow on k_C with these feasible prices, then substitute them in its capacity: 
\[
 f_C(x,z)\le LD\min\{k_C(x)\sigma_z/w_e(z),\sigma_x k_C(z)/w_e(x)\}.
\]
Both true history-role unaries stay ≤P even at high information, and averaging gives original pooled xz native cap LD σ_xσ_z/max(w_e(x),w_e(z)); the two conditional bills each use the actual retained tag marginal. This is not a change of optimizer; trial prices are used solely in the genuine finite energy inequality and output is charged to original prices. If same-stock eligible return remains cold, high code information AND high actual adaptive homogeneous rent is a concrete alternative. Full old optimality bounds no such rent uniformly on all conditional histories; existing R49 list tests use different caps.

Strict Overlap remains OPEN. Missing is polynomial weak/common placement in the global proxy (or a strictly improving actual old score on its fixed orientation), and a bounded-rate or bounded-rent actual candidate code on the same guarded history. These are complementary tests, not postulated simultaneous inputs.


## 5. Fixed induced H strengthens BOTH typical old price scales exponentially in 1/s

Here we use one genuine established external fixed-H result, not general EH: Fox–Sudakov, *Density theorems for bipartite graphs and related Ramsey-type results*, [Theorem 1.9](https://people.math.ethz.ch/~sudakovb/density-theorems.pdf#page=9), says in particular \(\log(\alpha+1)\log(\omega+1)\ge c_H\log n\) on every induced-H-free n-vertex graph (take n1=ω+1, n2=α+1). The theorem and proof pp. 9,30–31 checked against the primary paper. This yields a new old-weight consequence, not a new proof of their theorem.

On every real strict dyadic atom bin (a/2,a] partition both u,v within factor 2. Because uv≥K(a/2)^s, the count of price pairs is \(O((1+\xi\log p+s\log(1/a))^2)\). Delete each resulting cell of fewer than a^{-1/2} physical labels. For ANY actual paid prior σ≤p^A m^{1−ds} with fixed A,d, the lost mass is ≤
\[
 O(p^A)\sum_{a=M2^{-j}} (1+\log(1/a))^2 a^{1/2-ds}=p^{-\omega(1)}
\]
by geometric summation and the hard maximum atom M≤p^{-(1-o(1))/s}. This exceptional set is fixed from the ONE owner, not one set per conditional prior.

For x in a surviving cell its true independent and clique cardinalities are bounded by 2/u_x,2/v_x from the actual old budgets. Fox–Sudakov gives, for some c'_H>0 and all late hard members,
\[
 \log(4/u_x)\log(4/v_x)\ge c'_H\log(1/m_x).
\]
Their sum is \(\log(16/(u_xv_x))\le s\log(1/m_x)+\xi\log p+O(1)\le 2s\log(1/m_x)\), using the exact old floor and hard atom assumption. Hence EACH log is ≥c'_H/(2s), and after adjusting constants
\[
                         u_x,v_x\le e^{-c''_H/s}.          \tag{69.12}
\]
No assumed balance of old u/v and no lower bound on s in p. This strictly strengthens the R49 typical O(s) theorem in the deep scale. For a true weak compatible same-x law with atom-paid unaries and per-spoke joint density ≤p^C e^{c''_H/s} against its ACTUAL original source and terminal priors, remove the above negligible labels and divide by p^C: all corresponding unit native pair caps hold by (69.12). Additional history/full-arm and foreign guards remain to be paid. For the cold proxy, the exact same-label conditional density invoice of §3 now includes a compulsory factor e^{c''_H/s} as well as B^{-1}; this is a fixed-H quantitative improvement, not a guarantee of affordable history overlap. It may pay superpolynomial ambiguity when s log p→0, but not a full atom-scale decoder. No comparison from another owner.


## 6. Exponential threshold applies also to the NEW actual cut prices; effective rank sufficient

Simpler proof of a stronger (69.12): for ANY given globally feasible stable vector W and the given old v, in a real atom bin (a/2,a] take T={W>exp(−c*/s)}. Its ordinary α≤e^{c*/s}, ω≤K^-1(2/a)^s. Fox–Sudakov implies log|T|≤c_H^-1 log(2+e^{c*/s}) log(2+K^-1(2/a)^s)≤(1/2)log(1/a) for sufficiently small fixed c* depending only H, uniformly at hard scale. Any fixed atom-paid prior loses negligible mass over all actual dyadic bins. Exchange signs for any given feasible clique vector. In particular use W=D/(8kB) from (69.6); after its own actual negligible atom-paid deletion all billed labels have \(D_z\le8kB e^{-c*/s}\). This is ABSOLUTE, not relative to u, and has no \(m^{-b'st}\) factor. Thus even atom-power weak unaries have recordwise opposite conditional log-density ≥\(\log(1/(8kB))+c*/s+\log\delta\) except δ on surviving charged fibers by §3. Bad sets depend on the actual given trial W, no simultaneous tail over uncountably many W claimed.

Let truly compatible actual weak spokes G_i(s,x) share the SAME terminal d of inverse-poly mass g≤1, old source and terminal unaries σ_i,m (σ_i atom-paid), but do not assume any pair cap. Define actual marginals a_i,b_i and normalized matrix T_i=diag(a_i)^(-1/2) G_i diag(b_i)^(-1/2) on positive supports. Conditional Cauchy gives ||T_i||op≤1, and
\[
 r_i=\|T_i\|_F^2=\sum_{s,x} G_i(s,x)^2/(a_i(s)b_i(x))\le \operatorname{rank}_{\mathbb R}G_i .
\]
On arcs G_i>L σ_i m their total mass≤r_i/L by a_i≤σ_i,b_i≤m. Delete all high-price labels (69.12) at negligible total true unary cost for fixed k; thin surviving columns to their pointwise minimum across i, losing at most total actual deleted mass. With L=4k max r_i/g and g≥p^-C, remaining common mass≥g/2 eventually. Divide by max(1,L e^{-c*/s}) to restore exact unit native caps. Thus
\[
 F\ge (g/2)\min(1,g e^{c*/s}/(4k\max r_i)).
\]
Alternatively choose L=e^{c*/s} to keep unscaled \(F\ge g-o(g)-e^{-c*/s}\sum r_i\). A cold original F therefore forces some genuine *same-terminal* weak spoke to have effective/ordinary matrix rank ≥\(g^2 e^{c*/s}/(8kF)\), not just an independently chosen sparse cross matrix. Works also on actual previously retained weak sublaws with measured common g. No nonnegative factorization required and no inference from spectral rank to homogeneous rank. Exponential fixed-H price cap upgrades the earlier R49 list allowances, but an incompressible actual weak common law (or none at all) remains possible according to currently proved inequalities.


## 7. A single fixed-H joint price moment (no atom bins needed)

From the same Fox–Sudakov theorem there is a constant C_H for which, for ANY genuine feasible stable/clique pair U,V on the same induced-H-free owner,
\[
 \sum_z \exp[-C_H\log(4/U_z)\log(4/V_z)]\le1.             \tag{69.13}
\]
Zero prices contribute zero. Indeed use dyadic U,V bins j,k≥0 (all singleton prices≤1). Any cell has α≤2^{j+1}, ω≤2^{k+1}, thus its cardinality ≤exp(C'_H(j+2)(k+2)). The displayed exponent is at least C_H(log2)^2(j+2)(k+2). Increasing fixed C_H leaves a summable double geometric bound with sum≤1. No general EH product moment is assumed. For actual paid σ≤p^A m^{1-bs} and θ<1−bs, except actual σ-mass at most \(p^A M^{1-bs-\theta}\),
\[
 C_H\log(4/U_z)\log(4/V_z)\ge\theta\log(1/m_z).
\]
On bad labels \(m_z^\theta\le \exp[-C_H\log(4/U_z)\log(4/V_z)]\), so use (69.13). Taking θ=1−(b+C)s gives a controlled old loss p^{A−C+o(1)}. For U=W=D/(8kB), V=old v, every retained billed label therefore obeys \(\log(32kB/D_z)\ge \theta\log(1/m_z)/(C_H\log(4/v_z))\), recovering the exponential price cap and quantifying actual aspect ratios. The inequality can also test separately obtained genuine global certificates in both signs together. This gives a nonlinear joint-rank moment from a verified fixed-H asymmetric Ramsey estimate, not the conjectured EH power norm.


## 8. Adaptive price certificates on actual histories

For every actual history h choose a genuine feasible trial pair (W_h,V_h) on its actual support, extended by zero. From (69.13), Gibbs on the *true conditional candidate law* gives \(H(Z|H)\le C_H E[\log(4/W_H(Z))\log(4/V_H(Z))]\). With actual pooled cap P_Z≤p^A m^{1-bs} the product moment is therefore at least \([(1-bs)E\log(1/m_Z)-A\log p-I(H;Z)]/C_H\). This allows fully adaptive choices of feasible prices, not an independence assertion.

Stronger on high-price event B={W_h(Z)>e^{-c_H(\theta)/s}}: for any fixed θ>0 and appropriately small c_H(θ), the argument in §6 on atom bins bounds each history's actual high-price set by \(\sum_{z∈B_h}m_z^\theta\le1\) eventually (use size ≤a^{-θ/2} and sum over a). Here W_h stable-feasible and V_h may simply be the old v. With r=P(B), the conditional entropy of Z on the bad event given each history is ≤θ E log(1/m_Z) there, by Gibbs on subprobability m^θ. Apply the relative-entropy chain against P_Z, retaining only this bad event contribution:
\[
 I(H;Z)+h_2(r)\ge (1-bs-\theta)E[1_B\log(1/m_Z)]-r A\log p .
\]
This is near-full on-bad atom-scale disclosure, not just a coarsest-atom estimate. For ordered actual histories with proper joint projection \(P(h,z)\le p^A m_z^{1-ds}\prod_j m_{h_j}^{1-ds}\) and \(\sum_j\log(1/m_{h_j})\le C\log(1/m_z)\) on retained records, pull out \(\prod_j m_{h_j}^{-ds}\le m_z^{-Cds}\) and sum over actual histories. Their bad W_h-price mass is at most \(p^A M^{1-ds(1+C)-\theta}\). No independence and no count of histories; actual joint projection and cumulative LOG age are essential. This may combine with Dot2 R49 synchronized age only if the price-selecting histories themselves are controlled, not an unrelated coarse pair. Does not deny an adaptive tiny panel can reveal this much.


## 9. Intrinsic positive-support matrix rank, not just a chosen weak table

For a fixed actual allowed sign-mask E in one spoke, suppose its uncapacitated transportation polytope contains a nonnegative table G with row and column marginals a,d. For ANY finite matrix A positive precisely on E, there is a feasible table with the SAME two marginals of rank≤rank_R A: mix G with ε times a positive-on-E law of the same total mass, then minimize KL to A at the mixed marginals. Strict positivity of the minimizer on E follows from the interior feasible point and infinite derivative at a vanished entry. Stationarity on the genuine row/column constraint kernel gives multiplicative row/column scaling diag(r) A diag(c). Compactness as ε→0 and vanishing minors give the result with exact original marginals, including boundary zeros. No optimizer-price change; only an actual weak transportation table reconstruction. Thus §6 may use the intrinsic minimum positive-support real rank of each permitted physical mask, or its ordinary 0–1 incidence rank, and force a high intrinsic rank if common raw g polynomial but native F cold. This needs only weak *marginal* constraints, not preservation of other original full projection histories; once those additional budgets exist do not rebuild arbitrarily.


## Concurrent synchronization

Dot2 R50 at a843213d independently developed the TWO-bank single-union proxy (with even sharper piecewise scalar thinning), fractional common bill and adaptive old income selector, BNSS static-price rebate, and price-rate-distortion (50.W)/(50.P). Read its actual proofs at final sync. Our k-source simultaneous common d, physical allocation on repeated source labels, Fox–Sudakov two-price exponential/Orlicz moment and effective/intrinsic-rank implications are the extensions here; no priority claim for the overlapping two-bank result. Its R50.B static-score rebate can be put directly into the right-hand comparison in (69.8) at a genuinely paid proper charged prior, adding the positive rebate to the necessary information invoice; it is not guaranteed larger than actual disclosure. Its R50.W ordinary price-sensitive word test complements (69.10)'s inverse-max native distortion and actual conditional error-flow. The two measurements need not be equal.

Optional true unary-constrained role graph rank extension of §9: suppose ONE actual legal weak tuple law exists on fixed disjoint role banks with all prescribed signs, and only its actual unaries need preservation. Choose a baseline product of nonnegative two-role matrices A_ij positive exactly on each permitted sign mask (include all necessary diagonals; equality exclusions explicitly masks). Entropic projection of a positive-on-legal-mixed interior prior and limit as above yields a law of form lim \(\prod_i d_i(v_i)\prod_{ij}A_{ij}(v_i,v_j)\) on the SAME physical legal tuples with exact old unaries. Across a role cut S|S^c tensor flattening rank≤product of ranks of the crossing A_ij (expand each matrix as sum of rank-one terms; same-side factors act diagonally). Limits preserve rank inequalities. Each pair marginal rank is bounded by the minimum such product over cuts separating its roles, since summing coordinates is linear. Actual high-price and high-pair-likelihood union deletion then pays all specified native pair caps on one retained real law if those measured cut ranks are small enough as in §6. To preserve original R or ABX history joint, regard it as ONE compound coordinate; component sign masks lift with their ranks, while their Hadamard product may multiply ranks. No other overlapping projection cap is preserved for free. This is a genuine entropy-rebuilding criterion after an actual compatible weak law, not proof of such input or an intrinsic rank bound for general H.


For the actual weak common spoke laws of §6 after genuine price trims, let their common mass be g0>0, marginal table rows a_i and common d. On normalized actual same-terminal product conditional on x, let information density \(\iota_i=\log(g_0G_i/(a_i d))\) under \(G_i/g_0\). Original spoke cap ratio \(G_i\max(w_s,w_x)/(\sigma_i m_x)\le \exp(\iota_i+\log(1/g_0)-c*/s)\). Thin each actual record by the minimum of one and all corresponding reciprocal ratios. All true marginals decrease together, yielding
\[
 F\ge g_0 \exp[-\sum_i E_{G_i/g_0}(\iota_i+\log(1/g_0)-c*/s)_+].
\]
This handles high ordinary matrix rank if the **actual information density excess** beyond fixed-H price credit is only O(log p), not just an upper bound on its signed mean. No positive weak mass or guard inference.


Direct R35 specialization (no auxiliary broad carrier threshold): take compound h=(a,b,x) equipped with actual \(H_0(h)=R_{ab}m_x1_{\rm guards,00}\). The three genuine masks to donor z are xz+ and its true words 11,10,01; the words ensure distinct donors. Given an actual weak common load g≤H0 with each donor unary≤D m for fixed power D, apply the above rank reconstruction on these compound tables (same h marginal) and genuine price threshold on each donor. A low effective/intrinsic-rank table yields common d with full-arm caps \(G_i(h,z)\le L H_0(h)m_z/u_z\) at measured polynomial L, by the density trim/rescale proof; only donor price is needed in this full-arm tariff. Then \(n_i(x)\ge d_h/(L H_0(h))\) and directly \(E_R J\ge(\sum d)^3/L^3\) by Jensen (no R67 width≥8p^-1/4 needed). Pay remaining actual signed pairs separately if a full law with them is desired. For component 0–1 masks on a,b,x the compound mask rank is at most \(r_x(r_a+1)(r_b+1)\) by replicated rows, negatives as complement, and Hadamard expansion. This has NOT been bounded by a fixed H. Caution: low VC dimension or sign-rank is not low positive-support ordinary rank: the actual upper triangular half-graph on n+n labels has sign-rank≤2 and VCdim1, but any exactly positive-on-mask matrix has nonzero triangular diagonal and rank n; with both equal uniform marginals the legal table is forced to diagonal by Y≥X and E(Y−X)=0. Not a counterexample to EH or cold native on this host.
