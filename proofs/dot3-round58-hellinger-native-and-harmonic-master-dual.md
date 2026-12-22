# Round 58 — Hellinger native payment and harmonic dual for rebuilding masters

**PARTIAL / OPEN.** A direct fixed-bank native criterion on one actual pair and a finite rebuilding dual complementary to Dot-2 R47's logarithmic conditional-master dual. It removes the polynomial-density truncation needed for R47's overlap test, with no change of owner, banks, or original prices. The main unproved step is still forcing affordable master information/affinity on the prescribed cut from arbitrary fixed H and the full original optimizer.

Inputs: [Dot-2 R46 conditional master](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d708907f8f46511625340388bdfeae7f402b6bab/proofs/dot2-round46-fixed-bank-conditional-master-information.md), [R47 quadratic master and dual](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d708907f8f46511625340388bdfeae7f402b6bab/proofs/dot2-round47-quadratic-master-and-global-cold-shadow.md), [R47 common panel](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d708907f8f46511625340388bdfeae7f402b6bab/proofs/dot2-round47-common-panel-exact-native-and-rank-rebates.md), [Dot-3 R57](dot3-round57-effective-all-projection-congestion.md), latest Dot-1 R67 and Astra R38 handoffs. R47 explicitly rules out requiring low master information by thinning an arbitrary supplied weak forest-supported coupling. For that reason §3 below optimizes over NEW actual laws with the same exact unaries.

## 1. Direct affinity bound

Fix disjoint physical banks X,Y, input probabilities \(\sigma,\tau\), positive original consumed price \(w\) with every actual \(w\)-homogeneous witness of total weight at most one, and actual required sign e. Let \(E\subset X\times Y\) be any specified actual allowed relation of that sign on orientation \(w_x\ge w_y\), including all additional requirements already encoded on these two roles. Unit native \(m\) is the true finite maxflow on E with unaries \(\sigma,\tau\) and arc cap \(\sigma_x\tau_y/w_x\).

Take ANY actual sublaw \(b(K,x,y)\) of positive mass \(g\le1\) supported on real homogeneous masters \(K\subseteq X\), containing the actual \(x\), with \((x,y)\in E\). Assume \(b_X\le R\sigma,\ b_Y\le\tau,\ R\ge1\). (If an actual supplied master contains other labels, intersect it with X; the resulting subpacket is a valid master.) Let B be any probability on these actual homogeneous masters. Define the unnormalized affinity
\[
 a(B)=\sum_{K,y}\sqrt{b_{KY}(K,y)B_K\tau_y}.
\]
Then
\[
 \boxed{m\ge \frac{a(B)^2}{2R}.}\tag{58.1}
\]
This need not assume any pointwise product-density cap on \(b_{KY}\).

Proof. When \(b_{KY}>0\), put \(r(K,x,y)=B_K\tau_y b(x|K,y)\); at zero \(b_{KY}\) set \(r=0\). This is an auxiliary subprobability on true records, not an asserted law of independent actual endpoints. In particular \(\sum r\le1\) and \(\sum_{Kxy}\sqrt{b r}=a(B)\). Put \(p_x=\sum_{K\ni x}B_K\); original feasibility gives \(\sum_x w_x p_x\le1\). The projected auxiliary density satisfies \(r_{xy}\le p_x\tau_y\).

Choose one true minimizing native cut with removed unary sets and residual arc bill c; total unary bill u, so \(m=u+c\). Cut-hit b-mass is at most \(R u\), since both prescribed unaries are valid. Cauchy-Schwarz on the actual hit records gives affinity contribution at most \(\sqrt{R u}\), using total auxiliary r-mass at most one. For the residual records, project the affinity to actual x,y by Cauchy-Schwarz over K; the resulting upper bound is
\[
 \sum_{xy\ \mathrm{res}}\sqrt{b_{xy}p_x\tau_y}
 \le \sqrt{\sum_{xy\ \mathrm{res}}\frac{\sigma_x\tau_y}{w_x}}\,
      \sqrt{\sum_{xy\ \mathrm{res}}\frac{w_xp_xb_{xy}}{\sigma_x}}
 \le \sqrt{c R}.
\]
The second factor uses \(b_X\le R\sigma\) and the true old packet budget, not the number of labels in a master. All terms with zero prior are omitted. Summing and squaring \(a\le\sqrt{Ru}+\sqrt{Rc}\le\sqrt{2Rm}\) proves (58.1).

There is also a direct constructive version on the projected actual b: put \(F_{xy}=\min(b_{xy}/R,\sigma_x\tau_y/w_x)\) on E. Its unaries and arc caps are valid. Split actual records into the arcs where the first, respectively second, term is smaller. On the first use total r-mass≤1; on the second use the same old incidence calculation just used for the residual cut. This proves \(|F|\ge a(B)^2/(2R)\) as well. Thus the bound furnishes a genuine sublaw on the very supplied physical pairs, but does NOT assert it has polynomial mass unless affinity is polynomial. The need to rebuild in degenerate input examples remains.

## 2. Optimal independent master reference and information comparison

The best B is explicit:
\[
 a_*^2=\max_B a(B)^2
    =\sum_K \left(\sum_y\sqrt{b_{KY}(K,y)\tau_y}\right)^2.
 \tag{58.2}
\]
Indeed \(a(B)\) is a dot product of \(\sqrt B\) of Euclidean norm one and the vector in parentheses; choose B proportional to its squared coefficients. Hence superpolynomial native coldness forces this **conditional squared affinity** to be superpolynomial for EVERY actual homogeneous master assignment on any supplied allowed law. This is stronger than only prohibiting a polynomial pointwise density truncation.

