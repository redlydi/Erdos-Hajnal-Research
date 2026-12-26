# R101 CP03 — any proper-mass actual stock, exact giant-component radius, and ancient native oriented repair

**PROVED, original R35.** Strengthens CP02 small-stock hypothesis to m(S)<=1-kappa for any measured common deficit kappa>0 (inverse polynomial suffices), with no inflated atom, no EH certificate for S, no min atom. Separately proves prescribed oriented whole-exterior repair on any actual one-native-price pair law at arbitrary ages. Exact conditions differ from arbitrary mixed-profile placement.

Sources: R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16; R23 aa5c84ba7ed91d0088025f30620a8a92d847e7b3; R101 CP02 ebed444d251657b2fe22830cd67de1e4cf06c68c; R100 CP03 087d0e1ef174e3fcab6ee02280ae0fff742a657a; late actual Dot1 R118 CP02 12d25c29ad5280838921a0457f76d0f9ae789931, Dot3 R242 7540ee965cc99053f7e89f5cd56a25516c2e3101. Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Proper-mass module splitter, radius exactly preserved

Use the notation of (101.3): actual record sublaw Gamma on (S,a,q,h), total W<=1 (arbitrarily tiny), both designated distinct endpoints in S with ordinary unary caps L0 m, guards homogeneous individually on S, eligible donor y outside S,h with nonconstant trace on S. Replace narrow-stock condition by m(S)<=1-kappa. Let L be large enough that for d<=1/L,
 d + t h_bin(d)/(1-t) < kappa,
 t h_bin(d)/(1-t) < 1/p, and 1-d-t h_bin(d)/(1-t)>2/p.
These hold for fixed or inverse-polynomial kappa and sufficiently large fixed-power L. Then maxflow at donor cap Lm has deficit
 W-|P| <= [2L0+4 L0(s+xi p)/(c xi)] W/L.                         (101.4)
Here c is the absolute constant in (101.2).

Proof. As in CP02, saturated D has d=m(D)<=W/L; drop records whose designated endpoints are in D (cost <=2L0d). Residual S'=S\D are true modules of U=V\D. Let b=1-d. Let C_i be the true RED connected components of U, c_i=m(C_i)/b. Each C_i with original normalized stable rank alpha_i can contribute a maximum stable witness at once because components are anticomplete: sum alpha_i<=1. Thus the original two-rank local price gain G_i>=-ln alpha_i and sum c_i G_i>=H(c) by log-sum. Use original R35 partition entropy over all C_i and D (ignore empty parts):
 sum_i m(C_i)G_i + d G_D + eta <= t[H_bin(d)+b H(c)].
This is the actual old partition budget; the only exceptional case U=V and one C_i=V is immediate with giant mass 1. Dropping nonnegative G_D yields
 (1-t)b H(c)+eta<=t H_bin(d).
There is a giant real red connected component G0 of original mass
 g>=b exp(-H(c))>=1-d-t H_bin(d)/(1-t).
Thus g>1-kappa, g>2/p, and mass outside G0 in U is <1/p.

