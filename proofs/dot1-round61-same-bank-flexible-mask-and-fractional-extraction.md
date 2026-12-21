# Dot-1 Round 61 — Same-bank flexible masks and fractional rectangles

**PARTIAL. General strict overlap remains open.** All cuts below are on fixed actual banks, with original prices. Two logically separate achievements: (i) one can certify failure even when the first marker is chosen flexibly, and (ii) an unchanged original tag law can escape masks that have a measurable safe-rectangle certificate. A fractional cover of a phase by narrow rectangles can be converted into a condition on the true inverse-price cut, not just on a designated flow.

## 1. Flexible A-arm: a five-constraint exact packing

Fix disjoint actual banks \(A,X,Z\) with probabilities \(\tau,\nu,\rho\), and positive original stable prices \(u\). A legal record is \((a,x,z)\) with true \(az+,xz+,ax-\). Define
\[
 c_{xz}=\nu_x\rho_z/\max(u_x,u_z),\quad
 d_{az}=\tau_a\rho_z/\max(u_a,u_z),\quad
 e_{ax}=\tau_a\nu_x,\quad
 f_{axz}=\tau_a\nu_x\rho_z/u_z .
\]
Only legal records are variables; in sums, use the actual supporting sign for each cap. Let \(V_{\rm flex}\) be the maximum mass of a nonnegative law \(L\) subject to
\[
 L_Z\le \rho,\quad L_{XZ}\le c,\quad L_{AZ}\le d,\quad L_{AX}\le e,\quad L\le f.
 \tag{61.1}
\]
The remaining two physical unaries are implied by \(e\). If a compatible original first kernel has only a polynomial multiple of the first cap, explicitly scale the **whole** assembled law by that factor. No tag disintegration is imposed in (61.1). On the actual R37 reciprocal stocks, (61.1) with inverse-polynomial mass supplies the one-sided paid branch to which R37 attaches the other private and common leaves. This use still requires the width, invisibility, precision and first-receipt assumptions of that lemma, with their actual normalization.

**Flexible cover.** There are sets \(D_0\subseteq Z\), \(D_{XZ}\subseteq X\times Z\), \(D_{AZ}\subseteq A\times Z\), \(E\subseteq A\times X\) and \(J\subseteq A\times X\times Z\) with total bill
\[
 \rho(D_0)+c(D_{XZ})+d(D_{AZ})+e(E)+f(J)\le 5 V_{\rm flex}        \tag{61.2}
\]
such that every legal triple is covered by at least one of its listed projections. Proof: the finite dual has one nonnegative multiplier per cap coordinate; the sum of the five multipliers in every legal record is at least one. Keep every coordinate with multiplier at least \(1/5\). Cost is at most five times the dual optimum. This elementary cover is shared by **all** choices of actual first kernel, not chosen after fixing one.
In particular, on each actual \(xz+\) not removed by \(D_0,D_{XZ}\), every actual \(a\in N(z)\setminus N(x)\) with \(az\notin D_{AZ}\) and \(ax\notin E\) belongs to \(J_{xz}\). Thus the remaining ordinary product bill of these tags, multiplied by \(1/u_z\) once, is at most \(5 V_{\rm flex}\). This statement has no unproved conditional independence claim.

If \(F\) is any old unit last flow and \(K_z\) is any actual first kernel with \(\rho K\le C d\), then the mass of \(F(x,z)K_z(a)\) removed solely by \(D_0,D_{XZ},D_{AZ}\) is at most \(5\max(1,C)V_{\rm flex}\): account for the projections once on the same law. On surviving legal triples one of the ordinary history \(E\) or the full single-arm \(J\) must hold. The result does not imply that either is a diffuse code atlas or that a canonical first kernel escapes them. Conversely the first four bills cannot be dropped from a flexible cover without paying their projection losses.

## 2. A certified safe rectangle gives a fixed-kernel return

On \(X,Z\) use the old true native cap \(c\) with zero on wrong signs. Assume the R60 subcut comparison: whenever physical subprobability densities \(f,g\) against the original conditional priors have \(\nu f,\rho g\ge\delta\), the native bill multiplied by \(f(x)g(z)\) is at least \(g_0(\nu f)(\rho g)\), with \(g_0\in[0,1]\). For example \(g_0=[1-(B^{-1}-1)^2]_+\) for \(B=(1-\theta)K(\min(\mu(X),\mu(Z))\delta)^\theta\). The quantile packet proof in R60 applies to these **same** soft restrictions.

Let \(h(x,z)\in[0,1]\) be the actual surviving legal tag probability under the **unchanged** kernel \(K_z\). Suppose a random pair of soft restrictions \(f_\omega,g_\omega\) takes values in \([0,1]\), and every true arc on which \(f_\omega(x)g_\omega(z)>0\) has \(h(x,z)\ge\alpha>0\). Put \(W(x,z)=\mathbb E[f_\omega(x)g_\omega(z)]\) and choose \(w_0>0\) with \(W\le w_0\). Then there is a real unit native flow, supported on arcs with \(h\ge\alpha\), of mass at least
\[
 \frac{g_0}{w_0}\left[\int W\,d\nu d\rho-\delta\big(\mathbb E\nu f_\omega+\mathbb E\rho g_\omega\big)\right]_+ .\tag{61.3}
\]
Its unaries can be bounded by the true product marginals of \(W/w_0\). On any physical subcut integrate the old comparison for good outcomes; the expected product lost on bad small-width outcomes is at most \(\delta(\mathbb E\nu f+\mathbb E\rho g)\). Divide by \(w_0\), use capacitated maxflow with arc \(cW/w_0\); the reduced-unary cut covers all allowed product pairs (and retains their old endpoints). Attaching the same kernel and restricting to unmasked legal records gives at least \(\alpha\) times this flow mass. For Astra R37's masks this contradicts (37.16) whenever that product is \(>3V_*\). There is **no** postselection change of \(K\) before the estimate.

### A concrete sufficient code condition, not a structural consequence

