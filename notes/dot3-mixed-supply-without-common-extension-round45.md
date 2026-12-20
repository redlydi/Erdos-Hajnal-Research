# Literal arbitrary-arity obstruction to converting mixed supply into mixed extension

**A hypothesis test, not a normalized counterexample or a counterexample to EH.** On the same actual heavy/light partition one has simultaneous wide mixed supply to every specified probe family in the sense of the audited entropy gate, and every proper word on real Cartesian products. Nonetheless no donor gives the prescribed full word. This works even inside true \(C_5\)-, \(C_6\)-, prism-, and \(K_{h+1}\)-free graphs for any fixed \(h\ge2\).

## 1. Physical graph

Let r run over primes (prime powers also work), choose a nondegenerate alternating form on the four-dimensional vector space over \(\mathbb F_r\), and use its one-dimensional subspaces as points and its totally isotropic two-dimensional subspaces as lines. Write \(N=(r+1)(r^2+1)\); there are N points and N lines, and each point and line has r+1 incidences. The point count is \((r^4-1)/(r-1)\); each fixed point has r+1 isotropic lines through it by its two-dimensional perpendicular quotient, so incidence counting gives the line count. Two distinct points lie on at most one line. There is no Berge triangle of three points and THREE different lines: three mutually perpendicular points span a totally isotropic subspace of dimension at most two and hence their span is one line.

In heavy P, put h port labels for each line, forming a genuine \(K_h\); different lines have no port-port edges. The light points L are stable. Independently for each incident line-point pair, choose a uniform proper subset of the h ports, and join the point literally to those ports only. A nonincident point has no contact to that line. Independently clone labels as stable true twin sets if desired. Contemplate the original prior with total masses \(\mu(P)=\mu(L)=1/2\), each line port of mass \(1/(2hN)\) and each point of mass \(1/(2N)\) before splitting its clones. Clones have equal weights within a label and light atoms can be made strictly smaller than all heavy ones. Both maximum atoms can be made as tiny as desired. For every choice of port words original positive regularized degree is \(O((r+1)/N)\); after the probabilistic choices below it is also \(\Omega_h((r+1)/N)\), so p is comparable to \(r^2\).

Each line supplies a real Cartesian \(K_h\)-product: one actual stable clone bank per port, all cross bits true. Each fixed word except all-positive occurs around any such actual core in the original L pool, even on a positive constant fraction (depending on h) of the r+1 incident point labels, with probability tending to one uniformly over lines. This is a fixed finite union bound per line and Chernoff with expectation \(\Theta_h(r)\). Thus every proper-coordinate projection is full. **The all-positive word is missing for EVERY choice of the h actual port representatives**, because point adjacency is a proper mask. Positive witnesses for separate roles and all proper projections are not joint witnesses.

In a putative induced C5 or C6 every original line clique can contribute at most two ports, and if two then consecutive. A cycle using two light vertices would have them joined through two different lines, impossible; a cycle using three light vertices would have length 6, alternate with three ports, and make a forbidden Berge triangle. Zero or one light vertex cannot give such a cycle. Clones cannot create a new induced cycle of length ≥5, because any two false twins in the cycle would give a chord or duplicate two-neighbor pattern possible only in a 4-cycle. A base triangle has ≥2 ports of a unique line, and at most one point. Two triangles of a prism in different lines cannot have three vertex-disjoint joining edges: every such edge uses one of their at most two point vertices. In the SAME line their ≥4 ports have a clique, impossible in an induced prism. False twin labels cannot both lie in an induced prism (check its two triangles and the distinct unique opposite neighbors), so this survives cloning. Finally a clique of order \(h+1\) would use all ports of a line plus a point, but that word is absent.

## 2. Simultaneous mix for all broad probe families

