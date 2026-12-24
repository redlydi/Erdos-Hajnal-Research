# R62 — Prescribed-bank native gate: actual cardinal profiles and matched opposite price

PARTIAL. Pin worker and root. Independent audit of Dot3 R139 (139.1–139.6) passed. This strengthens the sufficient measured regime without assuming bounded entropy or replacing prescribed banks. R58 graph-only positive owner, same old m,u,v,s,c,xi,eta,γ and radius Y_G as R139. Write w for consumed old feasible price (its packets have opposite sign to requested e), c_opp for other old price; scalar c remains the complexity penalty. All cuts below actual disjoint X,Y.

## 1. Exact stock rank and opposite-price profiles

For actual proper nonempty S let
    P(S)=exp(−eta/s)(|S|/n)^(c/s)(Y_S/Y_G)^(xi/s).
Original proper Gibbs gives Σ_S m Λ^(1/s)≤P(S) for any pair of actual local feasible prices (Λ is their product ratio to old). Restriction/zero extension of local price is legitimate; for full stock use P(V)=1. With ν(S)=|S|/n, effective d=sγ, K0=(p0+1)^(-xi), define
    R(S)= (m(S)/P(S))^s
        ≥ e^eta m(S)^s max{ν(S)^(-d), K0 ν(S)^(-c)}
on proper S (radius bound R139). Actual old compatible rank β_w(S)≥R(S): normalize w on S, other old price unchanged.

For actual target prior τ, Ω_τ(r)=max{τ(S):S⊂Y,R(S)≤r} with empty contributes 0. For f≥0 and H(f)=max_actual J⊂Y Σ_J w_z f_z, H≥t R({f≥t}). Exact layer cake gives E_τ f≤H(f)·L, L=∫_0^∞ Ω_τ(1/t)dt (ignore t=0). Apply finite downward-hull separation: true packet probability has weighted incidence ≥bτ for b≤1/L, and actual independent label thinning gives exact bτ. Use b<1. This computes a heterogeneous cardinal-mass profile rather than mean entropy. Simpler L≤K^-1∫_0^1 τ*(u)u^(-eps)du from R139 mass-only rank floor and decreasing fractional rearrangement; layercake needs no atom splitting in actual packet output.

If τ≤D m and τ_z≥L0/n on support, then
    R(S)≥e^eta max{D^(-s)L0^d τ(S)^(s−d),
                  K0 D^(-s)L0^c τ(S)^eps}
for S⊂support, using m(S)≥τ(S)/D and ν(S)≤τ(S)/L0. In particular b may be any positive number below 1 and
    e^eta max{(1−s+d)D^(-s)L0^d, (1−eps)K0 D^(-s)L0^c}.
This is stronger on actual heavy grades, not universally positive constant.

## 2. Adaptive incidence, one true law for ALL mincuts

Define B_τ(L)=max total ρ over genuine old compatible packet probability on Y, ρ_z=E[w_z 1_{z∈J}]≤L τ_z, L>0. Downward hull of incidence vectors compact convex. Finite minimax/LP dual gives EXACT
    B_τ(L)=min_{0≤f_z≤1} [H_Y(f)+L Σ τ_z(1−f_z)].
Indeed maximize total of min(available incidence,Lτ) coordinatewise (thinning actual labels), represent min by f in [0,1] and interchange. For any t∈(0,1),q∈[0,1], lower bound
    B_τ(L)≥min{L(1−t)q, t inf_{S⊂Y,τ(S)≥1−q}R(S)}
by testing dual f and its actual high set {f≥t}. Can scale incidence to ensure b_Y=B_τ(L)<1, replace by measured b_Y≤B_τ if needed.

Suppose native maxflow with row σ, col τ, actual signed arc capacity σ_x τ_z/max(w_x,w_z) is <g, 0<g<1. Its genuine mincut supplies A⊂X,B⊂Y with σ(A),τ(B)>1−g and actual native cut sum<g. Restrict ONE previously chosen optimal target packet law to B. Exact incidence ρ≤Lτ, total b=ρ(B)≥b_Y−Lg, no new prior assumption. Define kρ(x)=Σ_{z∈B:e} ρ_z/max(w_x,w_z). Equality absent on disjoint banks. Then Σ_A σ kρ<Lg. R61/R139 Hall mask yields globally feasible w'_x=w_x (1−kρ(x))_+/(1−b), using the actual sliced packet law. On C_r={x∈A:kρ(x)≤r b}, r∈(0,1), σ(C_r)>1−g−Lg/[r(b_Y−Lg)] if b_Y>Lg.