Normalize the actual law \(P=b/g\), and write its master and receiver marginals \(P_K,P_Y\). Since \(\tau\ge gP_Y\), we have the exact lower bound
\[
 m\ge \frac{g^2}{2R}
       \sum_K P_K(K)\left(\sum_y\sqrt{P(y|K)P_Y(y)}\right)^2
   \ge \frac{g^2}{2R}e^{-I_P(K;Y)}. \tag{58.3}
\]
For the last inequality, for each K Jensen gives
\(\sum_y\sqrt{P(y|K)P_Y(y)}\ge e^{-D(P(\cdot|K)\|P_Y)/2}\);
apply Jensen again to the average of its square. The actual information is on the original supplied normalized law BEFORE deleting a minimizing cut. Thus (58.3) improves the constant in the R46/R47 conditional information criterion and does not have to re-evaluate the information after an unknown survival operation.

For a polynomial mass law, polynomial squared affinity suffices even if KL itself is extremely large due to rare events. Conversely superpoly coldness forces the affinity itself small. The bound is compatible with the sharp quadratic small-g examples in R47 (no linear-in-g general bound follows in the original normalized-information setting).

## 3. Exact harmonic dual for rebuilding (not thinning)

Assume at least one actual law on E has exact unaries \(\sigma,\tau\); discard zero-prior labels. Now permit rebuilding a wholly new such law, with an actual homogeneous master containing x. Let \(\mathcal Q\) be the finite probability polytope of all these joint master-x-y distributions with the two exact unaries. Singletons ensure it is nonempty. Let
\[
 A=\max_{Q\in\mathcal Q,\ B\ \mathrm{prob}}
      \sum_{K,y}\sqrt{Q_{KY}(K,y)B_K\tau_y}.
\]
Then positive \(A\le1\) and \(m\ge A^2/2\), with an actual rebuilt paid sublaw by §1. More precisely,
\[
 \boxed{
 A^2=\inf_{f,g:\ f_x+g_y>0\ \forall(x,y)\in E}
 \left(\mathbb E_\sigma f+\mathbb E_\tau g\right)
 \max_{K\ \mathrm{homog}}
      \sum_{y:K\cap E_y\ne\varnothing}
          \frac{\tau_y}{\min_{x\in K\cap E_y}(f_x+g_y)}
 .}\tag{58.4}
\]
Here \(E_y=\{x:(x,y)\in E\}\), and f,g are finite real endpoint potentials, not necessarily nonnegative separately. Only their sums on actual eligible arcs are required positive. There is no condition on their sums on wrong-sign pairs. The max can omit empty masters.

Proof. Ignore (K,y) with no eligible x; they always have Q_KY=0. For the others introduce positive variables \(t_{Ky}\). For nonnegative \(a,b\), \(\sqrt{ab}=\inf_{t>0}(ta+b/t)/2\), including limits at a=0 or b=0. Compactness of the primal product of simplexes/polytopes and finite convex minimax allow interchange max over Q,B with inf over positive t (linear in Q,B, convex continuous in t; equivalently restrict t to nested intervals and take limits using uniform convergence of the infimum on the compact primal). Thus
\[
 2A=\inf_{t>0}\left[
    \max_{Q\in\mathcal Q}\sum_{K,y}t_{Ky} Q_{KY}
       +\max_K\sum_{y:K\cap E_y\ne\varnothing}\tau_y/t_{Ky}\right].
\]
The first term is a finite transportation LP on true E with edge cost \(\max_{K\ni x}t_{Ky}\), since the choice of K for each (x,y) is otherwise free. Its exact LP dual is \(\min_{f,g}(\mathbb E_\sigma f+\mathbb E_\tau g)\) with \(f_x+g_y\ge t_{Ky}\) for all eligible x∈K. In minimizing the full expression increase each t up to its largest feasible value \(\min_{x\in K\cap E_y}(f_x+g_y)\), decreasing only the reciprocal term. Conversely these values are admissible for every f,g with positive sums on E. This gives
\(2A=\inf_{f,g}(U+V)\)
with U,V the positive factors in (58.4): U>0 by evaluating an exact legal transport law, V>0 because at least one eligible pair exists with positive target mass. Scaling both potentials by a common positive number scales U and V reciprocally. Optimizing that scalar gives \(\inf(U+V)=2\inf\sqrt{UV}\), as claimed. QED.

Unlike the R47 logarithmic dual, (58.4) uses only additive real price fields and a harmonic score evaluated on one actual homogeneous master at a time. If \(\sigma,\tau\) and the full original comparisons could force its right side at least \(p^{-C_H}\), the specific two-bank gate would be paid immediately. But the mere existence of a weak law gives no such estimate, and the original budget constraints on all homogeneous sets have not been shown to control this separated potential ratio. A warm unrestricted cut can contain a supercold restricted forest input (R47); our criterion distinguishes rebuilding from thinning and makes no claim that a particular given coupling attains A.

## 4. Boundaries

All marks in this theorem are unchanged old \(w\), and orientation is actual, so opposite orientation must be treated by swapping banks and their actual ceilings. An extension that demands additional pins or a second sign must first prove their incidence in the allowed relation/actual master assignment; no post hoc nominal sign. A direct native law and full atom-power projections are not interchangeable without the grade reduction or an actual projection bound. This is an exact finite two-bank certificate, not a solution of arbitrary fixed-H extraction. The remaining narrow-role implication is to derive polynomial rebuilt affinity (58.4) or equivalent true receipt/strict original comparison on the exact reached cofibers. OPEN.
