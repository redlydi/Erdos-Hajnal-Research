# Round 49 — Original cold-radius refund and two-sided physical field competition

**PROVEN original-price tests.** Two independent price/terminal investigations, synthesized on the R35 full original optimizer. Complements R48.RC (one-sided service) and R68 fair terminal tests. Neither positivity of the required surplus nor separation of the two internal fields is asserted in general.

## 1. Cold-radius refund, with no price-tail loss

Fix disjoint actual X,Y with true prescribed probabilities σ,τ. Work on T=X∪Y and one pair of positive prices a',b' FEASIBLE TOGETHER on this same actual induced support. Fix required sign e; define r_X,r_Y as the maximum of the largest atom and maximum actual internal open e-row probability under σ,τ respectively. Set ρ=λσ+(1−λ)τ for 0<λ<1, static V=sH(ρ)+Eρ log(a'b'), and R=max(λ r_X,(1−λ)r_Y)>0. Let c=Σ_{xy=e}σ_xτ_y be raw genuine cross sign mass (≤unit native). For arbitrary d>0 remove both sets of cross rows with opposite prior degree>d. The removed actual ρ-mass ε≤c/d by Markov (using their mixture weights). On the remaining actual support, true conditional e-radius ≤(R+d)/(1−ε). With the SAME feasible prices restricted to each of the two disjoint supports, the original proper-support comparison gives V_good≤ξ log((R+d)/(1−ε)) and V_bad≤0. If T=V and ε=0, use full maximum η instead. When ε>0 both supports proper; empty stocks omitted. Thus using EXACT entropy of the physical partition,
    V−ξ log R ≤ ξ d/R+ξε(1+log(1/R))+s h₂(ε)                (49.RR)
(with +η only for the full untrimmed support exception). The price contribution on deleted rows was never bounded by their mass times a maximum logarithm: it is paid by their OWN actual proper comparison. At d=√(cR), t0=√(c/R)≤1/2, RHS≤ξ t0(2+log(1/R))+s h₂(t0). For c=0 use the limit and the true internal radius. This proves polynomial old native (and simultaneous atom-power cap if σ,τ have the corresponding unary bounds, since raw στ meets native w≤1) whenever there is a measured inverse-polynomial strict static surplus with R≥p^-C fixed.

At balancing λ=r_Y/(r_X+r_Y), both internal unnormalized row radii equal R. Define S_X=sH(σ)+Eσ log(a'b')−ξ log r_X and S_Y similarly with the same jointly feasible prices, then
    V−ξ log R = λ S_X+(1−λ)S_Y+(s+ξ)h₂(λ).
The individual S_i are genuine fixed-price signed scores; separately optimized prices on X and Y cannot silently be combined. This condition is stronger than just observing positive entropy of the choice of bank.

## 2. Arbitrarily overlapping history mixture, original drift cancels

For actual history weights α_h with conditional ρ_h as above, let barρ=Σα_hρ_h, g=Σα_h Eρ_h log(a'_hb'_h/(uv)), I=Σα_h D(ρ_h||barρ). From original R35 stationarity,
    Σα_h(V_h−ξ log R_h)
     =η+g+ξ Σα_h log[(1/p)/R_h]+ξ(E_barρ R_old−1)
         −s[D(barρ||μ)+I],
where R_old(z)=π_z/m_z is original active field. Here all log price gains refer to feasible prices on their own actual supports. If barρ=μ, old active drift cancels exactly and D=0. No condition on overlap of the supports or common dictionary; no separate witness choices are claimed compatible in an output law.

If R_h≥r=p^-C (or larger measured common floor), put cbar=Σα_h c_h and z=√(cbar/r)≤1/2. For histories with t0≤1/2 average the previous bound by Jensen, including zeros. The others have weight at most 4z² (Markov) and V_h−ξ log R_h≤ξ log(1/r) by old comparison at proper T_h. For full supports handle η distinctly, or explicitly subtract their weighted η. Thus the sum of static surpluses is at most
    ξ(2+log(1/r))z+s h₂(z)+4ξ log(1/r)z².
An inverse-polynomial positive measured original surplus forces an actual inverse-polynomial average raw required-sign law on these identical banks/histories, not an external path; old unary/native and atom bills as in §1. This is a strict entropy-to-radius criterion, not automatic positivity on arbitrary cofibers.

## 3. Two-sided full row field at a specified old prior

