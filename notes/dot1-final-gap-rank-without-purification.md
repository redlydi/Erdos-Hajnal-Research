# General Erdős–Hajnal: rank without bank purification

**PARTIAL / OPEN.** A new rank-only transfer and a forced mixed-root estimate are proved below and then combined with a proper-pattern quotient. This does not derive sufficient banks from arbitrary induced-\(H\)-freeness. No Lean certificate.

Audited read-only inputs: Dot-1 9bb923e, Dot-2 f9b3246, Dot-3 209d8fe, Astra 5ef1c8c. Throughout, graphs are finite, induced subgraphs are understood, \(A=\alpha(G)\), \(W=\omega(G)\), \(P=AW\), and \(0<c\le1\). Whenever criticality is invoked it means \(P<n^c\) and \(P(U)\ge |U|^c\) for each nonempty proper induced \(U\). Least order among all \(H\)-free violations implies this. We do not assume any inequality on a cell normalized by the ambient size without deriving it.

## A. Rank growth without one common physical deletion

Let disjoint proper physical banks \(B_i\) have sizes \(m_i\), and let \(F\) be their intended signed template. A wrong pair is an edge for an intended zero or a nonedge for an intended one; its full physical density is \(\delta_{ij}\), normalized by \(m_im_j\).

Choose integer budgets \(d_i^-,d_i^+\ge0\), \(d_i^-+d_i^+<m_i\). Write \(a_i\) for the least stable rank over subsets of \(B_i\) of size at least \(m_i-d_i^-\); define \(b_i\) dually for clique rank and \(d_i^+\). Then
\[
a_i b_i\ge (m_i-d_i^--d_i^+)^c. \tag{1}
\]
Indeed the two minimizing subsets intersect in at least the displayed size, and criticality applies to the actual intersection. Greedily pack disjoint stable \(a_i\)-sets until more than \(d_i^-\) labels have been covered; whenever at most \(d_i^-\) have been used another set exists. A uniform packet contains each label with probability at most \(a_i/(d_i^-+1)\); the clique analogue costs \(d_i^++1\).

For every stable set \(S\) of \(F\), draw these real stable packets independently by bank. Set \(K=\sum_{i\in S}a_i\), \(\eta_i^-=(d_i^-+1)/m_i\) and \(Q=\sum_{\{i,j\}\subseteq S}\delta_{ij}a_i a_j/(\eta_i^-\eta_j^-)\). The expected number of actual edges in the selected packet union is at most \(Q\); there are no within-packet edges. The local-minimum priority proof of Caro--Wei (each vertex survives with probability \(1/(1+d)\)) and Jensen give
\[
 A\ge \frac{K^2}{K+2Q},\qquad
 A\ge \sum_{i\in S}\frac{a_i}{1+\sum_{j\in S\setminus i}\delta_{ij}a_j/(\eta_i^-\eta_j^-)}. \tag{2}
\]
For the second bound, apply Jensen separately to the degree of a uniformly chosen member of each packet under the independent packet draws. Complement for clique sets of \(F\) with \(b_i,\eta_i^+\). All witnesses survive in the original graph; no edge edit is used. Nor is there a claim that the witnesses for the two colors, or for different subsets of \(F\), must coincide.

If all minus and plus budgets have \(\eta_i^\pm\ge r\), and \(\epsilon_-\), \(\epsilon_+\) bound wrong densities for the two signs respectively (zero for a vacuous sign), define
\[
 \kappa_-=\epsilon_- A/r^2,\qquad \kappa_+=\epsilon_+ W/r^2.
\]
If both \(\kappa_\pm<1\), then (2) gives \(K\le A/(1-\kappa_-)\) for every \(S\): \(2Q\le(\epsilon_-/r^2)K^2\). The dual holds for clique sets. If \(F\) has \(W_q\) (normalized stable/clique weights imply \(\sum_i(a_i b_i)^q\le1\)), the actual rank pays
\[
 P^q\ge [(1-\kappa_-)(1-\kappa_+)]^q \sum_i (a_i b_i)^q. \tag{3}
\]
There is also a nonuniform variant without \(\kappa<1\): replace \(a_i,b_i\) by their values divided by the corresponding bank denominators in (2) taken over *all* same-sign partners, then apply \(W_q\). For any parent \(U\) the same proofs use its actual \(A_U,W_U\), its own packet banks, and the same local \(\delta_{ij}\). This is rank gain, not a simultaneous vertex cover.

