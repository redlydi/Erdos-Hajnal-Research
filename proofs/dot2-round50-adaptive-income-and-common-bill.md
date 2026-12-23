# Round 50 — Adaptive old-income selector and exact fractional common-bill score test

**PROVEN.** Main synthesis of R49 common packet proxy, R54 true local repricing, R50 fixed-H static rebate, and actual adaptive endpoint decisions. No independence of endpoint law, no transfer of feasible prices from a different owner. Universal positive payoff remains open.

## 1. Adaptive endpoint selector, with entropy cost of its actual chosen priors

Original X,Y disjoint true banks with actual paid priors σ,τ (positive supports) and a true probability Q on required-sign pairs with these marginals. Define old product f=uv and incomes
    A_x=min(1,f_x/σ_x^s),    B_y=min(1,f_y/τ_y^s).
Let R be any actual normalized sublaw of Q of retained mass density at most 1/g (e.g. original event mass g normalized). Choose one real mark O=X with arbitrary measured λ(x,y), O=Y otherwise, on THIS same pair. Put q=E_R λ∈(0,1). Define the two actual *selected endpoint* conditional priors σ'=Law_R(X|O=X), τ'=Law_R(Y|O=Y). Then σ'≤σ/(gq), τ'≤τ/(g(1−q)). They are actual priors for R54 on the two designated banks; they are NOT assumed marginals of one already-legal joint law. A genuine output from R54 will give that law. Assume g,q,1−q inverse-polynomial for use of R50 paid prior rebate Γ=(1−o(1))ξ L_H, and to retain polynomial outgoing mass; without static rebate use Γ=0 for arbitrary positive. 

For a true local consumed-sign optimum G_X=Φ_e(X,σ')−Eσ' log w, its opposite sign gain nonnegative. R50.B at local feasible consumed optimum with opposite OLD price gives
    −G_X≥Γ+Eσ' log A−s D(σ'||σ),
and same Y. Can also use original proper signed score to replace Γ by max(Γ,−ξ log y_local) on each actual prior. No grade truncation. By data processing the true joint R_{XY,O} against Q⊗Law(O) under retaining only marked physical endpoint gives
    q D(σ'||σ)+(1−q)D(τ'||τ) ≤ D(R||Q)+I_R(O;XY).
On actual union with prior ρ=qσ'⊕(1−q)τ', R54 one-sign entropy escape is at least h(q)−qG_X−(1−q)G_Y (use original w feasible on union). Thus
    Δ ≥ Γ+h(q)+E_R[λ log A+(1−λ)log B]
                     −s[I_R(O;XY)+D(R||Q)].            (50.S)
Return entire NEW actual R54 native result by scaling its flow by g² q(1−q), meeting original σ,τ unary and literal relative native arc caps. In particular original m_native≥g²q(1−q)(e²/32)[lower bound Δ]_+³, by R54.1. A feasible lower bracket >log2 would itself contradict actual R54 (Δ≤h(q)). Fixed original atom powers also paid (w≥K m^s).

Choice λ=A/(A+B) yields the particularly clean adaptive gate
    Δ ≥ Γ+E_R log(A+B)+(1−s) I_R(O;XY)−s D(R||Q).        (50.S1)
The selector information is a POSITIVE contribution here because conditional likelihood loss charges the actual selector at s, whereas binary mixing reward has coefficient one. This may force native even when A+B<1 everywhere, e.g. rotating cohorts (.8,.01),(.01,.8) with s small and g=1. It is not a claim that arbitrary cold laws have this structure. Choice λ∝(A^(1/s),B^(1/s)) instead gives
    Δ ≥ Γ+(1−s)h(q)+s E_R log(A^(1/s)+B^(1/s))−sD(R||Q).
May optimize the measured λ and retained R subject to original scale. For an event A+B≥1+δ, take R normalized restriction. Gives Δ≥Γ+log(1+δ)+s log g, both q_i≥δ/(1+δ); direct original cap for polynomial g and sP=o(1). No age threshold needed.

