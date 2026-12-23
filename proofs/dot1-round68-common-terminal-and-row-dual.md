# Round 68 — Three-source physical terminal: exact duals and an original-row escape

**PARTIAL. Strict Overlap remains OPEN.** All prices and carriers below are the original ones of Astra R35; actual source networks may be restricted but never replaced by nominal supports. This refines Dot-1 R67.16 and imports the current Dot-2 R47, Dot-3 R95 and Astra R39–40 with their actual scope. A paid common single-step terminal is sufficient in the R67 carrier regime, not a necessary consequence of a strict configuration. Separate two-step arms are covered by Astra R40.

## 1. Sharp accounting of genuinely available terminal loads

Let (T) be a literal physical terminal set, (r=\mu(T)>0). For three actual finite systems let (C_i\subseteq[0,m|_T]) be their convex downward closed terminal-load polytopes. Each includes zero; its support function is (h_i); (r_i(E)=h_i(1_E)). Any additional resources in these definitions remain literal and separate; if used jointly, their pooled bills must subsequently be paid. Define
$$
 F=\max_{d\in\bigcap_i C_i}\sum_xd_x .
$$
Then R67.16 gives (F\le\min_{T=\bigsqcup E_i}\sum_i r_i(E_i)\le3F). A witness (d) at (F>0) gives (W=\{d_x\ge Fm_x/2\}) with (\mu(W)\ge F/(2-F)\) (using (r\le1)). Its common subload (Fm|_W/2) has mass **at least (F^2/4)**, not necessarily (F/2). Normalize only at this explicitly paid loss.

**1a. Genuine single-commodity improvement.** If the systems are ordinary directed networks with independent source, arc and sink upper capacities, their terminal polytopes are polymatroids: maxflow/mincut gives (C_i=\{d\ge0:d(E)\le r_i(E)\ \forall E\subseteq T\}), and cut submodularity gives submodularity of (r_i): writing a minimum cut as the cost of the old source-side open arcs plus the sink ceilings for tested terminals on that source side, use intersection of minimizing source sides for the union of tested terminals and union of minimizing source sides for their intersection. The directed cut costs are submodular and the unary contributions obey the same inequality labelwise. Equivalently, for a prefix of sinks sorted by nonincreasing weights one can augment a maximum prefix flow without losing old prefix occupancy, yielding the usual greedy chain; hence (h_i(f)=\int_0^\infty r_i(\{f\ge t\})dt) for nonnegative weights. In the support dual of R67.16, take multipliers (f_i(x)\ge0,\sum_i f_i(x)\ge1). Choose (U\) uniform on ([0,1/3]), and randomly permute ((U,1/3+U,2/3-2U)) as thresholds ((\theta_1,\theta_2,\theta_3)). Their sum is one and each marginal is uniform on ([0,2/3]). Assign each physical x to an index with (f_i(x)\ge\theta_i); at least one exists. Then
$$
 \min_{T=\bigsqcup E_i}\sum_i r_i(E_i)\le\frac32 F.       \tag{68.1}
$$
Indeed (E_i\subseteq\{f_i\ge\theta_i\}) and averaging gives (\frac32\sum_i h_i(f_i)), then infimize dual prices. This improvement is NOT asserted for arbitrary multi-resource systems such as R40's seven-resource paths.

**1b. Pair surplus, with no polymatroid assumption.** Select actual pair-common loads (d_{12},d_{13},d_{23}) of masses (F_{ij}), attaining the respective maxima, if desired. Average the two relevant feasible loads in each (C_i), and take their pointwise minimum. It is
((\sum d_{ij}-\max d_{ij})/2). Thus
$$
 2F\ge \sum F_{ij}-\sum_x\max_{ij}d_{ij}(x)\ge \sum F_{ij}-r.   \tag{68.2}
$$
Three disjoint missing-color target types with two incident sources each have pair mass (r/3), individual mass (2r/3), triple zero. The threshold is sharp; equality of individual or paired marginals is not enough.

**1c. Actual source disclosure and reverse entropy center.** Choose any three actually feasible equal-mass terminal loads of mass (a>0); their normalized laws are (P_i). Let (I) be uniform on the three indices, (Z|I=i\sim P_i); let (o=\sum_z\min_i P_i(z)). Then (F\ge a o), by thinning. At each z, the smallest posterior of I is (b_z=\min_iP_i(z)/(\sum_iP_i(z))); its mixture average is (o/3). Maximum entropy at this fixed minimum is (h_2(b_z)+(1-b_z)\log2), by averaging the other two coordinates. Jensen gives
$$
 I(I;Z)\ge\log3-h_2(o/3)-(1-o/3)\log2.                  \tag{68.3}
