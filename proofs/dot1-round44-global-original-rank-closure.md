# Round 44 — full original-price tests after physical destruction

**PARTIAL.** We prove an energy refinement of the full proper-support comparison, a two-price payment on a genuine mixed failure partition, and a square-deletion rank test for arbitrary residual coloring (with the genuine weighted cost of a physical endpoint mask). We do not obtain general Erdős–Hajnal. The unconstrained finite pinned-return formulation is false even with exact local native capacities on all correct-sign entries.

Original notation: mu, u, v, p=y_V(mu)^(-1), active density f_i=pi_i/mu_i, s,xi>0, t=s+xi, lambda=s/xi and r=2+lambda. The positive original score is eta. All test supports below are proper real induced supports, and feasible trial prices are tested against the original full comparison (2) of [Astra Round 35](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md). For an actual prior rho on T write
    B_rad(T,rho)=s D(rho||mu)+xi[log(p y_T(rho))+1-E_rho f]-eta.
No different original optimum is chosen.

## 1. Full proper-support comparison with actual ENERGY

Let G_T(rho) be the actual maximum full log price gain at rho. For E_sigma(T;rho) define original actual unordered sigma-sign pair mass plus sum of atom squares; sigma can be positive or negative. Then, separately for either sign,

    G_T(rho) <= B_en(T,rho; sigma)
             :=sD(rho||mu)+xi[log(p r E_sigma(T;rho))+3-E_rho f]-eta.    (44.1)

In particular use the minimum of the established radius bound and the two energy bounds. This improves the R43 energy statement for a constant hereditary rank ceiling: here the actual *local optimized log gain* is controlled on any given physical posterior, without assuming that this optimized gain persists on restrictions.

**Proof.** Fix any feasible pair of true trial prices a',b' on T, then restrict them unchanged to each actual subset in the proof. Put
    q_x=f_x+xi^(-1)log(a'_x b'_x/(u_xv_x))-lambda log(rho_x/mu_x)
on the positive support. For F >= min q let z_x=rho_x min(1,exp((q_x-F)/lambda)), so q_x-lambda log(z_x/rho_x)>=F. Apply (2) with the restricted feasible prices to each actual nonempty S using z_S/z(S). Exact entropy algebra yields
    p y_S(z_S/z(S)) >= exp(eta/xi-1+F) z(S)^lambda.
This lower bounds the maximum of the raw open row and atom on the chosen sign after multiplication by z(S). Remove an actual maximizer. Charge its square if the atom is chosen, or its real surviving incident pairs otherwise. Different deletion steps never count an unordered pair twice. Summing the integral of a^(1+lambda) over removed mass gives
    E_sigma(T;rho) >= E_sigma(T;z)
          >= exp(eta/xi-1+F) z(T)^r/(pr).
Set W=sup_F exp(F/r)z(T). With m=min q, Fubini gives integral_m^infty z(T) dF=E_rho q-m+lambda. The actual scalar envelope z(T)<=min(1,W exp(-F/r)) and W>=exp(m/r) give E_rho q<=2+r log W. This proves (44.1) after rearranging, then maximize over the genuine feasible trial prices. QED.

Let actual disjoint T_i partition T, w_i=rho(T_i), rho_i=rho|T_i/w_i. With the convention that zero-mass parts are absent, we have
    sum w_i G_Ti(rho_i) <= B_rad(T,rho)+t H(w)
and separately
    sum w_i G_Ti(rho_i) <= B_en(T,rho; sigma)+t H(w).                  (44.2)
The radius term restricts with at most factor 1/w_i. The energy proof uses sum E_sigma(T_i;rho|T_i)<=E_sigma(T;rho) and
    sum w_i log(E_i/w_i^2)<=log(sum E_i)+H(w).
The active term averages exactly over these true physical classes. Thus one may not replace conditional radii by the ambient radius, but one can use measured smaller internal mean energy rather than a single exceptional row. Bounds apply to any real prior, not an asserted old objective under transported weights.

## 2. Two-price covariance on complementary physical rows

Take actual outside stable and clique packets of old expected weights a,b (normalized ambient budgets one). On each x in the original proper target T let h_+(x)=E min(1,old stable conflict weight at x/u_x) and h_-(x) the analogous old clique conflict fee for the actual negative sign and price v_x. Conflict weights use actual neighbors (respectively actual nonneighbors), without graph edits. For an actual target witness J, removing the cheaper of x and its packet conflicts yields
    sum_{x in J} w_x(1-h(x)) <=1-a_sign
