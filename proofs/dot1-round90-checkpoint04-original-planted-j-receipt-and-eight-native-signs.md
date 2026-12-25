# DOT-1 R90 CP04 — original planted J receipt, all required guarded signs paid below relative radius

**PROVEN measured subradius regime; the unconditional forcing of this regime remains OPEN.** Same R35 LOG, not R64 LOGCARD. Dependencies CP03, CP01, R35 equations (4),(5),(20); Hall, audit and root selector. Synced Dot2 R74 CP04 7cfc54cf0495530cd83cb6ce30201cb357e39b34 and CP05 e41dd6b9d4f134294c7718c232f35d7a909d3957, Dot3 7c88c3e7b1dce7ae7a44d3807c64045fb696480f, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Exact deterministic-marker guarded bound

Fix disjoint actual A,B,U, r=m(U), w*=max actual marker row in U. Assign each y in U a real positive marker a(y) in A and b(y) in B, arbitrarily, retaining literal actual graph for EVERY sign. For x let d_A,d_B be ordinary mass among actual neighbors y of x whose assigned marker of respective color misses x. Define κ_x as ordinary ordered y,z mass of genuine guarded opposite-private tuples with chosen markers a(y),b(z). In the product of those two neighbor sets, failure of either private cross nonedge accounts for ordinary area at most w*(d_A+d_B), by fixing the chosen marker before summing the other endpoint. Thus d_A d_B<=w*(d_A+d_B)+κ_x, implying min(d_A,d_B)<=2w*+sqrt(κ_x). Nonresidual neighbors in either chosen color give at most 2rw* total ordered mass, by fixing y and its actual marker. Hence actual E<=4rw*+sqrt(rΞ), Ξ=sum_x m_x κ_x. This is stronger and simpler than CP03 for chosen markers; no fake negative arises when an eligible positive-marker edge is removed. Under CP03 measured subradius (90.4) and r polynomial it gives Ξ>=p^-D uniformly for EVERY such choice and every retained U'≥r/2.

## 2. Original cap selector and actual negative flag payment

Fix actual common donor q and actual marker priors σ_A,σ_B (for original planting they are precisely the real conditional marker distributions given q, independent). Assume genuine marker→U positive laws γ_A,γ_B with source marginals ≤σ_A,σ_B, target columns ≥δ m_y on each y∈U, and true arc caps
    γ_A(a,y) ≤ L σ_A(a)m_y/max(u_a,u_y)
and symmetric B. All L, 1/δ polynomial, σ≤p^C m^{1-ds} for fixed C,d. Assume U actual physical width r≥p^-A and (90.4). Old prices fixed and uv≥K0 m^s.

Consider finite packing LP on actual guarded five-role records. In addition to generic caps prod m^{1-Bs} on every face, impose ordinary U singletons m, marker singletons σ_A,σ_B, true signed pair caps with original native denominator on the four positives ay,yx,xz,bz and four negatives ax,bx,az,by (for marker-source pairs use σ_marker m_source/(max original consumed prices); use L on supplied positive laws). Also impose the actual original conditional receipts:
   (a,b,x)≤σ_A(a)σ_B(b)m_x,
   (a,b,x,y)≤σ_A(a)σ_B(b)m_x m_y/u_y,
   (a,b,x,z)≤σ_A(a)σ_B(b)m_x m_z/u_z.                 (90.4a)
Every cap refers to literal typed face on same graph.

If optimum β is too small (β<p^-D1 with D1 fixed sufficiently large after A,C,d,c,δ,L,D), mark all saturated faces. First delete saturated U singletons (total old mass≤3β), marker singletons (prior mass≤2β), and actual flagged positive marker-own arcs from supplied γ. Their true total γ loss ≤O(β) since the LP cap equals its supplied upper bound on such arcs. Remove actual y where either residual column <δm_y/2, loss O(β/δ) mass. Keep actual U0 width≥3r/4. The retained per-y conditional marker law P_y(a)=γ'_A(a,y)/γ'_A(·,y) satisfies
   P_y(a)≤(2L/δ) σ_A(a)/max(u_a,u_y),
   sum_{y∈U0}m_y P_y(a)≤(2/δ)σ_A(a).
Likewise B. In particular P_y(a)≤p^C' m_a^{1-(d+1)s} using old K0, with fixed C'.

Choose shared independent Bernoulli panels of actual marker labels, inclusion R_a=m_a^{1-Bs} with sufficiently large fixed B (B s<1 late). For each y calculate Z_y=Σ_{panel}P_y(a)/R_a. Mean 1, variance≤max P_y(a)/R_a≤p^C' M^{(B-d-1)s}=superpoly small. Discard y with Z_y<1/2 on either panel: expected ordinary loss superpoly, hence high probability retained U1≥r/2. For each good y choose actual marker from panel proportionally to P_y(a)/R_a. Conditional on panel the assignment may be arbitrary independent draws across y; unconditional
   Pr(y good and a(y)=a)≤2P_y(a), 
because panel inclusion R_a cancels, and Z_y≥1/2. Use independent A and B experiments; for bounds on joint assignments use separate good-in-A and good-in-B events (actual retained event is a subset), so for fixed y,z their assignment marginals factor in the upper bound. Thus
   sum_y m_y Pr(a(y)=a,good)≤(4/δ)σ_A(a),
   m_y Pr(a(y)=a,good)≤(4L/δ)σ_A(a)m_y/u_y.