$$
Sharp by cyclic permutations of ((o/3,(1-o/3)/2,(1-o/3)/2)). In particular strictly below \(\log(3/2)\) by a measured inverse-power slack forces an inverse-power common terminal when a is inverse-power. This is a JOINT disclosure test on real feasible flows, not a conclusion of the R95 unary bounds.

Set (G=\max_{d_i\in C_i}\sum_z(d_1d_2d_3)^{1/3}). Then (G^3/r^2\le F\le G): pointwise geom is bounded by ((\min d_i)^{1/3}m_z^{2/3}); Hölder applies on the original labels. The following exact identities additionally match the original score's logarithmic units:
$$
 -3\log G=\inf_{Q\ {m prob\ on}\ T}\sum_i\inf_{d\in C_i} D(Q\Vert d),\qquad
 G=\inf_{f_i>0,\prod_i f_i(z)=1}\tfrac13\sum_i h_i(f_i).  \tag{68.4}
$$
KL to subprobability d is \(\sum Q\log(Q/d)\), with infinity on holes. For fixed d_i the first minimum is Gibbs log-sum, followed by joint infimum, including zero cases. For the second, write (f_i=e^{\ell_i}), (sum\ell_i=0). AM–GM gives exact pointwise infimum even at zero by limits. Finite convex minimax interchanges compact d and convex unconstrained log prices. This is a geometric-mean version of the genuinely physical harmonic test in Astra R39, not its replacement with a different owner. A common reverse-KL center with sum (O_H(\log p)) is equivalent to polynomial F. Forward KL against the old measure alone is not enough.

## 2. Source-only exact dual and literal missing lists

Specialize to three source networks on disjoint-from-T actual priors (\sigma_i), positive arc cap (\sigma_i(s)m_x/\max(u_s,u_x)), terminal cap (m_x). Sources may overlap each other; no shared resource asserted. Dualize ONLY the source unaries with nonnegative prices (t_i(s)). For x let
$$
 D_{i,x}(c)=\sum_{s\sim x:t_i(s)\le c}\sigma_i(s)/\max(u_s,u_x)
$$
and (Q_{i,x}(z)) its increasing generalized inverse, infinite beyond the total. Filling arcs in cheapest-price order in each actual column gives the exact dual
$$
 F=\min_{t_i\ge0}\left\{\sum_i E_{\sigma_i}t_i+
 \sum_xm_x\int_0^1[1-\sum_i Q_{i,x}(z)]_+\,dz\right\}.       \tag{68.5}
$$
Indeed for common column load (m_x l\), cost in each network is integral of its quantile from 0 to l; their sum is increasing in marginal price, and maximize (m_x[l-\sum_i\int_0^l Q_i]). This is finite linear programming duality. Equivalently there exist actual subsets (S_i=\{t_i\le1/6\}) with
$$
 \sum_i\sigma_i(S_i^c)\le6F,\qquad
 \sum_xm_x\min(1,D_1(x,S_1),D_2(x,S_2),D_3(x,S_3))\le2F.  \tag{68.6}
$$
On every z up to the displayed minimum the integral contributes at least 1/2. Conversely for any S_i, assign x to a minimal receiver degree and charge the rest to deleted source supply; this upper bounds F by their sum plus the minimum-degree integral. This does not assume common positive arcs.

## 3. Original weighted Gibbs test for the actual failed-color lists