Let \(r_x(i),s_z(j)\) be normalized original code profiles, the latter for instance the pushforward of the *true* \(K_z\). Suppose for actual arcs the **entire** bad fraction (wrong, history and arm combined) is at most \(\sum_{(i,j)\in B} r_x(i)s_z(j)+\epsilon\) for one finite code relation \(B\). Draw any allowed code rectangle \(T\times S\subseteq B^c\). Set \(f=r_x(T),g=s_z(S)\), \(U=\mathbb E(\nu f)(\rho g)>0,\ U_X=\mathbb E\nu f,\ U_Z=\mathbb E\rho g\). Clip to real \(X_T=\{f\ge U/(4U_Z)\}\), \(Z_S=\{g\ge U/(4U_X)\}\). The loss of expected product is at most \(U/2\) by integrating each threshold separately. Some same outcome thus has \(\nu(X_T)\rho(Z_S)\ge U/2\). On its true arcs the unchanged-kernel good fraction is at least \(U^2/(16U_XU_Z)-\epsilon\). Recheck the old rank comparison at these true widths; if both exact flat stable incomes sum to more than one, the ordinary old native-flow test supplies a return on this very cut. One can also apply (61.3) to the distribution of clipped rectangles if the widths are rechecked with a common floor. If an estimated error is only small under \(\nu\otimes\rho\), this proof **does not** treat it as small under an inverse-price flow.

A usable randomized rectangle when donor code \(j\) has at most \(r\) forbidden source neighbors: choose each source label with probability \(q\), and retain donor \(j\) iff none of its forbidden source neighbors was chosen. For every allowed pair \((i,j)\) the joint retention probability is \(q(1-q)^{\deg_B(j)}\). Thus \(U\ge q(1-q)^r(1-\kappa_B)\), where \(\kappa_B=\mathbb E_{\nu\rho}\sum_B r_x(i)s_z(j)\). With \(q=1/(r+1)\) for \(r\ge1\), this is inverse-polynomial when \(r\) is polynomial and the allowed product mass is inverse-polynomial. No implication from small historical bill to bounded \(r\) is assumed.

## 3. Fractional narrow covers: an exact shared-race conversion

Let a finite collection of true rectangles \(A_i\times B_i\) have weights \(\ell_i>0\), and assume \(\rho(B_i)\le\varepsilon\) for all \(i\). At each vertex use **only actual memberships**; write \(L_x,L_z\) for total incident label weights and \(L_{xz}\) for the weight of the shared labels. Run one family of independent continuous exponential clocks of rates \(\ell_i\), **shared** across the shores, and mark each vertex by the earliest actual membership (use distinct shore-specific dummy labels when empty). At fixed \(x,z\), the two marks coincide exactly when the earliest among the union is shared:
\[
 \Pr(\text{same mark})=\frac{L_{xz}}{L_x+L_z-L_{xz}},
 \tag{61.4}
\]
with value zero when both lists are empty. No conditional independence of the two marks is asserted for the shared random book.

Choose \(d\) independent books, freeze them, and apply R60 to the deterministic \(d\)-coordinate codes. In each realized book no non-dummy donor code class is larger than its true \(B_i\); collision in independent old product is at most \(\varepsilon\), even if some dummy class is much larger. The total collision bound is \(d\varepsilon\). Thus for **every** book there is a true native flow on all-coordinate escapes of mass at least
\[
 m_0=[g_0(1-d\varepsilon-2^{d+1}\delta)]_+ .
\]
Let \(Q\) be any declared genuine covered subset of the true conflict arcs, and let \(m_{\bar Q}\) be maximum old native flow on the remaining true arcs. A restriction of the escaping flow to the remaining arcs cannot exceed \(m_{\bar Q}\), which is a maxflow, not their raw density. Its covered part is bounded by the *total* covered escape cap in that book. Averaging the latter exactly yields
\[
 m_0\le m_{\bar Q}+
 \sum_{xz\in Q}c_{xz}
 \left(1-\frac{L_{xz}}{L_x+L_z-L_{xz}}\right)^d .
 \tag{61.5}
\]
If point loads are at most \(D\) and \(L_{xz}\ge1\) on \(Q\), the second term is at most \(e^{-d/(2D-1)}\sum_Q c_{xz}\) (for \(D=1\) it vanishes when \(d\ge1\)). In particular one gets an actual competing off-cover phase with explicit mass if that measured inverse bill and code-width budget allow it. One cannot replace \(\sum_Q c\) by the mass of a previously selected charged flow. Counts of labels do not appear in (61.4), but number of books costs \(2^{-d}\) in the width test. This is a genuine distinction between a bounded fractional multicover and a bounded list of physical labels.

## 4. Every clean tag has a genuine light-donor rank bound

Use the simultaneous masks of (61.2). For each **actual** tag \(a\), set \(X_a=\{x:ax-\text{ and }(a,x)\notin E\}\); let \(Z_a=\{z:z\notin D_0,\;az+,\;(a,z)\notin D_{AZ}\}\). Denote \(w_a=\nu(X_a)\) and on this donor stock put
\[
 d_a(z)=\sum_{x\in X_a:xz+}\frac{\nu_x}{\max(u_x,u_z)} .
\]
Then \(\sum_a\tau_a\sum_{z\in Z_a}\rho_z d_a(z)\le 5 V_{\rm flex}\). Indeed each real term outside the deleted XZ mask is on \(J\); its inverse-max invoice is at most its \(1/u_z\) entry cap. On the deleted XZ arcs sum \(\tau_a\) only once, paying at most their true native cap. **No price order is needed.**

