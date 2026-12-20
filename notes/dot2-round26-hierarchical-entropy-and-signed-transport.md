# Round 26 — actual hierarchical entropy debt and two-sign transports

**PROVEN quantitative interfaces; general EH OPEN.** Original entropy-prime normalized optimizer of Round23 with μ,u,v, p=1/y, s=r/q, ξ=ζ/q, t=s+ξ, ν active measure. Parent and all child sets below are actual old labels; local entropy weights are independently optimized only for comparisons, never presumed to be the original weights after restriction. Dot3 6833d3cc joint-signature inequality and Dot1 648cf5ab rank-relative payments used read-only. Independent audits by ent and proofaudit.

## 1. Hierarchy ledger independent of branching depth

Let U have mass w>0. Take any finite actual partition tree rooted at U, children disjoint and covering parent. At each internal node A let c_i=μ(A_i)/μ(A), and let Q_A be any nominal sign graph on its children. The nominal graph at A keeps actual induced graphs inside children, uses only designated cross signs. Let h_A bound D(nominal,μ_A)−D(G[A],μ_A) from above using actual discrepancy inclusion laws; no assumption nominal is H-free. If each Q_A has a uniform norm-Q exponent, D(Q_A,c_A)≥H(c_A)/Q. Entropy subadditivity for real error laws and exact nominal module chain give
\[
 D(G[A],\mu_A)\ge D(Q_A,c_A)+\sum_i c_i D(G[A_i],\mu_{A_i})-h_A.
\]
Write b_A=μ(A)/w, leaf prior c_L=b_L, L=H(c_L)=Σ_internal b_A H(c_A). Actual proper leaf score≤1 gives D_L≥sH(μ_L)+ξlog(1/y_L). Sum weighted node inequalities: interior terms telescope precisely once.
\[
 D(G[U],\mu_U)\ge sH(\mu_U)+(1/Q-s)L+
          \xi\sum_{leaf} b_L\log(1/y_L)-\sum_{internal}b_A h_A.
\]
Original KKT on U and original feasible weights imply
\[
 D(G[U],\mu_U)\le sH(\mu_U)+s\log(1/w)+\xi\log p+
 \xi(1-\nu(U)/w)-\log\Psi/q.
\]
Consequently
\[
 \boxed{\sum_A b_A h_A\ge (1/Q-s)L+\xi\sum_L b_L\log(1/y_L)
 -s\log(1/w)-\xi\log p-\xi(1-\nu(U)/w)+\log\Psi/q.} \tag{H}
\]
This handles arbitrary unequal depths, overlapping ancestor scopes but no double charging: every cross error belongs to its first separating node, and weighted entropies telescope. It extends Round23 partial quotient payoff to a recursively proposed architecture without any assertion of exact modules in the actual graph.

For w≥p^-D and final leaves of mass ≤w p^{-β/s}, fixed 0<β<1, L≥β log p/s. Thus if every node has cost h_A≤(1/Q−ε)H(c_A) for a fixed ε>0, (H) is impossible for all sufficiently late owners. This already excludes approximate bounded-arity chart hierarchies with arbitrary real interior stock as long as they attain this entropy depth and pay sufficiently low true cross errors. It forces a costly node BEFORE the ultra-tiny leaf threshold. It does NOT force a low-error hierarchy from H-freeness.

A second, related certificate: take nominal chart families with uniformly norm-Q and true discrepancy graph assigned at each first split. Choose actual independent sets of those error graphs independently per node and retain a label only when it passes each ancestor's test. Then every remaining physical pair has its nominal bit, and Jensen gives some actual surviving stock of mass ≥w exp(−Σ_A b_A h_A) if h_A costs a law avoiding both error signs (sum of their log-inclusion costs suffices). This pays arbitrary-depth errors once in expected log retention, not by multiplying worst-case widths. Apply the chart mass obstruction of afb64d0 to surviving real charts. This is independent of the entropy chain above, but can be weaker when large inner modules have no uniform norm.

## 2. Concrete two-sign theorem for EVERY balanced binary partition tree