For \(m_i\asymp n^\alpha\), \(k\asymp n^\beta\), \(0<\alpha<1\), \(\alpha+\beta\le1\), use \(r=1/4,\ d_i^\pm=\lfloor m_i/4\rfloor\). If \(A\le n^{a_*}\), \(W\le n^{w_*}\) and \(\epsilon_\pm\le n^{-\gamma_\pm}\), it suffices that
\[
\gamma_->a_*,\quad\gamma_+>w_*,\quad \beta>cq(1-\alpha). \tag{4}
\]
Absent a better bound, \(a_*=w_*=c\) works individually; a vacuous sign needs no condition. In particular there is **no factor \(k\)** in the critical density scale when one uses the whole-witness bound (2). For an explicit constant margin, if \(\kappa_\pm\le\eta<1\), a sufficient normalized score is \(\sum_i[(m_i-d_i^--d_i^+)/n]^{cq}>(1-\eta)^{-2q}\). This changes the admissible exponent with a known \(q\), without pretending that arbitrary \(H\)-free templates have such a known \(q\).

### Dot-3 insertion with no local upper-rank premise

A coarse bank \(B_i=B_{i,3}\sqcup B_{i,4}\) can contain both of Dot-3's shores. Use only a **fixed real core and a saturated** second role: for each genuine first-role edge \(e\), \(C_{i,3}(e),C_{i,4}(e)\) are actually anticomplete if there is no completion. For any law on those first edges set
\[
L_i(D)=\min_{\substack{d_3,d_4\in\mathbb Z_{\ge0}\\d_3+d_4\le D}}
\mathbb E_e\big[(|C_{i,3}(e)|-d_3)_+^c+(|C_{i,4}(e)|-d_4)_+^c\big].
\]
The product \(a_i b_i\) in (3) is at least the maximum of (1)'s right side and \(L_i(d_i^-+d_i^+)\). Proof: intersect the two rank-minimizing subsets and both true cells; the resulting two stable ranks add and the clique rank of their union dominates each. Apply criticality to each nonempty cell after the intersection. This holds pointwise in \(e\) for the *same law* and thus after averaging. Separate tails suffice without a joint tail claim. For example, on two size-\(m\) shores with \(\Pr(|C_{i,j}|\ge tm)\ge p_j\), \(D\le tm/2\) buys \(L_i(D)\ge(p_3+p_4)(tm/2)^c\). To replace this by literal clean banks, a single union cover with per-shore charge \(d_i\) must give the old strict score \(\sum_i((m_i-d_i)/n)^{cq}>1\). Support-only absence of an edge, different cores treated as one, or an edge-deletion count cannot be used here.

One can amplify Dot-3’s evaluation without treating separate successful positions as independent. In the same saturated fixed-core system draw \(r\) iid real first-role edges from one law, let \(U\) be the union of their \(C_3\) and \(V\) the intersection of their \(C_4\). Then \(U,V\) are genuinely anticomplete: for each \(u\in U\), its witnessing first edge also witnesses every \(v\in V\). Suppose the two banks have width \(m\), all first-shore label probabilities are at least \(\tau\), all second-shore probabilities \(p_v\ge p_0>0\), and distinct second-shore codegrees satisfy \(p_{vw}\le(1+\eta)p_vp_w\). With \(\mu=\sum_{v\in B_4}p_v^r\) the actual second moment gives \(\mathbb E|V|^2\le(1+\eta)^r\mu^2+\mu\). Hölder therefore lower-bounds \(\mathbb E|V|^c\) by \(\mu^c[(1+\eta)^r+1/\mu]^{-(1-c)}\); the first shore contributes at least \(m^c[1-(1-\tau)^r]\) by \(z^c\ge z\). Relative efficiency \(P(B_3\cup B_4)/m^c\) in the least violation is at least the sum of these two normalized moment bounds. This can approach 2 while a single first edge has small average first-shore mass, when \(r\tau\to\infty\), \(r(c+\eta)\to0\) and \(\mu\to\infty\) (for fixed \(p_0\), for example, require \(r=o(\log m)\)). The same intersections can be priced against local physical trims as in \(L_i\). No source of the required codegrees from unrestricted \(H\)-freeness is claimed.