Fix \(w_0>0\), \(0<\gamma<w_0\), and \(Z_a^{\rm light}=\{z\in Z_a:d_a(z)\le\gamma\}\). Set
\[
 B_0=(1-\theta)K[\mu(X)w_0]^\theta,\qquad
 A_0=\frac{1-B_0}{1-B_0\gamma/w_0}.
\]
For every tag with \(w_a\ge w_0\), the actual old stable rank of \(Z_a^{\rm light}\) is at most \(A_0\). To see this, take the genuine packet on \(\nu|X_a\), normalized, with weighted inclusions \(B_0\nu_x/w_a\). Merge it with one actual maximum old stable witness in the light stock, deleting the cheaper endpoint on every true conflict. Per donor \(z\) in that witness, expected loss is at most \(u_z B_0d_a(z)/w_a\). Hence its price times \(1-B_0\gamma/w_0\), plus \(B_0\), is at most one. This argument also bounds every actual induced substock of the light set.

In particular the actual **product** probability of surviving first pairs with \(w_a\ge w_0\) is at most
\[
 \frac{5V_{\rm flex}}{\gamma}
 +\min\left(1,\frac{(A_0/K)^{1/\theta}}{\mu(Z)}\right).          \tag{61.6}
\]
The two terms are the heavy and light parts, respectively. If the true old first law \(P\) gives this clean event mass \(q>0\) and \(D(P\Vert\tau\rho)=J\), the same product probability is at least \(\exp[-(J+h(q))/q]\) by binary log-sum, with \(h(q)\) binary entropy. This yields a quantitative flex return whenever that lower bound strictly beats the light term. In particular **polynomial** \(q\) and **\(O(\log p)\)** global KL do *not* suffice unless the \(1/q\) loss is accounted for. A constant clean mass, or a separately measured \(O(\log p)\) conditional divergence on the clean event, is sufficient for a polynomial product lower bound. If \(P=\rho K\le C d\) and \(P_A\le C'\tau\), the potential probability losses to \(D_0,D_{AZ}\) are at most \(5\max(1,C)V_{\rm flex}\); the small-\(w_a\) loss is at most \(C'(\Pr_{\tau\nu}(ax+)+5V_{\rm flex})/(1-w_0)\), for \(w_0<1\). These explicitly track the same original priors rather than assuming \(q\).

### The full old optimizer yields a tagwise radius alternative, not just a scalar price bound

Under the exact original stationarity and proper comparisons of Astra R35 (1)–(2), let \(R\le P\) be an actual trimmed first receipt supported on the good light stocks of §4, with mass \(m>0\), and \(R_Z\le C\mu\) where \(m\le C\). Write \(R_a=\sum_zR(a,z)\) and \(\sigma_a=R(\cdot|a)\) on its actual support \(T_a\). Define \(J_1=\sum_a P_a D(P(\cdot|a)\Vert\mu)\) for normalized, *untrimmed* \(P\). Then
\[
 \frac1m\sum_a R_a\log(p y_{T_a}(\sigma_a))
 \ge \frac{\log(1/A_0)-t}{\xi}
       -\frac{\lambda}{m}[J_1+h(m)].                         \tag{61.7}
\]
If \(R=P\), use \(h(1)=0\). No estimate here uses the radius under the uniform or original conditional probability in place of its actual law.

**Proof.** On each \(T_a\) rescale the old stable weights by their true maximum, keeping the clique weights; (2) bounds the gain below by \(\log(1/A_0)\). Mix the resulting inequalities with weights \(R_a/C\) and include one residual prior \((\mu-R_Z/C)/(1-m/C)\) on the original carrier (omit when \(m=C\)). Its original weights need not be changed. The active-row term averages to zero on this exact old barycenter. The residual entropy and radius upper contributions are together at most \(t(1-m/C)\log(1/(1-m/C))\le tm/C\): both follow from dominance by \(\mu/(1-m/C)\) in the same original sparse sign. The proper-support \(-\eta\) terms can be discarded in this upper bound. Multiply by \(C/m\). The conditional entropy contribution is bounded using a Bernoulli event with conditional acceptance \(R/P\). At each tag split \(P(\cdot|a)\) into the accepted and rejected true conditionals. The average divergence of the split equals the old \(J_1\) plus \(I(Z;\mathrm{accept}\mid A)\le h(m)\). Drop the nonnegative rejected term. This gives (61.7). \(\square\)

Two independent sharpenings use actual same-tag data. First, \(T_a\subseteq N(a)\), so its old clique rank is at most \(1-v_a\) by appending the same physical tag to every clique. For \(h_a(z)=\sigma_a(z)/\mu_z\), write \(C_{a,u}=\max_I\sum_{z\in I}u_z h_a(z)\), and \(C_{a,v}\) for the corresponding clique moment. A trial tilt \(u h_a^s\), or the analogous clique tilt, gives by Hölder the old gain
\[
 sD(\sigma_a\Vert\mu)+\log(1/(\alpha(T_a)\omega(T_a)))
 -s\min\{\log(C_{a,u}/\alpha(T_a)),\log(C_{a,v}/\omega(T_a))\}.
\]
Thus in the same original barycenter calculation the entropy cancels, and the remaining relative witness moment is the measured invoice. Work only on the support of \(\sigma_a\), so no positive trial price is zero. On an actual singleton \(\sigma=\delta_z\) the correction can be exactly \(s\log(1/\mu_z)\), so a universal upper bound on the witness moment is not implicit in this manipulation.