in the corresponding sign. By convex mixing with the original vector, BOTH trial prices
    u'_x=u_x(1-z_+ h_+(x))/(1-z_+ a),
    v'_x=v_x(1-z_- h_-(x))/(1-z_- b)
are simultaneously genuinely feasible for 0<=z_i<1. Union deletions in the one consumed sign are counted once. Using log(1-zh)>=h log(1-z) and optimizing independently gives
    G_T(rho) >= D_Ber^-(E_rho h_+||a)+D_Ber^-(E_rho h_-||b).          (44.3)
D^- means KL when its first probability is below the second and zero otherwise. This is a joint two-price comparison, not twice the use of one sign's budget.

Suppose the actual surviving masks have a real split T=T_+ disjoint-union T_-: no chosen positive contact from the first source survives on T_+, and no chosen negative contact from the second survives on T_-. With q=rho(T_+), genuine restoration/deletion integrals e_+,e_- give E h_+<=min(1,1-q+e_+), E h_-<=min(1,q+e_-). The integrals are charged under the original packet unaries and actual target prior, with one inverse max-price per conflict. If these bills vanish, for every split the lower bound is at least
    0, if a+b<=1;
    -2log(sqrt((1-a)b)+sqrt(a(1-b))), if a+b>1.                    (44.4)
Indeed minimize D_Ber^+(q||1-a)+D_Ber^+(1-q||1-b), where the upper-sided divergence vanishes below its second argument. When a+b>1 the unique interior minimizer between 1-a and b has odds sqrt((1-a)b/[a(1-b)]), and the outside intervals cannot improve it. Formula (44.4) is robust via (44.3) with the actual e's. Compare to min(B_rad,B_en) on ONE actual prior. Arbitrary pivot profiles are permitted once the real mixed split is proved. For two inputs both consuming stable or both clique price, (44.3) is not a two-price bound.

## 3. Price an arbitrary residual endpoint coloring via its actual root law

Take the one-diagonal square of [Dot-3 Round 49 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5b93fd8e89af9db3a9ba6c0eb262b468acab71a9/proofs/dot3-round49-one-lap-return.md), and apply its physical deletion tau<=2 beta only there. Four role banks are disjoint. Let zeta be one actual retained left-root law of mass m>0; at b it has two real endpoint priors rho_{0b},rho_{2b} supported on the remaining left arcs. Their actual integrated marginals are bounded by the original nu_0,nu_2 after any specified rescaling. This is only one two-armed left law, not a global joint cycle. Let sigma_D be the original actual prior on rival pivots. On the right arcs assume *available* capacity at least L nu_i(x) sigma_D(d)/max(w_i(x),w_i(d)) on every genuine required sign. The prices w_i are separate appropriate old stable/clique prices, not transported to another bank.

For fixed b,d define t_i(b,d) as the sum of rho_{ib}(x)/max(w_i(x),w_i(d)) over those genuine right arcs still present. Because the deletion killed every real square, any surviving two-arm product across this b,d has its endpoints outside the allowed physical mask S. Hence
    t_0 t_2 <= E_{b,d}
      := sum_{(x,z) notin S} rho_0b(x)rho_2b(z) /
                    [max(w_0(x),w_0(d))max(w_2(z),w_2(d))].          (44.5)
Use the lower unaries clause only for old packet clipping, never to assert ordinary independence of differently rooted completions. If S is all endpoint pairs then this term is exactly zero.

For every b choose actual clipped packets on rho_{ib} with incomes a_i(b) and caps R0 rho_{ib}/w_i. For each real d choose one of the two indices i(b,d), forming real classes D_i(b). Against each left packet compare one genuine local R1-clipped packet on that class under conditional sigma_D. The average of the two normalized class budgets has entropy toll at most t H(class|b), by (44.2). The weighted native payment is

    bar A <= 1-exp[-B-t avg_b H(class|b)-1/(eR1)] + paid,             (44.6)

where B=min(B_rad(D,sigma_D),min_sigma B_en(D,sigma_D;sigma)) on the real right bank,
  bar A = (1/m) integral a_{i(b,d)}(b) d zeta(b) d sigma_D(d),
  paid <= (R0 R1/m) [tau/L + integral t_{i(b,d)}(b,d) d zeta d sigma_D].
