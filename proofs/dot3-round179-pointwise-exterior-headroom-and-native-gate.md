# Round 179 — Pointwise exterior headroom: direct full-original-power same-cut gate

**PROVEN:** a new direct same-cut native criterion obtained by extending arbitrary true local price tests to the full original graph with pointwise exterior headroom factors. This produces the full fixed-reference power comparison on a real narrow union with a measured coefficient that accounts exactly for global exterior shielding. It covers genuine modules without an age loss and gives a polynomial same-history gate after actual trimming when headroom is sufficient. Conversely a native-cold history must then contain actual labels with large literal exterior rank blockers. Narrow-role width OPEN: sufficient headroom or a strict original contradiction from those blockers is not yet forced for arbitrary fixed H.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 f29a773bd3e6b536cb90b0c81535c461db074baf; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Exact R171 full fixed-reference power comparison and packet hull, R173 local stationarity, R178 cold local score; no agents, Codex or Lean.

## 1. Pointwise price extension through the actual exterior

Use the original actual finite graph V with positive probability m and positive feasible old prices u,v, under the exact full fixed-reference comparison (171.1):
    sum_V m_z [(u'_z v'_z)/(u_z v_z)]^(1/S) <=1
for every genuinely unit-feasible trial pair on V, 0<S<1. Use real original saturated packet laws with incidence m in both signs; these follow from exact fixed-prior old-price optimality (as in R173), or the original normalizer. All comparisons below stay on V.

Let W be ANY nonempty actual stock; r=m(W), pi=m_W. For either sign w define
    R_w=max_{I actual w-compatible in W} w(I),
    E_w(z)=max{ w(K): K actual w-compatible in V minus W,
                         K union {z} w-compatible }, z in W,
    h_w(z)=1-E_w(z).
Empty K is allowed. All maxima are true finite homogeneous-set tests; the exterior compatible ranks use the SAME original prices. Feasibility of K union {z} gives h_w(z)>=w_z>0. Also h_w(z)<=R_w: a real original saturated packet containing z exists since its incidence m_z>0; its exterior portion has weight 1 minus its interior portion, at least 1-R_w, hence is an admissible K. Set
    hat w_z=w_z/R_w,  kappa_z=h_u(z)h_v(z)/(R_u R_v) in (0,1].

Lemma 179.1 (global price extension). For arbitrary genuinely feasible local prices t_u,t_v on actual W, the following two prices on original V are unit feasible:
    w'_z=h_w(z)t_w(z) on W,   w'_z=w_z outside W.
Proof. For every true global w-compatible set split its W part I and exterior part K. If I is empty, nothing changes. Otherwise K is a legal exterior witness for every z in I, so h_w(z)<=1-w(K). Thus sum_{z in I} w'_z <= (1-w(K)) sum_{z in I} t_w(z)<=1-w(K). Adding old exterior weight gives <=1. This is a true physical packet test for EVERY global compatible set, not an asserted approximate module or a new graph. Both signs can be extended simultaneously. QED.

Subtract the unchanged exterior mass from the exact original global power inequality and divide by r. We obtain the actual local power comparison
    sum_W pi_z [kappa_z (t_u(z)t_v(z))/(hat u_z hat v_z)]^(1/S)
          <=1.                                   (179.1)
This is not inferred from a proper-stock score or a local rank surplus assumption: it is a direct FULL original comparison with explicit pointwise headroom. It permits arbitrary tiny r. On a genuine module W, every compatible exterior K for z is compatible with every local w-packet, so E_w(z)+R_w<=1; the saturated packet lower bound already gave the reverse. Hence h_w=R_w, kappa=1 identically and (179.1) is the exact full power comparison relative to normalized old prices on that module. For a general stock, kappa measures the missing local-to-global rank budget on actual labels.

## 2. Same-cut native bound with variable headroom and arbitrary actual unaries