Choose actual U with w≥p^-D, atom bound a=μmax≤p^{-(1-o(1))/s}, stop actual binary subdivision at τ=w p^{-β/s}. While parent mass>τ, choose children with masses between 1/3 and 2/3 of parent (possible by greedy rounding to half, since a=o(τ)). Then leaf masses in [τ/3,τ], and
\[
 L=\beta\log p/s+O(1).
\]
Every path has at least d=floor(β log p/(s log3)) internal levels (each child at least 1/3 of parent). Let E_+(A) be actual bipartite graph of positive cross pairs, E_− actual bipartite graph of negative cross pairs. For a graph E on the physical labels define h(E,ρ)=min −Σρ_x log m_x over inclusion vectors m of true E-independent-set laws. With nominal anti or complete quotient respectively, h_A may be min{h(E_+,μ_A),h(E_−,μ_A)}. Quotient two-vertex entropy is exactly H(c_A), irrespective sign. Each bipartite error entropy ≤H(c_A) by the law choosing a whole child with probability its relative mass. In particular g_A=H(c_A)−min(h_+,h_−)≥0. From (H) with Q=1,
\[
 \sum_A b_A g_A\le s L+s\log(1/w)+\xi\log p+\xi=O(\log p).       (B)
\]
No k factor and no independence of actual child graphs are needed.

For either sign define normalized Hall defect δ_σ(A)=max_{S⊂A0} [μ_{A0}(S)−μ_{A1}(N_{Eσ}(S))]≥0. Real bipartite fractional max flow transports mass 1−δ with the two normalized shore capacities. The pair S and A1\N(S) is an actual independent set of error graph of sum normalized shore masses 1+δ (take maximizing S). Mix the baseline child law with this independent set with probability z=δ/8. If q_x is baseline inclusion c_i on child i, ratios to q_x are 1+z r_x, r_x=1_{x in chosen rectangle}/q_x−1 in [−1,2], E_{μ_A} r=δ. The inequality log(1+a)≥a−a² for |a|≤1/2 gives entropy improvement at least zδ−4z²=δ²/16. Hence
\[
 \delta_\sigma(A)^2\le16[H(c_A)-h(E_\sigma,\mu_A)]\le16g_A.
\]
Together with (B),
\[
 \boxed{\sum_A b_A(\delta_+(A)^2+\delta_-(A)^2)\le32[sL+s\log(1/w)+\xi\log p+\xi].}   \tag{C}
\]
This is a simultaneous *both sign* actual Hall statement (also applies to any choice of balanced subdivisions based on real core information).

Select K=floor(s^{-1/4}) distinct deterministic common depths among the first d with smallest expected sum of squared deficiencies under X~μ_U. Mean square per selected depth, averaged over selected depths, is O(s) by (C). For each real node and each sign fill the residual Hall coupling arbitrarily to a FULL joint law with exact normalized child marginals, and wrong sign probability≤δ. Use transposed coupling if X falls in child1. Sample X ONCE, and for each selected ancestor use the sign kernels conditional on this same actual X to choose one actual partner of each sign in the opposite child. The expected total wrong signs is ≤Σ E δ ≤O(K√s)=O(s^{1/4}) by Cauchy. Thus with probability 1−O(s^{1/4}) all signs from X are correct, and the 2K partners are actual DISTINCT labels (sibling scopes on a path are disjoint, and the two partners at one level have different bits on success).
 
For any selected ancestor and chosen child, each partner before global success conditioning has exactly normalized μ on the opposite child. Conditioning on the full path may bias it; conditioning on the overall successful event changes the whole law by total variation O(s^{1/4}), not an assertion of independent or exact individual posteriors after conditioning. The construction provides a common physical signed center and paired near-marginal transports at an unbounded number of hierarchical destinations, regardless of depth, in the hard window too. It does NOT prescribe signs BETWEEN partners.