Let U=X∪Y (or any actual proper support) with base probability ρ>0 on U, actual feasible reprices log ratio ℓ_z=log(a'_z b'_z/(u_zv_z)), and e the required sign. Let r=max(largest ρ-atom, max e-open row mass under ρ), λ0=s/ξ, R_z=π_z/m_z. Define
    H_z=R_z+ℓ_z/ξ−λ0 log(ρ_z/m_z),
    A_z=1+H_z−Eρ H,
    g=1+log(pr)−Eρ H−η/ξ≥0
by the original proper comparison. If U=V use η=0 in this last g (full maximum comparison); original R_z remains unchanged. Define Γ(w)=sup_{E⊂U,ρ(E)≤w} Σ_{E}ρ_z (A_z)_+. For 0<t,w≤1/8, there exists ONE actual row selector Ω supported on U (open rows or singleton atom rows) with root unary ≤ρ_z/w, such that
    ‖EΩ[row]/r−A‖_{L¹(ρ)}+
        t^-1 EΩ[1−ρ(row)/r] ≤ δ,
    δ=[(1+t)(Γ(w)+g)+8λ0(t²+w)]/t.                     (49.F)
For multiple row types at same physical root the summed root mass meets the cap. This controls OVER-service as well as deficient service, unlike separately applied RP1 lower demands.

Proof: fix arbitrary real |f|≤1 and any actual deleted E with ρ(E)≤w. Write k=(1+t f)1_{U\E}, C=Eρ k≥(1−t)(1−w)>0, and compare on the true remaining support at ρ'=ρk/C and SAME feasible prices. Its actual selected e-radius r' satisfies
    log(r'/r)≥Eρ' H−Eρ H−g−λ0 D(ρ'||ρ).
Use e^a≥1+a, multiply by C, to get C r'/r≥Eρ k A−Cg−λ0 C D. Bound C D≤Var_ρ(k)/C: log x≤x−1, Var(k)≤E(k−1)²≤t²+w and C≥(7/8)²; the weaker constant 8 suffices. A true root outside E attains r' on remaining support, with singleton rows included. Restoring the nonnegative contribution of (1+t f) on deleted labels only increases its numerator on U. Since ρA=1, for this actual row
    Eρ f·row/r−(1−ρ(row)/r)/t ≥ Eρ f A−δ.
Indeed lost signed A mass is at most (1+t)Γ(w), Cg≤(1+t)g. For this f, acceptable actual roots have ρ-mass >w, since otherwise delete their entire stock and contradict the same test. Thus choose a true probability over acceptable roots (one acceptable row per root), with root cap ρ/w. Finite convex minimax over all such admissible row selector mixtures and f in the unit L∞ ball supplies ONE Ω serving every test with the row deficit penalty. The deficit is nonnegative by definition r; maximizing dual L∞ gives exactly (49.F).

## 4. Internal-only field separation on original named banks

Now take ρ=α σ+(1−α)τ on the original disjoint banks, 0<α<1, with their actual priors. Let d_int be the minimum ‖EΩ'[internal row]/r−A‖_{L¹(ρ)} over all genuine selector probabilities with cap ρ/w, but every row restricted to its own root bank. (Singleton retained.) Drop the cross contacts of the Ω from (49.F), leaving a feasible internal-only comparison selector. Its true lost field has L¹ cost at most
    2α(1−α) c/(w r),
by summing genuine cross pair probabilities of the old selector root and target (both directions, using root cap, c raw actual cross sign mass). Consequently
    c ≥ [w r/(2α(1−α))] [d_int−δ]_+.                  (49.F2)
The same lower bound holds for simultaneous native+atom capacity after the measured original unary normalization. Unlike a sum of unrelated unilateral tests, d_int is a single convex program with one shared root budget and a two-sided target. This is a sufficient strict direct gate when r,w and separation slack are inverse-polynomial. No inference that d_int−δ must be positive for arbitrary cold banks. A bank may already serve the appropriate portion of A by its internal actual rows; g and Γ(w) can be too costly in a narrow role.

For a genuine family of actual histories and reprices on proper supports, the averaged defect g has exact formula
    E g_h=1+E log(p r_h)−E_barρ R_old
             +λ0[D(barρ||μ)+I]−g_logprice/ξ−η/ξ,
with g_logprice the actual averaged logarithmic price gain as in §2. Barycenter μ cancels the active term once; no independent active rows are glued. This and (49.RR) locate two different ways of paying old rank/degree cost on the original physical carriers. The unresolved task is to force enough calibrated surplus or two-sided field separation on arbitrary prescribed narrow banks using fixed H and the full positive optimizer.