Any residual S' meeting G0 and another red component must contain the WHOLE G0: if its intersection with G0 is a nonempty proper subset, red connectedness gives an actual red edge from that intersection to G0 outside S', whereas the latter endpoint is anticomplete to the other component's label in S', contradicting modulehood. But S' has mass<=1-kappa<g. Hence S' either wholly outside G0, or is a proper actual module in G0. Any latter proper module has an actual exterior red neighbor by connectedness; original red open degrees imply m(S')<=1/p.

Take the true intersection-connected unions B of residual S' as in CP02. If B inside G0 is proper there, its exterior red neighbor gives m(B)<=1/p. If it were ALL G0, the intersection-union argument of CP02 applies: all source sets in this family have mass<=1/p<g, so final union-growing step nonnested, and B has disconnected red or disconnected blue sign. Red connectedness forces disconnected blue. Each blue connected component is contained in SOME source S' (crossing-module argument of CP02), hence has mass<=1/p. Every real vertex is red to all of G0 outside its blue component, giving g<=2/p, contradiction. Therefore all B contained in G0 have mass<=1/p. All other B wholly outside G0 have mass<1/p. Collapse ALL B to actual representatives; radius <=1/(pb) EXACTLY. Using (101.2), the old conditional score and one D invoice,
 b(L(Q)-eta)>=c xi sum_B [m(B)-max_B m] -(s+xi p)d.
Residual off D mass <=2L0 sum_B [m(B)-max_B m] by designated endpoint unaries. If any nontrivial collapse the actual Q proper; original score<=0, yielding (101.4) even with factor 2 in place of 4. No need random component contraction, no additive M, no summing repeated deletion bills. For size-dependent kappa too tiny to satisfy the displayed choice of L, do not claim a uniform polynomial donor cap.

One can instead use cap L m_y(s+xi p theta_y) at actual active price. Then saturated D bill s d+xi pi(D)<=W/L, d<=W/(Ls); choose L to ensure same giant inequalities with d<=1/(Ls). Endpoint-in-D loss <=2L0 W/(Ls), and rank payment <=O(L0/xi)W/L. This is a true ACTIVE prior cap, not an ordinary unary; it may concentrate and cannot be substituted freely.

## 2. Arbitrary-age prescribed orientation for a genuine native pair law

Let Gamma be a genuine law of polynomial mass W on (a,q,h), a,q distinct, red compatible aq+, full pair projection Gamma(a,q)<=Lsrc m_a m_q/u_a, both designated unaries <=L0 m; Lsrc,L0 polynomial. Desired actual splitter y has qy+, ay-, and is outside both endpoints and h; require coherence of these endpoints to each excluded guard (so it never could be a desired splitter). At donor cap Ldon m, maxflow nearfull up to any specified inverse-poly relative error holds uniformly at ALL atom ages. Blue mirror: aq-, desired qy-,ay+, pair cap denominator v_a, boost stable price u. A symmetric native pair cap with max(u_a,u_q) in the red case (max(v_a,v_q) blue) gives either oriented result by swapping endpoints.

Let D be saturated donors, m(D)<=W/Ldon. Residual off D says N_U[q] subset N_U[a] for red aq; closed neighborhoods in U=V\D, exactly. Let W' denote its mass and R the actual relation of residual pairs. Select each actual anchor a independently with probability tau_a=m_a/(u_a v_a)<=K^-1 M^(1-s)=o(p^-D') for all fixed D'. Delete ALL selected anchors and D. For each selected a, let B_a be all surviving q with (a,q) in R. Groups may overlap, no need to assign receivers to unique anchors. Boost v on each surviving q by the common actual factor
 1+sum_{selected a:q in B_a} v_a/omega_v(B_a)
(empty B contributes nothing). It is feasible: any actual clique C of survivors, each contributing anchor is adjacent to ALL C by closed inclusion; any two contributing anchors adjacent by the two inclusions (even if their chosen children coincide). They can append jointly to C under the original rank budget. Each anchor contributes at most v_a to the boost of C, by the true original maximum on B_a. Keep u unchanged. No graph edits or independently charged prices. All potential anchors of a fixed q form an actual clique, so sum of their v<=1 and log boost >=(1/2) sum of their selected v. Taking expectation, surviving q has probability >=1-max tau independent of distinct a:
 E sum_{q surviving} m_q log(boost_q)
 >=(1-max tau)/2 sum_q m_q sum_{a:(a,q) in R} tau_a v_a
 >=(1-o(1)) W'/(2Lsrc).
The expected mass of selected anchors is <=K^-1 M^(1-s) (sum m=1); original expected deletion bill <=(s+xi p)(m(D)+K^-1 M^(1-s)), or the exact active version. If no deletion the invoice is zero (no positive boost); if every label selected then gain zero and trivial bound. In all other cases actual proper comparison forces gain <= bill by Euler. Hence W' <=poly(Lsrc)(s+xi p)W/Ldon + p^-omega. Endpoint loss <=2L0 W/Ldon. For W polynomial and Ldon large fixed-power, this is arbitrarily nearfull. This removes arbitrary-age issue for native pair cap, with an ORDINARY donor unary, unlike Palm sampling's native unary. Full new joint faces and arbitrary further guard bits still unpaid in this theorem.

## 3. What is actually new and what is not

Order lane supplied giant-component proper-mass collapse; independent audit lane verified full partition budget, connected module crossing, exact radius, and CP02 uniform entropy invoice. Audit lane supplied native-priced random-anchor variation, coordinator checked simultaneous feasibility/expectation and true proper-support cases. Dot1 R118 CP02 gives robust approximate old opposite-rank containment and logarithmic-age amplification; actual entire residual rank condition remains essential. Dot3 R242 keyed Palm erasure also yields an age-free oriented NATIVE donor unary if one-sided pair cap holds, by summing packet hits of a and one common saturated D (do not substitute arbitrary AP pair for one-sided native cap).

These results now force a nonconstant exterior word on essentially arbitrary proper-mass actual stocks, and force either prescribed direction of a native actual pair under full exterior access. They do NOT force a desired arbitrary multi-guard word, a particular external target bank, or identify the wrong-profile residual as actual modules or actual dominance in the retained whole graph. In particular removing positive-guard neighborhoods while retaining endpoints inside those neighborhoods invalidates the whole-exterior containment premise. The first unpaid step is deriving a genuine shared global module/dominance/closed packet-lock obstruction from the REQUIRED colored configuration's failure. General EH OPEN.