For any actual opposite feasible price β on C (or on a larger actual bank restricted there), define M_β(C)=Σ_C m(β/c_opp)^(1/s). For EVERY actual cold stock C⊂C_r,
    (M_β(C)/P(C))^s ≤ (1−b)/(1−br).
Proof apply proper product-power to w'|C and β|C. Because this holds for every β on the actual C, may optimize β AFTER observing C — no combining different local optimizers or carrying them elsewhere. Define
    L_opp(C)=sup_{β feasible on C} (M_β(C)/P(C))^s,
    Ω^opp_σ(d)=max{σ(C):C⊂X, L_opp(C)≤d}.
Empty allowed. Thus necessary for native failure:
    Ω^opp_σ((1−b*)/(1−b*r)) > 1−g−Lg/(r b*), b*=b_Y−Lg>0.
Violation forces actual native≥g. This profile permits exact source-specific opposite optimization; it strictly includes the fixed normalized opposite price and mass-only cold mask. No inter-stock payment inferred from separate comparisons. Taking equal bτ incidence L=b reduces to R139-style profile with threshold (or integrate r by layer cake).

## 3. NEW matched-prior Jensen test (root)

Avoid threshold losses entirely. On the true mincut A, for any nonempty actual S⊂A with σ(S)>0 define
    U(S;σ)=max_{J true c_opp-compatible in S} Σ_{x∈J} c_opp(x)(σ_x/m_x)^s,
and set β_x=c_opp(x)(σ_x/m_x)^s / U(S;σ) on S. This is a genuine unit feasible opposite price, no assumption of local optimum. Zero σ labels use zero by limit. Its power-tilted prior is EXACT σ|S/σ(S), since m(β/c_opp)^(1/s)=σ/U^(1/s). Apply proper comparison of w' and β on this SAME S:
    E_{σ|S}(1−kρ)_+^(1/s) ≤ (1−b)^(1/s) P(S) U^(1/s)/σ(S).
By convex Jensen,
    E_{σ|S} kρ ≥ [1−(1−b) Q(S;σ)]_+,
    Q(S;σ)=U(S;σ)(P(S)/σ(S))^s.                 (62.J)
As no-native cut has Σ_A σ kρ<Lg, every actual S⊂A with σ(S)>0 must obey
    Lg > σ(S)[1−(1−b*) Q(S;σ)]_+.              (62.J2)
In particular S=A; or test many literal S within A by integration with explicit disjointness. The old trial alone implies Q(S;σ)≥1 by the same proper comparison; the relevant obstruction is residual old-price slack log Q, not entire age or entropy.

If on some tested S of measured σ(S)≥a>0, Q≤ exp(δ), and δ≤b*/2, then (1−b*)e^δ≤e^(−b*/2), so Lg>a(1−e^(−b*/2))≥a b*/4. Contradiction for g below that. For flat σ near uniform on ancient S, Q measures the excess of actual opposite rank over cardinal/mass floor; age may be arbitrarily large yet this small residual regime works. No KL cutoff, no conditional density comparison to an unrelated prior, and no Markov/half-cold loss. Exact full native flow with prescribed unaries follows by maxflow, not merely positive area.

One can minimize Q over alternative source priors by maximizing Σ m(β/c_opp)^(1/s) at local opposite feasible β; associated σ is normalized actual tilt. It is not necessarily a PAID prescribed prior, nor does the optimum have nearzero residual. In actual history-dependent cases all tests must hold per history or on a quantitatively paid class with true conditional caps; separate marginals do not supply joint authority.

## Residual gap

Both orientations' true Q may be large and adaptive receiver income b_Y may small, even if prior is atom-power paid. Full original optimum has not been shown to force Q≈1 or otherwise break native coldness in arbitrary prescribed banks. The new exact profile and Jensen criteria are sufficient/necessary quantitative tests, not unconditional two-bank theorem.