Same B. All selected own positives avoid flagged actual pairs.

For any saturated marker-source negative pair face, total expected ordered ordinary source triple mass with that assigned marker and flagged actual negative face is ≤ (4r/δ) times sum of σ_marker m_source over flags, ≤ O(rβ/δ), as old price≤1. This includes both apex guards and both foreign private negatives. Saturated source positive seam flags lose ordered triple mass ≤O(rβ) by their native cap sums. For (a,b,x) flags of (90.4a), expected triple weight lost ≤ (16/δ²) times sum of its caps, by independence across the two marker panels and summing y,z; for (a,b,x,y) flags use the pointwise m_y selected-marker bound and aggregate B bound, cost ≤(16L/δ²) times sum of its caps; mirror z. For each type of face its saturated cap sum is at most β (projection total β). These estimates are upper bounds for actual weighted triples, not an independence assertion on the final chosen record. Fairly choose D1 so the sum of ALL these expected losses is o(p^-D). By Markov, with probability 1-o(1) over panel/representative experiments we have U1≥r/2 and ordinary total loss ≤p^-D/2. By §1, for EVERY resulting assignment on U1, guarded source triples have weight≥p^-D. Thus remaining actual guarded source triples avoiding ALL the special marked faces have weight≥p^-D/2.

Independently sample original U at rates m_i^{1-Bs}. CP03 weighted triple variance calculation applies to these actual qualifying triples, yielding existence of one such sampled triple with probability 1-o(1). The actual markers were selected in the shared panels. Every remaining marked generic face has probability of being fully sampled at most its generic cap (independence of label panel inclusion, disjoint banks and distinct actual labels), irrespective of subsequent marker choices. Summed expectation over all generic face types ≤31β. Thus positive probability of an actual tuple avoiding every saturated face, contradiction to finite LP maximality by augmenting by its minimum strictly positive slack. Consequently β≥p^-D1 for fixed D1. All eight required signed pair native faces, both original marker singleton priors and original conditional marker-pair/apex receipt (90.4a) hold simultaneously, not just generic caps. No claim exact equality with full prior needed for a positive paid sublaw.

## 3. Recover actual original R35 scalar J, not merely a free tuple

Use exact original planting from R35 §1: τ=μ_{D'} on planted common donor q, original conditional marker law R_q=σ_A^q⊗σ_B^q supported on actual q-positive marker labels, R=Σ τ R_q. Assume on a τ-mass at least p^-C0 of actual q the inputs §1–2 hold with fixed uniform exponents, U_q⊂D∩N(q), excludes q, marker banks the actual conditioned original priors (not reselected), and disjoint actual roles. The extra q-edges to y,z are allowed; q is an actual common donor. The other marker sign can be kept as it really is (R35 does not impose it). Positive and negative private signs all literal.

Let G_q(a,b,x) be the actual projection of LP law of §2 on marker pair and apex, and zero on other histories. From (90.4a), summing only literal eligible y,z:
   G_q ≤ R_q(a,b)m_x min(1,n(x,P_ab),n(x,R_ab)).
Here n(x,F)=Σ_{y∈N(x)∩F}m_y/u_y, P and R_ab are the two private word cells, as R35. Define barG=Σ_q τ(q) G_q, of total mass≥p^-(C0+D1). Then same inequality holds with R in place of R_q. No loss of original q or marker association; this is one genuine physical history law integrated by its original q-first distribution.

Original planting τ(q)≤p^β m_q and σ_A^q≤p^h μ_A, σ_B^q≤p^h μ_B. Discard pairs with R(a,b)<p^-C2 μ_A(a)μ_B(b), losing ≤p^-C2 actual R-mass and hence barG-mass, choose C2>C0+D1+2. On remaining pairs the actual posterior τ(q) R_q(a,b)/R(a,b)≤p^(β+2h+C2)m_q. Since every used q∈Q_ab∩N(x), G_q≤R_q m_x gives
   barG/(R(a,b)m_x) ≤ p^(β+2h+C2) n(x,Q_ab).
Both private and common receipts hold at the SAME physical a,b,x. Write f=barG/(R m_x) on retained pairs, zero otherwise; 0≤f≤1. It follows that the product of the three truncated native loads in original J is ≥p^-(β+2h+C2) f³. Jensen under the actual R⊗μ probability gives
    E_R J ≥ p^-(β+2h+C2) (mass barG_retained)^3 ≥p^-J0.
This is the actual R35 STRICT OVERLAP inequality on the explicit measured subradius + nearfull-supply regime, not just a free physical configuration. Uniform constants require polynomial q-mass of these hypotheses on the ORIGINAL planting.

## 4. Honest open gate
Need derive on a polynomial mass of original q the simultaneously broad stock U_q⊂N(q), both supplied true old-price red laws and relative marker row width w*/r≤p^(-1-c), OR replace (90.4) by another actual guarded triple extraction with the same own-marker selection robustness. Full R35 does not yet imply this. CP05 Dot2 arbitrary-relation heavy/far offers an alternative good branch; heavy branch must still be paid. CP04 Dot2 age-cycle can be used only for actually EH-certified thin completion sets on one paid omit-one law; cannot use arbitrary H-freeness of a guard cell as such a certificate. Thus overall status PARTIAL.
