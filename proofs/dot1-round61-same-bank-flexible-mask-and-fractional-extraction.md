# Dot-1 Round 61 — Same-bank flexible masks and fractional rectangles

**Working result, not a proof of strict overlap.** All cuts below are on fixed actual banks, with original prices. Two logically separate achievements: (i) one can certify failure even when the first marker is chosen flexibly, and (ii) an unchanged original tag law can escape masks that have a measurable safe-rectangle certificate. A fractional cover of a phase by narrow rectangles can be converted into a condition on the true inverse-price cut, not just on a designated flow.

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

## Checks completed in the first pass

Finite arithmetic checks: 2,000 shared race identities and 1,050 exact sparse-code rectangle averages; no discrepancies above floating-point tolerance. These checks are supplemental. The algebra and finite LP arguments are the proofs, not the tests.

## Current gap

The full optimizer has not forced an allowed rectangle at \(p^{-O(1)}\) width for the two real masks, or a fractional cover of the native bad phase with measured inverse cost low enough for (61.5). Literal field-like examples satisfy several of the easier price and phase hypotheses but not the full optimizer; they rule out treating mere small mask price, measured phase concentration, or mass of one chosen flow as any of those hypotheses. The all-cold thermal regime and the same-bank full strict-overlap implication remain open.