## B. A mixed-root lower bound forced by rank criticality

For one proper bank \(B\) of size \(m=yn\), let \(0<\theta<1/2\) and let \(X\) be outside vertices of \(B\)-degree \(<\theta m\), \(M\) those with degree in \([\theta m,(1-\theta)m]\). Define its outward density scale \(x_B=e(B,G\setminus B)/(mn)\), at most \(\Delta/n\). For any integer \(0\le d<m\), put \(r_B=(d+1)/m\) and \(u=A\theta/(2r_B)\). If \(u<1\), then
\[
 \frac{|M|}{n}\ \ge\
 (y(1-d/m))^c-y-\frac{x_B}{1-\theta}-\frac{u}{1-u}. \tag{5}
\]
The bound does not require independence of roots for different banks. To prove it, let \(I_X\) be a true maximum stable set in \(X\) of size \(a_X\), and sample the robust stable packet in \(B\) of size \(a_B\) as in A. Expected cross edges are at most \(a_X a_B\theta/r_B\), even without sampling in \(X\). On the resulting union \(K=a_X+a_B\), (2) and \(4a_Xa_B\le K^2\) give \(K\le A/(1-u)\); the inequality remains valid if \(X\) is empty. We have \(W a_X\ge |X|^c\) and \(W a_B\ge(m-d)^c\), by the respective actual induced witnesses and independent heredity in each proper set. Thus \((|X|/n)^c+((m-d)/n)^c\le 1/(1-u)\). Use \(z^c\ge z\) on \([0,1]\) and charge the high-degree class by \(nx_B/(1-\theta)\). For \(d=\lfloor m/4\rfloor\), a useful asymptotic case is \(y=o(1)\), \(x_B=o(y^c)\), and \(A\theta=o(y^c)\); then \(|M|/n\ge (1-o(1))(3y/4)^c\). Complement gives the symmetric bound using low outward nonedge density and \(W\). This estimate can be vacuous on a polynomially narrow bank if \(x_B\ge y^c\); that regime is not discarded.

## C. A certified quotient of a proper forbidden pattern

Let \(w\in H\), \(J=H-w\), and suppose \(J\) is a proper pattern with independent product exponent \(\delta_J>0\). For arbitrary \(J\), the class of \(J\)-free quotients need not be substitution closed. A valid fixed choice is \(q=4/\delta_J+2\), from the elementary hereditary bound in the previous rank-growth note. When \(J\) is prime, one can take the sharp transfer pin \(q=1/\delta_J\): the \(J\)-free class is substitution closed, so every induced subgraph of every lexicographic power of the quotient has that exponent. Tensor feasible stable/clique weights across powers; the product of the weights is constant on a coordinate-type class. Applying its \(P\)-bound and optimizing the type proportions as \((a_i b_i)^{1/\delta_J}/\sum_j(a_j b_j)^{1/\delta_J}\) gives \(\sum(a_i b_i)^{1/\delta_J}\le1\) by the multinomial asymptotic. Zero products may be omitted. This argument needs a genuinely known proper-pattern exponent, as in a hypothetical minimum-order unresolved target, not an exponent for the original \(H\).

