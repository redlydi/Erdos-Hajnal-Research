# Round 48 continuation (ULTRA) — a sharp physical gluing criterion beyond a ring

**PARTIAL.** The transfer theorems below are conditional on verifiable data of actual records, not on the conclusion of global compatibility. Original normalizer \(\mu,u,v,p,s,\xi\) is unchanged. For a finite target all role counts, arc/bag sizes and displayed exponents are fixed before the asymptotic sequence.

## 1. Forest-flat reset packing for an arbitrary motif incidence pattern

Let each shared variable \(i\) denote one **actual label or one ordered physical separator tuple**, with a fixed probability \(\nu_i\). A bag \(e\) has shared set \(S_e\), its own disjoint private role list, and a real law \(P_e\) on signed records with the prescribed exact \(\nu_i\) unaries (unary on a tuple means its entire joint law). Write \(E_e\) for the actual shared projection and \(\pi_e=\bigotimes_{i\in S_e}\nu_i\). For the nontrivial incidence theorem take \(|S_e|\ge2\); a one-variable or empty actual bag can be attached directly by disintegration once all its additional constraints are tested.

Call \(F\) a *forest-flat* if the bipartite incidence graph of all shared variables and selected bags \(F\) is a forest, and for every excluded \(e\), its shared variables meet any one component in at most one variable. The second test is essential: merely removing a cycle edge can leave both of its roles in one dependent component. Isolated variables count as components.

Assume \(E_e\ge\varepsilon_e\pi_e\) pointwise for explicitly measured \(0\le\varepsilon_e\le1\). Define the finite program
\[
 B=\max\left\{\sum_F q_F:\ q_F\ge0,\ \sum_Fq_F\le1,\ 
     \sum_{F:e\notin F}q_F\le\varepsilon_e\quad(\text{all }e)\right\}.       \tag{1}
\]
Then there is one genuinely shared sublaw of mass at least B whose **whole bag projections** are dominated by their own \(P_e\), with all within-bag signs and identities exact. Private labels appearing in different bags may still collide or violate a foreign bit if those predicates are not already checked. When the incidence pattern contains all physical pair tests (edges, nonedges, distinctness), these are not additional unchecked predicates. If duplicate copies of a physical role are used across tuple variables, they must be united or checked explicitly; a matching state name is not a physical equality test.

**Proof.** Choose an optimal packing \(q_F\), put \(b=\sum q_F\), \(r_e=\sum_{F:e\notin F}q_F\). Obtain \(P_e^0\) by using \(\pi_e\) on the shared tuple and the actual \(P_e\) private conditional there. When \(r_e=0\) the choice of \(P_e^0\) is irrelevant; otherwise \(r_e P_e^0\le P_e\). The retained law \((P_e-r_eP_e^0)/(1-r_e)\) has exact original shared unaries. For each F, glue its retained real bags on its true incidence forest, sampling different components independently. The omitted bag's endpoint tuple now has exactly its product prior by the flat condition. Add its actual conditional private labels from \(P_e^0\). There is no claim of independence **between** omitted bags' shared tuples. Mixing with masses \(q_F\), the actual whole e-marginal is
\[
 r_eP_e^0+\frac{b-r_e}{1-r_e}(P_e-r_eP_e^0)\ \le\ P_e .
\]
When \(r_e=1\), b=1 and e is never retained, so only \(P_e^0=P_e\) is used. \(\square\)

For a simple ring, flats omit at least two arcs. Its exact bound is
\[
 B=\min(1,\ \tfrac12\sum_e\varepsilon_e,\ \sum_e\varepsilon_e-\max_e\varepsilon_e). \tag{2}
\]
Indeed each unit of routed mass uses two excluded incidences and at least one outside any particular edge, proving the upper constraints. For \(b\) satisfying them, the vector \((\min(b,\varepsilon_e)/b)_e\) is in \([0,1]^k\) with sum at least two, hence in the convex hull of incidence vectors of excluded sets of size at least two (the polytope has integral vertices). Rescale by b. For the complete pair-interaction graph on h roles and uniform \(\varepsilon\), each forest-flat is a matching; symmetry of a maximum matching gives \(B=\min(1,\binom h2\varepsilon/(\binom h2-\lfloor h/2\rfloor))\) for \(h\ge3\). A product component on a single sparse positive interface with a missing pair can be zero; composite arcs or explicit deficit payments often matter.