Independent quantile version: let physical g_X=σ{A≥a}, g_Y=τ{B≥b}, actual separate slices (not requiring Q to place both endpoints there), g_i polynomial. Local gain inequality using each normalized slice gives e^(−G_i)≥e^Γ g_i^s times a or b. Optimize binary q as in R54. Then
    original m_native ≥ g_X g_Y (e²/32)
                         [Γ+log(g_X^s a+g_Y^s b)]_+³.
All priors and signs return via actual original denominators. Thus under sP=o(1), superpoly native coldness implies the upper polynomial quantiles of incomes on both named shores sum ≤e^(−Γ+o(1)) (with careful margin, Γ may grow but bracket is logarithmic). In particular one entire chosen shore (possibly varies along sequence) has A≤1/2+δ on all but negligible prior, rather than only alternate high/low responsibility of supplied paired records. In low ξP regime old stationarity interprets this thin income as σ_x/m_x≥exp[(−log(1/2+δ)−o)/s] on that paid stock; original μ mass ≤exp[−(log2−o_δ(1))/s], and if σ≤p^A m^(1−ds), d>0, L_x≥(log2−o_δ(1))/(d s²). The stronger BNSS age floor from R50 may make the latter automatic; do not claim new contradiction from this numeric bound. Truly ultrafine incomes may both be far below e^-Γ.

## 2. Fractional common proxy orientation with NO threshold losses

Use exact old R49 coupled packet LP dual with unaries σ,τ, legal arcs, dual α_x,b_y,c_xy,d_xy and α_x+b_y+c_xy+d_xy≥1. Total objective β =A+C_X+C_Y where A=Σσ α+Στ b, and C_X,C_Y are actual independent-packet support costs on respective shores. On EVERY real legal arc choose c'≤c,d'≤d, c'+d'=t=(1−α−b)_+ (e.g. proportional) and set
    K_x=Σ_{y:e} τ_y c'_xy,   K_y=Σ_{x:e} σ_x d'_xy.
Let γ_U=max actual consumed-sign homogeneous packet I in U of Σ_{z∈I}K_z. Since each physical shore restriction of I is such a true packet, γ_U≤C_X+C_Y≤β−A. Thus K/γ_U is ONE genuine feasible consumed price on the actual UNION (not independently scaled shore prices). If γ_U=0 and retained positive mass below, contradiction directly. For feasible opposite b' on U, f_trial=K b'/γ_U has homogeneous sum≤1 in both signs by each budget and each other factor≤1. Hence BNSS controls its actual joint upper tails by homogeneous lower bound; the j-th largest K_z b'_z≤γ_U/h_H(j). Proper old score at Gibbs prior ∝(K b')^(1/s) yields ∥K b'∥_{1/s}≤γ_U y_T^ξ (support T actual), and if that Gibbs prior itself paid the new Γ rebate improves this factor to exp(−Γ). No assumption such diffuseness always holds.

On the ORIGINAL weak Q toss this actual mark (paying X with mass c', Y with mass d', discard 1−t). Retained g=E_Q t≥1−A by original unary domination. Let Q_m be normalized actual joint law (X,Y,O) of retained; R its endpoint joint, σ',τ' its marginals, π=P(O=X), Z the selected billed endpoint, D the other real endpoint, ρ=Law Z. Its unnormalized actual charged label mass ν=gρ≤K on U and ≤σ⊕τ by construction; any physical homogeneous I has ν(I)≤γ_U. All output labels real and external histories preserved. With reference b0=π σ⊕(1−π)τ, define ONE true law on paying arcs
    B(O,x,y)=ρ_z [actual opposite-shore prior of other endpoint] ·t_O(x,y)/K_z,
