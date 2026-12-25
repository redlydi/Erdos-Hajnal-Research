# R85 CP18 — original-score native two-bank gate at moderate entropy width

PROVEN in stated parameter range, NOT arbitrary width or cyclic consistency. Root combination of CP15 second independent audit (fe9884ba2de28057177800a59c943171ec45dc46) and actual fractional Hall; all physical labels, both original prices unchanged. Useful for Dot-1 and Dot-3 interface.

Let A,B be fixed disjoint actual banks, w=m(A∪B), m(A)/w∈[.48,.52], t≤.02, and
```
t(log(1/w)+2) ≤ .50.
```
Then for EACH σ∈{red,blue} there exists an actual signed sublaw F_σ on A×B of mass at least .01, row≤μ_A, col≤μ_B, and point bound
```
F_σ(x,y) ≤ 10^7 μ_A(x) μ_B(y) / max(w_σ(x),w_σ(y)),
```
where w_red=u and w_blue=v are the original physical prices. The two laws need not have identical marginals; this theorem does not impose that falsely.

Proof. Given any actual A'⊂A,B'⊂B retaining ≥.99 of each normalized old mass, their union width w'≥.99w, and balance q'∈[.45,.55]. Then t h(w')/w'≤t(log(1/w')+1)≤.50. CP15's improved actual native seam inequality with γ0=1/2,γ=δ=.01 gives (1−t)h(q')≤.50−2log(.99)+4·10^6 E_σ(A',B') (drop favorable −η/w'). Since (1−t)h(.45)>.67, it implies E_σ(A',B')>10^−8. This actual area is precisely ∑ μ_{A'}μ_{B'}1_{σ}/max(w_σ), not ordinary density. Stable case deletes red conflicts; clique case deletes blue conflicts, both distinct by disjointness. The proof uses original proper-support radius lower bound in the chosen sparse orientation on every cell for both entropy ranks; it does not switch the ambient optimizer on changing the desired sign.

Create bipartite flow network with source edges μ_A, sink edges μ_B, and actual required-sign arcs of capacity 10^7 μ_A μ_B/max(w_σ). If max flow<.01, a real mincut exhibits retained A',B' whose deleted source and sink marginal masses total<.01, and whose cross native capacity is <.01. Each retains ≥.99. But their cross capacity equals 10^7 μ_A(A') μ_B(B') E_σ(A',B') > .098, contradiction. Thus flow≥.01. It is a true physical sublaw with stated point and marginal caps; no path replaces direct contact.

The bound applies even to banks of exponentially small width w≈exp(−.49/t) and arbitrary ages within the banks. To obtain atom-power caps with polynomial-in-p constants from μ_A, μ_B further require 1/m(A),1/m(B)≤p^C (or an independently certified atom-power bound for their normalized laws); ordinary width and atom-power width are not silently identified. If conditional receiver priors are highly tilted rather than μ_A, μ_B, the conclusion is not automatic. Even two good sign laws cannot be intersected to make common marginals without a further matching argument (Astra CP13). At general hard widths with t log(1/w)≫1 the entropy term may exceed h(q), and the theorem says nothing. No claim of arbitrary two-bank gate.

For Dot1: the moderate-width gate can supply each direct prescribed spoke between two balanced real banks satisfying the above entropy threshold, but their receiving distributions may differ. Apply CP16 only when its common receiver income hypotheses hold. For Dot3: literal fixed bank joint two-role native capacity proven without inverse width in the conflict cost, though all-face caps still require actual measure bounds as stated. Next R85/R86 target: remove t log(1/w) entropy barrier or replace with conditional history entropy on the same true host.