For fixed \(\varepsilon,C>0\), let \(k^2=o(r)\). Every family of at most k genuine light subsets, each of actual mass at least \(1/(Ck)\), has a COMMON set of heavy rows of mass ≥\((1-\varepsilon)/2\) for all sufficiently large r, on which each signed literal degree into each target is at least respectively
\[
 c_{h,C,\varepsilon}\,\frac{r+1}{Nk^2},
 \qquad 1/(2Ck).                                             \tag{D}
\]
The fortiori this meets the original mixed-gate thresholds \(p^{-2K}/(C_0k)\) for fixed \(K>1\) and \(k=p^{o(1)}\), even when measured against arbitrary \(u_x,v_x\le1\). These inequalities are on the same labels, not expected outcomes once the graph is fixed.

Let \(B\) denote the line-point incidence matrix and \(A\) the point collinearity adjacency. Then \(B^\top B=(r+1)I+A\). Counting common perpendicular neighbors gives
\(A^2=(r^2-1)I-2A+(r+1)J\), \(J\) all ones. For distinct points at most r+1 points lie in their common perpendicular 2-space, with both endpoints to remove exactly when collinear, so the off-diagonal entries are exactly \(r-1\) or \(r+1\); the diagonal is \(r(r+1)\) as required. Thus nonconstant squared singular values of B are at most \(2r\). For any subset S of coarse points,
\[
  \sum_{\text{lines }j}\left(|S\cap j|-(r+1)|S|/N\right)^2
                  \le 2r|S|.
\]
If \(|S|\ge cN/k\), the fraction of lines with less than half its mean is \(O(k/r)=o(1/k)\). For any fixed such S and every other line, in every named port the random number of selected incidences into \(S\cap j\) is a binomial of fixed positive success probability (depending only on h), so it fails its fixed-fraction mean lower bound with probability at most \(h e^{-\Omega_h(r/k)}\) over that line. Distinct lines' masks are independent. If at least \(\eta N/k\) lines fail for some qualifying S (fixed small \(\eta>0\)), then choosing S and those lines has probability at most
\(\exp(O(N)-\Omega_{h,\eta}(Nr/k^2))=o(1)\), even after enumerating all point subsets and all line subsets. Together with the spectral bad fraction this fixes ONE collection of masks working for all such S, and also the proper words from §1.

For a real target of relative light mass \(\theta\ge 2/(Ck)\), let \(z_\ell\in[0,1]\) be its retained fraction of the actual point clone bank at \(\ell\). Its mean is \(\theta\), whence \(|\{z_\ell\ge\theta/2\}|\ge\theta N/2\). Use that coarse S in the uniform property. Each successful line-port gets actual positive mass at least a constant times \((r+1)\theta^2/N\) into the target. Its negative mass is at least \(\theta/2-(r+1)/(2N)\ge\theta/4\) for large r, irrespective of how clone subsets were selected. The exceptional line fraction ≤\((2\eta)/k\) can be made as small as needed; union over at most k targets keeps the SAME heavy stock claimed in (D). In particular no same-row choice or proof of separate dense marginals was at fault.


### Exact proper marginals are possible even at the sparse rates

There is a stronger variant of the construction (the two accuracy claims below refer to this variant). Put \(d=(r+1)/N\), reserve conditional light mass \(\varepsilon_0=9Nd^2=O(1/r)\), and let geometric points have total conditional light mass \(1-\varepsilon_0\). At each incidence choose exactly ONE of h ports uniformly. This still gives the uniform degree proof of §2 on the geometric portion. For each line j, write \(g_{ji}\) for the conditional light mass of geometric points with local singleton word i; \(\sum_i g_{ji}=(1-\varepsilon_0)d\), and all \(g_{ji}>0\) for the choices guaranteed above. Put \(\vartheta_i=(1+8d)g_{ji}\), \(z_j=\prod_i\vartheta_i\), and define the desired complete law of the actual trace at this line by
\[
  \rho_j(S)=\prod_{i\in S}\vartheta_i\prod_{i\notin S}(1-\vartheta_i)
                    -(-1)^{h-|S|}z_j .
\]
This is a nonnegative law because the all-positive product term is the smallest; it vanishes exactly at the all-positive mask. On every proper coordinate projection the parity term cancels, so the resulting proper marginals are EXACT products of the ordinary Bernoulli laws. Since \(\sum_i\vartheta_i\le2d\) and \(h\ge2\), \(\rho_j(\{i\})\ge(1-4d)\vartheta_i\ge g_{ji}\) for small d. For each nonempty proper word add actual private light labels adjacent only to that line, carrying the required surplus \(\rho_j(S)\) minus the existing geometric word mass. Their total conditional light accounting for each line is at most \(\sum_i\vartheta_i-(1-\varepsilon_0)d\le8d^2\), since nonempty probability is bounded by the sum of its marginals. Thus \(\varepsilon_0\) suffices for ALL lines; fill unused mass with an isolated label. Every donor private to another line contributes literally to the empty word, so the complete law is exactly \(\rho_j\) on the WHOLE physical light stock.