Use the full original R35 optimizer with sparse positive radius (1/p), old μ,u,v, active prior π, (s,\xi,t=s+\xi,\eta>0), (M=\max m_i); every proper support score is nonpositive at EVERY prior and both feasible weights. On a nearfull actual T assume the concrete lists
(J_x=\{i:D_i(x,S_i)\le d\}) are nonempty except on old mass (\le 2F/d) from (68.6). Let (T'\) be the remaining stock, (e=1-\mu(T')\), (E_i=\{x\in T':i\in J_x\}). All nonempty E_i and residual are proper; e=0 residual omitted. For each nonempty E_i choose any two feasible trial prices ON E_i with log ratio sum (g_i(x)) to the old prices. E.g. normalized actual rank prices, or rooted prices (u_x/r_u(x),v_x/r_v(x)) where r_w is the largest old witness in E_i through x; these are feasible because each denominator dominates the weight of an actual witness through it.

**Theorem 68.5.** For every positive probability vector λ^0 on the used colors, there are three probability laws on actual old sparse open rows with roots **inside E_i** (empty colors ignored), with (\phi_i(x)=\Pr(x\sim o_i)), such that
$$
 E_{\mu_{T'}}\{-s\log\sum_{i\in J_x}\lambda_i^0
                 \exp[(g_i(x)-\xi p\phi_i(x))/s]\}
 \ge \xi+\frac{\eta-s h_2(e)-\xi e\log(1/e)-3\xi pM}{1-e}.
                                                               \tag{68.7}
$$
Proof: test EVERY stochastic assignment (k_i(x)\) supported on J_x, with residual color on the complement, so the actual conditional prior measures barycenter to the original μ. With weights \(\lambda_i=\int_{T'}m k_i\), the exact all-prior original score comparison summed over colors gives
$$
 \sum_i\int_{T'}m k_i g_i+\eta\le
 s[h_2(e)+(1-e)I(i;X)]+\xi\sum_{\rm all\ colors}\lambda_i\log(p y_i).
$$
The original active π contributions cancel before discarding anything; drop the nonnegative residual price gain. The actual residual radius is at most (1/(pe)). For each used i, (\lambda_i p y_i\le pM+p\max_{o\in E_i}\int m k_i1_{N(o)}) since sparse open rows in its actual support are among E_i rows. Apply \(\log z\le z-1\). Replace true I by its upper bound (E_{\mu_{T'}}D(k(.|x)\Vert\lambda^0)). Finite convex minimax exchanges minimum over actual policies and maximum over independent probability mixtures of the indicated actual rows (the entropy term is convex in policy, the row term linear in the mixtures). The pointwise Gibbs minimum is exactly the left side in (68.7). All supports and trial prices are the actual ones of this single owner.

Write (G_0=E_{\mu_{T'}}\min_{i\in J_x}(g_i(x)+s\log\lambda_i^0)). The negative log-sum is at most (\xi p\min_{i\in J_x}\phi_i-G_0(x)) pointwise (choose a minimizing row value). Thus
$$
 p\int_{T'}m\min_{i\in J_x}\phi_i\ge
 1-e+(1-e)G_0/\xi+\eta/\xi-(s/\xi)h_2(e)-e\log(1/e)-3pM. \tag{68.8}
$$
If g_i≥b_i constants, the vector \(\lambda_i^0\propto e^{-b_i/s}\) yields (G_0\ge-s\log\sum_i e^{-b_i/s}\). For actual source stock residual normalized \(\sigma'_i\le2p^L\mu\), a real old flat stable packet of income \(b=(1-s)K(2p^L)^{-s}\) is available by R67. Compare it to any actual old stable set in E_i. Their independent union deletes cheaper endpoints on true positive conflicts; each target old-weight expected bill ≤2db of its own old weight. Hence (1\ge b+(1-2db)\alpha_u(E_i)\), so (g_i\ge\log[(1-2db)/(1-b)]\ge(1-2d)b) by using this normalization, with additional opposite or rooted gains if available. Do not equate packet income with full score.

If the RHS of (68.8) is (1+L_*>1), for each j separately \(p\int m\phi_j\le1\). Therefore
$$
 \int_{j\notin J_x}m_x(\min_{i\in J_x}\phi_i(x)-\phi_j(x))_+\ge L_*/p.
$$
Independently choose the three genuine pivots from these very same row mixtures. On x with j not failed, the event x sees every failed pivot and misses pivot j has probability at least the cubed positive difference (there are at most two failed pivots). Jensen gives expected true mass ≥\((L_*/p)^3\); singleton equality x=o_j costs at most M. Pick one positive failed pivot; it differs from the negative pivot by the opposed bits. A literal source j with sx+ exists because D_j(x,S_j)>d; s is outside T. This is a true positive/negative augmentation with the same x on the actual deficient partition, NOT yet the required private arm and NOT pivots in arbitrary assigned banks. For d≤1/16, b≥2s log3, e inverse-polynomial, b=p^{-o(1)}, the RHS ≥1+b/(8\xi) eventually or already violates its finite row bound. Thus this structural escape works below the old b/t threshold, but need not apply when b≪s or the actual rooted gains are too small. The remaining problem is transferring the genuine pivots to the opposite assigned positive/negative receipt with all old native caps, or excluding the low gain regime.

## 4. Alternative to one-step carrier: actual broad pooled private stocks

This imported R95-oriented attack does not require the two first receipts to share a terminal. Let W,Z_A,Z_B,U be literal disjoint stocks. Let (Q_x\) be an actual normalized common-donor proposal on (N(x)\cap U), with (Q_x(q)\le L m_q/u_q), L≥1, for x∈W. Define (n_i(x)=\sum_{z\in Z_i\cap N(x)}m_z/u_z\), (\phi_i(z|x)\) the normalized weights (if zero the corresponding product vanishes). Independently draw q,z,y given the SAME actual x for this comparison only. Let c(x,q,z,y) be the mass under the original pair law R of literal markers with *all* correct guard, common and private bits on these labels. With the original strict scalar J (Astra 35(5), on requested ab sign if any),
$$
 J\ge L^{-1}\sum_{x\in W}m_x \min(1,n_A(x))\min(1,n_B(x))
                  E_{Q_x\phi_A\phi_B}c(x,q,z,y).                \tag{68.9}
$$
Proof: for every fixed actual a,b,x, each proposal's allowed probability multiplied by its clipped content is at most the corresponding clipped native word content; for U use (1/L\). Swap sums. Disjointness prevents vertex collisions; actual signs remain in c. No donor chord demanded.

For literal disjoint L0 and W let (U_0=\{x\in W:n_{L0}(x)<\delta\}), (f=(1-t)e^{-\xi}), (B_{L0}=f\mu(L0)^t). Real flat old packets in L0 and U0 at conditional original priors have incomes (B_{L0},f\mu(U0)^t) by (40.1) and layercake separation. Their expected conflict deletion costs at most δ/\mu(L0), since true positive native inverse-max ≤ inverse sender price used by n. Thus
$$
 \mu(U_0)\le\min\{1,[(1-B_{L0}+\delta/\mu(L0))/f]_+^{1/t}\}.  \tag{68.10}
$$
Empty U0 trivial. For constant-width W and both donor pools and e.g. δ_i=\mu(Z_i)/8, the two bad stocks have vanishing total mass. A sufficient condition for strict success is then polynomial actual average c on the surviving comparison experiment. In particular with finitely many (at most fixed-power many) real donor cells and actual eligible marker sets A_i,B_j with original R(A_i×B_j)≥poly for every tested pair, uniform guard compatibility throughout their own cells and true common content ≥poly suffices via selecting a largest native donor cell at each x. This is NOT a claimed consequence for arbitrary narrow plantings. Failure now has a precise alternative on such broad stocks: original marker-pair feasibility c is cold on the actual positive wedge. Separate stocks therefore remove one-step F as a logically necessary condition, not the remaining marker joint-payment problem.

## 5. Boundary

R95's receipts distinguish at least two labels of a real cell. Even all its ordinary or atom-power aggregate receiver caps do not give common source overlap, a required-sign native cap or a full-history tariff: an all-positive receiver to the three source labels cannot distinguish them. R40's actual separate path systems remain valid. Sections 1–3 are mathematical common-terminal accounting and a new original-score constraint on its real failure lists; §4 is a genuine alternate conditional route. No full arbitrary-H Strict Overlap proof.

## 6. Nested physical row tests and an actual price-ascent alternative

Strengthen §3 in the same one-step network setting. Use \(n\) fixed nested thresholds \(d_l=d_0Q^{-l}\), \(l=0,\ldots,n-1\), \(Q\ge2\), \(d_0=1/16\); use all actual failure colors \((i,l)\) where \(D_i(x,S_i)\le d_l\). Remove no-deep-failure targets at cost at most \(2F/d_{n-1}\), not once per color. The proof of (68.7)–(68.8) applies unchanged to \(3n\) colors with atom term \(3npM\). Every x in T' has a deepest failed color. If the true Gibbs gains give \(p\int_{T'}m f\ge1+L_*\) for \(f(x)=\min_{(i,l)\ {\rm failed}}\phi_{il}(x)\), all row roots of color \((i,l)\) lie in its real failure stock. Moreover \(\int m f\le3/p\), NOT \(3n/p\), because a deepest failure exists at every x and hence \(f\le\sum_i\phi_{i,n-1}\).

For a nominated j and each l, \(\int_{D_j>d_l}m(f-\phi_{jl})_+\ge L_*/p\), since for \(D_j\le d_l\) the min is no larger than \(\phi_{jl}\), and \(\int m\phi_{jl}\le1/p\). The intermediate bands \(d_l<D_j\le Qd_l\) are disjoint up to the endpoints (lower endpoints strict). Thus some l has
\[
 \int_{D_j>Qd_l}m(f-\phi_{jl})_+\ge(L_*-3/n)/p.          \tag{68.11}
\]
Choose one deepest failed index \(i(x)\ne j\) on this stock, preselect literal positive pivots from \(\phi_{i,n-1}\) and the negative pivot y from \(\phi_{jl}\) independently. Expected old target mass with \(xo_i+,xy-\) is at least the RHS minus M, because \(\phi_{i,n-1}(1-\phi_{jl})\ge(f-\phi_{jl})_+\); the x=y collision is at most M. This is linear, not cubic. The real y is in \(E_{jl}\), and on these same histories \(D_j(x)>Qd_l,D_j(y)\le d_l\). Hence
\[
 \sum_{a\in S_j: ax+,ay-}\frac{\sigma_j(a)}{\max(u_a,u_x)}
 \ge D_j(x)-\max(1,u_y/u_x)D_j(y).                       \tag{68.12}
\]
This follows by subtracting every common positive source contact and comparing its two actual inverse-max prices. Thus either a genuine exclusive source native content \(>Qd_l/2\) OR the actual old price ascent \(u_y>(Q/2)u_x\). In the case \(b/\xi\ge\kappa>0\), \(n>12/\kappa\) fixed, \(s/\xi\to0\), take \(Q=p^C\) for any fixed C, if F is smaller than every inverse polynomial. The true salary bound in §3 gives \(L_*\ge b/(2\xi)\) eventually (using d0≤1/16 and the uniform gain threshold with log(3n)); residual and atom terms negligible. This is a fixed-H quantitative escape if \(n,L,C\) are fixed; no assertion when \(b/\xi\to0\) or when a required earlier cap fails. Even this price ascent is not a stipulated direct private edge at the original apex. A true coarse old atom or compensating opposite price can absorb it: on an actual pair
\[
 (u_yv_y)/(u_xv_x)=(m_y/m_x)^s\exp(\xi(R_y-R_x)),\qquad R_z=\pi_z/m_z.
\]
If one has the actual ratio \((m_y/m_x)^s\le p^{o(1)}\) and clipped activity \(R_y\le O(\log p)\), the alternative \(u_y>p^C u_x/2\) gives \(v_y/v_x\le p^{-C+o(1)}\). One must PROVE those ratio hypotheses on the same pair; R95's grade bound for different testers does not transfer to these pivots.

## 7. Exact two-network broad-stock gate, with full actual caps

For §4, instead of ordinary independent donor proposals use two genuine single-commodity native networks on disjoint literal Z_A,Z_B and common W, origin priors \(\sigma_i=\mu_{Z_i}\), common terminal \(\nu=\mu_W\); arcs \(\sigma_i(z)\nu_x/\max(u_z,u_x)\). Their common terminal max \(F_2\) is exactly \(\min_{W=E_A\sqcup E_B}(r_A(E_A)+r_B(E_B))\) by joining the first network, common terminal, and reversed second network (equivalently the two-constraint polymatroid theorem, or the threshold rounding of §1a with two thresholds uniform on [0,1] summing to one). For \(q_i=\nu(E_i)\) and \(b(S)=(1-t)e^{-\xi}\mu(S)^t\), a real old fractional matching between independently sampled flat stable packets in \(Z_i,E_i\) has expected old mass at least \([b(Z_i)+b(E_i)-1]_+\), by true weighted bipartite vertex-cover duality and the remaining stable budget. Its projected arcs and unaries obey the respective actual inverse-max ceilings, as in Astra 40.13. Scale by \(q_i\) to restore the original terminal measure. Since \(\sum q_i^{1+t}\ge2^{-t}\), we have
\[
 F_2\ge[\min_i b(Z_i)+2^{-t}b(W)-1]_+.                  \tag{68.13}
\]
Thus for old stocks of positive constant mass this is nearly one. It also works under any measured polynomial positive slack in the displayed bound.

Thin to actual common load d and retain \(d_x\ge F_2\nu_x/2\) at loss ≤\(F_2/2\). Both physical conditional donor kernels obey \(h_i(z|x)\le(2/F_2)\sigma_i(z)/\max(u_z,u_x)\); donor marginals under unnormalized d are ≤ original \(\sigma_i\). Append both conditionals and the genuinely supplied \(Q_x\) at the same x; append the OLD pair law R by independent draw (only an experiment to build a sublaw; never a declaration of conditional independence in the old plant). Guard filter at exactly the true c of (68.9). Its mass is precisely \(\sum_x d_x E_{h_Ah_BQ_x}c\). Every donor full arm and x-spoke retains its original price bound at the measured normalizing factors, marker- and other foreign projections use actual product caps of R and stock widths; verify true original pair-law and requested guard bounds as in R67 when using this in a full plant. All these are one physical sublaw. In particular no need to have all three first-step source destinations equal. This closes the deliberately coarse, separated-destination reduced models *if* their macro signs/compatible marker capsules and constant widths persist on a full optimizer. It does not show general R95 receipts have that marker-pair eligibility.

## 8. Fair-flow low-set replacement removes the price inversion

**Stronger conditional structural escape, same true single-commodity networks.** For each i choose a maximum-total actual flow \(P_i\) minimizing \(\sum_x d_i(x)^2/m_x\) among those flows; \(d_i\) is its terminal vector, \(z_i(x)=d_i(x)/m_x\). No reweighting of the owner or of an original price. For every threshold a,
\[
 E_i(a)=\{z_i\le a\},\qquad r_i(E_i(a))=d_i(E_i(a))\le a\mu(E_i(a)).       \tag{68.14}
\]
To see tightness, if another true flow could send more into E, subtract the two flows on the residual network and decompose into genuine augmenting paths (or use polymatroid base exchange). A residual path from the source into an unsaturated E receiver would contradict maximum total. Otherwise net increase into E requires a residual transfer from an outside receiver with \(z_i>a\) to an inside receiver with \(z_i\le a\), maintaining total and caps. The derivative of the strictly convex quadratic along this transfer is negative, contradiction. More formally in the residual graph with reverse sink arcs removed, start from receivers in \(T\setminus E\) as well as the source; a feasible change with increased E throughput must contain a directed path into E from one such start, by flow decomposition. All transfers use the original arc capacities and vertices.

The min of these three true fair loads is feasible common and has mass ≤F. Thus if F is negligible, choose fixed \(n\), \(Q=p^{20}\), \(d_0=p^{-30}\), \(d_l=d_0 Q^{-l}\). Except on mass \(F/d_{n-1}\), each terminal has a deepest fair failed color. The actual mincut into each low set E_i(d_l) has cost ≤d_l. Its source marks cost ≤d_l, terminal marks ≤d_l; on unmarked target x the integral of the remaining true normalized native degree is ≤d_l. Remove target rows of degree >\(\sqrt{d_0}\) (mass≤\(\sqrt{d_0}\)) and all target marks; globally union these losses over \(3n\) colors. Union source marks for each i (≤nd0). After normalization actual residual sources have \(\sigma'_i\le2p^L\mu\) and on each remaining low set degree≤\(2\sqrt{d_0}\). This modification is only in the rank comparison; the original preselected fair flows are NOT changed and their tight-cut inequalities remain valid. Apply the genuine flat packet bound of §3 with \(d=\sqrt{d_0}\), hence gains \(\ge(1-o(1))b\). The log-improved variant of (68.8) follows also by Jensen on the log-radius term BEFORE linear minimax: for any reference color vector \(a_i>0\), \(I\le E\sum k_i(-\log a_i)\), and let \(G_a=E\min_i(g_i+s\log a_i)\) over the actual allowed colors. For every policy, original score yields
\[
 p\sum_i\max_{o\in E_i}\int m k_i1_{N(o)}
 \ge (1-e)\exp\{[G_a+(\eta-s h_2(e)-\xi e\log(1/e))/(1-e)]/\xi\}-3npM .
\]
Linear minimax yields the same bound on \(p\int m f\) for the actual row mixtures. Either this or (68.8) suffices for §6: if \(b/\xi\ge\kappa>0\), choose fixed \(n>12/\kappa\) (increase constant if necessary). The actual residual e is inverse-polynomial, \(s/\xi\to0\), and b is subpower. The surplus \(L_*\ge b/(2\xi)\) or already contradicts the row bound. Applying the same nested-band averaging as (68.11) using \(z_j\) in place of \(D_j\), gives true fork records
\[
 (l,i,x,o,y):\quad z_j(x)>Qd_l,\quad z_j(y)\le d_l,\quad
 x,o\in E_i(d_{n-1}),\ i\ne j,\quad xo+,xy- .
\]
Pivot roots are in their own actual E sets. This is stronger than the price-ascent route after the following robust funding.

**Finite packing.** Use resources x,o,y ordinary unaries m and the two genuine pairs \(xo,xy\) with ordinary product caps (aggregated over l,i). A dual mark at threshold \(1/5\) covers every record. If optimum is below \(\delta/5\) for \(\delta=p^{-12}\), all marked capacities sum to <δ. Ban the marked unary labels from all actual target stocks/row roots; for each of the two marked oriented-pair relations remove pivots whose forbidden x mass exceeds \(\sqrt\delta\), costing ≤\(\sqrt\delta\) of each pivot stock. Recompute the rank and row test on the remaining original stocks (the forbidden pivots can also be dropped from all targets, so e increases only polynomially tiny). Fair load inequalities refer to the unchanged original fair vectors, while cut and norm losses remain bounded under this additional restriction. The unchanged band surplus lower bound is \((L_*-3/n)/p\gtrsim p^{-1}\); for each selected literal pivot pair remove at most \(4\sqrt\delta+M\) bad target mass. Thus an actual record survives ALL marks, contradiction. Give the resulting real law all five capacities, mass at least \(p^{-12}/5\), with opposed signs checked. No requirement of distinct positive pivots if multiple failures; only the one named o is retained.

Append the fixed, actually feasible first-receipt kernel \(P_j(a|x)\) at the SAME x, chosen before seeing y or o. Its source and ax pair use \((Qd_{n-1})^{-1}\) times their original native ceilings, from \(z_j(x)>Qd_l\). Its ay projection at label l is bounded by \(\sigma_j(a)m_y/(Qd_l)\), since the fork's xy law is bounded by \(m_xm_y\) and the true total outgoing source usage of \(P_j\) is ≤\(\sigma_j\). The ordinary true positive product mass between \(\sigma_j\) and \(m|_{E_j(d_l)}\) is ≤\(r_j(E_j(d_l))\le d_l\): that raw true edge product is itself a feasible native flow (all original prices ≤1, both unaries obey their true ceilings). Therefore remove ay+ at cost ≤1/Q per l, at most n/Q total. After this deletion survives polynomial mass of true
\[
 ax+,\quad xo+,\quad xy-,\quad ay- ,
\]
old a-x native, old x-y and x-o ordinary and old a-y product at measured polynomial dilations. Source a belongs to the nominated real source j. The extra pair a-o and foreign signs, the other prescribed source arms, and a full conditional native history law have NOT been forced. This is a genuine same-x exclusive source receipt without a hidden price ascent, conditional on the explicit original b/xi or measured multiscale gain. The low income b/xi→0 regime remains unpaid; taking n unbounded would lose fixed-power width via \(d_{n-1}\). Nor can arbitrary multi-resource systems be substituted for single-commodity fair flows without proving their exchange property.

## 9. Two-of-three carrier below the triple entropy threshold

On one fixed fair low level d, after actual mincut trims as in §8, suppose a physical good stock of mass w (complement e=1-w) has at least r failed colors at EACH vertex among k colors, and every failed-color trial gain is pointwise at least \(b_0\). Use uniform policy over the actual failed labels. Its mutual information is at most \(\log(k/r)\) since its conditional entropy is at least \(\log r\); each actual mass slice has pointwise density ≤m/r. Therefore \(\lambda_i p y_i\le1/r\) (using old atom and sparse-row bounds) for each used color, and log-Jensen gives \(\sum\lambda_i\log(p y_i)\le w\log(k/(rw))\). The residual uses original conditional prior and contributes ≤\(e\log(1/e)\). As in §3 the original \(\pi\) terms cancel. Thus
\[
 b_0\le t\log(k/r)+\xi\log(1/w)
  +[s h_2(e)+\xi e\log(1/e)-\eta]/w.                      \tag{68.15}
\]
If k=3 and r=2, with uniform gain \(b_0=(1-o(1))b\) from actual normalized residual source packets and \(\liminf b/t>\log(3/2)\), choose a sufficiently small fixed \(\delta>0\). If at most δ mass had two or more strong fair scores \(z_i>d\), remove that stock along with already explicitly small mincut/target losses. Every remaining x has at least two failures; then (68.15) contradicts the strict numerical margin. Hence some genuine fixed pair of original sources has simultaneous \(z_i>d\) on constant positive old mass. Thin those two particular preselected fair flows to the same \(d m\) there. This is a true polynomial pair-common carrier, no specified pair nor third source guaranteed. It gives a strict hierarchy of actual extraction thresholds without adding assumptions about compatibility. For r=1 it recovers the old triple threshold of R35 in this ordinary setting, not a new unconditional proof.

## 10. Canonical fair flows recover EVERY existing shared mass

A useful consequence of (68.14), without original-score inequalities: for k real single-commodity networks with common endpoint cap m, preselect maximum-total quadratic-fair flows independently. Let \(J_{\mathrm{fair}}=\int m\min_i z_i\). For any shared feasible load f of total F and any t, \(f(\{z_i\le t\})\le r_i(E_i(t))=d_i(E_i(t))\le t\) (since \(\mu(T)\le1\)). Thus old width where all fair scores exceed t is at least \((F-kt)_+\). By layer cake,
\[
 F^2/(2k)\le J_{\mathrm{fair}}\le F.
\]
At \(t=F/(2k)\) the true common terminal width is ≥F/2, and all preselected fair flows can be thinned there without new row choices. The exponent two is sharp for ordinary network polytopes: a set E of terminal mass ε, complement mass 1−ε; network one with total source cap ε and uniform feasible receiver load throughout T (fair score ε), network two cap ε and all receivers confined to E (fair score 1 on E). Then F=ε and \(J_{\mathrm{fair}}=\epsilon^2\); a third unrestricted system can duplicate the second. This is physical flow accounting, not an assertion that the full optimizer provides F>0.

## 11. Canonical entropic preselection for arbitrary finite cap tables

Section 10's squared recovery extends to the original arbitrary convex downward terminal polytopes C_i (including genuine R40 multi-resource cap tables), by a different auxiliary choice. Let \(S_i\) be the actual union of reachable terminal labels. Choose \(h_i\in C_i\) maximizing \(\sum_{x\in S_i} m_x\log(h_i(x)/m_x)\). A jointly positive feasible load on S_i exists by finite averaging; the maximum exists with positive entries there. This is only an auxiliary choice inside the ACTUAL flow polytope, not a new graph optimum or repricing. Put \(v_i(x)=h_i(x)/m_x\) on S_i, zero off S_i. Directional differentiation toward any actual d∈C_i gives
\[
 \sum_{x\in S_i}\frac{d_x}{v_i(x)}\le\mu(S_i).
\]
For a feasible common d of mass F, d is zero off the intersection of supports. Since \(v_i\le1\), \(\max_i1/v_i\le\sum_i1/v_i-k+1\). Cauchy and \(d\le m\) yield
\[
 F^2\le\left(\sum m_x\min_i v_i(x)\right)
             \sum_x\frac{d_x^2}{m_x\min_i v_i(x)}
 \le \left(\sum m_x\min_i v_i(x)\right)[k-(k-1)F].
\]
The independently preselected entropic terminal flows thus recover at least \(F^2/[k-(k-1)F]\) common mass. Also for \(K_{\rm joint}=\sum_x m_x\prod_i v_i(x)\), generalized Hölder applied to
\[
 d_x\le (m_x\prod_i v_i(x))^{1/(k+1)}
             \prod_i(d_x/v_i(x))^{1/(k+1)}
\]
gives \(K_{\rm joint}\ge F^{k+1}/\prod_i\mu(S_i)\ge F^{k+1}\) (trivial if F=0). This is an actual independent acceptance experiment GIVEN THE SAME x with original prior m on T: accept in each system with probability v_i(x), then sample its genuinely certified input metadata conditional at x. Each per-system old cap is preserved since the other acceptance factors are ≤1. Pooled resources and the joint foreign signs must still be checked; they are not consequences of the terminal-only objective. This extends canonical carrier recovery without the single-commodity exchange theorem; tight low sets and the fair price-free fork of §8 STILL require those real networks. Most importantly, nothing here shows \(F>0\) from full original optimization.
