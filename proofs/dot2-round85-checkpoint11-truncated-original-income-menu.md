# R85 CP11 — arbitrary old local price gain, truncated packet income and measured target slack

PROVEN by entropy lane + root extension to fixed actual target. Uses CP02 (distinct-source menu), CP08 (old rank selector), no free substitution. Extends CP09's low-G range to original-price income above actual selector cost; does NOT assert the required inequality in the hard low-income regime.

## Exact arbitrary-gain packet income
Use CP09 notation r=w/tilde w, E_b r≤1, E_b log r=−G. For R≥1, independently retain each actual label of original local Nash packet with probability min(1,R/r). This is an actual compatible subset; original weighted inclusion ≤R b and expected OLD weight
 c_R=E_b min(r,R) ≥ exp(−G−1/(e R)).
Indeed log(r/R)_+≤r/(eR), and Jensen. If additionally discard a set of actual labels of b mass τ in the SAME packet law, lose ≤R τ old expected weight. No local reoptimization after cut. Optimizing R against native error κ yields c_R−Rκ≥e^−G−2√(e^−G κ/e) for R=√(e^−G/(eκ))≥1 (used e^-x≥1−x).

## Fixed-bank menu theorem
Fix disjoint source stocks X_i, true viable priors b_i≤p^A m^(1−gs), required signs, source row ceilings q_i b_i, q_i≥p^-C. Fix actual receiver bank Y with original viable prior ν (Y may be whole V for free recipient; otherwise disjoint from donors or pay same-label collisions). All guards already in fixed physical stocks; no y-dependent ineligible labels improperly counted as compatible. Let G_i be actual compatible log-price gains at b_i, and
 B_Y(ν)=s KL(ν||m)+ξ log(p y_Y(ν))+ξ(1−p E_νθ)−η
for proper Y (omit −η for Y=V).
For fixed k, inverse-poly β,L, assume we seek actual joint mass with receiver ≤ν and source rows q_i b_i, conditional arm cap L b_i(x)/max(w_i(x),w_i(y)). CP02 works verbatim with these y-dependent caps (finite P_i(y) remains finite LP). If joint optimum <β, there exist actual K⊂Y and source trims B_i⊂X_i with
 ν(K)+Σ_i q_i b_i(X_i\B_i)<kβ,
and each y∈Y\K some failed role i satisfying original desired native inventory Σ_{x∈B_i∩E_i(y)} b_i(x)/max(w_i(x),w_i(y))<1/L.
Use original b_i packet thinning above and discard X_i\B_i. For each such failed role, closed conflict inventory κ≤1/L+o(poly) if source/receiver overlap at a label, using b_i(y)/w_i(y)≤poly M^(1−(g+1)s). If distinct, no extra term. Thus actual rank product on every corresponding failure support is at most (1−c_i)/(1−Rκ), where c_i≥e^(−G_i−1/(eR))−R kβ/q_i. Put ℓ_i=max(0,log[(1−Rκ)/(1−c_i)]). CP08 actual conflict deletion proves this with old weight only.

For a selector under ν rather than m, the precise identity is Σw_i KL(ρ_i||m)=KL(ν||m)+I(Y;I). The activity term summed is ξ(1−p E_ν θ), not zero unless ν=m. Choose sparse sign minimizing true y_Y(ν) and include atom rows. All suballocated radii r_i≤y_Y(ν); Σ r_i≤(k+1)y_Y(ν) with residual K counted as role 0. Jensen and I≤log(k+1) give
 (1−kβ) min_i ℓ_i ≤ B_Y(ν)+t log(k+1)
if Y proper (all supports proper); globally use Y=V,ν=m and B_V(m)=0, retaining favorable proper η if desired. More refined CP08/10 selector cost may be used instead. This proves an actual original-score necessary inequality for ANY failed joint placement with these source/target caps. Strict reverse forces positive polynomial joint capacity ≥β. Glue columns at one real y and draw conditional donor product; actual signs and all introduced face caps. For ν=m and fixed k, choose deep polynomial β and L (R large or fixed) so trim/native loss negligible compared t (hard s log p≥c), obtaining sufficient min_i exp(−G_i) > C_* t log(k+1), e.g. C_*=4 late with R sufficiently large. It covers log gains of order log(1/t), not merely tiny gains. For arbitrary Y it succeeds when MEASURED B_Y(ν)+t log(k+1) is below available source receipt, with no explicit m(Y) factor.

Limitations: thin ELIGIBLE inventory only pays old compatible conflicts if receiver-dependent excluded source labels are separately accounted; cannot use arbitrary missing foreign eligibility as if actual nonedge. Hard original R35 does not prove all G_i small or B_Y small on arbitrary pinned banks; in particular CP03 zero general narrow credit remains. For fixed Y and actual ν with high B_Y this is only an exact conditional gate. Dependencies CP02 f2233605, CP08 a25baba1, CP09 80c96fcf, original R35 (1),(2). No different optimizer arithmetic.