For a single actual vertex \(v\), mark banks outside \(v\) where it has both at least \(\theta m_i\) neighbors and at least \(\theta m_i\) nonneighbors. If
\[
\max_{|T|=|J|}\ \sum_{\{i,j\}\subseteq T}\delta_{ij}/\theta^2<1, \tag{6}
\]
the intended template restricted to these marked banks is induced-\(J\)-free. Otherwise use a copy of \(J\) on its distinct indices; in each bank independently draw one label of the prescribed trace to this **same** \(v\). Every such trace has at least \(\theta m_i\) actual vertices, and the union bound on their genuine cross errors shows that one draw realizes \(H\). There is no claim of independence of the cross errors.

Apply (3) to the marked banks *for each root*, and then average. If \(\sigma_i=\Pr_v(i\text{ marked})\), sufficient quantitative closure in a least violator is
\[
 [(1-\kappa_-)(1-\kappa_+)]^q
 \sum_i \sigma_i\,\Big(\frac{m_i-d_i^--d_i^+}{n}\Big)^{cq}>1. \tag{7}
\]
This shares no physical labels across roots inside any one lift. For nearly equal polynomial narrow banks, take \(\sigma_i\gtrsim (m_i/n)^c\) from (5). For example, if \(x_{B_i}=O(n^{-\xi})\), \(\theta=n^{-v_*}\), both wrong densities \(\le n^{-\gamma}\), and \(A\le n^{a_*},\,W\le n^{w_*}\), one sufficient joint exponent system is
\[
 \xi>c(1-\alpha),\quad v_*>a_*+c(1-\alpha),\quad
 \gamma>\max\{2v_*,a_*,w_*\},\quad
 \beta>c(q+1)(1-\alpha),\quad \alpha+\beta\le1. \tag{8}
\]
The exponents in (4), (7) and (8) are fixed; hence a uniform extraction with these constants for every putative least violation would give \(\max(\alpha,\omega)\ge n^{c/2}\) (a finite cutoff can be absorbed by shrinking \(c\)). It would not give the conclusion if \(c\to0\) with \(n\).

## D. Dot-2 and Dot-3 handoff; origin of the remaining gap

* Dot-2 alternative to a global cleaning: return disjoint actual banks and the two locally normalized wrong-density matrices. Either certify \(W_q\) by a known proper pattern or give banks with enough mixed roots satisfying (6). In the former case (4) is enough; in the latter (7) is the target, with (8) a concrete instance. Fixed \(k\), or an unspecified \(x^{\omega(1)}\) bound when \(x=n^{-o(1)}\), cannot be substituted for these numbers: e.g. \(x=1/\log n,\ \epsilon=e^{-\sqrt{\log n}}\) has this property but \(\epsilon n^a\to\infty\) for every fixed \(a>0\).
* Dot-3 alternative to a cut certificate: return one actual first-edge law per coarse bank at the same designated core, saturated second-role edges, and lower bounds on the displayed \(L_i(D)\). The rank sum then uses \(\max\{(m_i-D)^c,L_i(D)\}^q\) even if literal cover costs are large. Alternatively deliver a joint vertex cover, not edge edits, with budget yielding the old strict score. Multiple narrow cells are paid at their own widths.
* Astra's induced paths use actual stable witness packs, a compatible common selection for subdivisions, and support with small independent rank. Those facts alone give neither a same-root bank template satisfying (6)--(7) nor the two-sign rank-witness cost. Suppressing paths would not be an induced embedding.

**Central missing estimate.** From this one fixed forbidden \(H\) and smallest-violation inheritance, force one physical family with a weighted score (7) above one (or the known-quotient variant (3)), including a proof of the required cost at its actual rank scale. Equivalently, if those costs are too large, force useful rank on different scopes with a common amortized certificate; see the companion note. No deduction of these input parameters is claimed from F-free density regularity, isolated common roots, or fixed-system \(x^{\omega(1)}\) savings.

Verification: see the accompanying exact six-vertex enumeration and finite Hall-information checks. These are independent tests of the finite inequalities; the arguments above, not the tests, prove the stated lemmas.