Second, put \(D_{\rm sgn}=\sum_a R_a \min\{d_+(\sigma_a),d_-(\sigma_a)\}\), where each \(d\) is the true *ordered* sign density, excluding equal vertices. Let \(D_{\rm at}=\sum_a\max_z R(a,z)\). For \(0<\beta<1\), in each tag select its smaller sign density and delete actual rows of that sign above \(d_\sigma/\beta\). The true sublaw \(R'\) has mass \(m'\ge(1-\beta)m\); its same-tag stable ranks do not increase. Using original (unnormalized) rows before normalizing the retained conditionals gives
\[
 \frac1{m'}\sum_a R'_a\log(p y_{T'_a}(\sigma'_a))
 \le \log\!\left[\frac p{m'}(D_{\rm at}+D_{\rm sgn}/\beta)\right].
\]
Indeed \(R'_a y\) is at most \(\max_z R(a,z)+R_a d_\sigma/\beta\); apply Jensen. Combining with (61.7), because \(R'\le P\), yields the exact quantitative constraint
\[
 D_{\rm sgn}\ge \beta\left[
 \frac{(1-\beta)m}{p}\exp\left(
 \frac{\log(1/A_0)-t}{\xi}
 -\frac{\lambda(J_1+\log2)}{(1-\beta)m}\right)-D_{\rm at}\right]_+ .
 \tag{61.8}
\]
A large light receipt must therefore carry actual two-sign collisions inside the same tag scopes, if its posterior entropy and atoms are affordable. The needed upper bound on those actual collisions is not proved in the cold branch. A smaller conditional raw graph cannot be presumed without proof.

## 5. Rerandomization with the actual ancestor's price

Let the pre-filter last law be \(P_X(x)\pi_x(z)\), with \(P_X\le C\nu,\ P_Z\le C\rho,\ \pi_x(z)\le C\rho_z/\max(u_x,u_z)\). Let \(T(x,x')\) be stationary for \(P_X\) (Astra's posterior transition is an example); the original first \(K_z\) is unchanged with \(\rho K\le C d\), \(\sum_z\rho_zK_z(a)\le C\tau_a\). In the genuine law
\[
 Q(x,x',z,a)=P_X(x)T(x,x')\pi_x(z) K_z(a)
\]
keep the real returned positives \(x'z+\), the old price order \(u_{x'}\le u_x\), and weight by \(W=\max(u_x,u_z,u_a)\le1\). The pushed marked law has full arm and ordinary history caps of (61.1) up to \(2C^3\): split \(W\le\max(u_x,u_z)+\max(u_a,u_z)\). The first term cancels the **ancestor's** last denominator and uses the true pooled first unary for the history; the second cancels the first denominator and uses \(\sum_z\pi_x(z)=1\) for the history. For the arm one surviving denominator is at least \(u_z\) in each term. Stationarity gives the new x prior, and \(u_{x'}\le u_x\) gives the true native XZ cap. The AZ and donor caps persist by projection since \(W\le1\). Remove true \(ax'+\) at cost at most \(2C^3(\nu\otimes\tau)(+)\) using the now-paid history, if not already filtered. This proves an original flexible return when the weighted genuine hit has polynomial mass, even if all three final visible prices are tiny. No extra original q or y is silently attached to the new apex.

There is a cold relative variant: on any actually retained legal hit with
\[
 \max(u_x,u_z)\max(u_a,u_z)/u_z\ge p^{-D},
\]
the same two original kernels pay the full arm without multiplying by \(W\), up to a polynomial. If \(P_{AX}\) has a measured second likelihood moment \(L\) against \(\tau\nu\), the new unfiltered history moment is at most \(L\) using stationary \(P_X\) as reference (multiply by at most \(C\) to compare to \(\nu\); use the original moment stated against \(\tau P_X\) for that exact step). For a real legal sublaw of mass \(m'\), clip each history by its original cap; the retained mass is at least \(m'^2/(m'+L')\) with the actual converted moment \(L'\), since \(\min(h,c)\ge h/(1+h/c)\) and Jensen. Thus the useful cold condition is relative clearance on true records, not an absolute warmth assumption. The old price order is not optional unless its loss is separately paid.

## 6. A thin fractional cover can coexist with large true cut capacity

This countertest concerns the capacity/cover inference, not original optimizer existence. Let \(p\to\infty\) through integers, let \(d\gg\log p\), and use two actual copies of \([q]^d\). Pick \(q\) divisible by \(p\), so large that \(d/q\) is below any fixed power of \(p^{-1}\). Put a true cross edge when two words match in at least \(r\) coordinates, where \(1\le r\le d/4\) and \(r/d\asymp 1/\log p\) with the constants chosen as below. The cover consists of the physical coordinate-letter cylinders on both sides, each of width \(1/q\) and weight \(1/r\). All true cross edges have covering weight at least one, and every vertex has load \(d/r\).

Let \(\Delta=\Pr\{\operatorname{Bin}(d,1/q)\ge r\}\); use old-style stable prices \(u=\Delta\) on the two shores. The true weighted inverse cross capacity is exactly the conditional matching-edge law, total one, with uniform unaries. To fit ordinary feasibility in a finite graph, one may make each shore a disjoint union of \(p\) equal cliques (via the first letter modulo \(p\)). The resulting stable weights are feasible for sufficiently large \(q\) since any stable set uses at most \(2p\) vertices. The literal whole positive radius is then of order \(1/p\). These weights have no claim to being optimal or realizing the needed hereditary ranks; indeed the old stable ranks of these whole shores are at most \(p\Delta\).

**All tested subcuts can have a native lower bound.** For any fixed \(C_0>0\), choose \(r/d\le1/(32C_0\log p)\). Take any actual subsets \(A,B\) of relative widths \(a,b\ge p^{-C_0}\). Compare to a sample obtained by choosing \(r\) uniform coordinates, copying from the left word there, and sampling independently elsewhere. Conditional on the copied coordinate set \(S\), the joint probability of the two subsets is \(ab\int f_Sg_S\) where \(f_S,g_S\) are the true conditional projection densities against uniform. Cauchy gives \(\int f_Sg_S\ge[1-\mathrm{TV}(f_S,1)-\mathrm{TV}(g_S,1)]_+^2\), using \(\min(f_S,g_S,1)^2\le f_Sg_S\). The entropy chain rule gives averaged projection divergence at most \((r/d)\log(1/a)\) (and analogously for \(b\)): conditioning on fewer earlier coordinates enlarges each entropy term. Pinsker and Jensen therefore lower-bound the copied-law cross probability by \(ab[1-1/8-1/8]^2\). The probability of any additional match is at most \(d/q\), and conditional on exactly \(r\) matches the copied law equals the uniform true edge law conditioned on exactly \(r\). The binomial tail beyond \(r\) in the true law is \(O(d/q)\) relative to its \(r\)-th term by the successive ratios. Consequently the true native cut capacity is \(\ge ab/4\) for large \(q\). This establishes a literal all-subcut bound on the stated width scale, independently of local old rank.

**No short-list suppression even with arbitrary vertex-adaptive sublists.** Permit each actual left word to retain any (possibly privately randomized) list of at most \(L\) of its own labels; the right lists can be arbitrary. In the actual normalized edge law conditional on exactly \(r\) matches, their coordinate set is uniform and independent of the full left word. The probability it avoids the left list is at least \(\binom{d-L}{r}/\binom dr\ge\exp(-3rL/d)\) for \(r,L\le d/4\), by the product formula. Such edges share no retained label regardless of the right rule. Their restricted edge law is a true feasible subflow with the original unaries. Thus \(L=O(\log p)\) leaves constant-scale uncovered transport in this example, despite fractional cover and bounded total inverse cap. This does not refute (61.5): \(d_{\rm books}\asymp D\log p\) needed for polynomial suppression need not fit the tested width scale. Nor does it refute general strict overlap: it has no full optimizer or fixed-age assumption.

## 7. A mixture can yield an actual diffuse cover without equal grades

Let \(c_{xz}=\nu_x\rho_z1_{\rm conflict}/\max(u_x,u_z)\). Let \(F\) be an actual feasible old flow dominated by a represented real mixture of conditional products:
\[
 F(x,z)\le \nu_x\rho_z\sum_U \lambda_U h_U(x)k_U(z)I_U(x,z).
\]
Here \(\lambda\) is a true probability law; \(h_U=Q_U/\nu,\ k_U=R_U/\rho\) are normalized real conditional densities and their barycenters are at most \(H_0\) against the original priors. \(I_U\) is the literal retained slice, not an independence assumption after it. Assume on that slice \(\min(h_U,k_U)\ge L\), with \(L\) a power of two, and \(\max(u_x,u_z)\max(h_U,k_U)\le K_0\). Suppose the flow saturates a fraction \(c_0>0\) of the native cap on a stated subset \(Q\) of actual pairs, and bound the maximum native transport \(m_{\bar Q}\) outside \(Q\).

For every true covered arc this implies \(\sum_U\lambda_U\min(h_U,k_U)I_U\ge c_0/K_0\). For each \(U\) include the actual tail rectangle \(\{h_U\ge2^j\}\times\{k_U\ge2^j\}\), \(2^j\ge L\), with weight \(2K_0\lambda_U2^j/c_0\). Geometric summation gives covering weight at least one on \(Q\), membership load at most \(4K_0H_0/c_0\), and every physical donor side has old width at most \(1/L\). Further \(\sum_Q c\le1/c_0\) by the true saturated law, not by an ambient cap bound. Consequently (61.5) gives
\[
 [g_0(1-d/L-2^{d+1}\delta)]_+
 \le m_{\bar Q}+c_0^{-1}\exp\left(-\frac{d}{8K_0H_0/c_0-1}\right).
\]
Increasing the load bound to at least one if necessary handles empty cases. In a constant-margin, constant-cap-ratio regime, an ultra-thin tail mixture cannot therefore account for essentially the whole native cut. This argument uses **no same grade** across observations; arbitrary real levels are summed in geometric order, rather than losing width for every observed grade. The true two-sided saturation hypothesis does not follow from concentration of one reroot law.

For a **single** observation donor \(Y\) with measured original unary lower bound \(P_Y\ge p^{-D}\rho\) (after paying a real low-row trim), inverse last caps give \(h_Y(x)\le p^{O(1)}/\max(u_x,u_Y)\), \(k_Y(z)\le p^{O(1)}/u_z\) on the normalizations just described. Thus the compatible slice contains real records with \(u_x\le u_z\le p^D u_Y\). For several observations the extra incremental likelihood of the actually observed suffix has to be paid; it is not bounded by the one-slot estimate.

## 8. Product-entropy fixed point: exact partition and a quantitative test

Let \(F\) minimize \(D(F\Vert\nu\rho)-C|F|\) over all true old capped flows \(0\le F\le c,\ F_X\le\nu,\ F_Z\le\rho\). Here \(D\) is the unnormalized sum \(\sum F_{xz}\log(F_{xz}/(\nu_x\rho_z))\), \(C\ge1\). If a known flow \(F_0\) has mass \(m_0\), then \(m=|F|\ge m_0/2\) whenever \(C>2D(F_0)/m_0-\log(m_0/2)\), by \(D(F)\ge m\log m\). Every actual positive-cap arc has \(F_{xz}>0\): if not, mix in a small feasible single-arc flow. The negative derivative at a new zero coordinate beats the finite derivatives at previously positive entries. No capacity is violated by the convex mixing.

From \(P=F/m\) draw a real positive \(k\)-panel \(U\) and a designated extra donor \(Z\) independently conditional on \(X\) using the actual row \(\pi_X\). Redraw \(X'\) by the genuine \(P(X\mid U)\). Let \(H=m\,P(X',Z)\) be the **unfiltered** returned table, \(G=H\wedge c\), and \(\Delta=|H-G|\). The two original unaries are unchanged before projection. Projection deletes wrong-sign arcs (cap zero) and excess on true arcs. Optimality and superadditivity of the unnormalized entropy give
\[
 m\,[I_P(X;Z)-I(X';Z)]\le \Delta[C+\log(1/\Delta)].        \tag{61.9}
\]
Indeed \(D(F)-D(G)\le C\Delta\), and \(D(H)\ge D(G)+D(H-G)\ge D(G)+\Delta\log\Delta\). The difference of the two product-relative entropies is exactly the mutual-information drop since the marginals are the same. With \(\Delta=0\) use the limit value zero. Because \(Z-X-U-X'\) is genuinely Markov before filtering, the mean \(D(\pi_X\Vert P(Z|U))\) is no larger than this drop divided by \(m\).

**Exact zero-loss consequence.** If \(\Delta=0\), conditional on any positive-probability panel all rows contributing to that panel have the same donor law. Two actual source vertices sharing any actual donor contribute to the repeated panel consisting entirely of that donor (repetition is allowed here, not in an embedding). Since the optimizer is positive on **every true arc**, within any nonempty connected component of the whole true signed bipartite graph all source rows have the same donor support. The true component is complete bipartite. This is not a classification of a graph after erasing unused positive pairs.

**Quantitative one-slot consequence.** For \(k=1\), put \(E_\Delta=\Delta[C+\log(1/\Delta)]/m\). Suppose for all but \(r\) mass of the actual law \(P_X\), the actual donor row puts mass \(\ge1-\varepsilon\) on a set of original \(\rho\)-width \(\le\varepsilon\). The witness sets may overlap arbitrarily. If \(F\ge c_0c\) on a physical subset \(Q\) of the true cut, then
\[
 g_0[1-4\delta-r-\varepsilon-\varepsilon/m-2(1-m)]
 \le m_{\bar Q}+(2m/c_0)\sqrt{2E_\Delta}.                  \tag{61.10}
\]
Here \(\delta,g_0\) are the original subcut-width and rank constants of §2. This turns genuine near-closure into a measured physical partition/saturation obstruction; it uses actual unaries, not an assumed uniform row.

To prove it, use one common accept–reject stream of genuinely uniform donor labels and independent thresholds in \([0,1]\) to sample a donor code from each real \(\pi_x\). Two row draws coupled this way disagree with probability \(\le2\mathrm{TV}(\pi_x,\pi_{x'})\), since the first threshold accepted by either row is accepted by both with probability \(\sum\min/\sum\max\). Use the index of the first accepted proposal as the code, so common first acceptance implies identical codes even if a donor label appears later again. They can agree with probability at most \(\sum\min\) under *any* coupling of the selected donor labels. There are finitely many realized codes almost surely, since the physical graph is finite. Each actual donor \(z\) chooses an anchor \(x'_z\) from \(P(X|Z=z)\), independently of the common stream, and uses that row's code. Assign distinct-side dummy labels to zero-flow endpoints. Freeze all randomness. For the true \(P\)-law, two rows at \(z\) are conditionally iid anchors and have mean TV distance \(\le\sqrt{2E_\Delta}\) by (61.9), Pinsker, and the triangle inequality through \(P(Z_{\rm extra}\mid U=z)\). For independent normalized old marginals of this flow the two rows are independent, and their mean overlap is \(\le r+\varepsilon+\varepsilon/m\): use the real narrow set for the first row and \(P_Z\le\rho/m\) for the other. The expectation of label collision under the *original* \(\nu\rho\) is consequently at most this plus \(2(1-m)\), since each original prior differs from the normalized flow marginal by TV \(\le1-m\).

For every fixed book R60 gives a true flow avoiding the common labels. Its mass is at most \(m_{\bar Q}\) plus the off-label capacity on \(Q\), bounded by the off-label mass of \(F\) divided by \(c_0\). Average this inequality and rearrange to (61.10). The one-slot qualification matters: closeness of two rows after a \(k\)-panel does not imply closeness conditional on just one real donor at the same precision.

A polynomial successful R37 return does **not** make \(\Delta\) small: the mass of real signed returns can be only polynomial, with almost all unfiltered mass leaking to wrong signs or cap excess. Conditioning on the successful event before the entropy calculation would invalidate marginal preservation and data processing. These are precisely the two leakage mechanisms, not a proof of near-closure.

### Stronger residual-cap test without a separate row-concentration hypothesis

Let \(r_{\rm res}\) be maximum flow in the true residual arc capacities \(c-F\), with the **full original endpoint unaries** \(\nu,\rho\), not their residuals after sending \(F\). Write \(d_{\rm raw}=(\nu\otimes\rho)(\mathrm{conflict})\). For \(k=1\) the same hash argument gives
\[
 g_0[m^2-d_{\rm raw}-4\delta]\le
 r_{\rm res}+2\sqrt{2m\Delta(C+\log(1/\Delta))}.             \tag{61.11}
\]
To see the improvement, under independent \(P_X,P_Z\) the anchor and the first row are independent \(P_X\). Their expected row overlap is at most \(\mathbb E_{x\sim P_X}P_Z(N_{\rm conflict}(x))\) because the **actual** row \(\pi_x\) is supported on that true neighborhood. The original product prior contains \(m^2P_X\otimes P_Z\) with residual probability \(1-m^2\); the collision bound is therefore at most \(1-m^2+d_{\rm raw}\). Every true all-different escaping flow can be split pointwise between \(F\) and \(c-F\), preserving its respective true unaries. Use the actual mismatch bound from (61.10) for the first portion and \(r_{\rm res}\) for the other; average. No saturation ratio or assumed uniformity is needed.

This also gives a finite multistage form. Suppose \(F_1,\ldots,F_d\) are entropy-optimized in successive true residual capacities \(c-\sum_{i<j}F_i\) with the full old unaries, each with a measured penalty \(C_j\), mass \(m_j\), and its own projection loss \(\Delta_j\) to its actual residual. Never add their endpoint budgets to infer one simultaneous assignment. Independent shared hash books give \(d\) code coordinates on the same banks. Let \(r_d\) be residual maxflow after them all. Then
\[
 g_0\left[1-2^{d+1}\delta-\sum_{j=1}^d(1-m_j^2+d_{\rm raw})\right]
 \le r_d+\sum_{j=1}^d 2\sqrt{2m_j\Delta_j(C_j+\log(1/\Delta_j))}. \tag{61.12}
\]
Use the union bound on collisions, split an escaping flow through the actual disjoint capacity layers \(F_j\) plus residual (not disjoint supports), and apply each one-book mismatch estimate. A large mass of \(F\) alone does not bound \(r_{\rm res}\). No estimate here forces capacity exhaustion in \(O(\log p)\) stages, or that unfiltered losses are small. Extensive wrong-sign leakage is consistent with low paid strict-overlap mass in reduced affine field tests.

## 9. Two sharp audits of the entropy step

**Derivative alternative.** At the positive product-entropy optimum \(F\), for any actual feasible flow \(G\) of mass \(n\), differentiation along the old admissible segment gives
\[
 D(G\Vert F)\le D(G\Vert\nu\rho)-D(F\Vert\nu\rho)+(C-1)(m-n).
\]
Here the generalized divergence uses unnormalized sums of log ratios as before, and \(F\) is positive on all true arcs. If \(G\) is entirely off-label, log-sum bounds the left side below by \(n\log(n/|F_{\rm off}|)\). This can replace the residual-maxflow premise by an actual **entropy** comparison with a competing off-label flow. For example, at equal mass \(n=m\), in a single common price class \(u=w\) on both shores the RHS is at most \(\sum F\log(c/F)\): on true arcs \(c/(\nu\rho)=1/w\) and \(G\le c\). Likewise for price-ordered \(u_x\le u_z\) if both feasible laws have the same actual donor marginal. Large ordinary entropy of the escaping flow, or huge slack \(\sum F\log(c/F)\), still makes this test vacuous. It is not replaced by a product collision estimate.

**A fixed forbidden graph, broad actual banks, true copy panels, and nonvanishing unfiltered loss.** Take \(K\) disjoint physical components. In each, \(X=\{(i,j):1\le i,j\le q\}\) is stable. \(Z\) consists of \(2q\) independent groups \(L_i,R_j\) of \(q\) real labels each, complete between different groups. A center \((i,j)\) sees exactly \(L_i\cup R_j\). Let \(H_0\) be induced \(K_{6,6}\) with an added vertex seeing exactly three from each shore. No component induces \(H_0\): the center stock is stable, so at least one shore of its complete bipartite core consists entirely of \(Z\) vertices. Its independent six vertices belong to one donor group, to which every outside vertex has a constant sign. This contradicts three positive and three negative bits.

The original prices are \(u_X=1/(2Kq^2),\ u_Z=(q+1)/(2Kq^2)\), \(v_X=1-1/q,\ v_Z=1/(2q)\). In each component, a stable witness has at most one donor group; if it uses that group it can contain only the \(q^2-q\) actual nonneighboring centers. Taking this whole stock and its full group has exact old weight \(1/K\); taking only centers weighs \(1/(2K)\). A clique can use one center plus one label of each of its two groups, or a pure transversal of all groups; the corresponding weights are both exactly one. This proves feasibility. The actual matched stable law chooses a uniform group and all its nonneighbors in every component. The matched clique law chooses one uniform component, and with equal probability chooses a pure transversal or a uniform center plus its two uniform branch labels. Both laws produce the **same** prior: masses per vertex \(\mu_x=(q-1)/(2Kq^3)\), \(\mu_z=(q+1)/(4Kq^3)\); the total bank widths are \((q-1)/(2q)\), \((q+1)/(2q)\). Norms follow from the corresponding explicit witnesses and the actual positive row radius is of order \(1/K\).

On the **conditional** shores, each true edge has cap \(1/[Kq^2(q+1)]\). The uniform edge law \(F\) of mass one meets the true unaries and saturates the constant fraction \((q+1)/(2q)\) on **every true edge**. It is the product-entropy optimum for \(C>1+\log(Kq)\) by log-sum, using the normalized independent old product edge density \(1/(Kq)\). For the R37 repeatable panel, realize the ordered \(K_{6,6}\) predecessor by placing its two prescribed six-shores into the two real branches \(L_i,R_j\), with no repeat. Each six-shore contains **three first-slot positive roles and three last-slot negative roles** for the demanded apex. The true ordered copy probability is \(2^{1-12}(1-o(1))\), since distinctness failure for each six-tuple is \(O(1/q)\).

For six observed slots the posterior is concentrated on the same component and rows with at least one fixed coordinate. If both branch types were observed, its base center is fixed. If all slots come from one branch (probability \(2^{1-6}\)), the other coordinate is an independent uniform fresh coordinate. The extra donor falls in the unobserved branch with probability \(1/2\), and then the reroot misses its old edge with probability \(1-1/q\). Hence the old entropy reroot loses exactly \(2^{-6}(1-1/q)\) to false arcs. No positive cap excess is needed: the unconditional new-center prior is uniform and no original conditional donor atom exceeds \(1/(2q)\), so a true on-edge record fits the original ceiling. The posterior likelihood on its support is at least \(Kq\); ordinary polynomial clipping is unaffordable for superpolynomial \(q\).

The example does **not** satisfy the full original hypotheses: the actual broad X is stable with conditional \(y_X=1/(Kq^2)\) and old stable rank \(1/2\), failing the original both-sign/max-row and inherited rank requirements for large \(q\). Thus even fixed forbidden H, two broad banks, true copy, exact fixed-prior matching, and partial saturation do not give small unfiltered projection loss without a genuinely stronger old comparison. This is not a counterexample to strict overlap.

**A literal planted three-wing obstruction as well.** In each of \(K\) independent components add marker stocks \(A,B\) to the above indexed center stock \(X\), with all centers \(X\cup A\cup B\) stable. Stock \(A\) is indexed by the same \(q^2\) coordinates as \(X\) and has the same two positive line-group contacts by index. \(B\) has no line contacts. Keep the actual groups and add \(q_0,y\) with \(q_0y+\); both miss all line donors. The vertex \(q_0\) sees all centers; \(y\) sees \(X,B\) and misses \(A\). Let \(W_X,W_A,W_B>0,\ W=\sum W_\bullet<1\) be center stable-price totals per component before dividing all prices by \(K\), uniform over the relevant stock. Use total price \(U=1-W+(W_X+W_A)/q\) **per line group**, and prices \(1-U\) for \(q_0\), \(1-U-W_A(1-1/q)\) for \(y\). These are positive for \(q>1\). Directly checking stable sets, at most one line group can occur; one may append all its center nonneighbors, or \(q_0\), or \(y\) with all its permitted A nonneighbors. Each of these actual saturated choices has weight one before the division; without lines the maximum is no greater. Choose a uniform line group and uniform choice of the three completions per component to define the original \(\mu=u\Pr(i\in I)\). A real fixed-prior optimal \(v\) then has the same matched law by finite-dimensional log optimization (as in R35 (1)), though it is not claimed to give a globally optimized prior. Choose \(W_X\) a fixed positive constant below \(1/2\) and \(W_A,W_B\) inverse-polynomial in \(K\). The actual graph is sparse at \(p\asymp K\) by its real component degrees, and \(X,Z\) are macroscopic in \(\mu\).

Plant \(q_0\) in one true component and select any actual \(a=(i,j)\in A,b\in B\) there. With \(A,B\) excluded from the donor carrier, the true \(11\) wing is \(q_0\), the \(01\) wing is \(y\), and \(10=L_i\cup R_j\). The only possible \(00\) apex reaching both \(q_0\) and \(y\) is a real center of \(X\) in their component. Its true common/private inverse volumes at \(q_0,y\) are \(1/3\) each. Its inverse volume into \(L_i\cup R_j\) is \(1/2\) per shared coordinate. Therefore the exact canonical old integral on this fixed plant is
\[
 J(a,b)=\frac{\mu(X)}{9Kq},
\]
using mean shared-coordinate count \(2/q\) under the actual uniform X law in that component. No donated edge or nonedge is nominal. This is a true polynomial plant and very small strict-arm mass when \(q\) is superpolynomial in \(K\).

The graph excludes the fixed connected \(H_0=K_{8,8}+v\) with four positive and four negative signs into each core shore: one core shore contains no center (they are stable), at most one of \(q_0,y\) (adjacent), and hence at least seven real line donors of a single group. Every additional vertex has constant sign on those donors. True F0 line panels still have fixed positive probability by the previous calculation with eight roles, and the same posterior mechanism has deterministic false-sign loss \(2^{-8}(1-1/q)\). This model has the actual first legs \(a\to L_i\cup R_j\), \(b\to y\), and \(q_0\) to the markers and candidate centers. It does **not** supply an additional first \(B\to X\) receipt when a reciprocal lemma calls for one; the true B-private extension is through \(y\). It also fails the full original proper comparisons on the broad stable \(X\). These distinctions are essential: the example rejects a reduction from the true plant and copy alone, not strict overlap under all original hypotheses.

**Small loss does not exhaust native capacity.** Let each shore have \(N=Kn\) vertices in \(K\) equal blocks, and make the true positive graph of the cut the union of complete \(X_i\)--\(Z_i\) blocks and one off-block perfect matching from \(X_i\) to \(Z_{i+1}\) (indices cyclic, \(K\ge2\)). Each shore is stable internally. Uniform mass \(1/(2N)\) and prices \(u=1/N,v=1/2\) are exact matched: the graph has a genuine perfect matching, so stable size at most \(N\); choose either whole shore fairly, and a uniform actual edge for the clique. The uniform true entropy-optimal flow of mass one is \(F=1/[N(n+1)]\) on every true edge, but the native cap is \(1/N\) on every true edge. Under one-slot Gibbs, the chain \(X'\)--observed donor--\(X\)--extra donor follows three actual uniform positive steps; unless it uses the matching it stays in one complete block. Thus \(\Delta\le3/(n+1)\) (no overflow on true arcs) while the true native residual still carries mass at least \(1-1/(n+1)\) on that off-block matching alone with the full old unaries. F has only \(1/(n+1)\) mass on the matching. This is a true distinction between small projected loss, concentrated chosen flow, and capacity exhaustion, even in a finite triangle-free matched graph. It again fails the hard original inherited product-rank budget on a broad stable shore.

**Which loss generates an actual signed corner?** In any one-slot reroot, wrong-sign leakage is the mass of the real pattern \(xU+,x'U+,xz+,x'z-\), not an artificial re-signing of a true arc. The four physical labels are distinct whenever that sign pattern holds, since \(x=x'\) or \(U=z\) contradicts the displayed signs. If \(m=1\) and the original source price band is read as part of the observation, giving \(u_x/u_{x'}\in[1/b,b]\) on every reroot record, then \(H_{x'z}\le b\,\nu_{x'}\rho_z/\max(u_{x'},u_z)\). This uses the genuine row kernel \(F(x,z)/\nu_x\) and same-class vertex stationarity. Excess loss on actual true arcs is at most \((1-1/b)|H|\); for exact prices, all projection loss is wrong-sign leakage. Conditioning on the grade changes the prediction problem, and conditioning it further on a good return is not allowed in (61.9). This gives a precise real signed-corner alternative to a low-leakage phase, not a way to assemble arbitrary \(H\) from a corner.

## Checks completed in the first pass

Finite arithmetic checks: 2,000 shared race identities and 1,050 exact sparse-code rectangle averages; no discrepancies above floating-point tolerance. Further checks: 600 finite ancestral cap / conditional entropy tests and 60 finite binomial sublist identities. Final finite checks: 472 conditional line-reroot counts, 472 fixed-prior formulas, and 2750 entropy split inequalities. The max rounding error in the count and price tests was below 1.4×10⁻¹⁵. These checks are supplemental. The algebra and finite LP arguments are the proofs, not the tests.

## Current gap

The full optimizer has not forced an allowed rectangle at \(p^{-O(1)}\) width for the two real masks, or a fractional cover of the native bad phase with measured inverse cost low enough for (61.5). Literal field-like examples satisfy several of the easier price and phase hypotheses but not the full optimizer; they rule out treating mere small mask price, measured phase concentration, or mass of one chosen flow as any of those hypotheses. The all-cold thermal regime and the same-bank full strict-overlap implication remain open.