**Sharpness as a universal guarantee from these local data.** Give each variable a genuine disjoint bank of N uniform states. For each incidence \((e,i)\) choose a different power of two \(t_{ei}\), with N greater than twice their sum. The dominant shared measure of bag e is uniform on the diagonal \(x_i=z_e+t_{ei}\pmod N\) over one uniform parameter \(z_e\); mix it with \(\varepsilon_e\pi_e\). Physical cross bits may be pure (even the desired bits of any target), since this is an obstruction to retaining those **particular** local laws. For each actual assignment let F be the bags satisfying the dominant equations. Its incidence graph is acyclic: an incidence cycle would telescope to a nonzero signed sum of distinct powers of two. If F is not flat, an omitted bag has two shared roles connected through a retained path. Their actual difference is one of finitely many path-imposed values, and the bag is conducting that assignment off its dominant diagonal. Each such pair/path event has dominated local mass at most \(\varepsilon_e/N\) under the product part. Deleting all such global records costs \(O_\Gamma(1/N)\) for fixed incidence pattern, and grouping the remainder by F gives a feasible packing in (1). Thus no general lower bound on simultaneously dominated mass exceeds \(B+O_\Gamma(1/N)\) on these inputs. It does not exclude alternative local choices or actual H.

### Approximate reset budget on the same true tables

Let \(\Delta_e=\sum(\varepsilon_e\pi_e-E_e)_+\). The conclusion weakens only to
\[
 \big[B-\sum_e |S_e|\Delta_e\big]_+ .                                      \tag{3}
\]
Split endpoint measure into \(\min(E_e,\varepsilon_e\pi_e)\) and \((E_e-\varepsilon_e\pi_e)_+\). Add \(\Delta_e\) flagged dummy mass to the first component, filling its exact product endpoint deficit. In the second, each unary is \((1-\varepsilon_e)\nu_i\) plus the corresponding projection of the product deficit of mass \(\Delta_e\). Trim positive excesses one role at a time, losing at most \(|S_e|\Delta_e\). Complete the resulting common deficits by a joint product, flagged dummy, of mass at most \((|S_e|-1)\Delta_e\). All original unflagged records are dominated by \(P_e\); lifts of the true retained parts use its actual conditionals. Apply (1) to the completed laws, then reject actual dummy events once. The endpoint variables remain real labels; flagged private assignments are not claimed to have any sign. This works also after synchronizing nearly matching unaries using actual maximal-coupling label substitutions: substitutions that change any vertex are flagged, cost at most the sum of input TV discrepancies per bag, and affect \(\Delta_e\) by at most that same sum. No changed-label outcome is counted as a true signed record.

## 2. Two real cuts: product lower tails rather than pointwise minorization

For a fixed flat F (in particular a ring cut at two distinct arcs), keep all retained \(P_e\) on the actual forest components. Their omitted shared projections are \(\pi_e\). Scale all records by t∈(0,1]. For each omitted e accept the shared tuple with probability \(\min(1,E_e/(t\pi_e))\) and draw its actual old conditional interior, marking failure at undefined conditionals. The genuine residual mass is at least
\[
 t-\sum_{e\notin F}\delta_e(t),\qquad \delta_e(t)=\sum(t\pi_e-E_e)_+.    \tag{4}
\]
The shared tuples across cuts need not be independent; this is a union bound under the single forest law. Each bag cap is exact, since a retained bag has marginal \(tP_e\) before deletion, and accepted cut endpoint mass is at most \(E_e\). In particular
\[
 \delta_e(t)/t\le
 \frac{D_{\rm KL}(\pi_e\Vert E_e)+1/e}{\log(1/t)}\quad (0<t<1).           \tag{5}
\]
On the lower tail use Markov on \(\log^+(\pi_e/E_e)\); its mean is at most the KL plus \(1/e\). Thus two \(O(\log p)\) **reverse** KL bounds on actual open arcs pay a polynomial first lap. This does not follow from low forward divergences to the same product, exact unaries, or robust subcuts. Additional cross-arc signs must be tested on this law and their actual failure subtracted.

### All projections and arbitrary subsequent exposure on funded bands

