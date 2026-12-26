# DOT-1 R109 CP05 — Globally feasible Bernoulli price test and uniform colored-root obstruction

PARTIAL; no LOGCARD comparison. Prior CP04 0402c63f84e2e81b17c3e3f4c5ffffe64afa8ae5. Inputs CP37/38 (Astra 5afdf148/0190ba3f), R109 CP02/03/04, Dot2 R91 CP10 b75b51136dee65c93c1ab8310aa97ad781deb45f, Dot3 R232 9111aa76e89b1428e24a0c0e249f811fc6a4493f. Original old u everywhere.

## 1. Exact feasible price field from actual weighted source witnesses

Take ANY random actual stable source packet P (fractional vertex capacities bounded by original u also allowed), expected old charged weight b in (0,1), and expected source inclusion capacity bounded by g_q. If full vertex inclusion with probability π_q, g_q=u_q π_q. For all x define closed-contact invoice f(x)=min(1, sum_{q∈N[x]} g_q/max(u_q,u_x)) for full inclusion. More generally use g_q/u_x if only arbitrary fractional capacities without an inclusion bound; the following proof uses full inclusion or independent Bernoulli trimming of actual vertices. 

For any actual stable I, Hall from P to I (old prices) plus one dummy 1−u(I) follows by appending any source subset to I outside its CLOSED neighborhood (even if supports overlap). Each real edge capacity≤min(u_q,u_x). Averaging source draws yields real mass≤sum_{x∈I} u_x f(x) and total real mass≥b+u(I)−1. Therefore sum_{x∈I}u_x(1−f(x))≤1−b, simultaneously for EVERY actual original I. The global new stable weights u'_x=u_x(1−f(x))/(1−b) are feasible, allowing zero as a limit. For any λ∈[0,1), use the positive globally admissible convex combination u^λ=(1−λ)u+λu'. No graph edit, no price reoptimization, no separate owner.

For ANY actual prior ρ, on its true physical support, set a=Eρ f. By concavity of log on a chord,
 Eρ log(u^λ/u)≥(1−a)ln(1−λ+λ/(1−b))+a ln(1−λ).
If a<b, optimize λ=1−a/b (limit λ=1 for a=0). This gives exact gain at least d_Ber(a||b)=(1−a)ln((1−a)/(1−b))+a ln(a/b). For a≥b use λ=0, gain 0. Denote the one-sided function d_-(a,b). In particular R35 (2) forces B_T(ρ)≥d_-(a,b), with the true full/proper distinction. This one FIELD is feasible globally for this source, even though its selected λ can depend on the comparison prior. Fixed-original-prior first-order also directly forces E_m f≥b, no entropy charge.

## 2. Adaptive visible prior: exponential debt tradeoff, no target ratio truncation

For CP37 original i=(a,b), set b=b0 and source flat packet g_q=b0 σ_i(q). On Z_i⊂00, equality is absent and f≤min(1,b0 d_i(x)), d_i=sum_{q~x}σ_i(q)/u_q. Use CP04 adaptive actual environment e, retained event E with mass h, ρ_e≤D m supported on Z_i. Put a_e=Eρ_e f, α=E1_E a_e. CP37 Cauchy gives α≤D sqrt(max(1,b0 B)L_A L_B J_*). (CP04 wrote b0B without max; valid eventually since B≥p^d and b0 B→∞. This is the general coefficient.) The new globally feasible field implies G(ρ_e)≥d_-(a_e,b0). d_- is convex in a (smooth tangency to zero at b0), so
 E1_E G≥h d_-(α/h,b0).
With superpoly J_* and polynomial densities this has asymptotic threshold −ln(1−b0) rather than b0/C_R; no assumed small local G, no local source price substitution. In particular use the exact true B_T upper in CP04. If ρ_e not wholly supported on Z_i, simply include ρ_e(Z_i^c) in the upper bound on a_e. No actual success claimed for arbitrary support.

**Two local priors, stronger exponential tradeoff.** For true conditional σ_i on actual Q, take its actual local stable log optimizer a_i and saturated witness. With r_q=u_q/a_i(q), G_i=−Eσ_i ln r, Eσ_i r≤1. Thin its actual vertices independently by min(1,R/r_q) for R>1 and additionally by 1−δ (δ>0), so g_q=(1−δ)σ_i(q)min(r_q,R)≤Rσ_i(q); total b_i∈(0,1) and
 b_i≥(1−δ)exp(−G_i−1/(eR)).