**Shallow-depth strengthening.** Take β=√t (instead of fixed β); β/s→∞, atom rounding valid and depth ≫log p. Then RHS (C) is O(√t log p) on p-wide U. Among the first m=floor(c log p) common depths for fixed c>0, mean squared deficiency O(√t). Select K=floor(t^-1/8) such depths, simultaneous wrong-sign probability O(t^1/8). If w≥p^-D with D<1 and c log3<1−D, every sibling stock used has mass ≥w3^(-m−1)≫y, even though no conditional row width asserted. Any fixed old negative guards may also be avoided with additional probability O(K |guards| (y+a)/w) since each unconditional partner marginal on U has density at most 2 times μ_U (sides may be unbalanced; exact global marginal only if equal). The successful joint law does not allow choosing these guards from its own outcome without further proof.

At a good shallow node, either sign's h(E) close to H(c) implies every real vertex cover of E has relative μ-mass bounded below by an absolute positive constant: mix its actual independent complement with the baseline side law, cost ≤h_bin(δ_cover)+δ_cover log3. In particular for positive errors actual weighted fractional matching across the cut has constant total (normalized μ_A capacities). Two independent actual flow edges have endpoints with marginals bounded by a constant times μ_A, so collision or ANY additional true positive edge (including within a shore) has probability O((y+a)/μ(A)). Weighted Turán on compatible flow edges supplies a literal induced positive matching Ω(μ(A)/(y+a)). This yields wide real matching witnesses on many shallow scopes, not a simultaneous prescribed arbitrary H.

Even stronger broad cut gate (no hierarchy needed): if B,C have old masses≥b>0, and a real positive or negative Hall failure has normalized deficiency δ, it has an actual homogeneous cross rectangle of both shore masses≥bδ. Original same-sign rank addition and rank floor give 2e^-ξ(bδ)^t≤1; hence δ≤b^-1 exp((ξ−log2)/t). On a locally selected T with true 2s rank inheritance the analogous relative gate is δ≤b^-1 2^{-1/(2s)}. This explains why broad cuts have enormous literal transports without ensuring width in each row.

## 3. Rank-relative payment inside the hierarchy (ent, independently audited)

One may use a stronger true stable-packet composition than raw error graph entropy. For a binary split with priors ρ_i=μ conditioned on child i and fractions c_i, choose actual LOCAL optimum stable weights u_i and matched stable packet laws m_i(x)=ρ_i(x)/u_i(x); both packets drawn independently. Baseline inclusion m_x=m_i(x). For every realized genuine positive cross error, delete the endpoint with smaller c_i u_i(x); take union of deletions. The relative inclusion loss θ_x=Pr(x deleted)/m_x lies in [0,1] and obeys exactly
\[
 \sum_x \rho_x\theta_x\le E_+=\sum_{xy\ \mathrm{cross\ edge}}
 \frac{\rho_x\rho_y}{\max(c_i u_i(x),c_j u_j(y))},
 \quad \rho=\mu_A .
\]
Indeed each cost is charged expected Pr(x and y selected) times min(c_i u_i,c_j u_j); actual packet independence across children gives the formula. Union deletion costs no more than sum of actual charges. For ε bounding E_+ with 0<ε≤1/2, mix the repaired actual stable law with probability ε of choosing just one child packet uniformly. Inclusion relative to m_x now at least (1−ε)(1−θ_x)+ε/2. Convexity of −log in θ and endpoints give average entropy loss ≤F(ε)=ε[1+log(2/ε)]. Zero error handled by the actual union law. If ε>1/2 do not use this bound, use raw h_+ instead.

The exact entropy dual D_s(A,ρ)=H(ρ)+max_{m∈STAB(A)} E_ρ log m follows from matched KKT and log-sum. Thus
\[
 D_s(A,\rho)\ge H(c)+\sum c_i D_s(A_i,\rho_i)-F(\epsilon).
\]
For clique entropy the true restriction gives at least local weighted sum. Dual using actual nonedges yields same combined parent lower bound with E_− using local clique weights, and can take min of the two rank payments and the earlier raw h_±. This prices rank witnesses, not a fictional small vertex cover of all errors.

