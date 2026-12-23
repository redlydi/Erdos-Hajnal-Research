# Round 51 — Fixed-H exponential price slack and same-context price-bin native gate

**PROVEN.** Combines actual Dot-1 R69 Fox–Sudakov price ceiling, Dot-3 R98 same-context posterior energy, Dot-2 R50 fractional price-bin reassembly, with no bound on 1/s or finest log age. Does NOT furnish the required decoder or warm event unconditionally.

## 1. Verified external input and original old price allowance

Primary Fox–Sudakov, Density theorems for bipartite graphs and related Ramsey-type results, Thm 1.9, [paper](https://people.math.ethz.ch/~sudakovb/density-theorems.pdf#page=9) gives log(α+1)log(ω+1)≥c_H log n for actual fixed H-free graphs (constant H). Dot1 R69 §§5–9 correctly converts to:
- for ANY actual paid unary σ≤p^A m^(1-ds), after negligible σ mass, BOTH old price weights u,v≤exp(−c'_H/s);
- for any real feasible trial price vector W (even new dual-oriented price) and old opposite weight, its high-price labels similarly negligible under each genuinely paid fixed prior;
- the fixed-H joint Orlicz budget Σ exp(−C_H log(4/U)log(4/V))≤1 for any feasible old-support pair. These are R69 results imported, not claimed first here.

For clarity elementary tail proof: dyadic actual atom bin (a/2,a], W>e^-c'/s implies ordinary homogeneous cap in that sign≤e^{c'/s}, opposite old weight floor≥K(a/2)^s gives opposite cardinal cap≤K^-1(2/a)^s. Fox–Sudakov bounds log count≤C_H(c'/s+O(1))(s log1/a+ξ log p+O(1))≤(1/2)log1/a for small fixed c'. Geometric sum under paid unary gives superpoly-small lost probability uniformly, even arbitrarily many grades. Same actual old high-u/v deletion used below, all replays truly dominated by those paid unaries.

Put W0=exp(−c'_H/s) on remaining good labels. Since actual uv≥K m^s and opposite price≤W0,
    for EITHER consumed sign, w_e(x)≥K m_x^s/W0.
This lower factor W0^-1 is available regardless which predicted bit a code uses. In particular any measured true weak legal Q whose same-pair relative density to old endpoint priors is ≤poly/W0 on polynomial mass directly pays original native (trim high prices, scale by poly); no assumption of independence or fixed code. It may pay superpoly ambiguity if s log p→0, not full label entropy.

## 2. A sharper summable replay bound

On original binary price groups by dyadic max consumed price c_j=2^-j as R50, remove old exceptional endpoints at negligible unweighted true unary cost BEFORE defining surviving actual groups. All their contributing used max price≤W0; sum occupied c_j≤4W0 (dyadic top rounding). For a real group raw-product replay F_j≤σ_j τ_j/b_j, unaries≤σ_j,τ_j, true sign, Jensen reassembly R50 gives
    native ≥ G²/(G+4W0),      G=Σ|F_j|.
Hence whenever G inverse-poly and W0 superpoly-small, essentially ENTIRE measured replay native, not just quadratic. For general genuine local fractional cap slack θ>0 and multiplier L as R50, sum c_j^θ≤(2W0)^θ/(1−2^-θ), so
    native ≥ G²/[L(G+(2W0)^θ/(1−2^-θ))].
In regimes s(P+log1/s)=o(1), can take vanishing θ ≥ C_H s(P+log1/s) (≤1) with sufficiently large fixed C_H; then summability cost is small even when 1/θ superpoly. More generally any measured arc cap saving ζ_j relative to local native, with Σ_j ζ_j finite, works by replacing c_j^θ by ζ_j in the exact thinning/Jensen proof. This includes slack shrinking by deeper true price bins (e.g. summable log-price budget), but not θ=0 with unbounded bin count. This is a direct fixed-H improvement of the measured favorable branch, not forced G positivity.

For R97's original binary warm refresh on actual source atom grades (do not coarsen and silently preserve its success): if F mass g uses source log-age ≤L, active grade count K0≤2+sL; drop true grade masses b_j<g/(4K0) costing≤g/4, remove high-price labels using actual unary loss≤g/4. Scale survivors by min(1,g/[4 W0 K0]) (weaker constants harmless): each arc cap≤σ τ/max w. Native≥(g/2)min(1,g/[4W0(2+sL)]). Thus for g poly and measured L≤p^B exp(c'_H/s)/s this very large actual source-age window suffices even if s^-1 and distinct grade count superpoly, partner age unrestricted. No claim measured R97 acceptance/warm event arises.

## 3. Price-bin actual trial code, posterior light tails and direct native (no age)

Take original true binary weak P on actual prescribed required-sign e pairs, σ,τ atom-paid. Partition by dyadic max consumed old price upper c_j, true masses b_j. Drop price bins b_j< p^-B c_j^q at cost O_q(p^-B) (q fixed>0), and optionally old exceptional high prices with actual unary cost. Normalize genuine within-bin priors σ_j,τ_j: σ_j,τ_j≤p^O m^{1-(d+q)s}, because c_j≥w_endpoint≥K m_endpoint^s; no relation of old endpoint ages. Every x or y in these projected priors satisfies old price≤c_j, even if replay partner came from different original pair in that bin. Preserve all original actual guards. This is a specific measured replay, not automatically the original R97 finest-atom bins.

For each actual j,y with y∼τ_j, draw a FRESH x∼σ_j and any genuine conditional code C before tests, predicted word c_C on X_j. Denote k_C=P(x|j,y,C), B_y actual ineligible x candidates (wrong desired e to same y), and average D_j,y native same-context distortion of R98 restricted to B_y, using two actual independent posterior k_C tests (not independent σ_j tests). Let L_event be literal low information density event
    log[k_C(x)/σ_j(x)] <
         (1−(d'+1)s)log1/m_x + c'_H/s + log K−A' log p + log t
for measured t>0, where σ_j≤p^A' m^(1-d's) and old price-good labels as above. On L_event∩B_y at price-good x,
    k_C(x)< t w_{1-c_C(x)}(x)
by actual product floor with opposite price≤W0. Thus R98 light tail controls this VERY event. With both prices≤1/2 on all actually tested good labels, using true R98 98.1 restricted light subsets (throw old high-price labels from the light mass, not from actual original distortions), coefficient 1 gives
    q²≤t q+D_j,y, q≤(t+sqrt(t²+4D_j,y))/2.
Average over actual bin and y (weights b_jτ_j), Jensen square as in R98. If D denotes total true average same-context native distortion, the actual warm legal RAW product replay mass (all x,y true sign) is at least
    G≥Pr(L_event)−(t+sqrt(t²+4D))/2−old high-price/discard costs.
In the probability use original retained bin mixture or explicitly normalize then restore its mass. Actual label marginal before the code is the legal-unfiltered independent within-bin product σ_j×τ_j, so G really refers to raw legal subset of that proposal, not to Q's joint density. Each F_j=b_j σ_j τ_j 1_e pays desired original per-group raw product bound and both original endpoint subunaries. Reassemble by §2 to UNIT native. Thus polynomial mass of actual low pointwise information density, distortion sufficiently smaller than its square, and true old priors are sufficient even for arbitrary ultrafine atoms. The output also meets actual absolute atom-power cap by old price floor. Label-ID code evades the low-density event, exactly why this is not universal closure. No false implication small average same-context distortion forces small whole-stock independent distortion.

R98 posterior-entropy also gains an explicit price rebate:
    E log(1/w_{1-c_C(X)}(X)) ≤ s E log(1/m_X)+log(1/K)−c'_H/s+negligible correction
on a genuine grade-paid trial prior. Exceptional old-price entropy correction can be bounded on all dyadic grades by the Fox–Sudakov cardinal tail times log1/m (geometric), not an unjustified tiny-mass×unbounded-log bound. Thus its I+sqrt(D)·logN inequality on actual ineligible grade gains c'_H/s compared with using w≥K m^s alone. This is genuine additional necessary near-full disclosure, not decoder existence.

## 4. Actual broad banks show why R98 raw warm threshold cannot be necessary

In EVERY hypothetical actual hard sparse original optimizer, original positive native flow on two copies of V with priors μ and true positive arcs has mass≥3/4−o(1). For a mincut residual sets S,T let q=μ(S∩T). Unary bill≥1−q. R98 signed energy on their actual common labels gives arc bill≥q²−diag where diag Σμ_x²/u_x≤K^-1 M^(1−s)=o(1). Thus total≥1−q+q²−o≥3/4−o. Fair random actual bipartition V=X⊔Y retains each true offdiagonal arc in X→Y with probability1/4; some actual partition retains g≥3/16−o, μ(X),μ(Y)≥g, conditional μ_X,μ_Y dominate those original flow unaries. True native on those fixed banks ≥g, yet EVERY y has μ_X(N(y))≤1/(pg) since original positive sparse rows. Thus R98 raw warm≥1/2 cannot be a necessary condition for native success; this is on the SAME assumed hard owner, not a synthetic negative-score toy. General prescribed ordinary ν≤p^(1−ε)μ has raw V(y)≤p^-ε everywhere. Need measured polynomial raw sign or old-price-relative flow; do not make uniform cheap-decoder/warm≥1/2 a necessary part of proving EH. No substitution of these free banks for requested X,Y; this is a method-scope audit.

## 5. Conditional rounding to actual homogeneous packets (from R98)

Given actual code C, posterior k_C and native mismatch total D_B over independent pairs in that SAME context on B, first remove R98 light labels k_C≤τ w_{1−c_C(x)}. Averaged removed mass ≤4τ/3+sqrt(4D_B/3). Remove minority self-prediction color in each context (cross mismatch native costs ≥q0 q1, so avg minority≤sqrt D_B). On remaining single-color heavy labels, sort decreasing old consumed w. Greedily insert labels unless a true wrong-sign conflict to already selected z; selected packet is actual homogeneous. Each discarded x can be charged once to a distinct offending unordered pair x,z, k_C(z)>τ w(z)=τ max(w(x),w(z)), so lost k_C(x) ≤k_C(x)k_C(z)/(τ max w); both ordered mismatch entries counted. Thus deterministic actual per-context packet P_C retains all but
    4τ/3+sqrt(4D_B/3)+sqrt(D_B)+D_B/(2τ)
of actual averaged B mass. τ~sqrt D gives O(sqrt D), exact homogeneous packet at D=0. If only one desired self-bit class selected (for consumed sign), no minority loss and single-class energy light term≤τ+sqrt D. Important: real homogeneous witness now available, not only price-bounded arbitrary list; posterior occupancy still does not imply product/low-leakage across two DIFFERENT contexts or original named banks. See conditional common master and proxy results in companion R51 notes.