This uses Jensen and ln_+(r/R)≤r/(eR). Apply §1 to the actual thinned source law. On Z_i f_i≤min(1,R d_i). Thus α≤D sqrt(max(1,R B)L_A L_B J_*). Exact bound G_e≥d_-(a_e,b_i). For all 0≤a≤1,b∈(0,1), this implies
 b+exp(−G_e)≤1+2a+2 H_bin(a).
Indeed for a<b, exp(−G_e)≤(1−b)^(1−a) exp(H_bin(a)); t^(1−a)≤(1−a)t+a by concavity, exp(H)≤2, exp(H)−1≤2H. For a≥b use exp(−G_e)≤1 and b≤a. Hence
 E1_E[(1−δ)exp(−G_i−1/(eR))+exp(−G_e)]≤h+2α+2h H_bin(α/h).
Take polynomial R growing, δ inverse-power, under superpoly failure α superpoly. In particular for bounded debts G_i,G_e on a polynomial mass event their sum cannot be uniformly separated below 2ln2 (AM-GM, choose R and δ), sharper than CP04 linear threshold. Actual two-sign upper costs from original R35 apply separately to these two real support comparisons; no summing of overlapping budgets as if free. Deep root banks can have large true G_i, and visible Y not necessarily broad. This still does not activate the missing case.

## 3. Uniform actual split-root rank and multiplicity

Fix polynomial C=p^c and integer k≥2, L>1 fixed, on one realized retained (i,U,V,K) from CP37 with independent original saturated K. Any adaptive root probability τ≤Cσ_i chosen after environment satisfies CP02 prescribed-source diffuse theorem into that SAME K, with CP02 b=p^-o depending on C,B; relative deficit d+tail=o(1). Normalize by b. Guard removal (K outside actual 00) costs u(K outside X_i)/b. Arcs before normalization ≤Lb C σ_i(q)u_x/max(u_q,u_x), columns≤u_x. Therefore removing Z_i costs after normalization ≤max(1/b,LC) D_i(K), by scaling BOTH caps with max(1,LbC). These bounds hold pointwise against ALL such τ. On good environments with u(K outside X_i)≤p^-γ and D_i(K)≤p^-E0 for E0>c+2, losses=o(1). Probability of bad environments o(1) from actual original guard expectation p^-c_D+2/p and CP37 under J_* superpoly; choose γ<min(c_D,1). 

For each actual q define
 h_q=sum_{x∈K∩(X_i minus Z_i)∩N(q)} min(1/k,L u_x/u_q).
If σ_i{h_q<1−ε}≥1/C for fixed ε>0, take τ proportional to σ_i on precisely that realized set. It obeys τ≤Cσ_i. The CP02 cap after normalization bounds every retained row by τ_q h_q, contradicting total ≥1−o(1). Hence on the SAME good environment σ_i exceptional mass<C^-1. This is a uniform quantified assertion without union bound over adaptive subsets; k,c,L,ε fixed first. Partition eligible receivers according to the entire missed private set, breaking ties deterministically. At least one color has truncated weighted contact sum≥(1−ε)/2, hence at least k(1−ε)/2 distinct genuine positive guarded q contacts in that color and old rank ≥(1−ε)u_q/(2L). Deleting any fixed r<k contacts from a color loses at most r/k. Thus robust weighted split contact abundance, not solely cardinality. This is still a failure structure rather than a contradiction; each color may consistently miss one wing. Does not entail common receiver.

## 4. Audit boundary

All old Hall inequalities use closed contact during matching, remove equality on literal 00; the source prior is unchanged under the adaptive test up to a stated capacity density and never treated as an original optimizer. §1 direct field works with actual full/independently thinned source vertices; no arbitrary fractional sharper max-price cap asserted. CP04 and §1 independent audit passed; sharp C_R clipping cost follows CP03 while this alternative uses no target clipping. CP10 localized switches remain compatible but cannot guarantee visible union or pay full actual cut cost. First unpaid implication remains forcing a polynomial-mass q-compatible common-visible receiver, or a full original B_T violation on adaptive split cuts. No full proof.