Original weight transfer without a hidden local gauge change: since local matched packets are genuine, Σ ρ_i(x) u_x/u_i(x)≤1 by original feasibility. Labels with u_i(x)<p^{-L_0}u_x have conditional child mass≤p^{-L_0}. Delete those labels from baseline child packets (actual expected relative loss ≤p^{-L_0} across both children). On remaining cross pairs use c_i≥1/3 to bound additional loss by
\[
 \epsilon\le p^{-L_0}+3p^{L_0}\sum_{\mathrm{cross\ edge}}\frac{\rho_x\rho_y}{\max(u_x,u_y)}.
\]
Backup packet law is the original untrimmed actual local law so all inclusions survive the entropy proof. Same for v and nonedges. Thus any true recursively proposed structure with sufficiently small rank-weighted directional error energy pays the hierarchy even if plain discrepancy graph contains a large matching; no inference from raw density to tiny deletion. What is missing: derive this actual error-energy bound from arbitrary H-freeness, or handle the both-sign costly nodes.

## 4. Inverse obstruction: exact exterior profiles must be enormously numerous

For disjoint physical A,B with masses≥b>0, an exact exterior-profile class C⊂A has a common row to B. One sign class Bσ has mass≥b/2. Genuine sign-rank addition yields Rσ(C)≤1−e^-ξ(b/2)^t=O_b(t). Thus
\[
 \mu(C)\le (C_b t)^{1/t}.                                      \tag{P}
\]
Consequently the conditional profile Shannon entropy on A is at least (log(1/t)−O_b(1))/t, not a constant finite palette. The same holds after removing a COMMON exceptional stock o(1) from B. Not valid for separate per-row exceptions.

A true bounded-arity finite-state rooted decomposition whose subtree has ≤K identical exterior row classes cannot occur on a broad normalized owner. Greedily descend a heavy child until one subtree has mass bounded above and below by constants (bounded attachment gadgets carry negligible old atom mass). Its exterior is broad; (P) forces K≥exp(Ω(log(1/t)/t)). Literal Round25 recursion has just two subtree-exterior states (terminal, donor). More generally if a bounded number m of genuine external domains cover B and all source traces in C are nested by inclusion in EACH domain, choose largest trace per domain. Their union has old mass≤m/p. Pool r=floor(bp/(2m)) such chain classes: entire union is anticomplete to ≥b/2 of B. Hence ≥μ(A)r(C_b t)^(-1/t) combined chain classes needed. By Dilworth per domain, product of poset widths must be at least that large. This is a true obstacle to finite-state/nested recursive descriptions, even with arbitrary source-to-domain role assignments. One thin positive domain with all remaining rows uncontrolled does not suffice.

If exterior row profiles are allegedly determined by one of K states and bits to L fixed real guards, conditional entropy of each sparse-positive guard bit on A is at most h_bin(y/b) for small y. Thus log K+L h_bin(y/b)≥(log1/t−O_b(1))/t. Adaptive variant: follow deterministic all-zero path; its L queried physical guards together touch old μ≤Ly, so μ(A)−Ly all land on one leaf. If leaf+one of K states determines outside row then μ(A)−Ly≤K(C_b t)^(1/t), forcing depth Ω(p) for K(C_b t)^(1/t)=o(1). This prevents pretending a small number of local guard queries specifies the full real exterior profile.

## 5. Exact limitation

Both signed Hall transports can have perfect marginals at all depths and STILL not prescribe inner pattern. For example take p hidden colors; within each color join all 2^D true fibers completely, each fiber arbitrary identically built H-free graph; different colors anticomplete. Partition by binary fiber prefixes. Across every balanced binary split, positive transport can match same colors, negative transport different colors, both marginals exact. All positive partners of a given center from distinct sibling fibers are mutually adjacent, so arbitrary prescribed signs among them are not forced. This is an actual union/join architecture, excluded by normalization (global primeness/rank), not EH counterexample. Sparse raw Hall flows can also be supported on a single matching. Uncapacitated Hall is a true certificate of marginals, not a lower bound on conditional contact width.

The missing step is to show that under the full optimized H-free constraints, high true cross-entropy at many levels either forces prescribed mixed roles on one physical core or yields a profitable rank decomposition, rather than uncontrolled correlations. Do not equate transport marginals with global induced compatibility.