Private labels have incidence to only one line, hence create no incidence circuits in the earlier cycle test; the prism and clique arguments are unchanged. The original maximum positive degree remains \(O(d)\). The geometric contribution to any target of relative width \(\Theta(1/k)\) is at least half the target's mass since \(\varepsilon_0=O(1/r)\) and \(k^2=o(r)\). Thus the original uniform all-target proof applies with constants relaxed, even to arbitrary subsets of tiny actual clone atoms. This variant disproves a same-label inference even from ALL lower-order joint moments, not just full support of proper projections.


**A genuinely mixed missing word.** If h≥3, choose the omitted word \(W=[h]\setminus\{h\}\) and relabel each line's port with the maximum \(\vartheta_i\) as h. The all-positive word is now allowed. In the product Bernoulli law Q this W has minimum probability among words of its parity: reducing the number of positive bits increases probability when every \(\vartheta_i<1/2\), and among (h−1)-positive words the minimum is attained by omitting the largest rate. Set \(\rho(S)=Q(S)-(-1)^{|W|-|S|}Q(W)\). This is nonnegative, omits W (and possibly other same-parity tied minima), and has every proper coordinate marginal exact. Make the geometric singleton counts uniformly at least a constant times \(r/h\) by the same Chernoff event. Since Q(W)=O_h(d^{h-1})=O_h(d^2), the singleton surplus remains nonnegative with \(\vartheta_i=(1+C_hd)g_{ji}\) for a sufficiently large fixed \(C_h\); the private mass reserve is \(O_h(Nd^2)\). The finite geometry and wide-probe proofs are unchanged. This signed variant no longer claims \(K_{h+1}\) exclusion; the \(C_5,C_6\), prism exclusions remain exact.

For the all-positive missing word the honest independent product approximation is already extremely close: \(\chi^2(\rho_j\|Q_j)=\prod_i\vartheta_i/(1-\vartheta_i)=\Theta_h(d^h)\), by summing the square of the constant parity correction divided by each product mass. So \(D_{\mathrm{KL}}(\rho_j\|Q_j)\le\chi^2\) is at most that order although the wanted word never occurs. In general \(D_{\mathrm{KL}}(P\|Q)<-\log(1-Q(W))\) suffices to refute a missing word, by data processing to the two-event test \(\{W,W^c\}\); equality is attainable by \(Q|W^c\) without lower-marginal constraints. An \(o(1)\) information error does not suffice in this sparse regime.

## 3. Where the full optimizer fails

L is an actual stable stock of mass 1/2. For any feasible original stable/clique weights u,v, \(\sum_{z\in L}u_zv_z\le\sum_{z\in L}u_z\le1\). The owner pointwise floor \(u_zv_z\ge K_0\mu_z^s\), \(K_0=e^{-\xi}p^{-\xi}\), would instead imply
\[
 1\ge K_0\sum_{z\in L}\mu_z^s\ge (K_0/2)\mu_{\max}^{s-1},
\]
impossible under \(\mu_{\max}\le p^{-(1-o(1))/s}\), \(s,\xi\to0\). Thus the fixture falsifies the inference from literal sparse mixed supply plus ALL proper words plus exact products, and pinpoints why the ORIGINAL optimizer must enter any repair. It does NOT falsify the stronger hypothesis of that optimizer, nor the entropy branching theorem.

No Lean compilation. The graph and probability argument are finite and fully specified.