If D is the whole carrier, use the corresponding global-score version (no -eta) and ensure each local test is counted in its proper scope; in the four disjoint-bank setting D is proper.

**Proof.** On one true class of sigma_D-mass s_i the honest clipped right income is at least exp(-G_i-1/(eR1)). Removing actual cheaper endpoints of every original conflict in the union yields
    a_i+exp(-G_i-1/(eR1)) <= 1+R0 R1 C_i/s_i,
where C_i is the actual deleted-plus-surviving old cost integrated against rho_i and sigma_D on the class. Different true classes form a partition so multiplying by s_i cancels the normalization of all fees once. Average -log of this inequality using weights s_i d zeta(b)/m, and use (44.2) and convexity of -log. An actual deleted ordered pair appears with total left barycenter bounded by nu_i, so its integrated cost is at most its one native deletion charge divided by L. Summation gives (44.6). No partition type count appears. QED.

Pointwise choose the index maximizing a_i-R0 R1 t_i rather than the index of the smaller raw t alone. By (44.5) its payoff is at least
    (a_0+a_2-sqrt((a_0-a_2)^2+4(R0 R1)^2 E_{b,d}))/2.
This follows by solving for the common payoff at which the two nonnegative t-values could have their permitted product; if either chosen payoff is already larger the bound is immediate. The penalty relative to min(a_0,a_2) is bounded by both R0 R1 sqrt(E) and (R0 R1)^2 E/|a_0-a_2| (second only for a nonzero gap). Thus strict excess over the measured original score contradicts absence of a polynomial capped square, with explicit scale when m, L, R and the weighted mask are controlled. In particular with S all pairs there is no payment for the complexity of residual coloring itself.

Optional common profile: if both right signs are needed, take the genuine local log optima on D and their actual matched old incidence densities r_s=u/u'_D,r_c=v/v'_D. Thin both packet laws to density min(r_s,r_c,R1). With G_D the full log gain, their shared total is at least
    1-sqrt(1-exp(-(1+4/(eR1))G_D)), R1>=4.
Indeed each density has integral <=1; after clipping the log loss is at most (4/(eR1))G_sign by the refined old clip (R43), Jensen gives Hellinger affinity at least exp(-(1+4/(eR1))G_D/2), and Cauchy bounds affinity by sqrt(tau_D(2-tau_D)). This gives a second true payment when both source rank budgets are material, even if individual color masses are uncontrolled. It does NOT force G_D small.

## 4. General signed H: what is paid, what remains

With d actual consumed projections per legal tuple, fractional packing dual plus thresholding gives beta_H<=tau_H<=d beta_H including true shared multiplicities. Only the one-extra-mask square has the special 2 beta proof above; with both required diagonals the two independently chosen arms may violate the other diagonal. Even a finite fully optimal owner has that obstruction (see audit).

A fully general *conditional* power lower bound is available without a master law: on every true required pair cut of specified relative polynomial widths, a native subflow of sufficient mass and bounded logarithmic relative entropy gives ordinary polynomial mass of threshold pairs. Greedy exposure of the true unaries then gives the full sign table; this is Dot-3 R49 §7, and all its cut-width and entropy assumptions remain necessary inputs here. It cannot be inferred merely from exact matching of supplied pair unaries.

Exact first unpaid implication in the asymptotic stabilized program: enforce the favorable original score / actual conditional income balance in (44.6), or force polynomial priced robustness on *all* true destructive deletions from the old optimizer on prescribed roles. In particular neither an ordinary tiny diagonal mask nor a short physical path pays the double-inverse moment (44.5). No universal general-H rank contradiction, strict overlap or cyclic return has been derived. The width-free finite version is refuted in the independent audit.


## 5. Mixed right signs: a broad negative rail pays an ordinary diagonal error

In §3 suppose the first right rail requires a negative sign and sigma_D=mu_D, with w_D=mu(D). At actual (b,d) let delta(b,d) be the rho_0b fraction missing the required surviving negative arc. Its integrated value is at most m/(p w_D)+tau/L. The true wrong positive bit is bounded by the original positive degree of each physical endpoint; a true deleted negative arc costs at least L nu_0 sigma_D because v<=1 and the actual barycenter is dominated by nu_0.

