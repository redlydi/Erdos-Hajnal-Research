# Round 48 continuation (ULTRA) — what a genuine failed return must pay

**PARTIAL.** These consequences use the full original score comparison, or the explicitly separate stabilized present-type replay. None assumes a strict improvement simply because a chosen cyclic table does not glue.

## 1. Energy test on one actual original-price carrier

Use [Dot-1 Round 40](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1da4007eed65d40739245cfcd052996743202628/proofs/dot1-round40-original-rank-closure.md) and [Astra35 (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md) with the actual old \(s,\xi,p,\mu,u,v,\theta,\eta\). Let \(T\) be one proper real carrier, take any two positive feasible prices \(u',v'\) on it, and put
\[
 a_x=m_x\exp\!\left[\frac{\log(u'_xv'_x/(u_xv_x))+\xi p\theta_x}{s}\right],
 \quad Z=\sum_{T}a_x,\quad \lambda=s/\xi,\quad c=e^{\eta/\xi-1}/p .
\]
For each real sign \(\sigma\), define \(E_\sigma(a;S)=\sum_{x\in S}a_x^2+
\sum_{\{x,y\}\subset S:\mathrm{bit}(xy)=\sigma}a_xa_y\) (unordered pairs, plus exact atoms). Then on each actual \(S\subseteq T\)
\[
                 E_\sigma(a;S)\ge c\,a(S)^{2+\lambda}/(2+\lambda).      \tag{1}
\]
To see this, apply the full score to the actual tilt \(a|S/a(S)\) and restrict those **same feasible prices**. The tilted entropy-price objective is \(s\log a(S)\). Hence its maximum atom or chosen-sign normalized row has mass at least \(c\,a(S)^\lambda\); from the definition of the radius each sign bounds it from above. Peel a maximizing actual label from the surviving S, paying \(a_x^2\) plus the current incident unordered signed edge weights. This pays each real old pair once; \(\sum a_x\,a(S_{\rm surviving})^{1+\lambda}\) dominates the integral of the increasing function \(z^{1+\lambda}\) over the removed mass.

For an arbitrary genuine trial probability \(\nu\) on T, let \(D=D_{\rm KL}(\nu\Vert a/Z)\). The corresponding normalized energy satisfies
\[
 E_\sigma(\nu)\ge c Z^\lambda \int_0^1 w\exp[-\lambda(D+h_{\rm bin}(w))/w]\,dw
 \ge \frac{c Z^\lambda e^{-\lambda D-1/2-2\lambda\log2}}{4(1+\lambda D)}. \tag{2}
\]
Indeed for a surviving S of \(\nu\)-mass w, \(wD(\nu_S\Vert a/Z)\le D+h_{\rm bin}(w)\) by the entropy partition identity, and (2) of Astra bounds the actual radius of \(\nu_S\) from below by \(cZ^\lambda \exp[-\lambda D(\nu_S\Vert a/Z)]\). Peel again. The integrand is increasing since \((h(w)/w)'=\log(1-w)/w^2\le0\); restrict the integral to \(w\ge1-1/[2(1+\lambda D)]\) for the explicit bound. This is a genuine old-price contradiction test if an empirical/asymptotic upper estimate strictly beats it; it does not bound D by a conditional support width.

**Actual failed-return use.** For a genuine common pinned tuple, take disjoint real conditional endpoint supports \(S,T'\) with probabilities \(\nu_1,\nu_2\). If a required sign \(\sigma\) never closes there, for \(\nu=(\nu_1+\nu_2)/2\) on that same proper comparison carrier,
\[
                 4E_\sigma(\nu)=E_\sigma(\nu_1)+E_\sigma(\nu_2).
\]
Therefore (2) forces a **within-shore tilted energy**, otherwise strict original-price failure. More generally the literal cross signed probability under \(\nu_1\otimes\nu_2\) is at least \([4\,\Phi(\nu)-E_\sigma(\nu_1)-E_\sigma(\nu_2)]_+\), where \(\Phi\) is the RHS in (2). If the RHS ≥d on all necessary true Hall cuts \(S_1,S_2\) of relative original trial masses \(w_1+w_2>1+\delta\), using the respective conditioned trial priors, then those cuts pay at least 1 in the true cap network with arc cap \((d\delta^2)^{-1}\nu_1(x)\nu_2(y)\); all other cuts miss at most \(\delta\) unary mass. Exact max-flow gives an actual closing sublaw of mass at least \(1-\delta\) on the SAME fixed anchor. Such uniformly controlled internal moments are not forced. Dot-1's new ordinary information lower bound explains why simply replacing these moments by the old uncorrected triangle mutual information cannot work: a nearly unit positive transport in broad banks already costs \((1-o(1))\log p\), even when a triangle exists.

## 2. First omitted type: prime with minimum sparse degree two

Use the finite stabilized age fixed **before** choosing the old entropy optimizer, so smaller relative-present types really have the width-uniform conditional copy estimates of [Astra35 §4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md#4-forcing-approximate-marker-signs-without-a-bound-on-vc-dimension). Let J have smallest order among absent types in the actual stabilized **sparse sign**. If it has a nontrivial module, its induced smaller quotient-with-one-representative and induced inner block are present. Polynomial ordinary mass of the quotient copies produces actual pins with a p-wide true replacement fiber. Apply relative-present inner replay on that SAME old conditional fiber to obtain J. Thus J is prime. This is a literal construction establishing substitution closure of the finite age, not a transfer of local rank weights.

An isolated vertex is forced by deleting at most a fixed number of actual closed sparse neighborhoods after placing the smaller type. If x is a leaf with neighbor y, pin \(J-\{x,y\}\) by polynomial mass of \(J-x\) to obtain the actual y-bank V of width \(\ge p^{-D}\) for fixed D. Let U be actual vertices with zero word to the pins, avoiding the pins themselves; \(\mu(U)\ge1-O_J(1/p+M)\). If y's word has a positive bit then U,V are disjoint; no copy of J implies they are anticomplete. The matched stable law gives \(\alpha_u(U)\ge\mu(U)\), while \(\alpha_u(V)\ge e^{-\xi}\mu(V)^{s+\xi}=p^{-o(1)}\); their sum strictly exceeds 1. If y also has zero word, place the edge xy directly inside U using the original inherited positive-degree/atom bound. Consequently no isolated or pendant first obstruction occurs. Both endpoints of any first positive-edge repair of such a J must nevertheless have at least one true positive contact to the pinned core (because its sparse minimum degree is ≥2); both true repair fibers can therefore be at the unavoidable \(\le1/p\) scale. Root choice alone cannot justify a wide reset factory.

The limitation of these operations is exact. For a hereditary seed repertoire \(\mathcal S\) with \(K_1\), closure under substitution and sparse isolated/pendant addition, plus induced restrictions, consists of graphs whose every induced prime pattern of order ≥3 and minimum degree ≥2 already belongs to \(\mathcal S\). Forward: a prime induced pattern either injects into a substitution quotient or lies inside one block; a new pendant/isolated label cannot belong to it. Reverse: induct on order, split any nontrivial module, otherwise strip a low-degree vertex or use the remaining prime seed. This cannot generate \(C_5\), \(C_6\), or the triangular prism without a suitable seed. This is an obstruction to the operation, not to EH.

A present type has a present prime envelope at a sufficiently large horizon fixed in advance: first join a universal center (substitution), then attach a separate private leaf to every center vertex (proved pendant extension). In the corona of that connected graph, any proper nontrivial module containing a center must contain its private leaf and then all adjacent centers, hence all; two leaves alone are distinguished by a center. Thus this envelope is prime.

## 3. Pay a recursively realized hierarchy without multiplying local ranks

Let P be a fixed justified present prime motif of r roles and containing a fixed present \(J_0\). Its width-uniform ordinary replay exponent \(D_P\) is independent of every FIXED polynomial prior tilt exponent. Consider a finite rooted sampling tree: node t has a true old-carrier probability \(\nu_t\); child probabilities are \(\pi(c|t)\), with \(\sum_c\pi(c|t)\nu_c\le p^{A_t}\nu_t\) pointwise. Let \(a_t\) be the actual probability of reaching t and \(B_t=\max\) remaining descendant path charge after branching at t. On child indices choose a real tested nominal quotient omitting \(J_0\), and let
\[
 d_t=\sum_{c\ne c'}\pi(c|t)\pi(c'|t)
      (\nu_c\otimes\nu_{c'})(\text{literal wrong bit at that quotient pair}).
\]
Regard a collision as bad where needed. Draw each of r labels independently by a full true leaf path followed by its actual label prior. Node sets/roles may overlap physically. The final prior is ≤\(p^{\max_{\rm paths}\sum A_t}\mu\) if the root is \(\mu\), by recursive summation; each descendant label law from child c is ≤\(p^{B_t}\nu_c\). Hence
\[
               p^{-D_P}\ \le\ \sum_l a_l^r+
                  \binom r2\sum_{t\ {\rm internal}} a_t^r p^{2B_t}d_t . \tag{3}
\]
At the first branching of the r paths, same-child groups in an actual P clone with no wrong foreign bit are modules. Primeness forces all child indices distinct, then P occurs in the quotient and so does \(J_0\), a contradiction. Charge every occurrence to that single first split (using the union bound on its wrong pairs there), or to its one shared terminal leaf. Equal physical labels never count as a literal injective copy. A fixed depth with polynomial branching and accumulated defect below the RHS threshold cannot occur on the original owner. This is an original replay contradiction and does not multiply conditionally selected old ranks. It does not show that cyclic failure generates such a funded hierarchy.

A stationary atomic refinement of (3) uses exactly one actual WR record law. Write a true probability \(\tau=\sum_l\tau_l\) as colored leaf **subpriors** (not assumed disjoint), with \(a_l=|\tau_l|\), \(b_l=\sum_x\tau_l(x)/w_x\). Suppose genuine WR on P has mass \(m_0\), unary ≤\(\tau\), and all-projection coefficient L in the WR shape \( \min_i w_i\prod_i\tau_i/w_i\). Mark each real label in one sampled record by its posterior \(\tau_l(x)/\tau(x)\), independently conditional on that SAME actual record. A leaf contributes at most \(a_l\min(1,L b_l^{r-1})\) to the all-one-leaf mass, either by its old unary cap or by cancelling one w in the full cap. With
\[
 E_{\rm split}=\sum_{l\ne l',x,y}
   \frac{\tau_l(x)\tau_{l'}(y)}{\max(w_x,w_y)}
   {\bf1}\{\text{wrong literal bit at their unique first divergent branches}\},
\]
the pair WR cap gives \(m_0\le \sum_l a_l\min(1,L b_l^{r-1})+\binom r2 L E_{\rm split}\). Each physical pair is averaged over its posterior leaf tokens, and each token pair has one first divergence. This uses no ordinary width lower bound per cell or recursive price amplification. A violation yields a literal simultaneous true-and-quotient record if the diagnostic quotient condition is the only one relaxed; it cannot prescribe arbitrary bank indices or enforce externally chosen pins. Cheap first-split defect and low aggregate leaf bill are not known to be forced by all cyclic failures.


## 4. A quantitative enhanced same-wing energy obligation, and a real closing subflow

Use the single trial price pair and tilt \(a,Z,c,\lambda\) of §1 on a proper union of disjoint actual wings \(U_i\). Let \(Z_i=a(U_i)\), \(q_i=Z_i/Z\), \(\rho=(2\xi+s)/(1+\xi)\), and let \(h_i\) be the actual maximum local rank in the *consumed* trial price (stable when \(\sigma=+\), clique when \(\sigma=-\)). If all inter-wing \(\sigma\) pairs are absent, witnesses concatenate so \(\sum h_i\le1\). More generally if \(\tau\) is the cost of a physical minimum vertex cover of all crossing \(\sigma\) pairs using this SAME trial price, their paid deletion gives \(\sum h_i\le1+\tau\). For each i divide only that consumed price by \(h_i\) on the proper \(U_i\), preserving its feasibility; its tilt scales by \(h_i^{-1/s}\). Applying (1) with these exact comparisons and cancelling the scale gives \(E_\sigma(a;U_i)\ge c Z_i^{2+\lambda}h_i^{-1/\xi}/(2+\lambda)\). Minimizing over the h simplex (or Hölder) yields
\[
  \sum_i E_\sigma(a;U_i)\ \ge\
  \frac{cZ^{2+\lambda}}{2+\lambda}\,
  \frac{(\sum_i q_i^\rho)^{1+1/\xi}}{(1+\tau)^{1/\xi}} .              \tag{4}
\]
For two equal-tilt pure-opposite wings this improves (1) by the factor \(2^{(1-s-\xi)/\xi}\), with s+\xi<1. Solving (4) for \(\tau\) forces real vertex-cover cost at least
\[
 \left[(\sum_i q_i^\rho)^{1+\xi}
       \left(\frac{cZ^{2+\lambda}}{(2+\lambda)\sum_i E_\sigma(a;U_i)}\right)^\xi-1\right]_+ .
\]
For two shores the weighted bipartite cover equals a true signed matching at those actual consumed endpoint budgets. It does not by itself give old pointwise pair caps.

A stronger **capped** conditional exit is available. Use the original consumed price \(w=u\) or \(v\), and either both old prices, or multiply only the other price by \(e^{-\xi p\theta_x}\) to take \(a=\mu\) without changing \(w\). On any actual \(S\) of a wing the scaling argument gives
\[
 r_w(S)\ge L(S):=\left(\frac{c\,a(S)^{2+\lambda}}{(2+\lambda)E_\sigma(a;S)}\right)^\xi .
\]
For true actual endpoint priors \(\nu_i\) at the SAME physical core set \(\ell_i=\inf_{\nu_i(S)\ge1-\epsilon} L(S)\). The original packet LP with cap \(R\nu_i(x)/w_x\), \(R\ge\epsilon^{-2}\), gives expected income at least \((1-\epsilon)\ell_i\): the standard LP low-price trim has mass lost ≤\(1/(R\epsilon)\), exactly the regime of this infimum. Take independent **whole** true packets conditioned on this actual core. A minimum crossing cover on each packet pair must cost at least their sum of incomes minus 1, since the paid union is an original witness. Weighted bipartite matching on the actual pair gives a real closing subflow with mass at least
\[
       [(1-\epsilon)(\ell_1+\ell_2)-1]_+,
 \qquad \hbox{unaries }\le R\nu_i,\quad
       \hbox{pointwise }\le R^2\,\nu_1(x)\nu_2(y)/\max(w_x,w_y).        \tag{5}
\]
The last bound is inclusion-probability product times the cheaper endpoint price, not a transfer of local normalization. This is complementary to Dot-1's new max-radius/core entropy test: the new lower income is derived from actual averaged internal signed energies on every high-mass subcut, so a vanishing-mass high-degree row need not determine it. It still provides no such upper energy bounds under every failed prescribed placement. To combine with a real common core, integrate the actual conditional (5) over its original law, charging any remaining role signs separately.