For the ring, take shared endpoints to be single physical labels and private role lists disjoint. Assume every nonempty projection of each \(P_i\) is bounded by \(p^A\prod m_x^{1-ds}\), \(m_x=\mu_x\), and each record of each \(P_i\) lies in one common disjoint log-band \((a^2,a]\), \(a=M^{2^j}\), \(M=\max m_x\). Exact adjacent shared unaries imply a common band law. Discard bands of mass below \(a^{Ls}\), total at most \(2M^{Ls}\) eventually, and condition the remaining local laws on a named band. Any nonempty projection of the conditional law costs at most the same cap with \(d'=d+L\), since \(a^{-Ls}\) is absorbed by one projected factor. Recompute the deficits (4) using its actual conditional pair tables and product conditional endpoint laws; never infer these from unconditioned deficits.

Suppose good bands of total original mass at least \(p^{-E}\) admit two cuts with \(\delta_r(t)+\delta_s(t)\le t/2\) and \(t\ge p^{-D}\) (cuts may vary by band). Delete low-density endpoint labels of the conditioned prior \(\nu_i(x)<\rho m_x\), without renormalizing after sampling; the old forest law loses at most \(kt\rho\). For \(\rho\le1/(8k)\) there is still ≥\(3t/8\) mass. For a nonempty new projection U, one-endpoint tree sampling costs at most \((p^A/\rho)\prod_U m^{1-3d's}\). At a cut the actual accepted subkernel is
\[
       P_i(U,x,y)/\max(E_i(x,y),\,t\nu_i(x)\nu_{i+1}(y)),
\]
bounded by \((p^A/(t\rho^2))\prod_U m^{1-5d's}\). This uses the shared band to absorb the two inverse factors; unlike a product approximation, the numerator counts the original real interiors. Root priors also have the stated unary cap. Integrating out unselected actual roles in this sequential arrangement gives old all-projection bounds \(p^{A'}\prod m^{1-d''s}\), e.g. for r held tree/cut/root batches use \(A'=r(A+D+2)\) for fixed \(\rho\) and large p, \(d''=5(d+L)\). Unselected batches are substochastic; the bounds hold conditional on the actual previous history. For a multiple-label separator use its actual JOINT floor \(\nu_S(x_S)\ge\rho\prod_{x\in S}m_x\), dropping mass ≤ρ per tested separator, and replace 5 by \(1+2\) times the maximum number of held labels, with the precise factor \(1+2r_{\rm held}\). No separate coordinate conditions suffice there.

Unexpected cross-batch collisions cost \(p^{O(1)}M^{1-O(s)}=p^{-\omega(1)}\) under a true two-position projection cap (intended identities were one role from the start). Subtract separately the measured bad mass of any other foreign signs: the caps alone do not ensure polynomially small wrong-sign mass. With at most \(t/16\) foreign-error budget per good band, at least \(t/4\) remains eventually. Mix with the original band probabilities. This gives mass ≥\(p^{-(D+E)}/4\), still dominated by each original bag law, and genuine common-band all-projection caps. The already audited [all-orders atom viability](../notes/dot3-round48-handoff.md#2-simultaneous-width-protection-after-the-cyclic-law-is-actually-paid) now applies, including named order on surviving records, not prescribed pin values outside the law.

## 3. Alternative: actual feedback anchors plus a quantitatively matched residual forest

Suppose some genuine sublaw \(Q\) on anchor roles A is already signed and injective with unary \(Q_i\le\nu_i\). For a real good subset of Q-mass \(g\), each remaining role j has a true fiber \(B_j(a)\) satisfying **all** its required bits and distinctness to the actual anchored tuple a, with \(\nu_j(B_j(a))\ge\gamma_j\). After fixing a, let the unpaid pair tests among U be a forest; nonedges count, unless supplied already. Distinctness between residual roles must be automatic (e.g. disjoint domains) or an included actual test. Every residual edge e has literal signed capacity \(c_e\) passing a true subcut with sizes at least the absolute old thresholds \(\delta_{je},\delta_{ke}\) and capacity \(\kappa_e\). Every anchor-to-residual tested pair has cap at least \(\ell\nu_i\nu_j\) on the certified legal pairs. Then the complete signed actual law has submass at least
\[
        g\,\min(1,\ell)\,
        T,\qquad T=\min\!\left(\min_e\kappa_e,\ 
                              \min_j(\gamma_j-\sum_{e\ni j}\delta_{je})\right) . \tag{6}
\]
Take T>0, omit the empty edge minimum. Proof: apply the physical quantile synchronization dual from the previous round with vertex capacities **unnormalized** \(\nu_j|B_j(a)\). The intersection surviving low-bag level sets now has unnormalized mass at least \(\gamma_j-\sum \delta_{je}\), and the broad tests are on unchanged old physical cuts. Rescale each component to common mass T, tree-glue it on actual shared marginal, and use normalized product for disjoint components before putting back the common T. Isolated roles use any true subprior mass T in the fiber. Integrate once over the SAME Q and scale by \(\min(1,\ell)\). Inside-U pair and unary caps are bounded before anchor integration; on A–U use \(Q_i\le\nu_i\) and the true conditional residual unary dominated by \(\nu_j\); original A–A caps only decrease. All signs paid are literal, not a nomination of one transport per pin followed by an independent reattachment. The size of A can depend on fixed H, but its legal tuple law and all joint fiber widths are real work. The original optimizer has not been shown to furnish (6)'s input on arbitrary prescribed banks.


A convenient sharper form of (3) uses exactly the reset demand \(r_e=\sum_{F:e\notin F}q_F\) of a proposed flat packing, not a separately advertised \(\varepsilon_e\). Compute \(\delta_e=\|(r_e\pi_e-E_e)_+\|_1\) on the true data. The construction proves
\[
 b_*\ge
 b-\sum_e\left[1+(|S_e|-1)\frac{b-r_e}{1-r_e}\right]\delta_e
 \ \ge\ b-\sum_e |S_e|\delta_e ,
\]
where a bag never kept (\(r_e=1\)) pays only its cut deficit. Its cut dummy has mass \(\delta_e\) at cut scale \(r_e\); its kept dummy has mass at most \((|S_e|-1)\delta_e\) at kept reference scale \(1-r_e\), chosen by the weight \(b-r_e\). For two deterministic cuts \(r_e=b\), this is exactly (4). This is an explicit same-tuple error budget for any fixed H incidence plan, without treating low smoothing cost as a consequence of local upper caps.