Let zeta_b be the actual rho_0b product rho_2b mass outside the allowed endpoint relation. Fix 0<ell<1. Trim z at b if its forbidden column has rho_0b mass >1-ell (conditional loss at most zeta_b/(1-ell)); trim d at b if delta(b,d)>=ell. On the surviving real rectangle, any surviving correct positive arc d--z would have an actual left endpoint in both its permitted mask column and the surviving negative set, since their masses sum to >1. Thus every genuine required positive entry there has been deleted. Compare actual clipped stable packets on rho_2b (income a_2(b), cap R_C) and the true sigma_D (income a_D, cap R_D), first paying the stated trims. The old budget then gives

    integral (a_2(b)+a_D-1) d zeta(b)
      <= R_C/(1-ell) integral zeta_b d zeta(b)
         + (R_D/ell)[m/(p w_D)+tau/L] + R_C R_D tau/L.               (44.7)

All terms are physical and in particular the endpoint error in this mixed regime is ordinary, not a double inverse moment. The test only needs one left conditional old income. It is not a claim for all-positive or ultranarrow pivot regimes.

## 6. Atomic direct-edge payment by the true original score slack

Let disjoint fixed banks A,B have any actual priors rho_A,rho_B and real mixture rho=lambda0 rho_A+(1-lambda0)rho_B, 0<lambda0<1. Write E_S for minus the fully optimized original score at the actual indicated fixed prior on S (thus E_S>=0 on a proper support, and at the full original rho=mu its value is -eta, not zero). In one consumed sign let w0 be the genuine mixed local log optimum, and w'_A,w'_B the separate local optima. Set Delta_i=E_rho_i log(w'_i/w0). They are nonnegative by restriction of a feasible mixed price. True entropy decomposition, with the opposite mixed optimum feasible on both restrictions, gives

    K=lambda0 Delta_A+(1-lambda0)Delta_B
     <= E_T-lambda0 E_A-(1-lambda0)E_B
        +s h(lambda0)+xi log(y_A^lambda0 y_B^(1-lambda0)/y_T)
     <= E_T-lambda0 E_A-(1-lambda0)E_B+t h(lambda0).                 (44.8)

Here T=A union B and y_T>=max(lambda0 y_A,(1-lambda0)y_B), using the actual atom and both actual row maxima. This handles arbitrarily skew weights without changing the owner.

Independently draw real matched old homogeneous witnesses for the two local optima. Give each selected label connector weight min(w0,R w'_i), a common feasible price bound. Its expected income is >=exp(-Delta_i-1/(eR)) by the log clipping test and E_rho_i(w0/w'_i)<=1. Trim actual labels where w'_i<c w_old (loss <=R c from old feasibility). Independent actual packets and the weighted bipartite cover theorem now buy DIRECT true sign mass at least

    [ exp(h(lambda0)-K-1/(eR))-1-2R c ]_+ / R                         (44.9)

with source unaries <=rho_A,rho_B and true pair cap rho_A rho_B/[c max(w_old,x,w_old,y)]. The division by R pays unaries. Weighted log-sum supplies the exponent; the connector minimum and good real atom tails give the cap with one inverse old price. Original prices w_old never become w0 on another owner. In particular NO desired sign on the actual disjoint roles forces E_T-weighted E_i >=(1-t)h(lambda0) by taking R large then c small. Formula (44.9) gives both signs from a measured strict gap, independent of raw widths; the optimizer does not universally force this gap. At balanced midpoint it is stronger than asserting that a near-affine separate price curve merely predicts a sign.

For a separate energy-based true cut, on an actual sign-conflict graph with diagonal allowed and original feasible homogeneous weight w, let alpha be maximum real old homogeneous weight, and E(p)=sum over ordered conflict pairs or equality of p_x p_y/max(w_x,w_y). For every nonnegative actual p, E(p)>=p(T)^2/alpha. Normalize and minimize on the finite simplex. On the positive support all quadratic KKT row values equal E. Greedily choose the remaining label of largest w and remove its actual closed conflict neighborhood; the removed p mass is <=w_x E. The selected real witnesses are homogeneous, proving the bound. Equality is obtained on a real maximizing witness with p proportional to w there. Applying the inequality to any positive linear mixture of the two true cut measures of masses a,b gives cross intensity at least
    ab/alpha - sqrt((E_A-a^2/alpha)(E_B-b^2/alpha)) - D,
where D is the actual cross diagonal mass sum rho_A rho_B/w on common labels. If this lower bound, less any separately paid true mask cost, is >=kappa on every Hall subcut with masses summing above 1+epsilon, native multiplier 1/kappa buys real sign mass >=1-epsilon. There is no minimum bank width here, but the two old internal energies really must be bounded.

## 7. Physical grouping of destruction and a robust ordinary-leg exit

One must distinguish the structural separator of Dot-3 R49 from a numerical cap-cover estimate. The following independent proof allows any extra masks, including both diagonals. With DISTINCT consumed coordinate types group the fractional optimal cover weights into pairs of types and any remaining singletons, with total costs ell_j. Choose thresholds z_j summing to one. For each pair group build the actual BIPARTITE graph of its coordinate pairs that can co-occur and whose two dual lengths sum to at least z_j (it suffices to include the larger actual set of all physical arm paths where appropriate). Dividing its two fractional lengths by z_j yields a weighted fractional vertex cover. Integrality buys actual distinct raw-coordinate deletions at cost <=ell_j/z_j. For each singleton group delete entries at length>=z_j. Every legal record hits some high group because its fractional sum is >=1. Thus
    tau <= (sum_j sqrt(ell_j))^2.
Limits of thresholds at zero are harmless. For arbitrary H with distinct coordinate types use this or the general d/2 bound of R49, whichever is smaller; with shared pools use the general d bound counting multiplicity. For the four-ring group into its two genuine arm paths. If both diagonals are masks but not budgeted, the new proof still gives the numerical two-group bound <=2 beta, WITHOUT asserting the endpoint missing-arm coloring of R49. If BD is budgeted, add its singleton cost under the square root. After deletion, for any actual allowed (a,c) with two real surviving middle fibers, every correct BD entry between those literal fibers must already have been deleted (or the required sign did not occur). Thus original price can now be tested on these real middle fibers, not on falsely declared missing arms. The finite audit gives an exact instance where both arms survive yet all BD completions are wrong.

A genuinely robust sufficient exit in the ORIGINAL one-extra-diagonal setting does not care about profile complexity. On each arm A→P_j→C let the first leg have an actual, already native-capped, ordinary pair law Q_j of mass >=1-epsilon_j and unaries <=the old priors, and pair density <=L_j relative to their product. On every real second-leg cut with relative P_j-width >=1/(2L_j) and C-width >=delta_j assume available native capacity >=kappa_j. After ANY actual deletion of total old cost tau<min kappa_j, each first Q_j loses at most tau. Except for A-width <=2(epsilon_j+tau), every actual a still has genuine surviving first-leg support of width >=1/(2L_j). For such a the no-return C set has width <delta_j, since otherwise the entire true second-leg cut was paid for deletion. The real endpoint relation on each arm thus misses product mass <=2(epsilon_j+tau)+delta_j. If the literal allowed endpoint mask has ordinary mass b_S, no deletion of cost
    < min(kappa_left,kappa_right,(b_S-delta_left-delta_right-2 sum epsilon_j)/4)
destroys all squares. Combine with R49 to lower-bound paid beta by half this quantity when it is positive. This tests ALL deletions, not only a selected color certificate. An already ordinary-capped path counted as a direct edge would not furnish Q_j. New grouping likewise does not earn two additional foreign signs automatically.

A useful global calibration: for ANY actual prior rho and feasible old price pair on a physical support, E_rho(uv)<=y_T(rho). In its sparse sign put f_x=rho_x/y<=1, sum_{y~x} f_y<=1. Heavy opposite prices v>.5 form an actual stable set; give each heavy x the initial interval of measure f_x v_x inside [0,1]. Greedily give each light label a measurable subset of that measure disjoint from already colored neighbors. If no heavy neighbor, total forbidden plus requested measure <=.5(f_x+sum neighbor f)<=1. Otherwise choose adjacent heavy j whose assigned interval is longest: all heavy neighbor intervals are nested, and the total is at most (1-v_j)+f_j v_j+.5(1-f_j)<=1. Uniform time gives actual stable witnesses with marginals f v; their old stable budget yields the claim. Swap u,v in the opposite sparse sign. In particular the score is at most s log sum(uv)^((1-xi)/s) by Jensen and log-sum. This helps audit finite positive-owner countermodels; it does not yield EH.


## 8. Two quantitative sharpenings on measured true scopes

**Quadratic old-cap slack bound.** Let m_L be the TRUE native maxflow on actual disjoint A,B at multiplier L. From (44.9) with c=1/L, for every R>0,
    h(lambda0)-K <= 1/(eR)+log(1+R(m_L+2/L)).
(The clipping proof works at every positive R.) Optimizing the upper linear bound on the logarithm gives
    m_L >= (e/4)[h(lambda0)-K]_+^2 - 2/L.                            (44.10)
Equivalently tiny cap mass forces an explicit original score debt at least
    (1-t)h(lambda0)-2 sqrt((m_L+2/L)/e)
on the left of (44.8), when not retaining the exact radius credit. A mixed near-saturation certificate for these same real roles is sufficient even with ultralight atom prices. Full original optimality does not guarantee such a certificate on arbitrary prescribed supports.

**Prescribed second diagonal with real pivot posteriors.** Let Q be an actual capped AC endpoint sublaw in its required physical mask. Let rho_B^s,rho_D^s be actual true arm-pivot posteriors at the same endpoint record s; their complete arm projections are already paid. With correct BD sign price w, use independent genuinely R-capped old packets under those same posteriors, of incomes a_B(s),a_D(s). The true conditional conflict-cover inequality supplies a BD matching mass at least (a_B+a_D-1)_+. Integrate to Delta. Arm projections of this actual signed record are bounded by R times old arc caps. The BD projection has cap at most R² l κ on true correct entries, with
    κ=nu_B nu_D/max(w_B,w_D),
    l=(integral rho_B^s tensor rho_D^s dQ)/(nu_B nu_D).
If native BD capacity covers L0 κ on ALL true correct BD entries, deleting values with l>L and scaling the entire law gives
    beta >= [Delta-R² integral_{l>L} l dκ]_+ / max(R,R²L/L0).        (44.11)
A measured L^(1+zeta) estimate against this true priced κ gives the same by Hölder. This prices the very actual second diagonal, not an ordinary independent substitute. Neither the old pairwise marginals nor large full-bank old ranks imply Delta or its weighted tail at the SAME physical endpoint. The audit gives a fully optimal finite example with every full-bank pair income sum >1 but low old rank in the only common pivot fibers.

When the true left-root color operator K=1{endpoint pair admits remaining left arm}-theta has small centered operator norm k on the original endpoint priors, complete monochromatic support rectangles have product volume at most (k/(1-theta))² or (k/theta)², by testing their indicator functions. More generally, if a REAL left root b has genuine normalized conditional endpoint caps <=L_i/max(w_i(endpoint),w_i(b)) against the original priors (include actual root-loss if needed), both conditional L² unit-prior norms have product <=sqrt(L_0 L_2/[w_0(b)w_2(b)]). A supported left product gives expectation of K exactly 1-theta, so
    w_0(b)w_2(b) <= L_0 L_2 k²/(1-theta)².
There is an analogous right test with theta. Thus high-complexity pseudorandom failure forces all such ACTUAL funded roots onto measured low prices. For opposite consumed signs this is the original product u_b v_b. The old singleton floor only then bounds atoms from above; it gives no lower bulk atom mass to force a contradiction. This is a genuine spectral alternative, not a way to fake a monochromatic rectangle.


## 9. Use an actual R43 complement debit without transferring it to a new support

Suppose one real W of width w has already certified G_(V minus W)(mu_(V minus W))>=g in the original stable/clique score. For actual disjoint A,B⊂W let T=A union B, v=mu(T), rho=mu_T. Expose T, its ONE genuine leftover W minus T, and the actual complement V minus W in the original comparison; cancel pi only across that actual partition. Its entropy is h(w)+w h(v/w). Dropping nonnegative gains on the leftover gives

    E_T <= [t h(w)+t w h(v/w)-(1-w)g-eta]/v.                        (44.12)

Here E_T is minus the actual optimal proper score, as in (44.8), not a rank claimed to inherit directly from the complement of a different support. If w=c exp(-1/t) and actual g/w>=1-O(t), the numerator is O(tw). Every v≫tw has E_T=o(1), so balanced true A,B therein get BOTH direct signs under the native caps by (44.8)–(44.10), regardless of raw atom width. Original flow-cut certificates in Round 43 can provide such W when their hypotheses really hold; mere overlap, or any two unrelated receivers, need not. Conversely a missing literal direct sign gives the matching necessary upper bound on the verified g with the entropy penalty v(1-t)h(mu(A)/v).

For the mixed split of §2 an alternative direct cost lower needs only the sum of the two expected losses, at most 1+R C for measured old deletion bill C. Choose the SAME trial damping z=1-e^-a for the two feasible prices. Then the gain is at least
    sup_{a>=0} [-a(1+R C) - log((1-a_+ + a_+ e^-a)(1-a_- + a_- e^-a))].
Thus, with true score upper B, C has the explicit lower bound
    R^-1 sup_{a>0} [(-log((1-a_+ + a_+ e^-a)(1-a_- + a_- e^-a))-B)/a-1]_+.
This applies on one true mixed failure partition of physical rows; it does not infer a pivot partition from naked no-H.


## 10. A fixed three-wing residual can pay by its actual sparse row decrement

Here F is the literal missing wing, m=mu(F)>0, and B contains only genuinely eligible, already tested other-arm centers, of real mass w>0. Do not select different guards. Let 0<b<=w, let ell=mu-m mu_F-b mu_B be the ONE actual remainder measure of mass r0>0, and let D_raw=1-p times the largest unnormalized actual sparse-sign row or atom in its support (upper-bounding y for this actual remainder). With d the true positive old inverse-price integral between mu_F and mu_B, put theta_L=1/(eL)+log(1+L²d). Let
    Delta_F= -max_feasible E_muF log(a'b') - s H(mu_F)
use both correctly normalized local prices on this true wing. Then necessary is
    eta+m Delta_F+(m+b)h(m/(m+b))
       <= m[s log(1/m)+xi log p+t]
          +b[s log(1/w)+xi log(p y_B)]+s b²/w
          +xi(b-D_raw)+(m+b)theta_L.                                (44.13)

Indeed independent actually clipped stable packets on F,B yield
    m G_F^s+b G_B^s >=(m+b)h(m/(m+b))-(m+b)theta_L
by real cheaper endpoint deletion and the weighted log-sum inequality. Compare ORIGINAL (2) only on B and ell/r0 with mixture weights b,r0 and use G_F^s<=G_F. Exact pointwise stationarity gives
    m G_F=-m Delta_F-m eta+xi m log p+xi(m-pi(F))+s m log(1/m).
The active drift cancels with the exact two remaining parts. Actual residual entropy is at most m+b²/w since (w-b)log(1-b/w)<=-b+b²/w; its radius costs at most m+b-D_raw by log x<=x-1. These give (44.13). Strict reverse excludes these same failed fixed centers, rather than a path to another bank. We do not infer D_raw≈b, or that d is small relative to m for a prescribed atomically thin wing.


## 11. A measured information-only destructive bound for a negative pivot chord

Let Q be a true endpoint record sublaw of mass m>0 and let Phi be its actual product of conditionally independent true arm-pivot choices at the same endpoint history Z. Each outer arm and any paid endpoint mask is already native-capped, and each true pivot unary is at most its old unit prior nu_B,nu_D. Require the remaining pivot chord BD to be negative. Suppose prescribed native BD capacity covers L nu_B nu_D/max(v_B,v_D) on every true required negative. For arbitrary actual destructive deletion of old cost tau, keeping all outer arcs removes Phi-mass at most tau (union over consumed entries). Hence under normalized Phi the actual BD pair lies with probability at least 1-tau/m in the union of the wrong positive sign and the deleted correct negative entries. Under the old product this union has mass at most
    delta0 + tau/L,   delta0<=1/[p max(mu(B),mu(D))],
using whichever other original-bank row bound is smaller, and v<=1 for the deleted entry cost. Roles are disjoint; include any collision separately otherwise.

Write Binfo=D_KL(Phi_hat_BD || nu_B tensor nu_D). Binary log-sum gives
    Binfo >= (1-tau/m)log(1/(delta0+tau/L))-log 2
whenever delta0+tau/L<=1. Thus for every e in (0,1),
    tau >= min(e m, L[exp(-(Binfo+log 2)/(1-e))-delta0]_+).          (44.14)
There is no circular assumption of robustness: the argument tested EVERY physical deletion of cost tau with the stated caps, using one real pretested history. Product conditional on the same Z implies
    Binfo <= min(I(B;Z),I(D;Z)) + D(Phi_hat_B||nu_B)+D(Phi_hat_D||nu_D),
with the last two terms at most 2log(1/m), or zero for exact unit bank unaries in a unit law. A single measured low-information true pivot side is sufficient if the sparse log cost leaves polynomial slack. Mere stationarity does not bound that information, and this negative-chord argument is not a positive-edge extraction.
