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
