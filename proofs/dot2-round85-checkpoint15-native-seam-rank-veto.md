# R85 CP15 — native seam rank veto

Conditional but strict original-score exclusion of a cold two-bank seam at moderate old width. Splitter lane + root reconstruction; related exact packet deletion payment independently proved in Dot-1 R100 CP05 (0536ebd367ade0b05619aa6ac1de71afa53f7e36). All prices on the original R35 LOG owner. No general fixed-bank closure.

Let A,B be disjoint nonempty actual proper stocks with w=m(A∪B), a=m(A), b=m(B), q=a/w, binary entropy h(q). Denote μ_C=m|C/m(C). Required sign is red, original stable price u. For the actual wrong sign for a stable union (red conflicts) put
```
E = Σ_{x∈A,y∈B, xy∈E(G)} μ_A(x) μ_B(y) / max(u_x,u_y).
```
For any γ,δ in (0,1), full original optimization forces
```
(1−t)h(q) ≤ t log(1/w)+ξ(1−π(A∪B)/w)−η
             −log(1−γ)−log(1−δ) + E/(γ² δ w) + G(W).
```
Here G(W)=D(W)+E_{μ_W}log(uv)≥0 is the exact measured local two-rank log-price improvement, with G(V)=0. Original activity π is nonnegative. The mirror replaces clique/stable and edges/nonedges (with distinct labels). In particular all these comparisons are for one fixed original owner, not for separately reoptimized graphs.

Proof. Let D_s(C) and D_c(C) be the minima of −E_{μ_C}log a over feasible stable and clique prices respectively; equivalently the entropy dual D_s(C)=H(μ_C)+max E_{μ_C}log P(x∈S) over actual stable packet laws (R23 exact dual). The actual local optimal stable price a_C has saturated actual packet law with inclusions μ_C/a_C. Blend a'_C=(1−γ)a_C+γ u (old original feasible u restricted to C), thin that law to inclusions r_C=(1−γ)μ_C/a'_C ≤μ_C/(γu). This is an actual subpacket, because a'_C≥(1−γ)a_C. By feasibility of a'_C and local optimum, the log-inclusion entropy cost relative to D_s(C) is at most −log(1−γ).

Draw these two packets independently on disjoint banks; for each actual red cross edge with both endpoints selected delete the cheaper original u endpoint. The surviving union is genuinely stable. Expected lost ORIGINAL stable weight ≤Σ_{xy red} min(u_x,u_y)r_A(x)r_B(y)≤E/γ². Independently mix this union law with probability 1−δ and the actual original saturated stable law restricted to W=A∪B with probability δ. Its inclusions q_x≥δ m_x/u_x. The comparison ideal inclusion is the same mixture before cross deletion. The coordinate log-loss is at most (ideal−q_x)/q_x. Weighted by μ_W and summed, this deletion loss is at most E/(γ²δ w), because denominator is bounded by the actual old packet floor δ m_x/u_x. Before deletion the ideal inclusion is at least (1−δ)r_C(x) in its own bank. Thus
```
D_s(W)≥h(q)+q D_s(A)+(1−q)D_s(B)
        +log(1−γ)+log(1−δ)− E/(γ²δ w).
```
On the clique side choose one local optimal physical packet with probabilities q,1−q (no foreign edges required). Entropy chain gives D_c(W)≥qD_c(A)+(1−q)D_c(B). Original proper-support test on each A,B gives D(C)−sH(μ_C)≥ξ log(p m(C)); indeed the local radius on C is no larger than old radius divided by m(C), so the proper comparison implies this weaker bound (if local radius is truncated at 1, same inequality). Hence D(W)−sH(μ_W)≥(1−t)h(q)+ξ log(pw)−loss. The old feasible price on W gives D(W)≥−Eμ_W log(uv), not the reverse; to obtain an upper bound on the local optimum use the proper-support full-score test with the LOCAL radius, whose reciprocal is ≥1 and may differ from p w. Consequently the claimed upper bound via OLD B(W) is NOT valid for D(W) in general. 

**Corrected theorem (audited):** the displayed necessary inequality is valid with an additional term G(W)=D(W)+Eμ_W log(uv)≥0 on its right, the exact old-to-local two-rank improvement on W. This follows by D(W)−sH=B(μ_W)+G(W), and old Euler identity B(μ_W)=ξ log p−s log w+ξ(1−π(W)/w)−η. As already included in the theorem statement, if W=V, G(W)=0 by complete original price optimality (and w=1, π(W)=1). For arbitrary W the term cannot be dropped. A polynomial native Hall deficit on the particular A×B gives a cheap seam cut only if its actual E compared to w is sufficiently small; a fixed constant Hall deficit is not enough on narrow W. For W=V and balanced halves, genuinely tiny native E yields strict contradiction; for measured W with controlled G(W) the corrected inequality is a usable quantitative gate. 