Put q'=1/(1-S), beta_z=pi_z kappa_z^(1/S). For each actual probability sigma on W define the finite positive coefficient
    C_beta(sigma)=[sum_W sigma_z^q' beta_z^(1-q')]^(-1/q').
Zero sigma terms are zero. This uses the genuine unnormalized beta, not a renormalized label family. By the same exact selector test as R171, for either normalized old price hat w and arbitrary f>=0,
    M_hatw(f)>= [sum beta_z f_z^(1/S)]^S,
by testing t_w=hat w f/M_hatw(f), t_other=hat other in (179.1) (zero f trivial). Weighted Holder then gives M_hatw(f)>=C_beta(sigma) E_sigma f. The true downward packet hull separation of R171 yields genuine random old physical compatible packets satisfying
    E[hat w_z 1_{z in J}]=C_beta(sigma) sigma_z.     (179.2)
The coefficient <=1 since normalized price feasible. This may be supported anywhere in W, with no minimum atom comparison assumption.

Theorem 179.2. Take disjoint prescribed actual banks X,Y contained in W, arbitrary measured actual probabilities sigma,tau on these banks, required actual sign e and its consumed/CONFLICT old price w (u for e=1, v for e=0). Let Gamma be the genuine unit native capacity on the SAME cut with unaries sigma,tau and original arc cap sigma_x tau_y/max(w_x,w_y) on required sign. Then
    Gamma >= [C_beta(sigma)+C_beta(tau)-1]_+.        (179.3)
Proof. Draw the two real packets of (179.2) independently as auxiliary packet choices, not independently resampled given weak-history pivots. For each pair a true minimum vertex cover of the e-conflict graph using normalized old capacities hat w has weight >=hat w(J_X)+hat w(J_Y)-1, because removing it leaves a genuinely homogeneous union of normalized weight <=1 in W. By bipartite flow-cover duality and averaging actual flows, obtain a genuine sublaw of total >=a+b-1, a=C_beta(sigma), b=C_beta(tau). Its unaries <=a sigma,b tau and its true per-arc cap <=ab sigma_x tau_y/max(hat w_x,hat w_y) by the true packet inclusion marginals and independent auxiliary draws. Since a,b<=1 and hat w>=w, this is dominated by the original native cap, not a substituted measure. QED.

For W=X union Y and actual sigma=m_X,tau=m_Y, write p0=pi(X). Then
    C_beta(sigma)=p0^S [E_sigma kappa^(-q')]^(-1/q'),
    C_beta(tau)=(1-p0)^S [E_tau kappa^(-q')]^(-1/q').
This follows by direct substitution into the coefficient (using q'-1=S q'). Thus for exact module W the native gate becomes
    Gamma >= p0^S + (1-p0)^S -1,
even on arbitrarily ancient tiny W, a full-power analogue of R171's bound on the whole owner. For pointwise kappa>=k0 over the supports the corresponding lower bound is k0[p0^S+(1-p0)^S]-1. No need to choose a different exterior cut. If an actual cofiber is not a module or does not have sufficient headroom the bound can be zero.

## 3. Trimmed weak-history gate and actual blockers

The previous coefficient can be made robust to concentrated headroom failures. Suppose the prescribed same cut X,Y has a genuine required-sign probability law Q with unaries sigma,tau. Assume sigma<=L_X pi, tau<=L_Y pi, on W=X union Y (more generally any actual comparison W containing the banks). The measured L_X,L_Y are relative to pi=m_W, not to an arbitrary newly reoptimized prior. Choose threshold k0 in (0,1] and let B be Q's actual event that BOTH of its physical endpoints have kappa>=k0. Put b=Q(B); if b=0 no positive gate is asserted.

Conditioning the actual law on B gives actual same-bank unaries sigma',tau', still on required arcs, sigma'<=sigma/b, tau'<=tau/b. Keep the comparison W and its old headroom function FIXED; do not replace W by the narrower supports. Since beta>=k0^(1/S) pi on those actual supports and sigma'<=L_X pi/b,
    C_beta(sigma') >= k0 (b/L_X)^S,
and likewise for tau'. Indeed by Holder sum sigma'^q' pi^(1-q') <=(L_X/b)^(q'-1), and beta^(1-q')<=k0^(-q') pi^(1-q') there. Apply (179.3) to the conditioned banks and then multiply the resulting actual subflow by b^2. The unary original caps and original product-arc caps are respected, because each conditional marginal is at most the corresponding old marginal divided by b. Hence
    Gamma >= b^2 [ k0 b^S (L_X^(-S)+L_Y^(-S))-1 ]_+. (179.4)
This is a genuine polynomial G(C') criterion whenever b is polynomially lower bounded and the bracket is polynomially positive; no age or atom refers to b beyond its actual measured history probability.

Concrete useful form: if k0=3/4, b>=b0 and (b0/L_i)^S>=3/4 for both i, then Gamma>=b0^2/8. For normalized original bank priors and pi mass split in [theta,1-theta], L_X=1/p0,L_Y=1/(1-p0); the condition is ensured by (b0 theta)^S>=3/4. It does NOT claim this condition automatically for arbitrary density widths (the measured scale matters). In particular if Gamma<b0^2/8 in this regime, Q-good mass b<b0. On Q-mass >1-b0 at least one of the true endpoints z has kappa_z<3/4, hence for some actual sign price w at that same label
    h_w(z)<sqrt(3/4) R_w(W).                      (179.5)
By the definition of actual exterior E, there is a literal exterior w-compatible packet K_z, itself w-compatible to the very vertex z, of weight 1-h_w(z)>1-sqrt(3/4)R_w(W). Take an actual maximum w-packet I in W. Between I and K_z the true w-conflict graph has an actual old-weight maxflow at least
    R_w(W)+w(K_z)-1=R_w(W)-h_w(z)
                           >(1-sqrt(3/4))R_w(W).  (179.6)
Indeed any true min vertex cover must pay this much since the remaining actual union is a w-compatible set; use weighted bipartite duality. Every exterior label in this conflict graph is w-compatible with the SAME original z, whereas it may conflict with genuine other W labels. This is a physical exterior shielding/splitter receipt, not a virtual or transferred rank. It applies to a large part of the actual weak history after the quantitatively verified hypotheses above. Its endpoints in W need not be the opposite prescribed bank, and its exterior endpoints are not a native return. No claim that (179.6) alone gives a strict global score gain or that all such witnesses can be combined.

The crucial difference from merely requiring an abstract module: (179.1) supplies the exact local fixed-reference full comparison directly from genuinely extendible old prices, and (179.4) handles arbitrary pointwise headroom and true retained histories. The remaining obstruction is to force enough headroom by excluding the specific literal blockers in (179.5)–(179.6), or pay their true old costs globally using R174–178. The prior narrower gates could not distinguish a local price test that extends on the full owner from one blocked by a huge outside compatible packet.

## 4. Audit and explicit limits

The global extension lemma uses h_w(z)<=1-w(K) for EVERY exterior packet K compatible with z, the correct direction for feasibility. The upper h_w<=R_w uses an actual saturated packet through every positive-mass label. The product test uses unchanged exterior prices so exterior mass is subtracted EXACTLY, not via a cardinal/radius approximation. Packet hull support and Holder apply to the unnormalized positive beta; old prices are restored in the true arc cap because R_w<=1. Overlap conditioning in (179.4) is on the given physical law with fixed W; scaling by b^2, not b, pays the full two-marginal cap. The exterior witness mincut uses actual weights and may be foreign to the required bank.

R177's genuine P5-free matched-clique fixture shows why this route really needs the full comparison: its W=A is an actual module (the other component is anticomplete), with h_u=R_u=c and h_v=R_v=1, kappa=1. It has arbitrarily cold old native prescribed banks despite exact individual global fixed-prior old-price laws. There is NO contradiction with (179.1): at an A label uv=m_z, the full original singleton power comparison fails for S<1, as explicitly shown in R177. This fixture meets the weaker stationarity conditions and cannot be invoked as a full hard-owner counterexample. Conversely small headroom can occur without coldness, e.g. disjoint cliques and a stock of an equal proper fraction in every clique, where a compatible exterior stable packet can touch every other clique and h_u/R_u is the reciprocal of the number of cliques. Thus the headroom condition is a sufficient mechanism, not a necessary characterization of every warm cut. No new agents, Lean or full-optimizer existence experiment.

First OPEN implication: in an arbitrary actual weak law on prescribed narrow cofibers of a full original fixed-H hard optimizer, force adequate true headroom in (179.4) or convert the genuine exterior shielding packets into a strict old-score payment without choosing a different required cut. This is a new direct original-comparison gate; it does not yet force its missing input. Narrow-role width and general EH remain OPEN.