where t_O=c' or d'. Normalize by actual K, so B has precisely payer prior ρ. For K_z=0 there is no Q_m payer there; no zero denominator on its support. Direct cancellation yields
    Eρ log K
      =−I_R(X;Y)−D(σ'||σ)−D(τ'||τ)−h(π)
        +D(ρ||b0)+D(Q_m||B)+E_R log t.                (50.Bill)
Indeed Q_m=Q(x,y)t_O/g, R=Q(x,y)t/g, so log Q_m/B=log R−log t−log ρ_z−log opposite prior+log K_z. Expand joint/marginal entropy and the disjoint payer tag. The retention logarithmic debt −E_R log t≤log(1/g) by Jensen E_R 1/t≤1/g. For the threshold-trimmed dual alternative of R49 with c+d≥1/2 and t_O=c/(c+d), etc., normalized true Q on survivors already has t=1, eliminating this final debt at factor 2 price cost; not an independent payer mixture.

On true support A'=suppρ, test SAME feasible K/γ_U and local opposite optimum Φ_opp. If A' proper, old proper comparison gives sH(ρ)+E log K−logγ_U+Φopp≤ξ log y_A'. If ρ paid (g polynomial), R50.B also gives ≤−Γ on the RHS. These are simultaneous ORIGINAL bounds. Combine (50.Bill):
    I_R + Dσ'+Dτ'+h(π)−E_R log t
       ≥ log(1/γ_U)+sH(ρ)+Φopp
                +max(Γ,−ξ log y_A')+D(ρ||b0)+D(Q_m||B).
Dσ',Dτ'≤log(1/g), h≤log2. If full V support use full maximum η distinctly in the radius test; static rebate with proper support as stated. This invoices both payer choices once (including real conditional mark entropy cancellation), and a singular/high-info supplied legal law cannot automatically be called a contradiction. In particular if extra information arose solely from concentration inside physically diffuse legal neighborhoods, D(Q_m||B) pays it back in the SAME score constraint.

Equivalent conditional form from Gibbs on actual K-weighted neighbor prior:
    I(Z;D|O) ≥ log(1/γ_U)+sH(ρ)+Φopp+max(Γ,−ξ log y_A')
                   −log(2/g)−Σ_o π_o D(Law(D|O=o)||original opposite prior).
Proof KL on each real paying row gives E log K≥E log t_O−I(Z;D|O)−ΣπD; actual E[−log t_O]≤log(2/g) by Jensen on 1/t_O. Conditional marginal entropy term≤h(π)+log(1/g) by actual normalization. These invoices need a quantitative gain or informative row breadth on the charged supports to yield a contradiction.

## 3. Clock decoder primal counterpart

One actual marked weak law Q(x,y,C,D) may use dependent source and target row code words, actual pair marginal q_xy, code marginals π_C,π_D and their respective actual conditional marginals π_{C|xy},π_{D|xy}. For each decoded word choose clocks on its true anti-e predicted self-color stock at rates σ or τ, giving physical independent packet inclusion ≥σ_x/(d_σ(x,C)+σ_x) and similarly. Mix those packets with their authentic unconditional code marginals, giving legitimate h,k for R49 proxy. On the true records with both predicted self bits anti-e, thin by
    min(1, [σ_xτ_y/q_xy] [π_C(C)/π_{C|xy}(C)]/(d_σ+σ_x),
            [σ_xτ_y/q_xy] [π_D(D)/π_{D|xy}(D)]/(d_τ+τ_y)).
Sum real code coordinates at fixed pair; each expression separately upper-bounds retained pair by its actual mixed half-cap h_xτ_y or k_yσ_x. Unaries true. Thus retained mass lower-bounds β and yields original direct native by quadratic transfer. No resampling of x,y, independent code marginals only used to build feasible packet mixtures, not assumed law of the given pair. This is a genuine simultaneous width/price test, no claim supplied R95 returns guarantee such distortion/disclosure.

General fixed H remains OPEN; low proxy plus full positive objective still unproved impossible for arbitrary ultrafine physical banks.