Audit: the initially tempting derivation D(W)≤−E log uv reverses optimality and is explicitly rejected. The corrected true inequality holds with G(W), and no unconditional seam claim remains. The CP09/CP11 packet-income direction and Dot-1 R100 CP05 avoid this error by comparing actual local packet laws against the full original objective on V, or a separately paid proper comparison. This audit identifies precisely why local entropy savings alone do not close fixed narrow seams.

## Independent audit addendum: remove G(W) by GLOBAL comparison

The audit lane obtained the following stronger separate necessary bound on the same banks:
```
(1−t)h(q) ≤ t h(w)/w − η/w
            −log(1−γ)−log(1−δ)+ E/(γ² δ w).
```
Here h(w) is binary entropy, with h(1)=0. Unlike the local Euler approach above, no G(W) is needed. Proof: for W proper, use actual local optimal stable packet law on W with probability w and on T=V\W with probability 1−w; similarly for clique. The entropy identity (or concavity of the minima over actual feasible prices) yields D(V)≥w D(W)+(1−w)D(T). Subtract sH(m)=s[wH(μ_W)+(1−w)H(μ_T)+h(w)]. Apply the lower bound on D(W) obtained above through the actual seam cleaning and proper comparison on T: D(T)−sH(μ_T)≥ξlog(p(1−w)). Then ξlog p−η=D(V)−sH(m)≥ξlog p+w(1−t)h(q)−t h(w)−w loss. Rearrange. For W=V the direct global bound proves the same formula with no T. 

Consequently balanced old-width seams with t log(1/w) bounded strictly below log 2, sufficiently small native conflict E/w and γ,δ chosen sufficiently small, are excluded even WITHOUT measured local gain. Example w≥p^−D, q∈[.45,.55] and t(D log p+1)≤.55; then (1−t)h(q)>.65 for t sufficiently small, while h(w)/w≤log(1/w)+1. Choose γ=δ=.01, E/w≤10^−8, so total loss<.031; strict contradiction late. Exact constants can be read from the inequality. Hard unrestricted t log p or ultraancient seams remain open. No native cut is assumed to exist automatically.

## Second audit improvement: remove inverse old width from the seam error

For any 0<γ0<1, choose a local auxiliary feasible stable price c_W=γ0 u+(1−γ0)z_W by maximizing E_{μ_W}log c_W over feasible actual z_W. This is purely a packet construction, not a substitution for the original optimizer. The LP supporting gradient g_x=(1−γ0)μ_W(x)/c_W(x) satisfies max_{feasible z} Σ g_x z_x=Σ g_x z_W(x)≤1. Duality for the actual stable-set constraints supplies a positive mixture of actual stable sets of total mass ≤1 whose incidence dominates g. Add empty sets and thin to exact inclusion g. Hence c_W≥γ0u and there is a genuine stable packet with inclusion (1−γ0)μ_W/c_W. This proof includes the case of zero z_W coordinates.

Repeat the seam argument blending local a_C with γ c_W|C rather than γu. The actual packet inclusion is ≤μ_C/(γc_W), all deletion costs measured in the same c_W. Delete the cheaper c_W endpoint on every actual red conflict; expected c_W deletion cost ≤E/(γ²γ0), because max c_W≥γ0 max u. Mix with the above actual W packet at probability δ, so the log-loss floor under μ_W is δ(1−γ0)μ_W/c_W. The expected log-inclusion cost is at most E/[γ²γ0δ(1−γ0)]. Global partition (previous addendum) therefore proves
```
(1−t)h(q) ≤ t h(w)/w−η/w−log(1−γ)−log(1−δ)
             + E/[γ²γ0δ(1−γ0)].
```
This strictly strengthens the prior bound for w<γ0(1−γ0). In particular γ0=1/2, γ=δ=.01 gives an absolute positive lower bound E>10^−8 whenever q∈[.45,.55], t h(w)/w≤.55 and t sufficiently small. The upper calculation is .55−2log(.99)+.04<.611, below (1−t)h(.45) for t<.05. This holds down to w=exp(−c/t) within the stated threshold; no inverse old width remains in the error. All prices used for the packet construction live on the same labels; the contradiction is exclusively with the original GLOBAL score. The still unbounded t log(1/w) in ancient fixed banks is explicitly not resolved.
